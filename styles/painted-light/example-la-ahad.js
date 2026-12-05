// ===== لا أحد يستحق — v2: painted-light scenes + rigged characters, timed to the 46.4 s audio =====
const DUR = 46.4;
const HOOK = '', HOOK_END = 0, BIG = ['', -9, -9];
const CAP_Y = 250;
const CREDIT = '', SRC = '';
const CUES = [
  [0.00, 2.52, 'يعني إيه بنت في الزمن اللي احنا فيه ده', 0, [['يعني',0.00,0.30],['إيه',0.30,0.50],['بنت',0.50,0.90],['في',0.90,1.30],['الزمن',1.30,1.72],['اللي',1.72,1.90],['احنا',1.90,2.12],['فيه',2.12,2.36],['ده',2.36,2.52]]],
  [2.52, 5.48, 'مش بتكلم شباب ومحافظة على نفسها', 0, [['مش',2.52,2.86],['بتكلم',2.86,3.50],['شباب',3.50,3.96],['ومحافظة',3.96,4.80],['على',4.80,4.94],['نفسها',4.94,5.48]]],
  [5.48, 8.40, 'دي تيجي يوم القيامة من السبعة', 0, [['دي',5.48,6.10],['تيجي',6.10,6.54],['يوم',6.54,6.74],['القيامة',6.74,7.42],['من',7.42,7.80],['السبعة',7.80,8.40]]],
  [8.40, 10.94, 'الذين يظلّهم الله في ظلّه', 1, [['الذين',8.40,8.94],['يظلّهم',8.94,9.64],['الله',9.64,9.98],['في',9.98,10.40],['ظلّه',10.40,10.94]]],
  [10.94, 12.78, 'يوم لا ظلّ إلا ظلّه', 1, [['يوم',10.94,11.34],['لا',11.34,11.58],['ظلّ',11.58,11.90],['إلا',11.90,12.32],['ظلّه',12.32,12.78]]],
  [12.78, 15.66, 'منهم إيه؟ شابٌّ نشأ في عبادة الله', 0, [['منهم',12.78,13.24],['إيه؟',13.24,13.74],['شابٌّ',13.74,14.24],['نشأ',14.24,14.94],['في',14.94,15.06],['عبادة',15.06,15.46],['الله',15.46,15.66]]],
  [15.66, 18.30, 'طيب.. وهي نشأت في عبادة الله', 0, [['طيب..',15.66,16.40],['وهي',16.40,16.66],['نشأت',16.66,17.44],['في',17.44,17.64],['عبادة',17.64,18.08],['الله',18.08,18.30]]],
  [18.30, 21.52, 'حفظت نفسها وحفظت على كرامتها', 0, [['حفظت',18.30,19.20],['نفسها',19.20,19.64],['وحفظت',19.64,20.66],['على',20.66,20.82],['كرامتها',20.82,21.52]]],
  [21.52, 25.30, 'وشرفها وعزّها وأبوها وأمها', 0, [['وشرفها',21.52,22.60],['وعزّها',22.60,23.62],['وأبوها',23.62,24.50],['وأمها',24.50,25.30]]],
  [25.30, 28.82, 'كل ده يرفعها في الدنيا والآخرة', 0, [['كل',25.30,25.86],['ده',25.86,26.24],['يرفعها',26.24,26.94],['في',26.94,27.12],['الدنيا',27.12,27.70],['والآخرة',27.70,28.82]]],
  [28.82, 31.88, 'والله.. مرة واتنين وتلاتة وأقولها مية', 0, [['والله..',28.82,29.70],['مرة',29.70,29.98],['واتنين',29.98,30.58],['وتلاتة',30.58,31.24],['وأقولها',31.24,31.62],['مية',31.62,31.88]]],
  [31.88, 34.68, 'أقسم بالله لكل بنت', 1, [['أقسم',31.88,32.54],['بالله',32.54,33.24],['لكل',33.24,34.28],['بنت',34.28,34.68]]],
  [34.68, 39.84, 'ما في حدّ يستحق إنك تعصي ربنا عشانه', 0, [['ما',34.68,35.46],['في',35.46,35.60],['حدّ',35.60,36.04],['يستحق',36.04,36.90],['إنك',36.90,38.12],['تعصي',38.12,38.80],['ربنا',38.80,39.26],['عشانه',39.26,39.84]]],
  [39.84, 41.68, 'والله العظيم', 0, [['والله',39.84,40.94],['العظيم',40.94,41.68]]],
  [41.68, 45.92, 'ما في حدّ يستحق إنك تفضحي أبوك عشانه', 1, [['ما',41.68,42.24],['في',42.24,42.40],['حدّ',42.40,42.80],['يستحق',42.80,43.54],['إنك',43.54,44.10],['تفضحي',44.10,44.72],['أبوك',44.72,45.26],['عشانه',45.26,45.92]]]];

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

const G = PAL_G, rimsBoth = (col, a, w = .014) => [{ side: 1, col, a, w }, { side: -1, col, a, w }];
const mixc = (a, b, k) => a.map((v, i) => Math.round(lerp(v, b[i], k))).join(',');
function handS(f) { const p = f.pose, j = sideJ(p), J = j.at(j.S, -.03, -.008), [a1, a2] = p.na || [.08, .12], ex = J[0] + .17 * Math.sin(a1), ey = J[1] + .17 * Math.cos(a1); return [f.x + (f.face || 1) * (ex + .2 * Math.sin(a1 + a2)) * f.h, f.y + (ey + .2 * Math.cos(a1 + a2)) * f.h]; }
function heart(x, cx, cy, s) { x.beginPath(); x.moveTo(cx, cy + s * .9); x.bezierCurveTo(cx - s * 1.5, cy - s * .2, cx - s * .6, cy - s * 1.15, cx, cy - s * .35); x.bezierCurveTo(cx + s * .6, cy - s * 1.15, cx + s * 1.5, cy - s * .2, cx, cy + s * .9); x.fill(); }
function pearl(x, px, py, k, t) { const fl = 1 + .08 * Math.sin(t * 5); glow(x, px, py, 85 * k * fl, '255,226,170', .32 * k); x.fillStyle = `rgba(255,248,226,${Math.min(1, k)})`; x.beginPath(); x.arc(px, py, 9 * Math.min(1.3, k), 0, 6.3); x.fill(); }

