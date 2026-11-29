// "Disappear for 6 Months and Rebuild Yourself" — every line its own literal image. AYAZ, red (kor) only. Voice by the creator, no music. 1080×1920, 30 fps.
import { drawNeon as ayaz, POSE, mixPose, sparks, emberGround } from './neon.js';
const W = 1080, H = 1920, DUR = 37.2; window.DUR = DUR;
// HQ: draw in 1080×1920 units onto a 1440×2560 backing store (every transform pre-scaled by S)
const S = 4 / 3, hq = c2 => { const st = c2.setTransform.bind(c2); c2.setTransform = (a, b, c, d, e, f) => typeof a === 'object' ? st(a) : st(a * S, b * S, c * S, d * S, e * S, f * S); c2.setTransform(1, 0, 0, 1, 0, 0); return c2; };
const cv = document.getElementById('c'); cv.width = W * S; cv.height = H * S; const g = hq(cv.getContext('2d'));
const mk = () => { const c = document.createElement('canvas'); c.width = W * S; c.height = H * S; return [c, hq(c.getContext('2d'))]; };
const [tmp, tg] = mk(), [txc, xg] = mk();
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), seg = (t, a, b) => clamp((t - a) / (b - a)), lerp = (a, b, u) => a + (b - a) * u;
const ss = x => { x = clamp(x); return x * x * (3 - 2 * x); }, eo = x => 1 - Math.pow(1 - clamp(x), 3), ei = x => Math.pow(clamp(x), 3), eio = x => { x = clamp(x); return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
const back = x => { x = clamp(x); const c = 2.2; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
const hash = n => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const RED = '#ff2a3c', WHITE = '#f6f7fb', GREY = '#5a5a66';
let T0 = 0, HG = 0;
const A = (x, y, s, pose, o = {}) => ayaz(g, x, y, s, pose, { t: T0, mode: 'kor', hourglass: HG, ...o });   // AYAZ — always red
const ground = (x, y, s, grow = 1) => emberGround(g, x, y, s, grow, { mode: 'kor' });
let WD = [];
const w = (q, after = -1) => { const x = WD.find(z => z[0].toLowerCase().replace(/[^a-z0-9]/g, '') === q && z[1] > after); return x ? x[1] : 0; };

// ---------------- drawing helpers ----------------
function neon(path, col, wd = 4, glow = 22, fill = null, a = 1) {
  g.save(); g.globalAlpha *= a; g.lineJoin = 'round'; g.lineCap = 'round'; g.beginPath(); path(g);
  if (fill) { g.fillStyle = fill; g.fill(); }
  g.shadowColor = col; g.shadowBlur = glow; g.strokeStyle = col; g.lineWidth = wd; g.stroke();
  g.shadowBlur = 0; g.globalAlpha *= .65; g.strokeStyle = '#fff'; g.lineWidth = Math.max(1, wd * .3); g.stroke(); g.restore();
}
function bg(t, glow = .15, cx = W / 2, cy = H * .55) {
  g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.shadowBlur = 0; g.fillStyle = '#030305'; g.fillRect(0, 0, W, H);
  const r = g.createRadialGradient(cx, cy, 0, cx, cy, 1000); r.addColorStop(0, `rgba(255,26,48,${.25 * glow})`); r.addColorStop(1, 'rgba(255,26,48,0)'); g.fillStyle = r; g.fillRect(0, 0, W, H);
  for (let i = 0; i < 50; i++) { const x = (hash(i) * W + t * 10 * (1 + hash(i + 9))) % W, y = (hash(i + 3) * H - t * 25 * (.4 + hash(i + 5)) + H * 9) % H; g.fillStyle = `rgba(255,80,100,${.05 + .07 * hash(i + 7)})`; g.fillRect(x, y, 2.5, 2.5); }
}
const cam = (cx, cy, z, rot = 0, sx = 0, sy = 0) => { g.setTransform(1, 0, 0, 1, 0, 0); g.translate(W / 2 + sx, H / 2 + sy); g.rotate(rot); g.scale(z, z); g.translate(-cx, -cy); };
const shake = (t, t0, amp = 22, d = .4) => { const u = seg(t, t0, t0 + d); if (u <= 0 || u >= 1) return [0, 0]; return [Math.sin(t * 91) * amp * (1 - u), Math.cos(t * 77) * amp * (1 - u)]; };
const line = (x0, y0, x1, y1, col = 'rgba(255,255,255,.35)', wd = 3) => { g.strokeStyle = col; g.lineWidth = wd; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); };
function label(txt, x, y, size, col = WHITE, k = 1, rot = 0, font = 'Anton') {
  if (k <= 0) return; g.save(); g.translate(x, y); g.rotate(rot); g.scale(k, k); g.font = `${size}px ${font}`; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.shadowColor = col === RED ? 'rgba(255,30,60,1)' : 'rgba(255,255,255,.4)'; g.shadowBlur = 26; g.fillStyle = col; g.fillText(txt, 0, 0); g.restore();
}
function shatter(fn, u, cx, cy, seed = 1) {
  xg.setTransform(1, 0, 0, 1, 0, 0); xg.clearRect(0, 0, W, H); fn(xg);
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  if (u <= 0) { g.drawImage(txc, 0, 0, W, H); g.restore(); return; }
  const n = 9, m = 16;
  for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const x0 = i * W / n, y0 = j * H / m, id = i * m + j + seed * 1000, dx = x0 + W / n / 2 - cx, dy = y0 + H / m / 2 - cy, d = Math.hypot(dx, dy) + 1, sp = (500 + hash(id) * 900) * u, rot = (hash(id + 1) - .5) * 6 * u;
    for (let tri = 0; tri < 2; tri++) { g.save(); g.globalAlpha = 1 - ei(u); g.translate(x0 + dx / d * sp + W / n / 2, y0 + dy / d * sp + H / m / 2 + 400 * u * u); g.rotate(rot + tri); g.translate(-(x0 + W / n / 2), -(y0 + H / m / 2));
      g.beginPath(); if (tri) { g.moveTo(x0, y0); g.lineTo(x0 + W / n, y0); g.lineTo(x0, y0 + H / m); } else { g.moveTo(x0 + W / n, y0); g.lineTo(x0 + W / n, y0 + H / m); g.lineTo(x0, y0 + H / m); } g.clip(); g.drawImage(txc, 0, 0, W, H); g.restore(); } }
  g.restore();
}
const hand = (k, x, y, s, near = true) => { const p = near ? k.A1.wr : k.A2.wr; return [x + p[0] * s, y + p[1] * s]; };

