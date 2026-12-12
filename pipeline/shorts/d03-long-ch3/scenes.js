// Day 3 long video, chapter 3: hot and cold spots, and why the plate spins.
const SC = [];
function curve(x0, x1, y, f, o = {}) {
  const { color = COL.yellow, width = 12, alpha = 1 } = o;
  if (alpha <= 0) return;
  ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath();
  for (let x = x0; x <= x1; x += 4) { const v = y + f(x); if (x === x0) ctx.moveTo(x, v); else ctx.lineTo(x, v); }
  ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = 0.3 * alpha; ctx.strokeStyle = color; ctx.lineWidth = width * 3; ctx.stroke();
  ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = alpha; ctx.lineWidth = width; ctx.stroke();
  ctx.globalAlpha = 0.75 * alpha; ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = width * 0.32; ctx.stroke();
  ctx.restore();
}
function metalWall(x, y0, y1) {
  RR(x - 16, y0, 32, y1 - y0, 10); const g = ctx.createLinearGradient(x - 16, 0, x + 16, 0); g.addColorStop(0, '#5A6276'); g.addColorStop(0.5, '#E8EEF8'); g.addColorStop(1, '#4A5266');
  ctx.fillStyle = g; ctx.fill();
}
const XL = 140, XR = 940, WL = 533.33, KW = Math.PI * 2 / WL;
const wA = (x, t) => Math.sin(KW * (x - XL) - t * 5);
const wB = (x, t) => Math.sin(KW * (x - XL) + t * 5);
// 1 Card
SC.push(T.chapter({ kicker: 'CHAPTER 3', lines: ['HOT SPOTS &', 'THE PLATE'], prop: '🔄', seed: 85, theme: 'red' }));
// 2 Boiling in one bite, cold in the next
SC.push(T.compare({ theme: 'purple', seed: 21, left: { prop: '🥵', title: 'BOILING', color: COL.orange }, right: { prop: '🥶', title: 'STILL COLD', color: COL.cyan },
  leftAt: { beat: 2, word: 'boiling', off: -0.2 }, rightAt: { beat: 2, word: 'cold', off: -0.2 }, vs: false,
  emojis: [{ e: '🍛', at: { beat: 2, word: 'leftovers' }, x: 540, y: 1660, size: 170, rot: 0 }] }));
