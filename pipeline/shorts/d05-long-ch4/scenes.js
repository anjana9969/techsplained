// Day 5 long video, chapter 4: phones and watches pay with a token instead of your card number.
const SC = [];
const REALNUM = '1234 5678 9012 3456', TOKNUM = '8402 1957 3361 0718';
function fingerprint(x, y, s, p, color = COL.cyan) {
  if (p <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s * eob(clamp(p)), s * eob(clamp(p))); ctx.strokeStyle = color; ctx.lineWidth = 7; ctx.lineCap = 'round';
  for (let k = 1; k <= 6; k++) { ctx.beginPath(); ctx.ellipse(0, 10, 14 * k, 18 * k, 0, Math.PI * (1.05 + 0.03 * k), Math.PI * (1.95 - 0.03 * k) + (k % 2 ? 0.6 : 0.2)); ctx.stroke(); }
  ctx.restore();
}
function toggle(x, y, s, on) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  RR(-90, -48, 180, 96, 48); ctx.fillStyle = on > 0.5 ? COL.green : '#5E667A'; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = '#0A0A12'; ctx.stroke();
  circ(lerp(-42, 42, on), 0, 38); ctx.fillStyle = '#FFFFFF'; ctx.fill();
  ctx.restore();
}
function numberPlate(x, y, text, col, p, o = {}) {
  if (p <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(eob(clamp(p)), eob(clamp(p)));
  ctx.font = '600 60px Plex'; const w = ctx.measureText(text).width + 80;
  RR(-w / 2, -60, w, 120, 26); ctx.fillStyle = 'rgba(8,10,20,0.9)'; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = col; ctx.stroke();
  txt(text, 0, 4, 60, col, { font: 'Plex', weight: 600 });
  if (o.title) txt(o.title, 0, -96, 40, col, { stroke: 8 });
  ctx.restore();
}
// 1 Chapter card
SC.push(T.chapter({ kicker: 'CHAPTER 4', lines: ['PHONES AND', 'WATCHES'], prop: '📱', seed: 87, theme: 'orange' }));
// 2 Phones and smartwatches can tap to pay too, with the same radio
SC.push((lt, t) => {
  themeBg('blue', t, 67);
  const tP = wt(2, 'phones'), tS = wt(2, 'smartwatches'), tT = wt(2, 'tap'), tSa = wt(2, 'same');
  payTerminal(540, 1450, 0.55, t, { screen: t > tT + 0.4 ? 'ok' : 'tap', ripple: prog(t, tSa - 0.3, tSa + 0.2) + (t > tT - 0.3 && t < tT + 0.4 ? 1 : 0) });
  const pp = eob(prog(t, tP - 0.3, tP + 0.1)), wp = eob(prog(t, tS - 0.3, tS + 0.1)), tp = eo(prog(t, tT - 0.4, tT + 0.1)) * (1 - eo(prog(t, tT + 0.5, tT + 1.0)));
  if (pp > 0) callPhone({ x: lerp(250, 380, tp), y: lerp(950, 1080, tp), s: 0.5 * pp, rot: lerp(-10, 10, tp), t, content: walletScreen({ state: t > tT + 0.4 ? 'done' : 'hold' }) });
  if (wp > 0) smartWatch(830, 940, 0.62 * wp, t, { rot: 8, screen: 'pay' });
  sticker('SAME RADIO: NFC', 540, 1760 - 120, -4, COL.cyan, '#0A0A12', prog(t, tSa - 0.1, tSa + 0.2), 50, '📡');
});
// 3 Most wallets don't even send your real card number
SC.push((lt, t) => {
  themeBg('purple', t, 69);
  const tFu = wt(3, 'further:'), tDo = wt(3, "don't"), tRe = wt(3, 'real');
  callPhone({ x: 540, y: 1270, s: 0.62, t, content: walletScreen({ state: 'hold' }) });
  numberPlate(540, 820, REALNUM, '#FFFFFF', prog(t, tRe - 0.4, tRe), { title: 'YOUR REAL CARD NUMBER' });
  const xp = prog(t, tDo - 0.1, tDo + 0.5);
  if (xp > 0) { ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = COL.red; ctx.lineWidth = 18; const q1 = eo(clamp(xp * 2)), q2 = eo(clamp(xp * 2 - 1));
    ctx.beginPath(); ctx.moveTo(130, 770); ctx.lineTo(lerp(130, 950, q1), lerp(770, 880, q1)); ctx.stroke(); if (q2 > 0) { ctx.beginPath(); ctx.moveTo(950, 770); ctx.lineTo(lerp(950, 130, q2), lerp(770, 880, q2)); ctx.stroke(); } ctx.restore(); }
  sticker('ONE STEP FURTHER', 540, 1700 - 60, -4, COL.yellow, '#0A0A12', prog(t, tFu - 0.1, tFu + 0.2) * (t < tDo - 0.2 ? 1 : 0), 54, '👣');
  stamp('NOT SENT!', 540, 1660, -6, COL.red, prog(t, tDo + 0.3, tDo + 0.6), 80);
});
// 4 When you add your card, a stand-in number is made just for that device: a token
SC.push((lt, t) => {
  themeBg('teal', t, 71);
  const tAd = wt(4, 'add'), tSt = wt(4, 'stand-in'), tDe = wt(4, 'device'), tTo = wt(4, 'token');
  const into = eio(prog(t, tAd - 0.2, tAd + 0.6));
  callPhone({ x: 700, y: 1260, s: 0.62, t, content: walletScreen({ state: 'hold', token: t > tSt - 0.1, tokenNum: '8402 •••• 0718' }) });
  if (into < 1) bankCard(lerp(260, 700, into), lerp(860, 1080, into), lerp(0.5, 0.22, into), t, { rot: lerp(-12, 0, into) });
  numberPlate(540, 820, TOKNUM, COL.yellow, prog(t, tSt - 0.3, tSt + 0.1), { title: 'A STAND-IN NUMBER' });
  label('ONLY FOR THIS PHONE', 700 - 150, 1260 + 180, 60, 1560, prog(t, tDe - 0.2, tDe + 0.3), COL.cyan, 'left');
  stamp('TOKEN', 300, 1220, -8, COL.yellow, prog(t, tTo - 0.1, tTo + 0.2), 96);
});
// 5 Each payment comes with its own one-time code, just like a card
SC.push((lt, t) => {
  themeBg('blue', t, 73);
  const tOn = wt(5, 'one-time'), tCa = wt(5, 'card');
  callPhone({ x: 330, y: 1250, s: 0.55, t, content: walletScreen({ state: 'hold', token: true }) });
  const p = eob(prog(t, tOn - 0.3, tOn + 0.1));
  if (p > 0) codeTicket(lerp(330, 680, clamp(p)), lerp(1250, 1000, clamp(p)), 0.62 * p, t, '9D27 E4B1', { rot: 6 });
  if (t > tCa - 0.3) { const q = eob(prog(t, tCa - 0.3, tCa)); bankCard(780, 1450, 0.34 * q, t, { rot: -8, chip: 1 }); codeTicket(780, 1600, 0.42 * q, t, '5C80 1AF3', { rot: -4 }); }
  sticker('A NEW CODE EVERY TIME', 540, 760, -4, COL.pink, '#FFFFFF', prog(t, tOn - 0.1, tOn + 0.2), 50, '🎟️');
});
// 6 So the shop never even sees your real card number
SC.push((lt, t) => {
  themeBg('pink', t, 75);
  const tSh = wt(6, 'shop'), tNe = wt(6, 'never'), tRe = wt(6, 'real');
  payTerminal(250, 1250, 0.6, t, { screen: 'ok' });
  emoji('🧑‍💼', 250, 760, 150, prog(t, tSh - 0.3, tSh), -6);
  numberPlate(730, 1050, '8402 •••• 0718', COL.yellow, prog(t, tSh - 0.2, tSh + 0.1), { title: 'SHOP SEES' });
  const rp = prog(t, tRe - 0.3, tRe);
  if (rp > 0) { numberPlate(730, 1450, '•••• •••• ••••', '#9AA3B8', rp, { title: 'REAL NUMBER' }); emoji('🙈', 960, 1330, 110, rp, 8); }
  stamp('NEVER SEES IT', 540, 1700, -5, COL.green, prog(t, tNe - 0.1, tNe + 0.2), 72);
});
// 7 Before it pays, your phone usually checks it's you: face, fingerprint or passcode
SC.push((lt, t) => {
  themeBg('dark', t, 77);
  const tBe = wt(7, 'before'), tRe = wt(7, 'really'), tFa = wt(7, 'face'), tFi = wt(7, 'fingerprint'), tPa = wt(7, 'passcode');
  callPhone({ x: 540, y: 1080, s: 0.62, t, content: walletScreen({ state: 'look', scan: 0.5 + 0.5 * Math.sin(t * 3) }) });
  const ys = 1560;
  [[tFa, 220, 'FACE'], [tFi, 540, 'FINGERPRINT'], [tPa, 860, 'PASSCODE']].forEach(([ta, x, name], k) => {
    const p = prog(t, ta - 0.25, ta + 0.1); if (p <= 0) return;
    ctx.save(); ctx.translate(x, ys); const q = eob(p); ctx.scale(q, q); RR(-140, -110, 280, 220, 36); ctx.fillStyle = 'rgba(8,10,20,0.88)'; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = COL.cyan; ctx.stroke(); ctx.restore();
    if (k === 0) faceIdGlyph(x, ys - 15, 1.0 * eob(p), 1, COL.cyan);
    else if (k === 1) fingerprint(x, ys - 20, 0.9, p);
    else { for (let d = 0; d < 4; d++) { circ(x - 75 + d * 50, ys - 20, 16 * eob(p)); ctx.fillStyle = COL.cyan; ctx.fill(); } }
    txt(name, x, ys + 80, 30, '#FFFFFF', { font: 'Plex', weight: 600 });
  });
  sticker("IS IT REALLY YOU?", 540, 760, -4, COL.cyan, '#0A0A12', prog(t, tRe - 0.2, tRe + 0.1), 54, '🤔');
  emoji('🔒', 860, 900, 120, prog(t, tBe - 0.2, tBe + 0.1), 10);
});
// 8 Phone lost? The token can be switched off, without cancelling your real card
SC.push((lt, t) => {
  themeBg('red', t, 79);
  const tLo = wt(8, 'lost'), tSw = wt(8, 'switched'), tOf = wt(8, 'off'), tRe = wt(8, 'real');
  const fall = eo(prog(t, tLo - 0.4, tLo + 0.2));
  callPhone({ x: 300, y: lerp(1050, 1120, fall), s: 0.5, rot: lerp(0, -18, fall), t, content: walletScreen({ state: 'hold', token: true }) });
  emoji('❓', 470, 820, 130, prog(t, tLo - 0.1, tLo + 0.2), 12);
  const on = 1 - eo(prog(t, tOf - 0.3, tOf + 0.1));
  const tp = prog(t, tSw - 0.4, tSw);
  if (tp > 0) { ctx.save(); ctx.globalAlpha = tp; txt('TOKEN', 760, 900, 54, COL.yellow, { stroke: 10 }); toggle(760, 1010, 1.2, on); ctx.restore(); }
  const rp = prog(t, tRe - 0.3, tRe);
  if (rp > 0) { bankCard(760, 1400, 0.42 * eob(rp), t, { rot: 4 }); emoji('✅', 930, 1290, 110, rp, 8); txt('REAL CARD: STILL WORKS', 600, 1640, 44, COL.green, { stroke: 10 }); }
  sticker('PHONE LOST?', 300, 760, -6, COL.red, '#FFFFFF', prog(t, tLo - 0.1, tLo + 0.2), 52, '😱');
});
function CUTS(idx) { return []; }
function IMPACTS() { return [[wt(1, 'chapter'), 12], [wt(3, "don't"), 12], [wt(4, 'token'), 12], [wt(8, 'off'), 10]]; }
