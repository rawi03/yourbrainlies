# Painted-Light style (the @fanoos.qasas house look)

Approved by Rawi on 2026-12-05 after he rejected the paper-cut cone character and the One-line style. He asked for something "closer to the Aibnyaqoob theme": warm, cinematic, a lone robed figure in lit scenes. Use this style by default for du'a, reminder and story reels on @fanoos.qasas.

Reference reels made in it:
- «يا ربّ نجّني من نفسي» (32 s du'a) — `example-najjini.js`
- «ما في حدّ يستحق» (46 s, girl + father) — `example-la-ahad.js`

## Where the code lives

GitHub `rawi03/yourbrainlies`, branch `claude/media-pipeline`, folder `styles/painted-light/`:

| File | What it is |
|---|---|
| `engine-head.js` | Canvas helpers (maths, grain, glow, bloom, camera, town/dome/palm/arch props) **plus the character rig** (`hero`, `sidePaint`, `backPaint`, `sideJ`, palettes) |
| `engine-tail.js` | Shot renderer, cross-dissolves, karaoke captions, title card, fade-out |
| `example-najjini.js`, `example-la-ahad.js` | Full reel sources: copy the helper block and scene patterns from these |
| `index.html`, `fonts/` | Page shell and Amiri fonts |
| `README.md` | This document |

Build a reel: `cat engine-head.js reel.js engine-tail.js > film.js` in a project folder that also holds `index.html` and `fonts/`. Render with Lemo-Opuscar's tools from its library root:

```
node core/render/still.mjs <project> 1.8 7 12 --size 1080x1920        # always pass --size
node core/render/video.mjs <project> --fps 30 --workers 2 --size 1080x1920 --out <project>/out/video.mp4
```

A 46 s reel takes about 5 minutes to render. Check stills from every scene before the full render. Mux the user's audio with ffmpeg (`-map 0:v -map 1:a`, `loudnorm=I=-14`, `-shortest`). For a clean cover frame add `--q 'nosub=1' --prefix c_` to `still.mjs`.

## The character

One rig, two views, drawn in units of the figure's height, then lit.

- **Man:** cream thobe, white ghutra with black agal, short dark beard, hands. `PAL_M` (default).
- **Girl / woman:** cream abaya with a dusty-rose khimar to the hips (`PAL_G`); mother in plum (`PAL_MOM`). A child is the same rig at a smaller `h`.
- **Faceless always:** side view shows a blank skin-tone sliver, back view shows only the head covering. Never draw prophets, angels or Allah; companions only as shadow or symbol.
- **Shadow people** (a tempter, his own nafs on the wall): `only: 'silh'` with a dark colour, optionally a blurred coloured copy behind.

`hero(ctx, { x, y, h, face, view, pose, lit, shadow })` — `x,y` is the feet.

Side-view pose: `kneel` 0–1, `bend`, `nod`, `stride` + `phase` (walk; phase = distance / (2·stride·h) · π so feet don't slide), `na` / `fa` = near/far arm `[shoulder, elbow]`, angles from straight down, positive = forward.

Useful arm poses: resting on thighs `[.5,.5]`; hand to chest or holding something at the chest `[.65,2.45]`; palm out "stop" `[1.5,.2]`; offering `[1.25,.25]`; reading `[.78,.6]`.

Back-view pose: `sit` 0–1, `up` (head tilted back or bowed), `la` / `ra` with positive = outward. Du'a hands `[.55,1.85]`; takbir `[.6,2.2]`; hand to head `[2.55,.55]`; arm round a shoulder `[.95,.5]`.

`sideJ(pose)` returns joints (`S` shoulder, `N` neck, `chest`) for attaching props; `handS(f)` in the examples gives the near hand in world coordinates.

Lighting is what makes it look painted. `lit: { amb: [r,g,b,a], key: { side, col, a }, rims: [{ side, col, a, w, dy }] }`:
- Night interior: cool blue ambient, cool key from the window side, warm rim from the lantern side.
- Backlit (sunset, glowing object): strong dark ambient (.6–.7) and gold rims on both sides plus a top rim.
- Change the light when the meaning changes (cool → warm on relief, red rim → gold when she turns away).

Add `shadow: { a, sk, sy, blur }` for a cast ground shadow in side view; draw a dark ellipse under the feet in back view.

## Scene craft

- **Plates:** paint each static background once with `plate(w, h, x0, y0, parallax, draw, blur?)`. Sky at parallax .3–.5, mid layers .6–.85, ground and figures at 1, a blurred dark foreground at 1.3.
- **Light:** `em:` layers are emissive and feed the bloom pass. The example files end with a loop that dims every `em` layer to 30 % on the bloom canvas; keep it, or everything blows out to white. Keep glow alphas around .3–.5.
- **Recurring props:** the hanging fanoos lantern (page brand), mashrabiya window with moon rays, dust motes, dunes with crest lines, town skyline with mosque and palms, birds.
- **Captions:** Arabic karaoke at the top (`CAP_Y = 250`), spoken word in gold. Word times come from the fetch/transcribe bridge transcript. An English line under it only when the source has one. A dark top gradient keeps captions readable over bright scenes.
- **Grain:** an overlay grain pass in `GRADES` finishes every frame.
- **Safe areas:** keep the action between y ≈ 420 and y ≈ 1500. Keep Rawi's standing audio rules (hum off under Quran, 1 s after the ayah).

## Direction rules (what Rawi liked)

1. **One fresh visual idea per line, not one scene for the whole reel.** 6–10 scenes for 30–45 s.
2. **Turn the abstract word into a thing that moves:** nafs = his own shadow looming on the wall; heavy thoughts = a knot of thread pressing on his head; worry = a jittery ember in the chest; a burden = a boulder that bursts into birds; "arrange my affairs" = a red tangle redrawn as a gold eight-point star; guarding herself = rings of light that push thorns back; "for every girl" = a building where every window lights up.
3. **Every scene has a before and an after** that lands on the key word (dark → lit, tangled → ordered, bent → upright).
4. **Vary scale and view:** wide tiny-figure shots, close push-ins, side view for action, back view for awe and du'a. The camera always drifts, pushes or tilts.
5. **A hook on frame 1:** something already happening (bubbles popping off a phone, a shadow growing).
6. **End on a calm backlit image** (sunset or dawn, mosque skyline), hands raised or father and daughter side by side.
7. Day of Judgment and the unseen stay symbolic: shade, lights, distant silhouettes.

## Known pitfalls

- `still.mjs` renders landscape unless `--size 1080x1920` is passed.
- Props that "retract" must start off-screen, or their stubs float in frame.
- A sun hidden behind a skyline still blooms through it; keep it above the roofline.
- Cover titles are set with PIL without complex shaping: drop shadda and other marks from cover text or they land in the wrong place.
- Hands raised to the head in side view hide the head; bow the head instead.
