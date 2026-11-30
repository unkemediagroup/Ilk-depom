// "Master Your Emotions or They Will Master You" — every line its own literal image. AYAZ, red (kor) only. Voice by the creator, no music. 1080×1920, 30 fps.
import { drawNeon as ayaz, POSE, mixPose, sparks, emberGround } from './neon.js';
const W = 1080, H = 1920, DUR = 36.6; window.DUR = DUR;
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
const KEY = /control|emotions|life|single|insult|ruins|day|laziness|destroys|week|slave|feelings|temporary|waves|permanent|commands|act|burst|anger|sadness|fear|mind|pause|respond|tiny|gap|strength|train|calm|pressure|master|internal|world|nothing|external|break/i;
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
const EM = {
  drag: { lean: -.5, head: -.2, a1: -1.4, a2: -.2, f1: -1.3, f2: -.3, q1: -.9, k1: .3, q2: -.3, k2: .2, y: 40 },
  compass: { ...POSE.stand, head: .45, a1: -.9, a2: -.9, f1: -.85, f2: -.95 },
  crawl: { lean: 1.35, head: -.6, a1: -1.6, a2: -.1, f1: -1.5, f2: -.1, q1: -.9, k1: 2.0, q2: -.6, k2: 2.1, y: 170 },
  catch: { ...POSE.hero, lean: .2, head: .4, a1: -1.0, a2: -.6, f1: -.3, f2: -.3 },
  sit: { lean: 0, head: .05, a1: .35, a2: -.35, f1: -1.0, f2: -1.6, q1: -1.45, k1: 2.6, q2: -1.6, k2: 2.7, y: 270 },
  swim: { lean: 1.4, head: -.8, a1: -2.6, a2: -.1, f1: -2.4, f2: -.1, q1: .2, k1: .2, q2: .35, k2: .3 },
};
let RIT = [0, 0];
function beast(x, y, s, t, a = 1) { neon(c => { for (let i = 0; i <= 14; i++) { const an = i / 14 * Math.PI * 2, r = (120 + (i % 2 ? 40 : 0) + 15 * Math.sin(t * 9 + i)) * s; c[i ? 'lineTo' : 'moveTo'](x + Math.cos(an) * r, y + Math.sin(an) * r * .8); } c.closePath(); }, RED, 5, 40, 'rgba(120,10,20,.85)', a); neon(c => { c.moveTo(x - 50 * s, y - 20 * s); c.lineTo(x - 20 * s, y - 5 * s); c.moveTo(x + 50 * s, y - 20 * s); c.lineTo(x + 20 * s, y - 5 * s); }, '#ffd77a', 6, 20, null, a); }
const F = {
  hook(t, a, b) {          // HOOK: frame one — a raging red beast of emotion bolts across the ground, dragging him behind it on a rope
    bg(t, .3); flash(t, 0, .12, '255,42,60', .55); cam(560, 1250, lerp(1.3, 1.0, eo(seg(t, 0, 1))), 0, Math.sin(t * 50) * 8, 0); floor();
    const off = (t * 1100) % 160; for (let i = -1; i < 9; i++) line(i * 160 - off, 1562, i * 160 - off + 70, 1562, 'rgba(255,255,255,.35)', 4);
    const bx = 820 + Math.sin(t * 6) * 30, by = 1350 + Math.abs(Math.sin(t * 9)) * -60; beast(bx, by, 1.1, t); const k = A(300, 1560, .9, EM.drag, { wind: 1, glow: 1.2 }), [hx, hy] = hand(k, 300, 1560, .9);
    neon(c => { c.moveTo(hx, hy); c.quadraticCurveTo((hx + bx) / 2, Math.max(hy, by) + 40, bx - 110, by); }, '#c8b8a0', 6, 0); for (let i = 0; i < 6; i++) { const q = ((t * 3 + i / 6) % 1); g.fillStyle = `rgba(200,180,160,${.5 * (1 - q)})`; g.beginPath(); g.arc(300 - q * 200, 1550 - q * 60, 14 + q * 20, 0, 7); g.fill(); }
  },
  compass(t, a, b) {       // can't control their life: the compass in his hands spins wildly, never settling
    bg(t, .25); cam(560, 1250, 1.35); floor(); const k = A(540, 1560, .95, EM.compass, { glow: 1.1 }), [hx, hy] = hand(k, 540, 1560, .95), [h2x, h2y] = hand(k, 540, 1560, .95, false), cx = (hx + h2x) / 2 + 30, cy = (hy + h2y) / 2 - 40;
    neon(c => { c.arc(cx, cy, 90, 0, 7); }, '#c8c8d2', 5, 10, '#16161c'); const an = t * 14 + Math.sin(t * 5) * 3; neon(c => { c.moveTo(cx + Math.cos(an) * 70, cy + Math.sin(an) * 70); c.lineTo(cx - Math.cos(an) * 70, cy - Math.sin(an) * 70); }, RED, 6, 20); label('LIFE', cx, cy - 140, 50, GREY);
  },
  insult(t, a, b) {        // a single insult ruins your whole day: a grey dart labelled LOSER hits a bright sun — it turns into a grey storm cloud
    const ht = w('ruins') - .1, u = eo(seg(t, ht, ht + .6)); bg(t, .25 * (1 - u) + .08); cam(540, 1050, 1.0, 0, ...shake(t, ht, 18));
    const q = seg(t, a + .3, ht), dx = lerp(-100, 470, q), dy = lerp(1500, 1080, q); if (q < 1) { g.save(); g.translate(dx, dy); g.rotate(-.65); neon(c => { c.moveTo(-120, 0); c.lineTo(40, 0); c.lineTo(20, -14); c.moveTo(40, 0); c.lineTo(20, 14); }, '#9a9aa6', 5, 0); g.restore(); label('LOSER', dx - 60, dy + 50, 40, GREY); }
    g.save(); g.globalAlpha = 1 - u; sun(540, 1050, 160, 1); neon(c => { c.arc(540, 1050, 160, 0, 7); }, '#ffd77a', 5, 40, 'rgba(255,215,122,.3)'); g.restore(); if (u > 0) { g.save(); g.globalAlpha = u; cloud(540, 1050, 1.0); for (let i = 0; i < 20; i++) { const yy = 1120 + ((t * 600 + hash(i) * 400) % 400); line(400 + hash(i + 2) * 280, yy, 390 + hash(i + 2) * 280, yy + 30, 'rgba(180,185,205,.5)', 3); } g.restore(); }
    label('YOUR DAY', 540, 1400, 80, u > .5 ? GREY : '#ffd77a');
  },
  week(t, a, b) {          // a moment of laziness destroys your entire week: seven little flames in a row — a grey yawning blob drifts along snuffing them out
    bg(t, .2); cam(540, 1250, 1.0); floor(); const p = seg(t, a + .2, b - .2), bx = lerp(-50, 1150, p);
    for (let i = 0; i < 7; i++) { const x = 120 + i * 140; neon(c => { c.rect(x - 22, 1400, 44, 160); }, '#c8c8d2', 3, 0, '#1a1a20'); if (bx < x - 40) neon(c => { c.moveTo(x - 14, 1395); c.quadraticCurveTo(x + Math.sin(t * 9 + i) * 10, 1330, x, 1300 - Math.abs(Math.sin(t * 7 + i)) * 20); c.quadraticCurveTo(x + 16, 1340, x + 14, 1395); }, RED, 3, 24, 'rgba(255,90,60,.5)'); else { const q = seg(bx, x - 40, x + 200); neon(c => { c.moveTo(x, 1390); c.quadraticCurveTo(x + 20, 1300 - q * 200, x - 10, 1250 - q * 300); }, '#9a9aa6', 3, 0, null, 1 - q); } }
    neon(c => { c.ellipse(bx, 1250, 110, 80, 0, 0, 7); }, '#8a8a96', 4, 0, '#22222a'); neon(c => { c.ellipse(bx + 30, 1260, 30, 20 + 10 * Math.sin(t * 4), 0, 0, 7); }, '#000', 1, 0, '#000'); label('LAZY', bx, 1140, 40, GREY); label('WEEK', 540, 1700, 70, GREY);
  },
  slave(t, a, b) {         // a slave to your feelings: he's down on all fours, a grey crowned blob named FEELINGS riding his back
    bg(t, .2); cam(540, 1300, 1.1); floor(); const bob = Math.sin(t * 8) * 10; A(540, 1560, .95, mixPose(EM.crawl, { ...EM.crawl, q1: -.6, q2: -.9 }, .5 + .5 * Math.sin(t * 8)), { glow: .9 });
    neon(c => { c.ellipse(560, 1240 + bob, 120, 100, 0, 0, 7); }, '#9a9aa6', 4, 0, '#22222a'); neon(c => { c.moveTo(500, 1150 + bob); c.lineTo(520, 1100 + bob); c.lineTo(545, 1140 + bob); c.lineTo(570, 1095 + bob); c.lineTo(595, 1140 + bob); c.lineTo(620, 1100 + bob); c.lineTo(630, 1150 + bob); }, '#ffd77a', 4, 14); label('FEELINGS', 560, 1250 + bob, 36, '#d8d8e4');
  },
  waves(t, a, b) {         // emotions are temporary waves: he stands on a rock as waves roll in, rise, and pass on by
    bg(t, .25); cam(540, 1250, 1.0); neon(c => { c.moveTo(380, 1560); c.lineTo(440, 1440); c.lineTo(640, 1430); c.lineTo(700, 1560); }, '#8a8a96', 4, 0, '#121218');
    for (let k = 0; k < 3; k++) neon(c => { c.moveTo(-100, 1560 - k * 30); for (let x = -100; x < 1200; x += 20) c.lineTo(x, 1560 - k * 30 - Math.max(0, Math.sin((x - (t - a) * 500 + k * 200) / 180)) * 260 * (1 - k * .25)); }, k ? '#6a6a76' : RED, 5, k ? 0 : 24); A(540, 1430, .8, Q.cross, { glow: 1.3 });
  },
  commands(t, a, b) {      // not permanent commands: a grey drill-sergeant blob barks ATTACK! — he just folds his arms
    bg(t, .2); cam(540, 1200, 1.05); floor(); grey(830, 1560, .9, { ...POSE.hero, lean: -.2, head: -.4, a1: -1.6, a2: -.3 }, 1, true); bubble(780, 900, 320, 120, 'ATTACK!', '#c8c8d2', 1, 64);
    A(330, 1560, .95, Q.cross, { glow: 1.3 }); label('NO.', 330, 980, 70, RED, back(seg(t, w('commands') - .1, w('commands') + .2)));
  },
  bursts(t, a, b) {        // every burst of anger, sadness or fear: a red blast, a grey rain cloud, a trembling shadow — they flare round him; he doesn't move
    bg(t, .25); cam(540, 1200, 1.0); floor(); A(540, 1560, .95, POSE.stand, { glow: 1.3 }); const an = w('anger'), sd = w('sadness'), fr = w('fear');
    const e1 = seg(t, an - .1, an + .7); if (e1 > 0 && e1 < 1) { for (let i = 0; i < 10; i++) { const q = i / 10 * 7; neon(c => { c.moveTo(250 + Math.cos(q) * 60 * e1, 900 + Math.sin(q) * 60 * e1); c.lineTo(250 + Math.cos(q) * 200 * e1, 900 + Math.sin(q) * 200 * e1); }, RED, 6, 30, null, 1 - e1); } label('ANGER', 250, 900, 50, RED, 1 - e1); }
    const e2 = seg(t, sd - .1, b); if (e2 > 0) { g.save(); g.globalAlpha = Math.min(1, e2 * 3) * (1 - seg(t, fr + .5, b)); cloud(820, 900, .6); for (let i = 0; i < 8; i++) { const yy = 960 + ((t * 500 + hash(i) * 300) % 300); line(720 + hash(i + 2) * 200, yy, 715 + hash(i + 2) * 200, yy + 30, 'rgba(180,185,205,.5)', 3); } g.restore(); }
    if (t > fr - .1) { g.save(); g.globalAlpha = .35; g.translate(Math.sin(t * 60) * 8, 0); grey(260, 1560, 1.1, { ...POSE.stand, lean: .3, head: .5 }, 1); g.restore(); label('FEAR', 260, 860, 50, GREY); }
  },
  mind(t, a, b) {          // that crosses your mind: inside the outline of his head, small clouds drift across like weather — in one side, out the other
    bg(t, .2); cam(540, 1050, 1.0); headOutline(480, 1100, 2.2, '#ff2a3c', 'rgba(20,4,8,.6)');
    g.save(); g.beginPath(); g.arc(500, 900, 330, 0, 7); g.clip(); for (let i = 0; i < 4; i++) { const x = ((t - a) * 260 + i * 260) % 1000 - 100; cloud(x, 800 + i * 70, .35 + .1 * (i % 2), i % 2 ? '#9a9aa6' : '#ff6070', 'rgba(20,20,28,.6)'); } g.restore();
  },
  pause(t, a, b) {         // learn to pause between what happens to you…: a glass falls — a big ⏸ — it freezes in mid-air
    const fz = w('pause') + .05, q = Math.min(seg(t, a, a + .6), seg(fz, a, a + .6)); bg(t, .25); cam(540, 1150, 1.0); floor(); A(320, 1560, .95, POSE.stand, { glow: 1.1 });
    const gx = 620, gy = lerp(1000, 1500, q * q); neon(c => { c.moveTo(gx - 40, gy - 70); c.lineTo(gx + 40, gy - 70); c.lineTo(gx + 30, gy + 60); c.lineTo(gx - 30, gy + 60); c.closePath(); }, '#c8d4e8', 4, 14, 'rgba(160,180,220,.15)');
    if (t > fz) { neon(c => { c.rect(700, 800, 50, 180); c.rect(800, 800, 50, 180); }, WHITE, 4, 20, 'rgba(246,247,251,.9)', back(seg(t, fz, fz + .2))); g.save(); g.globalAlpha = .15; g.fillStyle = '#9ab0ff'; g.fillRect(0, 0, W, H); g.restore(); }
  },
  respond(t, a, b) {       // …and how you respond: time flows again — he calmly steps in and catches the glass
    const ct = w('respond'), u = eo(seg(t, a, ct)); bg(t, .25); cam(540, 1150, 1.0); floor(); const k = A(lerp(320, 480, u), 1560, .95, mixPose(POSE.stand, EM.catch, u), { glow: 1.3 }), [hx, hy] = hand(k, lerp(320, 480, u), 1560, .95);
    const gx = lerp(620, hx + 20, u), gy = lerp(1000 + 500 * Math.pow(seg(w('pause') + .05, w('learn'), w('learn') + .6), 2), hy - 60, u); neon(c => { c.moveTo(gx - 40, gy - 70); c.lineTo(gx + 40, gy - 70); c.lineTo(gx + 30, gy + 60); c.lineTo(gx - 30, gy + 60); c.closePath(); }, '#c8d4e8', 4, 14, 'rgba(160,180,220,.15)');
  },
  gap(t, a, b) {           // that tiny gap is where your strength lives: EVENT and RESPONSE blocks slide apart — he stands in the glowing space between
    const u = eo(seg(t, a, a + .6)); bg(t, .3); cam(540, 1150, 1.0); floor();
    neon(c => { c.rect(40, 1100, 380 - 120 * u, 460); }, '#8a8a96', 5, 0, '#16161c'); neon(c => { c.rect(660 + 120 * u, 1100, 380, 460); }, '#8a8a96', 5, 0, '#16161c'); label('EVENT', 220 - 60 * u, 1330, 60, GREY); label('RESPONSE', 850 + 60 * u, 1330, 56, GREY);
    g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = `rgba(255,42,60,${.3 * u})`; g.fillRect(420 - 120 * u, 1100, 240 + 240 * u, 460); g.restore(); A(540, 1560, .8, POSE.hero, { glow: 1.6 }); label('STRENGTH', 540, 1000, 80, RED, back(seg(t, w('strength') - .05, w('strength') + .2)));
  },
  deep(t, a, b) {          // stay calm under pressure: he dives deeper and deeper into dark water — the depth counter climbs, bubbles rise, he stays steady
    const u = seg(t, a, b); bg(t, .1); cam(540, 1100, 1.0); const dk = g.createLinearGradient(0, 0, 0, 1920); dk.addColorStop(0, `rgba(20,30,60,${.5 - .4 * u})`); dk.addColorStop(1, 'rgba(0,0,0,.6)'); g.fillStyle = dk; g.fillRect(-200, -200, 1500, 2400);
    for (let i = 0; i < 20; i++) { const y = ((hash(i) * 1900 - (t - a) * 300) % 1900 + 1900) % 1900; neon(c => { c.arc(200 + hash(i + 3) * 700, y, 6 + 8 * hash(i + 5), 0, 7); }, '#9ab0d0', 2, 4, null, .6); }
    g.save(); g.translate(540, 1100); g.rotate(Math.PI / 2 - .3); A(0, 300, .8, { ...POSE.stand, a1: -2.8, f1: -2.8 }, { glow: 1.2, wind: .3 }); g.restore();
    label(Math.round(10 + 290 * u) + ' M', 540, 1650, 90, WHITE); label('PRESSURE', 540, 1760, 50, GREY);
  },
  inner(t, a, b) {         // master your internal world: push into his chest — inside, a small calm glowing world turns slowly
    const u = eo(seg(t, a, a + .7)); bg(t, .3); const k0 = ayaz(g, -9e4, -9e4, .95, POSE.hero, { t: T0 }), cx = 540 + (k0.shoulder[0] + k0.hip[0]) / 2 * .95, cy = 1560 + (k0.shoulder[1] * .6 + k0.hip[1] * .4) * .95;
    cam(lerp(540, cx, u), lerp(1200, cy, u), lerp(1.0, 3.0, u)); floor(); A(540, 1560, .95, POSE.hero, { glow: 1.2 });
    if (u > .3) { const r = 100 * seg(u, .3, 1); neon(c => { c.arc(cx, cy, r, 0, 7); }, RED, 3, 40, 'rgba(10,2,4,.95)'); g.save(); g.beginPath(); g.arc(cx, cy, r, 0, 7); g.clip(); neon(c => { c.arc(cx, cy, r * .6, 0, 7); c.ellipse(cx, cy, r * .6 * Math.abs(Math.cos(t * 1.5)), r * .6, 0, 0, 7); c.moveTo(cx - r * .6, cy); c.lineTo(cx + r * .6, cy); }, '#ffd77a', 3, 20); g.restore(); }
  },
  unbreak(t, a, b) {       // nothing in the external world can break you: lightning and hurled rocks hit his red aura and shatter; the hourglass turns, sparks burst
    const br = w('break') - .05; bg(t, .4 + .5 * seg(t, br, b), 540, 1100); cam(540, 1200, 1.0, 0, ...shake(t, br, 22)); floor(); flash(t, br, .1);
    neon(c => { c.ellipse(540, 1250, 300, 400, 0, 0, 7); }, RED, 5, 50, 'rgba(255,42,60,.08)'); A(540, 1560, .95, t < br ? POSE.hero : POSE.victory, { glow: 1.5 + seg(t, br, b) });
    for (let i = 0; i < 4; i++) { const t0 = a + i * .35, q = seg(t, t0, t0 + .35), sd = i % 2 ? 1 : -1, x = lerp(540 + sd * 700, 540 + sd * 300, q), y = lerp(600 + i * 150, 1000 + i * 100, q); if (q < 1) { g.save(); g.translate(x, y); g.rotate(t * 6); neon(c => { c.moveTo(-40, -30); c.lineTo(30, -40); c.lineTo(45, 20); c.lineTo(-20, 40); c.closePath(); }, '#9a9aa6', 4, 0, '#22222a'); g.restore(); } else { const s = seg(t, t0 + .35, t0 + .8); if (s < 1) for (let k = 0; k < 6; k++) neon(c => { c.arc(540 + sd * 300 + (hash(k + i) - .5) * 200 * s, 1000 + i * 100 + (hash(k + i + 3) - .5) * 200 * s, 8, 0, 7); }, '#9a9aa6', 2, 0, '#22222a', 1 - s); } }
    if ((t * 2) % 1 < .12) bolt(300, 300, 700, Math.floor(t * 2)); [[br, 540, 760, 1, 1.3], [br + .3, 260, 620, 2, 1.0], [br + .5, 840, 580, 3, 1.0]].forEach(([t0, x, y, s2, sc]) => sparks(g, x, y, t - t0, { seed: s2, scale: sc, n: 90, life: 1.2 }));
  },
};
const SC = [];
function scenes() {
  const T = [0, w('cannot', 2), w('if'), w('or', 7), w('you', 10), w('emotions', 12), w('not', 14.4), w('you', 16.3), w('that', 20), w('learn'), w('and', 23.6), w('that', 25.6), w('train'), w('when'), w('nothing'), DUR];
  const N = ['hook', 'compass', 'insult', 'week', 'slave', 'waves', 'commands', 'bursts', 'mind', 'pause', 'respond', 'gap', 'deep', 'inner', 'unbreak'];
  N.forEach((n, i) => SC.push([n, T[i], T[i + 1]])); RIT = [w('break') - .2, w('break') + .4];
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
