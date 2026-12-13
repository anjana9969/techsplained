// Day 5 Short 1: how a quartz watch keeps such good time (custom watch, quartz tuning fork, chip and stepping-motor props)
const QZ = '#BFD9FF';
// ---------- props ----------
function gear(x, y, r, teeth, ang, color = '#E8B84A', o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang);
  ctx.beginPath();
  for (let i = 0; i < teeth * 2; i++) { const a0 = i * Math.PI / teeth, rr = i % 2 ? r * 0.84 : r; ctx.lineTo(Math.cos(a0 - 0.12) * rr, Math.sin(a0 - 0.12) * rr); ctx.lineTo(Math.cos(a0 + 0.12) * rr, Math.sin(a0 + 0.12) * rr); }
  ctx.closePath(); const g = ctx.createRadialGradient(-r * 0.3, -r * 0.3, r * 0.1, 0, 0, r); g.addColorStop(0, '#FFF2C4'); g.addColorStop(1, color);
  ctx.fillStyle = g; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(60,40,0,0.6)'; ctx.stroke();
  if (r > 26) { ctx.fillStyle = 'rgba(60,40,0,0.35)'; for (let k = 0; k < 4; k++) { ctx.save(); ctx.rotate(k * Math.PI / 2 + 0.4); RR(r * 0.25, -r * 0.13, r * 0.42, r * 0.26, 6); ctx.fill(); ctx.restore(); } }
  circ(0, 0, Math.max(5, r * 0.14)); ctx.fillStyle = '#C0392B'; ctx.fill();
  ctx.restore();
}
function strap(y0, h, col) {
  RR(-112, y0, 224, h, 36); const g = ctx.createLinearGradient(-112, 0, 112, 0); g.addColorStop(0, rgba(col, 1)); g.addColorStop(0.5, '#FFFFFF'); g.addColorStop(0.52, rgba(col, 1)); g.addColorStop(1, rgba(col, 1));
  ctx.fillStyle = col; ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,0.12)'; RR(-80, y0 + 10, 30, h - 20, 14); ctx.fill();
  ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(0,0,0,0.35)'; RR(-112, y0, 224, h, 36); ctx.stroke();
}
// second-hand angle: quartz jumps once a second, wind-up sweeps smoothly
function secAngle(sec, sweep) { return (sweep ? sec : Math.floor(sec) + eo(clamp((sec % 1) / 0.09))) * Math.PI / 30; }
function hands(sec, sweep, hc = '#1A1D25') {
  const hr = (sec / 3600 + 10.15) * Math.PI / 6, mn = (sec / 60 + 9) * Math.PI / 30, sa = secAngle(sec, sweep);
  ctx.lineCap = 'round';
  ctx.save(); ctx.rotate(hr); ctx.strokeStyle = hc; ctx.lineWidth = 16; ctx.beginPath(); ctx.moveTo(0, 20); ctx.lineTo(0, -100); ctx.stroke(); ctx.restore();
  ctx.save(); ctx.rotate(mn); ctx.strokeStyle = hc; ctx.lineWidth = 11; ctx.beginPath(); ctx.moveTo(0, 24); ctx.lineTo(0, -150); ctx.stroke(); ctx.restore();
  ctx.save(); ctx.rotate(sa); ctx.strokeStyle = '#FF3B3B'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(0, 40); ctx.lineTo(0, -168); ctx.stroke(); circ(0, 0, 12); ctx.fillStyle = '#FF3B3B'; ctx.fill(); ctx.restore();
}
// Cheap plastic quartz watch (about 470 x 840 at s = 1). o.sec (seconds shown), o.xray 0..1 shows the movement through the dial.
function quartzWatch(x, y, s, t, o = {}) {
  const col = o.color || '#1FB5A8', sec = o.sec === undefined ? t + 13 : o.sec;
  ctx.save(); ctx.translate(x, y); ctx.rotate((o.rot || 0) * Math.PI / 180); ctx.scale(s, s);
  ctx.save(); ctx.globalAlpha = 0.5; blob(12, 40, 380, '#000000', 0.6); ctx.restore();
  strap(-420, 260, col); strap(160, 260, col);
  for (let k = 0; k < 4; k++) { circ(0, 250 + k * 40, 8); ctx.fillStyle = 'rgba(0,0,0,0.45)'; ctx.fill(); }
  RR(222, -26, 36, 52, 10); ctx.fillStyle = '#D9DFE9'; ctx.fill();
  circ(0, 0, 232); let g = ctx.createRadialGradient(-70, -80, 30, 0, 0, 240); g.addColorStop(0, '#9FF5EC'); g.addColorStop(0.55, col); g.addColorStop(1, '#0C6A62');
  ctx.fillStyle = g; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = '#0A3D38'; ctx.stroke();
  circ(0, 0, 196); g = ctx.createRadialGradient(-40, -50, 20, 0, 0, 200); g.addColorStop(0, '#FFFFFF'); g.addColorStop(1, '#E3E8F0'); ctx.fillStyle = g; ctx.fill();
  const xr = o.xray || 0;
  if (xr > 0) { ctx.save(); circ(0, 0, 196); ctx.clip(); ctx.globalAlpha = xr; movementInside(0, 0, 0.9, t, o); ctx.restore(); }
  ctx.save(); ctx.globalAlpha = 1 - 0.75 * xr;
  for (let k = 0; k < 12; k++) { ctx.save(); ctx.rotate(k * Math.PI / 6); ctx.fillStyle = '#1A1D25'; RR(-5, -184, 10, k % 3 ? 22 : 38, 4); ctx.fill(); ctx.restore(); }
  txt('QUARTZ', 0, -78, 30, '#5E667A', { font: 'Plex', weight: 600 });
  ctx.restore();
  hands(sec, false);
  ctx.save(); circ(0, 0, 196); ctx.clip(); g = ctx.createLinearGradient(-200, -200, 200, 200); g.addColorStop(0, 'rgba(255,255,255,0.35)'); g.addColorStop(0.4, 'rgba(255,255,255,0)'); ctx.fillStyle = g; ctx.fillRect(-200, -200, 400, 400); ctx.restore();
  ctx.restore();
}
// Expensive wind-up watch: gold case, open window showing gears and a swinging balance wheel; the second hand sweeps.
function windupWatch(x, y, s, t, o = {}) {
  const sec = o.sec === undefined ? t + 41 : o.sec;
  ctx.save(); ctx.translate(x, y); ctx.rotate((o.rot || 0) * Math.PI / 180); ctx.scale(s, s);
  ctx.save(); ctx.globalAlpha = 0.5; blob(12, 40, 380, '#000000', 0.6); ctx.restore();
  strap(-420, 260, '#5A2E16'); strap(160, 260, '#5A2E16');
  RR(222, -30, 44, 60, 12); ctx.fillStyle = '#E8B84A'; ctx.fill(); ctx.strokeStyle = '#7A5A10'; ctx.lineWidth = 3; ctx.stroke();
  circ(0, 0, 236); let g = ctx.createRadialGradient(-80, -90, 20, 0, 0, 250); g.addColorStop(0, '#FFF2B8'); g.addColorStop(0.5, '#E8B84A'); g.addColorStop(1, '#8A6410');
  ctx.fillStyle = g; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = '#5A4008'; ctx.stroke();
  circ(0, 0, 200); g = ctx.createRadialGradient(-40, -50, 20, 0, 0, 200); g.addColorStop(0, '#1C2440'); g.addColorStop(1, '#0A0E1C'); ctx.fillStyle = g; ctx.fill();
  const xr = o.xray || 0;
  // open window (always) + full skeleton when xray
  ctx.save(); circ(0, 0, 200); ctx.clip();
  const winR = lerp(70, 200, xr);
  ctx.save(); circ(0, 80, winR); ctx.clip();
  ctx.fillStyle = '#2A2418'; ctx.fillRect(-200, -200, 400, 400);
  gear(0, 80, 66, 14, t * 0.7); gear(-96, 10, 46, 11, -t * 1.0); gear(92, 6, 40, 10, -t * 1.2, '#D9A63A'); gear(-40, -100, 54, 12, t * 0.85, '#D9A63A');
  // mainspring (a coiled spring) and the balance wheel
  ctx.save(); ctx.translate(80, -110); ctx.strokeStyle = '#C9D0DC'; ctx.lineWidth = 4; ctx.beginPath();
  for (let a = 0; a < Math.PI * 9; a += 0.15) { const r = 6 + a * 2.2; const px = Math.cos(a + t) * r, py = Math.sin(a + t) * r; a ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.stroke(); ctx.restore();
  const swing = Math.sin(t * Math.PI * 2 * 1.5) * 1.6;
  ctx.save(); ctx.translate(0, 80); ctx.rotate(swing); ctx.strokeStyle = '#F2D27A'; ctx.lineWidth = 7; circ(0, 0, 40); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-40, 0); ctx.lineTo(40, 0); ctx.moveTo(0, -40); ctx.lineTo(0, 40); ctx.stroke(); ctx.restore();
  ctx.restore();
  circ(0, 80, winR); ctx.lineWidth = 6; ctx.strokeStyle = '#E8B84A'; ctx.stroke();
  ctx.restore();
  for (let k = 0; k < 12; k++) { ctx.save(); ctx.rotate(k * Math.PI / 6); ctx.fillStyle = '#F2D27A'; RR(-5, -188, 10, k % 3 ? 20 : 34, 4); ctx.fill(); ctx.restore(); }
  hands(sec, true, '#F2D27A');
  ctx.save(); circ(0, 0, 200); ctx.clip(); g = ctx.createLinearGradient(-200, -200, 200, 200); g.addColorStop(0, 'rgba(255,255,255,0.28)'); g.addColorStop(0.4, 'rgba(255,255,255,0)'); ctx.fillStyle = g; ctx.fillRect(-200, -200, 400, 400); ctx.restore();
  ctx.restore();
}
// The inside of a quartz watch (fits in a circle of radius ~200): battery, chip, the crystal in its can, the motor coil, gears.
function movementInside(x, y, s, t, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  let g = ctx.createRadialGradient(0, 0, 20, 0, 0, 230); g.addColorStop(0, '#2E7D5B'); g.addColorStop(1, '#123A2A'); ctx.fillStyle = g; ctx.fillRect(-230, -230, 460, 460);
  ctx.strokeStyle = 'rgba(255,214,120,0.7)'; ctx.lineWidth = 4; [[[-60, -40], [40, -40], [40, 60]], [[-120, 40], [-120, 120], [60, 120]], [[0, -120], [0, -60]]].forEach(p => { ctx.beginPath(); p.forEach(([a, b], i) => i ? ctx.lineTo(a, b) : ctx.moveTo(a, b)); ctx.stroke(); });
  // battery
  circ(-70, 70, 88); g = ctx.createRadialGradient(-100, 40, 10, -70, 70, 88); g.addColorStop(0, '#F4F6FA'); g.addColorStop(1, '#8A93A8'); ctx.fillStyle = g; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = '#5E667A'; ctx.stroke();
  txt('+', -70, 70, 64, '#5E667A', { weight: 800 });
  // chip
  RR(40, -110, 90, 90, 10); ctx.fillStyle = '#0A0B10'; ctx.fill(); ctx.strokeStyle = '#3A4152'; ctx.lineWidth = 3; ctx.stroke();
  for (let k = 0; k < 4; k++) { ctx.fillStyle = '#C9D0DC'; ctx.fillRect(48 + k * 20, -120, 8, 10); ctx.fillRect(48 + k * 20, -20, 8, 10); }
  if (o.chipGlow > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; blob(85, -65, 120, COL.cyan, 0.5 * o.chipGlow); ctx.restore(); }
  // crystal can
  RR(60, 20, 130, 44, 22); g = ctx.createLinearGradient(0, 20, 0, 64); g.addColorStop(0, '#F4F6FA'); g.addColorStop(1, '#7A8294'); ctx.fillStyle = g; ctx.fill(); ctx.strokeStyle = '#4A5266'; ctx.lineWidth = 3; ctx.stroke();
  if (o.canGlow > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; blob(125, 42, 140, QZ, 0.7 * o.canGlow); ctx.restore(); }
  // motor coil
  RR(-150, -150, 120, 60, 10); ctx.fillStyle = '#B8642A'; ctx.fill(); ctx.strokeStyle = 'rgba(255,210,160,0.7)'; ctx.lineWidth = 2;
  for (let k = 0; k < 11; k++) { ctx.beginPath(); ctx.moveTo(-145 + k * 11, -150); ctx.lineTo(-145 + k * 11, -90); ctx.stroke(); }
  gear(-10, -150, 34, 10, t * 0.5, '#D9A63A');
  ctx.restore();
}
// Quartz tuning fork (about 260 x 560 at s = 1): base at the bottom, two prongs. o.bend (-1..1 static), o.vib (0..1 buzz), o.sign (+1/-1 shows charges)
function quartzFork(x, y, s, t, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (o.glow > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; blob(0, -60, 420, QZ, 0.35 * o.glow); ctx.restore(); }
  const bend = o.bend || 0, vib = o.vib || 0;
  const prong = (dx, alpha) => {
    ctx.save(); ctx.globalAlpha = alpha;
    [-1, 1].forEach(sd => {
      const off = sd * dx;
      ctx.beginPath(); ctx.moveTo(sd * 40, 90); ctx.quadraticCurveTo(sd * 40 + off * 0.2, -120, sd * 70 + off, -330); ctx.lineTo(sd * 130 + off, -330); ctx.quadraticCurveTo(sd * 130 + off * 0.2, -120, sd * 130, 90); ctx.closePath();
      const g = ctx.createLinearGradient(sd * 40, 0, sd * 130, 0); g.addColorStop(0, 'rgba(235,245,255,0.95)'); g.addColorStop(0.5, 'rgba(190,215,255,0.85)'); g.addColorStop(1, 'rgba(150,180,230,0.95)');
      ctx.fillStyle = g; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = '#6F8FC0'; ctx.stroke();
      // electrode strip
      ctx.beginPath(); ctx.moveTo(sd * 72, 60); ctx.quadraticCurveTo(sd * 72 + off * 0.2, -110, sd * 92 + off * 0.85, -300); ctx.lineWidth = 12; ctx.strokeStyle = o.zap > 0 ? '#FFE27A' : '#D9A63A'; ctx.stroke();
    });
    ctx.restore();
  };
  if (vib > 0) for (let k = -2; k <= 2; k++) prong(k / 2 * 34 * vib, 0.22);
  const live = bend * 46 + (vib > 0 ? Math.sin(t * 2 * Math.PI * 7.3) * 30 * vib : 0);
  prong(live, vib > 0 ? 0.75 : 1);
  // base
  RR(-150, 80, 300, 120, 24); let g = ctx.createLinearGradient(0, 80, 0, 200); g.addColorStop(0, 'rgba(225,238,255,0.98)'); g.addColorStop(1, 'rgba(160,185,230,0.98)'); ctx.fillStyle = g; ctx.fill();
  ctx.lineWidth = 4; ctx.strokeStyle = '#6F8FC0'; ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,0.6)'; RR(-130, 92, 120, 14, 7); ctx.fill();
  if (o.sign) {
    const sg = o.sign > 0 ? ['+', '−'] : ['−', '+'], cA = o.sign > 0 ? '#FF6B6B' : COL.cyan, cB = o.sign > 0 ? COL.cyan : '#FF6B6B';
    txt(sg[0], -215 - bend * 30, -200, 96, cA, { stroke: 12 }); txt(sg[1], 215 + bend * 30, -200, 96, cB, { stroke: 12 });
  }
  if (o.zap > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; blob(-90, -120, 160, COL.yellow, 0.35 * o.zap); blob(90, -120, 160, COL.yellow, 0.35 * o.zap); ctx.restore(); }
  ctx.restore();
}
// microchip with a number display
function chipBox(x, y, s, t, text, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.save(); ctx.globalAlpha = 0.5; blob(10, 24, 300, '#000000', 0.6); ctx.restore();
  for (let k = 0; k < 6; k++) { ctx.fillStyle = '#C9D0DC'; RR(-150 + k * 56, -200, 22, 40, 4); ctx.fill(); RR(-150 + k * 56, 160, 22, 40, 4); ctx.fill(); }
  RR(-200, -170, 400, 340, 26); let g = ctx.createLinearGradient(0, -170, 0, 170); g.addColorStop(0, '#2A2F3B'); g.addColorStop(1, '#0A0B10'); ctx.fillStyle = g; ctx.fill();
  ctx.lineWidth = 5; ctx.strokeStyle = o.glow > 0 ? rgba(COL.cyan, 0.5 + 0.5 * o.glow) : '#4A5266'; ctx.stroke();
  RR(-160, -80, 320, 160, 16); ctx.fillStyle = '#04140B'; ctx.fill();
  txt(text, 0, 4, o.size || 96, COL.green, { font: 'Plex', weight: 600 });
  txt('CHIP', 0, -125, 34, '#9AA3B8', { font: 'Plex', weight: 600 });
  if (o.glow > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; blob(0, 0, 340, COL.cyan, 0.22 * o.glow); ctx.restore(); }
  ctx.restore();
}
// stepping motor: coil + stator + a magnet rotor that turns half a turn on each pulse. o.k = pulses so far (can be fractional)
function stepMotor(x, y, s, t, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const glow = o.glow || 0;
  // stator
  ctx.fillStyle = '#9AA3B8'; RR(-260, -40, 360, 80, 14); ctx.fill(); RR(70, -130, 70, 260, 20); ctx.fill();
  ctx.strokeStyle = '#4A5266'; ctx.lineWidth = 4; RR(-260, -40, 360, 80, 14); ctx.stroke();
  // coil
  RR(-230, -70, 230, 140, 18); let g = ctx.createLinearGradient(0, -70, 0, 70); g.addColorStop(0, '#E8955A'); g.addColorStop(0.5, '#B8642A'); g.addColorStop(1, '#7A3A12'); ctx.fillStyle = g; ctx.fill();
  ctx.strokeStyle = 'rgba(255,220,180,0.6)'; ctx.lineWidth = 3; for (let k = 0; k < 20; k++) { ctx.beginPath(); ctx.moveTo(-222 + k * 11.2, -70); ctx.lineTo(-222 + k * 11.2, 70); ctx.stroke(); }
  if (glow > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; blob(-115, 0, 220, COL.yellow, 0.55 * glow); ctx.restore(); }
  txt('COIL', -115, 112, 34, '#FFFFFF', { font: 'Plex', weight: 600, stroke: 6 });
  // rotor
  const ang = (o.k || 0) * Math.PI;
  ctx.save(); ctx.translate(220, 0); ctx.rotate(ang);
  ctx.beginPath(); ctx.arc(0, 0, 76, -Math.PI / 2, Math.PI / 2); ctx.closePath(); ctx.fillStyle = '#FF4D4D'; ctx.fill();
  ctx.beginPath(); ctx.arc(0, 0, 76, Math.PI / 2, Math.PI * 1.5); ctx.closePath(); ctx.fillStyle = '#3D7BFF'; ctx.fill();
  circ(0, 0, 76); ctx.lineWidth = 5; ctx.strokeStyle = '#0A0A12'; ctx.stroke();
  ctx.rotate(-ang); ctx.restore();
  const ra = ang; txt('N', 220 + Math.cos(ra) * 40, Math.sin(ra) * 40, 40, '#FFFFFF', { stroke: 6 }); txt('S', 220 - Math.cos(ra) * 40, -Math.sin(ra) * 40, 40, '#FFFFFF', { stroke: 6 });
  circ(220, 0, 12); ctx.fillStyle = '#DDE3EC'; ctx.fill();
  ctx.restore();
}
function priceTag(x, y, p, text, col, rot = -8) {
  if (p <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot * Math.PI / 180); ctx.scale(eob(p), eob(p));
  ctx.font = '900 44px Mont'; const hw = ctx.measureText(text).width / 2 + 40;
  ctx.beginPath(); ctx.moveTo(-hw - 20, -50); ctx.lineTo(hw, -50); ctx.lineTo(hw + 50, 0); ctx.lineTo(hw, 50); ctx.lineTo(-hw - 20, 50); ctx.closePath();
  ctx.fillStyle = col; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = '#0A0A12'; ctx.stroke();
  circ(hw + 4, 0, 10); ctx.fillStyle = '#0A0A12'; ctx.fill();
  txt(text, -10, 3, 44, '#0A0A12');
  ctx.restore();
}

