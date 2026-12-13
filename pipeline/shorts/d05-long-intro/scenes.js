// Day 5 long video intro: tap, beep, paid. No battery: how does it talk? Why can't it be copied? What we'll cover.
const SC = [];
function crossOut(x, y, p, r = 90) {
  if (p <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.lineCap = 'round'; ctx.strokeStyle = COL.red; ctx.lineWidth = 22; ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 12;
  const q1 = eo(clamp(p * 2)), q2 = eo(clamp(p * 2 - 1));
  ctx.beginPath(); ctx.moveTo(-r, -r); ctx.lineTo(-r + 2 * r * q1, -r + 2 * r * q1); ctx.stroke();
  if (q2 > 0) { ctx.beginPath(); ctx.moveTo(r, -r); ctx.lineTo(r - 2 * r * q2, -r + 2 * r * q2); ctx.stroke(); }
  ctx.restore();
}
// 1 Tap for a split second... beep! Paid.
SC.push((lt, t) => {
  themeBg('blue', t, 3);
  const tT = wt(1, 'tap'), tB = wt(1, 'beep'), tP = wt(1, 'paid');
  const TX = 640, TY = 1260, TS = 0.92;
  const tapX = TX + TERM_TAP[0] * TS, tapY = TY + TERM_TAP[1] * TS;
  const inP = eo(prog(t, tT - 0.5, tT + 0.25)), outP = eio(prog(t, tB + 0.15, tP + 0.5));
  payTerminal(TX, TY, TS, t, { screen: t > tB - 0.05 ? 'ok' : (t > tT + 0.1 ? 'read' : 'tap'), ripple: 0.5 + 0.5 * inP * (1 - outP) });
  const cx = lerp(lerp(-260, tapX - 40, inP), -320, outP), cy = lerp(lerp(820, tapY + 10, inP), 760, outP);
  bankCard(cx, cy, 0.52, t, { rot: lerp(-24, -8, inP), chip: t > tT && t < tB + 0.3 ? 1 : 0 });
  sticker('SPLIT SECOND', 300, 1640, -5, COL.yellow, '#0A0A12', prog(t, wt(1, 'split') - 0.1, wt(1, 'split') + 0.2) * (t < tB - 0.1 ? 1 : 0), 52, '⚡');
  stamp('BEEP! PAID', 330, 1620, -6, COL.green, prog(t, tB - 0.1, tB + 0.2), 72);
  if (t > tB - 0.05) confetti(tapX, tapY, tB, t, 50);
});
// 2 A tiny computer chip, and no battery. So how does it talk to the machine?
SC.push((lt, t) => {
  themeBg('purple', t, 7);
  const tCh = wt(2, 'chip'), tNo = wt(2, 'no'), tBa = wt(2, 'battery'), tTa = wt(2, 'talk');
  const up = eo(prog(t, tTa - 0.4, tTa + 0.2));
  const s = lerp(1.05, 0.8, up), cx = lerp(540, 400, up), cy = lerp(1060, 980, up);
  bankCard(cx, cy, s, t, { rot: -4, chip: prog(t, tCh - 0.2, tCh + 0.2) * (0.7 + 0.3 * Math.sin(t * 6)) });
  const [chx, chy] = cardChipPt(cx, cy, s, -4);
  label('COMPUTER CHIP', chx, chy, 120, 1480, prog(t, tCh - 0.1, tCh + 0.4) * (1 - up), COL.green, 'left');
  const bp = prog(t, tNo - 0.2, tNo + 0.1);
  if (bp > 0 && up < 1) { ctx.save(); ctx.globalAlpha = 1 - up; emoji('🔋', 860, 1520, 170, bp, 10); crossOut(860, 1520, prog(t, tBa - 0.1, tBa + 0.4), 80); ctx.restore(); }
  if (up > 0) { payTerminal(800, 1500, 0.5 * up, t, { screen: 'tap', ripple: 0.6 }); bigQ(560, 1440, eob(prog(t, tTa - 0.2, tTa + 0.25)), t, 220); }
  sticker('NO BATTERY!', 540, 760, -4, COL.red, '#FFFFFF', prog(t, tBa - 0.1, tBa + 0.2) * (t < tTa - 0.4 ? 1 : 0), 58, '🔋');
});
// 3 If it sends your details through the air, why can't someone copy them?
SC.push((lt, t) => {
  themeBg('dark', t, 11);
  const tAi = wt(3, 'air'), tCo = wt(3, 'copy');
  bankCard(300, 980, 0.5, t, { rot: -8, chip: 0.8 });
  payTerminal(800, 1080, 0.6, t, { screen: 'read', ripple: 0.4 });
  const fl = prog(t, tAi - 0.6, tAi);
  if (fl > 0) photonPath([[380, 960], [690, 980]], t, { reach: fl, color: COL.green, speed: 500, spacing: 60, r: 11 });
  const sp = eob(prog(t, tCo - 0.5, tCo - 0.1));
  if (sp > 0) {
    emoji('🕵️', 300, 1500, 220 * sp, 1, -6);
    ctx.save(); ctx.globalAlpha = 0.55 * clamp(sp); ctx.setLineDash([14, 12]);
    bankCard(700, 1520, 0.4 * sp, t, { rot: 10, color: ['#5E667A', '#2A2F3B'], name: 'COPY?' }); ctx.restore();
  }
  sticker('THROUGH THE AIR', 540, 760, -4, COL.cyan, '#0A0A12', prog(t, tAi - 0.1, tAi + 0.2) * (t < tCo - 0.3 ? 1 : 0), 54, '📡');
  stamp('COPY IT?', 540, 760, -5, COL.pink, prog(t, tCo - 0.1, tCo + 0.2), 76);
});
// 4 What we'll cover
SC.push((lt, t) => {
  themeBg('teal', t, 61);
  const items = [['📡', 'THE UP-CLOSE RADIO', 'radio', COL.cyan], ['⚡', 'POWER, NO BATTERY', 'power', COL.yellow], ['🎟️', 'THE ONE-TIME CODE', 'one-time', COL.pink],
                 ['📱', 'PHONES AND WATCHES', 'phones', COL.orange], ['🔢', 'WHEN YOU NEED A PIN', 'pin', COL.green]];
  items.forEach(([e, text, w, col], i) => {
    const ta = wt(4, w), y = 740 + i * 230, p = prog(t, ta - 0.25, ta + 0.15);
    if (p <= 0) return;
    const q = eob(p);
    ctx.save(); ctx.translate(lerp(-200, 0, eo(p)), 0);
    RR(70, y - 85, 940, 170, 40); ctx.fillStyle = 'rgba(5,15,20,0.78)'; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = col; ctx.stroke();
    emoji(e, 165, y, 110, q, -6);
    txt(text, 255, y + 4, 50, '#FFFFFF', { align: 'left', stroke: 10 });
    txt(String(i + 1), 975, y + 4, 50, col, { font: 'Plex', weight: 600 });
    ctx.restore();
  });
});
// 5 Let's start with that radio
SC.push((lt, t) => {
  themeBg('blue', t, 13);
  const tS = wt(5, 'start'), tR = wt(5, 'radio');
  const z = eo(prog(t, tS - 0.3, tR + 0.6));
  payTerminal(540, 1250, lerp(0.8, 1.05, z), t, { screen: 'tap', ripple: 1 });
  sticker('THE RADIO', 540, 760, -4, COL.cyan, '#0A0A12', prog(t, tR - 0.1, tR + 0.2), 60, '📡');
});
function CUTS(idx) { return []; }
function IMPACTS() { return [[wt(1, 'beep'), 12], [wt(2, 'battery'), 10], [wt(3, 'copy'), 10]]; }
