// Day 7 long video intro: how GPS finds you anywhere on Earth
const SC = [];
function signpost(x, y, s, t, p) {
  if (p <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s * eob(clamp(p)), s * eob(clamp(p))); ctx.rotate(Math.sin(t * 1.5) * 0.02);
  RR(-16, -300, 32, 520, 8); ctx.fillStyle = '#8A5A2A'; ctx.fill();
  [[-1, -250, -6], [1, -140, 5]].forEach(([d, yy, rot]) => { ctx.save(); ctx.translate(0, yy); ctx.rotate(rot * Math.PI / 180);
    ctx.beginPath(); ctx.moveTo(-170 * (d < 0 ? 1.15 : 0.15), -44); ctx.lineTo(170 * (d > 0 ? 1.15 : 0.15), -44); ctx.lineTo(170 * (d > 0 ? 1.15 : 0.15) + d * 40 * (d > 0 ? 1 : 0), 0);
    ctx.lineTo(170 * (d > 0 ? 1.15 : 0.15), 44); ctx.lineTo(-170 * (d < 0 ? 1.15 : 0.15), 44); ctx.lineTo(-170 * (d < 0 ? 1.15 : 0.15) - (d < 0 ? 40 : 0), 0); ctx.closePath();
    ctx.fillStyle = '#C08A4A'; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = '#6A4A1A'; ctx.stroke();
    txt('? ? ?', d * 30, 4, 46, '#5A3A12'); ctx.restore(); });
  ctx.restore();
}
function desertBg(t) {
  bg('#FFB45E', '#E0722A'); ctx.save(); ctx.globalCompositeOperation = 'lighter'; blob(780, 640, 420, '#FFF2B8', 0.5); ctx.restore();
  circ(780, 640, 110); ctx.fillStyle = '#FFF2C4'; ctx.fill();
  ctx.fillStyle = '#D98A3A'; ctx.beginPath(); ctx.moveTo(-50, 1450); ctx.quadraticCurveTo(300, 1300, 600, 1420); ctx.quadraticCurveTo(900, 1520, 1130, 1380); ctx.lineTo(1130, 2000); ctx.lineTo(-50, 2000); ctx.fill();
  ctx.fillStyle = '#C0702A'; ctx.beginPath(); ctx.moveTo(-50, 1640); ctx.quadraticCurveTo(400, 1520, 700, 1640); ctx.quadraticCurveTo(950, 1720, 1130, 1600); ctx.lineTo(1130, 2000); ctx.lineTo(-50, 2000); ctx.fill();
}
// 1 Your phone knows where you are, to within a few metres, even in the middle of nowhere
SC.push((lt, t) => {
  const tKn = wt(1, 'knows'), tFe = wt(1, 'few'), tEv = wt(1, 'even'), tNo = wt(1, 'nowhere');
  const far = eio(prog(t, tEv - 0.3, tNo));
  themeBg('blue', t, 3);
  if (far > 0) { ctx.save(); ctx.globalAlpha = far; desertBg(t); ctx.restore(); }
  if (far > 0) { emoji('🌵', 150, 1580, 170, far, -6); emoji('🌵', 960, 1500, 130, far, 8); }
  callPhone({ x: 540, y: 1150, s: 0.86, rot: 3, t, content: mapScreen({ heading: 20 + 10 * Math.sin(t), dy: 40 }) });
  const pc = prog(t, tFe - 0.1, tFe + 0.5);
  if (pc > 0) circleAnno(540 + 7, 1150 + 40 * 0.86, 95, 95, pc, COL.cyan);
  sticker('A FEW METRES', 540, 700, -4, COL.cyan, '#0A0A12', prog(t, tFe - 0.1, tFe + 0.2) * (t < tNo - 0.3 ? 1 : 0), 54, '📍');
  sticker('MIDDLE OF NOWHERE', 540, 700, 3, COL.yellow, '#0A0A12', prog(t, tNo - 0.1, tNo + 0.2), 52, '🏜️');
});
// 2 No map signs. No one to ask. So who's telling it?
SC.push((lt, t) => {
  desertBg(t);
  const tSi = wt(2, 'signs'), tAs = wt(2, 'ask'), tTe = wt(2, 'telling');
  signpost(330, 1380, 1.0, t, prog(t, tSi - 0.4, tSi));
  emoji('🤷', 790, 1420, 200, prog(t, tAs - 0.3, tAs), 6);
  bigQ(560, 930, eob(prog(t, tTe - 0.2, tTe + 0.2)), t, 300);
});
// 3 The answer is floating 20,000 kilometres above your head
SC.push((lt, t) => {
  themeBg('dark', t, 7);
  const tFl = wt(3, 'circling'), t20 = wt(3, '20000'), tHe = wt(3, 'head');
  const up = eio(prog(t, tFl - 0.2, t20 + 0.4));
  // ground and a person at the bottom, satellite at the top
  ctx.save(); ctx.translate(0, lerp(-300, 0, up));
  gpsEarth(540, 2900, 1300, t, { spin: 0.4 });
  emoji('🧍', 540, 1560, 150, 1, 0);
  ctx.restore();
  const sy = lerp(-200, 760, up);
  gpsSat(540, sy + Math.sin(t * 2) * 8, 0.7, t, { glow: 0.4 });
  const dp = prog(t, t20 - 0.3, t20 + 0.5);
  if (dp > 0) { ctx.save(); ctx.globalAlpha = dp; ctx.setLineDash([16, 14]); ctx.strokeStyle = COL.yellow; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(540, 880); ctx.lineTo(540, lerp(880, 1470, eo(dp))); ctx.stroke(); ctx.restore();
    sticker('20,000 KM UP', 790, 1180, -5, COL.yellow, '#0A0A12', dp, 54, '🚀'); }
  emoji('👆', 330, 1450, 130, prog(t, tHe - 0.3, tHe), -15);
});
// 4 Today: satellites and clocks, time into distance, why four not three, Einstein, and Wi-Fi
const TOC = [['satellites', 0, 'SATELLITES & CLOCKS', '🛰️'], ['time', 0, 'TIME INTO DISTANCE', '⏱️'], ['why', 0, 'WHY 4, NOT 3?', '4️⃣'], ['einstein', 0, 'EINSTEIN\'S FIX', '🧠'], ['why', 1, 'WI-FI TO THE RESCUE', '📶']];
SC.push((lt, t) => {
  themeBg('purple', t, 11);
  const tTo = wt(4, 'today');
  txt("TODAY", 540, 700, 70, COL.yellow, { stroke: 12 });
  TOC.forEach(([w, nth, label, e], i) => {
    const ta = wt(4, w, nth) - 0.15, p = eob(prog(t, ta, ta + 0.35));
    if (prog(t, ta, ta + 0.35) <= 0) return;
    const y = 830 + i * 165;
    ctx.save(); ctx.translate(lerp(1300, 540, clamp(p)), y);
    RR(-440, -66, 880, 132, 30); ctx.fillStyle = 'rgba(0,0,0,0.6)'; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = GPS4[i % 4]; ctx.stroke();
    ctx.font = '84px "Noto Color Emoji"'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(e, -350, 6);
    txt((i + 1) + '. ' + label, -270, 4, 52, '#FFFFFF', { align: 'left', stroke: 8 });
    ctx.restore();
  });
  if (prog(t, tTo - 0.2, tTo + 0.2) > 0 && t < wt(4, 'satellites') - 0.2) emoji('📋', 540, 1150, 220, prog(t, tTo - 0.2, tTo + 0.2), -6);
});
// 5 Let's go up and meet the satellites
SC.push((lt, t) => {
  themeBg('dark', t, 13);
  const tUp = wt(5, 'up'), tSa = wt(5, 'satellites');
  const z = eio(prog(t, tUp - 0.3, tSa + 0.3));
  const cx = 540, cy = 1200, R = lerp(700, 300, z);
  const orbits = [[460, 170, -0.35], [470, 180, 0.42], [420, 250, 1.25]];
  orbits.forEach(([rx, ry, tl]) => gpsOrbitPath(cx, cy, rx, ry, tl, 0.25 * z));
  const sats = [];
  orbits.forEach(([rx, ry, tl], oi) => { for (let k = 0; k < 2; k++) sats.push(gpsOrbitPt(cx, cy, rx, ry, tl, t * 0.35 + k * Math.PI + oi * 1.1)); });
  sats.filter(p => p[2] < 0).forEach(p => gpsSat(p[0], p[1], 0.22 * z, t, {}));
  gpsEarth(cx, cy + lerp(500, 0, z), R, t);
  sats.filter(p => p[2] >= 0).forEach(p => gpsSat(p[0], p[1], 0.26 * z, t, {}));
});

function CUTS(idx) { return []; }
function IMPACTS() { return [[wt(2, 'telling'), 10], [wt(3, '20000'), 10]]; }