// ---------- scenes ----------
const SC = [];
function hookScene(t, win) {
  themeBg('purple', t, 3);
  quartzWatch(300, 1160 + Math.sin(t * 2) * 10, 0.82, t, { rot: -6 });
  windupWatch(790, 1190 + Math.sin(t * 2 + 1) * 10, 0.82, t, { rot: 6 });
  priceTag(300, 1600, 1, 'CHEAP', COL.green, -8);
  priceTag(790, 1640, 1, 'EXPENSIVE', COL.orange, 6);
  if (win > 0) { emoji('🏆', 300, 760, 150, win, -8); ctx.save(); ctx.globalCompositeOperation = 'lighter'; blob(300, 1160, 330, COL.yellow, 0.25 * clamp(win)); ctx.restore(); }
}
// 1 Hook: a cheap plastic watch can keep better time than many expensive wind-up watches. How?
SC.push((lt, t) => {
  const tC = wt(1, 'cheap'), tB = wt(1, 'better'), tE = wt(1, 'expensive'), tH = wt(1, 'how');
  themeBg('purple', t, 3);
  const pq = eob(prog(t, tC - 0.3, tC + 0.1)), pw = eob(prog(t, tE - 0.4, tE));
  if (pq > 0) quartzWatch(300, 1160 + Math.sin(t * 2) * 10, 0.82 * pq, t, { rot: -6 });
  if (pw > 0) windupWatch(790, 1190 + Math.sin(t * 2 + 1) * 10, 0.82 * pw, t, { rot: 6 });
  priceTag(300, 1600, prog(t, tC, tC + 0.3), 'CHEAP', COL.green, -8);
  priceTag(790, 1640, prog(t, tE + 0.1, tE + 0.4), 'EXPENSIVE', COL.orange, 6);
  const win = prog(t, tB - 0.1, tB + 0.25);
  if (win > 0) { emoji('🏆', 300, 760, 150, win, -8); ctx.save(); ctx.globalCompositeOperation = 'lighter'; blob(300, 1160, 330, COL.yellow, 0.25 * clamp(win)); ctx.restore(); }
  stamp('HOW?', 540, 1180, -6, COL.yellow, prog(t, tH - 0.1, tH + 0.2), 130);
});
// 2 Wind-up watches drift a few seconds a day; many cheap quartz watches stay within about 1 second a day
SC.push((lt, t) => {
  const tSp = wt(2, 'springs'), tWh = wt(2, 'wheels'), tDr = wt(2, 'drift'), tM2 = wt(2, 'many', 1), tQ = wt(2, 'quartz'), t1 = wt(2, '1');
  if (t < tM2 - 0.12) {
    themeBg('gold', t, 7);
    windupWatch(540, 1120, 1.0, t, { xray: prog(t, tSp - 0.4, tSp + 0.3) });
    label('SPRINGS', 540 + 80, 1120 - 110, 120, 760, prog(t, tSp - 0.1, tSp + 0.4), '#FFFFFF', 'left');
    label('TINY WHEELS', 540 - 96, 1120 + 10, 1040, 1450, prog(t, tWh - 0.1, tWh + 0.4), COL.yellow, 'right');
    sticker('DRIFTS A FEW SECONDS A DAY', 540, 1650, -3, COL.red, '#FFFFFF', prog(t, tDr - 0.1, tDr + 0.2), 44, '⏳');
  } else {
    themeBg('teal', t, 11);
    quartzWatch(540, 1120, 1.0, t, {});
    label('QUARTZ', 540 + 60, 1120 - 78, 1040, 760, prog(t, tQ - 0.1, tQ + 0.4), COL.cyan, 'right');
    sticker('ABOUT 1 SECOND A DAY', 540, 1650, -3, COL.green, '#0A0A12', prog(t, t1 - 0.1, t1 + 0.2), 50, '✅');
  }
});
// 3 What's the secret inside?
SC.push(T.question({ theme: 'blue', seed: 9, prop: (x, y, s, t) => quartzWatch(x, y, s * 0.78, t, { rot: -8 }), x: 330, y: 1300, s: 1,
  qAt: { beat: 3, word: 'secret', off: -0.2 }, qx: 760, qy: 1000, emojis: [{ e: '🔍', at: { beat: 3, word: 'inside' }, x: 840, y: 1560, size: 160 }] }));
