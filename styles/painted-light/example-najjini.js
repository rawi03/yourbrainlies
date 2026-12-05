// ===== يا ربّ نجّني من نفسي — v3: painted-light scenes + rigged thobe character, timed to the 32.09 s du'a audio =====
const DUR = 32.09;
const HOOK = '', HOOK_END = 0, BIG = ['', -9, -9];
const CAP_Y = 250;
const CREDIT = '', SRC = '';
const CUES = [
  [0.0, 2.4, 'يا ربّ… نجّني من نفسي', 0, [['يا', 0, .44], ['ربّ…', .44, .84], ['نجّني', .84, 1.44], ['من', 1.44, 1.72], ['نفسي', 1.72, 2.4]]],
  [2.4, 4.74, 'ومن ثِقَل أفكاري', 0, [['ومن', 2.4, 3.3], ['ثِقَل', 3.3, 3.82], ['أفكاري', 3.82, 4.74]]],
  [4.74, 8.16, 'ومن قلقٍ لا يهدأ في صدري', 0, [['ومن', 4.74, 5.66], ['قلقٍ', 5.66, 6.2], ['لا', 6.2, 6.64], ['يهدأ', 6.64, 7.32], ['في', 7.32, 7.54], ['صدري', 7.54, 8.16]]],
  [8.16, 10.78, 'اهدِني حين أتيه', 0, [['اهدِني', 8.16, 9.68], ['حين', 9.68, 10.12], ['أتيه', 10.12, 10.78]]],
  [10.78, 15.04, 'وخفّف عن صدري حِملًا لا أستطيع حمله', 0, [['وخفّف', 10.78, 12.04], ['عن', 12.04, 12.22], ['صدري', 12.22, 12.74], ['حِملًا', 12.74, 13.32], ['لا', 13.32, 13.7], ['أستطيع', 13.7, 14.5], ['حمله', 14.5, 15.04]]],
  [15.04, 18.56, 'اللهمّ إني لا أُحسن التدبير', 0, [['اللهمّ', 15.04, 16.4], ['إني', 16.4, 16.92], ['لا', 16.92, 17.24], ['أُحسن', 17.24, 17.78], ['التدبير', 17.78, 18.56]]],
  [18.56, 21.26, 'فدبّر لي أمري برحمتك', 0, [['فدبّر', 18.56, 19.68], ['لي', 19.68, 19.88], ['أمري', 19.88, 20.34], ['برحمتك', 20.34, 21.26]]],
  [21.26, 23.82, 'واختر لي ما فيه خيرٌ لي', 0, [['واختر', 21.26, 22.2], ['لي', 22.2, 22.4], ['ما', 22.4, 22.62], ['فيه', 22.62, 23.06], ['خيرٌ', 23.06, 23.5], ['لي', 23.5, 23.82]]],
  [23.82, 26.56, 'وطمئنّي بما تراه لي', 0, [['وطمئنّي', 23.82, 25.34], ['بما', 25.34, 25.76], ['تراه', 25.76, 26.3], ['لي', 26.3, 26.56]]],
  [26.56, 28.95, 'لا بما أراه أنا', 0, [['لا', 26.56, 27.44], ['بما', 27.44, 27.86], ['أراه', 27.86, 28.38], ['أنا', 28.38, 28.95]]],
  [29.1, 31.9, 'قل: آمين', 1, [['قل:', 29.1, 29.7], ['آمين', 29.7, 31.9]]]];
const EN = [[0, 2.4, 'O my Lord, save me from my nafs'], [2.4, 4.74, 'from the weight of my thoughts'], [4.74, 8.16, 'and from a worry that never settles in my heart'], [8.16, 10.78, 'guide me when I lose my way'],
  [10.78, 15.04, 'and lift from my chest a burden I cannot carry'], [15.04, 18.56, 'O Allah, I do not know how to plan my affairs'], [18.56, 21.26, 'so arrange my matters with Your mercy'],
  [21.26, 23.82, 'and choose for me what is good for me'], [23.82, 26.56, 'and give me peace in what You see for me'], [26.56, 28.95, 'not in what I see for myself'], [29.1, 31.9, 'Say: Ameen']];

// ---------- helpers ----------
const plate = (w, h, x0, y0, p, draw, blur) => { let c = mk(w, h); const x = c.getContext('2d'); x.translate(-x0, -y0); draw(x); if (blur) { const b = mk(w, h), bx = b.getContext('2d'); bx.filter = `blur(${blur}px)`; bx.drawImage(c, 0, 0); c = b; } return { c, x: x0, y: y0, p, bg: true }; };
const add = (x, fn) => { x.globalCompositeOperation = 'lighter'; fn(); x.globalCompositeOperation = 'source-over'; };
const glow = (x, px, py, r, c, a) => add(x, () => glowAt(x, px, py, r, c, a));
const vgrad = (x, y0, y1, stops) => { const gr = x.createLinearGradient(0, y0, 0, y1); stops.forEach(([s, c]) => gr.addColorStop(s, c)); return gr; };
const cam = (cx, cy, z) => ({ x: cx - 540, y: cy - 960, z });
const camTr = keys => t => cam(tr(t, keys.map(k => [k[0], k[1]])), tr(t, keys.map(k => [k[0], k[2]])), tr(t, keys.map(k => [k[0], k[3]])));
const back = (t, a, b) => { const u = seg(t, a, b), c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(u - 1, 3) + c1 * Math.pow(u - 1, 2); };
function starsOn(x, n, seed, x0, y0, w, h) { const r = rng(seed); for (let i = 0; i < n; i++) { const big = r() < .06; x.fillStyle = `rgba(${220 + r() * 35 | 0},${225 + r() * 30 | 0},255,${.25 + r() * .7})`; x.beginPath(); x.arc(x0 + r() * w, y0 + r() * h, big ? 2.2 + r() * 1.4 : .7 + r() * 1.3, 0, 6.3); x.fill(); } }
function duneFn(w, y0, amp, seed) { const r = rng(seed), ph = [r() * 6, r() * 6, r() * 6]; return i => y0 + amp * (Math.sin(i / w * 7 + ph[0]) * .6 + Math.sin(i / w * 15 + ph[1]) * .3 + Math.sin(i / w * 29 + ph[2]) * .1); }
function dune(x, x0, w, Y, hgt, top, bot, crest, shadeSeed) { x.fillStyle = vgrad(x, Y(0) - 60, Y(0) + hgt, [[0, top], [1, bot]]); x.beginPath(); x.moveTo(x0, Y(0) + hgt + 400); for (let i = 0; i <= w; i += 8) x.lineTo(x0 + i, Y(i)); x.lineTo(x0 + w, Y(0) + hgt + 400); x.fill();
  if (shadeSeed) { const r = rng(shadeSeed); x.save(); x.beginPath(); x.moveTo(x0, Y(0) + hgt + 400); for (let i = 0; i <= w; i += 8) x.lineTo(x0 + i, Y(i)); x.lineTo(x0 + w, Y(0) + hgt + 400); x.clip(); x.strokeStyle = crest || '#fff'; x.lineWidth = 1.6; for (let k = 1; k < 9; k++) { x.globalAlpha = .16 / k + .02; x.beginPath(); for (let i = 0; i <= w; i += 8) { const yy = Y(i) + k * k * 5 + 10 * Math.sin(i * .011 + k * 1.7 + r()*.0); i ? x.lineTo(x0 + i, yy) : x.moveTo(x0 + i, yy); } x.stroke(); } x.restore(); }
  if (crest) { x.strokeStyle = crest; x.lineWidth = 3; x.beginPath(); for (let i = 0; i <= w; i += 8) i ? x.lineTo(x0 + i, Y(i)) : x.moveTo(x0 + i, Y(i)); x.stroke(); } }
