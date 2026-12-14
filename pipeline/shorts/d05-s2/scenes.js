// Day 5 Short 2: how a bank card works without a battery (reuses the tap-to-pay props from the d05 long video)
const SC = [];
function scanLine(sy, a = 1) { if (a <= 0) return; ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rgba(COL.cyan, 0.7 * a); ctx.fillRect(60, sy - 4, W - 120, 8); blob(540, sy, 360, COL.cyan, 0.3 * a); ctx.restore(); }
function xrayBg(t) { bg('#03303A', '#010B10'); grid('#3EE7FF', 0.07, 90, t); ctx.save(); ctx.globalCompositeOperation = 'lighter'; blob(540, 1150, 800, '#1FD1C2', 0.16); ctx.restore(); }
function chargerPad(x, y, r, t, on) {
  circ(x, y, r); let g = ctx.createRadialGradient(x - r * 0.3, y - r * 0.3, 10, x, y, r); g.addColorStop(0, '#4A5266'); g.addColorStop(1, '#1A1D25'); ctx.fillStyle = g; ctx.fill();
  ctx.lineWidth = 6; ctx.strokeStyle = '#5E667A'; ctx.stroke();
  if (on > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.lineWidth = 8; ctx.strokeStyle = rgba(FIELDC, 0.5 + 0.3 * Math.sin(t * 6)); circ(x, y, r - 22); ctx.stroke(); ctx.restore(); }
}
function chargingScreen(w, h, t) {
  let g = ctx.createLinearGradient(0, -h / 2, 0, h / 2); g.addColorStop(0, '#0A2A1A'); g.addColorStop(1, '#05140C'); ctx.fillStyle = g; ctx.fillRect(-w / 2, -h / 2, w, h);
  RR(-70, -140, 140, 260, 22); ctx.lineWidth = 8; ctx.strokeStyle = '#FFFFFF'; ctx.stroke(); RR(-30, -165, 60, 22, 6); ctx.fillStyle = '#FFFFFF'; ctx.fill();
  const lv = 0.45 + 0.4 * ((t * 0.25) % 1); RR(-56, 106 - 232 * lv, 112, 232 * lv, 14); ctx.fillStyle = COL.green; ctx.fill();
  txt('⚡', 0, -10, 90, '#FFFFFF');
  txt('CHARGING', 0, 220, 36, '#FFFFFF', { font: 'Plex', weight: 600 });
}
// red "not allowed" ring with a slash
function noSign(x, y, r, p) {
  if (p <= 0) return;
  const s = eob(clamp(p));
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.strokeStyle = COL.red; ctx.lineWidth = 18; ctx.lineCap = 'round';
  ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 10;
  circ(0, 0, r); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-r * 0.7, -r * 0.7); ctx.lineTo(r * 0.7, r * 0.7); ctx.stroke(); ctx.restore();
}
// A simple "tap" wave mark printed on the card, to the right of the chip (card-local centre WAVE_AT). Not any company's logo.
const WAVE_AT = [-160, -30];
function cardWaves(x, y, s, rot, t, hi = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot * Math.PI / 180); ctx.scale(s, s); ctx.translate(WAVE_AT[0], WAVE_AT[1]);
  if (hi > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; blob(30, 0, 150, COL.yellow, 0.45 * hi); ctx.restore(); }
  ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 9; ctx.lineCap = 'round';
  for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.arc(0, 0, 22 + 18 * k, -0.75, 0.75); ctx.stroke(); }
  ctx.restore();
}
function cardPt(x, y, s, rot, lx, ly) { const r = rot * Math.PI / 180; return [x + (lx * Math.cos(r) - ly * Math.sin(r)) * s, y + (lx * Math.sin(r) + ly * Math.cos(r)) * s]; }
// stopwatch: one full turn = 1 second. sec = turns so far; o.wedge 0..1 shades the part already used
function stopwatch(x, y, s, t, sec, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.save(); ctx.globalAlpha = 0.5; blob(14, 30, 360, '#000000', 0.6); ctx.restore();
  ctx.fillStyle = '#9AA3B8'; RR(-46, -345, 92, 44, 12); ctx.fill(); RR(-24, -312, 48, 40, 8); ctx.fill();
  circ(0, 0, 280); ctx.fillStyle = '#F4F6FA'; ctx.fill(); ctx.lineWidth = 24; ctx.strokeStyle = '#3A4152'; ctx.stroke();
  for (let k = 0; k < 10; k++) { ctx.save(); ctx.rotate(k * Math.PI / 5); ctx.fillStyle = '#1A1D25'; RR(-6, -252, 12, k ? 30 : 48, 4); ctx.fill(); ctx.restore(); }
  if (o.wedge > 0) { ctx.save(); ctx.globalAlpha = 0.5 * o.wedge; ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 236, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * clamp(sec)); ctx.closePath(); ctx.fillStyle = COL.green; ctx.fill(); ctx.restore(); }
  txt('1 SEC', 0, -170, 40, '#5E667A', { font: 'Plex', weight: 600 });
  ctx.save(); ctx.rotate(Math.PI * 2 * sec); ctx.strokeStyle = '#FF3B3B'; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(0, 40); ctx.lineTo(0, -228); ctx.stroke(); ctx.restore();
  circ(0, 0, 24); ctx.fillStyle = '#FF3B3B'; ctx.fill();
  ctx.restore();
}
const HOOK_Y = t => 1080 + Math.sin(t * 2) * 12;
function hookScene(t, o = {}) {
  themeBg('blue', t, 5);
  if (o.rings > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.lineWidth = 8; for (let k = 0; k < 4; k++) { const q = (t * 0.9 + k / 4) % 1; ctx.strokeStyle = rgba(FIELDC, 0.6 * o.rings * (1 - q)); circ(540, HOOK_Y(t), 300 + q * 320); ctx.stroke(); } ctx.restore(); }
  bankCard(540, HOOK_Y(t), 0.95 * (o.pop === undefined ? 1 : o.pop), t, { rot: -6, chip: o.chip || 0 });
}