// ---------------- captions: one huge word at a time, centred, alternating colour ----------------
const KEY = /change|life|disappear|six|months|stop|announcing|goals|care|cut|distractions|delete|apps|steal|time|lock|routine|focus|five|years|ahead|wake|early|train|body|sharpen|mind|build|skills|silence|wonder|went|assume|fell|light|results|noise|brave|vanish|rebuild/i;
function captions(t, y = 300) {
  if (t > DUR - .9) return;
  let i = WD.findIndex((z, j) => t >= z[1] - .02 && (!WD[j + 1] || t < WD[j + 1][1] - .02)); if (i < 0) return;
  const [word, a] = WD[i], k = back(seg(t, a - .02, a + .12)), s = word.toUpperCase().replace(/[^A-Z0-9:'!?]/g, '').replace(/(\d)S$/, '$1s');
  g.setTransform(1, 0, 0, 1, 0, 0); g.save(); g.translate(W / 2, y); g.scale(k, k); g.rotate((i % 2 ? 1 : -1) * .03);
  g.font = '150px Anton'; g.textAlign = 'center'; g.textBaseline = 'middle'; const ww = g.measureText(s).width, f = Math.min(1, 940 / ww); g.scale(f, f);
  const hot = KEY.test(s); g.lineWidth = 18; g.strokeStyle = '#000'; g.lineJoin = 'round'; g.strokeText(s, 0, 0);
  g.shadowColor = hot ? 'rgba(255,30,60,1)' : 'rgba(255,255,255,.5)'; g.shadowBlur = hot ? 36 : 14; g.fillStyle = hot ? RED : WHITE; g.fillText(s, 0, 0); g.restore();
}

// ---------------- poses & helpers ----------------
const P = {
  point: { ...POSE.hero, lean: .08, head: 0, a1: -1.55, a2: -.05 },
  gaze: { ...POSE.hero, head: -.4 },
  reach: { ...POSE.hero, lean: .1, head: -.3, a1: -2.2, a2: -.2 },
  guard: { ...POSE.hero, lean: .15, a1: -.7, a2: -1.9, f1: -.5, f2: -1.9, q1: -.45, k1: .25, q2: .35, k2: .1 },
  lie: { lean: 0, head: 0, a1: .05, a2: 0, f1: 0, f2: 0, q1: 0, k1: 0, q2: 0, k2: 0 },
  sitDesk: { ...POSE.sitTall, lean: .3, head: .25, a1: -1.2, a2: -.7, f1: -1.1, f2: -.8 },
  pushUp: { ...POSE.hero, lean: -.1, head: -.3, a1: -3.0, a2: -.1, f1: -2.9, f2: -.15, q1: -.25, k1: .3, q2: .25, k2: .2 },
  place: { ...POSE.hero, lean: .4, head: .3, a1: -1.0, a2: -.3, f1: -.2, f2: -.5, q1: -.55, k1: .6, q2: .4, k2: .2, y: 40 },
  calm: { ...POSE.hero, head: .1, a1: .2, a2: -.2, f1: -.1, f2: -.2 },
  sword: { ...POSE.hero, lean: .05, head: .05, a1: -1.3, a2: -.4, f1: -1.2, f2: -.5 },
  orb: { ...POSE.hero, lean: .05, head: .3, a1: -1.0, a2: -1.3, f1: -.9, f2: -1.4 },
  tongs: { ...POSE.hero, lean: .2, head: .25, a1: -1.25, a2: -.15, f1: -.3, f2: -.6, q1: -.4, k1: .3, q2: .3, k2: .1 },
  tear: { ...POSE.hero, lean: 0, head: .1, a1: -1.6, a2: -.9, f1: -1.5, f2: -1.0 },
  fist: { ...POSE.hero, lean: .1, head: .1, a1: -1.3, a2: -1.6, f1: -1.2, f2: -1.6 },
  sleep: { ...POSE.sitTall, lean: .9, head: .9, a1: .2, a2: -.4, f1: .1, f2: -.4 },
};
const run = (t, f = 15) => mixPose(POSE.runA, POSE.runB, .5 + .5 * Math.sin(t * f));
const walk = t => mixPose(POSE.walkA, POSE.walkB, .5 + .5 * Math.sin(t * 7));
const CROWD = { rim: '#34343e', hot: '#4a4a55', glow: 'rgba(80,80,100,' };
const grey = (x, y, s, pose, a = 1, flip = false) => { g.save(); g.globalAlpha *= a; ayaz(g, x, y, s, pose, { col: CROWD, glow: .5, flip }); g.restore(); };
const floor = (y = 1562, a = .35) => line(-400, y, 1500, y, `rgba(255,255,255,${a})`);
const flash = (t, t0, d = .1, col = '255,42,60', k = .4) => { if (t < t0 || t > t0 + d) return; g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = `rgba(${col},${k * (1 - (t - t0) / d)})`; g.fillRect(0, 0, W, H); g.restore(); };
function bed(x, y, s, glow = 0) { g.save(); g.translate(x, y); g.scale(s, s); neon(c => { c.roundRect(-260, -90, 520, 90, 18); c.rect(-280, -150, 30, 150); c.rect(250, -110, 30, 110); }, glow ? '#ffb070' : '#6a6a76', 4, glow ? 24 : 4, glow ? 'rgba(120,60,30,.35)' : '#101016'); neon(c => { c.roundRect(-240, -130, 120, 44, 20); }, glow ? '#ffd0a0' : '#8a8a96', 3, glow ? 14 : 0, '#18181f'); g.restore(); }
function sun(x, y, r, k) { neon(c => { c.arc(x, y, r, Math.PI, 0); }, RED, 6, 50, `rgba(255,42,60,${.3 * k})`, k); for (let i = 0; i < 9; i++) { const an = Math.PI + (i + .5) / 9 * Math.PI; neon(c => { c.moveTo(x + Math.cos(an) * (r + 30), y + Math.sin(an) * (r + 30)); c.lineTo(x + Math.cos(an) * (r + 30 + 90 * k), y + Math.sin(an) * (r + 30 + 90 * k)); }, RED, 4, 18, null, k); } }

const Q = {
  holdOut: { ...POSE.hero, lean: .05, head: .15, a1: -1.25, a2: -.1, f1: -1.45, f2: -.3 },
  clutch: { ...POSE.hero },
  brush: { ...POSE.stand, lean: -.05, head: .1, a1: -1.05, a2: .1, f1: -1.55, f2: -.2 },
  flinch: { ...POSE.stand, lean: -.25, head: -.2, a1: -.6, a2: -.9, f1: -2.2, f2: -2.3, q1: .15, k1: .2, q2: .35, k2: .1 },
  catch: { ...POSE.hero, lean: .2, head: 0, a1: -1.5, a2: -.3, f1: -1.6, f2: -.6, q1: -.5, k1: .3, q2: .4, k2: .1 },
  stumble: { lean: .95, head: -.3, a1: -1.7, a2: -1.3, f1: -1.5, f2: -1.2, q1: -.9, k1: 1.2, q2: .7, k2: .5, y: 90 },
  windup: { ...POSE.hero, lean: -.15, head: -.1, a1: 2.3, a2: -.6, f1: 1.6, f2: -.9, q1: -.4, k1: .2, q2: .35, k2: .1 },
  release: { ...POSE.hero, lean: .3, head: -.1, a1: -1.6, a2: .4, f1: -1.5, f2: .2, q1: -.55, k1: .3, q2: .45, k2: .2 },
  punch: { ...POSE.hero, lean: .2, head: 0, a1: -1.55, a2: .3, f1: -1.55, f2: -1.8, q1: -.5, k1: .3, q2: .4, k2: .1 },
  kick: { ...POSE.hero, lean: -.3, head: 0, a1: .5, a2: -.8, f1: .2, f2: -1.2, q1: -1.45, k1: .05, q2: .15, k2: .1 },
  palm: { ...POSE.hero, head: .3, a1: -1.0, a2: -.1, f1: -1.7, f2: -.2 },
  grab: { ...POSE.hero, lean: -.1, head: -.2, a1: -2.3, a2: -.1, f1: -2.4, f2: -.2, q1: -.3, k1: .2, q2: .3, k2: .1 },
  pull: { lean: -.35, head: -.05, a1: -1.3, a2: -1.15, f1: -1.45, f2: -1.3, q1: -.75, k1: .35, q2: .35, k2: .45 },
  cross: { ...POSE.stand, a1: -.3, a2: -.4, f1: -2.3, f2: -2.4 },
};
// fear: a grey-white ghost; y = bottom of its hem
function ghost(x, y, s, t, a = 1, reach = 0, flip = false) {
  g.save(); g.globalAlpha *= a; g.translate(x, y + Math.sin(t * 3) * 14 * s); g.scale(flip ? -s : s, s);
  neon(c => { c.moveTo(-150, 0); c.lineTo(-150, -380); c.arc(0, -380, 150, Math.PI, 0); c.lineTo(150, 0);
    for (let i = 0; i < 6; i++) { const x0 = 150 - i * 50; c.quadraticCurveTo(x0 - 25, 40 + 20 * Math.sin(t * 6 + i), x0 - 50, 0); } }, '#cfd3e0', 4, 30, 'rgba(190,196,215,.14)');
  neon(c => { c.ellipse(-55, -400, 28, 40, 0, 0, 7); c.moveTo(85, -400); c.ellipse(55, -400, 28, 40, 0, 0, 7); c.moveTo(25, -300); c.ellipse(0, -300, 25, 35, 0, 0, 7); }, '#000', 1, 0, '#000');
  const r = 150 + 260 * reach; neon(c => { c.moveTo(130, -280); c.quadraticCurveTo(130 + r * .5, -330 + Math.sin(t * 5) * 20, 130 + r, -260);
    for (let f = -1; f <= 1; f++) { c.moveTo(130 + r, -260); c.lineTo(130 + r + 50, -260 + f * 30); } }, '#cfd3e0', 5, 20);
  g.restore();
}
function key(x, y, s = 1, rot = 0) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); neon(c => { c.arc(0, 0, 22, 0, 7); c.moveTo(22, 0); c.lineTo(90, 0); c.lineTo(90, 22); c.moveTo(70, 0); c.lineTo(70, 18); }, '#ffb81f', 5, 24); g.restore(); }
function pole(x0, y0, x1, y1) { line(x0, y0, x1, y1, '#9a9aa6', 6); }

