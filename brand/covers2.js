// ---- HQ series covers (videos 1–20), one fresh metaphor each ----
const GY = 1600;
const fitSize = (g, t, size, maxW) => { g.font = `${size}px Anton`; const w = g.measureText(t).width; return w > maxW ? size * maxW / w : size; };
// title lines: [text, size, colour or 'band'], stacked from y0
function title(g, lines, y0 = 200) {
  let y = y0;
  for (const [t, size0, col] of lines) {
    const band = col === 'band', size = fitSize(g, t, size0, band ? 900 : 1000);
    y += size * .5;
    if (band) { g.font = `${size}px Anton`; const w = g.measureText(t).width + 90; g.save(); g.translate(540, y); g.rotate(-.03); g.fillStyle = RED; g.shadowColor = RED; g.shadowBlur = 40; g.fillRect(-w / 2, -size * .56, w, size * 1.12); g.restore(); text(g, t, 540, y, size, '#0a0000', 0, -.03); }
    else text(g, t, 540, y, size, col, col === RED ? 46 : col === GOLD ? 30 : 16, -.03);
    y += size * .5 + (band ? 26 : 14);
  }
}
function base(g, cx = 540, cy = 1150, a = .45, R = 850) { g.fillStyle = '#040406'; g.fillRect(0, 0, 1080, 1920); const r = g.createRadialGradient(cx, cy, 0, cx, cy, R); r.addColorStop(0, `rgba(255,40,60,${a})`); r.addColorStop(1, 'rgba(255,40,60,0)'); g.fillStyle = r; g.fillRect(0, 0, 1080, 1920); }
function floor(g, y = GY, a = .3) { g.strokeStyle = `rgba(255,255,255,${a})`; g.lineWidth = 3; g.beginPath(); g.moveTo(0, y); g.lineTo(1080, y); g.stroke(); }
const grey = (g, x, y, s, p, fl = false, a = 1) => { g.save(); g.globalAlpha = a; const k = ayaz(g, x, y, s, p, { col: CROWD, glow: .4, flip: fl }); g.restore(); return k; };
const hero = (g, x, y, s, p, o = {}) => { if (o.ground !== false) emberGround(g, x, y, s, 1, { mode: 'kor' }); return ayaz(g, x, y, s, p, { t: 1, mode: 'kor', glow: 1.7, wind: .6, ...o }); };
const W = (x, y, s, pt, fl) => [x + (fl ? -1 : 1) * pt[0] * s, y + pt[1] * s];   // skeleton point → world
const sk = (p, s, fl) => ayaz(document.createElement('canvas').getContext('2d'), 0, 0, s, p, { t: 1 });
function neonLine(g, pts, col = RED, w = 6, blur = 24, close = false) { g.save(); g.strokeStyle = col; g.lineWidth = w; g.shadowColor = col; g.shadowBlur = blur; g.lineJoin = g.lineCap = 'round'; g.beginPath(); pts.forEach(([x, y], i) => g[i ? 'lineTo' : 'moveTo'](x, y)); if (close) g.closePath(); g.stroke(); g.restore(); }
function bolt(g, x0, y0, x1, y1, seed, col = RED, w = 6) { const pts = [[x0, y0]]; for (let i = 1; i < 9; i++) { const u = i / 9; pts.push([x0 + (x1 - x0) * u + (hash(seed + i) - .5) * 90, y0 + (y1 - y0) * u + (hash(seed + i + 40) - .5) * 40]); } pts.push([x1, y1]); neonLine(g, pts, col, w, 30); neonLine(g, pts, '#fff', w * .3, 0); }
function bubble(g, x, y, w, h, t, col = '#8a8a96', tail = 1) { g.save(); g.fillStyle = 'rgba(20,20,26,.95)'; g.strokeStyle = col; g.lineWidth = 5; g.beginPath(); g.roundRect(x - w / 2, y - h / 2, w, h, 24); g.moveTo(x - 20 * tail, y + h / 2); g.lineTo(x - 50 * tail, y + h / 2 + 40); g.lineTo(x + 10 * tail, y + h / 2); g.fill(); g.stroke(); g.restore(); text(g, t, x, y + 2, h * .55, col === RED ? RED : '#9a9aa6', 0, 0); }
const C = {};

