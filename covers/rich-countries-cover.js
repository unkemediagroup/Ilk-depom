// Kapak: How Do the World's Wealthiest Countries Make Their Money?
const BL = C.blue, GR = C.green, GD = C.gold, VI = C.violet;
function big(s, y, size, col, glow) { const f = fit(s, size, 1000, 'Anton', 400); txt(s, W / 2, y, f, col, { align: 'center', font: 'Anton', weight: 400, glow, blur: 50, stroke: f * .14 }); }
window.drawCover = function () {
  bgFinance(8, { tint: 'rgba(61,165,255,.24)', seed: 23, dot: '150,200,255', top: '#081426', bot: '#02040a' });
  for (let i = 0; i < 18; i++) { ctx.fillStyle = i % 2 ? 'rgba(61,165,255,.07)' : 'rgba(61,165,255,.02)'; ctx.beginPath(); ctx.moveTo(W / 2, 1100); ctx.arc(W / 2, 1100, 1600, i / 18 * TAU, (i + 1) / 18 * TAU); ctx.fill(); }
  // başlık
  big('HOW DO THE', 210, 120, '#fff');
  big('WEALTHIEST', 350, 140, BL, BL);
  big('COUNTRIES', 500, 140, '#fff');
  big('MAKE MONEY?', 650, 130, GD, GD);
  // donut: gelir kaynakları
  const cx = W / 2, cy = 1190, r = 290;
  donut(cx, cy, r, [{ v: 32, col: BL, label: 'US$' }, { v: 24, col: GD, label: 'OIL' }, { v: 24, col: GR, label: 'TAX' }, { v: 20, col: VI, label: 'RULES' }], 1, { labels: true, hole: .5, holeCol: '#050914' });
  // taç (en büyük dilimin üstü)
  ctx.save(); ctx.translate(cx, cy - r - 20); ctx.fillStyle = GD; ctx.shadowColor = GD; ctx.shadowBlur = 40; ctx.beginPath(); ctx.moveTo(-110, 40); ctx.lineTo(-125, -50); ctx.lineTo(-50, -10); ctx.lineTo(0, -80); ctx.lineTo(50, -10); ctx.lineTo(125, -50); ctx.lineTo(110, 40); ctx.closePath(); ctx.fill(); ctx.shadowBlur = 0; ctx.restore();
  txt('$', cx, cy + 6, 170, GD, { align: 'center', font: 'Anton', weight: 400, glow: GD, blur: 40 });
  // alt rozet: THEY OWN / THE RULES
  ctx.save(); ctx.translate(W / 2, 1640); ctx.fillStyle = 'rgba(6,9,15,.9)'; ctx.strokeStyle = BL; ctx.lineWidth = 8; ctx.beginPath(); ctx.roundRect(-460, -110, 920, 220, 40); ctx.fill(); ctx.stroke();
  txt('THE GAME', -230, -52, 40, C.mute, { align: 'center', font: 'Anton', weight: 400, stroke: 0 }); txt('US$ + OIL', -230, 25, 70, '#9aa7b8', { align: 'center', font: 'Anton', weight: 400, stroke: 0 });
  ctx.fillStyle = 'rgba(255,255,255,.2)'; ctx.fillRect(-2, -70, 4, 140);
  txt('THEY OWN', 230, -52, 40, C.mute, { align: 'center', font: 'Anton', weight: 400, stroke: 0 }); txt('THE RULES', 230, 25, 74, BL, { align: 'center', font: 'Anton', weight: 400, glow: BL }); ctx.restore();
  vignette(.5);
};