const M = {
  float: { lean: .1, head: .15, a1: -.9, a2: -1.3, f1: -1.6, f2: -1.8, q1: -.5, k1: .7, q2: -.2, k2: .9 },
  tap: { ...POSE.stand, q1: -.25, k1: .35 },
  rub: { ...POSE.stand, lean: .15, head: .2, a1: -1.2, a2: .1, f1: -1.3, f2: -.2 },
  stomp: { ...POSE.hero, lean: .05, head: .1, a1: -.6, a2: .4, f1: -1.2, f2: -.2, q1: -1.5, k1: 1.4, q2: .1, k2: .1 },
  glide: { lean: 1.2, head: -.9, a1: .6, a2: .9, f1: .5, f2: .8, q1: .4, k1: .3, q2: .55, k2: .2 },
  ears: { ...POSE.stand, lean: .2, head: .3, a1: -2.2, a2: -2.4, f1: -3.6, f2: -3.7, q1: -.2, k1: .3, q2: .3, k2: .2 },
  roar: { ...POSE.hero, lean: -.2, head: -.4, a1: -.3, a2: .4, f1: -.1, f2: .3, q1: -.45, k1: .25, q2: .45, k2: .15 },
  edge: { ...POSE.stand, lean: .25, head: .7, a1: .25, a2: -.2, f1: .1, f2: -.3 },
};
function cloud(x, y, s, col = '#5a5a66', fill = '#121218', glow = 4) { g.save(); g.translate(x, y); g.scale(s, s); neon(c => { c.moveTo(-300, 60); c.arc(-200, 0, 100, Math.PI * .5, Math.PI * 1.5); c.arc(-60, -80, 140, Math.PI, 0); c.arc(120, -40, 120, Math.PI * 1.2, Math.PI * .1); c.arc(240, 20, 80, -Math.PI * .6, Math.PI * .5); c.closePath(); }, col, 5, glow, fill); g.restore(); }
function bolt(x, y, len, seed, a = 1) { neon(c => { c.moveTo(x, y); let px = x, py = y; for (let i = 1; i <= 6; i++) { px = x + (hash(seed + i) - .5) * 160; py = y + len * i / 6; c.lineTo(px, py); } }, '#ffe0e4', 5, 40, null, a); }
function rain(t, n = 70, ang = .25, a = .5) { for (let i = 0; i < n; i++) { const x = (hash(i) * 1400 + t * 400 * ang) % 1400 - 160, y = (hash(i + 7) * 2200 + t * 2400) % 2200 - 200; line(x, y, x - 50 * ang, y - 70, `rgba(200,205,225,${a})`, 3); } }


const D = {
  tired: { lean: .55, head: .6, a1: .25, a2: .15, f1: .1, f2: .05, q1: -.3, k1: .3, q2: .25, k2: .25 },
  windA: { ...POSE.walkA, lean: .5, head: .1 }, windB: { ...POSE.walkB, lean: .5, head: .1 },
  gem: { ...POSE.stand, head: .3, a1: -1.0, a2: -.1, f1: -1.5, f2: -.2 },
  coin: { ...POSE.hero, head: .3, a1: -1.1, a2: -.1, f1: -1.0, f2: -.2 },
  net: { ...POSE.runA, a1: -2.4, f1: -2.6 }, netB: { ...POSE.runB, a1: -2.0, f1: -2.4 },
  blind: { ...POSE.stand, head: -.25, a1: -1.3, a2: -1.2, f1: -1.4, f2: -1.3 },
};
const walkD = t => mixPose(D.windA, D.windB, .5 + .5 * Math.sin(t * 6));
function trail(t, x, y) { for (let i = 0; i < 40; i++) { const fx = x - 70 - i * 75 - ((t * 140) % 75); if (fx < x - 3000) break; neon(c => { c.ellipse(fx, y + 4, 26, 8, 0, 0, 7); }, RED, 3, 20, 'rgba(255,42,60,.55)', Math.max(.25, 1 - i * .03)); } }
function rock(x, y, w2, h, split = 0) { for (const s2 of [-1, 1]) { g.save(); g.translate(x + s2 * 60 * split, y); g.rotate(s2 * .08 * split); g.beginPath(); s2 < 0 ? g.rect(-w2, -h - 50, w2, h + 100) : g.rect(0, -h - 50, w2, h + 100); g.clip();
  neon(c => { c.moveTo(-w2, 0); c.lineTo(-w2 + 40, -h * .8); c.lineTo(-w2 * .4, -h); c.lineTo(w2 * .5, -h * .95); c.lineTo(w2 - 30, -h * .7); c.lineTo(w2, 0); c.closePath(); }, '#9a9aa6', 5, 6, '#1a1a20'); g.restore(); } }
function drop(x, y, r, a = 1) { neon(c => { c.moveTo(x, y - r * 2); c.quadraticCurveTo(x + r * 1.1, y - r * .2, x, y + r); c.quadraticCurveTo(x - r * 1.1, y - r * .2, x, y - r * 2); }, RED, 3, 30, 'rgba(255,42,60,.6)', a); }
function paper(x, y, s, rot, txt) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); g.fillStyle = '#e8e8ee'; g.fillRect(-300, -200, 600, 400); g.strokeStyle = '#18181f'; g.lineWidth = 4; g.strokeRect(-280, -180, 560, 360);
  g.fillStyle = '#18181f'; g.font = '34px Anton'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('THE DAILY NEWS', 0, -140); g.fillRect(-260, -110, 520, 4); g.font = '96px Anton'; g.fillStyle = '#c0182a'; g.fillText(txt, 0, -30); for (let i = 0; i < 4; i++) { g.fillStyle = '#9a9aa6'; g.fillRect(-260, 60 + i * 28, 240, 10); g.fillRect(20, 60 + i * 28, 240, 10); } g.restore(); }