// 1 — Disappear for 6 months: he walks into the dark and dissolves into embers; a giant faint 6 behind
C[1] = g => { base(g, 420, 1200, .4);
  g.save(); g.font = '1300px Anton'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.strokeStyle = 'rgba(255,42,60,.22)'; g.lineWidth = 10; g.strokeText('6', 560, 1150); g.restore();
  floor(g); const o = document.createElement('canvas'); o.width = 1080; o.height = 1920; const q = o.getContext('2d');
  emberGround(q, 470, GY, 1.05, 1, { mode: 'kor' }); ayaz(q, 470, GY, 1.05, mixPose(POSE.walkA, POSE.walkB, .3), { t: 1, mode: 'kor', glow: 1.7, wind: .8 });
  q.globalCompositeOperation = 'destination-in'; const m = q.createLinearGradient(380, 0, 640, 0); m.addColorStop(0, 'rgba(0,0,0,1)'); m.addColorStop(.45, 'rgba(0,0,0,1)'); m.addColorStop(1, 'rgba(0,0,0,0)'); q.fillStyle = m; q.fillRect(0, 0, 1080, 1920); g.drawImage(o, 0, 0);
  for (let i = 0; i < 260; i++) { const u = hash(i + 3), x = 500 + u * 520, y = 1020 + hash(i + 77) * 580 - u * 160, s = 4 + 9 * hash(i + 5) * (1 - u * .6); g.fillStyle = hash(i + 8) > .75 ? `rgba(255,184,31,${.85 - u * .7})` : `rgba(255,42,60,${.95 - u * .8})`; g.save(); g.translate(x, y); g.rotate(.8); g.fillRect(-s / 2, -s / 2, s, s); g.restore(); }
  vignette(g); title(g, [['DISAPPEAR', 220, RED], ['FOR 6 MONTHS', 130, WHITE], ['AND REBUILD', 120, 'band']]); };

// 2 — Silence: a crowd buried in noise bubbles, he stands silent in a ring of red light
C[2] = g => { base(g, 540, 1250, .5); floor(g);
  [[130, .62, false], [300, .58, false], [780, .58, true], [950, .62, true]].forEach(([x, s, fl], i) => grey(g, x, GY, s, { ...POSE.stand, lean: .15, head: -.1, a1: -1.2 + i * .1, a2: -.8 }, fl));
  [[150, 1060, 'BLA'], [330, 900, 'BLA BLA'], [760, 900, 'LOOK!'], [930, 1060, 'ME!'], [120, 840, '...'], [960, 820, '?!']].forEach(([x, y, t], i) => bubble(g, x, y, 60 + t.length * 30, 90, t, '#8a8a96', x < 540 ? 1 : -1));
  g.save(); g.strokeStyle = 'rgba(255,42,60,.75)'; g.lineWidth = 5; g.shadowColor = RED; g.shadowBlur = 30; g.beginPath(); g.ellipse(540, GY, 210, 44, 0, 0, 7); g.stroke(); g.beginPath(); g.arc(540, 1260, 330, Math.PI * 1.05, Math.PI * 1.95); g.stroke(); g.restore();
  hero(g, 540, GY, 1.0, POSE.hero, { wind: .4 }); embers(g, 40, 202, 700, 1700); vignette(g);
  title(g, [['WHY SILENCE', 150, WHITE], ['MAKES YOU', 110, WHITE], ['DANGEROUS', 150, 'band']]); };

// 3 — Too nice: a red doormat stamped with grey footprints; he steps off it and raises a stopping palm
C[3] = g => { base(g, 640, 1200, .42); floor(g);
  g.save(); g.translate(330, GY + 40); g.fillStyle = 'rgba(60,10,16,.95)'; g.strokeStyle = RED; g.lineWidth = 6; g.shadowColor = RED; g.shadowBlur = 20; g.beginPath(); g.moveTo(-250, 60); g.lineTo(250, 60); g.lineTo(190, -40); g.lineTo(-190, -40); g.closePath(); g.fill(); g.stroke(); g.restore();
  text(g, 'WELCOME', 330, GY + 50, 56, '#ff8a96', 0, 0);
  for (let i = 0; i < 6; i++) { g.fillStyle = 'rgba(150,150,165,.8)'; g.beginPath(); g.ellipse(170 + i * 62, GY + 12 + (i % 2) * 52, 15, 26, -.2, 0, 7); g.fill(); }
  grey(g, 120, GY, .7, mixPose(POSE.walkA, POSE.walkB, .6), false, .9); grey(g, 280, GY, .62, mixPose(POSE.walkA, POSE.walkB, .2), false, .7);
  hero(g, 720, GY, 1.05, { ...POSE.hero, lean: -.04, a1: .2, f1: -1.5, f2: -.9 }, { flip: true });
  embers(g, 40, 303, 700, 1700); vignette(g);
  title(g, [['THE DARK SIDE', 150, WHITE], ['OF BEING', 100, WHITE], ['TOO NICE', 170, 'band']]); };