// ================= 1 · her room: the phone lights up — she leaves it face down and turns to the mushaf =================
const G1 = { x: 540, y: FL + 14, h: 450 }, PH = [300, FL + 86];
const BUB = [[-40, -150, -1.2, 0], [70, -250, -.6, 1], [-70, -370, .45, 0], [50, -480, 1.25, 1]];
function girl1(t) { const rd = E(t, 2.9, 4.0), br = .01 * Math.sin(t * 2.1); return { pal: G, kneel: 1, bend: .06 + .14 * rd + br, nod: .08 + .3 * rd, na: [lerp(.5, .78, rd), lerp(.5, .6, rd)], fa: [lerp(.4, .8, rd), lerp(.5, .55, rd)] }; }
const ROOM = [bgA,
  { em: (x, t) => { x.globalCompositeOperation = 'lighter'; for (let i = 0; i < 4; i++) { const fl = .8 + .2 * Math.sin(t * .7 + i * 1.7), gr = x.createLinearGradient(830, 500, 400, 1500); gr.addColorStop(0, `rgba(130,165,255,${.08 * fl})`); gr.addColorStop(1, 'rgba(130,165,255,0)'); x.fillStyle = gr; x.beginPath(); x.moveTo(700 + i * 66, 420 + (i % 2) * 60); x.lineTo(770 + i * 66, 420 + (i % 2) * 60); x.lineTo(380 + i * 130, 1620); x.lineTo(180 + i * 130, 1620); x.fill(); } x.globalCompositeOperation = 'source-over'; motes(x, t, 40, 8, 300, 500, 620, 760, '190,210,255', .5); } },
  { fn: (x, t) => { // rehal + mushaf
      x.strokeStyle = '#5a3a1c'; x.lineWidth = 12; x.lineCap = 'round'; x.beginPath(); x.moveTo(690, FL + 22); x.lineTo(790, FL - 60); x.moveTo(790, FL + 22); x.lineTo(690, FL - 60); x.stroke();
      x.fillStyle = '#f3ead2'; x.beginPath(); x.moveTo(740, FL - 52); x.quadraticCurveTo(700, FL - 84, 664, FL - 70); x.lineTo(672, FL - 96); x.quadraticCurveTo(706, FL - 108, 740, FL - 78); x.quadraticCurveTo(774, FL - 108, 808, FL - 96); x.lineTo(816, FL - 70); x.quadraticCurveTo(780, FL - 84, 740, FL - 52); x.fill(); x.strokeStyle = '#1f4a43'; x.lineWidth = 4; x.stroke(); } },
  { fn: (x, t) => { const k = E(t, 3.6, 4.9); hero(x, { ...G1, face: 1, pose: girl1(t), lit: { amb: [14, 18, 52, .5 - .2 * k], key: { side: 1, col: mixc([165, 192, 255], [255, 214, 150], k), a: .6 }, rims: [{ side: -1, col: '255,170,90', a: .85, w: .013 }] }, shadow: { a: .5, sk: .75, sy: .2, blur: 8 } }); } },
  { fn: (x, t) => { const sw = .03 * Math.sin(t * .9); fanoos(x, 215, 330, 1.15, sw); const on = 1 - E(t, 3.1, 3.5); // phone on the floor
      x.save(); x.translate(PH[0], PH[1]); x.transform(1, 0, -.5, .42, 0, 0); x.fillStyle = '#05060c'; x.beginPath(); x.roundRect(-52, -92, 104, 184, 16); x.fill(); x.fillStyle = `rgba(${mixc([20, 24, 40], [235, 240, 255], on)},1)`; x.beginPath(); x.roundRect(-44, -82, 88, 164, 10); x.fill(); x.restore(); } },
  { em: (x, t) => { const sw = .03 * Math.sin(t * .9), fl = .85 + .15 * Math.sin(t * 9) * Math.sin(t * 4.3); fanoosGlass(x, 215, 330, 1.15, sw, fl);
      const on = 1 - E(t, 3.1, 3.5); glow(x, PH[0], PH[1] - 20, 210, '150,180,255', .5 * on * (.85 + .15 * Math.sin(t * 14)));
      BUB.forEach(([dx, dy, t0, kind], i) => { const pop = back(t, t0, t0 + .35) * (t > t0 ? 1 : 0), die = E(t, 2.55 + i * .13, 2.95 + i * .13); if (pop <= 0 || die >= 1) return; const bx = PH[0] + dx + 8 * Math.sin(t * 1.7 + i) + (i % 2 ? 60 : -60) * die, by = PH[1] + dy - 10 * Math.sin(t * 1.3 + i * 2) + 420 * die * die, w = 150, h = 84;
        x.save(); x.translate(bx, by); x.rotate((i % 2 ? .5 : -.5) * die); x.scale(pop, pop); x.globalAlpha *= 1 - die; x.fillStyle = `rgb(${mixc([255, 84, 122], [90, 90, 104], Math.min(1, die * 3))})`; x.beginPath(); x.roundRect(-w / 2, -h / 2, w, h, 30); x.fill(); x.beginPath(); x.moveTo(-30, h / 2 - 4); x.lineTo(-48, h / 2 + 24); x.lineTo(-6, h / 2 - 4); x.fill();
        x.fillStyle = '#fff'; if (kind) heart(x, 0, 0, 22); else [-34, 0, 34].forEach((o, n) => { x.beginPath(); x.arc(o, 4 * Math.sin(t * 8 + n), 10, 0, 6.3); x.fill(); }); x.restore(); });
      const k = E(t, 3.6, 4.9); if (k > 0) { glow(x, 740, FL - 90, 260 + 30 * Math.sin(t * 2), '255,214,140', .5 * k); motes(x, t, 26, 31, 560, 700, 380, 560, '255,224,160', .8 * k, 50); } } },
  fgA];
const camROOM = camTr([[0, 430, 1090, 1.42], [2.6, 440, 1080, 1.38], [5.8, 620, 1060, 1.55]]);

// ================= 2 · the day with no shade — and the one shade =================
const HP = 1050;
const skyP = plate(1700, 2400, -310, -300, .4, x => { x.fillStyle = vgrad(x, -300, HP + 30, [[0, '#8a2410'], [.45, '#d8581c'], [.8, '#f8a03c'], [1, '#ffe2a0']]); x.fillRect(-310, -300, 1700, 2400); });
const gndP = plate(1900, 1500, -410, 950, 1, x => { x.fillStyle = vgrad(x, HP, 2100, [[0, '#d07a34'], [.25, '#9a421c'], [1, '#2a0c08']]); x.fillRect(-410, HP, 1900, 1400);
  const r = rng(17); x.lineCap = 'round'; for (let i = 0; i < 90; i++) { const u = Math.pow(r(), 1.5), py = HP + 20 + u * 900; let px = -400 + r() * 1880; x.strokeStyle = `rgba(40,10,6,${.25 + .3 * u})`; x.lineWidth = 1 + u * 4; x.beginPath(); x.moveTo(px, py); for (let s = 0; s < 5; s++) { px += (r() - .5) * 150 * (.3 + u); x.lineTo(px, py + (r() - .5) * 46 * (.3 + u)); } x.stroke(); }
  for (let i = 0; i < 70; i++) { const u = Math.pow(r(), 2), px = -380 + r() * 1840, py = HP + 6 + u * 150, s = 9 + u * 30; if (Math.abs(px - 540) < 150 && u > .4) continue; x.fillStyle = 'rgba(40,12,8,.85)'; x.beginPath(); x.ellipse(px, py - s * 1.1, s * .32, s * 1.1, 0, 0, 6.3); x.fill(); x.beginPath(); x.arc(px, py - s * 2.3, s * .3, 0, 6.3); x.fill(); x.fillStyle = 'rgba(40,12,8,.3)'; x.beginPath(); x.ellipse(px + s * .5, py + s * .1, s * 1.3, s * .16, 0, 0, 6.3); x.fill(); } });