const E = {
  shieldUp: { ...POSE.hero, lean: .15, head: .1, a1: -1.4, a2: .3, f1: -2.0, f2: -.2, q1: -.55, k1: .35, q2: .45, k2: .15 },
  medit: { lean: 0, head: .1, a1: .35, a2: -.35, f1: -1.0, f2: -1.6, q1: -1.45, k1: 2.6, q2: -1.6, k2: 2.7, y: 270 },
  shout: { ...POSE.hero, lean: .15, head: -.15, a1: -1.0, a2: .4, f1: -1.7, f2: .2 },
  give: { ...POSE.stand, lean: .1, head: .2, a1: -1.3, a2: -.1, f1: -1.35, f2: -.2 },
  press: { ...POSE.stand, head: .3, a1: -.9, a2: -.1, f1: -1.7, f2: -.2 },
  thumbs: { ...POSE.stand, a1: -1.3, a2: .1, f1: .2, f2: -.2 },
  pour: { ...POSE.hero, head: .3, a1: -1.6, a2: -.2, f1: -2.6, f2: -.3 },
  chop: { ...POSE.hero, lean: .2, head: .2, a1: -2.6, a2: .3, f1: -2.2, f2: -.2, q1: -.5, k1: .3, q2: .4, k2: .1 },
  cup: { ...POSE.hero, lean: .1, head: .45, a1: -.9, a2: -1.0, f1: -1.75, f2: -1.85 },
};
function shield(x, y, r, a = 1) { neon(c => { c.arc(x, y, r, 0, 7); }, RED, 6, 40, 'rgba(40,6,12,.92)', a); neon(c => { c.arc(x, y, r * .7, 0, 7); c.moveTo(x, y - r * .45); c.lineTo(x + r * .3, y); c.lineTo(x, y + r * .45); c.lineTo(x - r * .3, y); c.closePath(); }, '#ffb81f', 4, 20, null, a); }
function arrow(x, y, an, a = 1) { g.save(); g.translate(x, y); g.rotate(an); neon(c => { c.moveTo(-160, 0); c.lineTo(0, 0); c.moveTo(-20, -14); c.lineTo(0, 0); c.lineTo(-20, 14); c.moveTo(-160, 0); c.lineTo(-180, -14); c.moveTo(-160, 0); c.lineTo(-180, 14); }, '#c8c8d2', 4, 8, null, a); g.restore(); }
function headOutline(x, y, s, col = '#8a8a96', fill = '#0c0c10') { g.save(); g.translate(x, y); g.scale(s, s); neon(c => { c.moveTo(-60, 300); c.lineTo(-60, 200); c.bezierCurveTo(-260, 180, -260, -260, 0, -280); c.bezierCurveTo(240, -280, 300, -60, 220, 60); c.lineTo(260, 120); c.lineTo(200, 140); c.lineTo(190, 220); c.lineTo(80, 230); c.lineTo(80, 300); }, col, 5, 8, fill); g.restore(); }
function lotus(x, y, s, k = 1) { for (let i = -2; i <= 2; i++) { g.save(); g.translate(x, y); g.rotate(i * .38 * k); neon(c => { c.moveTo(0, 0); c.quadraticCurveTo(-40 * s, -90 * s, 0, -150 * s * (1 - Math.abs(i) * .12)); c.quadraticCurveTo(40 * s, -90 * s, 0, 0); }, RED, 4, 30, 'rgba(255,42,60,.35)'); g.restore(); } }

const C2 = {
  grip: { ...POSE.hero, lean: .1, head: .1, a1: -1.5, a2: -1.3, f1: -1.9, f2: -1.7, q1: -.3, k1: .2, q2: .3, k2: .1 },
  lounge: { lean: -.55, head: -.1, a1: .4, a2: -2.6, f1: -.2, f2: -3.6, q1: -1.5, k1: .3, q2: -1.4, k2: .5, y: 230 },
  hold: { ...POSE.stand, head: .2, a1: -1.2, a2: -.1, f1: -1.4, f2: -.2 },
  lamp: { ...POSE.hero, head: .15, a1: -1.4, a2: -.1, f1: -1.5, f2: -.2 },
  crawl: { lean: 1.35, head: -.9, a1: -1.6, a2: -1.2, f1: -1.5, f2: -1.2, q1: -.8, k1: 2.0, q2: -.5, k2: 2.1, y: 170 },
};
function cageDraw(x, y, w2, h, a = 1, col = '#c8c8d2') { neon(c => { for (let i = 0; i <= 8; i++) { const bx = x - w2 / 2 + i * w2 / 8; c.moveTo(bx, y - h); c.lineTo(bx, y); } c.moveTo(x - w2 / 2, y - h); c.quadraticCurveTo(x, y - h - 120, x + w2 / 2, y - h); c.moveTo(x - w2 / 2, y); c.lineTo(x + w2 / 2, y); c.moveTo(x, y - h - 90); c.lineTo(x, y - h - 400); }, col, 5, 12, null, a); }
function couch(x, y, s, sink = 0) { g.save(); g.translate(x, y); g.scale(s, s); neon(c => { c.roundRect(-300, -260, 600, 170, 50); c.roundRect(-340, -170, 90, 170, 40); c.roundRect(250, -170, 90, 170, 40); c.moveTo(-280, 0); c.lineTo(-280, 30); c.moveTo(280, 0); c.lineTo(280, 30); }, '#9a8c8c', 4, 8, '#1a1517'); neon(c => { c.roundRect(-250, -110 + 30 * sink, 500, 110, 30); }, '#b8a8a8', 3, 6, '#221c1e'); g.restore(); }
function wheel(x, y, r, rot, a = 1) { g.save(); g.translate(x, y); g.globalAlpha *= a; neon(c => { c.arc(0, 0, r, 0, 7); c.moveTo(r - 30, 0); c.arc(0, 0, r - 30, 0, 7); for (let i = 0; i < 16; i++) { const an = rot + i / 16 * 7; c.moveTo(Math.cos(an) * (r - 30), Math.sin(an) * (r - 30)); c.lineTo(Math.cos(an) * r, Math.sin(an) * r); } c.moveTo(0, 0); c.lineTo(-r * .5, r + 60); c.moveTo(0, 0); c.lineTo(r * .5, r + 60); }, '#9a9aa6', 5, 8); g.restore(); }