// 4 — Detach: puppet strings from a grey control bar, cut — the loose ends fall away in sparks
C[4] = g => { base(g, 540, 1150, .42); floor(g);
  const s = 1.05, p = { ...POSE.hero, a1: -.5, a2: -.3, f1: .5, f2: -.2 }, k = sk(p, s);
  g.strokeStyle = '#6a6a76'; g.lineWidth = 16; g.lineCap = 'round'; g.beginPath(); g.moveTo(300, 760); g.lineTo(780, 760); g.moveTo(540, 700); g.lineTo(540, 820); g.stroke();
  const pts = [k.head, k.A1.wr, k.A2.wr, k.L1.ank].map(pt => W(540, GY, s, pt));
  const tops = [[540, 815], [320, 760], [760, 760], [700, 760]];
  pts.forEach(([x, y], i) => { const [tx, ty] = tops[i], cy = ty + (y - ty) * .5; g.strokeStyle = 'rgba(200,200,215,.7)'; g.lineWidth = 3; g.beginPath(); g.moveTo(tx, ty); g.lineTo(tx + (x - tx) * .42, cy - 30); g.stroke(); g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + (i % 2 ? 40 : -40), (y + cy) / 2, tx + (x - tx) * .55, cy + 40); g.stroke(); sparks(g, tx + (x - tx) * .48, cy, .25, { seed: 40 + i, scale: .7, n: 40, life: 1.3 }); });
  hero(g, 540, GY, s, p, { wind: .7 }); embers(g, 40, 404, 700, 1700); vignette(g);
  title(g, [['HOW TO', 110, WHITE], ['DETACH', 230, RED], ['FROM EVERYTHING', 120, 'band']]); };

// 5 — Comfort zone: a cosy grey ring with a sleeper in an armchair; he strides out over its edge
C[5] = g => { base(g, 760, 1150, .45); floor(g);
  g.save(); g.setLineDash([22, 16]); g.strokeStyle = 'rgba(190,195,215,.6)'; g.lineWidth = 6; g.beginPath(); g.ellipse(330, GY, 300, 70, 0, 0, 7); g.stroke(); g.restore();
  g.fillStyle = 'rgba(120,120,135,.08)'; g.beginPath(); g.ellipse(330, GY, 300, 70, 0, 0, 7); g.fill();
  g.fillStyle = '#1c1c24'; g.strokeStyle = '#6a6a76'; g.lineWidth = 6; g.beginPath(); g.roundRect(170, 1330, 70, 270, 20); g.roundRect(180, 1480, 260, 70, 14); g.roundRect(400, 1430, 60, 170, 16); g.fill(); g.stroke();
  grey(g, 300, 1520, .62, { ...POSE.sitTall, lean: -.45, head: .5, a1: .3, a2: -.2, f1: .2, f2: -.3, q1: -1.4, k1: 1.1, q2: -1.3, k2: 1.0 });
  text(g, 'z', 330, 1180, 60, '#8a8a96', 0, 0); text(g, 'Z', 370, 1110, 80, '#8a8a96', 0, 0);
  hero(g, 760, GY, 1.05, mixPose(POSE.walkA, POSE.hero, .2), { wind: .8 }); embers(g, 50, 505, 700, 1700); vignette(g);
  title(g, [['YOUR COMFORT ZONE', 120, WHITE], ['WILL KILL', 200, RED], ['YOUR DREAMS', 130, 'band']]); };

// 6 — Master your emotions: a red storm crashes in, bends around his open palm and stops
C[6] = g => { base(g, 540, 1100, .5);
  for (let i = 0; i < 9; i++) { const a = -Math.PI * (.12 + i * .1), r0 = 900, x0 = 540 + Math.cos(a) * r0 * .7, y0 = 1150 + Math.sin(a) * r0; bolt(g, x0, Math.max(700, y0), 540 + Math.cos(a) * 260, 1150 + Math.sin(a) * 260 * .8, i * 17, i % 3 ? RED : GOLD, 5); }
  g.save(); g.strokeStyle = 'rgba(255,184,31,.6)'; g.lineWidth = 4; g.shadowColor = GOLD; g.shadowBlur = 30; g.beginPath(); g.arc(540, 1240, 270, Math.PI * 1.0, Math.PI * 2.0); g.stroke(); g.restore();
  floor(g); hero(g, 540, GY, 1.05, { ...POSE.hero, f1: -2.6, f2: -.2, head: -.1 }, { wind: .9 });
  embers(g, 50, 606, 700, 1700); vignette(g);
  title(g, [['MASTER YOUR', 140, WHITE], ['EMOTIONS', 220, RED], ['OR THEY MASTER YOU', 100, 'band']]); };

// 7 — Stop telling people your plans: grey ears lean in, he keeps the blueprint rolled and locked
C[7] = g => { base(g, 700, 1200, .42); floor(g);
  [[110, .64], [250, .6]].forEach(([x, s], i) => grey(g, x, GY, s, { ...POSE.stand, lean: .45, head: .2, a1: -.6, a2: -1.2 }));
  bubble(g, 170, 1060, 120, 90, '?', '#8a8a96'); bubble(g, 330, 960, 230, 90, 'WHAT\'S NEXT?', '#8a8a96');
  // the rolled blueprint under his arm, sealed with a red lock
  const s = 1.05, p = { ...POSE.hero, a1: -.25, a2: -1.5 }, k = sk(p, s), [hx, hy] = W(720, GY, s, k.A1.wr, true);
  hero(g, 720, GY, s, p, { flip: true, wind: .5 });
  g.save(); g.translate(hx + 10, hy - 10); g.rotate(-.35); g.fillStyle = '#123'; g.strokeStyle = '#6fb1ff'; g.lineWidth = 5; g.fillRect(-150, -30, 300, 60); g.strokeRect(-150, -30, 300, 60); for (let i = -120; i < 150; i += 40) { g.beginPath(); g.moveTo(i, -30); g.lineTo(i, 30); g.globalAlpha = .4; g.stroke(); g.globalAlpha = 1; }
  g.fillStyle = RED; g.shadowColor = RED; g.shadowBlur = 30; g.fillRect(-28, -10, 56, 50); g.lineWidth = 9; g.strokeStyle = RED; g.beginPath(); g.arc(0, -10, 19, Math.PI, 0); g.stroke(); g.restore();
  embers(g, 40, 707, 700, 1700); vignette(g);
  title(g, [['STOP TELLING', 150, WHITE], ['PEOPLE', 130, WHITE], ['YOUR PLANS', 170, 'band']]); };