function bird(x, bx, by, s, flap, col) { x.strokeStyle = col; x.lineWidth = Math.max(1.5, s * .17); x.lineCap = 'round'; const w = Math.sin(flap); x.beginPath(); x.moveTo(bx - s, by - s * .55 * w); x.quadraticCurveTo(bx - s * .45, by - s * .3 * w - s * .22, bx, by); x.quadraticCurveTo(bx + s * .45, by - s * .3 * w - s * .22, bx + s, by - s * .55 * w); x.stroke(); }
function tanglePts(R, t, seed, n = 1100) { const r = rng(seed), f = [11 + r() * 4, 17 + r() * 5, 29 + r() * 6, 13 + r() * 4, 19 + r() * 5, 31 + r() * 6], ph = f.map(() => r() * 6.3), P = [];
  for (let i = 0; i < n; i++) { const u = i / n * 6.283, env = 1.25 * (.8 + .2 * Math.sin(u * 5 + ph[1]));
    P.push([R * env * (.55 * Math.sin(f[0] * u + ph[0] + t * .7) + .3 * Math.sin(f[1] * u + ph[1] - t * .9) + .15 * Math.sin(f[2] * u + ph[2] + t * 1.3)), R * env * (.55 * Math.cos(f[3] * u + ph[3] - t * .6) + .3 * Math.sin(f[4] * u + ph[4] + t * .8) + .15 * Math.cos(f[5] * u + ph[5] - t * 1.1))]); } return P; }
function strokePts(x, P, cx, cy, n) { x.beginPath(); for (let i = 0; i < Math.min(n ?? P.length, P.length); i++) i ? x.lineTo(cx + P[i][0], cy + P[i][1]) : x.moveTo(cx + P[i][0], cy + P[i][1]); x.stroke(); }
function fanoos(x, cx, top, s, sw) { x.save(); x.translate(cx, top); x.rotate(sw); x.strokeStyle = '#3a2a16'; x.lineWidth = 3 * s; x.beginPath(); x.moveTo(0, -700); x.lineTo(0, 0); x.stroke();
  x.fillStyle = '#6b4a1e'; x.beginPath(); x.moveTo(-10 * s, 0); x.quadraticCurveTo(0, -26 * s, 10 * s, 0); x.fill(); x.beginPath(); x.moveTo(-44 * s, 40 * s); x.quadraticCurveTo(-40 * s, 4 * s, 0, 0); x.quadraticCurveTo(40 * s, 4 * s, 44 * s, 40 * s); x.fill();
  x.fillStyle = '#4a3212'; x.beginPath(); x.moveTo(-44 * s, 40 * s); x.lineTo(-58 * s, 110 * s); x.lineTo(-40 * s, 180 * s); x.lineTo(40 * s, 180 * s); x.lineTo(58 * s, 110 * s); x.lineTo(44 * s, 40 * s); x.fill();
  x.fillStyle = '#6b4a1e'; x.fillRect(-46 * s, 176 * s, 92 * s, 14 * s); x.beginPath(); x.moveTo(-22 * s, 190 * s); x.lineTo(0, 222 * s); x.lineTo(22 * s, 190 * s); x.fill(); x.restore(); }
function fanoosGlass(x, cx, top, s, sw, k) { x.save(); x.translate(cx, top); x.rotate(sw); [[-50, -16], [-14, 14], [16, 50]].forEach(([a, b], i) => { x.fillStyle = `rgba(255,${190 + i * 14},${104 + i * 16},${k})`; x.beginPath(); x.moveTo(a * .8 * s, 48 * s); x.lineTo(a * s, 110 * s); x.lineTo(a * .74 * s, 172 * s); x.lineTo(b * .74 * s, 172 * s); x.lineTo(b * s, 110 * s); x.lineTo(b * .8 * s, 48 * s); x.fill(); }); x.restore(); glow(x, cx + sw * 110 * s, top + 110 * s, 300 * s, '255,170,80', .55 * k); }
function motes(x, t, n, seed, bx, by, bw, bh, col, a, rise = 0) { const r = rng(seed); x.globalCompositeOperation = 'lighter'; for (let i = 0; i < n; i++) { const px = bx + ((r() * bw + t * (6 + r() * 14) * (r() < .5 ? 1 : -1)) % bw + bw) % bw, ph = r(), py = by + ((r() * bh - t * rise * (.5 + r())) % bh + bh) % bh + 12 * Math.sin(t * (.6 + r()) + i), tw = .5 + .5 * Math.sin(t * (1 + r() * 2) + ph * 6.3);
  x.fillStyle = `rgba(${col},${a * tw})`; x.beginPath(); x.arc(px, py, 1.4 + r() * 2.2, 0, 6.3); x.fill(); } x.globalCompositeOperation = 'source-over'; }

// ================= A · the room at night: his own shadow looms, thoughts pile up, a restless ember in the chest =================
const FL = 1300;
const winPath = x => { x.beginPath(); x.moveTo(690, 1010); x.lineTo(690, 600); x.quadraticCurveTo(690, 430, 830, 390); x.quadraticCurveTo(970, 430, 970, 600); x.lineTo(970, 1010); x.closePath(); };
const bgA = plate(1700, 2400, -310, -240, 1, x => {
  x.fillStyle = vgrad(x, -240, FL, [[0, '#090b1a'], [.55, '#17172b'], [1, '#261d2c']]); x.fillRect(-310, -240, 1700, FL + 240);
  const r = rng(3); for (let i = 0; i < 70; i++) { x.fillStyle = r() < .5 ? 'rgba(0,0,10,.03)' : 'rgba(170,160,220,.014)'; x.beginPath(); x.ellipse(-310 + r() * 1700, -240 + r() * 1540, 80 + r() * 220, 50 + r() * 140, r() * 3, 0, 6.3); x.fill(); }
  glowAt(x, 830, 700, 760, '70,100,190', .22); glowAt(x, 215, 620, 520, '200,120,50', .16);
  // niche with books
  x.fillStyle = '#080914'; x.beginPath(); x.moveTo(110, 1010); x.lineTo(110, 850); x.quadraticCurveTo(110, 760, 215, 740); x.quadraticCurveTo(320, 760, 320, 850); x.lineTo(320, 1010); x.fill();
  [[128, 22, 96, '#4a2626'], [152, 18, 112, '#22393a'], [172, 26, 88, '#57482a'], [200, 16, 104, '#3a2a46'], [250, 60, 30, '#3a3026']].forEach(([bx, bw, bh, c]) => { x.fillStyle = c; x.fillRect(bx, 1006 - bh, bw, bh); });
  x.fillStyle = '#2b2233'; x.fillRect(96, 1006, 238, 14);
  // window: night sky, moon, mashrabiya lattice
  x.save(); winPath(x); x.clip(); x.fillStyle = vgrad(x, 390, 1010, [[0, '#1c3672'], [1, '#7f9bd0']]); x.fillRect(680, 380, 300, 640); starsOn(x, 30, 5, 690, 390, 280, 360);
  glowAt(x, 884, 540, 210, '225,235,255', .7); x.fillStyle = '#f6f9ff'; x.beginPath(); x.arc(884, 540, 46, 0, 6.3); x.fill();
  x.strokeStyle = '#090a16'; x.lineWidth = 9; for (let i = -14; i < 16; i++) { x.beginPath(); x.moveTo(680 + i * 58, 380); x.lineTo(680 + i * 58 + 640, 1020); x.moveTo(980 - i * 58, 380); x.lineTo(980 - i * 58 - 640, 1020); x.stroke(); } x.restore();
  winPath(x); x.strokeStyle = '#231c2c'; x.lineWidth = 30; x.stroke(); winPath(x); x.strokeStyle = 'rgba(150,175,235,.4)'; x.lineWidth = 3; x.stroke(); x.fillStyle = '#2d2437'; x.fillRect(650, 1004, 360, 30); x.fillStyle = 'rgba(160,185,240,.35)'; x.fillRect(650, 1004, 360, 3);
  // tiled dado
  x.fillStyle = 'rgba(6,6,18,.4)'; x.fillRect(-310, 1130, 1700, 170); x.strokeStyle = 'rgba(190,160,110,.11)'; x.lineWidth = 2; for (let i = -6; i < 30; i++) { const cx = -310 + i * 64; x.beginPath(); x.moveTo(cx, 1215); x.lineTo(cx + 32, 1150); x.lineTo(cx + 64, 1215); x.lineTo(cx + 32, 1280); x.closePath(); x.stroke(); }
  x.fillStyle = 'rgba(200,170,110,.22)'; x.fillRect(-310, 1128, 1700, 3);
  // floor
  x.fillStyle = vgrad(x, FL, 2160, [[0, '#1c1725'], [.5, '#0d0b14'], [1, '#050409']]); x.fillRect(-310, FL, 1700, 900); x.fillStyle = 'rgba(170,165,210,.16)'; x.fillRect(-310, FL, 1700, 2);
  // moonlight thrown on the floor, cut by the lattice
  x.save(); x.beginPath(); x.moveTo(520, FL + 8); x.lineTo(860, FL + 8); x.lineTo(640, FL + 330); x.lineTo(120, FL + 330); x.closePath(); x.clip(); x.fillStyle = vgrad(x, FL, FL + 330, [[0, 'rgba(120,150,235,.34)'], [1, 'rgba(120,150,235,.05)']]); x.fillRect(0, FL, 1000, 400);
  x.strokeStyle = 'rgba(8,8,20,.5)'; x.lineWidth = 10; for (let i = -6; i < 16; i++) { x.beginPath(); x.moveTo(100 + i * 74, FL); x.lineTo(100 + i * 74 - 330, FL + 340); x.moveTo(-100 + i * 74, FL); x.lineTo(-100 + i * 74 + 120, FL + 340); x.stroke(); } x.restore();
  // rug
  x.save(); x.translate(500, FL + 20); x.fillStyle = '#1f4a43'; x.beginPath(); x.moveTo(-250, -12); x.lineTo(250, -12); x.lineTo(300, 44); x.lineTo(-300, 44); x.fill(); x.strokeStyle = 'rgba(214,170,92,.7)'; x.lineWidth = 3; x.beginPath(); x.moveTo(-238, -4); x.lineTo(238, -4); x.lineTo(280, 36); x.lineTo(-280, 36); x.closePath(); x.stroke();
  x.fillStyle = 'rgba(214,170,92,.55)'; for (let i = -5; i <= 5; i++) { x.beginPath(); x.moveTo(i * 46, 6); x.lineTo(i * 48 + 14, 16); x.lineTo(i * 50, 27); x.lineTo(i * 48 - 14, 16); x.fill(); } x.restore();
});
const fgA = plate(1900, 2500, -410, -290, 1.28, x => { x.fillStyle = '#04040a'; x.beginPath(); x.moveTo(-410, -290); x.lineTo(-60, -290); x.bezierCurveTo(-140, 500, -30, 1100, -150, 2210); x.lineTo(-410, 2210); x.fill(); x.beginPath(); x.moveTo(1490, -290); x.lineTo(1150, -290); x.bezierCurveTo(1210, 500, 1120, 1100, 1230, 2210); x.lineTo(1490, 2210); x.fill(); }, 14);
const NIGHT_LIT = { amb: [14, 18, 52, .52], key: { side: 1, col: '165,192,255', a: .62 }, rims: [{ side: -1, col: '255,170,90', a: .9, w: .013 }] };
const A_MAN = { x: 500, y: FL + 14, h: 480 };
function manA(t) { const cow = E(t, .3, 2.2), th = E(t, 2.5, 3.5) * (1 - E(t, 4.7, 5.5)), ch = E(t, 4.9, 5.8), br = .012 * Math.sin(t * 2.2);
  return { kneel: 1, bend: .1 + .16 * cow * (1 - ch) + .14 * th + br, nod: .2 + .3 * cow * (1 - ch) + .2 * th - .08 * ch,
    na: [lerp(.5, .6, ch), lerp(.5, 2.5, ch)], fa: [.38, .5] }; }
