// Day 7 long video, chapter 2: turning time into distance
const SC = [];
function timeCard(x, y, s, label, value, color, p) {
  if (p <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s * eob(clamp(p)), s * eob(clamp(p)));
  RR(-400, -90, 800, 180, 30); ctx.fillStyle = 'rgba(0,0,0,0.8)'; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = color; ctx.stroke();
  txt(label, -360, -30, 40, '#FFFFFF', { align: 'left', font: 'Plex', weight: 600 });
  txt(value, 360, 30, 60, color, { align: 'right', font: 'Plex', weight: 600 });
  ctx.restore();
}
// 1 Chapter card
SC.push(T.chapter({ kicker: 'CHAPTER 2', lines: ['TIME INTO', 'DISTANCE'], prop: '⏱️', seed: 85, theme: 'teal' }));
// 2 GPS signals travel at the speed of light: about 300,000 km every second
SC.push((lt, t) => {
  themeBg('dark', t, 31);
  const tLi = wt(2, 'light:'), t3 = wt(2, '300000'), tSe = wt(2, 'second');
  const lp = prog(t, tLi - 0.5, tLi + 0.3);
  // a beam of light zipping across, again and again
  if (lp > 0) for (let k = 0; k < 3; k++) { const q = ((t * 1.6 + k / 3) % 1); const x = lerp(-200, 1280, q), y = 1450 + (k - 1) * 70;
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createLinearGradient(x - 400, 0, x, 0); g.addColorStop(0, rgba(COL.yellow, 0)); g.addColorStop(1, rgba(COL.yellow, 0.8 * lp));
    ctx.fillStyle = g; ctx.fillRect(x - 400, y - 6, 400, 12); blob(x, y, 60, '#FFFFFF', 0.8 * lp); ctx.restore(); }
  const p = eo(prog(t, t3 - 0.2, tSe + 0.1));
  ctx.save(); ctx.translate(540, 1050); ctx.globalCompositeOperation = 'lighter'; blob(0, 0, 420, COL.yellow, 0.25 * clamp(p * 2)); ctx.restore();
  if (p > 0) { txt(Math.round(lerp(0, 300000, p) / 1000) * 1000 === 300000 ? '300,000' : (Math.round(lerp(0, 300000, p) / 1000) * 1000).toLocaleString('en-US'), 540, 1050, 160, COL.yellow, { stroke: 16 });
    txt('KM EVERY SECOND', 540, 1200, 62, '#FFFFFF', { stroke: 10 }); }
  else sticker('SPEED OF LIGHT', 540, 1050, -4, COL.yellow, '#0A0A12', prog(t, tLi - 0.1, tLi + 0.2), 64, '⚡');
  if (p >= 1) emoji('🌍', 540, 760, 120, prog(t, tSe, tSe + 0.3), 0);
  if (p >= 1) txt('7.5 TIMES AROUND THE EARTH!', 540, 880, 44, COL.cyan, { stroke: 8 });
});
// 3 Even so, from a satellite right above you, the signal takes about 0.07 seconds to arrive
SC.push((lt, t) => {
  themeBg('blue', t, 33);
  const tAb = wt(3, 'above'), tSi = wt(3, 'signal'), t07 = wt(3, '007'), tAr = wt(3, 'arrive');
  gpsSat(370, 760 + Math.sin(t * 2) * 6, 0.6, t, { glow: 0.5 });
  callPhone({ x: 370, y: 1480, s: 0.34, t, content: mapScreen({ heading: 0, dy: 40 }) });
  const go = prog(t, tSi - 0.3, tAr);
  pulses(370, 860, 370, 1300, t, { color: COL.cyan, stop: Math.min(1.01, go * 1.05), speed: 420, width: 14 });
  // stopwatch readout counting the trip
  const sec = 0.07 * clamp(go);
  ctx.save(); RR(620, 1040, 380, 130, 26); ctx.fillStyle = 'rgba(0,0,0,0.8)'; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = COL.cyan; ctx.stroke(); ctx.restore();
  txt(sec.toFixed(3) + ' s', 810, 1107, 60, COL.cyan, { font: 'Plex', weight: 600 });
  txt('TRIP TIME', 810, 1010, 36, '#FFFFFF', { font: 'Plex', weight: 600, stroke: 6 });
  sticker('RIGHT ABOVE YOU', 790, 840, -5, COL.purple, '#FFFFFF', prog(t, tAb - 0.1, tAb + 0.2) * (t < t07 - 0.2 ? 1 : 0), 44, '⬆️');
  stamp('ABOUT 0.07 s', 800, 1300, -6, COL.yellow, prog(t, t07 - 0.15, t07 + 0.15), 56);
});
// 4 Your phone compares the time written in the message with the time it actually arrives
SC.push((lt, t) => {
  themeBg('purple', t, 35);
  const tCo = wt(4, 'compares'), tWr = wt(4, 'written'), tAr = wt(4, 'arrives');
  callPhone({ x: 540, y: 1560, s: 0.3, t, content: mapScreen({ heading: 0, dy: 40 }) });
  // the message envelope
  const ep = eob(prog(t, tWr - 0.4, tWr));
  if (prog(t, tWr - 0.4, tWr) > 0) { ctx.save(); ctx.translate(540, 760); ctx.scale(ep, ep); RR(-170, -90, 340, 180, 16); ctx.fillStyle = '#FFF6DC'; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = '#B8A070'; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-170, -90); ctx.lineTo(0, 10); ctx.lineTo(170, -90); ctx.stroke(); txt('SENT AT 0.000 s', 0, 50, 30, '#5A3A12', { font: 'Plex', weight: 600 }); ctx.restore(); }
  timeCard(540, 1020, 1, 'SENT', '0.000 s', COL.cyan, prog(t, tWr - 0.2, tWr + 0.2));
  timeCard(540, 1230, 1, 'ARRIVED', '0.070 s', COL.pink, prog(t, tAr - 0.3, tAr + 0.1));
  const dp = prog(t, tAr + 0.2, tAr + 0.6);
  if (dp > 0) { ctx.save(); ctx.globalAlpha = dp; txt('TRIP: 0.07 s', 540, 1390, 64, COL.yellow, { stroke: 12 }); ctx.restore(); }
  sticker('COMPARE', 820, 1560, 6, COL.green, '#0A0A12', prog(t, tCo - 0.1, tCo + 0.2), 50, '🔍');
});
// 5 The longer the trip took, the farther away that satellite must be. Speed times time gives distance, like a car.
SC.push((lt, t) => {
  const tLo = wt(5, 'longer'), tFa = wt(5, 'farther'), tSp = wt(5, 'speed'), tDi = wt(5, 'distance'), tCa = wt(5, 'car');
  if (t < tSp - 0.12) {
    themeBg('teal', t, 37);
    const P = [540, 1560];
    gpsSat(250, 1000, 0.36, t, { glow: 0.5, color: GPS4[0] }); gpsSat(850, 700, 0.36, t, { glow: 0.5, color: GPS4[1] });
    callPhone({ x: P[0], y: P[1], s: 0.28, t, content: mapScreen({ heading: 0, dy: 40 }) });
    pulses(250, 1070, 510, 1420, t, { color: GPS4[0], stop: Math.min(1.01, prog(t, tLo - 0.6, tLo) * 1.1), speed: 420 });
    pulses(850, 770, 570, 1420, t, { color: GPS4[1], stop: Math.min(1.01, prog(t, tLo - 0.6, tFa + 0.3) * 1.1), speed: 420 });
    label('SHORT TRIP: CLOSE', 250, 1000, 60, 760, prog(t, tLo - 0.1, tLo + 0.4), GPS4[0], 'left');
    label('LONG TRIP: FARTHER', 850, 700, 1040, 1150, prog(t, tFa - 0.1, tFa + 0.4), GPS4[1], 'right');
  } else {
    themeBg('gold', t, 39);
    const pe = eob(prog(t, tSp - 0.2, tSp + 0.2)), pd = eob(prog(t, tDi - 0.2, tDi + 0.2));
    if (prog(t, tSp - 0.2, tSp + 0.2) > 0) { ctx.save(); ctx.translate(540, 820); ctx.scale(pe, pe); RR(-480, -80, 960, 160, 30); ctx.fillStyle = 'rgba(0,0,0,0.75)'; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = COL.yellow; ctx.stroke();
      txt('SPEED × TIME = DISTANCE', 0, 4, 58, COL.yellow, { stroke: 8 }); ctx.restore(); }
    if (prog(t, tDi - 0.2, tDi + 0.2) > 0) { ctx.save(); ctx.globalAlpha = clamp(pd); txt('300,000 km/s × 0.07 s', 540, 980, 52, '#FFFFFF', { font: 'Plex', weight: 600, stroke: 8 });
      txt('≈ 20,000 km', 540, 1060, 64, COL.green, { font: 'Plex', weight: 600, stroke: 8 }); ctx.restore(); }
    // the car on a road
    const cp = prog(t, tCa - 0.5, tCa + 1.2);
    ctx.fillStyle = '#3A3F4B'; ctx.fillRect(0, 1380, W, 130); ctx.setLineDash([40, 30]); ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(0, 1445); ctx.lineTo(W, 1445); ctx.stroke(); ctx.setLineDash([]);
    const cx = lerp(120, 900, eio(cp));
    ctx.save(); ctx.translate(cx, 1400); ctx.scale(-1, 1); ctx.font = '150px "Noto Color Emoji"'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('🚗', 0, 0); ctx.restore();
    if (cp > 0) { ctx.save(); ctx.globalAlpha = clamp(cp * 3); txt('60 km/h × 2 h = 120 km', 540, 1600, 54, '#FFFFFF', { font: 'Plex', weight: 600, stroke: 8 }); ctx.restore(); }
  }
});
// 6 And notice: your phone never sends anything back. It only listens!
SC.push((lt, t) => {
  themeBg('red', t, 41);
  const tNe = wt(6, 'never'), tBa = wt(6, 'back'), tLi = wt(6, 'listens');
  gpsSat(540, 760, 0.5, t, { glow: 0.4 });
  pulses(540, 860, 540, 1250, t, { color: COL.cyan, speed: 420 });
  callPhone({ x: 540, y: 1420, s: 0.3, t, content: mapScreen({ heading: 0, dy: 40 }) });
  // the "send back" arrow, crossed out
  const ap = prog(t, tNe - 0.3, tNe + 0.2);
  if (ap > 0) { arrowAnno(760, 1300, 760, 880, ap, 'rgba(255,255,255,0.85)'); const xp = prog(t, tBa - 0.2, tBa + 0.2); if (xp > 0) emoji('❌', 760, 1090, 170, xp, 0); }
  emoji('👂', 300, 1420, 170, prog(t, tLi - 0.3, tLi), -8);
  stamp('IT ONLY LISTENS', 540, 1640, -5, COL.cyan, prog(t, tLi - 0.15, tLi + 0.15), 70);
});
// 7 Timing is everything: if the clocks were off by just 1 millionth of a second, you'd be about 300 metres off
SC.push((lt, t) => {
  const tTi = wt(7, 'timing'), tIf = wt(7, 'if'), tMi = wt(7, 'millionth'), t300 = wt(7, '300');
  if (t < tIf - 0.12) {
    themeBg('purple', t, 43);
    gpsClock(540, 1150, 1.0, t, { label: 'TIMING', color: COL.yellow });
    stamp('IS EVERYTHING!', 540, 1400, -5, COL.yellow, prog(t, wt(7, 'everything') - 0.15, wt(7, 'everything') + 0.15), 76);
  } else {
    themeBg('blue', t, 45);
    const off = eio(prog(t, t300 - 0.5, t300 + 0.4));
    callPhone({ x: 540, y: 1180, s: 0.86, rot: 0, t, content: mapScreen({ heading: 0, dx: lerp(0, 150, off), dy: lerp(40, -260, off) }) });
    if (off > 0) { ctx.save(); ctx.globalAlpha = clamp(off * 2); ctx.setLineDash([14, 12]); ctx.strokeStyle = COL.red; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(540, 1180 + 40 * 0.86); ctx.lineTo(540 + 150 * 0.86 * off, 1180 + lerp(40, -260, off) * 0.86); ctx.stroke(); ctx.restore();
      circ(540, 1180 + 40 * 0.86, 22); ctx.lineWidth = 6; ctx.strokeStyle = COL.green; ctx.stroke(); }
    sticker('OFF BY 0.000001 s', 540, 720, -4, COL.pink, '#FFFFFF', prog(t, tMi - 0.15, tMi + 0.15), 52, '⏱️');
    stamp('300 M OFF!', 540, 1640, -6, COL.red, prog(t, t300 - 0.1, t300 + 0.2), 84);
  }
});

function CUTS(idx) { if (idx === 4) return [wt(5, 'speed') - 0.12]; if (idx === 6) return [wt(7, 'if') - 0.12]; return []; }
function IMPACTS() { return [[wt(1, 'chapter'), 12], [wt(2, '300000'), 10], [wt(3, '007'), 10], [wt(6, 'listens'), 10], [wt(7, '300'), 12]]; }