// 4 Inside: a tiny quartz crystal shaped like a tuning fork
SC.push((lt, t) => {
  bg('#03303A', '#010B10'); grid('#3EE7FF', 0.07, 90, t);
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; blob(540, 1150, 800, '#1FD1C2', 0.18); ctx.restore();
  const tQ = wt(4, 'quartz'), tTu = wt(4, 'tuning');
  const xr = prog(lt, 0.05, 0.6);
  const z = eio(prog(t, tTu - 0.5, tTu + 0.2));
  const wx = lerp(540, 330, z), wy = lerp(1150, 1000, z), ws = lerp(1.25, 0.8, z);
  quartzWatch(wx, wy, ws, t, { xray: xr, canGlow: prog(t, tQ - 0.2, tQ + 0.3) });
  label('QUARTZ CRYSTAL', wx + 125 * 0.9 * ws, wy + 42 * 0.9 * ws, 1040, 760, prog(t, tQ - 0.1, tQ + 0.4) * (1 - z), QZ, 'right');
  if (z > 0) {
    const cx = 760, cy = 1330, r = 260 * eob(z);
    const ax = wx + 125 * 0.9 * ws, ay = wy + 42 * 0.9 * ws;
    ctx.save(); ctx.strokeStyle = rgba(QZ, 0.8); ctx.lineWidth = 4; ctx.setLineDash([12, 10]); ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(cx - r * 0.7, cy - r * 0.7); ctx.stroke(); ctx.restore();
    ctx.save(); circ(cx, cy, r); ctx.fillStyle = 'rgba(5,20,40,0.92)'; ctx.fill(); ctx.clip();
    quartzFork(cx, cy + 70, 0.62 * eob(z), t, { glow: 0.6 });
    ctx.restore();
    circ(cx, cy, r); ctx.lineWidth = 10; ctx.strokeStyle = QZ; ctx.stroke();
    sticker('SHAPED LIKE A TUNING FORK', 540, 1720, -3, COL.cyan, '#0A0A12', prog(t, tTu - 0.1, tTu + 0.2), 44, '🎵');
  }
});
// 5 The trick: push it with electricity and it bends; flip the electricity and it bends back
SC.push((lt, t) => {
  themeBg('dark', t, 13);
  const tTr = wt(5, 'trick:'), tEl = wt(5, 'electricity'), tBe = wt(5, 'bends'), tFl = wt(5, 'flip'), tBa = wt(5, 'back');
  const b1 = eo(prog(t, tEl - 0.1, tBe + 0.1)), b2 = eo(prog(t, tFl + 0.1, tBa + 0.1));
  const bend = b1 - 2 * b2;
  const sign = t < tEl - 0.1 ? 0 : (t < tFl ? 1 : -1);
  quartzFork(540, 1330, 1.15, t, { bend, sign, zap: sign ? 0.6 + 0.4 * Math.sin(t * 20) : 0, glow: 0.4 });
  sticker('STRANGE TRICK', 540, 760, -4, COL.pink, '#FFFFFF', prog(t, tTr - 0.1, tTr + 0.2) * (t < tBe - 0.2 ? 1 : 0), 56, '✨');
  sticker('IT BENDS!', 540, 760, 3, COL.yellow, '#0A0A12', prog(t, tBe - 0.1, tBe + 0.2) * (t < tFl - 0.1 ? 1 : 0), 58, '↔️');
  sticker('FLIP IT: IT BENDS BACK', 540, 760, -3, COL.cyan, '#0A0A12', prog(t, tFl - 0.1, tFl + 0.2), 50, '🔄');
  emoji('⚡', 200, 1700, 130, prog(t, tEl - 0.2, tEl + 0.1), -10);
});
// 6 The watch keeps flipping it: the fork vibrates 32,768 times every second
SC.push((lt, t) => {
  themeBg('blue', t, 17);
  const tFl = wt(6, 'flipping'), tV = wt(6, 'vibrates'), tN = wt(6, '32768'), tTi = wt(6, 'times');
  const sign = t > tFl - 0.1 ? (Math.floor(t * 8) % 2 ? 1 : -1) : 0;
  quartzFork(540, 1440, 0.95, t, { vib: prog(t, tV - 0.3, tV + 0.2), sign: t < tV ? sign : 0, zap: t > tFl ? 0.7 : 0, glow: 0.6 });
  const p = eo(prog(t, tN - 0.1, tTi + 0.3));
  if (p > 0) {
    const v = Math.round(lerp(0, 32768, p));
    ctx.save(); ctx.translate(540, 860); const pop = 1 + 0.06 * Math.sin(Math.PI * clamp((t - tTi - 0.3) / 0.3)); ctx.scale(pop, pop);
    ctx.globalCompositeOperation = 'lighter'; blob(0, 0, 420, COL.green, 0.25); ctx.globalCompositeOperation = 'source-over';
    txt(v.toLocaleString('en-US'), 0, 0, 170, COL.green, { stroke: 16 }); ctx.restore();
    txt('TIMES EVERY SECOND', 540, 990, 52, '#FFFFFF', { stroke: 10 });
  } else sticker('BUZZ!', 540, 820, -4, COL.yellow, '#0A0A12', prog(t, tV - 0.1, tV + 0.2), 62, '〰️');
});
// 7 Far too fast for a clock hand; a tiny chip keeps cutting the count in half
SC.push((lt, t) => {
  themeBg('red', t, 19);
  const tFa = wt(7, 'far'), tCh = wt(7, 'chip'), tHa = wt(7, 'half');
  if (t < tCh - 0.3) {
    ctx.save(); ctx.translate(540, 1180); const s = 1.1;
    circ(0, 0, 330 * s); ctx.fillStyle = '#F4F6FA'; ctx.fill(); ctx.lineWidth = 14; ctx.strokeStyle = '#1A1D25'; ctx.stroke();
    for (let k = 0; k < 12; k++) { ctx.save(); ctx.rotate(k * Math.PI / 6); ctx.fillStyle = '#1A1D25'; RR(-6, -340, 12, 40, 4); ctx.fill(); ctx.restore(); }
    const sp = prog(t, tFa - 0.3, tFa + 0.3), a0 = t * 40 * sp;
    for (let k = 0; k < 10; k++) { ctx.save(); ctx.rotate(a0 - k * 0.12); ctx.globalAlpha = (1 - k / 10) * (k ? 0.5 : 1); ctx.strokeStyle = '#FF3B3B'; ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(0, 40); ctx.lineTo(0, -300); ctx.stroke(); ctx.restore(); }
    circ(0, 0, 20); ctx.fillStyle = '#FF3B3B'; ctx.fill();
    ctx.restore();
    stamp('WAY TOO FAST!', 540, 1700, -5, COL.red, prog(t, wt(7, 'fast') - 0.1, wt(7, 'fast') + 0.2), 80);
    emoji('😵‍💫', 880, 780, 140, prog(t, tFa - 0.1, tFa + 0.2), 10);
  } else {
    const pc = eob(prog(t, tCh - 0.3, tCh + 0.1));
    chipBox(540, 1180, 1.25 * pc, t, '32,768', { glow: 0.6, size: 92 });
    const hp = prog(t, tHa - 0.3, tHa + 0.2);
    if (hp > 0) { txt('÷ 2', 540, 1560, 130, COL.yellow, { stroke: 14 }); }
    sticker('TINY CHIP', 540, 760, -4, COL.cyan, '#0A0A12', prog(t, tCh - 0.1, tCh + 0.2), 56, '🧠');
  }
});
// 8 Halve it 15 times and you land on exactly 1. One tick, every second!
const HALVES = [32768, 16384, 8192, 4096, 2048, 1024, 512, 256, 128, 64, 32, 16, 8, 4, 2, 1];
SC.push((lt, t) => {
  themeBg('green', t, 23);
  const tH = wt(8, 'halve'), tEx = wt(8, '1'), tTk = wt(8, 'tick');
  const steps = Math.floor(clamp((t - tH + 0.1) / (tEx - tH + 0.1)) * 15 + 1e-6);
  const v = HALVES[Math.min(15, Math.max(0, steps))];
  const since = (t - tH + 0.1) - steps * (tEx - tH + 0.1) / 15;
  chipBox(540, 1000, 1.05, t, v.toLocaleString('en-US'), { glow: 0.5 + 0.5 * clamp(1 - since / 0.15), size: v >= 10000 ? 92 : 120 });
  // 15 halving dots
  for (let k = 0; k < 15; k++) {
    const x = 120 + k * 60, on = k < steps;
    circ(x, 1330, 20); ctx.fillStyle = on ? COL.yellow : 'rgba(255,255,255,0.15)'; ctx.fill();
    if (on) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; blob(x, 1330, 50, COL.yellow, 0.4); ctx.restore(); }
  }
  txt('HALVED ' + steps + (steps === 1 ? ' TIME' : ' TIMES'), 540, 1420, 50, '#FFFFFF', { stroke: 10 });
  if (t > tTk - 0.3) {
    const k = Math.floor((t - tTk + 0.3) / 0.5);
    const pulse = clamp(1 - ((t - tTk + 0.3) % 0.5) / 0.25);
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; blob(540, 1000, 380, COL.green, 0.4 * pulse); ctx.restore();
    stamp('1 TICK EVERY SECOND!', 540, 1640, -4, COL.green, prog(t, tTk - 0.2, tTk + 0.1), 64);
  }
});
// 9 Each tick nudges a tiny motor, and the second hand jumps forward
SC.push((lt, t) => {
  themeBg('dark', t, 29);
  const tMo = wt(9, 'motor'), tJ = wt(9, 'jumps');
  // a pulse every second (in scene time)
  const ph = (lt + 0.6) % 1, k = Math.floor(lt + 0.6);
  const glow = clamp(1 - ph / 0.25);
  stepMotor(450, 1250, 1.15, t, { k: k + eo(clamp(ph / 0.12)) - 1, glow });
  // wire from the chip (left) into the coil
  ctx.save(); ctx.strokeStyle = '#C9D0DC'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(170, 900); ctx.lineTo(170, 1250); ctx.lineTo(190, 1250); ctx.stroke(); ctx.restore();
  chipBox(170, 820, 0.42, t, '1', { glow, size: 120 });
  if (ph < 0.3) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const py = lerp(900, 1250, clamp(ph / 0.15)); blob(170, py, 60, COL.yellow, 0.9 * (1 - ph / 0.3)); ctx.restore(); }
  // small dial on the right showing the second hand jump
  ctx.save(); ctx.translate(830, 830); circ(0, 0, 170); ctx.fillStyle = '#F4F6FA'; ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = '#1A1D25'; ctx.stroke();
  for (let q = 0; q < 12; q++) { ctx.save(); ctx.rotate(q * Math.PI / 6); ctx.fillStyle = '#1A1D25'; RR(-4, -160, 8, 22, 3); ctx.fill(); ctx.restore(); }
  ctx.scale(0.8, 0.8); hands(k + 10 + eo(clamp(ph / 0.09)), true); ctx.restore();
  label('TINY MOTOR', 703, 1250, 1040, 1600, prog(t, tMo - 0.1, tMo + 0.4), COL.orange, 'right');
  sticker('JUMP!', 830, 1060, 5, COL.yellow, '#0A0A12', prog(t, tJ - 0.1, tJ + 0.2), 56, '⏱️');
});
// 10 Look at a watch with hands: if the second hand jumps once every second, there's probably quartz inside
SC.push((lt, t) => {
  themeBg('teal', t, 31);
  const tL = wt(10, 'look'), tJ = wt(10, 'jumps'), tQ = wt(10, 'quartz'), tI = wt(10, 'inside');
  quartzWatch(540, 1110, 1.05 + 0.05 * eo(prog(t, tJ - 0.2, tJ + 0.6)), t, { sec: t + 3 });
  sticker('LOOK CLOSELY', 540, 760, -4, COL.cyan, '#0A0A12', prog(t, tL - 0.1, tL + 0.2) * (t < tJ - 0.2 ? 1 : 0), 56, '👀');
  if (t > tJ - 0.2) { const ph = (t + 3) % 1; if (ph < 0.35) txt('TICK!', 870, 1480, 76, COL.yellow, { stroke: 12 }); sticker('1 JUMP EVERY SECOND', 540, 760, 3, COL.yellow, '#0A0A12', prog(t, tJ - 0.2, tJ + 0.1) * (t < tQ - 0.2 ? 1 : 0), 50, ''); }
  stamp('QUARTZ INSIDE!', 540, 1640, -5, COL.green, prog(t, tQ - 0.1, tQ + 0.2), 84);
});
// 11 CTA
SC.push(T.cta(11, 129));
// 12 Closer -> loops into the hook
SC.push((lt, t) => {
  hookScene(t, prog(t, wt(12, 'beats') - 0.1, wt(12, 'beats') + 0.2));
});

function CUTS(idx) {
  if (idx === 1) return [wt(2, 'many', 1) - 0.12];
  if (idx === 6) return [wt(7, 'chip') - 0.3];
  return [];
}
function IMPACTS() { return [[wt(1, 'how'), 12], [wt(5, 'bends'), 10], [wt(6, 'times'), 12], [wt(8, '1'), 14], [wt(10, 'inside'), 10]]; }