const ROOM = [bgA,
  { em: (x, t) => { x.globalCompositeOperation = 'lighter'; for (let i = 0; i < 4; i++) { const fl = .8 + .2 * Math.sin(t * .7 + i * 1.7), gr = x.createLinearGradient(830, 500, 400, 1500); gr.addColorStop(0, `rgba(130,165,255,${.085 * fl})`); gr.addColorStop(1, 'rgba(130,165,255,0)'); x.fillStyle = gr; x.beginPath(); x.moveTo(700 + i * 66, 420 + (i % 2) * 60); x.lineTo(770 + i * 66, 420 + (i % 2) * 60); x.lineTo(380 + i * 130, 1620); x.lineTo(180 + i * 130, 1620); x.fill(); } x.globalCompositeOperation = 'source-over';
      motes(x, t, 46, 8, 300, 500, 620, 760, '190,210,255', .55); } },
  { fn: (x, t) => { // the looming shadow of his own self on the wall
      const gS = E(t, .25, 2.0), a = E(t, .1, .7) * (1 - E(t, 2.25, 2.9)); if (a > .01) hero(x, { x: 240 + 60 * gS, y: FL, h: lerp(520, 900, gS), face: 1, only: 'silh', col: '#02020a', a: .62 * a, blur: 7, pose: { bend: .04 + .34 * gS + .02 * Math.sin(t * 3), nod: .3 * gS, na: [.4 + .75 * gS, .5], fa: [.6 + .8 * gS, .35] } }); } },
  { fn: (x, t) => hero(x, { ...A_MAN, face: 1, pose: manA(t), lit: NIGHT_LIT, shadow: { a: .5, sk: .75, sy: .2, blur: 8 } }) },
  { fn: (x, t) => { const sw = .03 * Math.sin(t * .9); fanoos(x, 215, 330, 1.15, sw); } },
  { em: (x, t) => { const sw = .03 * Math.sin(t * .9), fl = .85 + .15 * Math.sin(t * 9) * Math.sin(t * 4.3); fanoosGlass(x, 215, 330, 1.15, sw, fl); } },
  { fn: (x, t) => { // heavy thoughts: a storm-knot that grows and presses on his head
      const a = E(t, 2.35, 3.0) * (1 - E(t, 4.55, 5.1)); if (a <= 0) return; const j = sideJ(manA(t)), hx = A_MAN.x + (j.N[0] + .03) * A_MAN.h, hy = A_MAN.y + (j.N[1] - .15) * A_MAN.h;
      const R = lerp(36, 132, E(t, 2.4, 4.3)), cy = hy - R * 1.32 - 26 + 16 * Math.sin(t * 2.2); x.globalAlpha = a; glowAt(x, hx, cy, R * 1.5, '4,4,14', .8);
      const P = tanglePts(R, t * .8, 11, 700); x.lineJoin = 'round'; x.strokeStyle = 'rgba(8,8,20,.9)'; x.lineWidth = 9; strokePts(x, P, hx, cy); x.strokeStyle = 'rgba(176,190,236,.85)'; x.lineWidth = 2.6; strokePts(x, P, hx, cy);
      x.strokeStyle = 'rgba(176,190,236,.6)'; x.lineWidth = 2; x.beginPath(); x.moveTo(hx, hy + 6); x.quadraticCurveTo(hx + 22 * Math.sin(t * 5), hy - R * .2, hx + P[0][0] * .3, cy + R * .9); x.stroke(); x.globalAlpha = 1; } },
  { em: (x, t) => { const a = E(t, 3.4, 3.6) * (1 - E(t, 4.4, 4.7)); if (a > 0 && Math.sin(t * 31) > .86) glow(x, 520, 760, 260, '170,190,255', .5 * a);
      // the restless ember in the chest
      const em = E(t, 5.0, 5.7) * (1 - E(t, 8.05, 8.4)); if (em <= 0) return; const j = sideJ(manA(t)), cx = A_MAN.x + j.chest[0] * A_MAN.h, cy = A_MAN.y + j.chest[1] * A_MAN.h, fl = .65 + .35 * Math.sin(t * 23) * Math.sin(t * 7.3), jx = 5 * Math.sin(t * 37), jy = 4 * Math.sin(t * 29 + 1);
      glow(x, cx + jx, cy + jy, 120 + 40 * fl, '255,120,50', .55 * em * fl); x.fillStyle = `rgba(255,214,150,${em})`; x.beginPath(); x.arc(cx + jx, cy + jy, 9 + 4 * fl, 0, 6.3); x.fill();
      x.globalCompositeOperation = 'lighter'; for (let k = 0; k < 3; k++) { const ph = (t * 1.3 + k / 3) % 1, rr = 26 + ph * 120; x.strokeStyle = `rgba(255,150,80,${.7 * em * (1 - ph)})`; x.lineWidth = 2.5; x.beginPath(); for (let i = 0; i <= 60; i++) { const th = i / 60 * 6.283, sp = rr + 9 * Math.sin(th * 9 + t * 20 + k) * (1 + Math.sin(th * 3 + t * 11)); i ? x.lineTo(cx + sp * Math.cos(th), cy + sp * Math.sin(th)) : x.moveTo(cx + sp * Math.cos(th), cy + sp * Math.sin(th)); } x.stroke(); } x.globalCompositeOperation = 'source-over'; } },
  fgA];
