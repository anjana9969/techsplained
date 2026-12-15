// Day 6 Short 2: why a recorded tap can't be used to copy your card (reuses the tap-to-pay props from the d05 long video)
const SC = [];
const CODES = ['A4D2 7E19', '3C8F B051', '9E06 2DA7'];
function xrayBg(t) { bg('#03303A', '#010B10'); grid('#3EE7FF', 0.07, 90, t); ctx.save(); ctx.globalCompositeOperation = 'lighter'; blob(540, 1150, 800, '#1FD1C2', 0.16); ctx.restore(); }
// red "not allowed" ring with a slash
function noSign(x, y, r, p) {
  if (p <= 0) return;
  const s = eob(clamp(p));
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.strokeStyle = COL.red; ctx.lineWidth = 18; ctx.lineCap = 'round';
  ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 10;
  circ(0, 0, r); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-r * 0.7, -r * 0.7); ctx.lineTo(r * 0.7, r * 0.7); ctx.stroke(); ctx.restore();
}
function cardPt(x, y, s, rot, lx, ly) { const r = rot * Math.PI / 180; return [x + (lx * Math.cos(r) - ly * Math.sin(r)) * s, y + (lx * Math.sin(r) + ly * Math.cos(r)) * s]; }
// A sneaky pocket reader (340 x 220 at s = 1, antenna tip at local (-130, -214)).
// o.rec 0..1 (recording: red light blinks, bits scroll), o.screen: 'rec' | 'num' | 'code' | 'copy', o.text
const SPY_TIP = [-130, -214];
function spyGadget(x, y, s, t, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate((o.rot || 0) * Math.PI / 180); ctx.scale(s, s);
  ctx.save(); ctx.globalAlpha = 0.5; blob(10, 34, 330, '#000000', 0.6); ctx.restore();
  ctx.strokeStyle = '#5E667A'; ctx.lineWidth = 14; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-100, -104); ctx.lineTo(SPY_TIP[0], SPY_TIP[1] + 6); ctx.stroke();
  const on = (o.rec || 0) > 0 && Math.sin(t * 9) > -0.2;
  circ(SPY_TIP[0], SPY_TIP[1], 18); ctx.fillStyle = on ? '#FF3B3B' : '#6A1018'; ctx.fill();
  if (on) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; blob(SPY_TIP[0], SPY_TIP[1], 70, COL.red, 0.6 * o.rec); ctx.restore(); }
  RR(-170, -110, 340, 220, 36); let g = ctx.createLinearGradient(0, -110, 0, 110); g.addColorStop(0, '#30364A'); g.addColorStop(1, '#0E1016'); ctx.fillStyle = g; ctx.fill();
  ctx.lineWidth = 5; ctx.strokeStyle = '#4A5266'; ctx.stroke();
  RR(-142, -84, 284, 116, 16); ctx.fillStyle = '#04120A'; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = '#1E3A2A'; ctx.stroke();
  ctx.save(); RR(-142, -84, 284, 116, 16); ctx.clip();
  const sc = o.screen || 'rec';
  if (sc === 'rec') {
    circ(-100, -50, 11); ctx.fillStyle = on ? COL.red : '#4A1018'; ctx.fill();
    txt('REC', -50, -49, 30, on ? COL.red : '#7A3040', { font: 'Plex', weight: 600 });
    const bits = '1011001110100101';
    for (let i = 0; i < bits.length; i++) { const xx = 140 - ((t * 90 + i * 34) % 300); ctx.globalAlpha = (o.rec || 0) * clamp((140 - Math.abs(xx)) / 40); txt(bits[i], xx, 2, 30, COL.green, { font: 'Plex', weight: 600 }); }
    ctx.globalAlpha = 1;
  } else if (sc === 'num') {
    txt('GOT:', -124, -66, 20, '#7AC79A', { font: 'Plex', weight: 600, align: 'left' });
    txt('1234 5678', 0, -36, 32, COL.green, { font: 'Plex', weight: 600 }); txt('9012 3456', 0, 6, 32, COL.green, { font: 'Plex', weight: 600 });
  } else if (sc === 'code') {
    txt('SAVED CODE', 0, -50, 24, '#7AC79A', { font: 'Plex', weight: 600 });
    txt(o.text || CODES[0], 0, -6, 40, COL.green, { font: 'Plex', weight: 600 });
  } else if (sc === 'copy') {
    txt('COPY READY?', 0, -26, 34, COL.yellow, { font: 'Plex', weight: 600 });
  }
  ctx.restore();
  [-64, 0, 64].forEach((bx, i) => { circ(bx, 70, 17); ctx.fillStyle = ['#3A4152', '#7A1020', '#3A4152'][i]; ctx.fill(); });
  ctx.restore();
}
function spyTip(x, y, s) { return [x + SPY_TIP[0] * s, y + SPY_TIP[1] * s]; }
// A big card chip seen up close (600 x 600 at s = 1). o.xray 0..1 shows the inside, o.glow 0..1 lights it up.
function bigChip(x, y, s, t, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.save(); ctx.globalAlpha = 0.5; blob(12, 30, 440, '#000000', 0.6); ctx.restore();
  RR(-300, -300, 600, 600, 64); let g = ctx.createLinearGradient(-300, -300, 300, 300); g.addColorStop(0, '#FFF2B8'); g.addColorStop(0.5, '#E8B84A'); g.addColorStop(1, '#9A7012');
  ctx.fillStyle = g; ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = '#6A4A08'; ctx.stroke();
  ctx.strokeStyle = 'rgba(90,60,0,0.7)'; ctx.lineWidth = 8; ctx.beginPath();
  [-100, 100].forEach(yy => { ctx.moveTo(-300, yy); ctx.lineTo(-100, yy); ctx.moveTo(100, yy); ctx.lineTo(300, yy); });
  ctx.moveTo(-100, -300); ctx.lineTo(-100, 300); ctx.moveTo(100, -300); ctx.lineTo(100, 300); ctx.stroke();
  const xr = o.xray || 0;
  if (xr > 0) {
    ctx.save(); ctx.globalAlpha = xr;
    RR(-240, -240, 480, 480, 40); ctx.fillStyle = 'rgba(8,12,22,0.92)'; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = rgba(COL.cyan, 0.6); ctx.stroke();
    ctx.strokeStyle = rgba(COL.cyan, 0.22); ctx.lineWidth = 3;
    for (let k = 1; k < 8; k++) { ctx.beginPath(); ctx.moveTo(-240 + k * 60, -240); ctx.lineTo(-240 + k * 60, 240); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-240, -240 + k * 60); ctx.lineTo(240, -240 + k * 60); ctx.stroke(); }
    txt('CHIP', 0, -196, 34, COL.cyan, { font: 'Plex', weight: 600 });
    ctx.restore();
  }
  if (o.glow > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; blob(0, 0, 420, COL.green, 0.35 * o.glow); ctx.restore(); }
  ctx.restore();
}
// Shop receipt (420 x 660 at s = 1). o.hi 0..1 highlights the card line, o.last = last four digits shown.
function receipt(x, y, s, t, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate((o.rot || 0) * Math.PI / 180); ctx.scale(s, s);
  ctx.save(); ctx.globalAlpha = 0.45; blob(12, 30, 420, '#000000', 0.6); ctx.restore();
  ctx.beginPath(); ctx.moveTo(-210, -330); ctx.lineTo(210, -330); ctx.lineTo(210, 300);
  for (let k = 0; k < 14; k++) { const x0 = 210 - k * 30; ctx.lineTo(x0 - 15, 330); ctx.lineTo(x0 - 30, 300); }
  ctx.closePath(); ctx.fillStyle = '#FAF7EE'; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = '#C9C2AE'; ctx.stroke();
  const dk = '#2A2620';
  txt('SNACK BAR', 0, -270, 40, dk, { font: 'Plex', weight: 600 });
  ctx.save(); ctx.setLineDash([8, 8]); ctx.strokeStyle = '#9A9282'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-170, -220); ctx.lineTo(170, -220); ctx.moveTo(-170, -60); ctx.lineTo(170, -60); ctx.stroke(); ctx.restore();
  txt('JUICE', -170, -170, 32, dk, { font: 'Plex', weight: 600, align: 'left' }); txt('2.50', 170, -170, 32, dk, { font: 'Plex', weight: 600, align: 'right' });
  txt('TOTAL', -170, -110, 36, dk, { font: 'Plex', weight: 600, align: 'left' }); txt('2.50', 170, -110, 36, dk, { font: 'Plex', weight: 600, align: 'right' });
  txt('CONTACTLESS', 0, -10, 30, '#5A5448', { font: 'Plex', weight: 600 });
  const hi = o.hi || 0;
  if (hi > 0) { ctx.save(); ctx.globalAlpha = 0.75 * hi; RR(-185, 30, 370, 76, 12); ctx.fillStyle = COL.yellow; ctx.fill(); ctx.restore(); }
  txt('CARD •••• ' + (o.last || '0718'), 0, 68, 36, dk, { font: 'Plex', weight: 600 });
  txt('APPROVED', 0, 160, 36, '#1E8E4E', { font: 'Plex', weight: 600 });
  txt('THANK YOU!', 0, 240, 30, '#5A5448', { font: 'Plex', weight: 600 });
  ctx.restore();
}
// The hook picture: card next to a card machine, details flying through the air between them.
const HK = { card: [330, 920], term: [770, 1170] };
function hookScene(t, o = {}) {
  themeBg('blue', t, 11);
  const fl = Math.sin(t * 2) * 10;
  payTerminal(HK.term[0], HK.term[1], 0.62, t, { screen: o.screen || 'tap', amount: '2.50', ripple: o.ripple || 0 });
  const nudge = o.nudge || 0;
  bankCard(HK.card[0] + 60 * nudge, HK.card[1] + fl + 30 * nudge, 0.48, t, { rot: -8 + 6 * nudge, chip: o.chip || 0 });
  if (o.stream > 0) photonPath([[HK.card[0] + 170, HK.card[1] + 40], [HK.term[0] - 30, HK.term[1] - 130]], t, { reach: o.stream, color: COL.green, speed: 420, spacing: 54, r: 11 });
}