const SH0 = 8.4;
const PLAIN = [skyP,
  { em: (x, t) => { const hot = 1 + .35 * E(t, 10.9, 12.6); glow(x, 540, 560, 620, '255,200,110', .42 * hot); x.fillStyle = '#fff8e0'; x.beginPath(); x.arc(540, 560, 150, 0, 6.3); x.fill(); x.globalCompositeOperation = 'lighter'; x.save(); x.translate(540, 560); x.rotate(t * .05); for (let i = 0; i < 18; i++) { x.rotate(6.283 / 18); x.fillStyle = `rgba(255,220,150,${.1 + .05 * Math.sin(t * 2 + i)})`; x.beginPath(); x.moveTo(-14, 170); x.lineTo(14, 170); x.lineTo(0, 520 + 90 * Math.sin(t * 1.3 + i * 2)); x.fill(); } x.restore(); x.globalCompositeOperation = 'source-over'; }, p: .4 },
  gndP,
  { em: (x, t) => { x.globalCompositeOperation = 'lighter'; for (let i = 0; i < 9; i++) { x.strokeStyle = `rgba(255,236,190,${.1 + .06 * Math.sin(t * 3 + i)})`; x.lineWidth = 3; x.beginPath(); for (let px = -200; px <= 1280; px += 20) { const py = HP - 6 + i * 13 + 5 * Math.sin(px * .02 + t * 4 + i * 1.3); px === -200 ? x.moveTo(px, py) : x.lineTo(px, py); } x.stroke(); } x.globalCompositeOperation = 'source-over';
      const hot = E(t, 10.9, 12.6); if (hot > 0) { glow(x, -80, 1100, 600, '255,60,20', .4 * hot); glow(x, 1160, 1100, 600, '255,60,20', .4 * hot); } } },
  { fn: (x, t) => { const k = E(t, SH0, SH0 + 1.3); if (k > 0) { x.save(); x.translate(540, 1392); x.scale(1, .22); glowAt(x, 0, 0, 470 * (.4 + .6 * k), '10,44,66', .95 * k); glowAt(x, 0, 0, 380 * (.4 + .6 * k), '10,44,66', .8 * k); x.restore(); x.save(); x.translate(540, 1040); x.scale(1, 1.2); glowAt(x, 0, 0, 430, '16,60,88', .62 * k); x.restore(); }
      const m = { x: 540, y: 1392, h: 330 }; if (k < 1) { x.fillStyle = `rgba(40,10,6,${.5 * (1 - k)})`; x.beginPath(); x.ellipse(m.x + 40, m.y + 8, 120, 14, 0, 0, 6.3); x.fill(); }
      hero(x, { ...m, view: 'back', pose: { pal: G, up: .5 * k, la: [.12, .1], ra: [.12, .1] }, lit: { amb: k > .5 ? [10, 44, 70, .2 + .3 * k] : [120, 40, 10, .34], rims: rimsBoth(mixc([255, 200, 120], [200, 236, 255], k), .95, .015) } }); } },
  { em: (x, t) => { for (let i = 0; i < 7; i++) { const t0 = SH0 + .25 + i * .17, a = back(t, t0, t0 + .4) * (t > t0 ? 1 : 0); if (a <= 0) continue; const th = Math.PI * (1.12 + i * .76 / 6), lx = 540 + 330 * Math.cos(th), ly = 1200 + 300 * Math.sin(th) + 8 * Math.sin(t * 1.6 + i), big = i === 3 ? 1.35 : 1;
        glow(x, lx, ly, 60 * a * big, '210,240,255', .45); x.fillStyle = '#f2fbff'; x.beginPath(); x.arc(lx, ly, 9 * a * big, 0, 6.3); x.fill(); }
      motes(x, t, 30, 12, 260, 800, 560, 600, '200,236,255', .7 * E(t, SH0 + .4, SH0 + 1.6), 25); } }];
const camPLAIN = camTr([[5.4, 540, 1240, 1.6], [8.4, 540, 1150, 1.3], [10.9, 540, 1130, 1.24], [12.95, 540, 1040, 1.0]]);

// ================= 3 · a youth raised in worship — and she was raised in worship =================
const FM = 1400, LX = [330, 780];
const bgM = plate(2100, 2400, -510, -240, 1, x => { x.fillStyle = vgrad(x, -240, FM, [[0, '#07161b'], [.6, '#10303a'], [1, '#173c44']]); x.fillRect(-510, -240, 2100, 1700);
  [-120, 330, 780, 1230].forEach(cx => { x.save(); arch(x, cx, FM, 330, 1060); x.clip(); x.fillStyle = vgrad(x, 340, FM, [[0, '#081a20'], [1, '#0c262e']]); x.fillRect(cx - 200, 300, 400, 1200); glowAt(x, cx, 900, 420, '60,150,150', .22);
    x.strokeStyle = 'rgba(214,170,92,.13)'; x.lineWidth = 2; for (let i = -6; i < 8; i++) { x.beginPath(); x.moveTo(cx + i * 46 - 240, 330); x.lineTo(cx + i * 46 + 240, 810); x.moveTo(cx + i * 46 + 240, 330); x.lineTo(cx + i * 46 - 240, 810); x.stroke(); } x.restore();
    arch(x, cx, FM, 330, 1060); x.strokeStyle = '#1e4a50'; x.lineWidth = 16; x.stroke(); arch(x, cx, FM, 300, 1030); x.strokeStyle = 'rgba(214,170,92,.35)'; x.lineWidth = 2.5; x.stroke(); });
  [105, 555, 1005].forEach(cx => { x.fillStyle = '#0a2228'; x.fillRect(cx - 34, 760, 68, 640); x.fillStyle = 'rgba(214,170,92,.3)'; x.fillRect(cx - 40, 760, 80, 10); x.fillRect(cx - 40, 1370, 80, 10); });
  x.fillStyle = vgrad(x, FM, 2160, [[0, '#4a1a22'], [.5, '#2a0e16'], [1, '#0c0408']]); x.fillRect(-510, FM, 2100, 800); x.fillStyle = 'rgba(214,170,92,.4)'; for (let r = 0; r < 5; r++) { const y = FM + 26 + r * r * 16 + r * 60; x.fillRect(-510, y, 2100, 3 + r); }
  x.strokeStyle = 'rgba(214,170,92,.22)'; x.lineWidth = 2; for (let i = -10; i < 34; i++) { const cx = -510 + i * 70; x.beginPath(); x.moveTo(cx, FM + 6); x.lineTo(cx + 35, FM + 22); x.lineTo(cx + 70, FM + 6); x.stroke(); } });
