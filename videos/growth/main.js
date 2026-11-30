// "Become Obsessed With Your Own Growth" — every line its own literal image. AYAZ, red (kor) only. Voice by the creator, no music. 1080×1920, 30 fps.
import { drawNeon as ayaz, POSE, mixPose, sparks, emberGround } from './neon.js';
const W = 1080, H = 1920, DUR = 33.9; window.DUR = DUR;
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
const KEY = /average|results|effort|extraordinary|life|obsessed|growth|stop|shortcuts|hacks|rescue|love|process|stronger|smarter|disciplined|day|read|books|ignore|hours|nobody|watching|push|quits|obsession|flaw|building|future|energy|evolution|reality|transform/i;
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
const GR = {
  water: { ...POSE.stand, lean: .3, head: .5, a1: -1.2, a2: -.4, f1: -.3, f2: -.3 },
  press: { ...POSE.hero, lean: 0, head: -.2, a1: -2.9, a2: -.2, f1: -2.9, f2: -.2, q1: -.4, k1: .3, q2: .35, k2: .3 },
  cube: { ...POSE.stand, head: .45, a1: -.9, a2: -.9, f1: -.85, f2: -.95 },
  read: { ...POSE.stand, head: .4, a1: -1.0, a2: -.8, f1: -.4, f2: -.3 },
  reach: { ...POSE.hero, lean: .1, head: -.3, a1: -2.2, a2: -.2, f1: -.3, f2: -.3 },
  collapse: { ...POSE.kneel, lean: .9, head: .8 },
};
let RIT = [0, 0];
const bell = (x) => 1500 - 420 * Math.exp(-Math.pow((x - 460) / 170, 2));
const F = {
  hook(t, a, b) {          // HOOK: frame one — a red hit; a grey crowd packs the hump of a bell curve marked AVERAGE; he bursts out along the far tail
    bg(t, .3); flash(t, 0, .12, '255,42,60', .55); cam(540, 1250, lerp(1.25, 1.0, eo(seg(t, 0, 1))), 0, ...shake(t, .1, 20, .5)); line(40, 1500, 1040, 1500, 'rgba(255,255,255,.4)', 3);
    neon(c => { c.moveTo(40, bell(40)); for (let x = 40; x <= 1040; x += 20) c.lineTo(x, bell(x)); }, '#9a9aa6', 5, 6); for (let i = 0; i < 6; i++) { const x = 330 + i * 52; grey(x, bell(x) + 4, .28, POSE.stand, .9); } label('AVERAGE', 460, 1580, 60, GREY);
    const p = eo(seg(t, a + .2, b)), x = lerp(640, 980, p); A(x, bell(x), .4, run(t, 18), { wind: 1, glow: 1.5 });
  },
  extra(t, a, b) {         // an extraordinary life: past the tail, the line shoots straight up into a red spike — he rides it upward
    const u = eo(seg(t, a, b)); bg(t, .3 + .4 * u, 900, 900); cam(lerp(540, 760, u), lerp(1250, 1000, u), 1.0); line(40, 1500, 1040, 1500, 'rgba(255,255,255,.4)', 3);
    neon(c => { c.moveTo(40, bell(40)); for (let x = 40; x <= 860; x += 20) c.lineTo(x, bell(x)); c.lineTo(900, 1500 - 1000 * u); }, RED, 6, 30); A(lerp(860, 900, u), lerp(1500, 1500 - 1000 * u, u), .5, POSE.victory, { glow: 1.6 });
  },
  tree(t, a, b) {          // become obsessed with your own growth: he tends a small red sapling — it shoots up into a tree before his eyes
    const u = eo(seg(t, a + .3, b)); bg(t, .25 + .3 * u); cam(540, 1250, 1.05); floor(); A(300, 1560, .9, GR.water, { glow: 1.2 });
    neon(c => { c.moveTo(640, 1562); c.lineTo(640, 1562 - 600 * u); for (let i = 1; i <= 4; i++) { const y = 1562 - 600 * u * i / 5, s = i % 2 ? 1 : -1; c.moveTo(640, y); c.quadraticCurveTo(640 + s * 120 * u, y - 40, 640 + s * 200 * u, y - 120 * u); } }, RED, 8, 30);
    for (let i = 0; i < 10; i++) { const an = i / 10 * 7, r = 220 * u; neon(c => { c.ellipse(640 + Math.cos(an) * r * .8, 1562 - 650 * u + Math.sin(an) * r * .5, 40 * u, 24 * u, an, 0, 7); }, RED, 3, 20, 'rgba(255,42,60,.35)'); } label('GROWTH', 640, 1650, 60, RED);
  },
  shortcut(t, a, b) {      // stop looking for shortcuts: a sign points SHORTCUT → toward a pit — he ignores it and takes the long stairs
    const p = seg(t, a + .2, b); bg(t, .2); cam(540, 1250, 1.0); floor(); neon(c => { c.moveTo(700, 1562); c.lineTo(760, 1700); c.lineTo(980, 1700); c.lineTo(1040, 1562); }, '#6a6a76', 4, 0, '#050508');
    neon(c => { c.rect(560, 1300, 16, 262); c.moveTo(480, 1260); c.lineTo(760, 1260); c.lineTo(800, 1300); c.lineTo(760, 1340); c.lineTo(480, 1340); c.closePath(); }, '#9a9aa6', 4, 0, '#16161c'); label('SHORTCUT', 620, 1300, 44, GREY);
    for (let i = 0; i < 6; i++) neon(c => { c.rect(60 + i * 70, 1562 - (i + 1) * 70, 70, (i + 1) * 70); }, RED, 3, 14, '#14070a'); const st = Math.floor(p * 6), x = 95 + Math.min(5, st) * 70; A(x, 1562 - (Math.min(5, st) + 1) * 70, .55, walk(t), { glow: 1.3 });
  },
  hacks(t, a, b) {         // hacks or someone to rescue you: a pill labelled HACK and a life ring labelled RESCUE drop toward him — he lets both fall past
    bg(t, .2); cam(540, 1250, 1.05); floor(); A(540, 1560, .95, Q.cross, { glow: 1.3 });
    const q1 = seg(t, a, a + 1.1), q2 = seg(t, a + .6, a + 1.8); g.save(); g.translate(300, lerp(500, 1540, q1 * q1)); g.rotate(q1 * 4); neon(c => { c.roundRect(-60, -24, 120, 48, 24); }, '#c8c8d2', 4, 10, '#22222a'); label('HACK', 0, 0, 30, '#c8c8d2'); g.restore();
    g.save(); g.translate(800, lerp(400, 1500, q2 * q2)); neon(c => { c.arc(0, 0, 80, 0, 7); c.moveTo(40, 0); c.arc(0, 0, 40, 0, 7); }, '#c8c8d2', 6, 10); label('RESCUE', 0, 120, 40, GREY); g.restore();
  },
  process(t, a, b) {       // fall in love with the process: he walks a glowing loop marked PROCESS, a heart beating at its center
    bg(t, .3); cam(540, 1150, 1.0); neon(c => { c.ellipse(540, 1150, 380, 260, 0, 0, 7); }, RED, 5, 30); const an = (t - a) * 2.4, x = 540 + Math.cos(an) * 380, y = 1150 + Math.sin(an) * 260;
    heart(540, 1150, .9 + .1 * Math.pow(Math.abs(Math.sin(t * 4)), 6)); label('PROCESS', 540, 840, 60, WHITE); A(x, y + 10, .4, walk(t), { glow: 1.4, flip: Math.sin(an) > 0 });
  },
  stronger(t, a, b) {      // stronger: he drives a loaded barbell overhead and locks it out
    const u = .5 - .5 * Math.cos((t - a) * 5); bg(t, .3); cam(540, 1200, 1.1); floor(); const k = A(540, 1560, .95, mixPose({ ...GR.press, a1: -1.6, f1: -1.6, a2: -1.4, f2: -1.4 }, GR.press, u), { glow: 1.4 }), [hx, hy] = hand(k, 540, 1560, .95);
    neon(c => { c.moveTo(hx - 320, hy); c.lineTo(hx + 320, hy); }, '#c8c8d2', 8, 0); for (const s of [-1, 1]) neon(c => { c.rect(hx + s * 300 - 25, hy - 90, 50, 180); c.rect(hx + s * 250 - 20, hy - 70, 40, 140); }, '#9a9aa6', 4, 0, '#22222a');
  },
  smarter(t, a, b) {       // smarter: a puzzle cube twists in his hands, faces snapping into order
    bg(t, .3); cam(540, 1250, 1.3); floor(); const k = A(540, 1560, .95, GR.cube, { glow: 1.3 }), [hx, hy] = hand(k, 540, 1560, .95), [h2x, h2y] = hand(k, 540, 1560, .95, false), cx = (hx + h2x) / 2 + 30, cy = (hy + h2y) / 2 - 60, u = seg(t, a, b);
    g.save(); g.translate(cx, cy); g.rotate((t - a) * 3); for (let i = 0; i < 9; i++) { const solved = hash(i) < u; neon(c => { c.rect(-60 + (i % 3) * 40, -60 + Math.floor(i / 3) * 40, 36, 36); }, solved ? RED : '#8a8a96', 2, solved ? 14 : 0, solved ? 'rgba(255,42,60,.6)' : '#2a2a33'); } g.restore();
  },
  daily(t, a, b) {         // more disciplined every single day: suns rise and set in fast cycles above him — he repeats the same drill — DAY 1… DAY 30
    const ph = ((t - a) * 2.2) % 1; bg(t, .2 + .3 * Math.sin(ph * Math.PI)); cam(540, 1250, 1.0); g.save(); g.beginPath(); g.rect(-200, 0, 1500, 1560); g.clip(); sun(540 + (ph - .5) * 900, 1560 - Math.sin(ph * Math.PI) * 800, 90, 1); g.restore(); floor();
    A(540, 1560, .95, mixPose(POSE.hero, POSE.kneel, .5 - .5 * Math.cos((t - a) * 9)), { glow: 1.3 }); label('DAY ' + (1 + Math.floor((t - a) * 2.2 * 4)), 540, 760, 100, RED);
  },
  books(t, a, b) {         // read the books others ignore: a dusty shelf — grey figures walk past it; he pulls out one glowing volume
    bg(t, .2); cam(540, 1200, 1.05); floor(); neon(c => { c.rect(150, 820, 780, 30); c.rect(150, 1100, 780, 30); }, '#8a7a6a', 4, 0, '#1a1612');
    for (let i = 0; i < 14; i++) { const x = 170 + i * 54, glow = i === 9; if (glow && t > a + .8) continue; neon(c => { c.rect(x, 860 + (i % 3) * 20, 44, 240 - (i % 3) * 20); }, glow ? RED : '#5a5a66', 3, glow ? 20 : 0, glow ? '#2a0a10' : '#16161c'); }
    grey(lerp(1200, -200, seg(t, a, b)), 1560, .6, walk(t), .9, true); const k = A(420, 1560, .9, t < a + .8 ? GR.reach : GR.read, { glow: 1.3 }); if (t > a + .8) { const [hx, hy] = hand(k, 420, 1560, .9); neon(c => { c.rect(hx - 10, hy - 120, 44, 140); }, RED, 3, 24, '#2a0a10'); }
  },
  night(t, a, b) {         // put in the hours when nobody is watching: the moon arcs across a starry sky while he trains, alone
    bg(t, .12); cam(540, 1250, 1.0); floor(); for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(255,255,255,${.3 + .4 * hash(i)})`; g.fillRect(hash(i) * 1080, 450 + hash(i + 4) * 650, 3, 3); }
    const p = seg(t, a, b); neon(c => { c.arc(lerp(150, 930, p), 760 - Math.sin(p * Math.PI) * 200, 60, 0, 7); }, '#d8d8e4', 3, 24, 'rgba(220,220,235,.15)'); A(540, 1560, .95, mixPose(POSE.push, { ...POSE.push, q1: -.4, q2: .3 }, .5 + .5 * Math.sin(t * 6)), { glow: 1.3 }); label('0 WATCHING', 540, 1680, 50, GREY);
  },
  quits(t, a, b) {         // push past the point where everyone else quits: on a track, grey runners drop at a line marked QUIT — he runs straight past it
    const p = seg(t, a, b), cx = lerp(300, 900, p); bg(t, .3); cam(cx, 1250, 1.0); floor(); g.save(); g.setLineDash([24, 16]); line(760, 900, 760, 1600, 'rgba(255,255,255,.5)', 4); g.restore(); label('EVERYONE QUITS', 760, 860, 54, GREY);
    [620, 680, 730].forEach((x, i) => grey(x, 1560, .6, GR.collapse, .9)); A(lerp(300, 1180, p), 1560, .9, run(t, 17), { wind: 1, glow: 1.4 });
  },
  fuel(t, a, b) {          // obsession isn't a flaw when it builds your future: FLAW gets struck through and becomes FUEL — a beam from his chest raises a red structure
    const sw = eo(seg(t, w('flaw') - .1, w('flaw') + .3)), bu = eo(seg(t, w('building') - .3, b)); bg(t, .3); cam(540, 1150, 1.0); floor();
    label(sw < .5 ? 'FLAW' : 'FUEL', 540, 740, 110, sw < .5 ? GREY : RED); if (sw > 0 && sw < 1) line(380, 750, 380 + 320 * sw, 730, RED, 12);
    const k = A(300, 1560, .9, POSE.hero, { glow: 1.4 }), cx = 300 + (k.shoulder[0] + k.hip[0]) / 2 * .9 + 30, cy = 1560 + (k.shoulder[1] * .6 + k.hip[1] * .4) * .9;
    if (bu > 0) { neon(c => { c.moveTo(cx, cy); c.lineTo(760, 1560 - 600 * bu); }, RED, 4, 30); for (let i = 0; i < Math.floor(bu * 6); i++) neon(c => { c.rect(660, 1460 - i * 100, 200, 100); }, RED, 3, 20, 'rgba(255,42,60,.25)'); label('FUTURE', 760, 1620, 50, RED); }
  },
  evolve(t, a, b) {        // pour all your energy into your own evolution: a row of his silhouettes, each one taller and brighter than the last
    bg(t, .35); cam(540, 1250, 1.0); floor(); for (let i = 0; i < 4; i++) { const k = seg(t, a + i * .5, a + i * .5 + .4); if (k <= 0) continue; g.save(); g.globalAlpha = .3 + .7 * (i / 3) * k; A(160 + i * 250, 1560, .45 + i * .17, i < 3 ? POSE.stand : POSE.hero, { glow: .6 + i * .35 }); g.restore(); }
    label('EVOLUTION', 540, 760, 90, RED, seg(t, w('evolution') - .1, w('evolution') + .2));
  },
  reality(t, a, b) {       // watch your entire reality transform: a red wave sweeps across the grey world, turning everything it touches to fire-light; the hourglass turns
    const tr = w('transform') - .2, p = eo(seg(t, a + .1, tr + .2)); bg(t, .3 + .6 * p, 540, 1000); cam(540, 1200, 1.0, 0, ...shake(t, tr, 20)); floor();
    for (let i = 0; i < 8; i++) { const x = 70 + i * 135, lit = x < p * 1100; neon(c => { c.rect(x - 50, 1560 - (200 + 300 * hash(i)), 100, 200 + 300 * hash(i)); }, lit ? RED : '#3a3a46', 3, lit ? 24 : 0, lit ? 'rgba(255,42,60,.2)' : '#0c0c10'); }
    line(p * 1100, 500, p * 1100, 1600, 'rgba(255,90,110,.8)', 8); A(540, 1560, .95, POSE.victory, { glow: 1.5 + p }); [[tr, 540, 760, 1, 1.2], [tr + .3, 260, 620, 2, 1.0], [tr + .5, 820, 580, 3, 1.0]].forEach(([t0, x, y, s2, sc]) => sparks(g, x, y, t - t0, { seed: s2, scale: sc, n: 80, life: 1.2 }));
  },
};
const SC = [];
function scenes() {
  const T = [0, w('and', 2), w('you', 4.3), w('stop'), w('hacks'), w('fall'), w('stronger'), w('smarter'), w('more', 14.5), w('read'), w('put'), w('and', 21), w('obsession'), w('pour'), w('and', 30.8), DUR];
  const N = ['hook', 'extra', 'tree', 'shortcut', 'hacks', 'process', 'stronger', 'smarter', 'daily', 'books', 'night', 'quits', 'fuel', 'evolve', 'reality'];
  N.forEach((n, i) => SC.push([n, T[i], T[i + 1]])); RIT = [w('transform') - .3, w('transform') + .3];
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
