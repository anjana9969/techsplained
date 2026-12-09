// Day 1 long video, sensors 4 and 5: compass (magnetometer) and air pressure (barometer).
const SC = [];

// Earth's magnetic field: dipole lines r = L * R * sin^2(theta), drawn outside the globe
function dipole(cx, cy, R, t, a, col) {
  if (a <= 0) return;
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.lineWidth = 5; ctx.setLineDash([18, 16]); ctx.lineDashOffset = -t * 60;
  for (const L of [1.45, 2.0, 2.8, 3.9]) for (const side of [-1, 1]) {
    ctx.strokeStyle = rgba(col, 0.6 * a / Math.sqrt(L - 0.6));
    ctx.beginPath(); let first = true;
    for (let th = 0.02; th < Math.PI - 0.02; th += 0.015) {
      const r = L * R * Math.sin(th) ** 2; if (r < R * 1.02) { if (!first) break; continue; }
      const px = cx + side * r * Math.sin(th), py = cy - r * Math.cos(th);
      if (first) { ctx.moveTo(px, py); first = false; } else ctx.lineTo(px, py);
    }
    ctx.stroke();
  }
  ctx.restore();
}
// a compass needle pointing up (north) after rotating by ang (radians)
function needle(x, y, s, ang) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(0, -150); ctx.lineTo(34, 0); ctx.lineTo(-34, 0); ctx.closePath(); ctx.fillStyle = COL.red; ctx.fill();
  ctx.beginPath(); ctx.moveTo(0, 150); ctx.lineTo(34, 0); ctx.lineTo(-34, 0); ctx.closePath(); ctx.fillStyle = '#F2F4F8'; ctx.fill();
  circ(0, 0, 16); ctx.fillStyle = '#20242E'; ctx.fill();
  ctx.restore();
}
// a sensor chip seen from above, with a name on it
function chip(x, y, w, h, name, col, glow) {
  ctx.fillStyle = 'rgba(200,210,230,0.6)';
  for (let i = 0; i < 7; i++) { const px = x - w / 2 + (i + 0.5) * w / 7; ctx.fillRect(px - 8, y - h / 2 - 22, 16, 22); ctx.fillRect(px - 8, y + h / 2, 16, 22); }
  if (glow > 0) glowDot(x, y, w * 0.75, col, 0.4 * glow);
  RR(x - w / 2, y - h / 2, w, h, 26); ctx.fillStyle = '#0B0E14'; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = col; ctx.stroke();
  txt(name, x, y + h / 2 - 46, 40, col, { font: 'Plex', weight: 600 });
}
// a building with n floors; returns the y of the top of floor k (1 = ground)
function building(x, yBase, w, fh, n, lit) {
  RR(x - w / 2, yBase - fh * n, w, fh * n, 10); ctx.fillStyle = '#1B2236'; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.stroke();
  for (let k = 0; k < n; k++) {
    const fy = yBase - fh * (k + 1);
    ctx.fillStyle = 'rgba(255,255,255,0.12)'; ctx.fillRect(x - w / 2, fy, w, 4);
    for (let i = 0; i < 3; i++) { RR(x - w / 2 + 26 + i * (w - 52) / 3, fy + 22, (w - 52) / 3 - 18, fh - 44, 6); ctx.fillStyle = (lit === k) ? rgba(COL.yellow, 0.85) : 'rgba(120,170,255,0.25)'; ctx.fill(); }
    txt(String(k + 1), x + w / 2 + 40, fy + fh / 2, 40, 'rgba(255,255,255,0.6)', { font: 'Plex', weight: 600 });
  }
}

