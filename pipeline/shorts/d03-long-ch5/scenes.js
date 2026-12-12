// Day 3 long video, chapter 5: microwave myths.
const SC = [];
function mythScene(n, lines, prop, beat, theme, seed) {
  return (lt, t) => {
    themeBg(theme, t, seed);
    const p = eob(prog(lt, 0.05, 0.45));
    stamp('MYTH ' + n, 540, 780, -4, COL.yellow, prog(lt, 0, 0.3), 80);
    ctx.save(); ctx.translate(540, 1080); ctx.scale(p, p);
    lines.forEach((ln, i, arr) => txt(ln, 0, (i - (arr.length - 1) / 2) * 104, 88, '#FFFFFF', { stroke: 14 }));
    ctx.restore();
    drawProp(prop, 540, 1460, 0.62 * p, t);
    bigQ(880, 1500, eob(prog(lt, 0.6, 1.0)) * 0.55, t, 300);
  };
}
function foodSection(x, y, s, t, o = {}) {
  // cross-section of a potato: skin, flesh, a heated outer band, heat spreading inward
  const rx = 380, ry = 270, band = 64, outer = o.outer || 0, inward = o.inward || 0;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.beginPath(); ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2); ctx.fillStyle = '#F2DCA6'; ctx.fill(); ctx.lineWidth = 14; ctx.strokeStyle = '#8A5A2A'; ctx.stroke();
  if (outer > 0 || inward > 0) {
    ctx.save(); ctx.beginPath(); ctx.ellipse(0, 0, rx - 7, ry - 7, 0, 0, Math.PI * 2); ctx.clip();
    const reach = band + (Math.min(rx, ry) - band) * inward;
    const g = ctx.createRadialGradient(0, 0, 0, 0, 0, rx);
    const inner = clamp(1 - reach / ry);
    g.addColorStop(0, `rgba(255,90,30,${0.65 * clamp(inward * 1.4 - 0.4)})`); g.addColorStop(Math.max(0.01, inner * 0.999), `rgba(255,120,40,${0.15 * outer})`);
    g.addColorStop(Math.min(0.99, inner + 0.08), `rgba(255,110,30,${0.75 * outer})`); g.addColorStop(1, `rgba(255,70,20,${0.9 * outer})`);
    ctx.setTransform(ctx.getTransform().scale(1, ry / rx)); ctx.fillStyle = g; ctx.fillRect(-rx, -rx, 2 * rx, 2 * rx);
    ctx.restore();
  }
  ctx.restore();
}
function crumpledFoil(x, y, s, t) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const pts = []; for (let i = 0; i < 18; i++) { const a = i / 18 * Math.PI * 2, r = 170 + (hash(i * 7) - 0.5) * 90; pts.push([Math.cos(a) * r * 1.2, Math.sin(a) * r * 0.8]); }
  ctx.beginPath(); pts.forEach(([a, b], i) => i ? ctx.lineTo(a, b) : ctx.moveTo(a, b)); ctx.closePath();
  const g = ctx.createLinearGradient(-200, -150, 200, 150); g.addColorStop(0, '#F4F6FA'); g.addColorStop(0.4, '#9AA3B8'); g.addColorStop(0.6, '#E8ECF4'); g.addColorStop(1, '#6A7286');
  ctx.fillStyle = g; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = '#4A5266'; ctx.stroke();
  ctx.strokeStyle = 'rgba(60,66,80,0.5)'; ctx.lineWidth = 3;
  for (let i = 0; i < 9; i++) { ctx.beginPath(); ctx.moveTo(pts[i * 2][0] * 0.9, pts[i * 2][1] * 0.9); ctx.lineTo((hash(i) - 0.5) * 120, (hash(i * 3) - 0.5) * 90); ctx.stroke(); }
  ctx.restore();
}
function glassCup(x, y, s, t, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(-150, -210); ctx.lineTo(-120, 210); ctx.quadraticCurveTo(-118, 230, -96, 230); ctx.lineTo(96, 230); ctx.quadraticCurveTo(118, 230, 120, 210); ctx.lineTo(150, -210);
  ctx.fillStyle = 'rgba(200,235,255,0.12)'; ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = 'rgba(220,240,255,0.85)'; ctx.stroke();
  ctx.save(); ctx.beginPath(); ctx.moveTo(-140, -80); ctx.lineTo(-120, 210); ctx.quadraticCurveTo(-118, 226, -96, 226); ctx.lineTo(96, 226); ctx.quadraticCurveTo(118, 226, 120, 210); ctx.lineTo(140, -80); ctx.closePath();
  const g = ctx.createLinearGradient(0, -80, 0, 230); g.addColorStop(0, 'rgba(120,200,255,0.55)'); g.addColorStop(1, 'rgba(40,120,220,0.7)'); ctx.fillStyle = g; ctx.fill();
  if (o.hot > 0) { ctx.globalCompositeOperation = 'lighter'; blob(0, 80, 220, '#FF4A1A', 0.35 * o.hot); }
  ctx.restore();
  ctx.strokeStyle = 'rgba(255,255,255,0.5)'; ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-110, -150); ctx.lineTo(-92, 150); ctx.stroke();
  ctx.restore();
}
// 1 Card
SC.push(T.chapter({ kicker: 'CHAPTER 5', lines: ['MICROWAVE', 'MYTHS'], prop: '🧐', seed: 91, theme: 'pink' }));
// 2 Myth 1: radioactive food
SC.push(mythScene(1, ['IT MAKES FOOD', 'RADIOACTIVE'], '☢️', 2, 'purple', 3));
// 3 False: the waves become heat; switch off and they're gone
SC.push((lt, t) => {
  themeBg('dark', t, 5);
  const tF = wt(3, 'false'), tH = wt(3, 'heat'), tOff = wt(3, 'off'), tG = wt(3, 'gone');
  const on = t < tOff - 0.05;
  ovenFront(540, 1200, 1.1, t, { waves: on ? 1 : 0, light: on ? 1 : 0, steam: lerp(0.3, 1, prog(t, tH - 0.2, tH + 0.6)), timer: on ? '0:0' + Math.max(1, 9 - Math.floor(lt)) : '0:00', spin: Math.min(t, tOff) * 1.3 });
  if (!on && t < tOff + 0.15) { ctx.save(); ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.fillRect(0, 0, W, H); ctx.restore(); }
  stamp('FALSE!', 540, 760, -6, COL.red, prog(t, tF - 0.1, tF + 0.2), 110);
  sticker('WAVES → HEAT', 300, 1660, -5, COL.orange, '#0A0A12', prog(t, tH - 0.1, tH + 0.2) * (t < tOff ? 1 : 0), 50, '🔥');
  sticker('OFF = WAVES GONE', 540, 1680, 4, COL.cyan, '#0A0A12', prog(t, tG - 0.15, tG + 0.15), 54, '👋');
});
// 4 Myth 2: cooks from the inside out
SC.push(mythScene(2, ['COOKS FROM THE', 'INSIDE OUT'], '🥔', 4, 'blue', 7));
// 5 False: waves reach only a centimetre or two; the outer layers heat, then the heat spreads inward
SC.push((lt, t) => {
  themeBg('dark', t, 9);
  const tF = wt(5, 'false'), tCm = wt(5, 'centimetre'), tOu = wt(5, 'outer'), tIn = wt(5, 'inward');
  const x = 540, y = 1180, s = 1.15;
  const wp = prog(lt, 0.3, 1.2);
  [[-1, 1080], [-1, 1280], [1, 1080], [1, 1280]].forEach(([d, yy], k) => {
    const xEdge = x + d * 380 * s * Math.sqrt(1 - ((yy - y) / (270 * s)) ** 2);
    sineWave(x + d * 560, yy, xEdge - d * 20, yy, 70, 22, t * 9 + k, { width: 8, alpha: wp });
  });
  foodSection(x, y, s, t, { outer: prog(t, tOu - 0.3, tOu + 0.3) + 0.6 * prog(t, tCm - 0.3, tCm + 0.3) * (1 - prog(t, tOu - 0.3, tOu + 0.3)), inward: 0.45 * prog(t, tIn - 0.2, tIn + 1.4) });
  const bp = prog(t, tCm - 0.2, tCm + 0.3);
  if (bp > 0) { const bx0 = x + (380 - 64) * s, bx1 = x + 380 * s; ctx.save(); ctx.globalAlpha = bp; ctx.strokeStyle = COL.yellow; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.moveTo(bx0, y - 40); ctx.lineTo(bx0, y + 40); ctx.moveTo(bx1, y - 40); ctx.lineTo(bx1, y + 40); ctx.moveTo(bx0, y); ctx.lineTo(bx1, y); ctx.stroke(); ctx.restore();
    label('1 TO 2 CM', (bx0 + bx1) / 2, y - 40, 1040, 760, bp, COL.yellow, 'right'); }
  stamp('FALSE!', 300, 760, -6, COL.red, prog(t, tF - 0.1, tF + 0.2), 90);
  const ip = prog(t, tIn - 0.2, tIn + 0.3);
  if (ip > 0) { ctx.save(); ctx.globalAlpha = ip; [[-1, 0], [1, 0], [0, -1], [0, 1]].forEach(([dx, dy]) => arrowAnno(x + dx * 330, y + dy * 220, x + dx * 150, y + dy * 90, ip, COL.orange)); ctx.restore(); }
  sticker('HEAT SPREADS INWARD', 540, 1660, -4, COL.orange, '#0A0A12', prog(t, tIn - 0.1, tIn + 0.2), 50, '');
});
// 6 Thick food needs time to stand, so the heat reaches the middle
SC.push((lt, t) => {
  themeBg('dark', t, 11);
  const tTh = wt(6, 'thick'), tSt = wt(6, 'stand'), tMi = wt(6, 'middle');
  foodSection(540, 1180, 1.15, t, { outer: 1, inward: lerp(0.45, 1, prog(t, tSt - 0.3, tMi + 0.6)) });
  emoji('⏱️', 870, 760, 150, prog(t, tSt - 0.2, tSt + 0.1), 8);
  sticker('LET IT STAND', 380, 760, -5, COL.cyan, '#0A0A12', prog(t, tSt - 0.1, tSt + 0.2), 56, '');
  if (t > tMi - 0.1) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; blob(540, 1180, 200, '#FFB347', 0.5 * prog(t, tMi - 0.1, tMi + 0.5)); ctx.restore(); }
  sticker('HOT ALL THE WAY THROUGH', 540, 1680, 4, COL.green, '#0A0A12', prog(t, tMi - 0.1, tMi + 0.2), 46, '✅');
});
// 7 Myth 3: metal always sparks
SC.push(mythScene(3, ['METAL ALWAYS', 'SPARKS'], '⚡', 7, 'orange', 13));
// 8 Not exactly: the oven's own walls are metal
SC.push((lt, t) => {
  bg('#03303A', '#010B10'); grid('#3EE7FF', 0.07, 90, t);
  const tE = wt(8, 'exactly'), tWa = wt(8, 'walls');
  ovenXray(540, 1200, 1.15, t, { walls: prog(t, tWa - 0.2, tWa + 0.3) * (0.75 + 0.25 * Math.sin(t * 8)), mag: 0.7, waves: 1 });
  stamp('NOT EXACTLY', 540, 760, -5, COL.orange, prog(t, tE - 0.2, tE + 0.1), 84);
  label('METAL WALLS', 540 - 372 * 1.15, 1200 + 120, 120, 1680, prog(t, tWa - 0.1, tWa + 0.4), '#E8EEF8', 'left');
});
// 9 Foil can spark; metal can damage the oven; keep metal out unless the instructions say it's okay
SC.push((lt, t) => {
  themeBg('red', t, 15);
  const tFo = wt(9, 'foil'), tSp = wt(9, 'spark'), tDa = wt(9, 'damage'), tKe = wt(9, 'keep'), tIn = wt(9, 'instructions');
  crumpledFoil(540, 1170, 1.1 * eob(prog(t, tFo - 0.3, tFo + 0.1)) + 0.001, t);
  for (let k = 0; k < 10; k++) { const ts = tSp - 0.1 + k * 0.45, a = hash(k * 13) * Math.PI * 2; sparks(540 + Math.cos(a) * 200, 1170 + Math.sin(a) * 140, ts, t, k % 2 ? COL.cyan : COL.yellow, 16); }
  emoji('⚠️', 870, 760, 150, prog(t, tDa - 0.15, tDa + 0.15), 8);
  sticker('CAN DAMAGE THE OVEN', 420, 760, -5, COL.orange, '#0A0A12', prog(t, tDa - 0.1, tDa + 0.2), 44, '');
  stamp('KEEP METAL OUT', 540, 1600, -5, COL.red, prog(t, tKe - 0.1, tKe + 0.2), 72);
  sticker('UNLESS THE MANUAL SAYS OK', 540, 1760, 3, COL.green, '#0A0A12', prog(t, tIn - 0.15, tIn + 0.15), 44, '📖');
});
// 10 Standing close: strict limits, and half a metre away the waves are about 100 times weaker
SC.push((lt, t) => {
  themeBg('teal', t, 17);
  const tC = wt(10, 'close'), tSa = wt(10, 'safety'), tFa = wt(10, 'fade'), t1 = wt(10, '100');
  ovenFront(270, 1150, 0.5, t, { waves: 0.6, steam: 0.5 });
  emoji('🧍', 880, 1150, 300, prog(t, tC - 0.3, tC), 0);
  const fade = prog(t, tFa - 0.2, tFa + 0.8);
  for (let k = 0; k < 6; k++) {
    const r = 60 + ((t * 120 + k * 80) % 480), a = clamp(1 - r / 480) * lerp(0.9, 0.25, fade);
    ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = MWC; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(420, 1150, r, -0.5, 0.5); ctx.stroke(); ctx.restore();
  }
  const dp = prog(t, t1 - 0.6, t1 - 0.2);
  if (dp > 0) { ctx.save(); ctx.globalAlpha = dp; ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(480, 1420); ctx.lineTo(780, 1420); ctx.stroke();
    [480, 780].forEach(x => { ctx.beginPath(); ctx.moveTo(x, 1395); ctx.lineTo(x, 1445); ctx.stroke(); }); ctx.restore(); txt('50 CM', 630, 1480, 48, '#FFFFFF', { stroke: 10, font: 'Plex', weight: 600 }); }
  sticker('STRICT SAFETY LIMITS', 540, 760, -4, COL.green, '#0A0A12', prog(t, tSa - 0.1, tSa + 0.2) * (t < t1 - 0.3 ? 1 : 0), 50, '✅');
  const cp = prog(t, t1 - 0.2, t1 + 0.3);
  if (cp > 0) { ctx.save(); ctx.translate(540, 760); ctx.scale(eob(cp), eob(cp)); txt('100x WEAKER', 0, 0, 96, COL.yellow, { stroke: 14 }); ctx.restore(); }
});
// 11 Never use one with a damaged door
SC.push((lt, t) => {
  themeBg('red', t, 19);
  const tN = wt(11, 'never'), tDa = wt(11, 'damaged'), tDo = wt(11, 'door');
  ovenFront(540, 1200, 1.1, t, { waves: 0, light: 0.3, steam: 0, food: false });
  const cp = prog(t, tDa - 0.2, tDa + 0.3);
  if (cp > 0) { ctx.save(); ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 6; ctx.lineJoin = 'round'; ctx.globalAlpha = cp;
    const pts = [[300, 1000], [360, 1080], [330, 1150], [410, 1230], [380, 1320], [460, 1390]]; ctx.beginPath();
    pts.slice(0, 1 + Math.round(5 * eo(cp))).forEach(([a, b], i) => i ? ctx.lineTo(a, b) : ctx.moveTo(a, b)); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(330, 1150); ctx.lineTo(250, 1200); ctx.moveTo(410, 1230); ctx.lineTo(500, 1210); ctx.stroke(); ctx.restore(); }
  sticker('DAMAGED DOOR?', 540, 760, -4, COL.orange, '#0A0A12', prog(t, tDa - 0.1, tDa + 0.2), 60, '⚠️');
  stamp("DON'T USE IT", 540, 1700, -5, COL.red, prog(t, tDo - 0.1, tDo + 0.2), 90);
});
// 12 Superheated water can burst up
SC.push((lt, t) => {
  themeBg('blue', t, 21);
  const tR = wt(12, 'real'), tWa = wt(12, 'water'), tHo = wt(12, 'hotter'), tBu = wt(12, 'bubbling'), tBr = wt(12, 'burst');
  const heat = prog(t, tWa, tHo + 0.4);
  glassCup(430, 1280, 1.05, t, { hot: heat });
  // thermometer with a 100 C line
  const tx = 860, ty = 1500, th = 640, lvl = lerp(0.2, 0.86, heat);
  ctx.save(); RR(tx - 30, ty - th, 60, th, 30); ctx.fillStyle = 'rgba(255,255,255,0.15)'; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = '#FFFFFF'; ctx.stroke();
  circ(tx, ty + 30, 52); ctx.fillStyle = '#FF3B3B'; ctx.fill(); ctx.stroke();
  const lh = (th - 30) * lvl; RR(tx - 16, ty - lh, 32, lh + 30, 16); ctx.fillStyle = '#FF3B3B'; ctx.fill(); ctx.restore();
  const by = ty - (th - 30) * 0.78; ctx.save(); ctx.setLineDash([10, 8]); ctx.strokeStyle = COL.yellow; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(tx - 70, by); ctx.lineTo(tx + 70, by); ctx.stroke(); ctx.restore();
  txt('100°C', tx - 95, by, 40, COL.yellow, { align: 'right', font: 'Plex', weight: 600, stroke: 8 });
  sticker('HOTTER THAN BOILING', 540, 760, -4, COL.orange, '#0A0A12', prog(t, tHo - 0.1, tHo + 0.2) * (t < tBr - 0.2 ? 1 : 0), 50, '🌡️');
  sticker('NO BUBBLES!', 330, 1700, -5, COL.cyan, '#0A0A12', prog(t, tBu - 0.1, tBu + 0.2) * (t < tBr - 0.2 ? 1 : 0), 52, '');
  const bp = t - tBr;
  if (bp > -0.05) {
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 46; i++) { const a = -Math.PI / 2 + (hash(i) - 0.5) * 1.4, sp = 500 + hash(i * 3) * 700, d = Math.max(0, bp);
      const px = 430 + Math.cos(a) * sp * d, py = 1080 + Math.sin(a) * sp * d + 1100 * d * d;
      if (d > 1.6) continue; blob(px, py, 26, '#7FD0FF', 0.8 * clamp(1.6 - d)); circ(px, py, 9); ctx.fillStyle = rgba('#FFFFFF', clamp(1.6 - d)); ctx.fill(); }
    ctx.restore();
    stamp('BURST!', 540, 760, -6, COL.red, prog(t, tBr - 0.05, tBr + 0.2), 110);
  }
});
// 13 Take hot drinks out carefully
SC.push(T.hero({ theme: 'orange', seed: 23, prop: '☕', s: 1.2, y: 1200,
  sticker: { text: 'TAKE IT OUT CAREFULLY', at: { beat: 13, word: 'hot' }, y: 1680, emoji: '🧤', bg: COL.green, size: 48 } }));
function CUTS(idx) { return []; }
function IMPACTS() { return [[wt(1, 'chapter'), 12], [wt(3, 'false'), 14], [wt(5, 'false'), 12], [wt(8, 'exactly'), 10], [wt(12, 'burst'), 18]]; }