const camROOM = camTr([[0, 430, 940, 1.12], [2.2, 430, 900, 1.04], [3.0, 510, 880, 1.22], [4.7, 520, 860, 1.3], [5.9, 540, 1050, 1.85], [8.45, 548, 1060, 2.05]]);

// ================= B · lost in the dunes at night; a star lights a path =================
const skyB = plate(1700, 2500, -310, -300, .35, x => { x.fillStyle = vgrad(x, -300, 1300, [[0, '#03061a'], [.55, '#0c1c46'], [1, '#2f4c80']]); x.fillRect(-310, -300, 1700, 2500);
  const r = rng(77); x.save(); x.translate(540, 500); x.rotate(-.5); for (let i = 0; i < 90; i++) { x.fillStyle = `rgba(150,170,240,${.012 + r() * .02})`; x.beginPath(); x.ellipse((r() - .5) * 1700, (r() - .5) * 170, 120 + r() * 200, 40 + r() * 60, 0, 0, 6.3); x.fill(); } x.restore(); starsOn(x, 620, 21, -310, -300, 1700, 1500); });
const YB1 = duneFn(1900, 1000, 80, 31), YB2 = duneFn(2000, 1120, 70, 37), YB3 = duneFn(2200, 1290, 44, 35);
const dB1 = plate(1900, 1500, -410, 800, .55, x => dune(x, -410, 1900, YB1, 500, '#32497f', '#17254e', 'rgba(170,195,250,.35)', 4), 1.2);
const dB2 = plate(2000, 1500, -460, 900, .78, x => dune(x, -460, 2000, YB2, 500, '#213462', '#0e1838', 'rgba(160,185,245,.4)', 5));
const dB3 = plate(2200, 1500, -560, 1100, 1, x => dune(x, -560, 2200, YB3, 600, '#16224a', '#05070f', 'rgba(170,195,255,.55)', 6));
const gB = wx => YB3(wx + 560);
const STAR_B = [790, 610];
function bigStar(x, sx, sy, k, t) { if (k <= 0) return; const tw = 1 + .12 * Math.sin(t * 7); glow(x, sx, sy, 200 * k * tw, '255,226,160', .45 * k); x.globalCompositeOperation = 'lighter'; x.fillStyle = `rgba(255,244,214,${k})`;
  [[1, .03], [.03, 1], [.45, .022], [.022, .45]].forEach(([a, b], i) => { x.save(); x.translate(sx, sy); if (i > 1) x.rotate(.785); x.beginPath(); x.ellipse(0, 0, 150 * a * k * tw, 150 * b * k * tw, 0, 0, 6.3); x.fill(); x.restore(); }); x.beginPath(); x.arc(sx, sy, 12 * k, 0, 6.3); x.fill(); x.globalCompositeOperation = 'source-over'; }
function manB(t) { const w1 = seg(t, 8.0, 9.0), x1 = lerp(250, 372, w1), w2 = E(t, 9.95, 11.1), px = x1 + 150 * w2; const walking = (t < 9.0) || (w2 > 0 && w2 < 1), d = px - 250;
  const look = sh2(t, 9.05, 9.35, 9.75, 9.95); return { px, face: look > .5 ? -1 : 1, pose: { stride: walking ? .1 : .1 * (1 - E(t, 9.0, 9.2)) * (t < 9.5 ? 1 : 0), phase: d / (2 * .1 * 230) * Math.PI, bend: .06 + .05 * (t < 9 ? 1 : 0), nod: .16 - .32 * E(t, 9.5, 9.9), na: [.15 * Math.sin(d / 46 * Math.PI + 3.14) * (walking ? 1 : 0), .2], fa: [.15 * Math.sin(d / 46 * Math.PI) * (walking ? 1 : 0), .2] } }; }
const DESERT = [skyB,
  { em: (x, t) => bigStar(x, STAR_B[0], STAR_B[1], back(t, 9.3, 9.9) * (t > 9.3 ? 1 : 0), t), p: .35 },
  dB1, dB2, dB3,
  { fn: (x, t) => { x.fillStyle = 'rgba(2,3,10,.55)'; const m = manB(t); for (let fx = 150; fx < m.px - 14; fx += 24) { x.beginPath(); x.ellipse(fx, gB(fx) + 7, 6.5, 2.6, 0, 0, 6.3); x.fill(); } } },
  { em: (x, t) => { const k = E(t, 9.5, 10.5); if (k <= 0) return; x.globalCompositeOperation = 'lighter'; const N = 15; for (let i = 0; i < N; i++) { const u = i / (N - 1), a = E(k, u * .8, u * .8 + .2); if (a <= 0) continue; const px = lerp(790, 560, Math.pow(1 - u, 1) * 0 + (1 - u)) * 0 + lerp(600, 790, u) + 26 * Math.sin(u * 5), py = lerp(1262, 1056, Math.pow(u, .7)), s = lerp(1, .22, u);
      x.fillStyle = `rgba(255,206,120,${.5 * a})`; x.beginPath(); x.ellipse(px, py, 58 * s, 9 * s, 0, 0, 6.3); x.fill(); x.fillStyle = `rgba(255,236,190,${.7 * a})`; x.beginPath(); x.ellipse(px, py, 22 * s, 3.5 * s, 0, 0, 6.3); x.fill(); } x.globalCompositeOperation = 'source-over'; } },
  { fn: (x, t) => { const m = manB(t), k = E(t, 9.4, 10.0); hero(x, { x: m.px, y: gB(m.px) + 6, h: 230, face: m.face, pose: m.pose, lit: { amb: [10, 16, 50, .6], key: { side: 1, col: '255,214,150', a: .7 * k }, rims: [{ side: -1, col: '160,188,255', a: .75, w: .016 }, { side: 1, col: '255,214,150', a: k, w: .016 }] }, shadow: { a: .4 * k, sk: .9, sy: .16, blur: 5 } }); } },
  { em: (x, t) => motes(x, t, 26, 5, 0, 900, 1080, 500, '180,200,255', .35) }];
const camDESERT = camTr([[8.0, 400, 1120, 1.5], [9.4, 560, 960, 1.15], [11.1, 620, 1010, 1.32]]);

// ================= C · the burden on his back breaks into birds =================
const skyC = plate(1700, 2500, -310, -300, .4, x => { x.fillStyle = vgrad(x, -300, 1260, [[0, '#0e1230'], [.45, '#3a3162'], [.72, '#a45a70'], [.9, '#ee9c62'], [1, '#ffd08a']]); x.fillRect(-310, -300, 1700, 2500); starsOn(x, 160, 9, -310, -300, 1700, 800);
  const r = rng(14); for (let i = 0; i < 16; i++) { x.fillStyle = `rgba(255,${150 + r() * 60 | 0},${130 + r() * 40 | 0},${.05 + r() * .09})`; x.beginPath(); x.ellipse(-200 + r() * 1500, 760 + r() * 380, 180 + r() * 260, 8 + r() * 14, 0, 0, 6.3); x.fill(); } });