// 8 — The lonely path: one red road into the dark; the crowd laughs under a streetlight off to the side
C[8] = g => { g.fillStyle = '#040406'; g.fillRect(0, 0, 1080, 1920);
  const hz = 1000; g.fillStyle = 'rgba(255,40,60,.12)'; g.beginPath(); g.moveTo(520, hz); g.lineTo(560, hz); g.lineTo(980, 1920); g.lineTo(100, 1920); g.fill();
  neonLine(g, [[528, hz], [180, 1920]], RED, 6); neonLine(g, [[552, hz], [900, 1920]], RED, 6);
  for (let i = 0; i < 9; i++) { const u = Math.pow(i / 9, 1.8), y = hz + u * 920; g.fillStyle = `rgba(255,184,31,${.3 + u * .6})`; g.fillRect(538 + 0 * u, y, 4 + 10 * u, 16 + 60 * u); }
  const r = g.createRadialGradient(540, hz, 0, 540, hz, 300); r.addColorStop(0, 'rgba(255,60,80,.6)'); r.addColorStop(1, 'rgba(255,60,80,0)'); g.fillStyle = r; g.fillRect(0, 600, 1080, 800);
  g.strokeStyle = '#4a4a55'; g.lineWidth = 10; g.beginPath(); g.moveTo(80, 1700); g.lineTo(80, 1150); g.lineTo(170, 1150); g.stroke(); g.fillStyle = 'rgba(200,200,220,.14)'; g.beginPath(); g.moveTo(150, 1160); g.lineTo(190, 1160); g.lineTo(300, 1700); g.lineTo(20, 1700); g.fill();
  [[60, false], [150, true], [230, true]].forEach(([x, fl], i) => grey(g, x, 1700, .42, { ...POSE.stand, lean: -.15, head: -.35, a1: -.5, a2: -1.6 }, fl, .85));
  hero(g, 600, 1780, .95, mixPose(POSE.walkA, POSE.walkB, .45), { wind: .7 }); embers(g, 30, 808, 900, 1800); vignette(g);
  title(g, [['THE LONELY', 150, WHITE], ['PATH', 240, RED], ['TO SUCCESS', 140, 'band']]); };

// 9 — 3 habits: three grey idols (phone, bed, clock) on pedestals — he has kicked the first one over
C[9] = g => { base(g, 540, 1250, .45);
  g.save(); g.font = '900px Anton'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.strokeStyle = 'rgba(255,42,60,.2)'; g.lineWidth = 10; g.strokeText('3', 540, 1050); g.restore();
  floor(g); const ped = x => { g.fillStyle = '#16161c'; g.strokeStyle = '#5a5a66'; g.lineWidth = 5; g.fillRect(x - 80, 1430, 160, 170); g.strokeRect(x - 80, 1430, 160, 170); };
  ped(560); ped(860); g.strokeStyle = '#8a8a96'; g.lineWidth = 7;
  g.strokeRect(500, 1310, 120, 90); g.beginPath(); g.moveTo(500, 1400); g.lineTo(480, 1420); g.moveTo(620, 1400); g.lineTo(640, 1420); g.stroke(); text(g, 'BED', 560, 1356, 40, '#8a8a96', 0, 0);
  g.beginPath(); g.arc(860, 1340, 70, 0, 7); g.moveTo(860, 1340); g.lineTo(860, 1290); g.moveTo(860, 1340); g.lineTo(895, 1360); g.stroke();
  const X = (x, y) => neonLine(g, [[x - 60, y - 60], [x + 60, y + 60]], RED, 10) || neonLine(g, [[x + 60, y - 60], [x - 60, y + 60]], RED, 10); X(560, 1355); X(860, 1340);
  // the phone, kicked off its pedestal, mid-air and cracked
  g.save(); g.translate(330, 1130); g.rotate(-.6); g.fillStyle = '#16161c'; g.strokeStyle = '#8a8a96'; g.lineWidth = 7; g.beginPath(); g.roundRect(-45, -85, 90, 170, 14); g.fill(); g.stroke(); neonLine(g, [[-30, -60], [5, -5], [-10, 20], [30, 70]], RED, 5); g.restore();
  sparks(g, 300, 1180, .2, { seed: 9, scale: .9, n: 60, life: 1.3 });
  hero(g, 210, GY, 1.0, { ...POSE.hero, lean: -.12, q2: -1.3, k2: .1, a1: .5, f1: -.8 }); embers(g, 40, 909, 700, 1700); vignette(g);
  title(g, [['3 HABITS', 210, RED], ['DESTROYING', 140, WHITE], ['YOUR POTENTIAL', 120, 'band']]); };