const GROW0 = 16.4;
const MOSQUE = [bgM,
  { fn: (x, t) => { LX.forEach((lx, i) => fanoos(x, lx, 250, 1.0, .025 * Math.sin(t * .8 + i))); } },
  { em: (x, t) => { LX.forEach((lx, i) => { const k = i ? E(t, GROW0, GROW0 + .5) : 1; if (k <= 0) return; fanoosGlass(x, lx, 250, 1.0, .025 * Math.sin(t * .8 + i), k * (.88 + .12 * Math.sin(t * 8 + i))); x.globalCompositeOperation = 'lighter'; const gr = x.createLinearGradient(0, 420, 0, FM); gr.addColorStop(0, `rgba(255,200,120,${.16 * k})`); gr.addColorStop(1, 'rgba(255,200,120,0)'); x.fillStyle = gr; x.beginPath(); x.moveTo(lx - 40, 430); x.lineTo(lx + 40, 430); x.lineTo(lx + 230, FM + 30); x.lineTo(lx - 230, FM + 30); x.fill(); x.globalCompositeOperation = 'source-over'; });
      motes(x, t, 30, 4, 100, 500, 900, 800, '255,220,160', .5); const g = E(t, GROW0, GROW0 + 1.1); if (g > 0 && g < 1) { for (let i = 0; i < 14; i++) { const th = t * 5 + i * .45, rr = 120 * (1 - g) + 40; glow(x, 780 + rr * Math.cos(th), FM - 60 - 380 * ((g + i / 14) % 1), 22, '255,226,170', .8 * (1 - g)); } } } },
  { fn: (x, t) => { const tk = sh2(t, 13.7, 14.2, 14.9, 15.5); x.fillStyle = 'rgba(0,0,0,.4)'; x.beginPath(); x.ellipse(330, FM + 6, 110, 10, 0, 0, 6.3); x.fill();
      hero(x, { x: 330, y: FM, h: 450, view: 'back', pose: { la: [lerp(.2, .6, tk), lerp(.3, 2.2, tk)], ra: [lerp(.2, .6, tk), lerp(.3, 2.2, tk)] }, lit: { amb: [8, 30, 36, .55], rims: [...rimsBoth('255,206,136', .9), { side: 0, dy: -1.2, col: '255,220,160', a: .9, w: .012 }] } });
      const g = back(t, GROW0, GROW0 + 1.1) * (t > GROW0 ? 1 : 0), k = E(t, GROW0, GROW0 + .5), pr = E(t, 17.4, 18.2), h = lerp(235, 410, g); x.fillStyle = 'rgba(0,0,0,.4)'; x.beginPath(); x.ellipse(780, FM + 6, h * .24, 9, 0, 0, 6.3); x.fill();
      hero(x, { x: 780, y: FM, h, view: 'back', pose: { pal: G, la: [lerp(.15, .55, pr), lerp(.1, 1.85, pr)], ra: [lerp(.15, .55, pr), lerp(.1, 1.85, pr)] }, lit: { amb: [8, 30, 36, .62 - .25 * k], rims: [...rimsBoth(mixc([110, 170, 180], [255, 206, 136], k), .5 + .5 * k), { side: 0, dy: -1.2, col: '255,220,160', a: k, w: .012 }] } }); } }];
const camMOSQUE = camTr([[12.6, 330, 1080, 1.32], [15.5, 345, 1075, 1.4], [16.7, 765, 1080, 1.34], [18.45, 780, 1050, 1.5]]);

// ================= 4 · she guards herself: the thorns cannot reach — and home, her father and mother =================
const FS = 1400;
const skyS = plate(2400, 2200, -610, -300, .3, x => { x.fillStyle = vgrad(x, -300, 1400, [[0, '#04061a'], [.6, '#10183e'], [1, '#27305e']]); x.fillRect(-610, -300, 2400, 2200); starsOn(x, 500, 3, -610, -300, 2400, 1300); glowAt(x, 300, 420, 300, '200,215,255', .3); x.fillStyle = '#eef3ff'; x.beginPath(); x.arc(300, 420, 44, 0, 6.3); x.fill(); x.fillStyle = '#0c1436'; x.beginPath(); x.arc(322, 408, 40, 0, 6.3); x.fill(); });
const farS = plate(2800, 1400, -610, 500, .62, x => { x.fillStyle = '#0d1330'; townSkyline(x, 2700, 1330, 5, 15); x.save(); x.translate(-610, 0); townSkyline(x, 2700, 1330, 5, 15); x.restore(); x.fillRect(-610, 1300, 2800, 600); x.save(); x.translate(-610, 0); townWindows(x, 2700, 1330, 5, 15, i => .35 + .2 * (i % 3), 0, 0); x.restore(); townWindows(x, 2700, 1330, 5, 15, i => .3, 0, 0); }, 1);
const gndS = plate(3200, 1900, -610, 500, 1, x => { // wall + ground + the house
  x.fillStyle = vgrad(x, 1040, FS, [[0, '#191736'], [1, '#100e22']]); x.fillRect(-610, 1060, 3200, 360); x.fillStyle = 'rgba(160,180,240,.18)'; x.fillRect(-610, 1060, 3200, 3); const r = rng(9); x.strokeStyle = 'rgba(0,0,0,.25)'; x.lineWidth = 2; for (let row = 0; row < 6; row++) for (let c = 0; c < 40; c++) { x.strokeRect(-610 + c * 84 + (row % 2) * 42, 1066 + row * 56, 84, 56); }
  x.fillStyle = '#181430'; x.fillRect(1160, 640, 1500, 780); x.fillStyle = 'rgba(160,180,240,.16)'; x.fillRect(1160, 640, 3, 780); x.fillStyle = '#100d22'; x.fillRect(1140, 620, 1540, 26);
  x.fillStyle = '#0a0816'; arch(x, 1420, FS, 250, 520); x.fill(); x.fillStyle = '#08060f'; x.fillRect(1640, 830, 130, 170);
  x.fillStyle = vgrad(x, FS, 2300, [[0, '#17142a'], [.4, '#0b0916'], [1, '#040308']]); x.fillRect(-610, FS, 3200, 1000); x.fillStyle = 'rgba(160,170,220,.14)'; x.fillRect(-610, FS, 3200, 2);
  for (let i = 0; i < 160; i++) { const u = Math.pow(r(), 1.4); x.fillStyle = `rgba(0,0,0,${.18 + r() * .14})`; x.beginPath(); x.ellipse(-600 + r() * 3180, FS + 14 + u * 420, 30 + u * 60, 5 + u * 12, 0, 0, 6.3); x.fill(); } });