const YC1 = duneFn(1900, 1120, 70, 51), YC3 = duneFn(2200, 1318, 16, 55);
const dC1 = plate(1900, 1500, -410, 900, .6, x => dune(x, -410, 1900, YC1, 500, '#6a4670', '#352448', 'rgba(255,180,130,.4)', 7), 1.2);
const dC3 = plate(2200, 1500, -560, 1100, 1, x => dune(x, -560, 2200, YC3, 600, '#3b2442', '#0c0711', 'rgba(255,176,120,.6)', 8));
const gC = wx => YC3(wx + 560);
const HC = 440;
function manC(t) { const w = seg(t, 10.5, 12.5), px = 285 + 185 * (w - .18 * w * w), d = px - 285, buck = sh2(t, 11.9, 12.6, 13.35, 14.0), rel = E(t, 13.35, 14.3), walking = t < 12.5;
  const pose = { stride: .075 * (1 - E(t, 12.3, 12.6)), phase: d / (2 * .075 * HC) * Math.PI, kneel: .34 * buck, bend: lerp(.5 + .04 * Math.sin(d / 66 * Math.PI * 2) + .12 * buck, -.03, rel), nod: lerp(.35, -.32, rel),
    na: [lerp(.75, .12, rel), lerp(2.3, .2, rel)], fa: [lerp(.9, .1, rel), lerp(2.2, .15, rel)] };
  return { px, py: gC(px) + 8, pose, rel, walking }; }
function boulder(x, bx, by, R, crack, a) { if (a <= 0) return; x.save(); x.globalAlpha = a; x.translate(bx, by); const r = rng(42), pts = []; for (let i = 0; i < 14; i++) { const th = i / 14 * 6.283, rr = R * (.86 + r() * .2); pts.push([rr * Math.cos(th), rr * Math.sin(th) * .92]); }
  x.beginPath(); pts.forEach((p, i) => i ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1])); x.closePath(); const gr = x.createLinearGradient(R, -R, -R, R); gr.addColorStop(0, '#5a4354'); gr.addColorStop(.35, '#2b202e'); gr.addColorStop(1, '#0b070e'); x.fillStyle = gr; x.shadowColor = 'rgba(0,0,0,.5)'; x.shadowBlur = 30; x.fill(); x.shadowColor = 'transparent';
  x.save(); x.clip(); x.strokeStyle = 'rgba(255,190,140,.5)'; x.lineWidth = 6; x.beginPath(); x.arc(0, 0, R * .97, -1.3, .3); x.stroke(); x.fillStyle = 'rgba(0,0,0,.18)'; for (let i = 0; i < 9; i++) { x.beginPath(); x.ellipse((r() - .5) * R * 1.5, (r() - .5) * R * 1.5, 14 + r() * 30, 8 + r() * 16, r() * 3, 0, 6.3); x.fill(); } x.restore();
  if (crack > 0) { const r2 = rng(6); x.globalCompositeOperation = 'lighter'; x.lineCap = 'round'; for (let k = 0; k < 6; k++) { const th = k / 6 * 6.283 + r2() * .6; let px = 0, py = 0; x.beginPath(); x.moveTo(0, 0); for (let s = 1; s <= 6; s++) { if (s / 6 > crack + .15) break; px = Math.cos(th + (r2() - .5) * .9) * R * s / 6; py = Math.sin(th + (r2() - .5) * .9) * R * s / 6 * .92; x.lineTo(px, py); }
      x.strokeStyle = `rgba(255,170,90,${.5 * crack})`; x.lineWidth = 12; x.stroke(); x.strokeStyle = `rgba(255,240,200,${crack})`; x.lineWidth = 3.5; x.stroke(); } glowAt(x, 0, 0, R * 1.3, '255,190,110', .5 * crack * crack); x.globalCompositeOperation = 'source-over'; }
  x.restore(); }
const bCentre = (m) => { const j = sideJ(m.pose); const c = j.at(j.S, .1, -.37); return [m.px + c[0] * HC, m.py + c[1] * HC]; };
const BURST = 13.32;
const BURDEN = [skyC,
  { em: (x, t) => { const k = E(t, 13.2, 15.0); glow(x, 900, 1180, 380 + 160 * k, '255,200,130', .3 + .25 * k); x.fillStyle = `rgba(255,236,196,${.9 * k})`; x.beginPath(); x.arc(900, 1215 - 50 * k, 70, 0, 6.3); x.fill(); }, p: .4 },
  dC1, dC3,
  { fn: (x, t) => { const m = manC(t); x.fillStyle = 'rgba(8,4,12,.5)'; for (let fx = 170; fx < m.px - 16; fx += 40) { x.beginPath(); x.ellipse(fx, gC(fx) + 9, 12, 4, 0, 0, 6.3); x.fill(); } } },
  { fn: (x, t) => { const m = manC(t), [bx, by] = bCentre(m), R = .34 * HC, k = E(t, BURST, BURST + .35), shake = E(t, 12.6, BURST) * (1 - k) * 4;
      boulder(x, bx + shake * Math.sin(t * 60), by + shake * Math.cos(t * 47), R * (1 + .12 * k), E(t, 12.55, BURST), 1 - k);
      if (k < 1) { const j = sideJ(m.pose), hd = j.at(j.S, -.12, .13), sh = j.at(j.S, .03, -.02); x.globalAlpha = 1 - k; x.strokeStyle = '#3a2618'; x.lineWidth = 7; x.lineCap = 'round'; [[-.2, .1], [.25, .3]].forEach(([o1, o2]) => { x.beginPath(); x.moveTo(m.px + hd[0] * HC, m.py + hd[1] * HC); x.quadraticCurveTo(m.px + (sh[0] + .03) * HC, m.py + (sh[1] - .06) * HC, bx + R * o1, by + R * (o2 - .5)); x.stroke(); }); x.globalAlpha = 1; }
      if (k > 0 && k < 1) { const r = rng(3); x.fillStyle = `rgba(30,22,34,${1 - k})`; for (let i = 0; i < 16; i++) { const th = r() * 6.283, d = R * (.4 + 1.5 * k) * (.5 + r()); x.beginPath(); x.arc(bx + d * Math.cos(th), by + d * Math.sin(th) + 260 * k * k, (10 + r() * 22) * (1 - k * .6), 0, 6.3); x.fill(); } } } },
  { fn: (x, t) => { const m = manC(t), k = m.rel; hero(x, { x: m.px, y: m.py, h: HC, face: 1, pose: m.pose, lit: { amb: [44, 22, 54, .42 - .22 * k], key: { side: 1, col: '255,196,136', a: .55 + .3 * k }, rims: [{ side: 1, col: '255,226,176', a: .95, w: .014 }] }, shadow: { a: .5, sk: -1.0, sy: .14, blur: 7 } }); } },
  { em: (x, t) => { const k = seg(t, BURST, 15.4); if (k <= 0) return; const [bx, by] = bCentre(manC(BURST)); glow(x, bx, by, 260 * (1 + k), '255,220,160', .55 * (1 - E(t, BURST, BURST + .9)));
      const r = rng(19); for (let i = 0; i < 22; i++) { const th = -1.9 + r() * 2.1, sp = 260 + r() * 520, del = r() * .22, u = Math.max(0, k - del * .3), e = 1 - Math.pow(1 - u, 2.2), px = bx + Math.cos(th) * sp * e * .6 + 380 * u * u, py = by + Math.sin(th) * sp * e * .55 - 560 * u * u + 20 * Math.sin(t * 3 + i), s = (9 + r() * 12) * (1 - .45 * u);
        if (u > 0) bird(x, px, py, s, t * (11 + r() * 5) + i, `rgba(255,${240 - 20 * r() | 0},${205 - 30 * r() | 0},${Math.min(1, u * 8) * (1 - E(t, 14.9, 15.3))})`); }
      motes(x, t, 30, 77, bx - 260, by - 500, 620, 640, '255,220,160', .8 * E(t, BURST, BURST + .5) * (1 - E(t, 14.6, 15.2)), 60); } }];
const camBURDEN = camTr([[10.5, 420, 1060, 1.38], [12.5, 480, 1040, 1.5], [13.3, 480, 1030, 1.52], [14.2, 540, 900, 1.16], [15.3, 560, 860, 1.1]]);

// ================= D · a tangle he cannot manage — rearranged into a perfect star =================
const bgD = plate(1500, 2400, -210, -240, 1, x => { x.fillStyle = '#04090d'; x.fillRect(-210, -240, 1500, 2400); glowAt(x, 540, 720, 1150, '26,66,78', .95); x.fillStyle = vgrad(x, 1452, 2160, [[0, '#07141a'], [1, '#020507']]); x.fillRect(-210, 1452, 1500, 800); x.fillStyle = 'rgba(120,180,190,.14)'; x.fillRect(-210, 1452, 1500, 2);
  const r = rng(5); for (let i = 0; i < 50; i++) { x.fillStyle = `rgba(0,0,0,${.03 + r() * .04})`; x.beginPath(); x.ellipse(-210 + r() * 1500, -240 + r() * 2400, 100 + r() * 240, 60 + r() * 160, r() * 3, 0, 6.3); x.fill(); } });