// 10 — Always feel behind: grey runners on the other lanes far ahead; he sprints his own red lane
C[10] = g => { base(g, 360, 1250, .4);
  for (let i = 0; i < 5; i++) { const y = 1300 + i * 80; g.strokeStyle = i === 3 ? RED : 'rgba(255,255,255,.22)'; g.lineWidth = i === 3 ? 6 : 3; if (i === 3) { g.shadowColor = RED; g.shadowBlur = 20; } g.beginPath(); g.moveTo(0, y); g.lineTo(1080, y); g.stroke(); g.shadowBlur = 0; }
  [[860, 1300, .38], [960, 1380, .4], [760, 1460, .42]].forEach(([x, y, s], i) => grey(g, x, y, s, i % 2 ? POSE.runA : POSE.runB, false, .75));
  for (let i = 0; i < 10; i++) neonLine(g, [[60 - i * 6, 1250 + i * 30], [220 - i * 10, 1250 + i * 30]], `rgba(255,42,60,${.6 - i * .05})`, 4, 10);
  hero(g, 380, 1620, 1.0, POSE.runA, { wind: 1, ground: false }); embers(g, 40, 1010, 900, 1700); vignette(g);
  title(g, [['WHY YOU ALWAYS', 140, WHITE], ['FEEL BEHIND', 200, RED], ['IN LIFE', 120, 'band']]); };

// 11 — Obsessed with growth: tree-ring cross-section glowing behind him, a red sapling of light rising beside
C[11] = g => { base(g, 540, 1150, .35);
  for (let i = 0; i < 11; i++) { g.strokeStyle = `rgba(255,42,60,${.12 + i * .045})`; g.lineWidth = i === 10 ? 6 : 3; g.beginPath(); for (let a = 0; a <= 64; a++) { const an = a / 64 * Math.PI * 2, r = 50 + i * 42 + Math.sin(an * 5 + i) * 6; g[a ? 'lineTo' : 'moveTo'](540 + Math.cos(an) * r, 1130 + Math.sin(an) * r); } g.stroke(); }
  floor(g); const br = (x, y, a, l, d) => { if (d > 6) return; const x2 = x + Math.cos(a) * l, y2 = y + Math.sin(a) * l; neonLine(g, [[x, y], [x2, y2]], d > 4 ? GOLD : RED, 9 - d, 18); br(x2, y2, a - .45, l * .72, d + 1); br(x2, y2, a + .4, l * .72, d + 1); };
  br(830, GY, -Math.PI / 2, 230, 0);
  hero(g, 470, GY, 1.05, { ...POSE.hero, head: -.15, f1: -1.2, f2: -.6 }); embers(g, 50, 1111, 700, 1700); vignette(g);
  title(g, [['BECOME', 120, WHITE], ['OBSESSED', 220, RED], ['WITH YOUR OWN GROWTH', 96, 'band']]); };

// 12 — Pain is the price: kneeling, he holds a cracked boulder overhead — red light leaking from the cracks
C[12] = g => { base(g, 540, 1200, .5); floor(g);
  const s = 1.05, p = { ...POSE.kneel, head: -.25, lean: .05, a1: -2.9, a2: -.35, f1: -3.25, f2: .2 }, k = sk(p, s), [hx, hy] = W(540, GY, s, k.A1.wr);
  hero(g, 540, GY, s, p, { wind: .5 });
  const bx = hx + 10, by = hy - 140; g.save(); g.fillStyle = '#1a1a20'; g.strokeStyle = '#7a7a86'; g.lineWidth = 7; g.beginPath(); for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2, r = 220 * (1 + (hash(i + 4) - .5) * .18); g.lineTo(bx + Math.cos(a) * r * 1.15, by + Math.sin(a) * r * .72); } g.closePath(); g.fill(); g.stroke(); g.restore();
  neonLine(g, [[bx - 140, by - 40], [bx - 60, by - 10], [bx - 20, by + 50], [bx + 60, by + 30], [bx + 150, by + 70]], RED, 6, 30); neonLine(g, [[bx - 20, by + 50], [bx - 10, by + 140]], RED, 5, 30); neonLine(g, [[bx + 60, by + 30], [bx + 80, by - 90]], GOLD, 4, 30);
  sparks(g, 540, GY - 20, .3, { seed: 12, scale: .9, n: 70, life: 1.3 }); embers(g, 50, 1212, 700, 1700); vignette(g);
  title(g, [['PAIN IS', 150, WHITE], ['THE PRICE', 210, RED], ['OF GREATNESS', 140, 'band']]); };

