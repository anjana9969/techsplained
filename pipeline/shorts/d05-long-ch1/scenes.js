// Day 5 long video, chapter 1: NFC, the radio that only works up close.
const SC = [];
function router(x, y, s, t, a) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  RR(-120, -40, 240, 80, 20); ctx.fillStyle = '#E8ECF4'; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = '#5E667A'; ctx.stroke();
  [-70, 70].forEach(ax => { RR(ax - 8, -130, 16, 100, 8); ctx.fillStyle = '#C9D0DC'; ctx.fill(); });
  for (let k = 0; k < 4; k++) { circ(-60 + k * 40, 0, 8); ctx.fillStyle = k < 3 ? COL.green : '#FFD93D'; ctx.fill(); }
  ctx.restore();
  if (a > 0) { ctx.save(); ctx.lineWidth = 7; for (let k = 0; k < 5; k++) { const q = (t * 0.5 + k / 5) % 1; ctx.strokeStyle = rgba(COL.pink, 0.6 * a * (1 - q)); circ(x, y - 40 * s, 80 + q * 520); ctx.stroke(); } ctx.restore(); }
}
// 1 Chapter card
SC.push(T.chapter({ kicker: 'CHAPTER 1', lines: ['THE UP-CLOSE', 'RADIO'], prop: '📡', seed: 81, theme: 'teal' }));
// 2 NFC = near field communication
function nfcWord(word, x, y, size, a) {
  if (a <= 0) return;
  ctx.save(); ctx.globalAlpha = a; ctx.font = `900 ${size}px Mont`; const w = ctx.measureText(word).width, x0 = x - w / 2;
  txt(word, x0, y, size, '#FFFFFF', { align: 'left', stroke: 10 }); txt(word[0], x0, y, size, COL.yellow, { align: 'left', stroke: 10 }); ctx.restore();
}
SC.push((lt, t) => {
  themeBg('blue', t, 21);
  const tR = wt(2, 'radio'), tN = wt(2, 'nfc'), tNe = wt(2, 'near'), tF = wt(2, 'field'), tC = wt(2, 'communication');
  payTerminal(540, 1440, 0.55, t, { screen: 'tap', ripple: prog(t, tR - 0.3, tR + 0.3) });
  const p = eob(prog(t, tN - 0.2, tN + 0.2));
  if (p > 0) { ctx.save(); ctx.translate(540, 820); ctx.scale(p, p); ctx.globalCompositeOperation = 'lighter'; blob(0, 0, 380, COL.yellow, 0.25); ctx.globalCompositeOperation = 'source-over';
    txt('NFC', 0, 0, 220, COL.yellow, { stroke: 18 }); ctx.restore(); }
  nfcWord('NEAR', 330, 1030, 76, prog(t, tNe - 0.15, tNe + 0.15));
  nfcWord('FIELD', 720, 1030, 76, prog(t, tF - 0.15, tF + 0.15));
  nfcWord('COMMUNICATION', 540, 1120, 76, prog(t, tC - 0.15, tC + 0.15));
});
// 3 A radio signal that flips back and forth 13.56 million times a second
SC.push((lt, t) => {
  themeBg('dark', t, 23);
  const tS = wt(3, 'signal'), tFl = wt(3, 'flips'), tN = wt(3, '1356'), tM = wt(3, 'million');
  payTerminal(250, 1380, 0.58, t, { screen: 'tap', ripple: prog(t, tS - 0.3, tS + 0.2) });
  const wp = prog(t, tFl - 0.4, tFl + 0.2);
  if (wp > 0) sineWave(420, 1280, 1040, 1280, 110, 70, t * 14, { color: FIELDC, width: 10, alpha: wp, to: clamp(wp * 1.3) });
  const p = eo(prog(t, tN - 0.2, tM + 0.4));
  if (p > 0) {
    const v = lerp(0, 13.56, p);
    ctx.save(); ctx.translate(540, 860); ctx.globalCompositeOperation = 'lighter'; blob(0, 0, 420, COL.green, 0.22); ctx.globalCompositeOperation = 'source-over';
    txt(v.toFixed(2), 0, 0, 180, COL.green, { stroke: 16 }); ctx.restore();
    txt('MILLION TIMES A SECOND', 540, 1000, 52, '#FFFFFF', { stroke: 10 });
  }
  sticker('BACK AND FORTH', 700, 1520, 4, COL.cyan, '#0A0A12', prog(t, tFl - 0.1, tFl + 0.2), 50, '↔️');
});
// 4 Unlike Wi-Fi, NFC only works up close: within about 4 cm
SC.push((lt, t) => {
  themeBg('purple', t, 25);
  const tW = wt(4, 'wi-fi'), tN = wt(4, 'nfc'), tCl = wt(4, 'close:'), t4 = wt(4, '4');
  const wa = prog(t, tW - 0.3, tW + 0.2), fade = 1 - 0.7 * prog(t, tN - 0.2, tN + 0.3);
  ctx.save(); ctx.globalAlpha = fade; router(540, 1100, 0.9, t, wa); ctx.restore();
  txt('WI-FI', 540, 1200, 60, COL.pink, { stroke: 10 });
  const np = prog(t, tN - 0.3, tN + 0.2);
  if (np > 0) {
    ctx.save(); ctx.globalAlpha = np; RR(60, 1220, 960, 440, 40); ctx.fillStyle = 'rgba(8,8,20,0.88)'; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = COL.yellow; ctx.stroke();
    readerSide(540, 1500, t, { field: np, n: 2, rx: 120, ry: 60, label: 'NFC READER' });
    const cy = lerp(1270, 1410, eo(prog(t, tCl - 0.3, tCl + 0.3)));
    cardSide(540, cy, t, { chip: t > tCl ? 1 : 0, current: t > tCl ? 1 : 0 }); ctx.restore();
    const rp = prog(t, t4 - 0.3, t4 + 0.3);
    if (rp > 0) { ctx.save(); ctx.globalAlpha = rp; ctx.strokeStyle = COL.yellow; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(900, cy + 14); ctx.lineTo(900, 1500); ctx.stroke();
      [cy + 14, 1500].forEach(yy => { ctx.beginPath(); ctx.moveTo(875, yy); ctx.lineTo(925, yy); ctx.stroke(); }); ctx.restore();
      txt('≈ 4 CM', 900, cy - 40, 54, COL.yellow, { stroke: 10 }); }
  }
  sticker('ONLY UP CLOSE', 540, 760, -4, COL.yellow, '#0A0A12', prog(t, tCl - 0.1, tCl + 0.2), 58, '🤏');
});
// 5 Move the card further away, and the conversation simply stops
SC.push((lt, t) => {
  themeBg('dark', t, 27);
  const tF = wt(5, 'further'), tS = wt(5, 'stops');
  const up = eio(prog(t, tF - 0.3, tS - 0.2));
  readerSide(540, 1500, t, { field: 1, n: 3, rx: 120, ry: 70 });
  const cy = lerp(1420, 820, up), inF = cy > 1290;
  cardSide(540, cy, t, { chip: inF ? 1 : 0, current: inF ? 1 : 0 });
  if (inF) for (let k = 0; k < 4; k++) { const q = (t * 1.4 + k / 4) % 1; ctx.save(); ctx.globalCompositeOperation = 'lighter'; blob(360 + 360 * q, lerp(cy, 1500, q), 30, COL.green, 0.7); ctx.restore(); }
  else { emoji('💤', 820, cy - 70, 110, 1, 8); }
  stamp('CONVERSATION OVER', 540, 1700, -5, COL.red, prog(t, tS - 0.15, tS + 0.15), 66);
});
// 6 That tiny range is on purpose
SC.push(T.statement({ theme: 'green', seed: 71, lines: ['TINY RANGE', 'ON PURPOSE!'], at: { beat: 6, word: 'tiny', off: -0.1 }, size: 112, color: COL.green, prop: '🎯', propY: 1560, s: 0.6 }));
// 7 Bring the card right up, the shop starts the payment; walking past won't make you pay
SC.push((lt, t) => {
  const tR = wt(7, 'right'), tSh = wt(7, 'shop'), tFi = wt(7, 'first'), tSo = wt(7, 'so'), tWa = wt(7, 'walking'), tWo = wt(7, "won't");
  if (t < tSo - 0.12) {
    themeBg('blue', t, 29);
    const started = t > tSh + 0.2;
    payTerminal(700, 1250, 0.9, t, { screen: started ? 'tap' : 'idle', pressKey: (t > tSh - 0.1 && t < tSh + 0.15) ? 11 : -1, ripple: started ? 1 : 0 });
    emoji('🧑‍💼', 840, 760, 150, prog(t, tSh - 0.3, tSh), 6);
    const inP = eo(prog(t, tR - 0.6, tR + 0.1));
    bankCard(lerp(-200, 650, inP), lerp(1500, 1090, inP), 0.48, t, { rot: -10, chip: started && inP > 0.95 ? 1 : 0 });
    sticker('RIGHT UP CLOSE', 300, 1640, -5, COL.yellow, '#0A0A12', prog(t, tR - 0.1, tR + 0.2) * (t < tSh - 0.2 ? 1 : 0), 50, '🤏');
    sticker('THE SHOP STARTS IT', 400, 1640, 4, COL.cyan, '#0A0A12', prog(t, tSh - 0.1, tSh + 0.2), 48, '🛒');
  } else {
    themeBg('teal', t, 31);
    payTerminal(760, 1250, 0.8, t, { screen: 'idle' });
    const wx = lerp(1250, -150, prog(t, tSo - 0.1, tWo + 1.4));
    emoji('🚶', wx, 1450, 260, 1, 0);
    sticker('JUST WALKING PAST', 540, 760, -4, COL.orange, '#0A0A12', prog(t, tWa - 0.1, tWa + 0.2), 54, '');
    stamp('NO PAYMENT', 540, 1700, -5, COL.green, prog(t, tWo - 0.1, tWo + 0.2), 76);
  }
});
// 8 Much harder for anyone far away to listen in
SC.push((lt, t) => {
  themeBg('dark', t, 33);
  const tH = wt(8, 'harder'), tL = wt(8, 'listen');
  payTerminal(300, 1200, 0.62, t, { screen: 'read', ripple: 0 });
  bankCard(300, 1000, 0.34, t, { rot: -6, chip: 1 });
  ctx.save(); ctx.lineWidth = 6; for (let k = 0; k < 4; k++) { const q = (t * 0.8 + k / 4) % 1; ctx.strokeStyle = rgba(FIELDC, 0.8 * (1 - q) * (1 - q)); circ(300, 1050, 60 + q * 260); ctx.stroke(); } ctx.restore();
  emoji('🕵️', 860, 1300, 200, prog(lt, 0.1, 0.4), -6);
  emoji('👂', 760, 1150, 110, prog(t, tL - 0.4, tL), 0);
  const hp = prog(t, tH - 0.2, tH + 0.2);
  if (hp > 0) { ctx.save(); ctx.globalAlpha = hp; ctx.setLineDash([16, 14]); ctx.strokeStyle = COL.red; ctx.lineWidth = 6; circ(300, 1050, 330); ctx.stroke(); ctx.restore();
    txt('SIGNAL FADES', 300, 1440, 44, COL.red, { stroke: 8 }); }
  sticker('HARD TO LISTEN IN', 540, 760, -4, COL.green, '#0A0A12', prog(t, tL - 0.1, tL + 0.2), 54, '🛡️');
  emoji('❓', 940, 1120, 100, prog(t, tL + 0.2, tL + 0.5), 10);
});
// 9 To send a signal you need power. And a card has no battery.
SC.push((lt, t) => {
  themeBg('red', t, 35);
  const tP = wt(9, 'power'), tNo = wt(9, 'no'), tB = wt(9, 'battery');
  bankCard(540, 1150, 0.95, t, { rot: -4 });
  emoji('⚡', 260, 1560, 150, prog(t, tP - 0.2, tP + 0.1), 12);
  const bp = prog(t, tNo - 0.25, tNo);
  if (bp > 0) { emoji('🔋', 540, 1560, 170, bp, 0); ctx.save(); ctx.translate(540, 1560); ctx.lineCap = 'round'; ctx.strokeStyle = COL.red; ctx.lineWidth = 20;
    const q = eo(prog(t, tB - 0.1, tB + 0.3)); ctx.beginPath(); ctx.moveTo(-80, -80); ctx.lineTo(-80 + 160 * q, -80 + 160 * q); ctx.stroke(); ctx.restore(); }
  stamp('NO BATTERY?!', 540, 780, -5, COL.yellow, prog(t, tB - 0.1, tB + 0.2), 84);
});
function CUTS(idx) { return idx === 6 ? [wt(7, 'so') - 0.12] : []; }
function IMPACTS() { return [[wt(1, 'chapter'), 12], [wt(2, 'nfc'), 10], [wt(5, 'stops'), 10], [wt(9, 'battery'), 12]]; }
