"""Fetch source clips (archive.org) and background audio (Epidemic Sound), transcribe, and
commit the results. Binary outputs are encrypted with the public key in the request, so
nothing licensed sits readable in this public repo."""
import shutil
import glob
import sys
import json, os, re, subprocess, sys, traceback, urllib.parse
import requests

req_path = sys.argv[1]
req = json.load(open(req_path, encoding="utf-8"))
rid = os.path.splitext(os.path.basename(req_path))[0]
out = f"pipeline/out/{rid}"
os.makedirs(out, exist_ok=True)
LOG = open(f"{out}/log.txt", "w", encoding="utf-8")


def log(*a):
    s = " ".join(str(x) for x in a)
    print(s)
    LOG.write(s + "\n")
    LOG.flush()


S = requests.Session()
S.headers["User-Agent"] = "reel-pipeline/1.0"
tmp = "/tmp/work"
os.makedirs(tmp, exist_ok=True)
binaries = []


def secs(v):
    try:
        if v is None:
            return None
        v = str(v)
        if ":" in v:
            t = 0
            for x in v.split(":"):
                t = t * 60 + float(x)
            return t
        return float(v)
    except Exception:
        return None


def ff(src, dst, start=None, end=None):
    cmd = ["ffmpeg", "-y", "-loglevel", "error"]
    if start is not None:
        cmd += ["-ss", str(start)]
    if end is not None:
        cmd += ["-to", str(end)]
    cmd += ["-i", src, "-vn", "-ac", "1", "-ar", "44100", "-b:a", "96k", dst]
    subprocess.run(cmd, check=True)


def dl(url, dst):
    with S.get(url, stream=True, timeout=120) as r:
        r.raise_for_status()
        with open(dst, "wb") as f:
            for c in r.iter_content(1 << 16):
                f.write(c)