const KC = [540, 770], KR = 225;
const STARP = (() => { const P = [], R = KR, pt = (a, r) => [r * Math.cos(a - Math.PI / 2), r * Math.sin(a - Math.PI / 2)];
  for (let i = 0; i <= 96; i++) P.push(pt(i / 96 * 6.283, R));                                       // outer ring
  for (let s = 0; s < 2; s++) for (let i = 0; i <= 4; i++) P.push(pt(i * Math.PI / 2 + s * Math.PI / 4, R));   // two squares: the 8-point khatam
  for (let i = 0; i <= 8; i++) P.push(pt(i * 3 * Math.PI / 4, R * .9));                                // 8/3 star inside
  for (let i = 0; i <= 48; i++) P.push(pt(i / 48 * 6.283 + Math.PI * 9 / 4 * 0, R * .36));               // heart ring
  const Ls = [0]; for (let i = 1; i < P.length; i++) Ls.push(Ls[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); return { P, Ls, len: Ls[Ls.length - 1] }; })();
const ORD0 = 18.56, ORD1 = 20.75;
function manD(t) { const reach = sh2(t, 15.0, 15.6, 16.7, 17.3), slump = sh2(t, 16.9, 17.6, 18.5, 19.2), ord = E(t, ORD0, ORD1), head = sh2(t, 16.9, 17.5, 18.4, 19.0);
  return { sit: .05 * slump, up: .7 * slump + .9 * ord * (1 - slump), la: [lerp(.12, 2.55, head), lerp(.1, .55, head)], ra: [lerp(.12, 2.75, reach) + .04 * Math.sin(t * 9) * reach, lerp(.1, .25, reach)] }; }
const THREAD = [bgD,
  { em: (x, t) => { const ord = E(t, ORD0, ORD1); glow(x, KC[0], KC[1], 480 + 160 * ord, '255,196,110', .26 * ord); glow(x, 540, 1452, 420, '255,196,110', .22 * ord); } },
  { fn: (x, t) => { const un = E(t, ORD0, ORD0 + 1.5), tight = 1 - .1 * sh2(t, 15.2, 15.7, 16.6, 17.2); if (un >= 1) return; const P = tanglePts(KR * .98 * tight * (1 - .25 * un), t * .3 + 3 * un * un, 23, 1500), n = Math.ceil(P.length * (1 - un));
      x.lineJoin = 'round'; x.lineCap = 'round'; x.strokeStyle = 'rgba(40,6,6,.8)'; x.lineWidth = 8; strokePts(x, P, KC[0], KC[1], n); x.strokeStyle = '#c0322a'; x.lineWidth = 4.2; strokePts(x, P, KC[0], KC[1], n); x.strokeStyle = 'rgba(255,150,120,.5)'; x.lineWidth = 1.3; strokePts(x, P.map(p => [p[0] - 1.5, p[1] - 1.5]), KC[0], KC[1], n);
      // the loose end he pulls on
      const reach = sh2(t, 15.0, 15.6, 16.7, 17.3); if (reach > .05) { const hx = 540 + (.122 + .17 * Math.sin(2.75 * reach) + .16 * Math.sin(3.0 * reach)) * 430 * .98, hy = 1452 + (-.775 + .17 * Math.cos(2.75 * reach) + .19 * Math.cos(3.0 * reach)) * 430; x.globalAlpha = reach; x.strokeStyle = '#c0322a'; x.lineWidth = 3.4; x.beginPath(); x.moveTo(hx, hy); x.quadraticCurveTo(hx + 30 + 16 * Math.sin(t * 9), (hy + KC[1] + KR * .7) / 2, KC[0] + P[0][0] * .4, KC[1] + KR * .62); x.stroke(); x.globalAlpha = 1; } } },
  { em: (x, t) => { const u = E(t, ORD0 + .15, ORD1); if (u <= 0) return; const L = STARP.len * u; x.save(); x.translate(KC[0], KC[1]); x.rotate(.12 * (1 - u)); x.lineJoin = 'round'; x.lineCap = 'round';
      const path = () => { x.beginPath(); for (let i = 0; i < STARP.P.length; i++) { if (STARP.Ls[i] > L) { const a = STARP.P[i - 1], b = STARP.P[i], f = (L - STARP.Ls[i - 1]) / (STARP.Ls[i] - STARP.Ls[i - 1]); x.lineTo(lerp(a[0], b[0], f), lerp(a[1], b[1], f)); return [lerp(a[0], b[0], f), lerp(a[1], b[1], f)]; } i ? x.lineTo(STARP.P[i][0], STARP.P[i][1]) : x.moveTo(STARP.P[i][0], STARP.P[i][1]); } return STARP.P[STARP.P.length - 1]; };
      x.strokeStyle = 'rgba(255,170,70,.35)'; x.lineWidth = 10; path(); x.stroke(); x.strokeStyle = '#ffe6ae'; x.lineWidth = 4; const tip = path(); x.stroke();
      if (u < 1) { x.globalCompositeOperation = 'lighter'; glowAt(x, tip[0], tip[1], 90, '255,236,190', 1); x.globalCompositeOperation = 'source-over'; } x.restore();
      motes(x, t, 34, 61, 200, 380, 680, 760, '255,220,150', .8 * u, 30); } },
  { fn: (x, t) => { const ord = E(t, ORD0 + .2, ORD1); hero(x, { x: 540, y: 1452, h: 430, view: 'back', pose: manD(t), lit: { amb: [8, 22, 32, .66 - .14 * ord], rims: [{ side: 1, col: ord > .02 ? '255,214,140' : '120,176,196', a: .45 + .55 * ord, w: .013 }, { side: -1, col: ord > .02 ? '255,214,140' : '120,176,196', a: .45 + .55 * ord, w: .013 }, { side: 0, dy: -1.2, col: '255,220,160', a: ord, w: .012 }] } });
      x.fillStyle = 'rgba(0,0,0,.45)'; x.beginPath(); x.ellipse(540, 1458, 110, 10, 0, 0, 6.3); x.fill(); } }];
const camTHREAD = camTr([[14.9, 540, 1000, 1.0], [18.5, 540, 960, 1.07], [21.5, 540, 900, 1.2]]);

// ================= E · two roads; one is lit for him =================
const HZ = 1010;
const skyE = plate(1700, 2000, -310, -300, .5, x => { x.fillStyle = vgrad(x, -300, HZ + 40, [[0, '#080d26'], [.6, '#262a58'], [.88, '#5a4470'], [1, '#8a5a6c']]); x.fillRect(-310, -300, 1700, 2000); starsOn(x, 260, 44, -310, -300, 1700, 1000);
  glowAt(x, 900, HZ, 520, '255,170,100', .55); const r = rng(8); for (let i = 0; i < 26; i++) { x.save(); x.translate(-250 + r() * 640, 520 + r() * 420); x.scale(2.6, 1); glowAt(x, 0, 0, 90 + r() * 110, '5,6,16', .55 + r() * .3); x.restore(); } });
const RDL = [[500, 1300], [540, 1300], [262, HZ + 2], [248, HZ + 2]], RDR = [[540, 1300], [582, 1300], [846, HZ + 2], [828, HZ + 2]];
const quad = (x, q) => { x.beginPath(); q.forEach((p, i) => i ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1])); x.closePath(); };
const gndE = plate(1700, 1400, -310, 900, 1, x => { x.fillStyle = '#120f20'; x.beginPath(); x.moveTo(-310, HZ + 6); for (let i = 0; i <= 1700; i += 20) x.lineTo(-310 + i, HZ + 4 * Math.sin(i * .02) - 14 * Math.exp(-Math.pow((i - 500) / 90, 2))); x.lineTo(1390, 2300); x.lineTo(-310, 2300); x.fill();
  x.fillStyle = vgrad(x, HZ, 1900, [[0, '#1b1930'], [.5, '#0e0c1a'], [1, '#050409']]); x.fillRect(-310, HZ + 6, 1700, 1300);
  x.fillStyle = '#34304a'; quad(x, RDL); x.fill(); quad(x, RDR); x.fill(); quad(x, [[500, 1300], [582, 1300], [690, 2000], [380, 2000]]); x.fill();
  x.fillStyle = 'rgba(4,4,12,.5)'; quad(x, [[RDL[0][0], 1300], [RDL[1][0], 1300], [RDL[2][0], HZ], [RDL[3][0], HZ]]); x.fill();
  x.fillStyle = '#08070f'; x.fillRect(196, HZ - 120, 7, 124); x.strokeStyle = '#08070f'; x.lineWidth = 4; [[-34, -150], [30, -165], [-20, -190], [44, -128]].forEach(([dx, dy]) => { x.beginPath(); x.moveTo(199, HZ - 100); x.quadraticCurveTo(199 + dx * .3, HZ + dy * .8, 199 + dx, HZ + dy); x.stroke(); });
  x.fillStyle = '#2a1830'; dome(x, 880, HZ + 2, 22); x.fillRect(912, HZ - 56, 6, 60); x.fillRect(850, HZ - 14, 60, 18);
  x.fillStyle = '#0a0812'; x.fillRect(536, 1210, 8, 96); x.beginPath(); x.moveTo(544, 1216); x.lineTo(600, 1216); x.lineTo(614, 1228); x.lineTo(600, 1240); x.lineTo(544, 1240); x.fill(); x.beginPath(); x.moveTo(536, 1244); x.lineTo(484, 1244); x.lineTo(470, 1256); x.lineTo(484, 1268); x.lineTo(536, 1268); x.fill(); });
