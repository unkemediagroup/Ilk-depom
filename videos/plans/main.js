// "Stop Telling People Your Plans" — every line its own literal image. AYAZ, red (kor) only. Voice by the creator, no music. 1080×1920, 30 fps.
import { drawNeon as ayaz, POSE, mixPose, sparks, emberGround } from './neon.js';
const W = 1080, H = 1920, DUR = 33.8; window.DUR = DUR;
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
const KEY = /plans|brain|dopamine|achieved|fake|accomplishment|kills|hunger|work|worse|win|secretly|hope|fail|better|inaction|ambitions|locked|closed|doors|dark|mistakes|private|refine|craft|audience|success|shock|undeniable|hard|silence|achievements|noise/i;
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
const PL = {
  whisper: { ...POSE.stand, lean: .25, head: .3, a1: -1.4, a2: -1.2, f1: -.2, f2: -.3 },
  listen: { ...POSE.stand, lean: -.1, head: -.2, a1: .4, a2: -.2, f1: .5, f2: -.3 },
  cross: { ...POSE.stand, head: .1, a1: .7, a2: -1.2, f1: .7, f2: -1.2 },
  plant: { ...POSE.kneel, lean: .6, head: .6, a1: -.6, a2: -.1 },
  bench: { ...POSE.stand, lean: .35, head: .6, a1: -1.1, a2: -.4, f1: -1.0, f2: -.5 },
  toss: { ...POSE.stand, lean: .1, head: .2, a1: -1.6, a2: .2, f1: -.3, f2: -.3 },
  wheel: { ...POSE.sitTall, lean: .45, head: .5, a1: -1.0, a2: -.4, f1: -1.0, f2: -.5, y: 150 },
  row: { ...POSE.sitTall, lean: .2, head: .1, a1: -1.4, a2: -.2, f1: -1.3, f2: -.3, y: 150 },
  rowB: { ...POSE.sitTall, lean: -.35, head: -.1, a1: -.6, a2: -1.2, f1: -.5, f2: -1.3, y: 150 },
  hammock: { lean: -1.35, head: -.2, a1: -2.8, a2: -.5, f1: -2.9, f2: -.5, q1: -1.5, k1: .1, q2: -1.4, k2: .2 },
};
let RIT = [0, 0];
const F = {
  hook(t, a, b) {          // HOOK: frame one — a grey man leans right in; he whispers his big plan — it flies out as a glowing blueprint straight into the grey ear
    bg(t, .3); flash(t, 0, .12, '255,42,60', .55); cam(540, 1150, lerp(1.4, 1.1, eo(seg(t, 0, 1))), 0, ...shake(t, .05, 18, .4)); floor();
    A(360, 1560, .95, PL.whisper, { glow: 1.3 }); grey(lerp(900, 760, eo(seg(t, 0, .5))), 1560, .95, { ...POSE.stand, lean: -.35, head: -.2 }, 1, true);
    const q = seg(t, a + .4, a + 1.6), px = lerp(470, 720, q), py = 900 - Math.sin(q * Math.PI) * 160; if (q < 1) { g.save(); g.translate(px, py); g.rotate(q * 6); neon(c => { c.rect(-60, -40, 120, 80); c.moveTo(-40, -10); c.lineTo(40, -10); c.moveTo(-40, 10); c.lineTo(20, 10); }, '#7ab0e0', 4, 20, '#0a1a2a'); g.restore(); }
    label('BIG PLANS', 560, 640, 80, '#7ab0e0', back(seg(t, w('plans') - .1, w('plans') + .2)));
  },
  dopamine(t, a, b) {      // your brain releases dopamine as if you'd already won: inside a head outline, fireworks pop and a fake trophy glows — ACHIEVED ✓
    bg(t, .2); cam(540, 1050, 1.0); headOutline(480, 1100, 2.2, '#ff2a3c', 'rgba(20,4,8,.6)');
    g.save(); g.beginPath(); g.arc(500, 900, 330, 0, 7); g.clip(); for (let i = 0; i < 3; i++) sparks(g, 380 + i * 140, 820 + (i % 2) * 120, ((t - a) * .9 + i * .33) % 1.2, { seed: i + 3, scale: .6, n: 40, life: 1.1 });
    const tr = back(seg(t, w('achieved') - .3, w('achieved'))); g.save(); g.translate(500, 920); g.scale(tr, tr); neon(c => { c.moveTo(-70, -100); c.lineTo(70, -100); c.quadraticCurveTo(70, 20, 0, 30); c.quadraticCurveTo(-70, 20, -70, -100); c.moveTo(0, 30); c.lineTo(0, 80); c.moveTo(-50, 80); c.lineTo(50, 80); }, '#ffd77a', 5, 30, 'rgba(255,215,122,.2)'); g.restore(); g.restore();
    label('DOPAMINE', 500, 600, 64, '#ffd77a'); if (t > w('achieved')) label('ACHIEVED ✓', 500, 1330, 64, '#ffd77a', back(seg(t, w('achieved'), w('achieved') + .2)));
  },
  medal(t, a, b) {         // that fake accomplishment kills your hunger: a cardboard medal hangs on his chest — the fire in his belly shrinks to a dying ember
    const u = eo(seg(t, w('kills') - .3, w('work') + .2)); bg(t, .25 - .1 * u); cam(540, 1200, 1.25); floor(); const k = A(540, 1560, .95, POSE.stand, { glow: 1.3 - .5 * u }), cx = 540 + (k.shoulder[0] + k.hip[0]) / 2 * .95 + 20, cy = 1560 + (k.shoulder[1] * .4 + k.hip[1] * .6) * .95;
    neon(c => { c.moveTo(cx - 40, cy - 220); c.lineTo(cx, cy - 120); c.lineTo(cx + 40, cy - 220); }, '#b8a080', 3, 0); neon(c => { c.arc(cx, cy - 90, 34, 0, 7); }, '#b8a080', 4, 4, '#5a4a30'); label('FAKE', cx, cy - 90, 20, '#2a2010');
    const h = 120 * (1 - u) + 10; for (let i = 0; i < 4; i++) neon(c => { c.moveTo(cx - 20 + i * 12, cy + 40); c.quadraticCurveTo(cx + Math.sin(t * 9 + i) * 20, cy + 40 - h * .5, cx - 10 + i * 6, cy + 40 - h); }, i % 2 ? '#ff9a4a' : RED, 4, 24, null, .4 + .6 * (1 - u)); label('HUNGER', cx + 230, cy + 20, 50, RED, 1 - u * .7);
  },
  crossed(t, a, b) {       // most people listening don't want you to win: grey listeners nod and smile — behind their backs, their fingers are crossed
    const rv = eo(seg(t, a + 1.2, a + 1.8)); bg(t, .2); cam(lerp(540, 600, rv), 1250, 1.05); floor(); A(220, 1560, .85, PL.whisper, { glow: 1.1 });
    [520, 720, 920].forEach((x, i) => { grey(x, 1560, .75, { ...PL.cross, head: .1 * Math.sin(t * 6 + i) }, 1, true); if (rv > 0) { neon(c => { c.moveTo(x + 50, 1300); c.lineTo(x + 80, 1240); c.moveTo(x + 62, 1302); c.lineTo(x + 66, 1236); }, RED, 5, 20, null, rv); } });
    if (rv > 0) label('✗', 920, 950, 90, RED, rv); label('WIN?', 720, 900, 80, GREY, rv);
  },
  peel(t, a, b) {          // they secretly hope you fail: a grey hand slips a banana peel onto the path right in front of him
    const pl = a + .5; bg(t, .2); cam(540, 1250, 1.05); floor(); A(lerp(150, 330, seg(t, a, b)), 1560, .9, walk(t), { glow: 1.2 });
    const px = lerp(900, 640, eo(seg(t, a, pl))); neon(c => { c.moveTo(px - 50, 1555); c.quadraticCurveTo(px, 1520, px + 50, 1555); c.moveTo(px, 1530); c.lineTo(px - 30, 1500); c.moveTo(px, 1530); c.lineTo(px + 34, 1502); }, '#ffd77a', 5, 14); if (t < pl + .2) neon(c => { c.moveTo(1200, 1450); c.lineTo(px + 40, 1530); }, '#6a6a76', 14, 0);
    grey(980, 1560, .75, { ...POSE.stand, lean: .3, head: .4 }, 1, true); label('FAIL', 640, 1380, 60, GREY, seg(t, w('fail') - .1, w('fail') + .2));
  },
  hammock(t, a, b) {       // so they feel better about their own inaction: the grey man sways smugly in a hammock, doing nothing
    bg(t, .15); cam(540, 1250, 1.05); floor(); const sw = Math.sin(t * 2) * 30;
    neon(c => { c.moveTo(160, 1560); c.lineTo(160, 1100); c.moveTo(920, 1560); c.lineTo(920, 1100); c.moveTo(160, 1150); c.quadraticCurveTo(540 + sw, 1500, 920, 1150); }, '#9a9aa6', 5, 0); g.save(); g.translate(540 + sw, 1300); g.rotate(-Math.PI / 2 + .1); grey(0, 0, .7, PL.hammock, 1); g.restore();
    label('Z z', 700, 1050 - ((t - a) * 80) % 120, 60, '#6a6a76'); label('INACTION', 540, 820, 80, GREY);
  },
  seed(t, a, b) {          // keep your ambitions locked behind closed doors: he buries a glowing seed deep in dark soil — the ground closes over it
    const cv = eo(seg(t, w('closed') - .3, w('doors') + .2)); bg(t, .2); cam(540, 1300, 1.1); floor(1400);
    g.fillStyle = '#0d0a08'; g.fillRect(-200, 1402, 1500, 700); for (let i = 0; i < 30; i++) { g.fillStyle = 'rgba(90,70,50,.5)'; g.fillRect(hash(i) * 1080, 1420 + hash(i + 2) * 500, 6, 6); }
    neon(c => { c.ellipse(540, 1620, 30, 20, 0, 0, 7); }, RED, 3, 30, 'rgba(255,42,60,.7)'); neon(c => { c.moveTo(480, 1402); c.lineTo(540, 1560 - 160 * cv); c.lineTo(600, 1402); }, '#5a4a3a', 4, 0, cv > 0 ? '#0d0a08' : null);
    A(380, 1400, .85, PL.plant, { glow: 1.1 }); label('AMBITIONS', 540, 1760, 50, RED);
  },
  dark(t, a, b) {          // work in the dark: a pitch-black workshop — only his visor's beam lights the bench in front of him
    bg(t, .05); cam(560, 1250, 1.15); floor(); A(380, 1560, .95, PL.bench, { glow: 1.0 });
    g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = 'rgba(255,215,122,.12)'; g.beginPath(); g.moveTo(470, 1020); g.lineTo(900, 1300); g.lineTo(700, 1420); g.fill(); g.restore();
    neon(c => { c.rect(560, 1300, 380, 30); c.moveTo(600, 1330); c.lineTo(600, 1560); c.moveTo(900, 1330); c.lineTo(900, 1560); }, '#8a8a96', 4, 0); neon(c => { c.rect(680, 1250, 120, 50); }, RED, 3, 14, '#2a0a10');
  },
  mistakes(t, a, b) {      // make your mistakes in private: crumpled drafts fly into a bin one after another — he grabs a fresh sheet
    bg(t, .2); cam(540, 1250, 1.05); floor(); A(300, 1560, .9, mixPose(PL.bench, PL.toss, .5 + .5 * Math.sin((t - a) * 9)), { glow: 1.2 });
    neon(c => { c.moveTo(720, 1400); c.lineTo(740, 1560); c.lineTo(860, 1560); c.lineTo(880, 1400); c.closePath(); }, '#8a8a96', 4, 0, '#16161c');
    for (let i = 0; i < 3; i++) { const q = ((t - a) * 1.4 + i / 3) % 1, x = lerp(420, 800, q), y = 1200 - Math.sin(q * Math.PI) * 250 + q * 200; neon(c => { c.arc(x, y, 26, 0, 7); c.moveTo(x - 15, y - 8); c.lineTo(x + 12, y + 10); }, '#d8d8e4', 3, 0, '#c8c8d2'); }
  },
  wheel(t, a, b) {         // refine your craft without an audience: at a potter's wheel he shapes a glowing vase — the seats behind him all empty
    bg(t, .25); cam(540, 1250, 1.05); floor(); for (let r = 0; r < 3; r++) for (let i = 0; i < 6; i++) neon(c => { c.rect(80 + i * 160, 820 + r * 90, 120, 50); }, '#2a2a33', 2, 0, '#0b0b10'); label('0 AUDIENCE', 540, 760, 50, GREY);
    neon(c => { c.ellipse(720, 1440, 160, 30, 0, 0, 7); c.rect(700, 1440, 40, 120); }, '#8a8a96', 4, 0, '#16161c'); const u = seg(t, a, b), wv = 40 * Math.sin(t * 12);
    neon(c => { c.moveTo(660, 1440); c.quadraticCurveTo(620 - 40 * u, 1360, 680 + wv * .1, 1260 - 60 * u); c.lineTo(760 - wv * .1, 1260 - 60 * u); c.quadraticCurveTo(820 + 40 * u, 1360, 780, 1440); c.closePath(); }, RED, 4, 30, 'rgba(255,42,60,.35)');
    A(330, 1560, .85, PL.wheel, { glow: 1.2 });
  },
  shock(t, a, b) {         // let your success shock them: a curtain drops — behind it his vase has become a towering red monument; the grey crowd's jaws drop
    const dr = w('shock') - .1, u = ei(seg(t, dr, dr + .4)); bg(t, .25 + .6 * u, 540, 900); cam(540, 1200, 1.0, 0, ...shake(t, dr + .4, 20)); floor();
    neon(c => { c.moveTo(400, 1560); c.quadraticCurveTo(300, 1200, 470, 700); c.lineTo(610, 700); c.quadraticCurveTo(780, 1200, 680, 1560); c.closePath(); }, RED, 6, 50, 'rgba(255,42,60,.35)');
    if (u < 1) neon(c => { c.rect(240, 600 + 1000 * u, 600, 960); }, '#8a8a96', 4, 0, '#1a1a20');
    for (let i = 0; i < 4; i++) grey(100 + i * 70 + (i > 1 ? 720 : 0), 1700, .55, u > 0 ? { ...POSE.stand, lean: -.25, head: -.5, a1: -2.5, a2: -.3 } : POSE.stand, 1, i > 1);
  },
  row(t, a, b) {           // work hard in silence: alone at night he rows across black water, stroke after steady stroke
    bg(t, .15); cam(540, 1300, 1.1); const ph = .5 + .5 * Math.sin((t - a) * 4); neon(c => { c.moveTo(-200, 1500); c.lineTo(1300, 1500); }, '#6a6a76', 3, 0);
    for (let i = 0; i < 6; i++) line(((i * 260 - (t - a) * 200) % 1400 + 1400) % 1400 - 160, 1540 + i * 30, ((i * 260 - (t - a) * 200) % 1400 + 1400) % 1400 - 60, 1540 + i * 30, 'rgba(150,150,170,.3)', 3);
    neon(c => { c.moveTo(300, 1480); c.lineTo(820, 1480); c.lineTo(760, 1540); c.lineTo(360, 1540); c.closePath(); }, '#8a8a96', 4, 0, '#16161c'); const k = A(540, 1480, .8, mixPose(PL.row, PL.rowB, ph), { glow: 1.2 }), [hx, hy] = hand(k, 540, 1480, .8);
    neon(c => { c.moveTo(hx, hy); c.lineTo(hx - 300 + 200 * ph, 1580); }, '#c8b080', 5, 0); neon(c => { c.arc(860, 700, 50, 0, 7); }, '#d8d8e4', 3, 20, 'rgba(220,220,235,.12)');
  },
  noise(t, a, b) {         // let your achievements make all the noise: the monument blasts rings of light into the sky, the hourglass turns, sparks erupt
    const nz = w('noise') - .2; bg(t, .8, 540, 900); cam(540, 1200, lerp(1.0, .9, seg(t, a, b)), 0, ...shake(t, w('achievements'), 20)); floor();
    neon(c => { c.moveTo(400, 1560); c.quadraticCurveTo(300, 1200, 470, 700); c.lineTo(610, 700); c.quadraticCurveTo(780, 1200, 680, 1560); c.closePath(); }, RED, 6, 60, 'rgba(255,42,60,.4)');
    for (let r = 0; r < 4; r++) { const ph = ((t - a) * 1.2 + r / 4) % 1; neon(c => { c.arc(540, 700, 80 + ph * 700, 0, 7); }, RED, 5, 30, null, 1 - ph); } A(860, 1560, .8, Q.cross, { glow: 1.6 });
    [[w('achievements'), 540, 620, 1, 1.3], [nz, 260, 520, 2, 1.0], [nz + .2, 820, 480, 3, 1.0]].forEach(([t0, x, y, s2, sc]) => sparks(g, x, y, t - t0, { seed: s2, scale: sc, n: 90, life: 1.2 }));
  },
};
const SC = [];
function scenes() {
  const T = [0, w('your', 2), w('that'), w('worse'), w('they', 14), w('so', 15.4), w('keep'), w('work', 21), w('make'), w('and', 23.7), w('let'), w('work', 28), w('and', 30.3), DUR];
  const N = ['hook', 'dopamine', 'medal', 'crossed', 'peel', 'hammock', 'seed', 'dark', 'mistakes', 'wheel', 'shock', 'row', 'noise'];
  N.forEach((n, i) => SC.push([n, T[i], T[i + 1]])); RIT = [w('achievements') - .1, w('achievements') + .5];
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
