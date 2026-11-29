// "Why Silence Makes You Dangerous" — every line its own literal image. AYAZ, red (kor) only. Voice by the creator, no music. 1080×1920, 30 fps.
import { drawNeon as ayaz, POSE, mixPose, sparks, emberGround } from './neon.js';
const W = 1080, H = 1920, DUR = 38.7; window.DUR = DUR;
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
const KEY = /loudest|weakest|power|prove|words|master|silence|mind|predict|moves|manipulate|emotions|talking|flexing|validation|quietly|observing|learning|executing|listen|speak|quiet|opportunities|miss|plans|private|reactions|controlled|focus|locked|explaining|world|unstoppable/i;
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
const Z = {
  shout: { ...POSE.hero, lean: -.2, head: -.45, a1: -1.2, a2: -.9, f1: .6, f2: -.4 },
  flex: { ...POSE.hero, lean: -.05, head: -.2, a1: -1.6, a2: -1.9, f1: -1.5, f2: -1.9 },
  beg: { ...POSE.stand, lean: .2, head: -.2, a1: -1.2, a2: -.2, f1: -1.1, f2: -.3, q1: -.3, k1: .4, q2: .2, k2: .5 },
  lens: { ...POSE.stand, lean: .25, head: .3, a1: -1.3, a2: -.4, f1: .2, f2: -.3 },
  chop: { ...POSE.hero, lean: .3, head: .3, a1: -.9, a2: -.1, f1: .3, f2: -.6, q1: -.6, k1: .4, q2: .45, k2: .2 },
  chopUp: { ...POSE.hero, lean: -.05, head: -.1, a1: -2.8, a2: -.3, f1: .3, f2: -.6, q1: -.5, k1: .3, q2: .4, k2: .2 },
};
let RIT = [0, 0];
const scale = (x, y, tilt) => { g.save(); g.translate(x, y); neon(c => { c.moveTo(0, 0); c.lineTo(0, -520); c.moveTo(-60, 0); c.lineTo(60, 0); }, '#9a9aa6', 6, 4); g.rotate(tilt); neon(c => { c.moveTo(-330, -500); c.lineTo(330, -500); }, '#c8c8d2', 6, 6); g.restore(); };
const F = {
  hook(t, a, b) {          // HOOK: a grey man bellows, a jagged shout-wave slamming the frame — on "weakest" his shout pops and he shrinks; AYAZ walks past, silent
    const wk = w('weakest') - .05, s2 = 1 - .45 * eo(seg(t, wk, wk + .5)); bg(t, .3); flash(t, 0, .12, '255,42,60', .55); cam(540, 1200, lerp(1.3, 1.0, eo(seg(t, 0, 1))), 0, ...shake(t, 0, 30, .6)); floor();
    for (let i = 0; i < 4; i++) { const q = ((t - a) * 1.8 + i / 4) % 1; if (t < wk) neon(c => { const r = 80 + q * 700; for (let k = 0; k <= 16; k++) { const an = -.7 + k / 16 * 1.4, rr = r + (k % 2 ? 18 : -18); c[k ? 'lineTo' : 'moveTo'](330 + Math.cos(an) * rr, 1000 + Math.sin(an) * rr); } }, '#c8c8d2', 4, 10, null, 1 - q); }
    if (t > wk && t < wk + .5) neon(c => { c.arc(400, 950, 60 + 300 * seg(t, wk, wk + .5), 0, 7); }, WHITE, 3, 10, null, 1 - seg(t, wk, wk + .5));
    grey(260, 1560, .9 * s2, t < wk ? Z.shout : mixPose(Z.shout, { ...POSE.stand, lean: .3, head: .6 }, eo(seg(t, wk, wk + .4))), 1);
    A(lerp(1150, 720, seg(t, a + .4, b)), 1560, .95, walk(t), { glow: 1.4, flip: true });
  },
  words(t, a, b) {         // true power doesn't need words: a balance — a heap of WORDS on one pan, one small glowing red block on the other — the block outweighs them all
    bg(t, .25); cam(540, 1150, 1.0); floor(); const tl = lerp(0, .22, eo(seg(t, w('words') - .6, w('words') + .2))); scale(540, 1560, tl);
    const lx = 540 - 330 * Math.cos(tl), ly = 1060 - 330 * Math.sin(tl), rx = 540 + 330 * Math.cos(tl), ry = 1060 + 330 * Math.sin(tl);
    neon(c => { c.moveTo(lx - 120, ly + 120); c.lineTo(lx + 120, ly + 120); c.moveTo(lx - 120, ly + 120); c.lineTo(lx, ly); c.lineTo(lx + 120, ly + 120); }, '#9a9aa6', 3, 0); neon(c => { c.moveTo(rx - 120, ry + 120); c.lineTo(rx + 120, ry + 120); c.moveTo(rx - 120, ry + 120); c.lineTo(rx, ry); c.lineTo(rx + 120, ry + 120); }, '#9a9aa6', 3, 0);
    ['BLAH', 'TALK', 'HYPE', 'WORDS', 'BLAH', 'SAYS'].forEach((s, i) => label(s, lx - 70 + (i % 3) * 70, ly + 95 - Math.floor(i / 3) * 40, 34, '#9a9aa6'));
    neon(c => { c.rect(rx - 45, ry + 30, 90, 90); }, RED, 5, 40, 'rgba(255,42,60,.5)'); label('POWER', rx, ry - 10, 40, RED);
  },
  master(t, a, b) {        // master silence: noise waves roll in from both sides and die against a calm red ring around him
    bg(t, .3); cam(540, 1200, 1.05); floor(); const r = 300 + 10 * Math.sin(t * 3);
    neon(c => { c.ellipse(540, 1250, r, r * 1.05, 0, 0, 7); }, RED, 4, 40, 'rgba(255,42,60,.05)');
    for (let s = -1; s <= 1; s += 2) for (let i = 0; i < 4; i++) { const q = ((t - a) * 1.5 + i / 4) % 1, x = 540 + s * lerp(560, r, q); neon(c => { c.moveTo(x, 1050); for (let k = 0; k < 8; k++) c.lineTo(x + s * ((k % 2) * 30), 1050 + k * 55); }, '#9a9aa6', 4, 0, null, 1 - q); }
    A(540, 1560, .95, Q.cross, { glow: 1.4 });
  },
  read(t, a, b) {          // they can't read your mind: a grey man leans in with a magnifying glass — the lens shows only a padlock
    bg(t, .2); cam(560, 1150, 1.15); floor(); A(380, 1560, .95, POSE.hero, { glow: 1.2 });
    const k = ayaz(g, 830, 1560, .85, Z.lens, { col: CROWD, glow: .5, flip: true }), hx = 830 - k.A1.wr[0] * .85, hy = 1560 + k.A1.wr[1] * .85, lx = lerp(hx, 470, .6), ly = 920;
    neon(c => { c.moveTo(hx, hy); c.lineTo(lx + 90, ly + 90); }, '#9a9aa6', 8, 0); neon(c => { c.arc(lx, ly, 120, 0, 7); }, '#c8c8d2', 6, 14, 'rgba(160,170,200,.15)');
    neon(c => { c.rect(lx - 40, ly - 10, 80, 64); c.moveTo(lx - 26, ly - 10); c.arc(lx, ly - 10, 26, Math.PI, 0); }, RED, 5, 24, '#2a0a10');
  },
  predict(t, a, b) {       // predict your moves: a dotted arrow forecasts his step to the right — he cuts hard left instead
    bg(t, .25); const cut = a + .45, x = t < cut ? lerp(540, 600, seg(t, a, cut)) : lerp(600, 240, eo(seg(t, cut, b))); cam(520, 1200, 1.05, 0, ...shake(t, cut, 14)); floor();
    g.save(); g.setLineDash([20, 18]); neon(c => { c.moveTo(620, 1500); c.quadraticCurveTo(800, 1400, 950, 1500); }, '#9a9aa6', 5, 0); g.restore(); neon(c => { c.moveTo(930, 1470); c.lineTo(960, 1505); c.lineTo(915, 1515); }, '#9a9aa6', 5, 0); label('PREDICTED', 820, 1330, 46, GREY);
    A(x, 1560, .95, t < cut ? walk(t) : run(t, 18), { flip: t > cut, wind: 1, glow: 1.3 });
  },
  strings(t, a, b) {       // manipulate your emotions: puppet strings drop toward his wrists from a grey control bar — they burn through before they reach him
    const bn = w('emotions') - .2, u = seg(t, bn, bn + .5); bg(t, .25); cam(540, 1150, 1.0); floor();
    neon(c => { c.moveTo(300, 420); c.lineTo(780, 420); c.moveTo(540, 360); c.lineTo(540, 480); }, '#9a9aa6', 8, 4); const k = A(540, 1560, .95, POSE.hero, { glow: 1.3 + u });
    const ends = [k.A1.wr, k.A2.wr, k.head].map(p => [540 + p[0] * .95, 1560 + p[1] * .95]);
    ends.forEach(([ex, ey], i) => { const sx = 340 + i * 200, reach = eo(seg(t, a, bn)), yb = lerp(420, ey - 60, reach) - u * 400; neon(c => { c.moveTo(sx, 420); c.lineTo(lerp(sx, ex, reach), Math.max(420, yb)); }, '#c8c8d2', 2, 4, null, 1 - u);
      if (u > 0 && u < 1) neon(c => { c.arc(lerp(sx, ex, reach), Math.max(420, yb), 14 + 30 * u, 0, 7); }, RED, 3, 20, 'rgba(255,90,60,.5)', 1 - u); });
  },
  talking(t, a, b) {       // everyone busy talking: grey heads in a ring, jagged chatter lines crossing between them
    bg(t, .12); cam(540, 1200, 1.0); floor();
    const P2 = [[160, 1560, false], [380, 1560, false], [700, 1560, true], [920, 1560, true]]; P2.forEach(([x, y, fl], i) => grey(x, y, .7, { ...Z.shout, a1: -.8 + .2 * Math.sin(t * 9 + i) }, 1, fl));
    for (let i = 0; i < 6; i++) { const A2 = P2[i % 4], B2 = P2[(i + 2) % 4]; neon(c => { const x0 = A2[0], x1 = B2[0], y0 = 1050; c.moveTo(x0, y0); for (let k = 1; k <= 12; k++) c.lineTo(lerp(x0, x1, k / 12), y0 - 100 - i * 40 + (k % 2 ? 26 : -26) * Math.sin(t * 20 + i)); }, '#8a8a96', 3, 0, null, .7); }
  },
  flex(t, a, b) {          // flexing: a grey man flexes under a flashing LOOK AT ME sign
    bg(t, .15); cam(540, 1200, 1.1); floor(); grey(540, 1560, .95, mixPose(Z.flex, { ...Z.flex, a1: -1.4 }, .5 + .5 * Math.sin(t * 14)), 1);
    neon(c => { c.roundRect(270, 640, 540, 130, 20); }, '#ffd77a', 5, 30, 'rgba(40,30,10,.9)', (t * 6) % 1 < .6 ? 1 : .4); label('LOOK AT ME', 540, 708, 76, '#ffd77a', (t * 6) % 1 < .6 ? 1 : .4);
  },
  valid(t, a, b) {         // seeking validation: an APPROVAL gauge — the grey man begs, the needle refuses to move off empty
    bg(t, .15); cam(540, 1150, 1.05); floor(); grey(300, 1560, .8, Z.beg, 1);
    neon(c => { c.arc(720, 1050, 220, Math.PI, 0); }, '#9a9aa6', 6, 4); for (let i = 0; i <= 6; i++) { const an = Math.PI + i / 6 * Math.PI; line(720 + Math.cos(an) * 190, 1050 + Math.sin(an) * 190, 720 + Math.cos(an) * 220, 1050 + Math.sin(an) * 220, '#9a9aa6', 4); }
    const an = Math.PI + .12 + .06 * Math.sin(t * 9); line(720, 1050, 720 + Math.cos(an) * 190, 1050 + Math.sin(an) * 190, RED, 8); label('APPROVAL', 720, 1120, 52, GREY);
  },
  observe(t, a, b) {       // you are quietly observing: high on a dark ledge, in shadow, his visor glints — far below the grey crowd mills about
    bg(t, .15); cam(540, lerp(1000, 1100, seg(t, a, b)), 1.0);
    neon(c => { c.moveTo(-100, 1000); c.lineTo(620, 1000); c.lineTo(560, 2100); }, '#5a5a66', 5, 0, '#0a0a0e'); A(420, 1000, .8, { ...POSE.kneel, head: .35, lean: .3 }, { glow: .9 });
    for (let i = 0; i < 7; i++) grey(640 + i * 70 + Math.sin(t + i) * 20, 1760, .32, walk(t + i), .7, i % 2 === 0);
    const gl = (t * .8) % 1; if (gl < .2) neon(c => { c.moveTo(440, 740); c.lineTo(560, 740); }, '#ffd77a', 4, 30, null, 1 - gl * 5);
  },
  learn(t, a, b) {         // learning: close on his visor — lines of light scroll across it
    bg(t, .25); const k0 = ayaz(g, -9e4, -9e4, 1, POSE.hero, { t: T0 }), hx = 540 + k0.shoulder[0], hy = 1560 + k0.shoulder[1] - 110; cam(hx, hy, 3.0); A(540, 1560, 1, POSE.hero, { glow: 1.3 });
    g.save(); g.beginPath(); g.rect(hx - 160, hy - 120, 320, 240); g.clip(); for (let i = 0; i < 8; i++) { const y = hy - 100 + ((i * 30 + (t - a) * 180) % 220); line(hx - 120, y, hx - 120 + 80 + 140 * hash(i), y, 'rgba(255,215,122,.8)', 4); } g.restore();
  },
  execute(t, a, b) {       // executing: one clean chop — the board splits in two
    const ch = w('executing') + .1, u = eo(seg(t, ch, ch + .3)); bg(t, .3 + .4 * u); cam(540, 1200, 1.1, 0, ...shake(t, ch, 26)); floor(); flash(t, ch, .08);
    neon(c => { c.rect(500, 1320, 50, 242); c.rect(860, 1320, 50, 242); }, '#8a8a96', 4, 0, '#121218');
    for (const s of [-1, 1]) { g.save(); g.translate(705 + s * 40 * u, 1300 + 80 * u * u); g.rotate(s * .5 * u); neon(c => { c.rect(s < 0 ? -200 : 0, -20, 200, 40); }, '#c8b080', 4, 8, '#2a2418'); g.restore(); }
    A(380, 1560, .95, t < ch - .25 ? Z.chopUp : mixPose(Z.chopUp, Z.chop, eo(seg(t, ch - .25, ch))), { glow: 1.3 + u });
  },
  listen(t, a, b) {        // listen more than you speak: sound flows in to him from every side — only one small wave leaves
    bg(t, .25); cam(540, 1200, 1.05); floor(); A(540, 1560, .95, POSE.stand, { glow: 1.3 });
    for (let i = 0; i < 8; i++) { const q = ((t - a) * 1.2 + i / 8) % 1; neon(c => { c.arc(540, 1150, lerp(620, 120, q), 0, 7); }, '#9a9aa6', 3, 0, null, q * .6); }
    const q2 = ((t - a) * .6) % 1; neon(c => { c.arc(540, 1150, 100 + 200 * q2, -.4, .4); }, RED, 4, 20, null, 1 - q2);
    label('LISTEN ×2', 540, 720, 80, WHITE); label('SPEAK ×1', 540, 820, 60, RED);
  },
  quiet(t, a, b) {         // in that quiet space: the void goes still, dust hangs in the air — a faint red door-outline appears that nobody else can see
    const u = eo(seg(t, a + .3, b)); bg(t, .1); cam(540, 1150, 1.0); floor();
    for (let i = 0; i < 40; i++) { g.fillStyle = 'rgba(200,200,210,.25)'; g.fillRect(hash(i) * 1080, 600 + hash(i + 3) * 900 + Math.sin(t + i) * 6, 3, 3); }
    neon(c => { c.rect(680, 1060, 220, 500); }, RED, 4, 30, 'rgba(255,42,60,.08)', u); A(360, 1560, .9, P.gaze, { glow: 1.1, flip: false });
  },
  spot(t, a, b) {          // you spot opportunities others miss: grey figures walk right past glowing red keys on the floor — he stoops and picks one up
    const pk = w('miss') - .4, u = eo(seg(t, pk, pk + .4)); bg(t, .25); cam(540, 1250, 1.0); floor();
    [[240, 1], [840, 0]].forEach(([kx, mine]) => { if (mine && u > 0) return; key(kx, 1540, 1.2, .2); });
    for (let i = 0; i < 3; i++) { const x = ((i * 420 + (t - a) * 300) % 1400) - 200; grey(x, 1560, .65, walk(t + i), .8, false); }
    const k = A(360, 1560, .9, u > 0 ? mixPose(P.place, POSE.hero, u) : mixPose(POSE.hero, P.place, eo(seg(t, a + .6, pk))), { glow: 1.3 }); if (u > 0) { const [hx, hy] = hand(k, 360, 1560, .9); key(hx, hy, 1.2, -.6); }
  },
  private(t, a, b) {       // keep your plans private: a PLANS scroll rolls shut and a red wax seal slams onto it — PRIVATE
    const sl = w('private') - .05, u = eo(seg(t, a + .1, sl - .1)); bg(t, .2); cam(540, 1100, 1.05, 0, ...shake(t, sl, 18)); 
    const wd = lerp(640, 80, u); neon(c => { c.rect(540 - wd / 2, 900, wd, 380); }, '#d8c8a0', 4, 8, '#e8e0cc'); if (u < .6) { label('PLANS', 540, 960, 70, '#3a2a10', 1 - u * 1.6); for (let i = 0; i < 4; i++) { g.fillStyle = '#9a8a6a'; g.fillRect(540 - wd / 2 + 40, 1030 + i * 50, Math.max(0, wd - 80), 12); } }
    neon(c => { c.ellipse(540 - wd / 2, 1090, 30, 200, 0, 0, 7); c.ellipse(540 + wd / 2, 1090, 30, 200, 0, 0, 7); }, '#b8a880', 4, 4, '#cfc0a0');
    const sk = back(seg(t, sl, sl + .2)); if (t > sl) { g.save(); g.translate(540, 1090); g.scale(sk, sk); neon(c => { c.arc(0, 0, 90, 0, 7); }, RED, 5, 30, '#8a0a18'); label('PRIVATE', 0, 0, 34, WHITE); g.restore(); }
  },
  react(t, a, b) {         // keep your reactions controlled: a spiked insult flies at him and fizzles out — his heartbeat line stays flat and calm
    bg(t, .2); cam(540, 1150, 1.0); floor(); A(380, 1560, .95, Q.cross, { glow: 1.3 }); grey(900, 1560, .75, Z.shout, 1, true);
    const q = seg(t, a + .2, a + 1.1), x = lerp(800, 470, q); if (q < 1) { g.save(); g.translate(x, 1000); g.rotate(t * 8); neon(c => { for (let i = 0; i < 12; i++) { const an = i / 12 * 7, r = i % 2 ? 40 : 80; c[i ? 'lineTo' : 'moveTo'](Math.cos(an) * r, Math.sin(an) * r); } c.closePath(); }, '#c8c8d2', 4, 10, '#22222a', 1 - seg(q, .8, 1)); g.restore(); }
    neon(c => { c.moveTo(140, 780); for (let x2 = 140; x2 < 940; x2 += 20) c.lineTo(x2, 780 + ((x2 + t * 400) % 400 < 20 ? -40 : 0)); }, RED, 4, 20); label('CALM', 540, 690, 56, RED);
  },
  focus(t, a, b) {         // keep your focus locked in: crosshair brackets snap together on a distant target — LOCKED
    const lk = w('locked') - .05, u = eo(seg(t, a, lk)); bg(t, .25); cam(540, 1100, 1.0, 0, ...shake(t, lk, 12));
    const d = lerp(420, 150, u); for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) neon(c => { c.moveTo(540 + sx * d, 1100 + sy * d - sy * 60); c.lineTo(540 + sx * d, 1100 + sy * d); c.lineTo(540 + sx * d - sx * 60, 1100 + sy * d); }, u >= 1 ? RED : '#c8c8d2', 6, u >= 1 ? 30 : 6);
    neon(c => { c.arc(540, 1100, 34, 0, 7); c.moveTo(540 - 60, 1100); c.lineTo(540 + 60, 1100); c.moveTo(540, 1100 - 60); c.lineTo(540, 1100 + 60); }, RED, 4, 20); if (t > lk) label('LOCKED', 540, 1360, 90, RED, back(seg(t, lk, lk + .2)));
  },
  explain(t, a, b) {       // stop explaining yourself: grey figures demand WHY? EXPLAIN! — he turns his back and walks away calmly
    bg(t, .2); const tn = a + .5; cam(540, 1200, 1.0); floor();
    [[180, 'WHY?'], [380, 'EXPLAIN!'], [900, 'WHY?']].forEach(([x, s], i) => { grey(x, 1560, .65, Z.shout, 1, x > 540); bubble(x, 1020 - i * 30, 220, 90, s, '#c8c8d2', 1, 44); });
    A(lerp(620, 760, seg(t, tn, b)), 1560, .95, t < tn ? POSE.hero : walk(t), { glow: 1.3, flip: t < tn });
  },
  unstop(t, a, b) {        // you become unstoppable: he breaks into a sprint, the hourglass turns, red sparks burst
    const u = w('unstoppable'); bg(t, 1.0, 540, 1000); cam(540, 1200, lerp(1.05, 1.15, seg(t, a, b)), 0, ...shake(t, u, 22)); flash(t, u, .1);
    const off = ((t - a) * 1300) % 200; for (let i = -1; i < 8; i++) line(i * 200 - off, 1562, i * 200 - off + 110, 1562, 'rgba(255,90,110,.6)', 5);
    A(540, 1560, .95, t < u ? POSE.hero : run(t, 18), { wind: 1, glow: 1.6 }); [[u, 540, 780, 1, 1.4], [u + .3, 230, 600, 2, 1.1], [u + .5, 850, 560, 3, 1.1]].forEach(([t0, x, y, s2, sc]) => sparks(g, x, y, t - t0, { seed: s2, scale: sc, n: 100, life: 1.2 }));
  },
};
const SC = [];
function scenes() {
  const T = [0, w('true'), w('when'), w('people'), w('predict'), w('or', 11), w('while'), w('flexing'), w('and', 16), w('you', 17.5), w('learning'), w('and', 20.2), w('silence', 21.5), w('and', 24.4), w('you', 26), w('keep'), w('keep', 30.5), w('and', 32.4), w('when', 34), w('you', 36.5), DUR];
  const N = ['hook', 'words', 'master', 'read', 'predict', 'strings', 'talking', 'flex', 'valid', 'observe', 'learn', 'execute', 'listen', 'quiet', 'spot', 'private', 'react', 'focus', 'explain', 'unstop'];
  N.forEach((n, i) => SC.push([n, T[i], T[i + 1]])); RIT = [w('unstoppable') - .1, w('unstoppable') + .5];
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