const LAMPS = [.1, .3, .5, .68, .84].map(u => ({ u, x: lerp(606, 852, u) + 30 * (1 - u), y: lerp(1296, HZ + 3, u), s: lerp(1, .2, u) }));
const pickT = 22.2;
function manE(t) { const w = E(t, 22.75, 24.0), hes = (1 - E(t, 22.2, 22.7)); return { x: 540 + 104 * w + 9 * Math.sin(t * 2.6) * hes, y: 1470 - 128 * w - 5 * Math.abs(Math.sin(t * 6.5)) * (w > 0 && w < 1 ? 1 : 0), h: 340 - 84 * w, w }; }
const ROADS = [skyE, gndE,
  { em: (x, t) => { const k = E(t, pickT, pickT + 1.1); if (k > 0) { x.globalCompositeOperation = 'lighter'; x.fillStyle = `rgba(255,186,110,${.16 * k})`; quad(x, RDR); x.fill(); x.globalCompositeOperation = 'source-over'; glow(x, 880, HZ, 260, '255,200,130', .35 * k); }
      LAMPS.forEach((l, i) => { const a = back(t, pickT + .1 + i * .17, pickT + .4 + i * .17) * (t > pickT + .1 + i * .17 ? 1 : 0); if (a <= 0) return; const ly = l.y - 150 * l.s; glow(x, l.x, ly, 120 * l.s * a, '255,190,110', .6); x.fillStyle = 'rgba(255,232,180,1)'; x.beginPath(); x.roundRect(l.x - 11 * l.s, ly - 15 * l.s, 22 * l.s, 30 * l.s, 5 * l.s); x.fill(); glow(x, l.x - 30 * l.s, l.y, 110 * l.s, '255,180,100', .5 * a); }); } },
  { fn: (x, t) => { LAMPS.forEach(l => { x.fillStyle = '#07060d'; x.fillRect(l.x - 3 * l.s, l.y - 136 * l.s, 6 * l.s, 138 * l.s); x.beginPath(); x.moveTo(l.x - 17 * l.s, l.y - 164 * l.s); x.lineTo(l.x, l.y - 182 * l.s); x.lineTo(l.x + 17 * l.s, l.y - 164 * l.s); x.fill(); }); } },
  { fn: (x, t) => { const m = manE(t), k = E(t, pickT, pickT + .9); x.fillStyle = 'rgba(0,0,0,.45)'; x.beginPath(); x.ellipse(m.x, m.y + 5, m.h * .2, m.h * .025, 0, 0, 6.3); x.fill();
      hero(x, { x: m.x, y: m.y, h: m.h, view: 'back', pose: { la: [.12 + .1 * Math.sin(t * 6.5) * (m.w > 0 && m.w < 1 ? 1 : 0), .1], ra: [.12 - .1 * Math.sin(t * 6.5) * (m.w > 0 && m.w < 1 ? 1 : 0), .1] }, lit: { amb: [12, 14, 44, .62], rims: [{ side: 1, col: '255,200,130', a: .15 + .85 * k, w: .016 }, { side: -1, col: '130,150,220', a: .4, w: .012 }, { side: 0, dy: -1.2, col: '255,210,150', a: .7 * k, w: .01 }] } }); } },
  { em: (x, t) => motes(x, t, 24, 15, 520, 880, 520, 420, '255,210,150', .6 * E(t, pickT + .3, pickT + 1.2), 20) }];
const camROADS = camTr([[21.1, 540, 1130, 1.08], [22.3, 560, 1120, 1.14], [24.1, 650, 1090, 1.34]]);

// ================= F · sunset: peace in what He sees for him; the sky far wider than his view; آمين =================
const SUN = [540, 905];
const skyF = plate(1700, 3400, -310, -1500, 1, x => { x.fillStyle = vgrad(x, -1500, 1085, [[0, '#04061a'], [.42, '#141848'], [.64, '#4a2c6c'], [.8, '#b84a66'], [.91, '#f08a4c'], [1, '#ffd480']]); x.fillRect(-310, -1500, 1700, 2590);
  const r = rng(31); for (let i = 0; i < 22; i++) { const cy = 520 + r() * 480; x.fillStyle = `rgba(255,${130 + r() * 80 | 0},${110 + r() * 50 | 0},${.06 + r() * .1})`; x.beginPath(); x.ellipse(-250 + r() * 1580, cy, 200 + r() * 320, 7 + r() * 16, 0, 0, 6.3); x.fill(); }
  // water
  x.fillStyle = vgrad(x, 1085, 1420, [[0, '#f2a25c'], [.25, '#a8506a'], [.7, '#3a2054'], [1, '#150c24']]); x.fillRect(-310, 1085, 1700, 600);
  const r2 = rng(4); for (let i = 0; i < 90; i++) { const wy = 1092 + Math.pow(r2(), 1.6) * 300; x.fillStyle = `rgba(20,8,30,${.08 + r2() * .1})`; x.fillRect(-310 + r2() * 1700, wy, 60 + r2() * 200, 2 + (wy - 1085) * .012); }
});
const shoreF = plate(1700, 700, -310, 500, 1, x => { x.fillStyle = '#2b1230'; x.fillRect(-310, 1056, 1700, 32);
  townSkyline(x, 1500, 1082, 9, 12); x.fillStyle = '#220d28';
  dome(x, 250, 1010, 74); x.fillRect(160, 1008, 180, 80); dome(x, 150, 1040, 30); dome(x, 350, 1040, 30); [[92, 330], [408, 330]].forEach(([mx, mh]) => { x.fillRect(mx - 9, 1084 - mh, 18, mh); x.fillRect(mx - 15, 1084 - mh * .72, 30, 8); x.fillRect(mx - 14, 1084 - mh * .42, 28, 7); x.beginPath(); x.moveTo(mx - 11, 1084 - mh); x.lineTo(mx, 1084 - mh - 46); x.lineTo(mx + 11, 1084 - mh); x.fill(); });
  x.fillRect(249, 1010 - 74 * 1.55 - 30, 3, 34); [[820, 210, .12, 3], [900, 260, -.1, 4], [980, 190, .16, 5], [-80, 230, .1, 6]].forEach(([px, ph, ln, sd]) => palm(x, px, 1086, ph, ln, sd)); });
