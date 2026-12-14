// Day 7 long video outro: recap, subscribe, question for the comments
const SC = [];
const RECAP = [[1, 'time', 'SATELLITES SEND THE TIME', '🛰️'], [1, 'distance', 'DELAY = DISTANCE', '⏱️'], [1, 'clock', '4 FIX PLACE + CLOCK', '📍'],
  [2, 'einstein', 'EINSTEIN KEEPS TIME', '🧠'], [2, 'wi-fi', 'WI-FI HELPS INDOORS', '📶']];
function recapList(t) {
  themeBg('purple', t, 111);
  txt('RECAP', 540, 690, 70, COL.yellow, { stroke: 12 });
  RECAP.forEach(([b, w, label, e], i) => { const ta = wt(b, w) - 0.3, pr = prog(t, ta, ta + 0.35); if (pr <= 0) return; const p = eob(pr);
    const y = 830 + i * 165; ctx.save(); ctx.translate(lerp(-300, 540, clamp(p)), y);
    RR(-460, -66, 920, 132, 30); ctx.fillStyle = 'rgba(0,0,0,0.6)'; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = GPS4[i % 4]; ctx.stroke();
    ctx.font = '80px "Noto Color Emoji"'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(e, -380, 6);
    txt(label, -310, 4, 38, '#FFFFFF', { align: 'left', stroke: 8 }); ctx.restore();
    if (t > ta + 0.4) emoji('✅', 950, y, 66, prog(t, ta + 0.4, ta + 0.6), 0); });
}
// 1 + 2 Recap
SC.push((lt, t) => recapList(t));
SC.push((lt, t) => recapList(t));
// 3 CTA
SC.push(T.cta(3, 141));
// 4 What's the most remote place your map has ever found you? Tell me in the comments!
SC.push((lt, t) => {
  const tRe = wt(4, 'remote'), tFo = wt(4, 'found'), tCo = wt(4, 'comments');
  bg('#FFB45E', '#E0722A'); ctx.save(); ctx.globalCompositeOperation = 'lighter'; blob(800, 700, 420, '#FFF2B8', 0.5); ctx.restore();
  ctx.fillStyle = '#D98A3A'; ctx.beginPath(); ctx.moveTo(-50, 1500); ctx.quadraticCurveTo(400, 1380, 700, 1500); ctx.quadraticCurveTo(950, 1580, 1130, 1450); ctx.lineTo(1130, 2000); ctx.lineTo(-50, 2000); ctx.fill();
  emoji('🏔️', 200, 1400, 200, prog(t, tRe - 0.3, tRe), -4); emoji('🌵', 900, 1480, 150, prog(t, tRe - 0.1, tRe + 0.2), 6);
  callPhone({ x: 540, y: 1180, s: 0.7, rot: 4, t, content: mapScreen({ heading: 30, dy: 40 }) });
  bubble('WHERE WERE YOU?', 540, 760, COL.cyan, prog(t, tFo - 0.2, tFo + 0.1), 1);
  emoji('💬', 860, 1560, 150, prog(t, tCo - 0.3, tCo), 8);
  stamp('TELL ME!', 400, 1600, -6, COL.pink, prog(t, tCo - 0.15, tCo + 0.15), 72);
});
function CUTS(idx) { return []; }
function IMPACTS() { return [[wt(4, 'comments'), 10]]; }
