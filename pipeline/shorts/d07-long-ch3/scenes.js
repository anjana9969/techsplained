// Day 7 long video, chapter 3: why four satellites, not three (trilateration drawn in 2D: each "ball" is a circle)
const SC = [];
const S1 = [200, 1050], S2 = [880, 1050], S3 = [540, 1050], S4 = [900, 640], X = [540, 1420], XP = [540, 680];
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
function ball(c, r, color, p, o = {}) {
  if (p <= 0) return;
  const rr = r * (o.grow ? eo(clamp(p)) : 1);
  ctx.save(); ctx.globalAlpha = o.fill === false ? 0 : 0.16 * clamp(p); circ(c[0], c[1], rr); ctx.fillStyle = color; ctx.fill(); ctx.restore();
  ctx.save(); ctx.globalAlpha = clamp(p) * (o.alpha || 1); ctx.lineWidth = o.width || 7; ctx.strokeStyle = color; if (o.dash) ctx.setLineDash(o.dash);
  ctx.beginPath(); ctx.arc(c[0], c[1], rr, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * (o.grow ? 1 : clamp(p * 1.2))); ctx.stroke(); ctx.restore();
}
function spot(x, y, color, p, r = 26) { if (p <= 0) return; const s = eob(clamp(p)); ctx.save(); ctx.globalCompositeOperation = 'lighter'; blob(x, y, 90 * s, color, 0.6); ctx.restore(); circ(x, y, r * s); ctx.fillStyle = color; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = '#FFFFFF'; ctx.stroke(); }
function ground(t) { gpsEarth(540, X[1] + 1500, 1500, t, { spin: 0.3 }); }
function sat(c, i, t, p = 1) { if (p <= 0) return; gpsSat(c[0], c[1], 0.24 * eob(clamp(p)), t, { glow: 0.5, color: GPS4[i] }); }
// 1 Chapter card
SC.push(T.chapter({ kicker: 'CHAPTER 3', lines: ['WHY FOUR,', 'NOT THREE?'], prop: '4️⃣', seed: 87, theme: 'purple' }));
// 2 Your distance from one satellite puts you somewhere on a giant ball around it
SC.push((lt, t) => {
  themeBg('dark', t, 51); ground(t);
  const tOn = wt(2, 'one'), tSo = wt(2, 'somewhere'), tBa = wt(2, 'ball');
  sat(S1, 0, t, prog(t, tOn - 0.3, tOn));
  ball(S1, dist(S1, X), GPS4[0], prog(t, tSo - 0.3, tBa + 0.2), { grow: true });
  const qp = prog(t, tBa, tBa + 0.4);
  if (qp > 0) [0.3, 0.9, 1.6, 2.3, -0.4].forEach((a, i) => { const r = dist(S1, X); emoji('❓', S1[0] + Math.cos(a) * r, S1[1] + Math.sin(a) * r, 70, clamp(qp * 3 - i * 0.5), 0); });
  sticker("YOU'RE SOMEWHERE ON HERE", 540, 1640, -3, GPS4[0], '#0A0A12', prog(t, tBa - 0.1, tBa + 0.2), 44, '');
});
// 3 Add a second satellite: you're where the two balls meet, a big circle. A third cuts it to 2 points, one far out in space.
SC.push((lt, t) => {
  themeBg('dark', t, 53); ground(t);
  const tSe = wt(3, 'second'), tMe = wt(3, 'meet:'), tCi = wt(3, 'circle'), tTh = wt(3, 'third'), t2 = wt(3, '2'), tSp = wt(3, 'space');
  const late = prog(t, tTh - 0.3, tTh + 0.3);
  ball(S1, dist(S1, X), GPS4[0], 1 - 0.5 * late, { fill: false });
  ball(S2, dist(S2, X), GPS4[1], prog(t, tSe - 0.3, tSe + 0.5) * (1 - 0.5 * late), { grow: true, fill: false });
  sat(S1, 0, t); sat(S2, 1, t, prog(t, tSe - 0.3, tSe));
  // the circle where the two balls meet, seen at an angle: an ellipse from XP to X
  const cp = prog(t, tMe - 0.2, tCi + 0.3);
  if (cp > 0) { ctx.save(); ctx.globalAlpha = clamp(cp * 1.5) * (1 - 0.4 * late); ctx.lineWidth = 12; ctx.strokeStyle = '#FFFFFF'; ctx.setLineDash([24, 14]); ctx.lineDashOffset = -t * 60;
    ctx.beginPath(); ctx.ellipse(540, (X[1] + XP[1]) / 2, 130, (X[1] - XP[1]) / 2, 0, 0, Math.PI * 2 * eo(clamp(cp))); ctx.stroke(); ctx.restore(); }
  if (late > 0) { ball(S3, dist(S3, X), GPS4[2], prog(t, tTh - 0.3, tTh + 0.5), { grow: true, fill: false }); sat(S3, 2, t, late); }
  const pp = prog(t, t2 - 0.3, t2 + 0.2);
  spot(X[0], X[1], '#FFFFFF', pp); spot(XP[0], XP[1], '#FFFFFF', pp);
  const sp = prog(t, tSp - 0.3, tSp + 0.2);
  if (sp > 0) { emoji('❌', XP[0] + 90, XP[1] - 10, 100, sp, 0); emoji('✅', X[0] + 90, X[1] - 40, 100, sp, 0);
    sticker('IN SPACE: NOPE', 250, XP[1] - 10, -5, COL.red, '#FFFFFF', sp, 38, '🚀'); sticker('ON EARTH: YOU!', 760, X[1] + 130, 4, COL.green, '#0A0A12', sp, 44, '📍'); }
  sticker('A BIG CIRCLE', 760, 1630, 4, '#FFFFFF', '#0A0A12', prog(t, tCi - 0.1, tCi + 0.2) * (t < tTh - 0.3 ? 1 : 0), 48, '⭕');
  sticker('2 POINTS LEFT', 540, 1640, -3, COL.yellow, '#0A0A12', prog(t, t2 - 0.1, t2 + 0.2) * (t < tSp - 0.3 ? 1 : 0), 48, '✌️');
});
// 4 So why 4? Your phone doesn't have an atomic clock: its little quartz clock is far less precise
SC.push((lt, t) => {
  themeBg('blue', t, 55);
  const t4 = wt(4, '4'), tDo = wt(4, "doesn't"), tQu = wt(4, 'quartz'), tPr = wt(4, 'precise');
  const pl = prog(t, tDo - 0.4, tDo), pr = prog(t, tQu - 0.4, tQu);
  bigQ(540, 1180, eob(prog(t, t4 - 0.2, t4 + 0.2)) * (1 - pl), t, 300);
  [[300, 'SATELLITE', 'ATOMIC CLOCK', COL.cyan, pl, 0], [780, 'YOUR PHONE', 'QUARTZ CLOCK', COL.orange, pr, 1]].forEach(([x, title, sub, col, p, wobble]) => {
    if (p <= 0) return; const s = eob(clamp(p));
    ctx.save(); ctx.translate(x, 1180); ctx.scale(s, s); RR(-220, -380, 440, 760, 40); ctx.fillStyle = 'rgba(5,10,25,0.8)'; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = col; ctx.stroke(); ctx.restore();
    if (p < 0.6) return;
    txt(title, x, 860, 44, col, { stroke: 8 });
    if (wobble) callPhone({ x, y: 1110, s: 0.32, t, content: homeScreen }); else gpsSat(x, 1100, 0.6, t, { clock: 1 });
    const err = wobble ? Math.sin(t * 7) * 0.0000004 + 0.0000007 : 0;
    txt(sub, x, 1330, 34, '#FFFFFF', { font: 'Plex', weight: 600 });
    txt(wobble ? 'ABOUT RIGHT' : 'SUPER PRECISE', x, 1400, 38, wobble ? COL.orange : COL.green, { stroke: 8 });
    txt(wobble ? '± A LITTLE' : '± 0.000000001 s', x, 1470, 34, '#FFFFFF', { font: 'Plex', weight: 600 });
  });
  if (prog(t, tPr - 0.2, tPr + 0.2) > 0) emoji('😬', 900, 800, 130, prog(t, tPr - 0.2, tPr + 0.2), 8);
});
// 5 That tiny clock error makes every distance a little bit wrong, all by the same amount
SC.push((lt, t) => {
  themeBg('dark', t, 57); ground(t);
  const tEr = wt(5, 'error'), tWr = wt(5, 'wrong'), tSa = wt(5, 'same');
  const e = 70 * eo(prog(t, tEr - 0.2, tWr));
  [S1, S2, S3].forEach((c, i) => { ball(c, dist(c, X), GPS4[i], 0.5, { fill: false, dash: [12, 14], width: 4 }); ball(c, dist(c, X) + e, GPS4[i], 1, { fill: false }); sat(c, i, t); });
  if (e > 5) { emoji('🤔', X[0], X[1] + 90, 90, 1, 0); }
  const ap = prog(t, tSa - 0.3, tSa + 0.3);
  if (ap > 0) [S1, S2, S3].forEach((c, i) => { const a = Math.atan2(X[1] - c[1], X[0] - c[0]) + (i - 1) * 0.5, r = dist(c, X); const x1 = c[0] + Math.cos(a) * r, y1 = c[1] + Math.sin(a) * r;
    ctx.save(); ctx.globalAlpha = ap; txt('+' , x1 + Math.cos(a) * (e + 34), y1 + Math.sin(a) * (e + 34), 60, GPS4[i], { stroke: 10 }); ctx.restore(); });
  sticker('ALL A BIT TOO BIG', 540, 720, -4, COL.red, '#FFFFFF', prog(t, tWr - 0.1, tWr + 0.2) * (t < tSa - 0.3 ? 1 : 0), 50, '📏');
  stamp('BY THE SAME AMOUNT', 540, 720, -4, COL.yellow, prog(t, tSa - 0.15, tSa + 0.15), 60);
});
// 6 A fourth satellite lets your phone solve its clock error too. 4 measurements, 4 unknowns: east-west, north-south, up-down, time.
const UNK = [['east-west', 'EAST-WEST', '↔️'], ['north-south', 'NORTH-SOUTH', '↕️'], ['up-down', 'UP-DOWN', '⏫'], ['time', 'TIME', '⏱️']];
SC.push((lt, t) => {
  const tFo = wt(6, 'fourth'), tCl = wt(6, 'clock'), tMe = wt(6, 'measurements'), tUn = wt(6, 'unknowns:');
  if (t < tMe - 0.5) {
    themeBg('dark', t, 59); ground(t);
    const shrink = eio(prog(t, tCl - 0.4, tCl + 0.8)), e = 70 * (1 - shrink);
    [S1, S2, S3, S4].forEach((c, i) => { const p = i < 3 ? 1 : prog(t, tFo - 0.3, tFo + 0.5); ball(c, dist(c, X) + e, GPS4[i], p, { fill: false, grow: i === 3 }); sat(c, i, t, i < 3 ? 1 : prog(t, tFo - 0.3, tFo)); });
    if (shrink >= 0.99) spot(X[0], X[1], COL.green, prog(t, tCl + 0.4, tCl + 0.8), 30);
    sticker('FIXES THE CLOCK TOO', 540, 1640, -3, COL.green, '#0A0A12', prog(t, tCl - 0.1, tCl + 0.2), 48, '🔧');
  } else {
    themeBg('purple', t, 61);
    const pm = eob(prog(t, tMe - 0.4, tMe));
    if (prog(t, tMe - 0.4, tMe) > 0) { ctx.save(); ctx.translate(540, 780); ctx.scale(pm, pm); txt('4 SATELLITES = 4 ANSWERS', 0, 0, 56, COL.yellow, { stroke: 10 }); ctx.restore(); }
    UNK.forEach(([w, label, e], i) => { const ta = wt(6, w) - 0.15, p = eob(prog(t, ta, ta + 0.3)); if (prog(t, ta, ta + 0.3) <= 0) return;
      const x = i % 2 ? 790 : 290, y = 1050 + Math.floor(i / 2) * 330;
      ctx.save(); ctx.translate(x, y); ctx.scale(p, p); RR(-230, -130, 460, 260, 36); ctx.fillStyle = 'rgba(0,0,0,0.65)'; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = GPS4[i]; ctx.stroke();
      ctx.font = '100px "Noto Color Emoji"'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(e, 0, -30); txt(label, 0, 80, 44, GPS4[i], { stroke: 8 }); ctx.restore(); });
  }
});
// 7 And your phone usually hears many more than 4, which makes its answer even better
SC.push((lt, t) => {
  themeBg('blue', t, 63);
  const tMa = wt(7, 'many'), tBe = wt(7, 'better');
  const P = [540, 1450];
  const SK = [[120, 820], [270, 700], [430, 760], [600, 680], [760, 740], [920, 820], [190, 1010], [880, 1000], [350, 930], [720, 920]];
  const n = Math.floor(clamp(prog(t, lt < 0 ? 0 : t - lt + 0.2, tMa + 0.6)) * SK.length + 1e-6);
  SK.forEach(([x, y], i) => { if (i >= Math.max(4, n)) return; ctx.save(); ctx.globalAlpha = 0.7; ctx.setLineDash([10, 12]); ctx.strokeStyle = GPS4[i % 4]; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x, y + 30); ctx.lineTo(P[0], P[1] - 150); ctx.stroke(); ctx.restore();
    gpsSat(x, y, 0.15, t, { glow: 0.4, color: GPS4[i % 4] }); });
  const better = eio(prog(t, tBe - 0.4, tBe + 0.4));
  callPhone({ x: P[0], y: P[1], s: 0.32, t, content: mapScreen({ heading: 0, dy: 40 }) });
  ctx.save(); ctx.globalAlpha = 0.5; circ(P[0], P[1] + 13, lerp(110, 30, better)); ctx.fillStyle = 'rgba(26,115,232,0.5)'; ctx.fill(); ctx.restore();
  stamp('MORE = BETTER', 540, 1660 - 30, -5, COL.green, prog(t, tBe - 0.15, tBe + 0.15), 70);
});

function CUTS(idx) { if (idx === 5) return [wt(6, 'measurements') - 0.5]; return []; }
function IMPACTS() { return [[wt(1, 'chapter'), 12], [wt(3, 'space'), 10], [wt(4, 'quartz'), 8], [wt(6, 'time'), 10], [wt(7, 'better'), 10]]; }
