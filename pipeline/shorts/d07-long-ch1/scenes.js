// Day 7 long video, chapter 1: the satellites and their atomic clocks
const SC = [];
function lighthouse(x, y, s, t, beam = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (beam > 0) { const a = t * 1.6; ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.translate(0, -560);
    [a, a + Math.PI].forEach(ang => { const dir = Math.cos(ang); if (dir < -0.2) return; const len = 900 * Math.max(0.2, dir);
      const g = ctx.createLinearGradient(0, 0, Math.sign(Math.sin(ang)) * len, 0); g.addColorStop(0, rgba('#FFF2B8', 0.75 * beam)); g.addColorStop(1, rgba('#FFF2B8', 0));
      ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(0, -20); ctx.lineTo(Math.sign(Math.sin(ang)) * len, -140); ctx.lineTo(Math.sign(Math.sin(ang)) * len, 120); ctx.lineTo(0, 20); ctx.closePath(); ctx.fill(); });
    blob(0, 0, 160, '#FFF2B8', 0.7 * beam); ctx.restore(); }
  ctx.beginPath(); ctx.moveTo(-110, 0); ctx.lineTo(-70, -480); ctx.lineTo(70, -480); ctx.lineTo(110, 0); ctx.closePath(); ctx.fillStyle = '#F4F6FA'; ctx.fill();
  ctx.save(); ctx.clip(); ctx.fillStyle = '#E0383E'; [-60, -220, -380].forEach(yy => ctx.fillRect(-120, yy - 60, 240, 70)); ctx.restore();
  RR(-90, -500, 180, 30, 6); ctx.fillStyle = '#2A2F3B'; ctx.fill();
  RR(-60, -620, 120, 120, 12); ctx.fillStyle = '#FFE9A0'; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = '#2A2F3B'; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-80, -620); ctx.lineTo(0, -700); ctx.lineTo(80, -620); ctx.closePath(); ctx.fillStyle = '#E0383E'; ctx.fill();
  RR(-30, -80, 60, 80, 20); ctx.fillStyle = '#2A2F3B'; ctx.fill();
  ctx.restore();
}
function sea(y, t) { ctx.fillStyle = '#0B2E6B'; ctx.fillRect(-100, y, W + 200, H - y + 200); ctx.strokeStyle = 'rgba(160,210,255,0.4)'; ctx.lineWidth = 5;
  for (let k = 0; k < 6; k++) { ctx.beginPath(); for (let x = -40; x <= W + 40; x += 20) { const yy = y + 30 + k * 60 + Math.sin(x * 0.02 + t * 2 + k) * 10; x === -40 ? ctx.moveTo(x, yy) : ctx.lineTo(x, yy); } ctx.stroke(); } }