const HG = 400, gX = t => 250 + 760 * (seg(t, 18.0, 24.4) - .0) - 0 + 0 * t, gXe = t => { const u = seg(t, 18.0, 24.5); return 250 + 780 * (u < .8 ? u : .8 + (u - .8) * (1 - (u - .8) / .4)); };
function girl4(t) { const px = gXe(t), walking = t < 24.45, d = px - 250; return { x: px, y: FS, h: HG, face: 1, pose: { pal: G, stride: .1 * (1 - E(t, 24.1, 24.5)), phase: d / (2 * .1 * HG) * Math.PI, bend: .03, nod: .06, na: [.65, 2.45], fa: [.2 * Math.sin(d / 80 * Math.PI), .25] } }; }
const RINGS = [[20.82, 150], [21.52, 205], [22.6, 262]];
const thornA = t => E(t, 18.3, 19.5) * (1 - .5 * E(t, 20.82, 21.3) - .3 * E(t, 21.52, 22.0) - .2 * E(t, 22.6, 23.1));
const STREET = [skyS, farS, gndS,
  { em: (x, t) => { const k = E(t, 22.8, 24.2); glow(x, 1420, 1180, 420, '255,190,110', .3 + .25 * k); x.fillStyle = vgrad(x, 900, FS, [[0, '#ffe2a6'], [1, '#f2a85a']]); arch(x, 1420, FS, 214, 484); x.fill(); x.fillStyle = 'rgba(255,196,120,.8)'; x.fillRect(1652, 842, 106, 146);
      x.globalCompositeOperation = 'lighter'; const gr = x.createLinearGradient(1420, FS, 900, FS + 200); gr.addColorStop(0, 'rgba(255,190,110,.35)'); gr.addColorStop(1, 'rgba(255,190,110,0)'); x.fillStyle = gr; x.beginPath(); x.moveTo(1320, FS); x.lineTo(1520, FS); x.lineTo(1300, FS + 330); x.lineTo(760, FS + 330); x.fill(); x.globalCompositeOperation = 'source-over'; } },
  { fn: (x, t) => { const k = E(t, 23.5, 24.4), wv = E(t, 24.2, 24.9), L = { amb: [30, 14, 30, .5], rims: [{ side: 1, col: '255,200,130', a: 1, w: .016 }] };
      hero(x, { x: 1440, y: FS, h: 420, face: -1, pose: { pal: PAL_MOM, na: [.6, 2.3], fa: [.5, 2.2], nod: .05 }, lit: L, shadow: { a: .4, sk: 1.3, sy: .16, blur: 7 } });
      hero(x, { x: 1280, y: FS, h: 462, face: -1, pose: { na: [.25 + .9 * wv, .3 + .3 * wv], fa: [.15, .2], nod: .04 }, lit: L, shadow: { a: .4, sk: 1.3, sy: .16, blur: 7 } }); } },
  { fn: (x, t) => { const a = thornA(t); if (a <= .02) return; const g = girl4(t), cx = g.x + 20, cy = g.y - HG * .62; x.lineCap = 'round'; x.lineJoin = 'round'; x.globalAlpha = 1;
      [[-520, -420, 1], [-560, 60, 2], [-380, -640, 3], [430, -560, 4], [560, -120, 5], [300, -700, 6], [520, 170, 7]].forEach(([dx0, dy0, sd]) => { const dx = dx0 * 1.75, dy = dy0 * 1.75, d = Math.hypot(dx, dy), ux = dx / d, uy = dy / d, reach = d - (128 + 40 * (1 - a)) - 90 * (1 - a), n = 26, P = [];
        for (let i = 0; i <= n; i++) { const u = i / n, l = u * reach * a, wob = Math.sin(u * 7 + t * 2.4 + sd) * 26 * u + Math.sin(u * 15 - t * 3 + sd) * 8 * u; P.push([cx + dx - ux * l - uy * wob, cy + dy - uy * l + ux * wob, 34 * (1 - u) + 3]); }
        const draw = (col, ex) => { for (let i = 0; i < n; i++) { x.strokeStyle = col; x.lineWidth = P[i][2] + ex; x.beginPath(); x.moveTo(P[i][0], P[i][1]); x.lineTo(P[i + 1][0], P[i + 1][1]); x.stroke(); } }; draw('rgba(150,40,80,.55)', 5); draw('#06040c', 0);
        x.fillStyle = '#06040c'; for (let i = 4; i < n; i += 3) { const s = i % 2 ? 1 : -1, px = P[i][0], py = P[i][1], nx = -(P[i + 1][1] - py), ny = P[i + 1][0] - px, nl = Math.hypot(nx, ny) || 1; x.beginPath(); x.moveTo(px, py); x.lineTo(px + s * nx / nl * (P[i][2] + 14), py + s * ny / nl * (P[i][2] + 14)); x.lineTo(P[i + 1][0], P[i + 1][1]); x.fill(); } }); x.globalAlpha = 1; } },
  { fn: (x, t) => { const g = girl4(t), k = E(t, 23.3, 24.4); hero(x, { ...g, lit: { amb: [12, 16, 50, .5 - .2 * k], key: { side: 1, col: '255,214,150', a: .45 + .3 * k, edge: .16 }, rims: [{ side: -1, col: '160,188,255', a: .7, w: .014 }, { side: 1, col: '255,214,150', a: k, w: .014 }] }, shadow: { a: .45, sk: -.4 - .8 * k, sy: .16, blur: 7 } }); } },
  { em: (x, t) => { const g = girl4(t), [hx, hy] = handS(g), cx = g.x + 20, cy = g.y - HG * .62; pearl(x, hx + 6, hy - 6, .8 + .5 * E(t, 19.1, 19.6), t);
      const out = 1 - E(t, 23.6, 24.5); RINGS.forEach(([t0, R], i) => { const a = back(t, t0, t0 + .45) * (t > t0 ? 1 : 0); if (a <= 0 || out <= 0) return; x.globalCompositeOperation = 'lighter'; const fl = E(t, t0, t0 + .15) * (1 - E(t, t0 + .15, t0 + .7));
        x.strokeStyle = `rgba(255,214,140,${(.55 + .45 * fl) * out})`; x.lineWidth = 4 + 6 * fl; x.beginPath(); x.ellipse(cx, cy + 20, R * a, R * a * 1.12, 0, Math.PI * 1.04, Math.PI * 1.96); x.stroke(); x.strokeStyle = `rgba(255,214,140,${.2 * out})`; x.lineWidth = 2; x.beginPath(); x.ellipse(cx, cy + 20, R * a, R * a * 1.12, 0, 0, 6.3); x.stroke();
        for (let s = 0; s < 8; s++) { const th = Math.PI * (1.06 + .88 * s / 7) + t * .3 * (i % 2 ? 1 : -1) * 0; glowAt(x, cx + R * a * Math.cos(th), cy + 20 + R * a * 1.12 * Math.sin(th), 12 + 16 * fl, '255,236,190', .4 * out); } x.globalCompositeOperation = 'source-over'; });
      motes(x, t, 24, 41, g.x - 260, g.y - 700, 560, 700, '255,220,160', .6 * E(t, 20.8, 21.4) * out, 30); } }];
const camSTREET = t => { const g = gXe(t), z = tr(t, [[18.1, 1.38], [20.8, 1.12], [23.4, 1.12], [25.45, 1.22]]); return cam(g + tr(t, [[18.1, 60], [23.2, 110], [24.6, 250], [25.45, 270]]), tr(t, [[18.1, 1100], [20.8, 1040], [25.45, 1070]]), z); };

