// Day 5 long video, chapter 2: how a card with no battery gets its power (inductive coupling).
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
// 1 Chapter card
SC.push(T.chapter({ kicker: 'CHAPTER 2', lines: ['A CARD WITH', 'NO BATTERY'], prop: '🔋', seed: 83, theme: 'gold' }));
// 2 Inside the plastic: a loop of thin copper wire, wound a few times: the antenna
SC.push((lt, t) => {
  xrayBg(t);
  const tHi = wt(2, 'hidden'), tCu = wt(2, 'copper'), tWo = wt(2, 'wound'), tAn = wt(2, 'antenna');
  const x = 540, y = 1150, s = 1.05, p = prog(t, tHi - 0.1, tCu), top = y - 290 * s, bot = y + 290 * s, sy = lerp(top, bot, p);
  bankCard(x, y, s, t, {});
  if (p > 0) { ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, sy); ctx.clip(); bankCard(x, y, s, t, { xray: 1, current: prog(t, tAn - 0.3, tAn + 0.3) * 0.6 }); ctx.restore(); if (p < 1) scanLine(sy); }
  label('COPPER WIRE', x + 300 * s, y - 244 * s, 1040, 760, prog(t, tCu - 0.1, tCu + 0.4), '#FFB27A', 'right');
  sticker('WOUND A FEW TIMES', 540, 1560, -4, COL.orange, '#0A0A12', prog(t, tWo - 0.1, tWo + 0.2) * (t < tAn - 0.3 ? 1 : 0), 54, '🌀');
  stamp('THE ANTENNA', 540, 1580, -5, COL.yellow, prog(t, tAn - 0.1, tAn + 0.2), 80);
});
// 3 The machine has a coil too; electricity rushing back and forth makes an invisible magnetic field
SC.push((lt, t) => {
  const tCo = wt(3, 'coil'), tEl = wt(3, 'electricity'), tBa = wt(3, 'back'), tIn = wt(3, 'invisible'), tMa = wt(3, 'magnetic');
  if (t < tEl - 0.12) {
    xrayBg(t);
    payTerminal(540, 1230, 1.0, t, { screen: 'tap', coil: prog(t, tCo - 0.4, tCo + 0.2) });
    label('COIL OF WIRE', 540 + 150, 1230 - 330, 1040, 760, prog(t, tCo - 0.1, tCo + 0.4), '#FFB27A', 'right');
  } else {
    themeBg('dark', t, 41);
    readerSide(540, 1420, t, { current: prog(t, tBa - 0.3, tBa + 0.2), field: prog(t, tMa - 0.4, tMa + 0.3), n: 4, rx: 90, ry: 120 });
    sticker('BACK AND FORTH', 540, 1660, -3, COL.yellow, '#0A0A12', prog(t, tBa - 0.1, tBa + 0.2) * (t < tMa - 0.2 ? 1 : 0), 52, '↔️');
    label('MAGNETIC FIELD', 540 + 180, 1480 - 480, 1040, 760, prog(t, tMa - 0.1, tMa + 0.4), FIELDC, 'right');
    sticker('INVISIBLE', 300, 760, -6, COL.purple, '#FFFFFF', prog(t, tIn - 0.1, tIn + 0.2), 50, '👻');
  }
});
// 4 Bring the card close: the flipping field pushes electricity round the card's loop. Same trick as a wireless charger.
SC.push((lt, t) => {
  const tCl = wt(4, 'close'), tPu = wt(4, 'pushes'), tIt = wt(4, "it's"), tWi = wt(4, 'wireless'), tCh = wt(4, 'charger');
  if (t < tPu - 0.12) {
    themeBg('dark', t, 43);
    readerSide(540, 1460, t, { current: 1, field: 1, n: 4, rx: 90, ry: 110 });
    const cy = lerp(780, 1250, eo(prog(t, tCl - 0.6, tCl + 0.3)));
    cardSide(540, cy, t, { current: cy > 1150 ? 1 : 0, chip: 0 });
    sticker('CLOSER...', 300, 760, -6, COL.cyan, '#0A0A12', prog(t, tCl - 0.1, tCl + 0.2), 50, '🤏');
  } else if (t < tIt - 0.12) {
    xrayBg(t);
    payTerminal(540, 1550, 0.75, t, { screen: 'read', ripple: 1 });
    bankCard(540, 1020, 0.95, t, { xray: 1, current: prog(t, tPu - 0.2, tPu + 0.2), rot: -3 });
    sticker('ELECTRICITY FLOWS!', 540, 760, -4, COL.yellow, '#0A0A12', prog(t, tPu - 0.1, tPu + 0.2), 54, '⚡');
  } else {
    themeBg('green', t, 45);
    chargerPad(540, 1250, 360, t, prog(t, tWi - 0.2, tWi + 0.2));
    callPhone({ x: 540, y: 1220, s: 0.82, t, content: chargingScreen });
    sticker('SAME TRICK', 540, 760, -4, COL.green, '#0A0A12', prog(t, tIt - 0.1, tIt + 0.2), 58, '🔁');
    label('WIRELESS CHARGER', 540 - 300, 1250 + 220, 120, 1660, prog(t, tCh - 0.3, tCh + 0.2), FIELDC, 'left');
  }
});
// 5 That little bit of power wakes up the chip, long enough for a quick chat with the machine
SC.push((lt, t) => {
  themeBg('blue', t, 47);
  const tPo = wt(5, 'power'), tWa = wt(5, 'wakes'), tCh = wt(5, 'chat');
  const aw = prog(t, tWa - 0.2, tWa + 0.2);
  payTerminal(800, 1350, 0.62, t, { screen: aw > 0.5 ? 'read' : 'tap', ripple: 1 });
  bankCard(360, 1060, 0.62, t, { rot: -8, chip: aw * (0.8 + 0.2 * Math.sin(t * 8)) });
  const [chx, chy] = cardChipPt(360, 1060, 0.62, -8);
  if (aw < 1) { ctx.save(); ctx.globalAlpha = 1 - aw; txt('Z z z', chx + 60, chy - 160, 64, '#9AA3B8', { stroke: 8 }); ctx.restore(); }
  if (aw > 0) emoji('⚡', chx - 10, chy - 140, 110, aw, -10);
  sticker('CHIP WAKES UP!', 540, 760, -4, COL.green, '#0A0A12', prog(t, tWa - 0.1, tWa + 0.2) * (t < tCh - 0.4 ? 1 : 0), 56, '😃');
  bubble('HELLO!', 360, 1400, COL.cyan, prog(t, tCh - 0.3, tCh), 1);
  bubble('HI THERE!', 760, 860, COL.yellow, prog(t, tCh, tCh + 0.3), -1);
});
// 6 The chip answers by making tiny changes to the machine's own field, and the machine reads them
SC.push((lt, t) => {
  themeBg('dark', t, 49);
  const tAn = wt(6, 'answers'), tTi = wt(6, 'tiny'), tCh = wt(6, 'changes'), tRe = wt(6, 'reads');
  const mod = prog(t, tTi - 0.3, tTi + 0.2);
  const flick = mod > 0 ? (Math.floor(t * 10) % 3 === 0 ? 0.55 : 1) : 1;
  readerSide(540, 1460, t, { current: 1, field: flick, n: 4, rx: 90, ry: 110 });
  cardSide(540, 1250, t, { current: 1, chip: 1 });
  const dp = prog(t, tCh - 0.3, tCh + 0.2);
  if (dp > 0) { const bits = '1011001'; for (let i = 0; i < bits.length; i++) { const q = (t * 0.9 + i / bits.length) % 1;
    ctx.save(); ctx.globalAlpha = dp * Math.min(1, (1 - q) * 3); txt(bits[i], 380 + i * 55, lerp(1230, 1450, q), 44, COL.green, { font: 'Plex', weight: 600, stroke: 6 }); ctx.restore(); } }
  payTerminal(860, 800, 0.36, t, { screen: t > tRe - 0.1 ? 'read' : 'tap' });
  sticker('TINY CHANGES', 360, 760, -5, COL.pink, '#FFFFFF', prog(t, tTi - 0.1, tTi + 0.2), 52, '〰️');
  sticker('THE MACHINE READS THEM', 540, 1680, 3, COL.green, '#0A0A12', prog(t, tRe - 0.1, tRe + 0.2), 46, '👀');
});
// 7 Reading your card usually takes less than half a second
SC.push(T.statement({ theme: 'gold', seed: 71, lines: ['LESS THAN', 'HALF A SECOND!'], at: { beat: 7, word: 'less', off: -0.1 }, size: 106, color: COL.yellow, prop: '⏱️', propY: 1560, s: 0.6 }));
// 8 Pull the card away: the power is gone. That's why your card never needs charging.
SC.push((lt, t) => {
  themeBg('purple', t, 51);
  const tAw = wt(8, 'away'), tGo = wt(8, 'gone'), tNe = wt(8, 'never'), tCh = wt(8, 'charging');
  const out = eio(prog(t, tAw - 0.4, tGo));
  payTerminal(800, 1350, 0.62, t, { screen: 'ok', ripple: 1 - out });
  const cx = lerp(640, 300, out), cy = lerp(1120, 960, out);
  bankCard(cx, cy, 0.6, t, { rot: -8, chip: 1 - prog(t, tGo - 0.3, tGo + 0.1) });
  if (t > tGo) { const [chx, chy] = cardChipPt(cx, cy, 0.6, -8); ctx.save(); ctx.globalAlpha = prog(t, tGo, tGo + 0.4); txt('Z z z', chx + 60, chy - 160, 64, '#9AA3B8', { stroke: 8 }); ctx.restore(); }
  const np = prog(t, tNe - 0.2, tNe + 0.1);
  if (np > 0) { emoji('🔌', 300, 1480, 170, np, -10); ctx.save(); ctx.translate(300, 1480); ctx.lineCap = 'round'; ctx.strokeStyle = COL.red; ctx.lineWidth = 20; const q = eo(prog(t, tNe, tNe + 0.4));
    ctx.beginPath(); ctx.moveTo(-90, -90); ctx.lineTo(-90 + 180 * q, -90 + 180 * q); ctx.stroke(); ctx.restore(); }
  sticker('POWER GONE', 540, 760, -4, COL.red, '#FFFFFF', prog(t, tGo - 0.1, tGo + 0.2) * (t < tNe - 0.3 ? 1 : 0), 56, '💤');
  stamp('NEVER NEEDS CHARGING', 540, 1700, -4, COL.green, prog(t, tCh - 0.2, tCh + 0.1), 62);
});
function CUTS(idx) {
  if (idx === 2) return [wt(3, 'electricity') - 0.12];
  if (idx === 3) return [wt(4, 'pushes') - 0.12, wt(4, "it's") - 0.12];
  return [];
}
function IMPACTS() { return [[wt(1, 'chapter'), 12], [wt(2, 'antenna'), 10], [wt(4, 'pushes'), 10], [wt(7, 'less'), 10]]; }
