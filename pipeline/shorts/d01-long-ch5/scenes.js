// Day 1 long video, sensor 6: GPS.
const SC = [];

function orbitPos(cx, cy, rx, ry, tilt, u) {
  const x = rx * Math.cos(u), y = ry * Math.sin(u), c = Math.cos(tilt), s = Math.sin(tilt);
  return [cx + x * c - y * s, cy + x * s + y * c, Math.sin(u)];
}
function rings(x, y, t, col, a, n = 3, speed = 1.2, maxR = 260) {
  if (a <= 0) return;
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.lineWidth = 6;
  for (let i = 0; i < n; i++) { const p = ((t * speed + i / n) % 1); circ(x, y, 40 + p * maxR); ctx.strokeStyle = rgba(col, 0.6 * (1 - p) * a); ctx.stroke(); }
  ctx.restore();
}

// 1 Card
SC.push(T.chapter({ kicker: 'SENSOR 6', lines: ['GPS'], prop: '🛰️', seed: 91, theme: 'blue' }));
// 2 The blue dot, even in the middle of nowhere
SC.push((lt, t) => {
  const tN = wt(2, 'nowhere');
  const far = eio(prog(t, tN - 0.6, tN + 0.2));
  themeBg('blue', t, 19);
  if (far > 0) { ctx.save(); ctx.globalAlpha = far; themeBg('orange', t, 29); ctx.restore(); }
  emoji('🌵', 170, 1650, 170, far, -6); emoji('🏜️', 900, 760, 170, far, 4);
  callPhone({ x: 540, y: 1220, s: 0.86, rot: 3, t, content: mapScreen({ heading: 20 + 10 * Math.sin(t), dy: 40 }) });
  const tD = wt(2, 'dot');
  if (t > tD - 0.1) { const p = prog(t, tD - 0.1, tD + 0.5); circleAnno(540, 1220 + 40 * 0.86, 90, 90, p, COL.cyan); }
  sticker('MIDDLE OF NOWHERE', 540, 1760, -4, COL.yellow, '#0A0A12', prog(t, tN - 0.1, tN + 0.2), 50, '');
});
// 3 About 20,000 km up, around 30 satellites circle the Earth
SC.push((lt, t) => {
  themeBg('dark', t, 33);
  const tK = wt(3, 'kilometres'), tS = wt(3, 'satellites');
  const cx = 540, cy = 1250;
  const orbits = [[420, 170, -0.35], [430, 180, 0.4], [380, 250, 1.3]];
  ctx.save(); ctx.lineWidth = 3; ctx.setLineDash([10, 14]);
  orbits.forEach(([rx, ry, tl]) => { ctx.strokeStyle = 'rgba(255,255,255,0.22)'; ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, tl, 0, Math.PI * 2); ctx.stroke(); });
  ctx.restore();
  const sats = [];
  orbits.forEach(([rx, ry, tl], oi) => { for (let k = 0; k < 3; k++) { const u = t * 0.35 + k * 2.1 + oi; sats.push(orbitPos(cx, cy, rx, ry, tl, u)); } });
  const show = prog(t, tS - 0.5, tS + 0.6);
  sats.filter(sp => sp[2] < 0).forEach((sp, i) => emoji('🛰️', sp[0], sp[1], 90, clamp(show * 9 - i), 0));
  drawProp('🌍', cx, cy, 0.95, t, { glow: COL.cyan });
  sats.filter(sp => sp[2] >= 0).forEach((sp, i) => emoji('🛰️', sp[0], sp[1], 100, clamp(show * 9 - i - 4), 0));
  sticker('20,000 KM UP', 540, 720, -4, COL.yellow, '#0A0A12', prog(t, tK - 0.2, tK + 0.2), 56, '🚀');
  sticker('~30 SATELLITES', 540, 1760, 4, COL.cyan, '#0A0A12', prog(t, tS - 0.1, tS + 0.2), 52, '');
});
// 4 Atomic clocks: each satellite keeps sending the time and where it is
SC.push((lt, t) => {
  themeBg('purple', t, 39);
  const tA = wt(4, 'atomic'), tTi = wt(4, 'time'), tW = wt(4, 'where');
  rings(540, 1050, t, COL.cyan, prog(t, tTi - 0.4, tTi), 4, 0.8, 520);
  drawProp('🛰️', 540, 1050 + Math.sin(t * 2) * 10, 0.85, t, { glow: COL.cyan });
  const cp = eob(prog(t, tA - 0.2, tA + 0.2));
  if (cp > 0) {
    ctx.save(); ctx.translate(540, 1420); ctx.scale(cp, cp);
    RR(-330, -70, 660, 140, 24); ctx.fillStyle = 'rgba(0,0,0,0.7)'; ctx.fill(); ctx.strokeStyle = COL.pink; ctx.lineWidth = 5; ctx.stroke();
    const us = Math.floor(((t * 1e6) % 1e6)).toString().padStart(6, '0');
    txt('12:00:0' + (Math.floor(t) % 10) + '.' + us, 0, 4, 58, COL.pink, { font: 'Plex', weight: 600 });
    ctx.restore();
    txt('ATOMIC CLOCK', 540, 1320, 40, '#FFFFFF', { font: 'Plex', weight: 600, stroke: 8 });
  }
  bubble('THE TIME IS...', 280, 760, COL.cyan, prog(t, tTi - 0.15, tTi + 0.15), 1);
  bubble("I'M HERE!", 800, 820, COL.yellow, prog(t, tW - 0.15, tW + 0.15), -1);
});
// 5 Your phone listens: the later the signal, the farther the satellite
SC.push((lt, t) => {
  themeBg('teal', t, 43);
  const tL = wt(5, 'listens'), tTe = wt(5, 'tenth'), tLa = wt(5, 'later'), tFa = wt(5, 'farther');
  const A = [250, 820], Bp = [860, 700], P = [540, 1560];
  drawProp('🛰️', A[0], A[1], 0.42, t); drawProp('🛰️', Bp[0], Bp[1], 0.42, t);
  callPhone({ x: P[0], y: P[1] + 40, s: 0.36, rot: 0, t, content: mapScreen({ heading: 0, dy: 40 }) });
  pulses(A[0], A[1] + 50, P[0] - 30, P[1] - 150, t, { color: COL.cyan, stop: Math.min(1.01, prog(t, tL - 0.3, tL + 0.6) * 1.1), speed: 500 });
  pulses(Bp[0], Bp[1] + 50, P[0] + 30, P[1] - 150, t, { color: COL.pink, stop: Math.min(1.01, prog(t, tLa - 0.3, tLa + 0.9) * 1.1), speed: 500 });
  emoji('👂', 160, 1560, 140, prog(t, tL - 0.1, tL + 0.2), -8);
  label('0.07 s', A[0], A[1], 60, 1000, prog(t, tTe - 0.1, tTe + 0.4), COL.cyan, 'left');
  label('0.08 s: FARTHER', Bp[0], Bp[1], 1040, 960, prog(t, tFa - 0.1, tFa + 0.4), COL.pink, 'right');
});
// 6 Four distances: only one spot you can be
SC.push((lt, t) => {
  themeBg('blue', t, 49);
  grid('#3EE7FF', 0.06, 90, t);
  const t4 = wt(6, '4'), tO = wt(6, 'one'), tD = wt(6, 'dot');
  const X = [540, 1250];
  const S = [[170, 860], [910, 840], [200, 1640], [930, 1700]];
  S.forEach((sp, i) => {
    const r = Math.hypot(sp[0] - X[0], sp[1] - X[1]);
    const p = eo(prog(t, t4 + i * 0.22 - 0.1, t4 + i * 0.22 + 0.5));
    if (p > 0) { ctx.save(); ctx.lineWidth = 6; ctx.strokeStyle = rgba([COL.cyan, COL.pink, COL.yellow, COL.green][i], 0.85); ctx.beginPath(); ctx.arc(sp[0], sp[1], r, 0, Math.PI * 2 * p); ctx.stroke(); ctx.restore(); }
    emoji('🛰️', sp[0], sp[1], 80, prog(lt, 0.05 + i * 0.08, 0.3 + i * 0.08), 0);
  });
  const op = prog(t, tO - 0.1, tO + 0.3);
  if (op > 0) glowDot(X[0], X[1], 160, '#FFFFFF', 0.5 * op);
  const dp = eob(prog(t, tD - 0.15, tD + 0.2));
  if (dp > 0) { ctx.save(); ctx.translate(X[0], X[1]); ctx.scale(dp, dp); circ(0, 0, 40); ctx.fillStyle = '#FFFFFF'; ctx.fill(); circ(0, 0, 30); ctx.fillStyle = '#1A73E8'; ctx.fill(); ctx.restore(); }
  sticker('ONLY ONE SPOT', 540, 720, -4, COL.yellow, '#0A0A12', prog(t, tO - 0.1, tO + 0.2), 54, '📍');
});
// 7 Twist: your phone never talks back
SC.push(T.statement({ theme: 'red', seed: 71, lines: ['IT ONLY', 'LISTENS'], at: { beat: 7, word: 'never', off: -0.2 }, prop: '👂', propY: 1580, s: 0.6,
  sticker: { text: 'PLOT TWIST', at: { beat: 7, word: 'twist:' }, y: 720, emoji: '🤯', bg: COL.yellow },
  stamp: { text: 'NO REPLIES', at: { beat: 7, word: 'idea' }, y: 1760, color: COL.cyan, size: 70 } }));