const hillF = plate(1900, 900, -410, 1300, 1, x => { x.fillStyle = vgrad(x, 1340, 1900, [[0, '#1a0d1e'], [1, '#050308']]); x.beginPath(); x.moveTo(-410, 2200); x.lineTo(-410, 1440); x.bezierCurveTo(100, 1420, 300, 1352, 540, 1350); x.bezierCurveTo(800, 1352, 1000, 1410, 1490, 1450); x.lineTo(1490, 2200); x.fill();
  x.strokeStyle = 'rgba(255,170,110,.5)'; x.lineWidth = 3; x.beginPath(); x.moveTo(-410, 1440); x.bezierCurveTo(100, 1420, 300, 1352, 540, 1350); x.bezierCurveTo(800, 1352, 1000, 1410, 1490, 1450); x.stroke();
  const r = rng(12); x.strokeStyle = '#0b0610'; x.lineWidth = 3; x.lineCap = 'round'; for (let i = 0; i < 120; i++) { const gx = -400 + r() * 1880, u = (gx - 540) / 950, gy = 1352 + 96 * u * u + 6; x.beginPath(); x.moveTo(gx, gy + 8); x.quadraticCurveTo(gx + (r() - .5) * 10, gy - 12, gx + (r() - .5) * 26, gy - 18 - r() * 20); x.stroke(); } });
const fgF = plate(2100, 800, -510, 1460, 1.3, x => { x.fillStyle = '#030205'; const r = rng(2); x.beginPath(); x.moveTo(-510, 2300); x.lineTo(-510, 1640); for (let i = 0; i <= 2100; i += 30) x.lineTo(-510 + i, 1650 + 30 * Math.sin(i * .004) - (r() < .3 ? 40 + r() * 90 : 0)); x.lineTo(1590, 2300); x.fill(); }, 6);
function manF(t) { const up = sh2(t, 26.6, 27.5, 28.9, 29.5), pr = E(t, 29.15, 30.0), br = .004 * Math.sin(t * 1.9); return { sit: 1 + br, up: .85 * up + .35 * pr, la: [lerp(.3, .58, pr), lerp(.4, 1.85, pr) + .02 * Math.sin(t * 2.4)], ra: [lerp(.3, .58, pr), lerp(.4, 1.85, pr) + .02 * Math.sin(t * 2.4 + 1)] }; }
const DUSK = [skyF,
  { fn: (x, t) => { const k = E(t, 26.3, 27.9); if (k <= 0) return; const r = rng(88); for (let i = 0; i < 420; i++) { const sx = -200 + r() * 1480, sy = -900 + r() * 1380, tw = .55 + .45 * Math.sin(t * (1 + r() * 3) + r() * 6), f = clamp((560 - sy) / 300); x.fillStyle = `rgba(235,238,255,${k * tw * f * (.3 + r() * .7)})`; x.beginPath(); x.arc(sx, sy, r() < .05 ? 2.6 : .8 + r() * 1.4, 0, 6.3); x.fill(); } } },
  { em: (x, t) => { glow(x, SUN[0], SUN[1], 460, '255,196,120', .32 + .12 * E(t, 29.2, 30.6)); { const sg = x.createRadialGradient(SUN[0], SUN[1] - 30, 10, SUN[0], SUN[1], 128); sg.addColorStop(0, '#fffbe8'); sg.addColorStop(1, '#ffd98c'); x.fillStyle = sg; } x.beginPath(); x.arc(SUN[0], SUN[1], 128, 0, 6.3); x.fill();
      x.globalCompositeOperation = 'lighter'; const r = rng(71); for (let i = 0; i < 70; i++) { const u = r(), wy = 1090 + u * 250, sp = 26 + u * 190, ph = Math.sin(t * (1.2 + r() * 2.4) + r() * 6.3), w = (14 + r() * 60) * (.5 + u); if (ph < -.2) continue; x.fillStyle = `rgba(255,${214 + r() * 30 | 0},160,${(.25 + .5 * ph) * (1 - u * .6)})`; x.fillRect(SUN[0] + (r() - .5) * 2 * sp - w / 2, wy, w, 2.2 + u * 2.6); } x.globalCompositeOperation = 'source-over';
      const k = E(t, 26.9, 27.7) * (1 - E(t, 29.0, 29.6)); bigStar(x, 730, 330, k, t); if (k > 0) { x.globalCompositeOperation = 'lighter'; const u = seg(t, 27.6, 28.3); if (u > 0 && u < 1) { const gx = lerp(250, 470, u), gy = lerp(120, 250, u), gr = x.createLinearGradient(gx - 150, gy - 88, gx, gy); gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(1, `rgba(255,250,235,${Math.sin(u * 3.14)})`); x.strokeStyle = gr; x.lineWidth = 3.5; x.lineCap = 'round'; x.beginPath(); x.moveTo(gx - 150, gy - 88); x.lineTo(gx, gy); x.stroke(); } x.globalCompositeOperation = 'source-over'; } } },
  shoreF,
  { fn: (x, t) => { const r = rng(6); for (let i = 0; i < 7; i++) { const ph = (t * .035 + r()) % 1, bx = -120 + ph * 1320, by = 700 + r() * 300 + 16 * Math.sin(t * 1.4 + i); bird(x, bx, by, 10 + r() * 9, t * (7 + r() * 3) + i, 'rgba(32,12,34,.9)'); } } },
  hillF,
  { fn: (x, t) => { const pr = E(t, 29.2, 30.2); x.fillStyle = '#143a36'; x.beginPath(); x.ellipse(540, 1358, 190, 16, 0, 0, 6.3); x.fill(); x.strokeStyle = 'rgba(232,186,104,.65)'; x.lineWidth = 2.5; x.beginPath(); x.ellipse(540, 1358, 176, 12, 0, 0, 6.3); x.stroke();
      hero(x, { x: 540, y: 1362, h: 440, view: 'back', pose: manF(t), lit: { amb: [34, 12, 40, .68 - .12 * pr], rims: [{ side: 1, col: '255,206,136', a: 1, w: .015 }, { side: -1, col: '255,206,136', a: 1, w: .015 }, { side: 0, dy: -1.3, col: '255,226,170', a: 1, w: .014 }] } }); } },
  { em: (x, t) => { const pr = E(t, 29.3, 30.4); if (pr > 0) { glow(x, 540, 1180, 340, '255,220,160', .2 * pr); motes(x, t, 60, 9, 140, 700, 800, 760, '255,226,170', .9 * pr, 70); } } },
  fgF];
const camDUSK = camTr([[23.6, 540, 1160, 1.5], [26.5, 540, 1120, 1.27], [27.9, 540, 640, 1.0], [28.9, 540, 640, 1.0], [29.9, 540, 1110, 1.3], [DUR, 540, 1090, 1.42]]);

[ROOM, DESERT, BURDEN, THREAD, ROADS, DUSK].forEach(L => L.forEach(l => { if (l.em) { const f = l.em; l.em = (x, t) => { if (x === bl) { x.save(); x.globalAlpha = .3; f(x, t); x.restore(); } else f(x, t); }; } }));
const SHOTS = [[0, 8.4, ROOM, camROOM], [8.1, 10.95, DESERT, camDESERT], [10.65, 15.2, BURDEN, camBURDEN], [14.9, 21.4, THREAD, camTHREAD], [21.1, 23.95, ROADS, camROADS], [23.65, DUR, DUSK, camDUSK]];
const GRADES = [(g, t) => { g.save(); g.globalCompositeOperation = 'overlay'; g.globalAlpha = .5; const f = Math.floor(t * 30); g.translate(-((f * 73) % 256), -((f * 151) % 256)); g.fillStyle = g.createPattern(grain, 'repeat'); g.fillRect(0, 0, W + 256, H + 256); g.restore(); },
  (g, t) => { if (NOSUB) return; for (const [t0, t1, s] of EN) { const a = E(t, t0 + .1, t0 + .4) * (1 - E(t, t1 - .3, t1)); if (a <= 0) continue; g.save(); g.globalAlpha = a * .92; g.textAlign = 'center'; g.direction = 'ltr'; g.font = 'italic 400 40px Amiri'; g.shadowColor = 'rgba(0,0,0,.95)'; g.shadowBlur = 12; g.fillStyle = '#f4ecdc'; g.fillText(s, W / 2, 345); g.restore(); } }];