// 13 — Unrecognizable in 90 days: his old grey self in a tall mirror; the glass cracks where he touches it
C[13] = g => { base(g, 300, 1200, .45); floor(g);
  g.fillStyle = '#0c0c12'; g.fillRect(600, 880, 380, 720); g.strokeStyle = '#7a7a86'; g.lineWidth = 14; g.strokeRect(600, 880, 380, 720);
  g.save(); g.beginPath(); g.rect(607, 887, 366, 706); g.clip(); g.fillStyle='rgba(120,120,140,.12)'; g.fillRect(607,887,366,706); ayaz(g, 790, GY, .85, { ...POSE.despair, y: 0, lean: .45, head: .5, a1: .2, a2: -.2, f1: .1, f2: -.3, q1: -.05, k1: .1, q2: .1, k2: .1, armsFront: 0 }, { col: { rim: '#9a9aa8', hot: '#c0c0cc', glow: 'rgba(160,160,180,' }, glow: .6, flip: true }); g.restore();
  for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2, pts = [[640, 1200]]; let x = 640, y = 1200; for (let j = 0; j < 4; j++) { x += Math.cos(a + (hash(i * 7 + j) - .5)) * 70; y += Math.sin(a + (hash(i * 3 + j) - .5)) * 70; pts.push([Math.max(607, x), y]); } neonLine(g, pts, 'rgba(230,230,245,.85)', 3, 10); }
  sparks(g, 640, 1200, .2, { seed: 13, scale: .8, n: 50, life: 1.3 });
  hero(g, 380, GY, 1.05, { ...POSE.hero, lean: .05, f1: -1.65, f2: -.05 }); embers(g, 40, 1313, 700, 1700); vignette(g);
  text(g, 'DAY 1', 790, 940, 54, '#8a8a96', 0, 0); text(g, 'DAY 90', 380, 1000, 64, GOLD, 24, 0);
  title(g, [['HOW TO BECOME', 120, WHITE], ['UNRECOGNIZABLE', 170, RED], ['IN 90 DAYS', 140, 'band']]); };

// 14 — Perfect moment: he leaps straight through a giant clock face, which shatters
C[14] = g => { base(g, 540, 1150, .4);
  const cx = 600, cy = 1150, R = 360; g.save(); g.strokeStyle = '#6a6a76'; g.lineWidth = 14; g.beginPath(); g.arc(cx, cy, R, 0, 7); g.stroke(); for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; g.lineWidth = i % 3 ? 5 : 10; g.beginPath(); g.moveTo(cx + Math.cos(a) * (R - 50), cy + Math.sin(a) * (R - 50)); g.lineTo(cx + Math.cos(a) * (R - 15), cy + Math.sin(a) * (R - 15)); g.stroke(); } g.restore();
  for (let i = 0; i < 26; i++) { const a = hash(i) * 7, r = 120 + hash(i + 5) * 380, x = 460 + Math.cos(a) * r * .8, y = 1150 + Math.sin(a) * r * .8, s = 20 + 40 * hash(i + 2); g.save(); g.translate(x, y); g.rotate(hash(i + 9) * 6); g.fillStyle = 'rgba(40,40,52,.9)'; g.strokeStyle = 'rgba(200,200,215,.7)'; g.lineWidth = 3; g.beginPath(); g.moveTo(-s, -s * .4); g.lineTo(s * .7, -s * .6); g.lineTo(s * .2, s * .8); g.closePath(); g.fill(); g.stroke(); g.restore(); }
  sparks(g, 470, 1150, .25, { seed: 14, scale: 1.1, n: 90, life: 1.3 }); floor(g);
  hero(g, 430, 1440, 1.0, { ...POSE.jump, lean: .35, a1: .9, a2: -1.2, f1: -1.6, f2: -.3, q1: -1.4, k1: 1.9, q2: .5, k2: 1.2, y: 0 }, { ground: false, wind: 1 });
  embers(g, 40, 1414, 700, 1700); vignette(g);
  title(g, [['STOP WAITING FOR', 120, WHITE], ['THE PERFECT', 170, RED], ['MOMENT', 150, 'band']]); };

// 15 — The art of not caring: shouted opinions shatter on a faint dome while he walks on, calm
C[15] = g => { base(g, 540, 1250, .4); floor(g);
  g.save(); g.strokeStyle = 'rgba(255,42,60,.55)'; g.lineWidth = 4; g.shadowColor = RED; g.shadowBlur = 30; g.beginPath(); g.ellipse(560, GY, 300, 560, 0, Math.PI, Math.PI * 2); g.stroke(); g.fillStyle = 'rgba(255,42,60,.05)'; g.fill(); g.restore();
  [[90, false], [990, true]].forEach(([x, fl]) => grey(g, x, GY, .62, { ...POSE.stand, lean: .3, head: -.2, f1: -1.5, f2: -.4, a1: -.5, a2: -1.4 }, fl));
  [[300, 1150, 'LOSER'], [820, 1080, 'WHO ARE YOU?'], [250, 1360, 'YOU CAN\'T'], [860, 1320, 'WEIRD']].forEach(([x, y, t]) => bubble(g, x, y, 60 + t.length * 27, 80, t, '#8a8a96', x < 540 ? -1 : 1));
    hero(g, 560, GY, 1.05, mixPose(POSE.walkA, POSE.walkB, .35), { wind: .5 }); embers(g, 40, 1515, 700, 1700); vignette(g);
  title(g, [['THE ART OF', 140, WHITE], ['NOT CARING', 220, RED]]); };