def archive_search(cfg):
    cands, seen = [], set()
    kws = cfg.get("keywords", [])
    for q in cfg["queries"]:
        try:
            r = S.get("https://archive.org/advancedsearch.php", timeout=60, params={
                "q": q, "fl[]": ["identifier", "title", "creator", "licenseurl", "downloads"],
                "sort[]": "downloads desc", "rows": cfg.get("rows", 25), "output": "json"})
            docs = r.json()["response"]["docs"]
        except Exception as e:
            log("search failed", q, e)
            continue
        log("query", q, "->", len(docs))
        for d in docs:
            i = d["identifier"]
            if i in seen:
                continue
            seen.add(i)
            try:
                files = S.get(f"https://archive.org/metadata/{i}", timeout=60).json().get("files", [])
            except Exception as e:
                log("meta failed", i, e)
                continue
            n = 0
            fl = lambda f: (f.get("title") or "") + " " + f.get("name", "")
            files = sorted(files, key=lambda f: not any(k in fl(f) for k in kws))  # keyword-matching files first
            for f in files:
                if "mp3" not in f.get("format", "").lower() and not f.get("name", "").lower().endswith(".mp3"):
                    continue
                L = secs(f.get("length"))
                if L is None or not (cfg.get("min_len", 60) <= L <= cfg.get("max_len", 330)):
                    continue
                label = (f.get("title") or "") + " " + f.get("name", "") + " " + str(d.get("title"))
                cands.append({"identifier": i, "file": f["name"], "length": L, "file_title": f.get("title"),
                              "item_title": d.get("title"), "creator": d.get("creator"),
                              "license": d.get("licenseurl"), "downloads": d.get("downloads", 0),
                              "kw": any(k in fl(f) for k in kws) or any(k in label for k in kws), "fkw": any(k in fl(f) for k in kws), "query": q})
                n += 1
                if n >= cfg.get("per_item", 3):
                    break
    cands.sort(key=lambda c: (c.get("fkw", False), c["kw"], bool(c["license"]), c["downloads"] or 0), reverse=True)
    json.dump(cands, open(f"{out}/candidates.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    picks, used = [], set()
    for c in cands:
        if c["identifier"] in used:
            continue
        used.add(c["identifier"])
        picks.append({"identifier": c["identifier"], "file": c["file"]})
        if len(picks) >= cfg.get("pick", 3):
            break
    return picks


def cleanliness(path):
    """Speech-to-noise spread in dB: loud 50 ms frames (90th pct) minus quiet frames (10th pct).
    Studio/radio recordings land around 35-50, lecture rooms around 15-25. Also the share of
    frames that are near-silent: real pauses only exist in clean recordings."""
    import numpy as np
    raw = subprocess.run(["ffmpeg", "-loglevel", "error", "-i", path, "-ac", "1", "-ar", "16000", "-f", "s16le", "-"],
                         capture_output=True, check=True).stdout
    x = np.frombuffer(raw, dtype=np.int16).astype(np.float32) / 32768
    n = 800
    f = x[: len(x) // n * n].reshape(-1, n)
    db = 20 * np.log10(np.sqrt((f ** 2).mean(1)) + 1e-9)
    p10, p90 = np.percentile(db, 10), np.percentile(db, 90)
    return round(float(p90 - p10), 1), round(float(p10), 1), round(float((db < -55).mean()), 3)


def archive_get(items, keep=None):
    got = []
    for k, it in enumerate(items):
        try:
            url = f"https://archive.org/download/{it['identifier']}/{urllib.parse.quote(it['file'])}"
            raw = f"{tmp}/raw{k}"
            dl(url, raw)
            name = f"clip{k}.mp3"
            ff(raw, f"{tmp}/{name}", it.get("start"), it.get("end"))
            spread, floor, quiet = cleanliness(f"{tmp}/{name}")
            got.append({"name": name, **it, "spread_db": spread, "floor_db": floor, "quiet": quiet})
            log("got", it["identifier"], it["file"], "spread", spread, "floor", floor, "quiet", quiet)
        except Exception as e:
            log("download failed", it, e)
    got.sort(key=lambda c: (c["spread_db"], c["quiet"]), reverse=True)
    if keep:
        got = [c for c in got if c["spread_db"] >= keep.get("min_spread", 0)][: keep.get("n", 4)]
    for c in got:
        binaries.append(c["name"])
    json.dump(got, open(f"{out}/clips.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    return got


def transcribe(clips, cfg):
    from faster_whisper import WhisperModel
    model = WhisperModel(cfg.get("model", "large-v3-turbo"), device="cpu", compute_type="int8", cpu_threads=4)
    for c in clips:
        try:
            segs, _ = model.transcribe(f"{tmp}/{c['name']}", language=cfg.get("language", "ar"),
                                       word_timestamps=True, vad_filter=cfg.get("vad", True), initial_prompt=cfg.get("initial_prompt"))
            data = [{"start": s.start, "end": s.end, "text": s.text,
                     "words": [{"w": w.word, "s": round(w.start, 3), "e": round(w.end, 3)} for w in (s.words or [])]}
                    for s in segs]
            json.dump(data, open(f"{out}/{c['name']}.transcript.json", "w", encoding="utf-8"), ensure_ascii=False)
            log("transcribed", c["name"], len(data), "segments")
        except Exception as e:
            log("transcribe failed", c["name"], e)


def epidemic(cfg):
    key = os.environ.get("EPIDEMIC_API_KEY", "")
    if not key:
        log("EPIDEMIC_API_KEY secret not set; skipping Epidemic")
        return
    key = key.strip()
    log("key prefix", key[:13], "length", len(key))
    H = {"Authorization": f"Bearer {key}", "accept": "application/json"}
    B = None
    for base in cfg.get("bases", ["https://api.epidemicsound.com/v0", "https://partner-content-api.epidemicsound.com/v0"]):
        r = S.get(f"{base}/tracks", headers=H, params={"limit": 1}, timeout=60)
        log("probe", base, r.status_code, r.text[:160])
        if r.status_code == 200 and B is None:
            B = base
    if B is None:
        return
    ids = list(cfg.get("get", []))
    for n, s in enumerate(cfg.get("search", [])):
        try:
            r = S.get(f"{B}/tracks/search", headers=H, params=s["params"], timeout=60)
            log("epidemic search", s["params"], r.status_code)
            j = r.json()
            json.dump(j.get("tracks", j), open(f"{out}/epidemic_search{n}.json", "w", encoding="utf-8"),
                      ensure_ascii=False, indent=1)
            for t in j.get("tracks", [])[: s.get("auto", 0)]:
                if t.get("id") and t["id"] not in ids:
                    ids.append(t["id"])
        except Exception as e:
            log("epidemic search failed", e)
    for tid in ids:
        try:
            r = S.get(f"{B}/tracks/{tid}/download", headers=H,
                      params={"format": "mp3", "quality": "high", "expand": "stems"}, timeout=60)
            log("epidemic download", tid, r.status_code)
            if r.status_code != 200:
                continue
            j = r.json()
            name = f"es_{tid}.mp3"
            dl(j["url"], f"{tmp}/{name}")
            binaries.append(name)
            for st in j.get("stems") or []:
                sn = f"es_{tid}_{re.sub(r'[^a-z0-9]', '', str(st.get('type', '')).lower())}.mp3"
                try:
                    dl(st["url"], f"{tmp}/{sn}")
                    binaries.append(sn)
                except Exception as e:
                    log("stem failed", sn, e)
        except Exception as e:
            log("epidemic get failed", tid, e)


def encrypt_all():
    if not binaries:
        return
    pub = req.get("pubkey")
    if not pub:
        log("no pubkey in request; binaries not committed")
        return
    open(f"{tmp}/pub.pem", "w").write(pub)
    subprocess.run(["openssl", "rand", "-hex", "-out", f"{tmp}/k", "32"], check=True)
    subprocess.run(["openssl", "pkeyutl", "-encrypt", "-pubin", "-inkey", f"{tmp}/pub.pem",
                    "-in", f"{tmp}/k", "-out", f"{out}/key.enc"], check=True)
    for b in binaries:
        subprocess.run(["openssl", "enc", "-aes-256-cbc", "-pbkdf2", "-pass", f"file:{tmp}/k",
                        "-in", f"{tmp}/{b}", "-out", f"{out}/{b}.enc"], check=True)
    log("encrypted", binaries)


STORY = ["قصة", "قصه", "قصص", "حكاية", "موقف", "أم ", "الأم", "أمه", "أمي", "والد", "توبة", "تاب", "القبر", "مات", "موت", "سجدة", "ساجد", "الصلاة", "دعاء", "دعوة", "فتاة", "شاب", "رجل", "امرأة", "عجوز", "مغسل", "جنازة", "خاتمة"]
CORE = ["قصة", "قصه", "قصص", "حكاية", "موقف"]
SKIP = ["نشيد", "انشود", "أنشود", "رنة", "رنات", "نغم", "لطمي", "حسيني", "رادود", "موسيق", "أغني", "اغني", "سورة", "تلاوة", "الشيعة", "الرافض", "داعش", "جهاد"]


def library(cfg):
    """Index short stories (names, lengths, links only: no audio) from archive.org and IslamHouse into pipeline/library.json."""
    lib = {}
    lo, hi = cfg.get("min_len", 35), cfg.get("max_len", 300)

    def ok(label, own):
        return any(k in label for k in CORE) and not any(k in label for k in SKIP) or (any(k in own for k in STORY) and not any(k in label for k in SKIP))

    ids = {i: {} for i in cfg.get("items", [])}
    for q in cfg.get("queries", []):
        try:
            docs = S.get("https://archive.org/advancedsearch.php", timeout=60, params={"q": q, "fl[]": ["identifier", "title", "creator", "licenseurl", "downloads"], "sort[]": "downloads desc", "rows": cfg.get("rows", 40), "output": "json"}).json()["response"]["docs"]
            log("library query", q, len(docs))
            for d in docs:
                ids.setdefault(d["identifier"], d)
        except Exception as e:
            log("library query failed", q, e)
    for i in ids:
        try:
            m = S.get(f"https://archive.org/metadata/{i}", timeout=60).json()
        except Exception as e:
            log("meta failed", i, e)
            continue
        md, n = m.get("metadata", {}), 0
        for f in m.get("files", []):
            nm, L = f.get("name", ""), secs(f.get("length"))
            if not nm.lower().endswith(".mp3") or L is None or not lo <= L <= hi:
                continue
            own = (f.get("title") or "") + " " + nm
            if not ok(own + " " + str(md.get("title")), own):
                continue
            u = f"https://archive.org/download/{i}/{urllib.parse.quote(nm)}"
            lib[u] = {"source": "archive.org", "title": f.get("title") or nm, "file": nm, "secs": round(L), "speaker": f.get("artist") or f.get("creator") or md.get("creator"), "collection": md.get("title"), "license": md.get("licenseurl"), "identifier": i, "url": u}
            n += 1
        if n:
            log("library item", i, n)
    ih = cfg.get("islamhouse")
    if ih:
        base = f"https://api3.islamhouse.com/v3/{ih['key']}/main"
        for kind in ih.get("types", ["audios"]):
            page = 1
            while page <= ih.get("pages", 80):
                try:
                    r = S.get(f"{base}/{kind}/ar/ar/{page}/50/json", timeout=60)
                    if page == 1:
                        log("islamhouse", kind, r.status_code, r.text[:300])
                    j = r.json()
                    data = j.get("data") or []
                except Exception as e:
                    log("islamhouse failed", kind, page, e)
                    break
                for d in data:
                    t = (d.get("title") or "")
                    if any(k in t for k in CORE) and not any(k in t for k in SKIP):
                        for a in d.get("attachments") or []:
                            u = a.get("url") or ""
                            if u.lower().endswith(".mp3"):
                                lib[u] = {"source": "IslamHouse", "title": t + (" | " + a["description"] if a.get("description") else ""), "about": (d.get("description") or "")[:200], "size": a.get("size"), "speaker": ", ".join(p.get("title", "") for p in d.get("prepared_by") or []), "id": d.get("id"), "url": u}
                last = (j.get("links") or {}).get("pages_number") or page
                if not data or page >= int(last):
                    break
                page += 1
            log("islamhouse", kind, "pages read", page)
    rows = sorted(lib.values(), key=lambda r: (r["source"], str(r.get("speaker")), r["title"]))
    json.dump(rows, open("pipeline/library.json", "w", encoding="utf-8"), ensure_ascii=False, indent=0)
    log("library size", len(rows))


def url_get(items, k0):
    """Fetch chosen library entries by direct link (archive.org or IslamHouse only)."""
    got = []
    for k, it in enumerate(items):
        host = urllib.parse.urlparse(it["url"]).hostname or ""
        if not (host == "archive.org" or host.endswith(".islamhouse.com") or host == "islamhouse.com"):
            log("host refused", host)
            continue
        try:
            raw, name = f"{tmp}/u{k}", f"story{k0 + k}.mp3"
            dl(it["url"], raw)
            ff(raw, f"{tmp}/{name}", it.get("start"), it.get("end"))
            sp, fl, qu = cleanliness(f"{tmp}/{name}")
            got.append({"name": name, **it, "spread_db": sp, "floor_db": fl, "quiet": qu})
            binaries.append(name)
            log("got", it["url"], sp, fl, qu)
        except Exception as e:
            log("url failed", it, e)
    return got


try:
    if "library" in req:
        library(req["library"])
    items = list(req.get("archive_get", []))
    if "archive_search" in req:
        items += archive_search(req["archive_search"])
    clips = archive_get(items, req.get("keep")) if items else []
    for i, lp in enumerate(req.get("local_audio", [])):  # short reference clips committed to the repo
        nm = f"local{i}.mp3"; subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", lp, "-ac", "1", "-ar", "44100", f"{tmp}/{nm}"], check=True); clips.append({"name": nm, "src": lp})
    if req.get("url_get"):
        ug = url_get(req["url_get"], 0)
        clips += ug
        json.dump(ug, open(f"{out}/stories.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    if clips and "transcribe" in req:
        transcribe(clips, req["transcribe"])
    if "epidemic" in req:
        epidemic(req["epidemic"])
    if req.get("separate_vocals"):  # demucs two-stem split of local clips -> vocals + rest
        subprocess.run([sys.executable, "-m", "pip", "install", "-q", "torch", "torchaudio", "--index-url", "https://download.pytorch.org/whl/cpu"], check=True); subprocess.run([sys.executable, "-m", "pip", "install", "-q", "demucs", "soundfile"], check=True)
        for c in clips:
            try:
                st = f"{tmp}/{c['name']}.wav"; subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", f"{tmp}/{c['name']}", "-ar", "44100", "-ac", "2", st], check=True)
                subprocess.run([sys.executable, "-m", "demucs"] + ([] if req.get("demucs_four") else ["--two-stems=vocals"]) + ["-n", req.get("demucs_model", "htdemucs_ft"), "-o", f"{tmp}/sep", st], check=True)
                d = glob.glob(f"{tmp}/sep/*/{c['name']}")[0]
                for stem in (("vocals", "drums", "bass", "other") if req.get("demucs_four") else ("vocals", "no_vocals")):
                    nm = f"{c['name']}.{stem}.wav"; shutil.copy(f"{d}/{stem}.wav", f"{tmp}/{nm}"); binaries.append(nm)
                log("separated", c["name"])
            except Exception as e:
                log("separate failed", c["name"], e)
    encrypt_all()
    log("done")
except Exception:
    log(traceback.format_exc())