// 1 Hook: when you tap to pay, your card sends its details through the air. So can't someone just copy them?
SC.push((lt, t) => {
  const tTa = wt(1, 'tap'), tSe = wt(1, 'sends'), tDe = wt(1, 'details'), tAi = wt(1, 'air'), tSo = wt(1, 'so'), tCo = wt(1, 'copy'), tTh = wt(1, 'them');
  const nudge = eo(prog(t, tTa - 0.2, tTa + 0.3));
  hookScene(t, { nudge, ripple: prog(t, tTa, tTa + 0.4), screen: t > tSe - 0.2 ? 'read' : 'tap', chip: prog(t, tSe - 0.2, tSe + 0.2), stream: prog(t, tSe - 0.1, tSe + 0.6) });
  label('CARD DETAILS', 600, 1050, 560, 760, prog(t, tDe - 0.1, tDe + 0.4) * (t < tSo - 0.1 ? 1 : 0), COL.green, 'left');
  sticker('THROUGH THE AIR', 540, 1580, -4, COL.cyan, '#0A0A12', prog(t, tAi - 0.1, tAi + 0.2) * (t < tSo - 0.1 ? 1 : 0), 56, '📡');
  const gp = eo(prog(t, tSo - 0.3, tSo + 0.3));
  if (gp > 0) {
    const gx = lerp(-260, 270, gp), gy = 1430, [ax, ay] = spyTip(gx, gy, 0.8);
    photonPath([[600, 1050], [ax, ay]], t, { reach: prog(t, tCo - 0.5, tCo + 0.1), color: COL.green, speed: 420, spacing: 54, r: 10 });
    spyGadget(gx, gy, 0.8, t, { rec: prog(t, tCo - 0.3, tCo), screen: 'rec' });
  }
  sticker('COPY?', 610, 1570, 5, COL.pink, '#FFFFFF', prog(t, tCo - 0.1, tCo + 0.2), 60, '📋');
  bigQ(880, 1500, eob(prog(t, tTh - 0.15, tTh + 0.25)), t, 230);
});
// 2 You tap for a snack. Beep! Done.
SC.push((lt, t) => {
  themeBg('orange', t, 13);
  const tTa = wt(2, 'tap'), tSn = wt(2, 'snack'), tBe = wt(2, 'beep'), tDo = wt(2, 'done');
  emoji('🧃', 250, 1330, 230, prog(t, tSn - 0.3, tSn + 0.05), -8);
  const sc = t < tBe - 0.1 ? 'tap' : (t < tDo - 0.05 ? 'read' : 'ok');
  payTerminal(660, 1210, 0.74, t, { screen: sc, amount: '2.50', ripple: sc === 'read' ? 1 : 0 });
  const inP = eio(prog(t, tTa - 0.25, tTa + 0.35)), outP = eio(prog(t, tDo + 0.1, tDo + 0.5));
  bankCard(lerp(lerp(1000, 690, inP), 960, outP), lerp(lerp(720, 1030, inP), 760, outP), 0.46, t, { rot: lerp(lerp(26, -6, inP), 18, outP), chip: sc === 'read' ? 0.9 : 0 });
  sticker('BEEP!', 300, 830, -8, COL.yellow, '#0A0A12', prog(t, tBe - 0.1, tBe + 0.15), 64, '🔊');
  emoji('✅', 870, 1520, 150, prog(t, tDo - 0.05, tDo + 0.2), 8);
});
// 3 But what if a sneaky gadget recorded that tap? Could it pay with your card later?
SC.push((lt, t) => {
  themeBg('dark', t, 15);
  const tSn = wt(3, 'sneaky'), tRe = wt(3, 'recorded'), tCo = wt(3, 'could'), tPa = wt(3, 'pay'), tLa = wt(3, 'later');
  payTerminal(820, 1000, 0.5, t, { screen: t < tCo ? 'read' : 'ok', amount: '2.50', ripple: t < tCo ? 0.7 : 0 });
  bankCard(530, 870, 0.34, t, { rot: -8, chip: t < tCo ? 1 : 0 });
  photonPath([[650, 890], [790, 905]], t, { reach: t < tCo ? 1 : 0, color: COL.green, speed: 380, spacing: 46, r: 9 });
  const gp = eob(prog(t, tSn - 0.3, tSn + 0.1)), gx = 300, gy = 1390, gs = 0.92;
  if (gp > 0) {
    const [ax, ay] = spyTip(gx, gy, gs * gp);
    if (t > tRe - 0.4) photonPath([[700, 905], [ax, ay]], t, { reach: prog(t, tRe - 0.4, tRe + 0.3) * (t < tCo + 0.4 ? 1 : 0), color: COL.green, speed: 420, spacing: 54, r: 10 });
    spyGadget(gx, gy, gs * gp, t, { rec: t > tRe - 0.2 ? 1 : 0, screen: t < tCo - 0.05 ? 'rec' : 'copy' });
  }
  emoji('🕵️', 620, 1560, 170, prog(t, tSn - 0.1, tSn + 0.25), 8);
  sticker('RECORDING...', 540, 700, -4, COL.red, '#FFFFFF', prog(t, tRe - 0.1, tRe + 0.2) * (t < tCo - 0.1 ? 1 : 0), 54, '🔴');
  const cp = eo(prog(t, tPa - 0.3, tPa + 0.3));
  if (cp > 0) { ctx.save(); ctx.globalAlpha = clamp(cp * 2); bankCard(lerp(300, 760, cp), lerp(1330, 1380, cp), 0.34, t, { rot: lerp(0, 10, cp), color: ['#5E667A', '#2A2F3B'], name: 'COPY?', bank: 'COPY' }); ctx.restore(); }
  sticker('PAY LATER?', 540, 700, 3, COL.orange, '#0A0A12', prog(t, tLa - 0.1, tLa + 0.2), 56, '🤔');
});
// 4 Here's the clever part: inside the chip is a secret key. It never leaves the chip, not even when you tap.
SC.push((lt, t) => {
  const tCl = wt(4, 'clever'), tIn = wt(4, 'inside'), tSe = wt(4, 'secret'), tKe = wt(4, 'key'), tIt = wt(4, 'it'), tNe = wt(4, 'never'), tLe = wt(4, 'leaves'), tTa = wt(4, 'tap');
  if (t < tIt - 0.12) {
    xrayBg(t);
    const z = eo(prog(t, tIn - 0.5, tIn + 0.4));
    bigChip(540, 1160, lerp(0.55, 0.9, z), t, { xray: prog(t, tIn - 0.1, tIn + 0.5), glow: prog(t, tKe - 0.2, tKe + 0.3) * 0.6 });
    emoji('🔑', 540, 1180, 230, prog(t, tKe - 0.3, tKe + 0.05), -14);
    sticker('THE CLEVER PART', 540, 720, -4, COL.green, '#0A0A12', prog(t, tCl - 0.1, tCl + 0.2) * (t < tIn - 0.2 ? 1 : 0), 56, '🧠');
    sticker('SECRET KEY', 540, 1610, -4, COL.yellow, '#0A0A12', prog(t, tSe - 0.1, tSe + 0.2), 60, '🤫');
  } else {
    xrayBg(t);
    bigChip(540, 1160, 0.9, t, { xray: 1, glow: 0.4 });
    emoji('🔑', 540, 1180, 230, 1, -14);
    const lp = prog(t, tNe - 0.3, tNe);
    if (lp > 0) { ctx.save(); ctx.globalAlpha = lp; lockIcon(660, 1290, 1.5 * eob(lp), 0, COL.yellow); ctx.restore(); }
    // data leaves the chip when you tap, but the key stays
    const dp = prog(t, tTa - 0.5, tTa + 0.2);
    if (dp > 0) photonPath([[790, 1060], [1100, 900]], t, { reach: dp, color: COL.green, speed: 420, spacing: 54, r: 11 });
    const ap = prog(t, tLe - 0.2, tLe + 0.3);
    if (ap > 0 && t < tTa - 0.4) { arrowAnno(640, 1060, 920, 820, ap, COL.red); ctx.save(); ctx.translate(830, 900); ctx.lineCap = 'round'; ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 16; const q = eo(prog(t, tLe + 0.2, tLe + 0.5));
      ctx.beginPath(); ctx.moveTo(-44, -44); ctx.lineTo(-44 + 88 * q, -44 + 88 * q); ctx.moveTo(44, -44); ctx.lineTo(44 - 88 * q, -44 + 88 * q); ctx.stroke(); ctx.restore(); }
    sticker('DATA GOES OUT', 760, 760, 4, COL.green, '#0A0A12', prog(t, tTa - 0.2, tTa + 0.1), 46, '📤');
    stamp('KEY STAYS INSIDE', 540, 1610, -4, COL.red, prog(t, tNe - 0.1, tNe + 0.2), 58);
  }
});
// 5 Every tap, the chip uses that key to make a brand-new code, just for that one payment.
SC.push((lt, t) => {
  themeBg('blue', t, 19);
  const tEv = wt(5, 'every'), tKe = wt(5, 'key'), tBr = wt(5, 'brand-new'), tOn = wt(5, 'one');
  const taps = [tBr - 0.15, tBr + 0.75, tBr + 1.5];
  const bump = taps.reduce((a, ta) => Math.max(a, Math.sin(Math.PI * clamp((t - ta + 0.25) / 0.3))), 0);
  bankCard(300, 860 - 26 * bump, 0.42, t, { rot: -6, chip: 0.4 + 0.6 * bump });
  const [chx, chy] = cardChipPt(300, 860 - 26 * bump, 0.42, -6);
  emoji('🔑', chx + 150, chy - 160, 90, prog(t, tKe - 0.2, tKe + 0.1), -12);
  taps.forEach((ta, k) => {
    const p = eob(prog(t, ta - 0.2, ta + 0.2)); if (p <= 0) return;
    const ty = 1100 + k * 175;
    ctx.save(); ctx.globalAlpha = clamp(p * 1.5); codeTicket(lerp(chx, 620, clamp(p)), lerp(chy, ty, clamp(p)), 0.66 * clamp(p, 0.2, 1.2), t, CODES[k], { rot: -3 + k * 3 }); ctx.restore();
  });
  sticker('EVERY TAP', 740, 820, 5, COL.cyan, '#0A0A12', prog(t, tEv - 0.1, tEv + 0.2), 52, '👆');
  if (t > tBr - 0.2) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; blob(620, 1270, 420, COL.pink, 0.16 * prog(t, tBr - 0.2, tBr + 0.3)); ctx.restore(); }
  stamp('1 CODE = 1 PAYMENT', 540, 1610, -4, COL.yellow, prog(t, tOn - 0.1, tOn + 0.2), 56);
});
// 6 It's mixed from the payment's details, like the amount, and a random number from the card machine.
SC.push((lt, t) => {
  themeBg('teal', t, 21);
  const tMi = wt(6, 'mixed'), tDe = wt(6, 'details'), tAm = wt(6, 'amount'), tRa = wt(6, 'random'), tNu = wt(6, 'number'), tMa = wt(6, 'machine');
  const CX = 540, CY = 1150;
  const sw = Math.sin(t * 5) * 0.03 * prog(t, tMi - 0.2, tMi + 0.3);
  ctx.save(); ctx.translate(CX, CY); ctx.rotate(sw); ctx.translate(-CX, -CY);
  bigChip(CX, CY, 0.68, t, { xray: 1, glow: 0.3 + 0.3 * prog(t, tMa, tMa + 0.3) });
  emoji('🔑', CX, CY + 18, 170, 1, -14);
  ctx.restore();
  // ingredients fly into the chip
  const ing = (text, bgc, fg, emo, x0, y0, tShow, tGo) => {
    const p = prog(t, tShow - 0.1, tShow + 0.2); if (p <= 0) return;
    const g = eio(prog(t, tGo, tGo + 0.55)); if (g >= 1) return;
    ctx.save(); ctx.globalAlpha = 1 - g * g; sticker(text, lerp(x0, CX, g), lerp(y0, CY, g), lerp(-5, 0, g), bgc, fg, p * (1 - 0.6 * g), 44, emo); ctx.restore();
  };
  ing('DATE: 15 DEC', '#FFFFFF', '#0A0A12', '🗓️', 300, 790, tDe, tDe + 0.6);
  ing('AMOUNT: 2.50', COL.green, '#0A0A12', '💰', 300, 790, tAm, tAm + 0.55);
  const tp = eob(prog(t, tRa - 0.4, tRa));
  if (tp > 0) payTerminal(850, 1500, 0.4 * tp, t, { screen: 'read', amount: '2.50' });
  ing('RANDOM: 4F7A', COL.yellow, '#0A0A12', '🎲', 640, 1290, tNu, tMa - 0.1);
  sticker('MIXED!', 780, 790, 5, COL.cyan, '#0A0A12', prog(t, tMi - 0.1, tMi + 0.2) * (t < tDe + 0.4 ? 1 : 0), 56, '🌀');
  // out pops this payment's code
  const op = eob(prog(t, tMa + 0.05, tMa + 0.4));
  if (op > 0) { ctx.save(); ctx.globalAlpha = clamp(op); codeTicket(CX - 40, lerp(CY, 1520, clamp(op)), 0.55 * clamp(op, 0.3, 1.2), t, CODES[0], { rot: -3 }); ctx.restore(); }
});
// 7 Your bank checks the code, so it knows your real card was there.
SC.push((lt, t) => {
  themeBg('green', t, 23);
  const tBa = wt(7, 'bank'), tCh = wt(7, 'checks'), tKn = wt(7, 'knows'), tRe = wt(7, 'real');
  payTerminal(300, 1250, 0.6, t, { screen: t > tRe ? 'ok' : 'read', amount: '2.50' });
  emoji('🏦', 790, 960, 250, prog(t, tBa - 0.3, tBa + 0.05), 0);
  const go = eio(prog(t, tBa, tCh + 0.4));
  if (go > 0 && go < 1) { const x = lerp(330, 760, go), y = lerp(1100, 1010, go) - Math.sin(Math.PI * go) * 160; codeTicket(x, y, 0.42, t, CODES[0], { rot: lerp(-8, 6, go) }); }
  if (go >= 1) codeTicket(790, 1220, 0.5, t, CODES[0], { rot: 4 });
  const cp = prog(t, tCh - 0.1, tCh + 0.4);
  if (cp > 0) emoji('🔍', 760 + Math.sin(t * 6) * 50 * (1 - prog(t, tKn, tKn + 0.3)), 1190, 170, cp, -10);
  emoji('✅', 930, 830, 130, prog(t, tRe - 0.2, tRe + 0.1), 6);
  const back = prog(t, tRe - 0.5, tRe);
  if (back > 0 && back < 1) photonPath([[760, 1060], [330, 1110]], t, { reach: back, color: COL.green, speed: 500, spacing: 60, r: 11 });
  stamp('REAL CARD!', 540, 1610, -5, COL.green, prog(t, tRe - 0.1, tRe + 0.2), 84);
});
// 8 So a recorded code is useless: it only works once. A gadget might grab your card number, but without the key, it can't make new codes.
SC.push((lt, t) => {
  const tRe = wt(8, 'recorded'), tUs = wt(8, 'useless'), tOn = wt(8, 'once'), tGa = wt(8, 'gadget'), tNu = wt(8, 'number'), tWi = wt(8, 'without'), tKe = wt(8, 'key'), tCo = wt(8, 'codes');
  if (t < tGa - 0.35) {
    themeBg('red', t, 25);
    spyGadget(290, 1330, 0.85, t, { rec: 0, screen: 'code', text: CODES[0] });
    emoji('🕵️', 150, 1530, 150, 1, 8);
    payTerminal(800, 1150, 0.6, t, { screen: t > tUs - 0.1 ? 'no' : (t > tRe ? 'read' : 'tap'), amount: '9.99' });
    const mv = eo(prog(t, tRe - 0.3, tRe + 0.4));
    codeTicket(lerp(300, 520, mv), lerp(1170, 990, mv), lerp(0.4, 0.55, mv), t, CODES[0], { rot: lerp(-6, -10, mv), used: prog(t, tOn - 0.15, tOn + 0.2) });
    stamp('USELESS!', 540, 760, -5, COL.red, prog(t, tUs - 0.1, tUs + 0.2), 84);
    sticker('WORKS ONCE', 600, 1600, -4, COL.yellow, '#0A0A12', prog(t, tOn - 0.1, tOn + 0.2), 52, '1️⃣');
  } else {
    themeBg('dark', t, 27);
    bankCard(560, 860, 0.48, t, { rot: -6, chip: 0.6 });
    const gx = 300, gy = 1320, gs = 0.85, [ax, ay] = spyTip(gx, gy, gs);
    photonPath([[480, 960], [ax, ay]], t, { reach: prog(t, tGa - 0.2, tNu - 0.2) * (t < tWi ? 1 : 0), color: COL.green, speed: 420, spacing: 54, r: 10 });
    spyGadget(gx, gy, gs, t, { rec: t < tWi ? 1 : 0, screen: t > tNu - 0.15 ? 'num' : 'rec' });
    sticker('MAYBE THE NUMBER', 540, 1580, -3, COL.yellow, '#0A0A12', prog(t, tNu - 0.1, tNu + 0.2) * (t < tWi - 0.1 ? 1 : 0), 46, '🔢');
    const kp = prog(t, tKe - 0.3, tKe + 0.1);
    if (kp > 0) { emoji('🔑', 760, 1320, 170, kp, -12); noSign(760, 1320, 115, prog(t, tKe, tKe + 0.3)); }
    sticker('NO KEY', 760, 1520, 4, COL.red, '#FFFFFF', prog(t, tWi - 0.1, tWi + 0.2) * (t < tCo - 0.3 ? 1 : 0), 46, '🚫');
    stamp('NO NEW CODES!', 540, 1610, -4, COL.red, prog(t, tCo - 0.1, tCo + 0.2), 70);
  }
});
// 9 Most phone wallets go further: they don't even send your real card number. They send a stand-in number instead, called a token.
SC.push((lt, t) => {
  themeBg('purple', t, 29);
  const tFu = wt(9, 'further'), tDo = wt(9, "don't"), tRe = wt(9, 'real'), tSt = wt(9, 'stand-in'), tIn = wt(9, 'instead'), tTo = wt(9, 'token');
  const tok = t > tSt - 0.15;
  callPhone({ x: 360, y: 1190, s: 0.62, t, content: walletScreen({ token: tok, state: 'hold' }) });
  // the real number, not sent
  const rp = eob(prog(t, tDo - 0.6, tDo - 0.2));
  if (rp > 0) {
    ctx.save(); ctx.translate(760, 960); ctx.rotate(4 * Math.PI / 180); ctx.scale(rp, rp);
    RR(-200, -60, 400, 120, 20); ctx.fillStyle = 'rgba(10,10,20,0.85)'; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = COL.yellow; ctx.stroke();
    txt('REAL NUMBER', 0, -26, 26, COL.yellow, { font: 'Plex', weight: 600 }); txt('1234 5678 9012 3456', 0, 18, 30, '#FFFFFF', { font: 'Plex', weight: 600 });
    const sp = eo(prog(t, tRe - 0.1, tRe + 0.3));
    if (sp > 0) { ctx.strokeStyle = COL.red; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-190, 40); ctx.lineTo(-190 + 380 * sp, 40 - 80 * sp); ctx.stroke(); }
    ctx.restore();
  }
  sticker('NOT SENT', 760, 1100, -4, COL.red, '#FFFFFF', prog(t, tRe - 0.1, tRe + 0.2) * (t < tSt - 0.3 ? 1 : 0), 48, '🙅');
  sticker('ONE STEP FURTHER', 540, 720, -4, COL.cyan, '#0A0A12', prog(t, tFu - 0.2, tFu + 0.1) * (t < tDo - 0.3 ? 1 : 0), 50, '🚀');
  const sp2 = prog(t, tSt - 0.1, tSt + 0.25);
  if (sp2 > 0) sticker('STAND-IN NUMBER', 540, 720, 3, COL.yellow, '#0A0A12', sp2, 50, '🎭');
  label('TOKEN', 470, 1205, 700, 1330, prog(t, tTo - 0.25, tTo + 0.2), COL.yellow, 'left');
  if (tok) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; blob(360, 1200, 200, COL.yellow, 0.25 * prog(t, tSt - 0.15, tSt + 0.3) * (0.7 + 0.3 * Math.sin(t * 6))); ctx.restore(); }
});
// 10 Pay with a phone, then check the receipt. The last 4 digits might not match your card!
SC.push((lt, t) => {
  themeBg('gold', t, 31);
  const tPa = wt(10, 'pay'), tCh = wt(10, 'check'), tRc = wt(10, 'receipt'), tLa = wt(10, 'last'), t4 = wt(10, '4'), tMa = wt(10, 'match');
  const up = eo(prog(t, tCh - 0.3, tRc + 0.3));
  if (t < tCh - 0.1) callPhone({ x: 330, y: 1180, s: 0.55, t, content: walletScreen({ token: true, state: 'done' }) });
  else receipt(330, lerp(1750, 1130, up), 0.88, t, { hi: prog(t, t4 - 0.2, t4 + 0.2), last: '0718' });
  const cx = 740, cy = 960, cs = 0.42, rot = 6;
  bankCard(cx, cy, cs, t, { rot });
  const [lx, ly] = cardPt(cx, cy, cs, rot, 200, 112);
  circleAnno(lx, ly, 56, 36, prog(t, t4 - 0.1, t4 + 0.4), COL.red);
  sticker('TRY IT!', 740, 760, 5, COL.cyan, '#0A0A12', prog(t, tPa - 0.1, tPa + 0.2) * (t < tLa - 0.2 ? 1 : 0), 54, '🧾');
  const mp = eob(prog(t, tMa - 0.2, tMa + 0.15));
  if (mp > 0) {
    ctx.save(); ctx.translate(740, 1320); ctx.rotate(-3 * Math.PI / 180); ctx.scale(mp, mp);
    RR(-200, -150, 400, 300, 30); ctx.fillStyle = 'rgba(10,10,20,0.82)'; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = COL.yellow; ctx.stroke();
    txt('0718', 0, -80, 76, COL.yellow, { font: 'Plex', weight: 600 }); txt('≠', 0, 0, 80, COL.red, { stroke: 10 }); txt('3456', 0, 80, 76, '#FFFFFF', { font: 'Plex', weight: 600 });
    ctx.restore();
  }
});
// 11 CTA
SC.push(T.cta(11, 133));
// 12 Closer -> loops into the hook (the card next to the card machine)
SC.push((lt, t) => {
  const tSo = wt(12, 'someone'), tAs = wt(12, 'asks');
  hookScene(t, {});
  bubble('IS TAPPING SAFE?', 540, 1600, COL.yellow, prog(t, tAs - 0.2, tAs + 0.1) * (1 - prog(t, TL.duration - 0.45, TL.duration - 0.1)), 1);
  emoji('🤔', 880, 820, 140, prog(t, tSo - 0.2, tSo + 0.1) * (1 - prog(t, TL.duration - 0.45, TL.duration - 0.1)), 8);
});

function CUTS(idx) {
  if (idx === 3) return [wt(4, 'it') - 0.12];
  if (idx === 7) return [wt(8, 'gadget') - 0.35];
  return [];
}
function IMPACTS() { return [[wt(2, 'beep'), 8], [wt(4, 'key'), 10], [wt(8, 'useless'), 12], [wt(8, 'codes'), 10], [wt(9, 'token'), 8], [wt(10, 'match'), 10]]; }