// 16 — Kill your excuses: stone slabs carved with excuses; his strike splits the middle one
C[16] = g => { base(g, 540, 1200, .45); floor(g);
  const slab = (x, w, t, broken) => { g.fillStyle = '#18181e'; g.strokeStyle = '#6a6a76'; g.lineWidth = 6; if (!broken) { g.fillRect(x - w / 2, 1180, w, 420); g.strokeRect(x - w / 2, 1180, w, 420); text(g, t, x, 1390, 70, '#8a8a96', 0, -Math.PI / 2); } };
  slab(130, 170, 'TIRED'); slab(950, 170, 'LATER');
  // middle slab split in two halves, tilting apart, red glow through the gap
  [[-1, -.12], [1, .12]].forEach(([sd, r]) => { g.save(); g.translate(720 + sd * 70, 1600); g.rotate(r); g.fillStyle = '#18181e'; g.strokeStyle = '#6a6a76'; g.lineWidth = 6; g.fillRect(sd < 0 ? -110 : 0, -430, 110, 430); g.strokeRect(sd < 0 ? -110 : 0, -430, 110, 430); g.restore(); });
  g.save(); g.translate(720, 1360); text(g, 'TOMOR', -80, -10, 54, '#8a8a96', 0, -Math.PI / 2 - .12); text(g, 'ROW', 80, -10, 54, '#8a8a96', 0, -Math.PI / 2 + .12); g.restore();
  bolt(g, 720, 1150, 720, 1600, 160, RED, 7); sparks(g, 690, 1330, .2, { seed: 16, scale: 1.2, n: 110, life: 1.3 });
  hero(g, 420, GY, 1.05, { ...POSE.push, lean: .3, head: -.1, a1: -1.45, a2: -.05, f1: .7, f2: -1.6, q1: -.6, k1: .5, q2: .45, k2: .1, y: 15 }, { wind: 1 });
  embers(g, 50, 1616, 700, 1700); vignette(g);
  title(g, [['KILL YOUR', 140, WHITE], ['EXCUSES', 230, RED], ['BEFORE THEY KILL YOU', 96, 'band']]); };

// 17 — Overthink: seated on a crate, a huge tangled knot of red thread above his head; one gold thread pulls free
C[17] = g => { base(g, 540, 1000, .4); floor(g);
  g.fillStyle = '#16161c'; g.strokeStyle = '#5a5a66'; g.lineWidth = 5; g.fillRect(420, 1450, 220, 150); g.strokeRect(420, 1450, 220, 150);
  const s = 1.0, p = { ...POSE.sitTall, lean: .35, head: .55, a1: -1.6, a2: -1.9, f1: -1.5, f2: -2.0 }, k = sk(p, s), [hx, hy] = W(530, 1450 + 152 * s - 152 * s, s, k.head);
  hero(g, 530, 1450 + 152 * s, s, p, { ground: false, wind: .3 });
  g.save(); g.strokeStyle = 'rgba(255,42,60,.8)'; g.lineWidth = 4; g.shadowColor = RED; g.shadowBlur = 16; g.beginPath(); let x = 540, y = 900; g.moveTo(x, y); for (let i = 0; i < 260; i++) { const a = hash(i) * 7, r = 40 + hash(i + 3) * 230; g.quadraticCurveTo(540 + Math.cos(a + 1) * r * 1.3, 900 + Math.sin(a + 1) * r * .7, 540 + Math.cos(a) * r * 1.2, 900 + Math.sin(a) * r * .65); } g.stroke(); g.restore();
  neonLine(g, [[700, 940], [820, 900], [900, 960], [1000, 860]], GOLD, 6, 24);
  neonLine(g, [[540, 1080], [hx, hy - 50]], 'rgba(255,42,60,.6)', 3, 10);
  embers(g, 40, 1717, 700, 1700); vignette(g);
  title(g, [['WHY SMART PEOPLE', 120, WHITE], ['OVERTHINK', 210, RED], ['EVERYTHING', 140, 'band']]);
};