// 3 Waves bounce off the metal walls and run into each other
SC.push((lt, t) => {
  themeBg('dark', t, 23);
  const tBo = wt(3, 'bounce'), tWa = wt(3, 'walls'), tOt = wt(3, 'other');
  metalWall(XL, 820, 1500); metalWall(XR, 820, 1500);
  const a = prog(lt, 0.1, 0.6), b = prog(t, tBo - 0.2, tBo + 0.4);
  curve(XL, XR, 1100, x => 120 * wA(x, t), { color: MWC, width: 11, alpha: a });
  curve(XL, XR, 1100, x => 120 * wB(x, t), { color: COL.pink, width: 11, alpha: b });
  label('METAL WALL', XL, 830, 160, 720, prog(t, tWa - 0.15, tWa + 0.3), '#E8EEF8', 'left');
  label('METAL WALL', XR, 830, 920, 720, prog(t, tWa + 0.05, tWa + 0.5), '#E8EEF8', 'right');
  sticker('THEY COLLIDE', 540, 1660, -4, COL.pink, '#FFFFFF', prog(t, tOt - 0.1, tOt + 0.2), 56, '💥');
});
// 4 Where they add up: hot spots. Where they cancel: cold spots.
SC.push((lt, t) => {
  themeBg('dark', t, 25);
  const tAd = wt(4, 'add'), tHo = wt(4, 'hot'), tCa = wt(4, 'cancel'), tCo = wt(4, 'cold');
  metalWall(XL, 820, 1500); metalWall(XR, 820, 1500);
  curve(XL, XR, 1100, x => 120 * wA(x, t), { color: MWC, width: 6, alpha: 0.35 });
  curve(XL, XR, 1100, x => 120 * wB(x, t), { color: COL.pink, width: 6, alpha: 0.35 });
  curve(XL, XR, 1100, x => 120 * (wA(x, t) + wB(x, t)), { color: COL.yellow, width: 13, alpha: prog(t, tAd - 0.3, tAd + 0.2) });
  const hp = prog(t, tHo - 0.2, tHo + 0.3), cp = prog(t, tCo - 0.2, tCo + 0.3);
  [273, 540, 807].forEach((x, k) => {
    if (hp > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; blob(x, 1100, 170, '#FF3B1A', 0.6 * hp * (0.8 + 0.2 * Math.sin(t * 6 + k))); ctx.restore();
      txt('HOT', x, 1360, 54, COL.orange, { stroke: 10 }); }
  });
  [407, 673].forEach(x => { if (cp > 0) { ctx.save(); ctx.globalAlpha = cp; circ(x, 1100, 30); ctx.strokeStyle = COL.cyan; ctx.lineWidth = 7; ctx.stroke(); ctx.restore();
    txt('COLD', x, 860, 50, COL.cyan, { stroke: 10 }); } });
  sticker('ADD UP = HOT', 300, 1640, -5, COL.orange, '#0A0A12', prog(t, tAd - 0.1, tAd + 0.2), 48, '🔥');
  sticker('CANCEL = COLD', 770, 1750, 4, COL.cyan, '#0A0A12', prog(t, tCa - 0.1, tCa + 0.2), 48, '🧊');
});
// 5 The spots stay in the same places
SC.push((lt, t) => {
  themeBg('red', t, 27);
  const tS = wt(5, 'stay'), tSa = wt(5, 'same');
  hotSpotsTop(540, 1200, 1.15, t, { spots: prog(lt, 0, 0.5) });
  stamp("THEY DON'T MOVE", 540, 1720, -5, COL.yellow, prog(t, tSa - 0.1, tSa + 0.2), 76);
  emoji('📌', 900, 760, 130, prog(t, tS - 0.15, tS + 0.15), 10);
});
// 6 So the plate moves the food through the hot spots, and out again
SC.push((lt, t) => {
  themeBg('red', t, 29);
  const tP = wt(6, 'plate'), tM = wt(6, 'moves'), tE = wt(6, 'every'), tO = wt(6, 'out');
  const spin = Math.max(0, t - tM + 0.3) * 0.9, s = 1.15, cx = 540, cy = 1200;
  hotSpotsTop(cx, cy, s, t, { plate: prog(t, tP - 0.3, tP + 0.2), spin });
  const ep = prog(t, tE - 0.2, tE + 0.2);
  if (ep > 0) {
    const lx = Math.cos(spin + 0.6) * 160, ly = Math.sin(spin + 0.6) * 160;
    let near = 0; HOTSPOTS.forEach(([a, b]) => { near = Math.max(near, clamp(1 - Math.hypot(a - lx, b - ly) / 110)); });
    const px = cx + lx * s, py = cy + ly * s;
    if (near > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; blob(px, py, 110, '#FFB347', 0.8 * near * ep); ctx.restore(); }
    ctx.save(); ctx.globalAlpha = ep; circ(px, py, 46); ctx.lineWidth = 8; ctx.strokeStyle = '#FFFFFF'; ctx.stroke(); ctx.restore();
    label('ONE BITE', px, py - 46, 120, 760, ep, '#FFFFFF', 'left');
  }
  sticker('HEATS MORE EVENLY', 540, 1720, -4, COL.green, '#0A0A12', prog(t, tO - 0.1, tO + 0.2), 54, '✅');
});
// 7 See the hot spots for yourself
SC.push(T.hero({ theme: 'gold', seed: 31, prop: (x, y, s, t) => chocolateBar(x, y, s * 0.9, t, { rot: -6 }), s: 1, y: 1180,
  sticker: { text: 'TRY THIS!', at: { beat: 7, word: 'see' }, y: 760, emoji: '🧪', bg: COL.cyan },
  emojis: [{ e: '👀', at: { beat: 7, word: 'yourself' }, x: 860, y: 1640, size: 150 }] }));
