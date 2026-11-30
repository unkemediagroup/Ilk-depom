// "Your Comfort Zone Will Kill Your Dreams" — every line its own literal image. AYAZ, red (kor) only. Voice by the creator, no music. 1080×1920, 30 fps.
import { drawNeon as ayaz, POSE, mixPose, sparks, emberGround } from './neon.js';
const W = 1080, H = 1920, DUR = 36.3; window.DUR = DUR;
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
const KEY = /comfort|zone|safe|warm|familiar|dangerous|nothing|great|grows|snooze|skip|workout|avoid|hard|conversation|trading|future|potential|temporary|relief|years|blink|wake|dreams|growth|friction|discomfort|unknown|stop|ready|readiness|myth|step|fire|today|regretting|never|became/i;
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
const ZN = {
  curl: { lean: .5, head: .6, a1: -.6, a2: -1.6, f1: -.5, f2: -1.7, q1: -1.7, k1: 2.5, q2: -1.6, k2: 2.6, y: 250 },
  slap: { ...POSE.stand, lean: .2, head: .4, a1: -1.4, a2: -.2, f1: .2, f2: -.3 },
  ears: { ...POSE.stand, lean: .2, head: .4, a1: -2.2, a2: -2.4, f1: -3.6, f2: -3.7, q1: -.2, k1: .3, q2: .3, k2: .2 },
  slump: { ...POSE.sitTall, lean: -.4, head: .3, a1: .2, a2: -.2, f1: .1, f2: -.3, y: 200 },
  old: { ...POSE.stand, lean: .55, head: .5, a1: -.9, a2: -.6, f1: -.8, f2: -.7, q1: -.15, k1: .35, q2: .2, k2: .3 },
  strike: { ...POSE.hero, lean: .2, head: .3, a1: -1.2, a2: -.2, f1: .3, f2: -.4 },
  lean: { ...POSE.walkA, lean: .55, head: .1 },
};
let RIT = [0, 0];
function bubbleSphere(x, y, r, t, a = 1) { neon(c => { c.arc(x, y, r, 0, 7); }, '#ffd0a0', 3, 30, 'rgba(255,190,140,.07)', a); neon(c => { c.arc(x - r * .35, y - r * .35, r * .25, 3.6, 4.6); }, '#fff', 4, 10, null, a * .7); }
function flame2(x, y, h, t, a = 1) { for (let i = 0; i < 7; i++) neon(c => { const xo = x + (i - 3) * h * .12; c.moveTo(xo - h * .08, y); c.quadraticCurveTo(xo + Math.sin(t * 9 + i) * h * .12, y - h * .5, xo + Math.sin(t * 7 + i * 2) * h * .06, y - h * (.6 + .4 * Math.abs(Math.sin(t * 5 + i)))); c.quadraticCurveTo(xo + h * .1, y - h * .4, xo + h * .08, y); }, i % 2 ? '#ff9a4a' : RED, 4, 30, i % 2 ? 'rgba(255,140,60,.25)' : 'rgba(255,42,60,.25)', a); }
const F = {
  hook(t, a, b) {          // HOOK: frame one — a red hit, crash-zoom onto a soft glowing bubble; inside it a grey figure curled up, floating
    bg(t, .3, 540, 1000); flash(t, 0, .12, '255,42,60', .55); const z = lerp(2.4, 1.0, eo(seg(t, 0, .9))); cam(540, 1050, z, lerp(.2, 0, seg(t, 0, .9)), ...shake(t, .9, 14));
    const y = 1050 + Math.sin(t * 2) * 25; bubbleSphere(540, y, 330, t); grey(540, y + 140, .6, ZN.curl, 1); label('SAFE', 540, 640, 90, '#ffd0a0', back(seg(t, w('safe') - .1, w('safe') + .2)));
  },
  fort(t, a, b) {          // warm and familiar: a blanket fort with a little lamp glowing inside — the grey figure snug under it
    bg(t, .2); cam(540, 1300, 1.15); floor(); neon(c => { c.moveTo(200, 1560); c.quadraticCurveTo(540, 900, 880, 1560); }, '#b8a090', 5, 14, 'rgba(120,90,70,.35)');
    for (let i = 0; i < 4; i++) neon(c => { c.moveTo(300 + i * 160, 1560); c.quadraticCurveTo(330 + i * 150, 1200, 540, 1030); }, '#8a7a6a', 2, 0); neon(c => { c.moveTo(640, 1560); c.lineTo(640, 1400); c.moveTo(600, 1400); c.lineTo(680, 1400); c.lineTo(660, 1360); c.lineTo(620, 1360); c.closePath(); }, '#ffd0a0', 3, 30, '#ffd0a0');
    grey(450, 1560, .55, ZN.curl, .9);
  },
  trap(t, a, b) {          // and that is exactly why it's dangerous: pull back — the cozy bubble sits inside the jaws of a huge carnivorous plant, and the jaws are closing
    const u = eo(seg(t, a, a + 1.0)), cl = eo(seg(t, w('dangerous') - .3, b)); bg(t, .2 + .3 * cl); cam(540, 1150, lerp(2.0, 1.0, u), 0, ...shake(t, w('dangerous'), 14));
    const by = 1150; bubbleSphere(540, by, 140, t); grey(540, by + 60, .25, ZN.curl, 1);
    for (const s of [-1, 1]) { g.save(); g.translate(540, by + 200); g.rotate(s * lerp(1.1, .25, cl)); neon(c => { c.moveTo(0, 0); c.quadraticCurveTo(s * 320, -50, s * 330, -380); c.lineTo(0, -40); c.closePath(); for (let k = 0; k < 6; k++) { const yy = -60 - k * 55; c.moveTo(s * (60 + k * 40), yy); c.lineTo(s * (40 + k * 40), yy - 30); } }, RED, 5, 30, 'rgba(60,8,14,.9)'); g.restore(); }
    neon(c => { c.moveTo(540, by + 200); c.quadraticCurveTo(500, by + 450, 560, 1920); }, '#6a8a5a', 14, 0); label('DANGER', 540, 680, 90, RED, cl);
  },
  seeds(t, a, b) {         // nothing great grows in comfort: a seed on a soft pillow stays asleep — a seed in cracked rock bursts into a red sprout
    const u = eo(seg(t, a + .3, b)); bg(t, .25); cam(540, 1250, 1.05); floor();
    neon(c => { c.roundRect(130, 1460, 300, 100, 40); }, '#b8a8b0', 4, 6, '#2a2228'); neon(c => { c.ellipse(280, 1450, 18, 12, 0, 0, 7); }, '#8a7a5a', 3, 0, '#5a4a3a'); label('COMFORT', 280, 1650, 46, GREY);
    neon(c => { c.moveTo(640, 1562); c.lineTo(700, 1500); c.lineTo(780, 1530); c.lineTo(860, 1480); c.lineTo(940, 1562); c.moveTo(780, 1530); c.lineTo(790, 1562); }, '#8a8a96', 4, 0, '#121218'); label('STRUGGLE', 790, 1650, 46, RED);
    neon(c => { c.moveTo(790, 1530); c.quadraticCurveTo(770, 1400 - 200 * u, 800, 1530 - 420 * u); }, RED, 8, 30); for (const s of [-1, 1]) neon(c => { const y = 1450 - 300 * u; c.ellipse(790 + s * 50 * u, y, 50 * u, 20 * u, s * .5, 0, 7); }, RED, 3, 20, 'rgba(255,42,60,.4)');
  },
  sunpush(t, a, b) {       // every time you hit snooze: the sun starts to rise — a grey hand shoves it back down below the horizon
    const u = .5 + .5 * Math.sin((t - a) * 5); bg(t, .15); cam(540, 1200, 1.0); line(-100, 1300, 1200, 1300, 'rgba(255,255,255,.35)', 3);
    g.save(); g.beginPath(); g.rect(-200, 0, 1500, 1300); g.clip(); sun(540, 1300 + 120 * (1 - u), 200, .7); g.restore(); g.fillStyle = '#05050a'; g.fillRect(-200, 1302, 1500, 700);
    neon(c => { c.moveTo(540, 300); c.lineTo(540, 1080 + 120 * (1 - u) - 200); c.moveTo(470, 1080 + 120 * (1 - u) - 200); c.lineTo(610, 1080 + 120 * (1 - u) - 200); }, '#6a6a76', 14, 0); label('Z z z', 760, 900 - (t - a) * 100, 70, '#8a8a96');
  },
  gymbag(t, a, b) {        // skip the workout: a grey figure tosses the gym bag into a closet and shuts the door
    const th = seg(t, a + .1, a + .6), sh = eo(seg(t, a + .6, a + .9)); bg(t, .15); cam(540, 1250, 1.1); floor();
    neon(c => { c.rect(700, 1040, 260, 520); }, '#8a8a96', 5, 0, '#0c0c10'); grey(380, 1560, .8, ZN.slap, 1);
    if (sh < .9) { const bx = lerp(480, 820, th), by = 1300 - Math.sin(th * Math.PI) * 300; neon(c => { c.roundRect(bx - 70, by - 40, 140, 80, 20); c.moveTo(bx - 40, by - 40); c.quadraticCurveTo(bx, by - 90, bx + 40, by - 40); }, '#c8c8d2', 4, 6, '#22222a'); }
    neon(c => { c.rect(700, 1040, 260 * sh, 520); }, '#9a9aa6', 5, 4, '#18181f');
  },
  hard(t, a, b) {          // avoid the hard conversation: a phone rings with a red "!" — the grey figure hides behind a door, hands over his ears
    bg(t, .15); cam(540, 1250, 1.05); floor(); const r = Math.sin(t * 40) * 8;
    neon(c => { c.roundRect(700 + r, 1300, 110, 190, 16); }, '#c8c8d2', 4, 10, '#16161c'); bubble(755, 1180, 160, 90, '!', RED, 1, 70);
    neon(c => { c.rect(320, 1000, 40, 560); }, '#9a9aa6', 5, 0, '#16161c'); grey(250, 1560, .8, ZN.ears, 1);
    for (let i = 0; i < 3; i++) { const q = ((t - a) * 2 + i / 3) % 1; neon(c => { c.arc(755, 1390, 80 + q * 200, -.6, .6); }, RED, 3, 10, null, 1 - q); }
  },
  shadow(t, a, b) {        // trading your future potential for temporary relief: his tall red shadow on the wall shrinks to nothing as the grey figure sinks into a beanbag
    const u = eo(seg(t, w('trading') - .1, w('relief') + .3)); bg(t, .2); cam(540, 1150, 1.0); neon(c => { c.rect(0, 500, 1080, 1062); }, '#2a2a33', 2, 0, '#0b0b10'); floor();
    g.save(); g.globalAlpha = .5 * (1 - u) + .1; A(540, 1560, lerp(2.0, .5, u), POSE.victory, { glow: .8 }); g.restore(); label('POTENTIAL', 540, 640, 90, RED, 1 - u);
    neon(c => { c.ellipse(540, 1500, 220, 80, 0, 0, 7); }, '#9a8a9a', 4, 4, '#2a242a'); grey(540, 1530, .7, ZN.slump, 1); label('RELIEF', 540, 1700, 60, GREY, u);
  },
  blink(t, a, b) {         // years pass in a blink: a giant eye blinks — between blinks the year counter jumps a decade
    const ph = ((t - a) * 2.2) % 1, cl = ph > .75 ? Math.sin((ph - .75) / .25 * Math.PI) : 0; bg(t, .2); cam(540, 1050, 1.0);
    g.save(); g.translate(540, 1050); neon(c => { c.moveTo(-360, 0); c.quadraticCurveTo(0, -320 * (1 - cl), 360, 0); c.quadraticCurveTo(0, 320 * (1 - cl), -360, 0); }, '#d8d8e4', 6, 14, '#0c0c10'); if (cl < .9) neon(c => { c.arc(0, 0, 130 * (1 - cl), 0, 7); }, RED, 4, 30, '#2a0a10'); g.restore();
    const yr = 2026 + Math.floor((t - a) * 2.2) * 3; label('' + yr, 540, 1500, 150, WHITE);
  },
  dreams(t, a, b) {        // wake up wondering what happened to your dreams: a hunched grey old man opens a dusty box — the faded dream drawings inside crumble to dust
    const op = eo(seg(t, a + .3, a + 1.0)), dust = seg(t, w('dreams') - .2, b); bg(t, .15); cam(560, 1250, 1.1); floor(); grey(300, 1560, .8, ZN.old, 1);
    neon(c => { c.rect(500, 1400, 300, 160); }, '#8a7a6a', 4, 0, '#1a1612'); g.save(); g.translate(500, 1400); g.rotate(-1.6 * op); neon(c => { c.rect(0, -20, 300, 20); }, '#8a7a6a', 4, 0, '#1a1612'); g.restore();
    [['ROCKET', 560], ['CROWN', 650], ['STAR', 740]].forEach(([s2, x], i) => { const d = seg(dust, i * .15, i * .15 + .5); if (d < 1) { g.save(); g.globalAlpha = (1 - d) * op; neon(c => { c.rect(x - 40, 1250 - 60 * op, 80, 110); }, '#b8a890', 3, 0, '#2a2620'); label(s2, x, 1305 - 60 * op, 20, '#8a7a6a'); g.restore(); }
      if (d > 0) for (let k = 0; k < 8; k++) { g.fillStyle = `rgba(160,150,130,${1 - d})`; g.fillRect(x + (hash(k + i) - .5) * 120 * d, 1250 - d * 200 * hash(k + i + 3), 5, 5); } });
  },
  friction(t, a, b) {      // growth requires friction: he drags a match along a rough strip — sparks, then a flame catches
    const st = w('friction') - .2, u = seg(t, st, st + .4); bg(t, .25 + .4 * seg(t, st + .4, b)); cam(560, 1200, 1.3); floor();
    neon(c => { c.rect(560, 1180, 320, 40); }, '#8a6a4a', 3, 0, '#3a2a1a'); for (let i = 0; i < 20; i++) g.fillRect(565 + i * 15, 1185 + (i % 3) * 10, 4, 4);
    const k = A(380, 1560, .9, ZN.strike, { glow: 1.2 }), [hx, hy] = hand(k, 380, 1560, .9), mx = lerp(hx + 200, hx + 420, eo(u)); neon(c => { c.moveTo(mx - 120, 1190); c.lineTo(mx, 1175); }, '#c8b080', 5, 0); neon(c => { c.arc(mx + 8, 1173, 12, 0, 7); }, RED, 3, 10, RED);
    if (u > 0 && u < 1) sparks(g, mx, 1175, u * .4, { seed: 5, scale: .5, n: 40, life: .5 }); if (u >= 1) flame2(mx + 8, 1170, 120, t);
  },
  wind(t, a, b) {          // discomfort: he leans into a stinging storm of grit, step by step
    bg(t, .2); cam(540, 1250, 1.05); floor(); for (let i = 0; i < 60; i++) { const x = ((hash(i) * 1400 - (t - a) * 2000) % 1400 + 1400) % 1400 - 160, y = 800 + hash(i + 3) * 760; line(x, y, x + 40, y + 4, 'rgba(200,180,150,.5)', 3); }
    A(520 + (t - a) * 40, 1560, .95, mixPose(ZN.lean, { ...POSE.walkB, lean: .55 }, .5 + .5 * Math.sin(t * 5)), { wind: 1, glow: 1.2 });
  },
  unknown(t, a, b) {       // stepping into the unknown: he walks off the lit ledge into fog — a stepping stone appears under each footfall
    const p = seg(t, a, b), x = lerp(260, 820, p); bg(t, .15); cam(lerp(420, 700, p), 1250, 1.0);
    neon(c => { c.rect(-300, 1562, 650, 30); }, '#c8c8d2', 4, 10, '#16161c'); for (let i = 0; i < 30; i++) { g.fillStyle = 'rgba(170,170,185,.10)'; g.beginPath(); g.ellipse(400 + hash(i) * 900, 1300 + hash(i + 2) * 500 + Math.sin(t + i) * 10, 120, 50, 0, 0, 7); g.fill(); }
    for (let i = 0; i < 6; i++) { const sx = 400 + i * 90; if (sx > x + 40) continue; neon(c => { c.rect(sx, 1562, 70, 18); }, RED, 3, 20, 'rgba(255,42,60,.4)'); }
    A(x, 1560, .9, walk(t), { glow: 1.3 }); label('?', 960, 1100, 140, '#6a6a76');
  },
  loading(t, a, b) {       // stop waiting until you feel ready: a READY bar crawls to 99% — and sticks there, forever
    const u = Math.min(.99, eo(seg(t, a, a + .9)) * .99); bg(t, .15); cam(540, 1100, 1.0); grey(540, 1560, .75, { ...POSE.stand, head: .2 }, .9); floor();
    neon(c => { c.roundRect(180, 1000, 720, 80, 40); }, '#9a9aa6', 4, 0, '#0c0c10'); neon(c => { c.roundRect(190, 1010, 700 * u, 60, 30); }, '#c8c8d2', 2, 10, '#c8c8d2'); label('READY ' + Math.floor(u * 100) + '%', 540, 920, 80, WHITE);
  },
  myth(t, a, b) {          // readiness is a myth: the loading bar cracks and shatters — MYTH — he walks straight through the pieces
    const sm = w('myth') - .1, u = seg(t, sm, sm + .6); bg(t, .25 + .3 * u); cam(540, 1100, 1.0, 0, ...shake(t, sm, 22)); floor();
    shatter(c => { c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.strokeStyle = '#9a9aa6'; c.lineWidth = 6; c.beginPath(); c.roundRect(180, 1000, 720, 80, 40); c.stroke(); c.fillStyle = '#c8c8d2'; c.fillRect(190, 1010, 693, 60); c.font = '80px Anton'; c.textAlign = 'center'; c.fillStyle = '#f6f7fb'; c.fillText('READY 99%', 540, 950); c.restore(); }, u, 540, 1040, 4);
    if (u > 0) label('MYTH', 540, 760, 150, RED, back(seg(t, sm, sm + .25))); A(lerp(200, 700, seg(t, a, b)), 1560, .9, walk(t), { glow: 1.3 });
  },
  fire(t, a, b) {          // step into the fire today: he steps into a ring of flame and stands in it, unshaken
    const st = a + .2, u = eo(seg(t, st, st + .4)); bg(t, .5, 540, 1300); cam(540, 1250, 1.05, 0, ...shake(t, st + .4, 14)); floor();
    flame2(540, 1560, 520, t, .9); A(lerp(260, 540, u), 1560, .95, u < 1 ? walk(t) : POSE.hero, { glow: 1.6 }); label('TODAY', 540, 760, 110, RED, back(seg(t, w('today') - .05, w('today') + .2)));
  },
  regret(t, a, b) {        // or regret the person you never became: a tall glowing outline of who he could be waits ahead — he walks into it and they merge; the hourglass turns, sparks burst
    const mg = w('became') - .2, u = eo(seg(t, a, mg)); bg(t, .4 + .6 * seg(t, mg, b), 540, 1100); cam(540, 1250, 1.0, 0, ...shake(t, mg, 22)); floor(); flash(t, mg, .12);
    if (t < mg) { g.save(); g.globalAlpha = .3 + .2 * Math.sin(t * 4); A(760, 1560, 1.25, POSE.victory, { glow: 1.0 }); g.restore(); A(lerp(240, 740, u), 1560, .9, walk(t), { glow: 1.3 }); }
    else { A(760, 1560, 1.25, POSE.victory, { glow: 1.8 }); ground(760, 1560, 1.25, 1); }
    [[mg, 760, 760, 1, 1.4], [mg + .3, 420, 600, 2, 1.0], [mg + .5, 960, 560, 3, 1.0]].forEach(([t0, x, y, s2, sc]) => sparks(g, x, y, t - t0, { seed: s2, scale: sc, n: 90, life: 1.2 }));
  },
};
const SC = [];
function scenes() {
  const T = [0, w('warm'), w('and', 3.3), w('nothing'), w('every'), w('skip'), w('or', 11), w('you', 13), w('years'), w('and', 18.3), w('growth'), w('discomfort'), w('and', 24.9), w('stop'), w('because'), w('step'), w('or', 31.6), DUR];
  const N = ['hook', 'fort', 'trap', 'seeds', 'sunpush', 'gymbag', 'hard', 'shadow', 'blink', 'dreams', 'friction', 'wind', 'unknown', 'loading', 'myth', 'fire', 'regret'];
  N.forEach((n, i) => SC.push([n, T[i], T[i + 1]])); RIT = [w('became') - .3, w('became') + .3];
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
