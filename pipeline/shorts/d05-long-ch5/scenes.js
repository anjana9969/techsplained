// Day 5 long video, chapter 5: tap limits, and when you still need your PIN.
const SC = [];
function limitBar(x, y, w, lvl, th, t, o = {}) {
  RR(x - w / 2 - 20, y - 90, w + 40, 180, 30); ctx.fillStyle = 'rgba(5,12,10,0.85)'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.2)'; ctx.lineWidth = 4; ctx.stroke();
  const bx = x - w / 2 + 20, bw = w - 40, by = y - 30, bh = 60;
  RR(bx, by, bw, bh, 30); ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fill();
  const g = ctx.createLinearGradient(bx, 0, bx + bw, 0); g.addColorStop(0, COL.cyan); g.addColorStop(0.6, COL.yellow); g.addColorStop(1, COL.pink);
  RR(bx, by, bw * clamp(lvl), bh, 30); ctx.fillStyle = g; ctx.fill();
  const thx = bx + bw * th;
  ctx.save(); ctx.setLineDash([12, 10]); ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(thx, by - 34); ctx.lineTo(thx, by + bh + 34); ctx.stroke(); ctx.restore();
  txt(o.thText || 'LIMIT', thx, by - 58, 34, '#FFFFFF', { font: 'Plex', weight: 600 });
  if (o.title) txt(o.title, bx, by + bh + 50, 34, COL.green, { align: 'left', font: 'Plex', weight: 600 });
}
// 1 Chapter card
SC.push(T.chapter({ kicker: 'CHAPTER 5', lines: ['WHEN YOU STILL', 'NEED YOUR PIN'], prop: '🔢', seed: 89, theme: 'green' }));
// 2 Tapping needs no PIN, so banks set a limit on how much one tap can pay
SC.push((lt, t) => {
  themeBg('teal', t, 81);
  const tQ = wt(2, 'pin'), tBa = wt(2, 'banks'), tLi = wt(2, 'limit'), tPa = wt(2, 'pay');
  payTerminal(540, 1330, 0.62, t, { screen: 'ok' });
  emoji('🏦', 850, 1330, 150, prog(t, tBa - 0.3, tBa), 6);
  const lp = prog(t, tLi - 0.3, tLi + 0.1);
  if (lp > 0) { ctx.save(); ctx.globalAlpha = lp; limitBar(540, 860, 760, lerp(0.1, 0.62, eo(prog(t, tLi, tPa + 0.3))), 0.7, t, { title: 'ONE TAP' }); ctx.restore(); }
  sticker('NO PIN NEEDED', 540, 800, -5, COL.yellow, '#0A0A12', prog(t, tQ - 0.1, tQ + 0.2) * (t < tLi - 0.3 ? 1 : 0), 54, '⚡');
  sticker('TAP LIMIT', 540, 1720, -4, COL.orange, '#0A0A12', prog(t, tLi - 0.1, tLi + 0.2), 58, '🚧');
});
// 3 In the UK it's GBP 100. Pay more: put your card in and type your PIN. Other countries and banks set their own limits.
SC.push((lt, t) => {
  const tUk = wt(3, 'uk'), t100 = wt(3, '£100'), tPa = wt(3, 'pay'), tIn = wt(3, 'in', 1), tTy = wt(3, 'type'), tPin = wt(3, 'pin'), tOt = wt(3, 'other');
  if (t < tOt - 0.12) {
    themeBg('blue', t, 83);
    const more = t > tPa - 0.2;
    const ins = eo(prog(t, tIn - 0.5, tIn + 0.1));
    const pin = t > tIn + 0.1;
    if (more && ins > 0) bankCard(540, lerp(1960, 1700, ins), 0.5, t, { rot: 90, chip: 1 });
    payTerminal(540, 1220, 0.95, t, { screen: pin ? 'pin' : 'tap', amount: more ? '£120.00' : '£100.00', pinDots: prog(t, tTy, tPin + 0.4), pressKey: pin ? [0, 4, 8, 10][Math.min(3, Math.floor(prog(t, tTy, tPin + 0.4) * 4))] : -1 });
    sticker('IN THE UK: £100', 540, 760, -4, COL.yellow, '#0A0A12', prog(t, t100 - 0.2, t100 + 0.1) * (more ? 0 : 1), 58, '');
    sticker('MORE? USE YOUR PIN', 540, 1720, -3, COL.green, '#0A0A12', prog(t, tTy - 0.2, tTy + 0.1), 52, '🔢');
  } else {
    themeBg('purple', t, 85);
    emoji('🌍', 540, 1150, 360, prog(t, tOt - 0.1, tOt + 0.3), -6);
    const lims = [[230, 900, 0.35], [850, 940, 0.6], [270, 1480, 0.8], [820, 1440, 0.5]];
    lims.forEach(([x, y, lv], k) => { const p = prog(t, wt(3, 'own') - 0.6 + k * 0.15, wt(3, 'own') - 0.3 + k * 0.15); if (p <= 0) return;
      ctx.save(); ctx.translate(x, y); ctx.scale(eob(p), eob(p)); RR(-120, -40, 240, 80, 40); ctx.fillStyle = 'rgba(8,10,20,0.88)'; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = COL.cyan; ctx.stroke();
      RR(-100, -16, 200 * lv, 32, 16); ctx.fillStyle = COL.yellow; ctx.fill(); ctx.restore(); });
    stamp('THEIR OWN LIMITS', 540, 1700, -5, COL.cyan, prog(t, wt(3, 'limits') - 0.2, wt(3, 'limits') + 0.1), 70);
  }
});
// 4 After several taps in a row the machine may ask for your PIN anyway, to check it's really you
SC.push((lt, t) => {
  themeBg('dark', t, 87);
  const tSe = wt(4, 'several'), tRo = wt(4, 'row'), tPin = wt(4, 'pin'), tRe = wt(4, 'really');
  const nT = Math.floor(clamp((t - tSe + 0.3) / (tPin - tSe + 0.1)) * 4 + 1e-6);
  const asking = t > tPin - 0.2;
  payTerminal(700, 1250, 0.85, t, { screen: asking ? 'pin' : 'ok', pinDots: 0, ripple: asking ? 0 : 0.4 });
  for (let k = 0; k < 4; k++) { const on = k < nT; emoji('👆', 160, 860 + k * 170, 100, on ? 1 : 0, -10); if (on) txt('TAP ' + (k + 1), 260, 860 + k * 170, 44, '#FFFFFF', { align: 'left', stroke: 8 }); }
  sticker('IN A ROW...', 540, 760, -4, COL.yellow, '#0A0A12', prog(t, tRo - 0.1, tRo + 0.2) * (asking ? 0 : 1), 54, '🔁');
  sticker('IS IT REALLY YOU?', 540, 760, 3, COL.cyan, '#0A0A12', prog(t, tRe - 0.3, tRe), 52, '🤔');
  stamp('PIN, PLEASE', 700, 1700, -5, COL.green, prog(t, tPin - 0.1, tPin + 0.2), 72);
});
// 5 Phone wallets often allow more: you've already proved it's you by unlocking your phone
SC.push((lt, t) => {
  themeBg('teal', t, 89);
  const tWa = wt(5, 'wallets'), tMo = wt(5, 'more'), tPr = wt(5, 'proved'), tUn = wt(5, 'unlocking');
  const unl = prog(t, tUn - 0.2, tUn + 0.4);
  callPhone({ x: 300, y: 1250, s: 0.55, t, content: unl >= 1 ? walletScreen({ state: 'done' }) : walletScreen({ state: 'look', scan: 0.5 + 0.5 * Math.sin(t * 4) }) });
  const lp = prog(t, tWa - 0.2, tWa + 0.2);
  if (lp > 0) { ctx.save(); ctx.globalAlpha = lp; limitBar(700, 880, 640, lerp(0.3, 0.92, eo(prog(t, tMo - 0.3, tMo + 0.6))), 0.55, t, { title: 'PHONE WALLET', thText: 'CARD LIMIT' }); ctx.restore(); }
  sticker('OFTEN MORE', 760, 1080, 4, COL.yellow, '#0A0A12', prog(t, tMo - 0.1, tMo + 0.2), 50, '⬆️');
  sticker("YOU'VE PROVED IT'S YOU", 700, 1500, -3, COL.green, '#0A0A12', prog(t, tPr - 0.1, tPr + 0.2), 44, '✅');
});
// 6 If your card goes missing, tell your bank right away so they can block it
SC.push((lt, t) => {
  themeBg('red', t, 91);
  const tMi = wt(6, 'missing'), tTe = wt(6, 'tell'), tBa = wt(6, 'bank'), tBl = wt(6, 'block');
  const fly = eio(prog(t, tMi - 0.6, tMi + 0.2));
  bankCard(lerp(540, 820, fly), lerp(1000, 860, fly), lerp(0.7, 0.4, fly), t, { rot: lerp(-6, 25, fly) });
  emoji('❓', 950, 760, 110, prog(t, tMi - 0.1, tMi + 0.2), 10);
  const cp = prog(t, tTe - 0.3, tTe);
  if (cp > 0) { emoji('📞', 300, 1350, 170, cp, -10); emoji('🏦', 560, 1350, 170, prog(t, tBa - 0.3, tBa), 0); }
  const bp = prog(t, tBl - 0.2, tBl + 0.2);
  if (bp > 0) stamp('BLOCKED', 820, 880, -10, COL.red, bp, 80);
  sticker('RIGHT AWAY!', 540, 1640, -4, COL.yellow, '#0A0A12', prog(t, wt(6, 'right') - 0.1, wt(6, 'right') + 0.2), 56, '⏱️');
});
function CUTS(idx) { return idx === 2 ? [wt(3, 'other') - 0.12] : []; }
function IMPACTS() { return [[wt(1, 'chapter'), 12], [wt(3, '£100'), 10], [wt(4, 'pin'), 12], [wt(6, 'block'), 12]]; }
