// "3 Habits Destroying Your Potential" — every line its own literal image. AYAZ, red (kor) only. Voice by the creator, no music. 1080×1920, 30 fps.
import { drawNeon as ayaz, POSE, mixPose, sparks, emberGround } from './neon.js';
const W = 1080, H = 1920, DUR = 38.3; window.DUR = DUR;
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
const KEY = /talent|trapped|silent|habits|draining|potential|first|phone|world|dictate|mood|floor|second|consuming|endless|content|creating|action|tricking|brain|productive|third|breaking|promises|destroys|confidence|drop|three|today|control|mornings|consumption|execution|keep|promise/i;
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
const TH = {
  stuck: { ...POSE.walkA, lean: .4, head: .2, a1: .6, a2: -.4, f1: -1.2, f2: -.6 },
  sitBed: { ...POSE.sitTall, lean: .25, head: .55, a1: -.9, a2: -.9, f1: -.85, f2: -.95, y: 152 },
  sitStill: { ...POSE.sitTall, lean: .05, head: -.05, a1: -.3, a2: -.3, f1: -.2, f2: -.3, y: 152 },
  drop: { ...POSE.stand, lean: .1, head: .3, a1: -.6, a2: -.2, f1: -.5, f2: -.3 },
  palm: { ...POSE.hero, lean: .1, head: .1, a1: -1.5, a2: -.05, f1: -.2, f2: -.3 },
};
let RIT = [0, 0];
function numCard(t, t0, n) { const k = back(seg(t, t0 - .05, t0 + .2)), o = 1 - seg(t, t0 + .6, t0 + .9); if (k <= 0 || o <= 0) return; g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = o; g.translate(540, 960); g.scale(k, k); g.font = '700px Anton'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = RED; g.shadowColor = RED; g.shadowBlur = 60; g.fillText(n, 0, 0); g.restore(); }
const F = {
  hook(t, a, b) {          // HOOK: frame one — a red hit, his TALENT bar slams to 100%; the question isn't talent
    const u = eo(seg(t, 0, .6)); bg(t, .35); flash(t, 0, .12, '255,42,60', .55); cam(540, 1150, lerp(1.3, 1.05, eo(seg(t, 0, 1))), 0, ...shake(t, .55, 22)); floor();
    A(330, 1560, .95, POSE.hero, { glow: 1.6 }); neon(c => { c.roundRect(620, 700, 120, 760, 40); }, '#9a9aa6', 5, 0, '#0c0c10'); neon(c => { c.roundRect(632, 1448 - 736 * u, 96, 736 * u, 30); }, RED, 3, 40, 'rgba(255,42,60,.7)');
    label('TALENT', 680, 640, 60, WHITE); label(Math.round(100 * u) + '%', 680, 1530, 60, RED);
  },
  trapped(t, a, b) {       // trapped by silent habits: grey vines creep up from the ground, coiling round his legs as he strains forward
    const u = eo(seg(t, a, b)); bg(t, .2); cam(540, 1250, 1.1); floor(); A(520, 1560, .95, mixPose(TH.stuck, { ...TH.stuck, lean: .5 }, .5 + .5 * Math.sin(t * 9)), { glow: 1.1 });
    for (let i = 0; i < 6; i++) neon(c => { const x0 = 380 + i * 50; c.moveTo(x0, 1562); for (let k = 1; k <= 12; k++) { const q = k / 12; c.lineTo(x0 + Math.sin(q * 9 + i) * 60 * q + (520 - x0) * q * .6, 1562 - 420 * q * u); } }, '#6a6a76', 6, 0); label('HABITS', 520, 1660, 60, GREY);
  },
  drain(t, a, b) {         // draining your potential every single day: a tube runs from his chest into a grey jar — red energy pulses out of him, the jar fills
    const u = seg(t, a, b); bg(t, .25 - .1 * u); cam(540, 1250, 1.05); floor(); const k = A(360, 1560, .95, POSE.stand, { glow: 1.3 - .6 * u }), cx = 360 + (k.shoulder[0] + k.hip[0]) / 2 * .95 + 20, cy = 1560 + (k.shoulder[1] * .6 + k.hip[1] * .4) * .95;
    neon(c => { c.moveTo(cx, cy); c.quadraticCurveTo(620, cy - 150, 760, 1250); }, '#9a9aa6', 8, 0); for (let i = 0; i < 6; i++) { const q = ((t - a) * 1.3 + i / 6) % 1; const x = lerp(cx, 760, q), y = lerp(cy, 1250, q) - Math.sin(q * Math.PI) * 120; neon(c => { c.arc(x, y, 8, 0, 7); }, RED, 2, 14, RED); }
    neon(c => { c.rect(680, 1250, 160, 310); }, '#9a9aa6', 4, 0, '#16161c'); neon(c => { c.rect(686, 1554 - 300 * u, 148, 300 * u); }, RED, 2, 10, 'rgba(255,42,60,.5)'); label('POTENTIAL ' + Math.round(100 - 80 * u) + '%', 360, 880, 60, RED);
  },
  phone(t, a, b) {         // first: waking up and grabbing your phone — a big "1", then in the dark the phone lights up and a grey hand lunges for it
    bg(t, .08); cam(540, 1250, 1.1); floor(); const gr = w('grabbing') - .1, u = eo(seg(t, gr - .2, gr + .2)); neon(c => { c.rect(240, 1440, 280, 120); }, '#6a6a76', 3, 0, '#16161c'); grey(380, 1560, .8, TH.sitBed, 1);
    const px = lerp(800, 560, u), py = lerp(1380, 1250, u); neon(c => { c.roundRect(px - 40, py - 70, 80, 140, 12); }, '#c8c8d2', 4, 30, 'rgba(220,230,255,.6)'); neon(c => { c.rect(700, 1440, 220, 120); }, '#6a6a76', 3, 0, '#16161c');
    g.save(); g.globalCompositeOperation = 'lighter'; const pg = g.createRadialGradient(px, py, 0, px, py, 420); pg.addColorStop(0, 'rgba(180,200,255,.35)'); pg.addColorStop(1, 'rgba(180,200,255,0)'); g.fillStyle = pg; g.fillRect(px - 420, py - 420, 840, 840); g.restore(); numCard(t, w('first'), '1');
  },
  mood(t, a, b) {          // letting the world dictate your mood before your feet hit the floor: grey headlines pour off the screen — his feet hang just above the line marked FLOOR
    const u = seg(t, a, b); bg(t, .1); cam(560, 1250, 1.1); line(-100, 1600, 1200, 1600, 'rgba(255,255,255,.35)', 3); label('FLOOR', 900, 1650, 44, GREY);
    grey(380, 1560, .8, TH.sitBed, 1); neon(c => { c.rect(240, 1440, 280, 120); }, '#6a6a76', 3, 0, '#16161c');
    ['BAD NEWS', 'DRAMA', 'CRISIS', 'GOSSIP', 'NO WAY!'].forEach((s, i) => { const q = ((t - a) * .9 + i / 5) % 1; label(s, lerp(600, 300, q), lerp(1250, 900, q), 50 + 20 * q, '#9a9aa6', 1 - q); });
    neon(c => { c.arc(600, 800, 70, 0, 7); }, u < .5 ? '#ffd77a' : '#6a6a76', 4, u < .5 ? 30 : 0, u < .5 ? 'rgba(255,215,122,.3)' : '#22222a'); label('MOOD', 600, 680, 44, GREY);
  },
  scroll(t, a, b) {        // second: endless content — a "2", then a river of grey video tiles flows into his visor while he sits motionless; CREATED: 0
    bg(t, .15); cam(540, 1200, 1.05); floor(); neon(c => { c.rect(180, 1440, 260, 120); }, '#6a6a76', 3, 0, '#16161c'); A(300, 1560, .9, TH.sitStill, { glow: .9 });
    for (let i = 0; i < 10; i++) { const q = ((t - a) * .9 + i / 10) % 1, x = lerp(1150, 420, q), y = lerp(800 + (i % 3) * 120, 1080, q); neon(c => { c.roundRect(x - 60, y - 40, 120, 80, 10); c.moveTo(x - 12, y - 18); c.lineTo(x + 16, y); c.lineTo(x - 12, y + 18); c.closePath(); }, '#8a8a96', 3, 0, '#1c1c24', 1 - q * .5); }
    label('CREATED: 0', 640, 1660, 60, RED); numCard(t, w('second'), '2');
  },
  trick(t, a, b) {         // tricking your brain into feeling productive: checkmarks rain down inside his head — PRODUCTIVE ✓ — while nothing outside moves
    bg(t, .2); cam(540, 1050, 1.0); headOutline(480, 1100, 2.2, '#9a9aa6', 'rgba(20,20,28,.6)');
    g.save(); g.beginPath(); g.arc(500, 900, 330, 0, 7); g.clip(); for (let i = 0; i < 12; i++) { const q = ((t - a) * 1.1 + hash(i)) % 1, x = 260 + hash(i + 3) * 480, y = 600 + q * 600; neon(c => { c.moveTo(x - 20, y); c.lineTo(x, y + 20); c.lineTo(x + 36, y - 24); }, '#7ad07a', 6, 14, null, 1 - q * .5); } g.restore();
    label('PRODUCTIVE?', 500, 1500, 80, GREY);
  },
  promise(t, a, b) {       // third: breaking promises you make to yourself — a "3", then a glass pane reading I WILL cracks and falls apart
    const br = w('promises') - .05, u = seg(t, br, br + .7); bg(t, .2); cam(540, 1100, 1.0, 0, ...shake(t, br, 18));
    shatter(c => { c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = 'rgba(160,180,220,.15)'; c.fillRect(240, 800, 600, 420); c.strokeStyle = '#c8d4e8'; c.lineWidth = 6; c.strokeRect(240, 800, 600, 420); c.font = '150px Anton'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#f6f7fb'; c.fillText('I WILL', 540, 1010); c.restore(); }, u, 540, 1010, 8);
    numCard(t, w('third'), '3');
  },
  confidence(t, a, b) {    // which slowly destroys your self-confidence: a tall red pillar marked CONFIDENCE crumbles block by block
    const u = seg(t, a + .2, b); bg(t, .25); cam(540, 1150, 1.0); floor();
    for (let i = 0; i < 8; i++) { const f = seg(u, (7 - i) / 8, (7 - i) / 8 + .3), y = 1500 - i * 100 + 500 * f * f, x = 540 + (hash(i) - .5) * 300 * f; g.save(); g.translate(x, y); g.rotate(f * (hash(i + 2) - .5) * 4); neon(c => { c.rect(-110, -48, 220, 96); }, RED, 4, 20 * (1 - f), f > 0 ? '#2a0a10' : 'rgba(255,42,60,.3)', 1 - f * .6); g.restore(); }
    label('CONFIDENCE', 540, 600, 90, RED, 1 - u * .7);
  },
  dropit(t, a, b) {        // drop these three habits starting today: three grey weights marked 1, 2, 3 fall from his hands and slam the floor — he straightens, lighter
    const dp = w('drop') + .1, u = ei(seg(t, dp, dp + .3)); bg(t, .25 + .3 * u); cam(540, 1250, 1.05, 0, ...shake(t, dp + .3, 22)); floor();
    const k = A(540, 1560, .95, u < 1 ? TH.drop : POSE.hero, { glow: 1.2 + u }), [hx, hy] = hand(k, 540, 1560, .95);
    ['1', '2', '3'].forEach((n, i) => { const x = hx - 120 + i * 120, y = lerp(hy + 40, 1500, u); neon(c => { c.rect(x - 50, y - 50, 100, 100); }, '#9a9aa6', 4, 0, '#22222a'); label(n, x, y, 60, '#c8c8d2'); });
  },
  mornings(t, a, b) {      // take back control of your mornings: the phone goes face-down on the table, the sun climbs behind him, he stands
    const u = eo(seg(t, a, b)); bg(t, .25 + .4 * u, 540, 1300); cam(540, 1250, 1.05); sun(540, 1400 - 200 * u, 200, u); floor();
    neon(c => { c.rect(700, 1440, 240, 20); c.moveTo(720, 1460); c.lineTo(720, 1560); c.moveTo(920, 1460); c.lineTo(920, 1560); }, '#8a8a96', 4, 0); neon(c => { c.roundRect(760, 1420, 140, 20, 6); }, '#6a6a76', 3, 0, '#16161c');
    const su = eo(seg(t, a + .2, a + .8)); if (su < .5) neon(c => { c.rect(260, 1440, 260, 120); }, '#6a6a76', 3, 0, '#16161c'); A(380, 1560, .95, mixPose(TH.sitStill, POSE.hero, su), { glow: 1.3 + u });
  },
  execute(t, a, b) {       // turn consumption into execution: grey video tiles flow into his hands — and shoot out the other side as red arrows
    bg(t, .3); cam(540, 1200, 1.0); floor(); A(540, 1560, .95, TH.palm, { glow: 1.4 });
    for (let i = 0; i < 6; i++) { const q = ((t - a) * 1.2 + i / 6) % 1; if (q < .5) { const x = lerp(-100, 520, q * 2), y = 1100 + (i % 3) * 50; neon(c => { c.roundRect(x - 50, y - 34, 100, 68, 10); }, '#8a8a96', 3, 0, '#1c1c24'); } else { const x = lerp(620, 1200, (q - .5) * 2), y = 1100 + (i % 3) * 50; neon(c => { c.moveTo(x - 60, y); c.lineTo(x + 40, y); c.moveTo(x + 10, y - 26); c.lineTo(x + 40, y); c.lineTo(x + 10, y + 26); }, RED, 6, 24); } }
    label('CONSUME', 200, 900, 54, GREY); label('EXECUTE', 860, 900, 54, RED);
  },
  keep(t, a, b) {          // keep every promise: the glass pane rebuilds itself, I WILL glowing red — he lays his palm on it; the hourglass turns, sparks burst
    const u = eo(seg(t, a, a + .8)), kp = w('promise', 35); bg(t, .5 + .5 * seg(t, kp, b), 540, 1000); cam(540, 1150, 1.0, 0, ...shake(t, kp, 16)); floor();
    g.save(); g.globalAlpha = u; neon(c => { c.rect(500, 820, 500, 380); }, RED, 6, 40, 'rgba(255,42,60,.15)'); label('I WILL', 750, 1010, 130, RED); g.restore();
    A(330, 1560, .95, TH.palm, { glow: 1.4 + seg(t, kp, b) }); [[kp, 750, 760, 1, 1.2], [kp + .3, 400, 620, 2, 1.0], [kp + .5, 920, 580, 3, 1.0]].forEach(([t0, x, y, s2, sc]) => sparks(g, x, y, t - t0, { seed: s2, scale: sc, n: 90, life: 1.2 }));
  },
};
const SC = [];
function scenes() {
  const T = [0, w('you', 1.5), w('that'), w('first'), w('letting'), w('second'), w('tricking'), w('third'), w('which'), w('drop'), w('take'), w('turn'), w('and', 34.5), DUR];
  const N = ['hook', 'trapped', 'drain', 'phone', 'mood', 'scroll', 'trick', 'promise', 'confidence', 'dropit', 'mornings', 'execute', 'keep'];
  N.forEach((n, i) => SC.push([n, T[i], T[i + 1]])); RIT = [w('promise', 35) - .1, w('promise', 35) + .5];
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