const ORB3 = [[460, 170, -0.35], [470, 180, 0.42], [420, 250, 1.25]];
// 1 Chapter card
SC.push(T.chapter({ kicker: 'CHAPTER 1', lines: ['SATELLITES', 'AND CLOCKS'], prop: (x, y, s, t) => gpsSat(x, y, s * 0.9, t, { clock: 1, glow: 0.4 }), seed: 83, theme: 'blue' }));
// 2 About 30 GPS satellites circle the Earth, around 20,000 km up. Each one zooms around the planet twice a day.
SC.push((lt, t) => {
  themeBg('dark', t, 21);
  const t30 = wt(2, '30'), t20 = wt(2, '20000'), tZo = wt(2, 'zooms'), tTw = wt(2, 'twice');
  const cx = 540, cy = 1180, sp = lerp(0.3, 1.1, prog(t, tZo - 0.3, tZo + 0.5));
  ORB3.forEach(([rx, ry, tl]) => gpsOrbitPath(cx, cy, rx, ry, tl, 0.28));
  const sats = []; ORB3.forEach(([rx, ry, tl], oi) => { for (let k = 0; k < 3; k++) sats.push(gpsOrbitPt(cx, cy, rx, ry, tl, lt * sp + k * 2.1 + oi)); });
  const show = prog(t, t30 - 0.4, t30 + 0.6);
  sats.filter(p => p[2] < 0).forEach((p, i) => gpsSat(p[0], p[1], 0.17 * clamp(show * 9 - i), t, {}));
  gpsEarth(cx, cy, 300, t);
  sats.filter(p => p[2] >= 0).forEach((p, i) => gpsSat(p[0], p[1], 0.2 * clamp(show * 9 - i - 3), t, {}));
  sticker('ABOUT 30 SATELLITES', 540, 700, -4, COL.cyan, '#0A0A12', prog(t, t30 - 0.1, t30 + 0.2) * (t < t20 - 0.2 ? 1 : 0), 50, '🛰️');
  sticker('20,000 KM UP', 540, 700, 3, COL.yellow, '#0A0A12', prog(t, t20 - 0.1, t20 + 0.2) * (t < tTw - 0.3 ? 1 : 0), 56, '🚀');
  stamp('TWICE A DAY!', 540, 1620, -5, COL.green, prog(t, tTw - 0.15, tTw + 0.15), 74);
});
// 3 Six different paths; almost anywhere on Earth, at least 4 are above you
SC.push((lt, t) => {
  themeBg('dark', t, 23);
  const t6 = wt(3, '6'), tAn = wt(3, 'anywhere'), t4 = wt(3, '4');
  const cx = 540, cy = 1200;
  const ORB6 = [[440, 150, -0.6], [450, 160, -0.2], [440, 170, 0.2], [450, 160, 0.6], [400, 260, 1.15], [400, 260, -1.15]];
  const show6 = prog(t, t6 - 0.3, t6 + 0.9);
  ORB6.forEach(([rx, ry, tl], i) => gpsOrbitPath(cx, cy, rx, ry, tl, 0.45 * clamp(show6 * 6 - i), GPS4[i % 4]));
  const sats = []; ORB6.forEach(([rx, ry, tl], oi) => { for (let k = 0; k < 2; k++) sats.push(gpsOrbitPt(cx, cy, rx, ry, tl, lt * 0.3 + k * Math.PI + oi * 0.9)); });
  sats.filter(p => p[2] < 0).forEach(p => gpsSat(p[0], p[1], 0.14, t, {}));
  gpsEarth(cx, cy, 280, t);
  sats.filter(p => p[2] >= 0).forEach(p => gpsSat(p[0], p[1], 0.17, t, {}));
  // a person on top of the Earth, lines to 4 satellites above
  const p4 = prog(t, t4 - 0.3, t4 + 0.4), pin = prog(t, tAn - 0.2, tAn + 0.2);
  if (pin > 0) emoji('📍', cx, cy - 300, 110, pin, 0);
  if (p4 > 0) { const ups = [[260, 760], [450, 690], [660, 700], [850, 780]];
    ups.forEach(([sx, sy], i) => { const q = clamp(p4 * 4 - i); if (q <= 0) return; ctx.save(); ctx.globalAlpha = q; ctx.setLineDash([12, 10]); ctx.strokeStyle = GPS4[i]; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(cx, cy - 330); ctx.lineTo(sx, sy + 40); ctx.stroke(); ctx.restore(); gpsSat(sx, sy, 0.2 * eob(q), t, { glow: 0.6, color: GPS4[i] }); }); }
  sticker('6 PATHS', 540, 1620, -4, COL.purple, '#FFFFFF', prog(t, t6 - 0.1, t6 + 0.2) * (t < t4 - 0.3 ? 1 : 0), 56, '🔄');
  stamp('AT LEAST 4 ABOVE YOU', 540, 1620, -4, COL.green, prog(t, t4 - 0.1, t4 + 0.2), 60);
});
// 4 Inside each satellite: atomic clocks, accurate to about a billionth of a second
SC.push((lt, t) => {
  themeBg('purple', t, 25);
  const tIn = wt(4, 'inside'), tAt = wt(4, 'atomic'), tBi = wt(4, 'billionths');
  const z = eio(prog(t, tIn - 0.2, tAt));
  gpsSat(540, lerp(1150, 1000, z), lerp(1.0, 1.35, z), t, { clock: prog(t, tAt - 0.3, tAt + 0.1), glow: 0.3 });
  label('ATOMIC CLOCKS', 540 + 40, 1000 - 40, 1040, 740, prog(t, tAt - 0.1, tAt + 0.4) * z, COL.pink, 'right');
  const bp = eob(prog(t, tBi - 0.2, tBi + 0.2));
  if (bp > 0) { gpsClock(540, 1420, 0.95 * bp, t, { label: 'TICKS TO THE BILLIONTH', color: COL.pink }); }
  if (t > tBi + 0.3) txt('0.000000001 s', 540, 1600, 58, COL.yellow, { font: 'Plex', weight: 600, stroke: 10 });
});
// 5 Every satellite keeps calling out two things: the exact time, and exactly where it is
SC.push((lt, t) => {
  themeBg('blue', t, 27);
  const tCa = wt(5, 'calling'), tTi = wt(5, 'time'), tWh = wt(5, 'where');
  gpsArcs(540, 1120, Math.PI / 2, t, COL.cyan, prog(t, tCa - 0.3, tCa + 0.2), { reach: 520, spread: 1.1, n: 5 });
  gpsSat(540, 1020 + Math.sin(t * 2) * 10, 0.95, t, { glow: 0.5 });
  const pt = eob(prog(t, tTi - 0.2, tTi + 0.2)), pw = eob(prog(t, tWh - 0.2, tWh + 0.2));
  if (prog(t, tTi - 0.2, tTi + 0.2) > 0) { gpsClock(540, 1420, 0.85 * pt, t, { label: 'THE TIME', color: COL.yellow }); }
  if (prog(t, tWh - 0.2, tWh + 0.2) > 0) { ctx.save(); ctx.translate(540, 1640); ctx.scale(pw, pw); RR(-330, -55, 660, 110, 26); ctx.fillStyle = 'rgba(0,0,0,0.8)'; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = COL.green; ctx.stroke();
    txt('I AM HERE: 20,200 KM UP', 0, 4, 40, COL.green, { font: 'Plex', weight: 600 }); ctx.restore(); }
  bubble('2 THINGS!', 820, 760, COL.cyan, prog(t, tCa - 0.1, tCa + 0.2) * (t < tTi - 0.3 ? 1 : 0), -1);
});
// 6 Like a lighthouse that never stops flashing, for anyone listening. Anyone in the world can use the signals for free.
SC.push((lt, t) => {
  const tLi = wt(6, 'lighthouse'), tAnd = wt(6, 'and'), tWo = wt(6, 'world'), tFr = wt(6, 'free');
  if (t < tAnd - 0.12) {
    bg('#0A1440', '#02061A'); ctx.save(); ctx.globalCompositeOperation = 'lighter'; blob(540, 700, 700, '#3D5BFF', 0.2); ctx.restore();
    for (let k = 0; k < 40; k++) { circ(hash(k) * W, hash(k + 9) * 1200 + 600, 2 + hash(k + 3) * 3); ctx.fillStyle = rgba('#FFFFFF', 0.3 + 0.5 * hash(k + 5)); ctx.fill(); }
    sea(1480, t);
    lighthouse(540, 1500, 1.15 * eob(prog(t, tLi - 0.4, tLi)), t, prog(t, tLi - 0.2, tLi + 0.3));
    emoji('⛵', 880, 1560, 130, prog(t, wt(6, 'anyone') - 0.2, wt(6, 'anyone') + 0.1), 4);
  } else {
    themeBg('teal', t, 29);
    gpsEarth(540, 1180, 330, t);
    const ppl = [[300, 1040, '📱'], [700, 990, '🚗'], [560, 1300, '⌚'], [400, 1250, '🚢'], [760, 1240, '✈️']];
    ppl.forEach(([x, y, e], i) => emoji(e, x, y, 90, prog(t, tWo - 0.3 + i * 0.12, tWo + i * 0.12), 0));
    gpsSat(250, 760, 0.3, t, { glow: 0.5 }); gpsSat(840, 740, 0.3, t, { glow: 0.5 });
    stamp('FREE FOR EVERYONE!', 540, 1620, -5, COL.green, prog(t, tFr - 0.15, tFr + 0.15), 70);
  }
});

function CUTS(idx) { if (idx === 5) return [wt(6, 'and') - 0.12]; return []; }
function IMPACTS() { return [[wt(1, 'chapter'), 12], [wt(2, 'twice'), 10], [wt(3, '4'), 10], [wt(4, 'billionths'), 10], [wt(6, 'free'), 10]]; }