// ================= 5 · all of it raises her — in this world and the next =================
const ST0 = [200, 1560], STD = [66, -104], NST = 13;
const skyT = plate(1700, 3400, -310, -1500, .55, x => { x.fillStyle = vgrad(x, -1500, 1900, [[0, '#1a1440'], [.3, '#0b0c2a'], [.75, '#0c1438'], [1, '#22305c']]); x.fillRect(-310, -1500, 1700, 3400); starsOn(x, 900, 23, -310, -1500, 1700, 2900); glowAt(x, 1000, -420, 1100, '255,214,150', .5); });
const cityT = plate(2000, 900, -460, 1300, .85, x => { x.fillStyle = '#080c22'; townSkyline(x, 1900, 1900, 21, 13); x.save(); x.translate(-460, 0); townSkyline(x, 1900, 1900, 21, 13); x.restore(); x.fillRect(-460, 1880, 2000, 400); townWindows(x, 1900, 1900, 21, 13, i => .55, 0, 0); x.save(); x.translate(-460, 0); townWindows(x, 1900, 1900, 21, 13, i => .45, 0, 0); x.restore(); });
const stepU = t => seg(t, 25.0, 29.1) * 9.4 + .6;
function girl5(t) { const u = stepU(t), i = Math.floor(u), f = u - i, e = eio(clamp(f * 1.25)); return { x: ST0[0] + (i + e) * STD[0] + 30, y: ST0[1] + (i + e) * STD[1] - 8 - 26 * Math.sin(Math.PI * clamp(f * 1.25)), h: 300, face: 1, pose: { pal: G, stride: .1, phase: u * Math.PI, bend: .08, nod: -.12, na: [.25 * Math.sin(u * Math.PI + 3.14), .3], fa: [.25 * Math.sin(u * Math.PI), .3] } }; }
const STAIRS = [skyT,
  { em: (x, t) => { const k = E(t, 26.6, 28.8); glow(x, 1000, 250, 520 + 160 * k, '255,226,170', .3 + .4 * k); x.globalCompositeOperation = 'lighter'; for (let i = 0; i < 9; i++) { const a = -2.4 + i * .19 + .03 * Math.sin(t + i); x.fillStyle = `rgba(255,226,170,${(.04 + .03 * Math.sin(t * 1.4 + i)) * (.4 + k)})`; x.beginPath(); x.moveTo(1000, 250); x.lineTo(1000 + 1500 * Math.cos(a - .04), 250 - 1500 * Math.sin(a - .04) * -1); x.lineTo(1000 + 1500 * Math.cos(a + .04), 250 + 1500 * Math.sin(a + .04)); x.fill(); } x.globalCompositeOperation = 'source-over'; }, p: .55 },
  cityT,
  { em: (x, t) => { const u = stepU(t); for (let i = 0; i < NST; i++) { const on = E(u, i - 1.6, i - .7), sx = ST0[0] + i * STD[0], sy = ST0[1] + i * STD[1], hit = E(u, i - .25, i) * (1 - E(u, i, i + .9));
        x.fillStyle = `rgba(${mixc([70, 90, 150], [255, 226, 160], on)},${.35 + .65 * on})`; x.beginPath(); x.roundRect(sx - 20, sy, 112, 13, 6); x.fill(); if (on > 0) glow(x, sx + 36, sy + 6, 90 + 60 * hit, '255,210,140', (.3 + .5 * hit) * on); }
      motes(x, t, 40, 52, 0, 200, 1080, 1500, '255,226,170', .6, 40); } },
  { fn: (x, t) => { const g = girl5(t), k = E(t, 26.6, 28.8); hero(x, { ...g, lit: { amb: [14, 16, 54, .46 - .2 * k], key: { side: 1, col: '255,222,160', a: .5 + .3 * k }, rims: [{ side: 1, col: '255,230,180', a: .9, w: .015 }, { side: 0, dy: 1.3, col: '255,214,150', a: .8, w: .012 }] } }); } }];
const camSTAIRS = t => { const g = girl5(t); return cam(g.x + 70, g.y - 210 - 60 * E(t, 27, 28.9), tr(t, [[25.1, 1.32], [28.95, 1.18]])); };

// ================= 6 · once, twice, three times… a hundred: for every girl =================
const WC = 6, WR = 10, WIN = []; { const r = rng(5); for (let rw = 0; rw < WR; rw++) for (let c = 0; c < WC; c++) WIN.push({ x: 62 + c * 168, y: 330 + rw * 196, d: r(), s: r() }); }
const FIRST = [[15, 29.7], [20, 29.98], [10, 30.58]], ALLT = 31.62;
const winOn = (i, t) => { const f = FIRST.find(q => q[0] === i); const t0 = f ? f[1] : ALLT + WIN[i].d * .75; return back(t, t0, t0 + .3) * (t > t0 ? 1 : 0); };
const bgC = plate(1500, 2700, -210, -300, 1, x => { x.fillStyle = vgrad(x, -300, 2400, [[0, '#070a1e'], [1, '#10142e']]); x.fillRect(-210, -300, 1500, 2700); const r = rng(8); for (let i = 0; i < 400; i++) { x.fillStyle = `rgba(0,0,0,${.05 + r() * .08})`; x.fillRect(-210 + r() * 1500, -300 + r() * 2700, 40 + r() * 120, 8 + r() * 20); }
  for (let c = 0; c <= WC; c++) { x.fillStyle = 'rgba(120,140,210,.07)'; x.fillRect(62 + c * 168 - 22, -300, 3, 2700); }
  WIN.forEach(w => { x.fillStyle = '#04050f'; x.beginPath(); x.moveTo(w.x - 8, w.y + 150); x.lineTo(w.x - 8, w.y + 40); x.quadraticCurveTo(w.x - 8, w.y - 14, w.x + 58, w.y - 20); x.quadraticCurveTo(w.x + 124, w.y - 14, w.x + 124, w.y + 40); x.lineTo(w.x + 124, w.y + 150); x.fill(); x.fillStyle = '#1a2040'; x.fillRect(w.x - 16, w.y + 150, 148, 10); }); });
const winPathC = (x, w) => { x.beginPath(); x.moveTo(w.x, w.y + 144); x.lineTo(w.x, w.y + 42); x.quadraticCurveTo(w.x, w.y - 6, w.x + 58, w.y - 10); x.quadraticCurveTo(w.x + 116, w.y - 6, w.x + 116, w.y + 42); x.lineTo(w.x + 116, w.y + 144); x.closePath(); };
const CITY = [bgC,
  { em: (x, t) => { const beat = E(t, 28.8, 29.0) * (1 - E(t, 29.0, 29.6)); if (beat > 0) glow(x, 540, 900, 700, '120,150,255', .18 * beat); const wave = seg(t, 33.2, 34.6);
      WIN.forEach((w, i) => { const a = winOn(i, t); if (a <= 0) return; const pulse = Math.max(0, 1 - Math.abs((w.y - 330) / 1960 - (1 - wave)) * 5) * (wave > 0 && wave < 1 ? 1 : 0), fl = .9 + .1 * Math.sin(t * 3 + w.s * 20);
        x.save(); x.translate(w.x + 58, w.y + 70); x.scale(a, a); x.translate(-w.x - 58, -w.y - 70); winPathC(x, w); x.fillStyle = `rgba(${mixc([255, 190, 104], [255, 240, 200], pulse)},${fl})`; x.fill(); x.restore();
        if (FIRST.some(q => q[0] === i) || pulse > .2) glow(x, w.x + 58, w.y + 70, 150, '255,196,110', .35 + .3 * pulse); });
      motes(x, t, 50, 77, 0, 200, 1080, 1700, '255,220,160', .7 * E(t, ALLT + .2, ALLT + 1.2), 60); } },
  { fn: (x, t) => { WIN.forEach((w, i) => { const a = winOn(i, t); if (a < .5) return; const cx = w.x + 58 + (w.s - .5) * 30, by = w.y + 146, s = .9 + w.d * .25, sw = 2 * Math.sin(t * 1.2 + w.s * 30); x.save(); winPathC(x, w); x.clip(); x.fillStyle = i % 3 ? '#5a2c38' : '#3c2a50';
        x.beginPath(); x.moveTo(cx - 46 * s, by + 4); x.quadraticCurveTo(cx - 44 * s + sw, by - 58 * s, cx - 20 * s + sw, by - 74 * s); x.quadraticCurveTo(cx - 24 * s + sw, by - 112 * s, cx + sw, by - 112 * s); x.quadraticCurveTo(cx + 24 * s + sw, by - 112 * s, cx + 20 * s + sw, by - 74 * s); x.quadraticCurveTo(cx + 44 * s + sw, by - 58 * s, cx + 46 * s, by + 4); x.fill(); x.restore(); }); } }];