const KS = .5;   // the younger self: a small AYAZ
const K = (x, y, pose, o = {}) => A(x, y, KS, pose, { glow: 1.1, ...o });
const Y = {
  lookDown: { ...POSE.stand, head: .55, a1: .1, a2: -.1 },
  lookUp: { ...POSE.stand, head: -.6, lean: -.05 },
  dream: { ...POSE.victory, head: -.5 },
  heartH: { ...POSE.stand, head: .3, a1: -.9, a2: -1.0, f1: -1.7, f2: -1.8 },
  torch: { ...POSE.stand, head: .2, a1: -1.2, a2: -.1, f1: -1.9, f2: -.2 },
  juggle: { ...POSE.stand, head: -.4, a1: -1.0, a2: -1.2, f1: -2.4, f2: -2.6 },
  squeezed: { lean: .9, head: .7, a1: -.6, a2: -.4, f1: -2.2, f2: -2.0, q1: -1.6, k1: 2.5, q2: -1.4, k2: 2.6, y: 150 },
  kite: { ...POSE.stand, head: -.4, a1: -2.3, a2: -.1, f1: -2.5, f2: -.2 },
  curl: { lean: .9, head: .9, a1: -.4, a2: -.5, f1: -1.8, f2: -1.9, q1: -1.9, k1: 2.7, q2: -1.8, k2: 2.8, y: 290 },
  pinky: { ...POSE.stand, head: .2, a1: -1.4, a2: -.1, f1: -1.5, f2: -.2 },
  spread: { ...POSE.hero, lean: -.05, head: 0, a1: -1.6, a2: -1.5, f1: -1.6, f2: -1.5, q1: -.4, k1: .2, q2: .4, k2: .1 },
  write: { ...POSE.hero, lean: .3, head: .5, a1: -1.0, a2: -.1, f1: -1.6, f2: -.2 },
  shakeA: { ...POSE.hero, lean: -.1, a1: .6, a2: -.6, f1: .3, f2: -.8 }, shakeB: { ...POSE.hero, lean: .1, a1: -.6, a2: .6, f1: -.8, f2: .3 },
  bump: { ...POSE.kneel, a1: -1.5, f1: -1.5 }, kbump: { ...POSE.stand, a1: -1.5, f1: -1.5 },
};
function boxDraw(x, y, w2, h, col = '#b8a080') { neon(c => { c.rect(x - w2 / 2, y - h, w2, h); c.moveTo(x - w2 / 2, y - h); c.lineTo(x - w2 / 2 - 60, y - h - 70); c.moveTo(x + w2 / 2, y - h); c.lineTo(x + w2 / 2 + 60, y - h - 70); }, col, 4, 4, 'rgba(26,22,18,.55)'); }
function heart(x, y, s) { neon(c => { c.moveTo(x, y + 40 * s); c.bezierCurveTo(x - 90 * s, y - 20 * s, x - 50 * s, y - 80 * s, x, y - 40 * s); c.bezierCurveTo(x + 50 * s, y - 80 * s, x + 90 * s, y - 20 * s, x, y + 40 * s); }, RED, 4, 40, 'rgba(255,42,60,.55)'); }

const R2 = {
  scream: { ...POSE.hero, lean: -.25, head: -.5, a1: -2.4, a2: -2.6, f1: -2.6, f2: -2.9, q1: -.4, k1: .2, q2: .4, k2: .1 },
  phone: { ...POSE.stand, head: .5, a1: -.7, a2: -.6, f1: -1.9, f2: -1.8 },
  trumpet: { ...POSE.stand, lean: -.1, head: -.2, a1: -1.4, a2: -1.2, f1: -1.7, f2: -1.4 },
  slump: { ...POSE.stand, lean: .4, head: .8, a1: .1, a2: -.1, f1: 0, f2: -.1 },
  present: { ...POSE.hero, lean: .1, head: -.1, a1: -2.0, a2: -.6, f1: -2.2, f2: -1.3 },
  build: { ...POSE.hero, lean: .3, head: .4, a1: -1.1, a2: -.9, f1: -1.4, f2: -1.2, q1: -.6, k1: .5, q2: .4, k2: .3 },
  holdUp: { ...POSE.hero, lean: .05, head: .6, a1: -2.9, a2: -2.8, f1: -3.1, f2: -3.0, q1: -.6, k1: .8, q2: .5, k2: .7, y: 40 },
  stomp: { ...POSE.hero, lean: .1, head: .2, a1: -.5, a2: .3, f1: -1.0, f2: -.1, q1: -1.2, k1: .2, q2: .15, k2: .1 },
  choke: { ...POSE.stand, lean: .5, head: .6, a1: -1.6, a2: -1.2, f1: -2.8, f2: -2.6 },
};
function gear(x, y, r, n, rot, col = RED, glow = 24, fill = '#14070a') { neon(c => { for (let i = 0; i < n * 2; i++) { const a0 = rot + i / (n * 2) * Math.PI * 2, a1 = rot + (i + 1) / (n * 2) * Math.PI * 2, rr = i % 2 ? r : r + r * .22; c[i ? 'lineTo' : 'moveTo'](x + Math.cos(a0) * rr, y + Math.sin(a0) * rr); c.lineTo(x + Math.cos(a1) * rr, y + Math.sin(a1) * rr); } c.closePath(); c.moveTo(x + r * .35, y); c.arc(x, y, r * .35, 0, 7); }, col, 4, glow, fill); }
function bubble(x, y, w2, h, txt, col = '#c8c8d2', a = 1, sz = 50) { g.save(); g.globalAlpha *= a; neon(c => { c.roundRect(x - w2 / 2, y - h / 2, w2, h, 30); c.moveTo(x - 20, y + h / 2); c.lineTo(x - 40, y + h / 2 + 40); c.lineTo(x + 10, y + h / 2); }, col, 4, 8, '#0c0c10'); label(txt, x, y, sz, col); g.restore(); }