// 8 Relativity: clocks in space run fast by 38 millionths of a second a day; uncorrected, 10 km a day
SC.push((lt, t) => {
  const tR = wt(8, 'relativity'), tF = wt(8, 'fast'), t38 = wt(8, '38'), tC = wt(8, 'correct'), tDr = wt(8, 'drift'), t10 = wt(8, '10');
  const ph2 = eio(prog(t, tC - 0.5, tC + 0.1));
  themeBg('gold', t, 73);
  if (ph2 < 1) {
    ctx.save(); ctx.globalAlpha = 1 - ph2;
    [['ON EARTH', 290, '🌍', 0], ['IN SPACE', 790, '🛰️', 1]].forEach(([name, x, e, fast]) => {
      RR(x - 220, 760, 440, 640, 36); ctx.fillStyle = 'rgba(0,0,0,0.55)'; ctx.fill(); ctx.strokeStyle = fast ? COL.orange : 'rgba(255,255,255,0.4)'; ctx.lineWidth = 5; ctx.stroke();
      txt(name, x, 830, 46, fast ? COL.orange : '#FFFFFF', { font: 'Plex', weight: 600 });
      emoji(e, x, 960, 120, 1, 0);
      const spin = (t - tF) * (fast ? 7.6 : 6.0);
      ctx.save(); ctx.translate(x, 1200); circ(0, 0, 120); ctx.fillStyle = '#F2F4F8'; ctx.fill(); ctx.lineWidth = 10; ctx.strokeStyle = fast ? COL.orange : '#9AA3B8'; ctx.stroke();
      ctx.rotate(t > tF ? spin : 0); ctx.strokeStyle = '#0A0A12'; ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -92); ctx.stroke(); ctx.restore();
      circ(x, 1200, 12); ctx.fillStyle = '#0A0A12'; ctx.fill();
    });
    sticker('EINSTEIN WAS RIGHT', 540, 655, -4, COL.pink, '#FFFFFF', prog(t, tR - 0.1, tR + 0.2), 46, '🧠');
    const cp = eob(prog(t, t38 - 0.15, t38 + 0.25));
    if (cp > 0) { ctx.save(); ctx.translate(540, 1560); ctx.scale(cp, cp); RR(-360, -70, 720, 140, 26); ctx.fillStyle = COL.orange; ctx.fill(); ctx.strokeStyle = '#000'; ctx.lineWidth = 5; ctx.stroke();
      txt('+0.000038 s A DAY', 0, 4, 54, '#0A0A12', { font: 'Plex', weight: 600 }); ctx.restore(); }
    ctx.restore();
  }
  if (ph2 > 0) {
    ctx.save(); ctx.globalAlpha = ph2;
    callPhone({ x: 540, y: 1220, s: 0.86, rot: -3, t, content: mapScreen({ heading: 0, dx: lerp(0, 190, eio(prog(t, tDr - 0.2, tDr + 1.2))), dy: lerp(40, -300, eio(prog(t, tDr - 0.2, tDr + 1.2))) }) });
    ctx.restore();
    stamp('10 KM A DAY!', 540, 1760, -6, COL.red, prog(t, t10 - 0.05, t10 + 0.25), 80);
    sticker('IF NOT CORRECTED', 540, 720, -4, COL.yellow, '#0A0A12', prog(t, tC - 0.1, tC + 0.2), 50, '⚠️');
  }
});

function CUTS(idx) { return []; }
function IMPACTS() { return [[wt(1, 'sensor'), 14], [wt(7, 'twist:'), 14], [wt(8, '38'), 12], [wt(8, '10'), 14]]; }