const camCITY = camTr([[28.6, 560, 960, 1.75], [31.5, 560, 950, 1.6], [32.6, 540, 1000, 1.12], [34.9, 540, 1040, 1.0]]);

// ================= 7 · no one is worth disobeying Allah for =================
const bgV = plate(1500, 2400, -210, -240, 1, x => { x.fillStyle = '#07040c'; x.fillRect(-210, -240, 1500, 2400); glowAt(x, 760, 900, 900, '70,14,34', .7); x.fillStyle = vgrad(x, 1420, 2160, [[0, '#120814'], [1, '#030205']]); x.fillRect(-210, 1420, 1500, 800); x.fillStyle = 'rgba(200,120,150,.12)'; x.fillRect(-210, 1420, 1500, 2); });
const TURN = 38.12;
function girl7(t) { const stop = sh2(t, 36.0, 36.5, 37.7, 38.1), w = E(t, TURN + .1, 40.0), px = 380 - 170 * w, d = 170 * w, tn = t > TURN; return { x: px, y: 1420, h: 420, face: tn ? -1 : 1, pose: { pal: G, stride: tn ? .1 : 0, phase: d / 84 * Math.PI, bend: tn ? .04 : -.03 - .03 * stop, nod: .05, na: tn ? [.65, 2.45] : [lerp(.65, 1.5, stop), lerp(2.45, .2, stop)], fa: [tn ? .65 : .6, tn ? 2.4 : 2.4] } }; }
const him7 = t => ({ x: 800 - 40 * E(t, 34.7, 36.0), y: 1420, h: 540, face: -1, pose: { bend: .05 + .12 * E(t, 34.7, 36.0), nod: .1, na: [1.25 + .05 * Math.sin(t * 3), .25], fa: [.2, .3] } });
const VOID = [bgV,
  { em: (x, t) => { const k = E(t, TURN, 39.8); glow(x, -60, 1100, 700, '255,206,130', .5 * k); x.globalCompositeOperation = 'lighter'; const gr = x.createLinearGradient(0, 0, 700, 0); gr.addColorStop(0, `rgba(255,206,130,${.22 * k})`); gr.addColorStop(1, 'rgba(255,206,130,0)'); x.fillStyle = gr; x.fillRect(-210, 300, 900, 1500); x.globalCompositeOperation = 'source-over'; } },
  { fn: (x, t) => { const h = him7(t), gone = E(t, TURN - .1, 39.3), a = 1 - gone; if (a <= .01) return; hero(x, { ...h, only: 'silh', col: '#7a1024', a: .55 * a, blur: 14 }); hero(x, { ...h, only: 'silh', col: '#020103', a }); } },
  { em: (x, t) => { const h = him7(t), [rx0, ry0] = handS(h), gone = E(t, TURN - .1, 39.3), fall = E(t, TURN, 39.4), rx = rx0 - 16, ry = ry0 - 30 + 620 * fall * fall, a = 1 - E(t, 39.0, 39.8), pu = 1 + .12 * Math.sin(t * 6);
      if (a > 0) { x.save(); x.translate(rx, ry); x.rotate(-.2 + 1.9 * fall); x.strokeStyle = `rgba(30,70,40,${a})`; x.lineWidth = 5; x.beginPath(); x.moveTo(0, 0); x.quadraticCurveTo(10, 60, 0, 120); x.stroke(); x.fillStyle = `rgba(${mixc([226, 30, 60], [70, 26, 30], fall)},${a})`; for (let i = 0; i < 6; i++) { x.beginPath(); x.ellipse(13 * Math.cos(i * 1.05), -6 + 13 * Math.sin(i * 1.05), 17, 13, i, 0, 6.3); x.fill(); } x.fillStyle = `rgba(${mixc([255, 110, 130], [90, 40, 44], fall)},${a})`; x.beginPath(); x.arc(0, -6, 9, 0, 6.3); x.fill(); x.restore(); glow(x, rx, ry - 6, 150 * pu, '255,40,70', .55 * a * (1 - fall)); }
      if (gone > 0 && gone < 1) { const r = rng(14); for (let i = 0; i < 110; i++) { const u = r(), px = h.x - 70 + (r() - .5) * 220, py0 = h.y - u * h.h, del = (1 - u) * .5, f = clamp((gone - del) * 2); if (f <= 0) continue; x.fillStyle = `rgba(${40 + r() * 60 | 0},10,20,${(1 - f) * .9})`; x.beginPath(); x.arc(px + 60 * f * (r() - .3), py0 + 260 * f * f, 3 + r() * 6, 0, 6.3); x.fill(); } }
      const g = girl7(t), [hx, hy] = handS({ ...g, pose: { ...g.pose, na: [.65, 2.45] } }); pearl(x, t > TURN ? hx - 6 : g.x + 46, t > TURN ? hy - 6 : g.y - 420 * .6, 1 + .4 * E(t, TURN, TURN + .6), t); } },
  { fn: (x, t) => { const g = girl7(t), k = E(t, TURN, 39.6); hero(x, { ...g, lit: { amb: [30, 8, 26, .46 - .2 * k], key: { side: -1, col: '255,214,150', a: .7 * k }, rims: [{ side: 1, col: mixc([255, 70, 100], [255, 214, 150], k), a: .8 * (1 - k * .6), w: .014 }, { side: -1, col: '255,214,150', a: .3 + .7 * k, w: .014 }] }, shadow: { a: .4, sk: .6 + .6 * k, sy: .16, blur: 7 } }); } }];
const camVOID = camTr([[34.5, 580, 1130, 1.22], [36.9, 560, 1110, 1.36], [38.1, 540, 1110, 1.38], [40.0, 400, 1110, 1.5]]);

// ================= 8 · …nor worth shaming your father: dawn, and his head held high =================
const HD = 1085, SXD = 340, sunY = t => lerp(880, 780, E(t, 40.2, 45.6));
const skyD = plate(1700, 2400, -310, -700, 1, x => { x.fillStyle = vgrad(x, -700, HD, [[0, '#0a0e2c'], [.5, '#2c3470'], [.78, '#b86a8a'], [.92, '#f6a878'], [1, '#ffdc9a']]); x.fillRect(-310, -700, 1700, 1790); starsOn(x, 220, 6, -310, -700, 1700, 900);
  const r = rng(31); for (let i = 0; i < 20; i++) { x.fillStyle = `rgba(255,${150 + r() * 70 | 0},${150 + r() * 50 | 0},${.06 + r() * .1})`; x.beginPath(); x.ellipse(-250 + r() * 1580, 600 + r() * 420, 200 + r() * 300, 7 + r() * 14, 0, 0, 6.3); x.fill(); } });