// ---------------- scenes ----------------
const V = {
  bell: { ...POSE.hero, lean: -.1, head: -.1, a1: .4, a2: -.6, f1: .4, f2: -.6, q1: -.55, k1: .6, q2: .45, k2: .5, y: 40 },
  swing: { ...POSE.hero, lean: .1, head: 0, a1: -1.5, a2: -.05, f1: -1.45, f2: -.05, q1: -.25, k1: .1, q2: .25, k2: .1 },
  book: { ...POSE.stand, head: .45, a1: -.9, a2: -.9, f1: -.85, f2: -.95 },
  laugh: { ...POSE.stand, lean: -.15, head: -.35, a1: -1.4, a2: -.5, f1: .3, f2: -1.6 },
};
let RIT = [0, 0];
function particles(cx, cy, u, n, seed, spread = 260, rise = 700) { for (let i = 0; i < n; i++) { const x = cx + (hash(i + seed) - .5) * spread + (hash(i + seed + 7) - .5) * 220 * u, y = cy - hash(i + seed + 3) * 600 - rise * u * (.4 + hash(i + seed + 5)), s2 = 3 + 7 * hash(i + seed + 9); g.fillStyle = hash(i + seed + 2) > .75 ? `rgba(255,184,31,${1 - u})` : `rgba(255,42,60,${1 - u})`; g.fillRect(x, y, s2, s2); } }
const F = {
  hook(t, a, b) {          // HOOK: frame one — a red hit; a grey crowd streams past in both directions; he alone stands still
    bg(t, .3); flash(t, 0, .12, '255,42,60', .55); cam(540, 1200, lerp(1.35, 1.05, eo(seg(t, 0, 1.2))), lerp(-.05, 0, seg(t, 0, 1)), ...shake(t, 0, 26, .5)); floor();
    for (let r = 0; r < 3; r++) for (let i = 0; i < 6; i++) { const dir = r % 2 ? 1 : -1, sp = 420 + r * 140, x = ((i * 260 + dir * (t - a) * sp) % 1560 + 1560) % 1560 - 240, y = 1560 + (r - 1) * 40, sc = .55 + r * .12;
      if (Math.abs(x - 540) < 90 && r === 1) continue; g.save(); g.globalAlpha = .5 + r * .15; ayaz(g, x, y, sc, walk(t * 1.6 + i + r), { col: CROWD, glow: .4, flip: dir < 0 }); g.restore(); }
    A(540, 1560, .95, POSE.hero, { glow: 1.5 }); ground(540, 1560, .95, eo(seg(t, .3, 1.2)));
  },
  disappear(t, a, b) {     // disappear for six months: he dissolves into red embers — only a faint outline is left; 6 MONTHS stamps in
    const d0 = w('disappear') - .1, u = eo(seg(t, d0, d0 + 1.1)); bg(t, .25); cam(540, 1200, lerp(1.05, 1.15, seg(t, a, b))); floor();
    g.save(); g.globalAlpha = 1 - u; A(540, 1560, .95, POSE.hero, { glow: 1.4 }); g.restore();
    g.save(); g.globalAlpha = .18 * u; ayaz(g, 540, 1560, .95, POSE.hero, { col: { rim: '#ff2a3c', hot: '#ff9aa2', glow: 'rgba(255,42,60,' }, glow: .5 }); g.restore();
    if (u > 0) particles(540, 1500, u, 120, 11);
    const st = back(seg(t, w('six') - .05, w('six') + .25)); g.save(); g.translate(540, 820); g.rotate(-.05); g.scale(st, st); neon(c => { c.roundRect(-300, -95, 600, 190, 20); }, RED, 6, 30, 'rgba(20,4,8,.92)'); label('6 MONTHS', 0, 4, 130, RED); g.restore();
  },
  announce(t, a, b) {      // stop announcing your goals: a billboard MY BIG GOALS — the grey audience turns its back and walks; bulbs die one by one
    bg(t, .15); cam(540, 1150, 1.0); floor(); const off = seg(t, w('care') - .6, b);
    neon(c => { c.rect(170, 620, 740, 360); c.moveTo(380, 980); c.lineTo(380, 1560); c.moveTo(700, 980); c.lineTo(700, 1560); }, '#9a9aa6', 5, 6, '#0c0c10');
    label('MY BIG', 540, 740, 110, WHITE, 1 - off * .7); label('GOALS!!!', 540, 870, 110, RED, 1 - off * .7);
    for (let i = 0; i < 12; i++) { const lit = i / 12 > off; neon(c => { c.arc(200 + i * 62, 610, 12, 0, 7); }, lit ? '#ffd77a' : '#3a3a46', 3, lit ? 20 : 0, lit ? '#ffd77a' : '#16161c'); }
    const tw = seg(t, w('people') - .1, w('people') + .4);
    for (let i = 0; i < 5; i++) { const x = 120 + i * 200 + (tw > 0 ? (i % 2 ? 1 : -1) * 260 * ei(seg(t, w('care') - .3, b)) : 0); grey(x, 1560, .6, tw > 0 ? walk(t + i) : { ...POSE.stand, head: -.3 }, .9, tw > 0 ? i % 2 === 0 : false); }
  },
  cut(t, a, b) {           // cut off the distractions: pinging notifications circle him — one sweep of his arm and they all burst
    const sw = w('distractions') - .1, u = seg(t, sw, sw + .5); bg(t, .25); cam(540, 1200, 1.05, 0, ...shake(t, sw, 20)); floor();
    A(540, 1560, .95, t < sw - .2 ? P.guard : mixPose(P.guard, { ...Q.punch, a1: -1.3 }, eo(seg(t, sw - .2, sw + .1))), { glow: 1.3 });
    for (let i = 0; i < 7; i++) { const an = t * 1.4 + i / 7 * Math.PI * 2, x = 540 + Math.cos(an) * 330, y = 1180 + Math.sin(an) * 230; const q = seg(u, i / 14, i / 14 + .4);
      if (q < 1) { g.save(); g.globalAlpha = 1 - q; neon(c => { c.roundRect(x - 90, y - 34, 180, 68, 20); }, '#9a9aa6', 3, 6, 'rgba(22,22,28,.95)'); neon(c => { c.arc(x - 58, y, 12, 0, 7); }, RED, 2, 12, RED); line(x - 30, y - 8, x + 60, y - 8, 'rgba(200,200,210,.6)', 6); line(x - 30, y + 12, x + 30, y + 12, 'rgba(200,200,210,.4)', 6); g.restore(); }
      if (q > 0 && q < 1) neon(c => { c.arc(x, y, 30 + 120 * q, 0, 7); }, WHITE, 3, 10, null, 1 - q); }
  },
  delete(t, a, b) {        // delete the apps that steal your time: one by one the app icons are dragged into the trash
    bg(t, .15); cam(540, 1100, 1.0); neon(c => { c.roundRect(250, 430, 580, 1100, 60); }, '#c8c8d2', 5, 14, 'rgba(10,10,14,.97)');
    neon(c => { c.moveTo(470, 1380); c.lineTo(490, 1500); c.lineTo(590, 1500); c.lineTo(610, 1380); c.closePath(); c.moveTo(455, 1380); c.lineTo(625, 1380); c.moveTo(510, 1360); c.lineTo(570, 1360); }, RED, 5, 20, '#1a0508');
    for (let i = 0; i < 9; i++) { const cx = 330 + (i % 3) * 210, cy = 560 + Math.floor(i / 3) * 230, t0 = a + .25 + i * .18, q = ei(seg(t, t0, t0 + .35)), x = lerp(cx, 540, q), y = lerp(cy, 1420, q), sc = 1 - .7 * q; if (q >= 1) continue;
      g.save(); g.translate(x, y); g.scale(sc, sc); g.rotate(q * 2); neon(c => { c.roundRect(-70, -70, 140, 140, 32); }, i === 4 ? RED : '#8a8a96', 4, i === 4 ? 24 : 4, i === 4 ? '#2a0a10' : '#1c1c24');
      if (i === 4) { neon(c => { c.arc(0, 0, 40, 0, 7); c.moveTo(0, 0); c.lineTo(0, -26); c.moveTo(0, 0); c.lineTo(18, 10); }, RED, 4, 14); } else neon(c => { c.arc(0, 0, 22 + 10 * hash(i), 0, 7); }, '#5a5a66', 3, 0); g.restore(); }
    if (t > w('steal') - .1 && t < a + .25 + 4 * .18) label('TIME', 540, 885, 46, RED);
  },
  lock(t, a, b) {          // lock yourself into your routine: inside a small lit room — the heavy door slams, the bolt shoots across
    const sl = w('lock') + .05, u = eo(seg(t, sl - .25, sl)); bg(t, .2); cam(560, 1200, 1.05, 0, ...shake(t, sl, 28)); floor();
    neon(c => { c.rect(120, 760, 820, 802); }, '#6a6a76', 5, 0, '#0b0b10'); g.save(); g.globalCompositeOperation = 'lighter'; const lg = g.createRadialGradient(380, 900, 0, 380, 900, 600); lg.addColorStop(0, 'rgba(255,60,80,.4)'); lg.addColorStop(1, 'rgba(255,60,80,0)'); g.fillStyle = lg; g.fillRect(120, 760, 820, 802); g.restore();
    neon(c => { c.moveTo(380, 760); c.lineTo(380, 840); c.moveTo(330, 840); c.lineTo(430, 840); c.lineTo(400, 880); c.lineTo(360, 880); c.closePath(); }, '#ffb070', 3, 20, '#ffd0a0');
    A(380, 1560, .85, POSE.hero, { glow: 1.3 }); const dw = 260 * (1 - u); neon(c => { c.rect(940 - 260, 980, 260 - dw, 582); }, '#9a9aa6', 6, 8, '#16161c'); neon(c => { c.moveTo(940, 980); c.lineTo(940 + dw * .6, 1000); c.lineTo(940 + dw * .6, 1540); c.lineTo(940, 1562); }, '#6a6a76', 3, 0, null, 1 - u);
    const bolt = eo(seg(t, sl + .15, sl + .4)); if (u >= 1) { neon(c => { c.rect(700, 1250, 60 + 120 * bolt, 34); }, RED, 4, 20, '#2a0a10'); label('ROUTINE', 810, 1100, 54, RED); }
  },
  focus(t, a, b) {         // six months of pure focus: rings collapse into one blazing point — the counter runs to 180 days
    const u = eio(seg(t, a, b - .1)); bg(t, .2 + .4 * u); cam(540, 1100, 1.0);
    for (let i = 0; i < 9; i++) { const r = (1 - u) * (120 + i * 70) + 12; neon(c => { c.arc(540, 1100, r, 0, 7); }, i % 2 ? '#8a8a96' : RED, 3, 14, null, .25 + .75 * u); }
    neon(c => { c.arc(540, 1100, 14 + 26 * u, 0, 7); }, RED, 4, 60, RED); label(Math.round(180 * u) + ' DAYS', 540, 1460, 110, WHITE);
  },
  ahead(t, a, b) {         // five years ahead: along a timeline the grey dots stay huddled at 2026 — he sprints out to 2031
    const p = eio(seg(t, a + .1, b - .3)), x = lerp(160, 2400, p); bg(t, .3); cam(lerp(540, 2160, p), 1250, .95); floor(1560, .3);
    line(0, 1640, 2800, 1640, 'rgba(255,255,255,.5)', 4); for (let y = 0; y <= 5; y++) { const tx = 160 + y * 448; line(tx, 1615, tx, 1665, 'rgba(255,255,255,.6)', 4); label('' + (2026 + y), tx, 1720, 54, y === 5 ? RED : GREY); }
    for (let i = 0; i < 6; i++) grey(70 + i * 55, 1560, .4, { ...POSE.stand, head: .3 }, .8);
    A(x, 1560, .9, run(t, 17), { wind: 1, glow: 1.4 }); label('+5 YEARS', lerp(540, 2160, p), 900, 120, RED, back(seg(t, w('five') - .05, w('five') + .25)));
  },
  wake(t, a, b) {          // wake up early: a window goes from night to a red dawn — he springs up off the floor
    const up = a + .35, u = eo(seg(t, up, up + .35)); bg(t, .2 + .3 * u); cam(540, 1250, 1.05, 0, ...shake(t, up + .3, 14)); floor();
    g.save(); g.beginPath(); g.rect(600, 760, 360, 460); g.clip(); const sk = g.createLinearGradient(0, 760, 0, 1220); sk.addColorStop(0, '#05050a'); sk.addColorStop(1, `rgba(255,60,80,${.2 + .6 * seg(t, a, b)})`); g.fillStyle = sk; g.fillRect(600, 760, 360, 460); sun(780, 1220, 90, seg(t, a, b)); g.restore();
    neon(c => { c.rect(600, 760, 360, 460); c.moveTo(780, 760); c.lineTo(780, 1220); c.moveTo(600, 990); c.lineTo(960, 990); }, '#9a9aa6', 6, 6);
    if (t < up + .15) { g.save(); g.translate(400, 1530); g.rotate(-Math.PI / 2); A(0, 0, .8, P.lie); g.restore(); } else A(330, 1560, .9, mixPose(POSE.kneel, POSE.hero, u), { glow: 1.2 + u });
  },
  train(t, a, b) {         // train your body: kettlebell swings — the bell arcs up to chest height and back between his knees
    bg(t, .3); cam(540, 1250, 1.1); floor(); const ph = .5 - .5 * Math.cos((t - a) * 6.5), pz = mixPose(V.bell, V.swing, ph);
    const k = A(480, 1560, .95, pz, { glow: 1.3 }), [hx, hy] = hand(k, 480, 1560, .95); neon(c => { c.moveTo(hx - 16, hy); c.quadraticCurveTo(hx, hy - 20, hx + 16, hy); }, '#c8c8d2', 5, 0); neon(c => { c.arc(hx, hy + 50, 46, 0, 7); }, '#9a9aa6', 5, 8, '#22222a');
  },
  sharpen(t, a, b) {       // sharpen your mind: a book open in his hands, pages riffling — light streams from the page into his head
    bg(t, .3); cam(560, 1150, 1.25); floor(); const k = A(480, 1560, .95, V.book, { glow: 1.3 }), [hx, hy] = hand(k, 480, 1560, .95), bx = hx + 30, by = hy - 20;
    neon(c => { c.moveTo(bx - 110, by); c.lineTo(bx, by + 18); c.lineTo(bx + 110, by); c.lineTo(bx + 110, by - 120); c.lineTo(bx, by - 100); c.lineTo(bx - 110, by - 120); c.closePath(); c.moveTo(bx, by + 18); c.lineTo(bx, by - 100); }, '#d8d8e4', 4, 10, '#e8e8ee');
    for (let i = 0; i < 3; i++) { const q = ((t - a) * 3 + i / 3) % 1, an = -q * Math.PI; neon(c => { c.moveTo(bx, by - 100); c.lineTo(bx + Math.cos(an) * 110, by - 100 - Math.sin(an) * 30 - 20); }, '#b8b8c4', 3, 0); }
    const k2 = ayaz(g, -9e4, -9e4, .95, V.book, { t: T0 }), hdx = 480 + k2.shoulder[0] * .95 + 20, hdy = 1560 + k2.shoulder[1] * .95 - 100;
    for (let i = 0; i < 6; i++) { const q = ((t - a) * 1.5 + i / 6) % 1; neon(c => { c.arc(lerp(bx, hdx, q), lerp(by - 110, hdy, q) - Math.sin(q * Math.PI) * 60, 6, 0, 7); }, RED, 2, 16, RED, 1 - q * .3); }
  },
  build(t, a, b) {         // build your skills in silence: puzzle pieces fly in and lock into one block — SKILLS — not a sound
    bg(t, .3); cam(560, 1100, 1.0); floor(); A(220, 1560, .85, P.reach, { glow: 1.2 });
    for (let i = 0; i < 6; i++) { const tx = 470 + (i % 3) * 150, ty = 820 + Math.floor(i / 3) * 150, t0 = a + .1 + i * .25, q = eo(seg(t, t0, t0 + .35)), fx = tx + (hash(i) - .5) * 900, fy = ty - 600 - hash(i + 3) * 300;
      neon(c => { c.rect(lerp(fx, tx, q) - 70, lerp(fy, ty, q) - 70, 140, 140); }, RED, 4, 20 * q, `rgba(255,42,60,${.15 + .25 * q})`, .3 + .7 * q); }
    const dn = seg(t, a + 1.6, a + 1.9); if (dn > 0) label('SKILLS', 620, 900, 110, WHITE, back(dn));
    neon(c => { c.moveTo(880, 560); c.lineTo(910, 560); c.lineTo(950, 520); c.lineTo(950, 640); c.lineTo(910, 600); c.lineTo(880, 600); c.closePath(); c.moveTo(975, 545); c.lineTo(1025, 615); c.moveTo(1025, 545); c.lineTo(975, 615); }, '#9a9aa6', 4, 0);
  },
  wonder(t, a, b) {        // let them wonder where you went: grey figures stare at the empty spot where he used to stand — "?"
    bg(t, .15); cam(540, 1300, lerp(1.2, 1.3, seg(t, a, b))); floor();
    g.save(); g.globalAlpha = .2 + .05 * Math.sin(t * 4); ayaz(g, 540, 1560, .9, POSE.hero, { col: { rim: '#ff2a3c', hot: '#ff9aa2', glow: 'rgba(255,42,60,' }, glow: .3 }); g.restore();
    [[220, false], [860, true], [380, false]].forEach(([x, fl], i) => { grey(x, 1560, i === 2 ? .6 : .75, { ...POSE.stand, head: .1 + .1 * Math.sin(t * 2 + i), a1: -.3 }, 1, fl); label('?', x + (fl ? -10 : 10), i === 2 ? 1080 : 990, 110, '#9a9aa6', .6 + .4 * Math.sin(t * 3 + i)); });
  },
  assume(t, a, b) {        // let them assume you fell off: a grey figure at a cliff edge points down, laughing — FELL OFF?
    bg(t, .12); cam(560, 1200, 1.0); neon(c => { c.moveTo(-200, 1300); c.lineTo(700, 1300); c.lineTo(660, 2100); }, '#8a8a96', 5, 4, '#0c0c10');
    const k = ayaz(g, 560, 1300, .75, V.laugh, { col: CROWD, glow: .5, flip: true }); label('HA', 470, 750 + Math.sin(t * 12) * 10, 60, '#9a9aa6'); label('HA', 400, 690 + Math.cos(t * 12) * 10, 44, '#9a9aa6');
    g.save(); g.globalAlpha = .25; g.translate(840, 1500 + (t - a) * 120); g.rotate(.8); ayaz(g, 0, 0, .5, POSE.jump, { col: { rim: '#8a8a96', hot: '#9a9aa6', glow: 'rgba(120,120,140,' }, glow: .3 }); g.restore();
    label('FELL OFF?', 820, 1160, 80, GREY, back(seg(t, w('fell') - .1, w('fell') + .2)));
  },
  light(t, a, b) {         // when you step back into the light: a dark wall splits, light floods out — he walks through toward us
    const op = eo(seg(t, a + .1, w('light'))); bg(t, .15 + .6 * op, 540, 1100); cam(540, 1200, 1.0); floor();
    neon(c => { c.rect(0, 500, 1080, 1062); }, '#3a3a46', 3, 0, '#0a0a0e'); g.save(); g.globalCompositeOperation = 'lighter'; const lg = g.createLinearGradient(0, 600, 0, 1560); lg.addColorStop(0, `rgba(255,80,90,${.5 * op})`); lg.addColorStop(1, `rgba(255,40,60,${.25 * op})`); g.fillStyle = lg; g.beginPath(); g.moveTo(540 - 160 * op, 700); g.lineTo(540 + 160 * op, 700); g.lineTo(540 + 520 * op, 1920); g.lineTo(540 - 520 * op, 1920); g.fill(); g.restore();
    neon(c => { c.rect(540 - 160 * op, 700, 320 * op, 862); }, '#ffd0d4', 4, 40, null, op);
    const p = seg(t, w('step') - .1, b); A(540, lerp(1500, 1620, p), lerp(.7, 1.05, p), walk(t), { glow: 1.6 });
  },
  noise(t, a, b) {         // your results will make all the noise: the crowd spins round, phones up, camera flashes popping — he stands silent, arms crossed
    bg(t, .5); cam(540, 1250, lerp(1.0, 1.06, seg(t, a, b))); floor(); A(540, 1560, 1.0, Q.cross, { glow: 1.7 }); ground(540, 1560, 1.0, 1);
    [[120, false], [300, false], [790, true], [960, true]].forEach(([x, fl], i) => { const k = ayaz(g, x, 1560, .6, { ...POSE.stand, head: -.25, a1: -1.4, a2: -.6 }, { col: CROWD, glow: .5, flip: fl }), hx = x + (fl ? -1 : 1) * k.A1.wr[0] * .6, hy = 1560 + k.A1.wr[1] * .6;
      neon(c => { c.roundRect(hx - 16, hy - 50, 32, 56, 6); }, '#9a9aa6', 3, 0, '#16161c'); const fq = (t * 3 + hash(i)) % 1; if (fq < .12) neon(c => { c.arc(hx, hy - 25, 40 + 200 * fq, 0, 7); }, WHITE, 3, 40, 'rgba(255,255,255,.5)', 1 - fq * 8); });
    label('RESULTS', 540, 860, 130, RED, back(seg(t, w('results') - .05, w('results') + .25)));
  },
  brave(t, a, b) {         // are you brave enough to vanish and rebuild: he scatters into embers — and reassembles bigger, the hourglass turning, sparks erupting
    const vz = w('vanish'), rb = w('rebuild'), u = eo(seg(t, vz - .1, vz + .25)), r = eo(seg(t, rb - .05, rb + .5)); bg(t, .4 + .7 * r, 540, 1100); cam(540, 1200, lerp(1.05, 1.12, seg(t, a, b)), 0, ...shake(t, rb, 26)); floor(); flash(t, rb, .12);
    if (t < vz - .1 || r > 0) A(540, 1560, lerp(.9, 1.05, r), r > 0 ? POSE.victory : POSE.hero, { glow: 1.3 + r }); if (u > 0 && r < 1) particles(540, 1500, r > 0 ? 1 - r : u, 120, 31);
    ground(540, 1560, 1.0, r); [[rb, 540, 800, 1, 1.4], [rb + .3, 230, 620, 2, 1.1], [rb + .5, 850, 580, 3, 1.1]].forEach(([t0, x, y, s2, sc]) => sparks(g, x, y, t - t0, { seed: s2, scale: sc, n: 140, life: 1.3 }));
  },
};
const SC = [];
function scenes() {
  const T = [0, w('you', 2), w('stop'), w('cut'), w('delete'), w('and', 12), w('six', 14), w('can'), w('wake'), w('train'), w('sharpen'), w('and', 22.5), w('let'), w('let', 27), w('because'), w('your', 31.5), w('are'), DUR];
  const N = ['hook', 'disappear', 'announce', 'cut', 'delete', 'lock', 'focus', 'ahead', 'wake', 'train', 'sharpen', 'build', 'wonder', 'assume', 'light', 'noise', 'brave'];
  N.forEach((n, i) => SC.push([n, T[i], T[i + 1]])); RIT = [w('rebuild') - .1, w('rebuild') + .5];
}
function render(t) {
  T0 = t; HG = eio(seg(t, RIT[0], RIT[1]));   // the peak ritual: the hourglass turns
  let i = 0; while (i < SC.length - 1 && t >= SC[i + 1][1]) i++;
  const [n, a, b] = SC[i]; F[n](t, a, b);
  captions(t, 220);
  let d = 9, tc = 0; for (const s of SC) if (s[1] > 0 && Math.abs(t - s[1]) < d) { d = Math.abs(t - s[1]); tc = s[1]; }
  if (d < .1) { const u = 1 - d / .1; g.setTransform(1, 0, 0, 1, 0, 0); tg.clearRect(0, 0, W, H); tg.drawImage(cv, 0, 0, W, H);
    for (let k = 1; k <= 5; k++) { g.globalAlpha = .2 * u; g.drawImage(tmp, (t < tc ? -1 : 1) * k * 40 * u, 0, W, H); }
    g.globalAlpha = .2 * u * u; g.fillStyle = RED; g.fillRect(0, 0, W, H); g.globalAlpha = 1; }
  g.setTransform(1, 0, 0, 1, 0, 0); const vg = g.createRadialGradient(W / 2, H / 2, H * .3, W / 2, H / 2, H * .72); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,.7)'); g.fillStyle = vg; g.fillRect(0, 0, W, H);
}
window.render = render; window.TEXTS = () => [];
(async () => {
  WD = await (await fetch('voice/words.json')).json(); scenes(); window.SC = SC;
  await Promise.all(['150px Anton', '900 96px Montserrat'].map(f => document.fonts.load(f)));
  window.READY = true;
})();
