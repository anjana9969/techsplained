// Day 3 long video, chapter 1: the magnetron.
const SC = [];
function bottle(x, y, s, t, blow = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(-28, -170); ctx.lineTo(-28, -90); ctx.quadraticCurveTo(-90, -60, -90, 0); ctx.lineTo(-90, 130); ctx.quadraticCurveTo(-90, 160, -60, 160);
  ctx.lineTo(60, 160); ctx.quadraticCurveTo(90, 160, 90, 130); ctx.lineTo(90, 0); ctx.quadraticCurveTo(90, -60, 28, -90); ctx.lineTo(28, -170); ctx.closePath();
  ctx.fillStyle = 'rgba(92,255,138,0.28)'; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = '#8AFFB0'; ctx.stroke();
  RR(-34, -184, 68, 20, 6); ctx.fillStyle = '#8AFFB0'; ctx.fill();
  if (blow > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; blob(0, 40, 140, COL.green, 0.4 * blow * (0.6 + 0.4 * Math.sin(t * 30))); ctx.restore(); }
  ctx.restore();
}
function pocketChoc(x, y, s, t, melt = 0, glow = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  RR(-260, -320, 520, 640, 50); let g = ctx.createLinearGradient(-260, 0, 260, 0); g.addColorStop(0, '#2F6FD0'); g.addColorStop(1, '#1F4F9F'); ctx.fillStyle = g; ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.25)'; ctx.lineWidth = 4; ctx.setLineDash([14, 10]); RR(-230, -290, 460, 580, 40); ctx.stroke(); ctx.setLineDash([]);
  // chocolate bar sticking out of the pocket, sagging as it melts
  ctx.save(); ctx.translate(0, -40); ctx.rotate(-0.12 + 0.25 * melt);
  RR(-90, -230, 180, 300, 14); ctx.fillStyle = '#4A220C'; ctx.fill();
  for (let j = 0; j < 3; j++) { RR(-74, -214 + j * 60, 148, 48, 8); ctx.fillStyle = '#6A3416'; ctx.fill(); }
  RR(-96, -60, 192, 140, 10); ctx.fillStyle = '#D8262A'; ctx.fill(); txt('CHOCO', 0, 8, 40, '#FFFFFF', {});
  if (melt > 0) {
    ctx.fillStyle = '#5A2A10';
    [[-60, 1.0], [-10, 1.5], [40, 0.8], [70, 1.2]].forEach(([dx, k]) => { const L = 30 + 220 * melt * k; RR(dx - 14, -70, 28, L, 14); ctx.fill(); circ(dx, -70 + L, 20); ctx.fill(); });
  }
  ctx.restore();
  // pocket in front
  RR(-150, -40, 300, 250, 24); ctx.fillStyle = '#2A5FB8'; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = '#173B7A'; ctx.stroke();
  RR(-150, -40, 300, 50, 18); ctx.fillStyle = '#356DC8'; ctx.fill(); ctx.stroke();
  if (glow > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; blob(0, -120, 300, MWC, 0.35 * glow); ctx.restore(); }
  ctx.restore();
}
function cabinet(x, y, h, t) {
  // the first microwave ovens were tall cabinets: draw a generic one, h px tall, base at y
  const w = h * 0.36;
  ctx.save(); ctx.translate(x, y);
  RR(-w / 2, -h, w, h, 18); let g = ctx.createLinearGradient(-w / 2, 0, w / 2, 0); g.addColorStop(0, '#C9D0DC'); g.addColorStop(0.5, '#EEF1F7'); g.addColorStop(1, '#9AA3B8');
  ctx.fillStyle = g; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = '#5E667A'; ctx.stroke();
  RR(-w / 2 + 24, -h * 0.62, w - 48, h * 0.3, 10); ctx.fillStyle = '#20242E'; ctx.fill();
  ctx.save(); RR(-w / 2 + 34, -h * 0.6, w - 68, h * 0.26, 8); ctx.clip(); ctx.fillStyle = '#FFD08A'; ctx.fillRect(-w, -h, 2 * w, h); ctx.restore();
  for (let i = 0; i < 4; i++) { circ(-w / 4 + (i % 2) * w / 2, -h * 0.86 + Math.floor(i / 2) * 50, 16); ctx.fillStyle = '#5E667A'; ctx.fill(); }
  for (let i = 0; i < 6; i++) { RR(-w / 2 + 30, -h * 0.25 + i * 26, w - 60, 10, 5); ctx.fillStyle = '#8A93A8'; ctx.fill(); }
  ctx.restore();
}
function person(x, y, h, col = '#3EE7FF') {
  // simple standing figure, h px tall, feet at y
  ctx.save(); ctx.translate(x, y); ctx.fillStyle = col;
  const u = h / 8;
  circ(0, -h + u * 0.6, u * 0.62); ctx.fill();
  RR(-u * 0.95, -h + u * 1.35, u * 1.9, u * 3.2, u * 0.6); ctx.fill();
  RR(-u * 1.45, -h + u * 1.5, u * 0.42, u * 2.8, u * 0.2); ctx.fill(); RR(u * 1.03, -h + u * 1.5, u * 0.42, u * 2.8, u * 0.2); ctx.fill();
  RR(-u * 0.85, -h + u * 4.4, u * 0.75, u * 3.6, u * 0.3); ctx.fill(); RR(u * 0.1, -h + u * 4.4, u * 0.75, u * 3.6, u * 0.3); ctx.fill();
  ctx.restore();
}
// 1 Card
SC.push(T.chapter({ kicker: 'CHAPTER 1', lines: ['THE', 'MAGNETRON'], prop: '🧲', seed: 83, theme: 'orange' }));
// 2 Hidden next to the cooking box: the magnetron
SC.push((lt, t) => {
  bg('#03303A', '#010B10'); grid('#3EE7FF', 0.07, 90, t);
  const tH = wt(2, 'hidden'), tC = wt(2, 'cooking'), tW = wt(2, 'waves'), tM = wt(2, 'magnetron');
  const o = { x: 540, y: 1190, s: 1.15 };
  ovenXray(o.x, o.y, o.s, t, { walls: prog(t, tC - 0.2, tC + 0.3) * (1 - prog(t, tW - 0.3, tW)), mag: prog(t, tW - 0.2, tW + 0.3) * (0.75 + 0.25 * Math.sin(t * 9)), waves: prog(t, tW, tW + 2.0) });
  label('COOKING BOX', o.x - 150 * o.s, o.y - 222 * o.s, 120, 740, prog(t, tC - 0.1, tC + 0.4), COL.cyan, 'left');
  label('MAGNETRON', o.x + 272 * o.s, o.y + 70 * o.s, 1040, 1660, prog(t, tM - 0.2, tM + 0.3), COL.orange, 'right');
});
// 3 A hot wire gives off electrons
SC.push((lt, t) => {
  themeBg('dark', t, 31);
  const tHo = wt(3, 'hot'), tE = wt(3, 'electrons');
  magnetronCut(540, 1180, 1.25, t, { hot: prog(t, tHo - 0.2, tHo + 0.4), electrons: prog(t, tE - 0.6, tE + 0.2), swirl: 0 });
  label('HOT WIRE', 540, 1180, 120, 760, prog(t, tHo - 0.1, tHo + 0.4), COL.orange, 'left');
  label('ELECTRONS', 540 + 95, 1180 - 60, 1040, 1700, prog(t, tE - 0.2, tE + 0.3), COL.cyan, 'right');
});
// 4 Magnets bend their path: the electrons whirl around
SC.push((lt, t) => {
  themeBg('dark', t, 33);
  const tMg = wt(4, 'magnets'), tWh = wt(4, 'whirl'), tCi = wt(4, 'circles');
  magnetronCut(540, 1180, 1.25, t, { electrons: 1, swirl: eio(prog(t, tMg, tWh + 0.3)) });
  emoji('🧲', 170, 760, 150, prog(t, tMg - 0.15, tMg + 0.15), -20);
  emoji('🧲', 910, 1640, 150, prog(t, tMg - 0.05, tMg + 0.25), 160);
  const ap = prog(t, tCi - 0.3, tCi + 0.5);
  if (ap > 0) { ctx.save(); ctx.strokeStyle = COL.yellow; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.globalAlpha = ap;
    const a0 = t * 3.2; ctx.beginPath(); ctx.arc(540, 1180, 450, a0, a0 + 1.4 * eo(ap)); ctx.stroke();
    const ae = a0 + 1.4 * eo(ap); ctx.translate(540 + Math.cos(ae) * 450, 1180 + Math.sin(ae) * 450); ctx.rotate(ae + Math.PI / 2);
    ctx.fillStyle = COL.yellow; ctx.beginPath(); ctx.moveTo(26, 0); ctx.lineTo(-20, -24); ctx.lineTo(-20, 24); ctx.closePath(); ctx.fill(); ctx.restore(); }
  sticker('WHIRL!', 760, 760, 6, COL.cyan, '#0A0A12', prog(t, tWh - 0.1, tWh + 0.2), 64, '🌀');
});
// 5 The chambers ring, like a bottle whistles
SC.push((lt, t) => {
  themeBg('dark', t, 35);
  const tCh = wt(5, 'chambers'), tR = wt(5, 'ring'), tB = wt(5, 'bottle'), tWs = wt(5, 'whistles');
  const sh = eo(prog(t, tB - 0.4, tB + 0.2)), my = lerp(1180, 1040, sh), ms = lerp(1.25, 0.95, sh);
  magnetronCut(540, my, ms, t, { electrons: 1, swirl: 1, ring: prog(t, tR - 0.2, tR + 0.3) });
  label('CHAMBERS', 540, my - 218 * ms, 120, 720, prog(t, tCh - 0.1, tCh + 0.4) * (1 - sh), COL.yellow, 'left');
  const bp = prog(t, tB - 0.2, tB + 0.2);
  if (bp > 0) {
    ctx.save(); ctx.globalAlpha = bp; bottle(300, 1640, 0.85 * eob(bp), t, prog(t, tWs - 0.3, tWs)); ctx.restore();
    emoji('🌬️', 150, 1440, 120, prog(t, tB, tB + 0.3), -10);
    [0, 1, 2].forEach(k => emoji('🎵', 430 + k * 60, 1470 - k * 70 - ((t * 60) % 40), 80, prog(t, tWs - 0.1 + k * 0.15, tWs + 0.1 + k * 0.15), 10 - k * 8));
    sticker('LIKE A WHISTLE', 760, 1660, -5, COL.green, '#0A0A12', prog(t, tWs - 0.1, tWs + 0.2), 50, '');
  }
});
// 6 They ring with microwaves: 2.45 billion waves every second
SC.push((lt, t) => {
  themeBg('orange', t, 41);
  const tMw = wt(6, 'microwaves:'), t2 = wt(6, '245'), tB = wt(6, 'billion'), tS = wt(6, 'second');
  magnetronCut(540, 1560, 0.55, t, { electrons: 1, swirl: 1, ring: 1, out: prog(t, tMw - 0.3, tMw + 0.6) });
  const p = eo(prog(t, t2 - 0.2, tB + 0.3)), v = lerp(0, 2.45, p);
  const pop = 1 + 0.06 * Math.sin(Math.PI * clamp((t - tB - 0.3) / 0.3));
  if (t > t2 - 0.2) { ctx.save(); ctx.translate(540, 860); ctx.scale(pop, pop); ctx.globalCompositeOperation = 'lighter'; blob(0, 0, 400, COL.yellow, 0.25); ctx.globalCompositeOperation = 'source-over';
    txt(v.toFixed(2), 0, 0, 200, COL.yellow, { stroke: 16 }); ctx.restore(); }
  txt('BILLION WAVES', 540, 1030, 70, '#FFFFFF', { stroke: 12 }); ctx.globalAlpha = 1;
  sticker('EVERY SECOND', 540, 1150, -4, COL.cyan, '#0A0A12', prog(t, tS - 0.15, tS + 0.15), 56, '⏱️');
});
// 7 The waveguide carries the waves into the cooking box
SC.push((lt, t) => {
  bg('#03303A', '#010B10'); grid('#3EE7FF', 0.07, 90, t);
  const tT = wt(7, 'tunnel'), tWg = wt(7, 'waveguide'), tC = wt(7, 'carries'), tCo = wt(7, 'cooking');
  const o = { x: 540, y: 1190, s: 1.15 };
  ovenXray(o.x, o.y, o.s, t, { mag: 1, guide: prog(t, tT - 0.2, tT + 0.3) * (0.7 + 0.3 * Math.sin(t * 8)), waves: prog(t, tC - 0.3, tCo + 1.2) });
  label('WAVEGUIDE', o.x + 210 * o.s, o.y - 178 * o.s, 560, 740, prog(t, tWg - 0.2, tWg + 0.3), COL.yellow, 'left');
  sticker('INTO THE BOX', 540, 1680, -4, COL.orange, '#0A0A12', prog(t, tCo - 0.1, tCo + 0.2), 56, '📦');
});
// 8 First built for radar, in World War 2
SC.push((lt, t) => {
  themeBg('green', t, 51);
  const tR = wt(8, 'radar'), t2 = wt(8, '2');
  radarScope(540, 1180, 320 * eo(prog(lt, 0, 0.5)) + 1, t);
  sticker('RADAR', 540, 700, -5, COL.green, '#0A0A12', prog(t, tR - 0.15, tR + 0.15), 64, '📡');
  stamp('WORLD WAR 2', 540, 1700, -5, COL.yellow, prog(t, t2 - 0.1, t2 + 0.2), 80);
});
// 9 Percy Spencer's melted chocolate bar
SC.push((lt, t) => {
  themeBg('purple', t, 55);
  const tP = wt(9, 'percy'), tC = wt(9, 'chocolate'), tM = wt(9, 'melted');
  magnetronCut(230, 1150, 0.42, t, { electrons: 1, swirl: 1, ring: 1 });
  for (let k = 0; k < 3; k++) sineWave(360, 1080 + k * 70, 600, 1100 + k * 70, 90, 18, t * 9 + k, { width: 7, alpha: 0.8 * prog(lt, 0.2, 0.8) });
  pocketChoc(790, 1200, 0.85, t, eo(prog(t, tM - 0.4, tM + 0.8)), prog(t, tC - 0.3, tC + 0.3));
  emoji('👨‍🔬', 230, 760, 150, prog(t, tP - 0.2, tP + 0.1), -6);
  label('ENGINEER', 300, 760, 380, 760, prog(t, tP - 0.1, tP + 0.4), COL.cyan, 'left');
  sticker('IT MELTED!', 760, 1700, -6, COL.orange, '#0A0A12', prog(t, tM - 0.1, tM + 0.2), 64, '🍫');
});
// 10 Popcorn popped, an egg exploded
SC.push(T.compare({ theme: 'pink', seed: 57, left: { prop: '🍿', title: 'POPPED!', color: COL.yellow, mark: '✅', markAt: { beat: 10, word: 'popped' } }, right: { prop: '🥚', title: 'EXPLODED!', color: COL.red, mark: '💥', markAt: { beat: 10, word: 'exploded' } },
  leftAt: { beat: 10, word: 'popcorn', off: -0.2 }, rightAt: { beat: 10, word: 'egg', off: -0.2 }, vs: false,
  extra: t => { const tE = wt(10, 'exploded'); sparks(780, 1130, tE, t, COL.yellow, 26); if (t > tE && t < tE + 0.15) { ctx.fillStyle = 'rgba(255,240,200,0.25)'; ctx.fillRect(0, 0, W, H); } } }));
