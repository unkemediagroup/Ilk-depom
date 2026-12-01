// Kapak: Where Do Billions of Dollars Go When Stock Markets Crash?
const RD = C.red, GD = C.gold, CY = '#2ee6ff';
function big(s, y, size, col, glow) { const f = fit(s, size, 1000, 'Anton', 400); txt(s, W / 2, y, f, col, { align: 'center', font: 'Anton', weight: 400, glow, blur: 50, stroke: f * .14 }); }
window.drawCover = function () {
  bgFinance(9, { tint: 'rgba(255,59,78,.22)', seed: 31, dot: '255,140,150', top: '#1a0508', bot: '#030101' });
  // çöken borsa grafiği (arka plan)
  const pts = []; for (let i = 0; i <= 40; i++) { const u = i / 40; pts.push([60 + u * 960, 1040 - (u < .45 ? u * 220 : 99 - Math.pow((u - .45) / .55, 1.4) * 520) + Math.sin(i * 1.9) * 16]); }
  ctx.save(); ctx.globalAlpha = .6; ctx.strokeStyle = RD; ctx.lineWidth = 12; ctx.shadowColor = RD; ctx.shadowBlur = 30; ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.stroke(); ctx.restore();
  // buharlaşan para (yanılsama) — soluk hologram $
  ctx.save(); ctx.globalAlpha = .18; txt('$', W / 2, 1250, 640, CY, { align: 'center', font: 'Anton', weight: 400, glow: CY, blur: 40, stroke: 0 }); ctx.restore();
  // dağılan parçacıklar
  const R = RN(44); for (let i = 0; i < 90; i++) { const x = W / 2 + (R() - .5) * 900, y = 1250 - R() * 700; ctx.fillStyle = `rgba(160,240,255,${.2 + R() * .5})`; ctx.fillRect(x, y, 8 + R() * 14, 8 + R() * 14); }
  // başlık
  big('WHERE DO', 230, 140, '#fff');
  big('BILLIONS GO?', 390, 150, RD, RD);
  big('NOWHERE', 560, 200, CY, CY);
  // alt rozet: PAPER → GONE / GOLD → SAFE
  ctx.save(); ctx.translate(W / 2, 1640); ctx.fillStyle = 'rgba(6,9,15,.9)'; ctx.strokeStyle = RD; ctx.lineWidth = 8; ctx.beginPath(); ctx.roundRect(-460, -110, 920, 220, 40); ctx.fill(); ctx.stroke();
  txt('PAPER WEALTH', -230, -52, 40, C.mute, { align: 'center', font: 'Anton', weight: 400, stroke: 0 }); txt('VANISHES', -230, 25, 72, '#9aa7b8', { align: 'center', font: 'Anton', weight: 400, stroke: 0 });
  ctx.fillStyle = 'rgba(255,255,255,.2)'; ctx.fillRect(-2, -70, 4, 140);
  txt('GOLD', 230, -52, 40, C.mute, { align: 'center', font: 'Anton', weight: 400, stroke: 0 }); txt('STAYS', 230, 25, 84, GD, { align: 'center', font: 'Anton', weight: 400, glow: GD }); ctx.restore();
  vignette(.5);
};