// 18 — Self-control: he holds the chain of his own lunging red impulse-shadow
C[18] = g => { base(g, 600, 1200, .45); floor(g);
  const s = 1.05, p = { ...POSE.hero, lean: -.2, a1: -.9, a2: -.2, f1: -.7, f2: -.3, q1: -.3, k1: .3, q2: .45, k2: .1 }, k = sk(p, s), [hx, hy] = W(300, GY, s, k.A1.wr);
  const q = { ...POSE.runA, lean: .65, head: -.4, a1: -1.6, a2: -.3, f1: -1.2, f2: -.6 }, kq = sk(q, .95), [nx, ny] = W(760, GY, .95, kq.neck);
  g.save(); g.globalAlpha = .55; g.filter = 'blur(2px)'; ayaz(g, 760, GY, .95, q, { t: 1, mode: 'kor', glow: 2.4, wind: 1, cape: false }); g.restore();
  for (let i = 0; i < 14; i++) { const x = 760 + (hash(i) - .2) * 250, y = 1100 + hash(i + 4) * 450; g.fillStyle = 'rgba(255,42,60,.25)'; g.beginPath(); g.arc(x, y, 20 + 30 * hash(i + 2), 0, 7); g.fill(); }
  // taut chain from his fist to the shadow's neck
  const n = 14; for (let i = 0; i <= n; i++) { const u = i / n, x = hx + (nx - hx) * u, y = hy + (ny - hy) * u; g.save(); g.translate(x, y); g.rotate(Math.atan2(ny - hy, nx - hx) + (i % 2) * Math.PI / 2); g.strokeStyle = '#b0b0c0'; g.lineWidth = 6; g.beginPath(); g.ellipse(0, 0, 18, 9, 0, 0, 7); g.stroke(); g.restore(); }
  hero(g, 300, GY, s, p, { wind: .7 }); embers(g, 40, 1818, 700, 1700); vignette(g);
  title(g, [['SELF-RESPECT', 160, WHITE], ['STARTS WITH', 110, WHITE], ['SELF-CONTROL', 160, 'band']]); };

// 19 — Outwork your self-doubt: a giant grey shadow of himself looms; he drives forward and it cracks with red
C[19] = g => { base(g, 540, 1300, .4);
  const o = document.createElement('canvas'); o.width = 1080; o.height = 1920; const q = o.getContext('2d');
  ayaz(q, 640, 1660, 1.6, { ...POSE.stand, lean: -.15, head: .25, a1: -.4, a2: -.3, f1: .3, f2: -.4 }, { col: { rim: '#6a6a78', hot: '#8a8a98', glow: 'rgba(120,120,140,' }, glow: .8, flip: true });
  q.globalCompositeOperation = 'source-atop'; for (let i = 0; i < 7; i++) { const pts = [[620 + (hash(i) - .5) * 260, 820 + hash(i + 1) * 300]]; for (let j = 0; j < 6; j++) { const [x, y] = pts[pts.length - 1]; pts.push([x + (hash(i * 9 + j) - .5) * 140, y + 70 + hash(i + j) * 50]); } neonLine(q, pts, RED, 7, 30); }
  g.globalAlpha = .9; g.drawImage(o, 0, 0); g.globalAlpha = 1; floor(g);
  sparks(g, 600, 1150, .2, { seed: 19, scale: 1.2, n: 100, life: 1.3 });
  hero(g, 420, GY, 1.0, POSE.runB, { wind: 1 }); embers(g, 50, 1919, 700, 1700); vignette(g);
  title(g, [['OUTWORK', 240, RED], ['YOUR SELF-DOUBT', 130, 'band']]); };

// 20 — Harsh truth about your 20s: a giant hourglass, the top half nearly empty, the sand spelling 20s below
C[20] = g => { base(g, 540, 1150, .4);
  const cx = 720, t = 780, b = 1580, w = 230, m = (t + b) / 2;
  g.save(); g.fillStyle = 'rgba(255,184,31,.85)'; g.shadowColor = GOLD; g.shadowBlur = 30;
  g.beginPath(); g.moveTo(cx - 40, m - 60); g.lineTo(cx + 40, m - 60); g.lineTo(cx + 6, m - 6); g.lineTo(cx - 6, m - 6); g.fill();
  g.fillRect(cx - 3, m, 6, b - m - 140); g.beginPath(); g.moveTo(cx - w + 20, b - 20); g.quadraticCurveTo(cx, b - 250, cx + w - 20, b - 20); g.fill(); g.restore();
  neonLine(g, [[cx - w, t], [cx + w, t], [cx + 20, m], [cx + w, b], [cx - w, b], [cx - 20, m]], RED, 7, 30, true);
  g.fillStyle = '#5a5a66'; g.fillRect(cx - w - 30, t - 30, 2 * w + 60, 30); g.fillRect(cx - w - 30, b, 2 * w + 60, 30);
  text(g, '20s', cx, b - 80, 110, '#0a0000', 0, 0);
  floor(g, b + 30); hero(g, 300, b + 30, 1.0, { ...POSE.hero, head: -.2, f1: -.7, f2: -.5 }); embers(g, 40, 2020, 700, 1700); vignette(g);
  title(g, [['THE HARSH TRUTH', 150, WHITE], ['ABOUT YOUR', 110, WHITE], ['20s', 250, RED]]); };

for (let n = 1; n <= 20; n++) { const c = document.createElement('canvas'); c.width = 1080; c.height = 1920; c.id = 'c' + n; document.body.appendChild(c); try { C[n](c.getContext('2d')); } catch (e) { console.log('ERR cover', n, e.message); } }
window.READY = true;