// 1 Card
SC.push(T.chapter({ kicker: 'SENSORS 4 + 5', lines: ['COMPASS', '+ AIR PRESSURE'], prop: '🧭', seed: 89, theme: 'green' }));
// 2 The map arrow turns when you turn: how does it know?
SC.push((lt, t) => {
  themeBg('blue', t, 13);
  const tA = wt(2, 'arrow'), tF = wt(2, 'facing');
  const turn = eio(prog(t, tA - 0.2, tA + 1.6));
  const heading = lerp(-35, 55, turn) + 6 * Math.sin(t * 1.7);
  callPhone({ x: 540, y: 1230, s: 0.86, rot: 0, t, content: mapScreen({ heading, dy: 60 }) });
  emoji('🔄', 860, 760, 130, prog(t, wt(2, 'turns') - 0.1, wt(2, 'turns') + 0.2), 0);
  bigQ(870, 1500, eob(prog(t, tF - 0.25, tF + 0.2)) * 0.6, t, 300);
});
// 3 Earth is a giant (weak) magnet; a fridge magnet is about 100 times stronger
SC.push((lt, t) => {
  themeBg('dark', t, 17);
  const tE = wt(3, 'earth'), tM = wt(3, 'magnet'), tW = wt(3, 'weak'), tFr = wt(3, 'fridge'), tH = wt(3, '100');
  const shrink = eo(prog(t, tFr - 0.3, tFr + 0.3));
  const ex = lerp(540, 380, shrink), ey = 1160, es = lerp(1.0, 0.8, shrink);
  dipole(ex, ey, 140 * es, t, prog(t, tM - 0.4, tM + 0.4), COL.cyan);
  drawProp('🌍', ex, ey, es, t, { glow: COL.cyan });
  txt('N', ex, ey - 175 * es, 64, COL.red, { stroke: 10 }); txt('S', ex, ey + 185 * es, 64, '#FFFFFF', { stroke: 10 });
  sticker('GIANT MAGNET', 540, 720, -5, COL.cyan, '#0A0A12', prog(t, tM - 0.1, tM + 0.2) * (1 - shrink), 56, '🧲');
  stamp('WEAK!', ex + 150, ey + 330, -8, COL.orange, prog(t, tW - 0.05, tW + 0.25), 80, 1 - prog(t, tFr - 0.3, tFr));
  emoji('🧲', 830, 1120, 230, prog(t, tFr - 0.15, tFr + 0.2), 12);
  sticker('~100x STRONGER', 700, 1500, 6, COL.pink, '#FFFFFF', prog(t, tH - 0.05, tH + 0.25), 50, '');
});
// 4 The magnetometer feels the pull in three directions and finds north
SC.push((lt, t) => {
  themeBg('teal', t, 37);
  const tMg = wt(4, 'magnetometer'), tTh = wt(4, 'three'), tN = wt(4, 'north');
  // faint field flowing across
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.setLineDash([24, 20]); ctx.lineDashOffset = -t * 90; ctx.lineWidth = 4;
  for (let i = 0; i < 6; i++) { ctx.strokeStyle = rgba(COL.cyan, 0.16); ctx.beginPath(); ctx.moveTo(0, 820 + i * 170 + 20 * Math.sin(t + i)); ctx.bezierCurveTo(360, 760 + i * 170, 720, 880 + i * 170, W, 820 + i * 170); ctx.stroke(); }
  ctx.restore();
  const cp = eob(prog(t, tMg - 0.3, tMg + 0.2));
  ctx.save(); ctx.translate(540, 1300); ctx.scale(cp, cp); ctx.translate(-540, -1300);
  chip(540, 1300, 520, 300, 'MAGNETOMETER', COL.green, prog(t, tMg, tMg + 0.4));
  ctx.restore();
  const ax = [['X', 1, 0, COL.red], ['Y', 0.62, -0.5, COL.green], ['Z', 0, -1, COL.cyan]];
  ax.forEach(([n, dx, dy, col], i) => {
    const p = prog(t, tTh + i * 0.18 - 0.1, tTh + i * 0.18 + 0.3);
    if (p <= 0) return;
    const L = 300;
    arrowAnno(540, 1300, 540 + dx * L, 1300 + dy * L, p, col);
    if (p > 0.6) txt(n, 540 + dx * (L + 50), 1300 + dy * (L + 50), 64, col, { stroke: 10 });
  });
  const np = prog(t, tN - 0.3, tN + 0.3);
  if (np > 0) { needle(860, 820, 0.8 * eob(np), (1 - eo(np)) * 2.2 + 0.05 * Math.sin(t * 6)); txt('N', 860, 660, 70, COL.red, { stroke: 12 }); }
});
// 5 Figure eight: tuning the compass
SC.push((lt, t) => {
  themeBg('purple', t, 47);
  const tF = wt(5, 'figure'), tTu = wt(5, 'tuning');
  const A = 380, cx = 540, cy = 1200;
  const pt = u => { const d = 1 + Math.sin(u) ** 2; return [cx + A * Math.cos(u) / d, cy + A * 1.35 * Math.sin(u) * Math.cos(u) / d]; };
  const draw = prog(t, tF - 0.5, tF + 0.6);
  ctx.save(); ctx.lineWidth = 8; ctx.setLineDash([4, 26]); ctx.lineCap = 'round'; ctx.strokeStyle = 'rgba(255,255,255,0.18)';
  ctx.beginPath(); for (let u = 0; u <= Math.PI * 2 + 0.001; u += 0.03) { const [px, py] = pt(u); if (u === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py); } ctx.stroke(); ctx.restore();
  bubble('CALIBRATE ME!', 760, 1000, COL.cyan, prog(lt, 0.2, 0.5) * (1 - prog(t, tF, tF + 0.3)), -1);
  if (draw > 0) {
    ctx.save(); ctx.lineWidth = 12; ctx.setLineDash([4, 26]); ctx.lineCap = 'round'; ctx.strokeStyle = rgba(COL.yellow, 0.75);
    ctx.beginPath(); for (let u = 0; u <= Math.PI * 2 * draw + 0.001; u += 0.03) { const [px, py] = pt(u); if (u === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py); } ctx.stroke(); ctx.restore();
  }
  const u = (t - tF) * 2.4;
  const [px, py] = pt(Math.max(0, u));
  const [qx, qy] = pt(Math.max(0, u) + 0.05);
  ctx.save(); ctx.translate(px, py); ctx.rotate(Math.atan2(qy - py, qx - px) * 0.35);
  drawProp('📱', 0, 0, 0.55, t, { glow: COL.yellow });
  ctx.restore();
  if (u > 0) sparks(px, py, tF, t, COL.yellow, 10);
  sticker('TUNING THE COMPASS', 540, 1720, -4, COL.green, '#0A0A12', prog(t, tTu - 0.1, tTu + 0.2), 50, '🎯');
});
// 6 Air has weight: the higher you go, the less air presses down
SC.push((lt, t) => {
  themeBg('blue', t, 53);
  const tWe = wt(6, 'weight'), tHi = wt(6, 'higher'), tLe = wt(6, 'less');
  // air particles: denser near the ground
  for (let i = 0; i < 260; i++) {
    const hy = Math.pow(hash(i * 3.1), 0.55);
    const y = 1720 - hy * 1100, x = 60 + hash(i * 7.7) * 480 + 10 * Math.sin(t * 1.5 + i);
    circ(x, y, 6); ctx.fillStyle = rgba(COL.cyan, 0.35 + 0.4 * (1 - hy)); ctx.fill();
  }
  building(800, 1760, 300, 120, 8, -1);
  const climb = eio(prog(t, tHi - 0.2, tHi + 1.4));
  const py = lerp(1700, 1760 - 120 * 7 + 40, climb);
  drawProp('📱', 800, py, 0.32, t, { glow: COL.yellow });
  const hPa = lerp(1013.2, 1009.8, climb);
  RR(70, 640, 420, 110, 20); ctx.fillStyle = 'rgba(0,0,0,0.6)'; ctx.fill(); ctx.strokeStyle = COL.yellow; ctx.lineWidth = 4; ctx.stroke();
  txt(hPa.toFixed(1) + ' hPa', 280, 697, 58, COL.yellow, { font: 'Plex', weight: 600 });
  sticker('AIR HAS WEIGHT', 300, 880, -6, COL.yellow, '#0A0A12', prog(t, tWe - 0.15, tWe + 0.2), 46, '⚖️');
  label('LESS AIR ABOVE', 330, 1000, 80, 1150, prog(t, tLe - 0.1, tLe + 0.4), COL.pink, 'left');
});
// 7 A super-thin membrane, like a drum skin, bends with pressure
SC.push((lt, t) => {
  themeBg('dark', t, 59);
  const tMe = wt(7, 'membrane'), tDr = wt(7, 'drum'), tBe = wt(7, 'bends');
  const x0 = 190, x1 = 890, y0 = 1060, y1 = 1480;
  // chip body + sealed cavity
  RR(x0, y0, x1 - x0, y1 - y0, 30); ctx.fillStyle = '#2A3142'; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.stroke();
  RR(x0 + 120, y0 + 60, (x1 - x0) - 240, (y1 - y0) - 170, 20); ctx.fillStyle = '#07090F'; ctx.fill();
  txt('SEALED SPACE', 540, y1 - 160, 40, 'rgba(255,255,255,0.45)', { font: 'Plex', weight: 600 });
  const push = 0.5 + 0.5 * Math.sin((t - tBe) * 3.2);
  const bow = t > tBe ? lerp(10, 70, push) : 14;
  ctx.save(); ctx.lineWidth = 12; ctx.strokeStyle = COL.cyan; ctx.shadowColor = COL.cyan; ctx.shadowBlur = 18;
  ctx.beginPath(); ctx.moveTo(x0 + 120, y0 + 60); ctx.quadraticCurveTo(540, y0 + 60 + bow * 2, x1 - 120, y0 + 60); ctx.stroke(); ctx.restore();
  const ap = t > tBe ? push : 0.3;
  for (let i = 0; i < 5; i++) { const ax = 330 + i * 105; arrowAnno(ax, y0 - 230 - 30 * ap, ax, y0 + 20 + bow * 0.6, prog(t, tMe + i * 0.1, tMe + 0.4 + i * 0.1) * (0.6 + 0.4 * ap), rgba(COL.yellow, 0.9)); }
  txt('AIR PRESSURE', 540, y0 - 300, 46, COL.yellow, { font: 'Plex', weight: 600 });
  label('MEMBRANE', x0 + 135, y0 + 64, 40, 930, prog(t, tMe - 0.1, tMe + 0.4), COL.cyan, 'left');
  emoji('🥁', 220, 1700, 150, prog(t, tDr - 0.15, tDr + 0.15), -10);
});
// 8 It can notice you rise by less than 10 cm: it knows which floor you're on
SC.push((lt, t) => {
  themeBg('green', t, 67);
  const t10 = wt(8, '10'), tSt = wt(8, 'stairs'), tFl = wt(8, 'floor');
  // stairs
  ctx.fillStyle = 'rgba(255,255,255,0.14)';
  for (let k = 0; k < 9; k++) ctx.fillRect(120 + k * 90, 1700 - k * 70, 90, 70 + k * 70);
  const climb = eio(prog(t, tSt - 0.6, tSt + 1.0));
  const k = climb * 8.2, px = 165 + k * 90, py = 1630 - k * 70;
  drawProp('🚶', px, py - 40, 0.62, t, { glow: COL.green });
  // floor display
  const fl = 1 + Math.floor(climb * 2.999);
  RR(640, 640, 360, 150, 24); ctx.fillStyle = 'rgba(0,0,0,0.65)'; ctx.fill(); ctx.strokeStyle = COL.green; ctx.lineWidth = 5; ctx.stroke();
  txt('FLOOR ' + fl, 820, 715, 66, COL.green, { font: 'Plex', weight: 600 });
  // the 10 cm ruler
  const rp = eob(prog(t, t10 - 0.2, t10 + 0.2));
  if (rp > 0) {
    ctx.save(); ctx.translate(300, 900); ctx.scale(rp, rp);
    RR(-200, -40, 400, 80, 10); ctx.fillStyle = COL.yellow; ctx.fill(); ctx.strokeStyle = '#000'; ctx.lineWidth = 4; ctx.stroke();
    for (let i = 0; i <= 10; i++) { ctx.fillStyle = '#0A0A12'; ctx.fillRect(-180 + i * 36 - 2, -40, 4, i % 5 === 0 ? 40 : 24); }
    txt('10 cm', 0, 18, 40, '#0A0A12', { font: 'Plex', weight: 600 });
    ctx.restore();
  }
  stamp('< 10 CM!', 300, 1060, -6, COL.pink, prog(t, wt(8, 'centimetres') - 0.05, wt(8, 'centimetres') + 0.25), 72);
  if (t > tFl) confetti(820, 715, tFl, t, 40);
});

function CUTS(idx) { return []; }
function IMPACTS() { return [[wt(1, 'sensors'), 14], [wt(3, 'magnet'), 12], [wt(3, '100'), 12], [wt(6, 'weight'), 12], [wt(7, 'drum'), 10]]; }