// 8 With an adult's help: stop the plate, warm a chocolate bar until it starts to melt
SC.push((lt, t) => {
  themeBg('orange', t, 33);
  const tA = wt(8, "adult's"), tS = wt(8, 'stop'), tC = wt(8, 'chocolate'), tM = wt(8, 'melt');
  const m = prog(t, tM - 0.6, tM + 0.8);
  ovenFront(540, 1200, 1.12, t, { spin: Math.min(t, tS) * 1.3, mesh: 0.5, timer: t > tS ? '0:20' : '1:00', steam: 0,
    foodFn: (x, y, s2, tt) => chocolateBar(x, y + 8, 0.3, tt, { melt: m }) });
  sticker('ASK AN ADULT FIRST', 540, 760, -4, COL.green, '#0A0A12', prog(t, tA - 0.15, tA + 0.15), 54, '🧑');
  stamp('PLATE STOPPED', 540, 1700, -5, COL.red, prog(t, tS - 0.1, tS + 0.2) * (t < tM - 0.4 ? 1 : 0), 76);
  sticker('JUST UNTIL IT MELTS', 540, 1700, 4, COL.yellow, '#0A0A12', prog(t, tM - 0.3, tM), 52, '🍫');
});
// 9 Melted spots, about 6 cm apart
SC.push((lt, t) => {
  themeBg('gold', t, 35);
  const tMe = wt(9, 'melted'), t6 = wt(9, '6');
  const s = 1.3;
  chocolateBar(540, 1120, s, t, { melt: prog(lt, 0.2, 1.6) });
  const rp = prog(t, t6 - 0.3, t6 + 0.3);
  if (rp > 0) {
    const x0 = 540 - 240 * s, x1 = 540, y = 1400;
    ctx.save(); ctx.globalAlpha = rp; ctx.strokeStyle = COL.yellow; ctx.lineWidth = 7;
    ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(lerp(x0, x1, eo(rp)), y); ctx.stroke();
    [x0, x1].forEach(xx => { ctx.beginPath(); ctx.moveTo(xx, y - 26); ctx.lineTo(xx, y + 26); ctx.stroke(); });
    ctx.setLineDash([10, 10]); ctx.lineWidth = 4; [x0, x1].forEach(xx => { ctx.beginPath(); ctx.moveTo(xx, 1140); ctx.lineTo(xx, y); ctx.stroke(); }); ctx.restore();
    txt('6 CM', (x0 + x1) / 2, y + 70, 64, COL.yellow, { stroke: 12 });
  }
  sticker('MELTED SPOTS', 540, 760, -4, COL.orange, '#0A0A12', prog(t, tMe - 0.1, tMe + 0.2), 56, '🔥');
});
// 10 That gap is half a wave; a whole wave is about 12 cm
SC.push((lt, t) => {
  themeBg('gold', t, 37);
  const tH = wt(10, 'half'), tW = wt(10, 'whole');
  const s = 1.3, by = 1450;
  chocolateBar(540, by, s, t, { melt: 1 });
  const wl = 624, x0 = 72, cw = Math.cos(t * 6);
  curve(40, 1040, 960, x => 150 * Math.sin(Math.PI * 2 * (x - x0) / wl) * cw, { color: MWC, width: 12, alpha: prog(lt, 0, 0.5) });
  ctx.save(); ctx.setLineDash([10, 12]); ctx.strokeStyle = 'rgba(255,255,255,0.5)'; ctx.lineWidth = 4;
  [228, 540, 852].forEach(x => { ctx.beginPath(); ctx.moveTo(x, 800); ctx.lineTo(x, by - 40); ctx.stroke(); }); ctx.restore();
  const hp = prog(t, tH - 0.2, tH + 0.3), wp = prog(t, tW - 0.2, tW + 0.3);
  if (hp > 0) { ctx.save(); ctx.globalAlpha = hp; ctx.strokeStyle = COL.cyan; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(228, 1150); ctx.lineTo(540, 1150); ctx.stroke(); ctx.restore();
    txt('HALF A WAVE = 6 CM', 384, 1200, 40, COL.cyan, { stroke: 8, font: 'Plex', weight: 600 }); }
  if (wp > 0) { ctx.save(); ctx.globalAlpha = wp; ctx.strokeStyle = COL.yellow; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(228, 1700); ctx.lineTo(852, 1700); ctx.stroke();
    [228, 852].forEach(x => { ctx.beginPath(); ctx.moveTo(x, 1675); ctx.lineTo(x, 1725); ctx.stroke(); }); ctx.restore();
    txt('1 WAVE = 12 CM', 540, 1770, 60, COL.yellow, { stroke: 12 }); }
});
// 11 2.45 billion waves a second x 12 cm = about 300,000 km per second
SC.push((lt, t) => {
  themeBg('blue', t, 39);
  const t2 = wt(11, '245'), tB = wt(11, 'billion'), tMu = wt(11, 'multiply'), t3 = wt(11, '300000');
  const l1 = eob(prog(t, t2 - 0.2, t2 + 0.2)), l2 = eob(prog(t, tMu - 0.2, tMu + 0.2)), l3 = prog(t, t3 - 0.4, t3 + 0.4);
  if (l1 > 0) { ctx.save(); ctx.translate(540, 820); ctx.scale(l1, l1); txt('2.45 BILLION', 0, 0, 92, MWC, { stroke: 14 }); txt('WAVES EVERY SECOND', 0, 80, 40, '#FFFFFF', { font: 'Plex', weight: 600 }); ctx.restore(); }
  if (l2 > 0) { ctx.save(); ctx.translate(540, 1050); ctx.scale(l2, l2); txt('× 12 CM', 0, 0, 92, COL.cyan, { stroke: 14 }); ctx.restore(); }
  if (l3 > 0) {
    ctx.save(); ctx.globalAlpha = clamp(l3 * 2); ctx.fillStyle = '#FFFFFF'; ctx.fillRect(160, 1170, 760 * eo(clamp(l3 * 2)), 8); ctx.restore();
    const v = Math.round(lerp(0, 300000, eo(l3)) / 1000) * 1000;
    ctx.save(); ctx.translate(540, 1330); ctx.globalCompositeOperation = 'lighter'; blob(0, 0, 420, COL.yellow, 0.25 * l3); ctx.globalCompositeOperation = 'source-over';
    txt(v.toLocaleString('en-US'), 0, 0, 130, COL.yellow, { stroke: 16 }); ctx.restore();
    txt('KM PER SECOND', 540, 1450, 56, '#FFFFFF', { stroke: 10 });
  }
  emoji('🍫', 200, 1700, 140, prog(lt, 0.2, 0.5), -10);
  emoji('📏', 880, 1700, 140, prog(t, tMu - 0.2, tMu + 0.1), 10);
});
// 12 The speed of light, measured with chocolate
SC.push(T.statement({ theme: 'gold', seed: 41, lines: ['THE SPEED', 'OF LIGHT!'], at: { beat: 12, word: 'speed', off: -0.1 }, y: 1050, size: 120, color: COL.yellow,
  prop: (x, y, s, t) => chocolateBar(x, y, 0.55, t, { melt: 1, rot: -8 }), propY: 1560,
  extra: t => { const tc = wt(12, 'chocolate'); confetti(540, 1200, tc, t, 70); } }));
// 13 Stir halfway, let it stand, so the heat can spread
SC.push(T.steps({ theme: 'teal', seed: 43, items: [
  { prop: '🥄', text: 'STIR HALFWAY', at: { beat: 13, word: 'stir' }, size: 46 },
  { prop: '⏱️', text: 'LET IT STAND', at: { beat: 13, word: 'stand' }, size: 46 },
  { prop: '😋', text: 'EVEN HEAT', at: { beat: 13, word: 'spread' }, color: COL.green, size: 46 },
] }));
function CUTS(idx) { return []; }
function IMPACTS() { return [[wt(1, 'chapter'), 12], [wt(4, 'hot'), 10], [wt(5, 'same'), 10], [wt(11, '300000'), 14]]; }