const townD = plate(1700, 1700, -310, 500, 1, x => { x.fillStyle = '#2a1838'; x.fillRect(-310, 1050, 1700, 500); townSkyline(x, 1500, 1076, 9, 12); x.save(); x.translate(-420, 20); townSkyline(x, 1500, 1076, 4, 12); x.restore(); x.fillStyle = '#221230'; dome(x, 830, 1010, 70); x.fillRect(745, 1008, 170, 80); [[690, 310], [970, 310]].forEach(([mx, mh]) => { x.fillRect(mx - 9, 1084 - mh, 18, mh); x.fillRect(mx - 15, 1084 - mh * .7, 30, 8); x.beginPath(); x.moveTo(mx - 11, 1084 - mh); x.lineTo(mx, 1084 - mh - 46); x.lineTo(mx + 11, 1084 - mh); x.fill(); }); [[60, 230, .1, 3], [-60, 190, -.12, 4]].forEach(([px, ph, ln, sd]) => palm(x, px, 1090, ph, ln, sd));
  x.fillStyle = vgrad(x, 1150, 1440, [[0, '#3a2244'], [1, '#1a0e22']]); x.fillRect(-310, 1150, 1700, 300);
  // the roof terrace they stand on
  x.fillStyle = '#150b1c'; x.fillRect(-310, 1330, 1700, 96); x.fillStyle = 'rgba(255,180,130,.45)'; x.fillRect(-310, 1330, 1700, 3); for (let i = 0; i < 12; i++) { x.fillStyle = '#150b1c'; x.fillRect(-300 + i * 150, 1296, 84, 36); x.fillStyle = 'rgba(255,180,130,.45)'; x.fillRect(-300 + i * 150, 1296, 84, 3); }
  x.fillStyle = vgrad(x, 1424, 2200, [[0, '#1d1024'], [1, '#050308']]); x.fillRect(-310, 1424, 1700, 800); });
const DAWN = [skyD,
  { em: (x, t) => { const k = E(t, 40.2, 46.2), sy = sunY(t); glow(x, SXD, sy, 420 + 160 * k, '255,200,130', .3 + .2 * k); const sg = x.createRadialGradient(SXD, sy - 30, 10, SXD, sy, 120); sg.addColorStop(0, '#fffbe8'); sg.addColorStop(1, '#ffd98c'); x.fillStyle = sg; x.beginPath(); x.arc(SXD, sy, 120, 0, 6.3); x.fill(); } },
  townD,
  { fn: (x, t) => { const r = rng(6); for (let i = 0; i < 7; i++) { const ph = (t * .04 + r()) % 1; bird(x, -120 + ph * 1320, 640 + r() * 300 + 16 * Math.sin(t * 1.4 + i), 10 + r() * 9, t * (7 + r() * 3) + i, 'rgba(40,18,46,.9)'); } } },
  { fn: (x, t) => { const k = E(t, 40.2, 46.2), arr = E(t, 41.6, 43.9), tall = E(t, 43.5, 44.6), arm = E(t, 44.2, 45.2), wk = arr > 0 && arr < 1 ? 1 : 0;
      const L = { amb: [30, 14, 40, .66 - .16 * k], rims: [...rimsBoth('255,206,136', .6 + .4 * k, .015), { side: 0, dy: -1.3, col: '255,226,170', a: .5 + .5 * k, w: .013 }] };
      [[440, 484], [lerp(980, 648, arr), 412]].forEach(([px, h]) => { x.fillStyle = 'rgba(0,0,0,.45)'; x.beginPath(); x.ellipse(px, 1630, h * .26, 12, 0, 0, 6.3); x.fill(); });
      hero(x, { x: 440, y: 1624, h: 484, view: 'back', pose: { up: .75 * (1 - tall), sit: .03 * (1 - tall), la: [.14, .12], ra: [lerp(.14, .95, arm), lerp(.12, .5, arm)] }, lit: L });
      hero(x, { x: lerp(980, 648, arr), y: 1624 - 6 * Math.abs(Math.sin(t * 6.5)) * wk, h: 412, view: 'back', pose: { pal: G, la: [.14 + .1 * Math.sin(t * 6.5) * wk, .1], ra: [.14 - .1 * Math.sin(t * 6.5) * wk, .1] }, lit: L }); } },
  { em: (x, t) => { const k = E(t, 43.8, 45.6); motes(x, t, 50, 9, 60, 800, 960, 900, '255,226,170', .8 * k, 60); glow(x, 540, 1300, 420, '255,214,150', .16 * k); } }];
const camDAWN = camTr([[39.6, 450, 1330, 1.5], [41.6, 480, 1280, 1.32], [44.0, 530, 1190, 1.16], [DUR, 530, 1160, 1.2]]);

[ROOM, PLAIN, MOSQUE, STREET, STAIRS, CITY, VOID, DAWN].forEach(L => L.forEach(l => { if (l.em) { const f = l.em; l.em = (x, t) => { if (x === bl) { x.save(); x.globalAlpha = .3; f(x, t); x.restore(); } else f(x, t); }; } }));
const SHOTS = [[0, 5.75, ROOM, camROOM], [5.45, 12.95, PLAIN, camPLAIN], [12.65, 18.45, MOSQUE, camMOSQUE], [18.15, 25.45, STREET, camSTREET], [25.15, 28.95, STAIRS, camSTAIRS], [28.65, 34.85, CITY, camCITY], [34.55, 39.95, VOID, camVOID], [39.65, DUR, DAWN, camDAWN]];
const GRADES = [(g, t) => { const c = E(t, 28.7, 29.2) * (1 - E(t, 34.5, 34.9)), gr = g.createLinearGradient(0, 0, 0, 520); gr.addColorStop(0, `rgba(4,4,12,${.5 + .4 * c})`); gr.addColorStop(.6, `rgba(4,4,12,${.3 + .5 * c})`); gr.addColorStop(1, 'rgba(4,4,12,0)'); g.fillStyle = gr; g.fillRect(0, 0, W, 520); },
  (g, t) => { g.save(); g.globalCompositeOperation = 'overlay'; g.globalAlpha = .5; const f = Math.floor(t * 30); g.translate(-((f * 73) % 256), -((f * 151) % 256)); g.fillStyle = g.createPattern(grain, 'repeat'); g.fillRect(0, 0, W + 256, H + 256); g.restore(); },
  (g, t) => { const a = E(t, 6.4, 6.9) * (1 - E(t, 12.3, 12.8)); if (a <= 0 || NOSUB) return; g.save(); g.globalAlpha = a * .9; g.direction = 'rtl'; g.textAlign = 'center'; g.font = '700 38px Amiri'; g.shadowColor = 'rgba(0,0,0,.9)'; g.shadowBlur = 10; g.fillStyle = '#fbeed2'; g.fillText('حديث السبعة — البخاري (٦٦٠) ومسلم (١٠٣١)', W / 2, 1590); g.restore(); }];
