// Day 3 long video, chapter 2: why water heats up (and dry things barely do).
const SC = [];
function thermo(x, y, h, level, t) {
  ctx.save(); ctx.translate(x, y);
  RR(-30, -h, 60, h, 30); ctx.fillStyle = 'rgba(255,255,255,0.15)'; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = '#FFFFFF'; ctx.stroke();
  circ(0, 30, 52); ctx.fillStyle = '#FF3B3B'; ctx.fill(); ctx.stroke();
  const lh = (h - 30) * clamp(level); RR(-16, -lh, 32, lh + 30, 16); ctx.fillStyle = '#FF3B3B'; ctx.fill();
  for (let i = 1; i < 6; i++) { ctx.fillStyle = 'rgba(255,255,255,0.6)'; ctx.fillRect(30, -h * i / 6, 22, 4); }
  ctx.restore();
}
// 1 Card
SC.push(T.chapter({ kicker: 'CHAPTER 2', lines: ['WHY WATER', 'HEATS UP'], prop: '💧', seed: 87, theme: 'blue' }));
// 2 A cousin of light: the family of invisible and visible light
SC.push((lt, t) => {
  themeBg('dark', t, 91);
  const tC = wt(2, 'cousin'), tL = wt(2, 'light:'), tI = wt(2, 'invisible');
  spectrumBar(540, 1180, 1000, t, { p: prog(lt, 0.1, 1.0), hi: t > tL - 0.1 && t < tI - 0.2 ? 3 : 1, hiAmt: 0.6 + 0.4 * Math.sin(t * 6) });
  sineWave(60, 930, 1020, 930, 300, 70, t * 6, { width: 10, alpha: prog(t, tC - 0.3, tC + 0.2) });
  txt('MICROWAVES', 540, 800, 52, MWC, { stroke: 10 });
  sineWave(560, 1440, 1020, 1440, 26, 12, t * 30, { color: COL.yellow, width: 5, alpha: prog(t, tL - 0.2, tL + 0.2) });
  if (t > tL - 0.2) txt('LIGHT WE SEE', 300, 1440, 44, COL.yellow, { stroke: 8, font: 'Plex', weight: 600 });
  sticker('INVISIBLE TO US', 540, 1660, -4, COL.cyan, '#0A0A12', prog(t, tI - 0.1, tI + 0.2), 54, '🙈');
});
// 3 The electric push flips back and forth, billions of times a second
SC.push((lt, t) => {
  themeBg('dark', t, 93);
  const tP = wt(3, 'push'), tF = wt(3, 'flips'), tB = wt(3, 'billions');
  const wl = 520, ph = t * 4.2;
  sineWave(-40, 1150, 1120, 1150, wl, 170, ph, { width: 14, alpha: prog(lt, 0, 0.5) });
  const v = Math.sin((580 / wl) * Math.PI * 2 - ph), ap = prog(t, tP - 0.2, tP + 0.2);
  if (ap > 0) {
    ctx.save(); ctx.globalAlpha = ap; ctx.strokeStyle = COL.yellow; ctx.fillStyle = COL.yellow; ctx.lineWidth = 18; ctx.lineCap = 'round';
    const L = -v * 300; ctx.beginPath(); ctx.moveTo(540, 1150); ctx.lineTo(540, 1150 + L * 0.85); ctx.stroke();
    ctx.translate(540, 1150 + L); ctx.rotate(L < 0 ? Math.PI : 0); ctx.beginPath(); ctx.moveTo(0, 24); ctx.lineTo(-34, -30); ctx.lineTo(34, -30); ctx.closePath();
    if (Math.abs(L) > 40) ctx.fill(); ctx.restore();
    circ(540, 1150, 16); ctx.fillStyle = '#FFFFFF'; ctx.fill();
  }
  label('ELECTRIC PUSH', 560, 1150, 620, 760, prog(t, tP - 0.1, tP + 0.4), COL.yellow, 'left');
  sticker('FLIP, FLIP, FLIP!', 540, 1640, -5, COL.orange, '#0A0A12', prog(t, tF - 0.1, tF + 0.2) * (t < tB - 0.2 ? 1 : 0), 56, '');
  sticker('BILLIONS OF FLIPS A SECOND', 540, 1640, -4, COL.green, '#0A0A12', prog(t, tB - 0.1, tB + 0.2), 44, '⚡');
});
// 4 Meet a water molecule: one end slightly positive, the other slightly negative
SC.push((lt, t) => {
  themeBg('teal', t, 95);
  const tW = wt(4, 'water'), tPo = wt(4, 'positive'), tNe = wt(4, 'negative');
  const s = 1.45 * eob(prog(t, tW - 0.3, tW + 0.2)) + 0.001;
  waterMolecule(540, 1140, s, Math.sin(t * 1.4) * 0.12, { plus: prog(t, tPo - 0.2, tPo + 0.2), minus: prog(t, tNe - 0.2, tNe + 0.2) });
  label('HYDROGEN', 540 + 110, 1140 + 120, 1040, 1640, prog(t, tW + 0.2, tW + 0.7), '#DDE3EC', 'right');
  label('OXYGEN', 540 - 60, 1140 - 60, 120, 760, prog(t, tW + 0.1, tW + 0.6), '#FF8A8A', 'left');
  sticker('SLIGHTLY +', 280, 1700, -6, '#FF6B6B', '#FFFFFF', prog(t, tPo - 0.1, tPo + 0.2), 50, '');
  sticker('SLIGHTLY −', 800, 800, 6, COL.cyan, '#0A0A12', prog(t, tNe - 0.1, tNe + 0.2), 50, '');
});
// 5 Every flip tugs the molecule, and it twists to follow (slow motion)
SC.push((lt, t) => {
  themeBg('blue', t, 97);
  const tF = wt(5, 'flips'), tTu = wt(5, 'tugged'), tTw = wt(5, 'twists');
  const w = Math.PI * 2 / 1.5, f = Math.sin(w * lt);
  const ang = (Math.PI / 2) * (1 - Math.sin(w * lt - 0.7));
  // field arrow on the left
  ctx.save(); ctx.strokeStyle = COL.yellow; ctx.fillStyle = COL.yellow; ctx.lineWidth = 18; ctx.lineCap = 'round';
  const L = f * 260; ctx.beginPath(); ctx.moveTo(170, 1150 - L * 0.85); ctx.lineTo(170, 1150 + L * 0.85); ctx.stroke();
  if (Math.abs(L) > 40) { ctx.translate(170, 1150 + L); ctx.rotate(L < 0 ? Math.PI : 0); ctx.beginPath(); ctx.moveTo(0, 24); ctx.lineTo(-34, -30); ctx.lineTo(34, -30); ctx.closePath(); ctx.fill(); }
  ctx.restore();
  txt('PUSH', 170, 800, 44, COL.yellow, { font: 'Plex', weight: 600 });
  waterMolecule(620, 1170, 1.65, ang, { charges: 1 });
  sticker('SLOW MOTION', 620, 760, -4, COL.cyan, '#0A0A12', prog(lt, 0.1, 0.4), 50, '🐢');
  sticker('TUGGED...', 400, 1660, -6, COL.orange, '#0A0A12', prog(t, tTu - 0.1, tTu + 0.2), 54, '');
  sticker('...AND TWISTS!', 740, 1760, 5, COL.green, '#0A0A12', prog(t, tTw - 0.1, tTw + 0.2), 54, '🔄');
});
// 6 Billions of molecules twisting and bumping: that jostling is heat
SC.push((lt, t) => {
  const tB = wt(6, 'billions'), tBu = wt(6, 'bumping'), tJ = wt(6, 'jostling'), tH = wt(6, 'heat');
  const heat = prog(t, tB, tH + 0.3);
  bg(heat > 0.5 ? '#3A0A14' : '#06144A', '#020617');
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; blob(540, 1150, 900, '#FF3B3B', 0.35 * heat); ctx.restore();
  const amp = lerp(0.3, 1.0, prog(t, tBu - 0.3, tBu + 0.5)) * (1 + 0.6 * prog(t, tJ - 0.2, tJ + 0.3));
  for (let i = 0; i < 20; i++) {
    const gx = 140 + (i % 4) * 205 + (Math.floor(i / 4) % 2) * 50, gy = 760 + Math.floor(i / 4) * 210;
    const jx = Math.sin(t * (9 + i) + i) * 18 * amp, jy = Math.cos(t * (11 + i * 0.7) + i * 2) * 18 * amp;
    waterMolecule(gx + jx, gy + jy, 0.42, Math.sin(t * (7 + hash(i) * 6) + i) * 1.6 * amp, {});
  }
  thermo(990, 1500, 520, 0.15 + 0.8 * heat, t);
  stamp('HEAT!', 540, 1740, -6, COL.red, prog(t, tH - 0.1, tH + 0.2), 110);
});
// 7 Food is full of water, so it heats up fast
SC.push((lt, t) => {
  themeBg('orange', t, 99);
  const tW = wt(7, 'water'), tF = wt(7, 'fast');
  soupBowl(540, 1250, 2.4, t, lerp(0.3, 1, prog(t, tF - 0.4, tF + 0.2)));
  [[200, 900], [860, 920], [180, 1500], [900, 1480]].forEach(([x, y], k) => emoji('💧', x, y + Math.sin(t * 3 + k) * 10, 110, prog(t, tW - 0.2 + k * 0.08, tW + k * 0.08), k * 10 - 15));
  sticker('FULL OF WATER', 540, 760, -4, COL.cyan, '#0A0A12', prog(t, tW - 0.1, tW + 0.2), 60, '💧');
  stamp('FAST!', 540, 1690, -6, COL.orange, prog(t, tF - 0.1, tF + 0.2), 100);
});
// 8 Glass, paper and most plastics let the waves pass straight through
SC.push((lt, t) => {
  themeBg('dark', t, 101);
  const tG = wt(8, 'glass'), tPa = wt(8, 'paper'), tPl = wt(8, 'plastics'), tTh = wt(8, 'through'), tHa = wt(8, 'hardly');
  const reach = prog(t, tG - 0.4, tTh + 0.3);
  [1000, 1180, 1360].forEach((y, k) => sineWave(-20, y, 1100, y, 150, 40, t * 8 + k * 1.3, { width: 9, alpha: 0.85, to: reach }));
  [['🥛', 220, tG, 'GLASS'], ['📄', 540, tPa, 'PAPER'], ['🥤', 860, tPl, 'PLASTIC']].forEach(([e, x, ta, name]) => {
    const p = prog(t, ta - 0.2, ta + 0.15); if (p <= 0) return;
    ctx.save(); ctx.globalAlpha = 0.9; emoji(e, x, 1180, 230, p, 0); ctx.restore();
    txt(name, x, 1400, 44, '#FFFFFF', { stroke: 10 });
  });
  sticker('WAVES PASS STRAIGHT THROUGH', 540, 760, -4, COL.orange, '#0A0A12', prog(t, tTh - 0.15, tTh + 0.15), 44, '');
  sticker('HARDLY WARM', 540, 1640, 4, COL.cyan, '#0A0A12', prog(t, tHa - 0.1, tHa + 0.2), 56, '😎');
});
// 9 A hot plate? It's the hot food warming it
SC.push((lt, t) => {
  themeBg('pink', t, 103);
  const tPl = wt(9, 'plate'), tFo = wt(9, 'food');
  // plate + food
  ctx.save(); ctx.translate(540, 1250);
  ctx.beginPath(); ctx.ellipse(0, 40, 400, 120, 0, 0, Math.PI * 2); ctx.fillStyle = '#EEF1F7'; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = '#9AA3B8'; ctx.stroke();
  ctx.beginPath(); ctx.ellipse(0, 40, 300, 80, 0, 0, Math.PI * 2); ctx.strokeStyle = '#C9D0DC'; ctx.lineWidth = 4; ctx.stroke();
  ctx.beginPath(); ctx.ellipse(0, 10, 230, 70, 0, 0, Math.PI * 2); ctx.fillStyle = '#D8742A'; ctx.fill();
  for (let i = 0; i < 14; i++) { circ(-180 + hash(i) * 360, -10 + hash(i * 3) * 50, 18 + hash(i * 5) * 12); ctx.fillStyle = i % 2 ? '#F4E3B0' : '#5CAA3A'; ctx.fill(); }
  const hp = prog(t, tFo - 0.3, tFo + 0.6);
  if (hp > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; blob(0, 10, 300, '#FF6A2A', 0.45 * hp); blob(0, 60, 420, '#FF3B3B', 0.25 * hp * (0.7 + 0.3 * Math.sin(t * 5))); ctx.restore(); }
  ctx.restore();
  const sp = prog(t, tFo - 0.2, tFo + 0.4);
  if (sp > 0) for (let k = 0; k < 5; k++) { const x = 300 + k * 120, d = ((t * 120 + k * 40) % 120); ctx.save(); ctx.globalAlpha = sp * (1 - d / 120); ctx.strokeStyle = COL.orange; ctx.lineWidth = 10; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x, 1250 + d); ctx.lineTo(x, 1290 + d); ctx.stroke(); ctx.restore(); }
  label('HOT FOOD', 540, 1240, 120, 760, prog(t, tFo - 0.1, tFo + 0.4), COL.orange, 'left');
  sticker('WARMS THE PLATE', 540, 1650, -4, COL.yellow, '#0A0A12', prog(t, tFo + 0.4, tFo + 0.7), 56, '🍽️');
});
function CUTS(idx) { return []; }
function IMPACTS() { return [[wt(1, 'chapter'), 12], [wt(6, 'heat'), 16], [wt(7, 'fast'), 10]]; }
