// Day 3 long video intro: no flame, no coil... so where does the heat come from? What we'll cover.
const SC = [];
function hotCoil(x, y, s, t) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineCap = 'round';
  ctx.beginPath(); for (let a = 0; a < Math.PI * 7; a += 0.1) { const r = 12 + a * 9; const px = Math.cos(a) * r, py = Math.sin(a) * r * 0.45; a ? ctx.lineTo(px, py) : ctx.moveTo(px, py); }
  ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = 'rgba(255,80,30,0.35)'; ctx.lineWidth = 26; ctx.stroke();
  ctx.globalCompositeOperation = 'source-over'; ctx.strokeStyle = '#FF5A1F'; ctx.lineWidth = 10; ctx.stroke(); ctx.strokeStyle = '#FFD0A0'; ctx.lineWidth = 3; ctx.stroke();
  ctx.restore();
}
function crossOut(x, y, p) {
  if (p <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.lineCap = 'round'; ctx.strokeStyle = COL.red; ctx.lineWidth = 22; ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 12;
  const q1 = eo(clamp(p * 2)), q2 = eo(clamp(p * 2 - 1));
  ctx.beginPath(); ctx.moveTo(-90, -90); ctx.lineTo(-90 + 180 * q1, -90 + 180 * q1); ctx.stroke();
  if (q2 > 0) { ctx.beginPath(); ctx.moveTo(90, -90); ctx.lineTo(90 - 180 * q2, -90 + 180 * q2); ctx.stroke(); }
  ctx.restore();
}
// 1 Hook: soup in a couple of minutes, no flame, no glowing coil
SC.push((lt, t) => {
  themeBg('orange', t, 3);
  const tSoup = wt(1, 'soup'), tMin = wt(1, 'minutes'), tFl = wt(1, 'flame'), tCo = wt(1, 'coil');
  const z = eo(prog(lt, 0, 1.2));
  const secs = Math.max(0, 120 - Math.floor(lt * 8));
  ovenFront(540, 1120 + Math.sin(t * 2) * 8, lerp(1.05, 1.15, z), t, { waves: 0.5, steam: lerp(0.3, 1, prog(t, tSoup - 0.2, tSoup + 0.8)), timer: Math.floor(secs / 60) + ':' + String(secs % 60).padStart(2, '0') });
  sticker('2 MINUTES', 540, 760, -5, COL.cyan, '#0A0A12', prog(t, tMin - 0.15, tMin + 0.15), 60, '⏱️');
  const pf = prog(t, tFl - 0.15, tFl + 0.15), pc = prog(t, tCo - 0.15, tCo + 0.15);
  emoji('🔥', 260, 1640, 170, pf, -6); crossOut(260, 1640, prog(t, tFl + 0.1, tFl + 0.6));
  if (pc > 0) { ctx.save(); ctx.globalAlpha = pc; hotCoil(800, 1640, 1.1 * eob(pc), t); ctx.restore(); } crossOut(800, 1640, prog(t, tCo + 0.1, tCo + 0.6));
});
// 2 Question
SC.push(T.question({ theme: 'blue', seed: 9, prop: (x, y, s, t) => ovenFront(x, y, s * 0.55, t, { waves: 0.6, steam: 0.8 }), x: 330, y: 1420, s: 1,
  qAt: { beat: 2, word: 'heat', off: -0.2 }, qx: 720, qy: 960, emojis: [{ e: '🤔', at: { beat: 2, word: 'from' }, x: 880, y: 1660 }] }));
// 3 Look inside: x-ray reveal
SC.push((lt, t) => {
  bg('#03303A', '#010B10'); grid('#3EE7FF', 0.07, 90, t);
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; blob(540, 1150, 800, '#1FD1C2', 0.2); ctx.restore();
  const tIn = wt(3, 'inside'), p = prog(t, tIn - 0.3, tIn + 0.6);
  const x = 540, y = 1180, s = 1.15, top = y - 300 * s, bot = y + 300 * s, sy = lerp(top, bot, p);
  ctx.save(); ctx.beginPath(); ctx.rect(0, sy, W, H); ctx.clip(); ovenFront(x, y, s, t, { waves: 0, steam: 0.5 }); ctx.restore();
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, sy); ctx.clip(); ovenXray(x, y, s, t, { mag: 0.6, waves: 1 }); ctx.restore();
  if (p > 0 && p < 1) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rgba(COL.cyan, 0.7); ctx.fillRect(60, sy - 4, W - 120, 8); blob(540, sy, 360, COL.cyan, 0.3); ctx.restore(); }
  sticker("LET'S LOOK INSIDE", 540, 1660, -4, COL.cyan, '#0A0A12', prog(t, tIn - 0.1, tIn + 0.2), 56, '🔍');
});
// 4 What we'll cover
SC.push((lt, t) => {
  themeBg('teal', t, 61);
  const items = [['⚡', 'THE WAVE MAKER', 'waves', COL.orange], ['💧', 'WHY FOOD GETS HOT', 'hot', COL.cyan], ['🔄', 'THE SPINNING PLATE', 'spins', COL.yellow],
                 ['🚪', 'THE SECRET DOOR', 'door', COL.pink], ['🧐', 'MICROWAVE MYTHS', 'myths', COL.green]];
  items.forEach(([e, text, w, col], i) => {
    const ta = wt(4, w), y = 740 + i * 230, p = prog(t, ta - 0.25, ta + 0.15);
    if (p <= 0) return;
    const q = eob(p);
    ctx.save(); ctx.translate(lerp(-200, 0, eo(p)), 0);
    RR(70, y - 85, 940, 170, 40); ctx.fillStyle = 'rgba(5,15,20,0.78)'; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = col; ctx.stroke();
    emoji(e, 165, y, 110, q, -6);
    txt(text, 255, y + 4, 52, '#FFFFFF', { align: 'left', stroke: 10 });
    txt(String(i + 1), 975, y + 4, 50, col, { font: 'Plex', weight: 600 });
    ctx.restore();
  });
});
// 5 Start with the part that makes the waves: zoom to the magnetron
SC.push((lt, t) => {
  bg('#03303A', '#010B10'); grid('#3EE7FF', 0.07, 90, t);
  const tS = wt(5, 'start'), tM = wt(5, 'makes');
  const z = eio(prog(t, tS, tM + 0.9)), s = lerp(1.15, 2.6, z);
  const mx = lerp(540 + 272 * 1.15, 540, z), my = lerp(1180 + 70 * 1.15, 1150, z);
  ovenXray(mx - 272 * s, my - 70 * s, s, t, { mag: prog(t, tS - 0.2, tS + 0.4) * (0.75 + 0.25 * Math.sin(t * 9)), waves: 1 });
  sticker('THE WAVE MAKER', 540, 1700, -4, COL.orange, '#0A0A12', prog(t, tM - 0.1, tM + 0.2), 60, '⚡');
});
function CUTS(idx) { return []; }
function IMPACTS() { return [[wt(1, 'flame'), 10], [wt(1, 'coil'), 10], [wt(3, 'inside'), 8]]; }