// 1 Hook: your bank card has a computer chip inside, but no battery. So where does its power come from?
SC.push((lt, t) => {
  const tCh = wt(1, 'chip'), tNo = wt(1, 'no'), tWh = wt(1, 'where'), tPo = wt(1, 'power');
  const chipOn = prog(t, tCh - 0.2, tCh + 0.2);
  hookScene(t, { chip: chipOn * (0.75 + 0.25 * Math.sin(t * 6)) });
  const [chx, chy] = cardChipPt(540, HOOK_Y(t), 0.95, -6);
  label('COMPUTER CHIP', chx, chy - 40, 80, 700, prog(t, tCh - 0.1, tCh + 0.4), COL.green, 'left');
  const pb = prog(t, tNo - 0.15, tNo + 0.15), pbOut = prog(t, tWh - 0.3, tWh);
  if (pb > 0 && pbOut < 1) { ctx.save(); ctx.globalAlpha = 1 - pbOut; emoji('🔋', 800, 1520, 150, pb, -8); noSign(800, 1520, 105, pb); ctx.restore(); }
  sticker('NO BATTERY!', 340, 1530, -5, COL.red, '#FFFFFF', pb * (1 - pbOut), 58, '');
  bigQ(820, 1480, eob(prog(t, tWh - 0.2, tWh + 0.2)), t, 280);
  sticker('POWER?', 320, 1530, 4, COL.yellow, '#0A0A12', prog(t, tPo - 0.1, tPo + 0.2), 62, '⚡');
});
// 2 Tap it on the card machine, and in a blink, you've paid.
SC.push((lt, t) => {
  themeBg('purple', t, 7);
  const tTa = wt(2, 'tap'), tCa = wt(2, 'card'), tMa = wt(2, 'machine'), tBl = wt(2, 'blink'), tPa = wt(2, 'paid');
  const inP = eio(prog(t, tTa - 0.1, tCa + 0.1)), outP = eio(prog(t, tPa - 0.25, tPa + 0.35));
  const screen = t < tMa - 0.1 ? 'tap' : (t < tPa - 0.2 ? 'read' : 'ok');
  payTerminal(540, 1230, 0.85, t, { screen, ripple: t < tPa - 0.2 ? 1 : 0, amount: '12.50' });
  const cx = lerp(lerp(920, 560, inP), 880, outP), cy = lerp(lerp(700, 1010, inP), 760, outP), rot = lerp(lerp(24, -8, inP), 14, outP);
  bankCard(cx, cy, 0.5, t, { rot, chip: screen === 'read' ? 0.8 : 0 });
  sticker('BEEP!', 260, 800, -8, COL.yellow, '#0A0A12', prog(t, tBl - 0.1, tBl + 0.2), 60, '🔊');
  emoji('✅', 840, 1480, 150, prog(t, tPa - 0.05, tPa + 0.25), 8);
});
// 3 But a chip can't work without electricity. So what wakes it up?
SC.push((lt, t) => {
  themeBg('blue', t, 9);
  const tEl = wt(3, 'electricity'), tWh = wt(3, 'what');
  bankCard(380, 1240, 0.6, t, { rot: -8 });
  const [chx, chy] = cardChipPt(380, 1240, 0.6, -8);
  ctx.save(); ctx.globalAlpha = 0.65 + 0.35 * Math.sin(t * 3); txt('Z z z', chx + 90, chy - 205 - 10 * Math.sin(t * 2), 64, '#9AA3B8', { stroke: 8 }); ctx.restore();
  const pe = prog(t, tEl - 0.1, tEl + 0.2);
  if (pe > 0) { emoji('⚡', 820, 1500, 140, pe, 10); noSign(820, 1500, 100, pe); }
  bigQ(760, 930, eob(prog(t, tWh - 0.2, tWh + 0.25)), t, 300);
});
// 4 Inside the plastic: a loop of thin copper wire, wound round a few times: the antenna
SC.push((lt, t) => {
  xrayBg(t);
  const tHi = wt(4, 'hidden'), tCu = wt(4, 'copper'), tWo = wt(4, 'wound'), tAn = wt(4, 'antenna');
  const x = 540, y = 1150, s = 1.05, p = prog(t, tHi - 0.1, tCu), top = y - 290 * s, bot = y + 290 * s, sy = lerp(top, bot, p);
  bankCard(x, y, s, t, {});
  if (p > 0) { ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, sy); ctx.clip(); bankCard(x, y, s, t, { xray: 1, current: prog(t, tAn - 0.3, tAn + 0.3) * 0.6 }); ctx.restore(); if (p < 1) scanLine(sy); }
  label('COPPER WIRE', x + 300 * s, y - 244 * s, 1040, 760, prog(t, tCu - 0.1, tCu + 0.4), '#FFB27A', 'right');
  sticker('WOUND A FEW TIMES', 540, 1560, -4, COL.orange, '#0A0A12', prog(t, tWo - 0.1, tWo + 0.2) * (t < tAn - 0.3 ? 1 : 0), 54, '🌀');
  stamp('THE ANTENNA', 540, 1580, -5, COL.yellow, prog(t, tAn - 0.1, tAn + 0.2), 80);
});
// 5 The card machine has a coil of wire too, and it makes an invisible magnetic field. It flips back and forth 13 million+ times a second.
SC.push((lt, t) => {
  const tCo = wt(5, 'coil'), tMk = wt(5, 'makes'), tIn = wt(5, 'invisible'), tMa = wt(5, 'magnetic'), tTh = wt(5, 'that'), tFl = wt(5, 'flips'), t13 = wt(5, '13'), tTi = wt(5, 'times');
  if (t < tMk - 0.12) {
    xrayBg(t);
    payTerminal(540, 1230, 1.0, t, { amount: '12.50', screen: 'tap', coil: prog(t, tCo - 0.4, tCo + 0.2) });
    label('COIL OF WIRE', 540 + 150, 1230 - 330, 1040, 760, prog(t, tCo - 0.1, tCo + 0.4), '#FFB27A', 'right');
  } else if (t < tTh - 0.12) {
    themeBg('dark', t, 41);
    readerSide(540, 1420, t, { current: 1, field: prog(t, tIn - 0.4, tMa + 0.2), n: 4, rx: 90, ry: 120 });
    label('MAGNETIC FIELD', 540 + 180, 1480 - 480, 1040, 760, prog(t, tMa - 0.1, tMa + 0.4), FIELDC, 'right');
    sticker('INVISIBLE', 300, 760, -6, COL.purple, '#FFFFFF', prog(t, tIn - 0.1, tIn + 0.2), 50, '👻');
  } else {
    themeBg('dark', t, 43);
    const fast = prog(t, tFl - 0.2, tFl + 0.2);
    readerSide(540, 1500, t, { current: 1, field: 1, n: 4, rx: 90, ry: 105, flip: lerp(0.9, 0.16, fast) });
    const p = eo(prog(t, t13 - 0.2, tTi + 0.2));
    if (p > 0) {
      const v = Math.round(lerp(0, 13000000, p) / 1000) * 1000;
      ctx.save(); ctx.translate(540, 830); const pop = 1 + 0.06 * Math.sin(Math.PI * clamp((t - tTi - 0.2) / 0.3)); ctx.scale(pop, pop);
      ctx.globalCompositeOperation = 'lighter'; blob(0, 0, 420, COL.yellow, 0.25); ctx.globalCompositeOperation = 'source-over';
      txt(v.toLocaleString('en-US') + (p >= 1 ? '+' : ''), 0, 0, 118, COL.yellow, { stroke: 14 }); ctx.restore();
      txt('TIMES EVERY SECOND', 540, 960, 52, '#FFFFFF', { stroke: 10 });
    } else sticker('FLIP! FLOP!', 540, 820, -4, COL.cyan, '#0A0A12', prog(t, tFl - 0.1, tFl + 0.2), 60, '🔄');
  }
});
// 6 Bring your card close: the flipping field pushes electricity around the copper loop. Same trick as a wireless charger.
SC.push((lt, t) => {
  const tCl = wt(6, 'close'), tPu = wt(6, 'pushes'), tIt = wt(6, "it's"), tWi = wt(6, 'wireless'), tCh = wt(6, 'charger');
  if (t < tPu - 0.12) {
    themeBg('dark', t, 45);
    readerSide(540, 1460, t, { current: 1, field: 1, n: 4, rx: 90, ry: 110 });
    const cy = lerp(780, 1250, eo(prog(t, tCl - 0.6, tCl + 0.3)));
    cardSide(540, cy, t, { current: cy > 1150 ? 1 : 0, chip: 0 });
    sticker('CLOSER...', 300, 760, -6, COL.cyan, '#0A0A12', prog(t, tCl - 0.1, tCl + 0.2), 50, '🤏');
  } else if (t < tIt - 0.12) {
    xrayBg(t);
    payTerminal(540, 1550, 0.75, t, { amount: '12.50', screen: 'read', ripple: 1 });
    bankCard(540, 1060, 0.95, t, { xray: 1, current: prog(t, tPu - 0.2, tPu + 0.2), rot: -3 });
    sticker('ELECTRICITY FLOWS!', 540, 760, -4, COL.yellow, '#0A0A12', prog(t, tPu - 0.1, tPu + 0.2), 54, '⚡');
  } else {
    themeBg('green', t, 47);
    chargerPad(540, 1180, 320, t, prog(t, tWi - 0.2, tWi + 0.2));
    callPhone({ x: 540, y: 1160, s: 0.72, t, content: chargingScreen });
    sticker('SAME TRICK', 540, 740, -4, COL.green, '#0A0A12', prog(t, tIt - 0.1, tIt + 0.2), 58, '🔁');
    label('WIRELESS CHARGER', 540 - 280, 1180 + 200, 100, 1590, prog(t, tCh - 0.3, tCh + 0.2), FIELDC, 'left');
  }
});
// 7 That little bit of power wakes up the chip, just long enough for a quick chat
SC.push((lt, t) => {
  themeBg('blue', t, 49);
  const tWa = wt(7, 'wakes'), tJu = wt(7, 'just'), tLo = wt(7, 'long'), tEn = wt(7, 'enough');
  const aw = prog(t, tWa - 0.2, tWa + 0.2);
  payTerminal(800, 1350, 0.62, t, { amount: '12.50', screen: aw > 0.5 ? 'read' : 'tap', ripple: 1 });
  bankCard(360, 1060, 0.62, t, { rot: -8, chip: aw * (0.8 + 0.2 * Math.sin(t * 8)) });
  const [chx, chy] = cardChipPt(360, 1060, 0.62, -8);
  if (aw < 1) { ctx.save(); ctx.globalAlpha = 1 - aw; txt('Z z z', chx + 60, chy - 160, 64, '#9AA3B8', { stroke: 8 }); ctx.restore(); }
  if (aw > 0) emoji('⚡', chx - 10, chy - 140, 110, aw, -10);
  sticker('CHIP WAKES UP!', 540, 760, -4, COL.green, '#0A0A12', prog(t, tWa - 0.1, tWa + 0.2) * (t < tJu - 0.1 ? 1 : 0), 56, '😃');
  bubble('HELLO!', 360, 1420, COL.cyan, prog(t, tLo - 0.2, tLo + 0.1), 1);
  bubble('HI THERE!', 760, 820, COL.yellow, prog(t, tEn + 0.1, tEn + 0.4), -1);
});
// 8 The chip answers by making tiny changes to the machine's field. The whole chat is usually over in less than a second.
SC.push((lt, t) => {
  const tAn = wt(8, 'answers'), tTi = wt(8, 'tiny'), tCh = wt(8, 'changes'), tAnd = wt(8, 'and'), tWh = wt(8, 'whole'), tOv = wt(8, 'over'), tLe = wt(8, 'less');
  if (t < tAnd - 0.12) {
    themeBg('dark', t, 51);
    const mod = prog(t, tTi - 0.3, tTi + 0.2);
    const flick = mod > 0 ? (Math.floor(t * 10) % 3 === 0 ? 0.55 : 1) : 1;
    readerSide(540, 1460, t, { current: 1, field: flick, n: 4, rx: 90, ry: 110 });
    cardSide(540, 1250, t, { current: 1, chip: 1 });
    const dp = prog(t, tCh - 0.3, tCh + 0.2);
    if (dp > 0) { const bits = '1011001'; for (let i = 0; i < bits.length; i++) { const q = (t * 0.9 + i / bits.length) % 1;
      ctx.save(); ctx.globalAlpha = dp * Math.min(1, (1 - q) * 3); txt(bits[i], 380 + i * 55, lerp(1230, 1450, q), 44, COL.green, { font: 'Plex', weight: 600, stroke: 6 }); ctx.restore(); } }
    payTerminal(860, 800, 0.36, t, { amount: '12.50', screen: 'read' });
    sticker('THE CHIP ANSWERS', 360, 760, -5, COL.cyan, '#0A0A12', prog(t, tAn - 0.1, tAn + 0.2) * (t < tTi - 0.2 ? 1 : 0), 46, '💬');
    sticker('TINY CHANGES', 360, 760, -5, COL.pink, '#FFFFFF', prog(t, tTi - 0.1, tTi + 0.2), 52, '〰️');
  } else {
    themeBg('gold', t, 53);
    const sec = 0.42 * eo(prog(t, tWh - 0.1, tOv + 0.1));
    stopwatch(540, 1090, 0.92, t, sec, { wedge: prog(t, tWh, tWh + 0.3) });
    if (t > tOv + 0.1) emoji('✅', 820, 830, 130, prog(t, tOv + 0.1, tOv + 0.35), 8);
    const ps = eob(prog(t, tLe - 0.15, tLe + 0.2));
    if (ps > 0) { ctx.save(); ctx.translate(540, 1540); ctx.rotate(-3 * Math.PI / 180); ctx.scale(ps, ps);
      txt('LESS THAN', 0, -55, 96, COL.yellow, { stroke: 16 }); txt('1 SECOND!', 0, 55, 96, COL.green, { stroke: 16 }); ctx.restore(); }
  }
});
// 9 That's why you tap so close: the field fades fast, and only reaches a few centimetres
SC.push((lt, t) => {
  themeBg('teal', t, 55);
  const tCl = wt(9, 'close'), tFa = wt(9, 'fades'), tFe = wt(9, 'few');
  readerSide(540, 1480, t, { current: 1, field: 1, n: 4, rx: 90, ry: 100 });
  const up = eio(prog(t, tFa - 0.2, tFa + 1.0));
  const cy = lerp(1300, 920, up), cur = clamp((cy - 1080) / 160);
  cardSide(540, cy, t, { current: cur, chip: cur });
  if (cur < 0.2) { const pz = clamp((0.2 - cur) / 0.2); ctx.save(); ctx.globalAlpha = pz; txt('Z z z', 390, cy - 70, 54, '#9AA3B8', { stroke: 8 }); ctx.restore(); emoji('❌', 860, cy - 10, 100, pz, 0); }
  // how far the field reaches
  const rp = prog(t, tFe - 0.3, tFe + 0.3);
  if (rp > 0) { ctx.save(); ctx.globalAlpha = rp; ctx.strokeStyle = COL.yellow; ctx.fillStyle = COL.yellow; ctx.lineWidth = 8; ctx.lineCap = 'round';
    const x0 = 110, ya = 1535, yb = lerp(1535, 1140, eo(rp)); ctx.beginPath(); ctx.moveTo(x0, ya); ctx.lineTo(x0, yb); ctx.stroke();
    [[ya, 1], [yb, -1]].forEach(([yy, d]) => { ctx.beginPath(); ctx.moveTo(x0, yy - d * 6); ctx.lineTo(x0 - 22, yy + d * 26); ctx.lineTo(x0 + 22, yy + d * 26); ctx.closePath(); ctx.fill(); });
    ctx.restore(); }
  sticker('TAP CLOSE!', 300, 720, -6, COL.cyan, '#0A0A12', prog(t, tCl - 0.1, tCl + 0.2) * (t < tFa - 0.15 ? 1 : 0), 54, '🤏');
  sticker('FADES FAST', 300, 720, -6, COL.red, '#FFFFFF', prog(t, tFa - 0.1, tFa + 0.2) * (t < tFe - 0.3 ? 1 : 0), 54, '📉');
  sticker('ONLY A FEW CM', 540, 720, -4, COL.yellow, '#0A0A12', prog(t, tFe - 0.2, tFe + 0.1), 56, '📏');
});
// 10 See a little wave symbol on your card? Then a copper loop is hiding inside!
SC.push((lt, t) => {
  themeBg('purple', t, 57);
  const tSe = wt(10, 'see'), tWv = wt(10, 'wave'), tCo = wt(10, 'copper'), tIn = wt(10, 'inside');
  const x = 540, y = 1120, s = 1.0, rot = -4;
  bankCard(x, y, s, t, { rot });
  cardWaves(x, y, s, rot, t, prog(t, tWv - 0.2, tWv + 0.2));
  const p = prog(t, tCo - 0.35, tCo + 0.45), top = y - 300, bot = y + 300, sy = lerp(top, bot, p);
  if (p > 0) { ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, sy); ctx.clip(); bankCard(x, y, s, t, { rot, xray: 1, current: prog(t, tIn - 0.3, tIn + 0.2) * 0.7 }); cardWaves(x, y, s, rot, t, 0); ctx.restore(); if (p < 1) scanLine(sy); }
  const [wx, wy] = cardPt(x, y, s, rot, WAVE_AT[0] + 25, WAVE_AT[1]);
  circleAnno(wx, wy, 80, 78, prog(t, tWv - 0.1, tWv + 0.5), COL.yellow);
  sticker('LOOK FOR THIS!', 540, 720, -4, COL.yellow, '#0A0A12', prog(t, tSe - 0.1, tSe + 0.2) * (t < tCo - 0.3 ? 1 : 0), 52, '👀');
  stamp('COPPER INSIDE!', 540, 1580, -5, COL.orange, prog(t, tIn - 0.1, tIn + 0.2), 72);
});
// 11 CTA
SC.push(T.cta(11, 131));
// 12 Closer -> loops into the hook (the card floating on its own)
SC.push((lt, t) => {
  const tTa = wt(12, 'tap'), tRe = wt(12, 'remember');
  hookScene(t, { rings: prog(t, tTa - 0.2, tTa + 0.2) * (1 - prog(t, tRe, tRe + 0.8)) });
});

function CUTS(idx) {
  if (idx === 4) return [wt(5, 'makes') - 0.12, wt(5, 'that') - 0.12];
  if (idx === 5) return [wt(6, 'pushes') - 0.12, wt(6, "it's") - 0.12];
  if (idx === 7) return [wt(8, 'and') - 0.12];
  return [];
}
function IMPACTS() { return [[wt(1, 'no'), 10], [wt(4, 'antenna'), 10], [wt(6, 'pushes'), 10], [wt(8, 'less'), 12], [wt(10, 'inside'), 10]]; }