// 11 The first microwave oven: 1.8 m tall, 340 kilos, as heavy as 5 grown-ups
SC.push((lt, t) => {
  themeBg('gold', t, 61);
  const tF = wt(11, 'first'), t18 = wt(11, '18'), t340 = wt(11, '340'), tH = wt(11, 'heavy'), t5 = wt(11, '5');
  const base = 1560, px1m = 400, h = 1.8 * px1m;
  const up = eo(prog(lt, 0, 0.7));
  ctx.save(); ctx.globalAlpha = up; cabinet(360, base, h * up, t); ctx.restore();
  person(760, base, 1.7 * px1m * eo(prog(t, tF, tF + 0.6)), 'rgba(62,231,255,0.85)');
  ctx.fillStyle = 'rgba(255,255,255,0.25)'; ctx.fillRect(80, base, 920, 6);
  const mp = prog(t, t18 - 0.2, t18 + 0.4);
  if (mp > 0) { ctx.save(); ctx.globalAlpha = mp; ctx.strokeStyle = COL.yellow; ctx.lineWidth = 6; const ax = 130;
    ctx.beginPath(); ctx.moveTo(ax, base); ctx.lineTo(ax, base - h * eo(mp)); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(ax - 22, base - h); ctx.lineTo(ax + 22, base - h); ctx.moveTo(ax - 22, base); ctx.lineTo(ax + 22, base); ctx.stroke(); ctx.restore();
    txt('1.8 M', 200, base - h - 50, 64, COL.yellow, { stroke: 12 }); }
  stamp('340 KG', 760, 760, -6, COL.orange, prog(t, t340 - 0.1, t340 + 0.2) * (t < tH - 0.1 ? 1 : 0), 96);
  if (t > tH - 0.1) {
    for (let k = 0; k < 5; k++) emoji('🧑', 170 + k * 185, 1740, 130, prog(t, t5 - 0.3 + k * 0.12, t5 - 0.1 + k * 0.12), (k % 2 ? 6 : -6));
    sticker('= 5 GROWN-UPS', 620, 760, -4, COL.yellow, '#0A0A12', prog(t, tH - 0.1, tH + 0.2), 60, '');
  }
});
function CUTS(idx) { return []; }
function IMPACTS() { return [[wt(1, 'chapter'), 12], [wt(10, 'exploded'), 16], [wt(11, '340'), 12]]; }
