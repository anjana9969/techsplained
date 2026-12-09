// Reusable scene templates. Each T.* call returns a scene function (lt, t) => {...}.
// A "prop" is an emoji string (drawn big with a glow) or a function (x, y, s, t, o) that draws something custom.
// Timing: pass {beat, word, nth} objects; at(o) turns them into seconds with wt().

const THEMES = {
  purple: ['#2A0B4F', '#07030F', '#FF2DAA', '#3D5BFF'], blue: ['#06144A', '#020617', '#3D7BFF', '#9B5CFF'],
  teal: ['#063A3A', '#010A0A', '#1FD1C2', '#3D7BFF'], orange: ['#3A1206', '#0D0402', '#FF9A3D', '#FF4FA8'],
  green: ['#06301A', '#010A05', '#5CFF8A', '#3EE7FF'], red: ['#3A0A14', '#0B0205', '#FF3B3B', '#FF9A3D'],
  pink: ['#3A0A30', '#0B0209', '#FF4FA8', '#9B5CFF'], dark: ['#0A0D18', '#020306', '#3EE7FF', '#9B5CFF'],
  gold: ['#3A2A06', '#0D0902', '#FFD93D', '#FF9A3D'],
};
function themeBg(name, t, seed = 1) {
  const th = THEMES[name] || THEMES.purple;
  backdrop(th[0], th[1], th[2], th[3], t, seed, [th[2], th[3]]);
  return th;
}
function at(o, fallback = 0) {
  if (o === undefined || o === null) return fallback;
  if (typeof o === 'number') return o;
  return wt(o.beat, o.word, o.nth || 0) + (o.off || 0);
}
function drawProp(p, x, y, s, t, o = {}) {
  if (!p) return;
  if (typeof p === 'function') { p(x, y, s, t, o); return; }
  const a = o.alpha === undefined ? 1 : o.alpha;
  if (a <= 0) return;
  ctx.save(); ctx.globalAlpha = a;
  ctx.globalCompositeOperation = 'lighter'; blob(x, y, 300 * s, o.glow || '#FFFFFF', 0.22); ctx.globalCompositeOperation = 'source-over';
  ctx.translate(x, y); ctx.rotate((o.rot || 0) * Math.PI / 180);
  ctx.font = `${Math.round(320 * s)}px "Noto Color Emoji"`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(p, 0, 12 * s);
  ctx.restore();
}
function bigQ(x, y, p, t, size = 330) {
  if (p <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.rotate(Math.sin(t * 4) * 0.08); ctx.scale(p, p);
  ctx.globalCompositeOperation = 'lighter'; blob(0, 0, 260, COL.yellow, 0.35); ctx.globalCompositeOperation = 'source-over';
  txt('?', 0, 20, size, COL.yellow, { stroke: 18 }); ctx.restore();
}
// shared overlay options for every template: sticker, stamp, emoji, labels
function overlays(o, t) {
  if (o.sticker) sticker(o.sticker.text, o.sticker.x || 540, o.sticker.y || 700, o.sticker.rot || -5, o.sticker.bg || COL.yellow, o.sticker.fg || '#0A0A12',
    prog(t, at(o.sticker.at) - 0.05, at(o.sticker.at) + 0.3), o.sticker.size || 62, o.sticker.emoji || '');
  if (o.stamp) stamp(o.stamp.text, o.stamp.x || 540, o.stamp.y || 1700, o.stamp.rot || -6, o.stamp.color || COL.pink,
    prog(t, at(o.stamp.at) - 0.05, at(o.stamp.at) + 0.3), o.stamp.size || 84);
  (o.emojis || []).forEach(e => emoji(e.e, e.x || 860, e.y || 1650, e.size || 140, prog(t, at(e.at) - 0.1, at(e.at) + 0.2), e.rot || 8));
  (o.labels || []).forEach(l => label(l.text, l.ax, l.ay, l.lx, l.ly, prog(t, at(l.at) - 0.1, at(l.at) + 0.4), l.color || COL.cyan, l.align || 'left'));
  if (o.extra) o.extra(t);
}

const T = {};
// Big object in the middle, gentle float, optional zoom punch at a word.
T.hero = (o) => (lt, t) => {
  themeBg(o.theme || 'purple', t, o.seed || 1);
  const zp = o.zoomAt ? eo(prog(t, at(o.zoomAt) - 0.1, at(o.zoomAt) + 0.4)) : 0;
  const s = (o.s || 1.4) * (1 + 0.12 * zp) * (0.9 + 0.1 * eo(prog(lt, 0, 0.4)));
  drawProp(o.prop, o.x || 540, (o.y || 1180) + Math.sin(t * 2) * 14, s, t, { rot: Math.sin(t * 1.3) * 4 });
  if (o.prop2) drawProp(o.prop2, o.x2 || 820, o.y2 || 1500, o.s2 || 0.7, t, { alpha: prog(t, at(o.prop2At) - 0.1, at(o.prop2At) + 0.2) });
  overlays(o, t);
};
// A question: prop on the side + bouncing question mark.
T.question = (o) => (lt, t) => {
  themeBg(o.theme || 'blue', t, o.seed || 9);
  drawProp(o.prop, o.x || 300, o.y || 1450, o.s || 0.9, t, { rot: -8 });
  bigQ(o.qx || 640, o.qy || 1050, eob(prog(t, at(o.qAt, 0) - 0.2, at(o.qAt, 0) + 0.25)), t);
  overlays(o, t);
};
// X-ray reveal: an outer prop, a scan line, then the hidden inner part with a label.
T.reveal = (o) => (lt, t) => {
  bg('#03303A', '#010B10'); grid('#3EE7FF', 0.07, 90, t);
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; blob(540, 1150, 800, '#1FD1C2', 0.22); ctx.restore();
  const t0 = at(o.scanAt, 0.3), p = prog(t, t0, t0 + 0.9);
  const x = o.x || 540, y = o.y || 1180, s = o.s || 1.3;
  drawProp(o.prop, x, y, s, t, { alpha: 1 - 0.65 * p });
  if (p > 0) {
    ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, lerp(y - 420 * s, y + 420 * s, p)); ctx.clip();
    drawProp(o.inner, o.ix || x, o.iy || y, o.is || s * 0.75, t, { glow: COL.cyan });
    ctx.restore();
    if (p < 1) { const sy = lerp(y - 420 * s, y + 420 * s, p); ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rgba(COL.cyan, 0.7); ctx.fillRect(60, sy - 4, W - 120, 8); blob(540, sy, 360, COL.cyan, 0.3); ctx.restore(); }
  }
  overlays(o, t);
};
// Light / signal / heat travelling from A to B (optionally bouncing back).
T.flow = (o) => (lt, t) => {
  themeBg(o.theme || 'dark', t, o.seed || 21);
  const A = o.a || [250, 1350], B = o.b || [830, 1000];
  drawProp(o.fromProp, A[0], A[1], o.sa || 0.75, t);
  drawProp(o.toProp, B[0], B[1], o.sb || 0.75, t, { alpha: o.toAt ? prog(t, at(o.toAt) - 0.2, at(o.toAt) + 0.2) : 1 });
  const go = prog(t, at(o.goAt, 0.2) - 0.3, at(o.goAt, 0.2) + 0.6);
  const pts = o.back ? [A, B, [A[0] + 30, A[1] + 60]] : [A, B];
  if (o.kind === 'pulses') pulses(A[0], A[1], B[0], B[1], t, { color: o.color || COL.yellow, stop: Math.min(1.01, go * 1.1) });
  else photonPath(pts, t, { reach: go, color: o.color || COL.magenta, speed: o.speed || 800, spacing: o.spacing || 70 });
  overlays(o, t);
};
// Two panels side by side (top/bottom on a phone screen): A vs B with tick / cross.
T.compare = (o) => (lt, t) => {
  themeBg(o.theme || 'pink', t, o.seed || 31);
  [[o.left, 300, at(o.leftAt, 0.1)], [o.right, 780, at(o.rightAt, 0.6)]].forEach(([side, x, ta]) => {
    if (!side) return;
    const p = eob(prog(t, ta - 0.2, ta + 0.25));
    if (p <= 0) return;
    ctx.save(); ctx.translate(x, 1180); ctx.scale(p, p);
    RR(-230, -330, 460, 660, 40); ctx.fillStyle = 'rgba(10,10,20,0.75)'; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = side.color || COL.cyan; ctx.stroke();
    ctx.restore();
    drawProp(side.prop, x, 1130, 0.62 * p, t);
    if (p > 0.5) txt(side.title || '', x, 1420, 50, side.color || COL.cyan, { stroke: 10 });
    if (side.mark && t > at(side.markAt, ta + 0.6)) emoji(side.mark, x + 160, 900, 130, prog(t, at(side.markAt, ta + 0.6), at(side.markAt, ta + 0.6) + 0.25));
  });
  if (o.vs !== false) txt('VS', 540, 1180, 80, '#FFFFFF', { stroke: 12 });
  overlays(o, t);
};
// A big number counting up (or down) with a unit.
T.counter = (o) => (lt, t) => {
  themeBg(o.theme || 'gold', t, o.seed || 41);
  const p = eo(prog(t, at(o.from_at, 0.1), at(o.to_at, 1.2)));
  const v = lerp(o.from || 0, o.to, p);
  const str = (o.format ? o.format(v) : Math.round(v).toLocaleString('en-US'));
  drawProp(o.prop, 540, 1450, o.s || 0.7, t);
  ctx.save(); ctx.translate(540, 1000); const pop = 1 + 0.06 * Math.sin(Math.PI * clamp((t - at(o.to_at, 1.2)) / 0.3)); ctx.scale(pop, pop);
  ctx.globalCompositeOperation = 'lighter'; blob(0, 0, 420, o.color || COL.yellow, 0.3); ctx.globalCompositeOperation = 'source-over';
  txt(str, 0, 0, o.size || 190, o.color || COL.yellow, { stroke: 16 }); ctx.restore();
  if (o.unit) txt(o.unit, 540, 1150, 64, '#FFFFFF', { stroke: 10 });
  overlays(o, t);
};
// A level meter rising past a threshold.
T.meter = (o) => (lt, t) => {
  themeBg(o.theme || 'green', t, o.seed || 51);
  const sx = 90, sy = 780, sw = 900, sh = 480;
  RR(sx - 20, sy - 20, sw + 40, sh + 40, 34); ctx.fillStyle = 'rgba(5,12,10,0.85)'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.2)'; ctx.lineWidth = 4; ctx.stroke();
  txt(o.title || 'LEVEL', sx + 40, sy + 60, 40, COL.green, { align: 'left', font: 'Plex', weight: 600 });
  const lvl = lerp(o.fromLevel || 0.08, o.toLevel || 0.93, eo(prog(t, at(o.riseAt, 0.2), at(o.peakAt, 1.5)))) + 0.012 * Math.sin(t * 20);
  const bx = sx + 50, by = sy + 170, bw = sw - 100, bh = 120;
  RR(bx, by, bw, bh, 30); ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fill();
  const g = ctx.createLinearGradient(bx, 0, bx + bw, 0); g.addColorStop(0, COL.cyan); g.addColorStop(0.6, COL.yellow); g.addColorStop(1, COL.pink);
  RR(bx, by, bw * clamp(lvl), bh, 30); ctx.fillStyle = g; ctx.fill();
  const th = o.threshold || 0.6, thx = bx + bw * th;
  ctx.save(); ctx.setLineDash([14, 10]); ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(thx, by - 40); ctx.lineTo(thx, by + bh + 40); ctx.stroke(); ctx.restore();
  txt(o.lowText || 'LOW', bx + 10, by + bh + 80, 42, '#9AA3B8', { align: 'left', font: 'Plex', weight: 600 });
  txt(o.highText || 'HIGH', bx + bw - 10, by + bh + 80, 42, lvl > th ? COL.pink : '#9AA3B8', { align: 'right', font: 'Plex', weight: 600 });
  drawProp(o.prop, 540, 1500, o.s || 0.6, t);
  overlays(o, t);
};
// 2 to 4 steps appearing one after another, joined by arrows.
T.steps = (o) => (lt, t) => {
  themeBg(o.theme || 'teal', t, o.seed || 61);
  const n = o.items.length, ys = o.vertical !== false;
  o.items.forEach((it, i) => {
    const x = ys ? 540 : 180 + i * (720 / Math.max(1, n - 1)), y = ys ? 760 + i * (900 / Math.max(1, n - 1)) : 1180;
    const p = eob(prog(t, at(it.at, 0.2 + i * 0.6) - 0.2, at(it.at, 0.2 + i * 0.6) + 0.2));
    if (p <= 0) return;
    drawProp(it.prop, ys ? x - 230 : x, y, (it.s || 0.42) * p, t);
    txt(it.text || '', ys ? x + 60 : x, ys ? y : y + 200, it.size || 54, it.color || '#FFFFFF', { align: ys ? 'left' : 'center', stroke: 10 });
    if (i < n - 1 && p > 0.8) {
      const nx = ys ? 540 : 180 + (i + 1) * (720 / Math.max(1, n - 1)), ny = ys ? 760 + (i + 1) * (900 / Math.max(1, n - 1)) : 1180;
      ctx.save(); ctx.strokeStyle = rgba(COL.yellow, 0.8); ctx.lineWidth = 10; ctx.setLineDash([2, 18]); ctx.lineCap = 'round';
      ctx.beginPath(); if (ys) { ctx.moveTo(x - 230, y + 110); ctx.lineTo(nx - 230, ny - 110); } else { ctx.moveTo(x + 110, y); ctx.lineTo(nx - 110, ny); } ctx.stroke(); ctx.restore();
    }
  });
  overlays(o, t);
};
// One big statement with an emoji.
T.statement = (o) => (lt, t) => {
  themeBg(o.theme || 'red', t, o.seed || 71);
  const p = eob(prog(t, at(o.at, 0.1) - 0.1, at(o.at, 0.1) + 0.25));
  if (p > 0) { ctx.save(); ctx.translate(540, o.y || 1150); ctx.rotate((o.rot || -4) * Math.PI / 180); ctx.scale(p, p);
    (o.lines || [o.text]).forEach((ln, i, arr) => txt(ln, 0, (i - (arr.length - 1) / 2) * (o.size || 120) * 1.1, o.size || 120, o.color || COL.yellow, { stroke: 16 }));
    ctx.restore(); }
  if (o.prop) drawProp(o.prop, 540, o.propY || 1600, o.s || 0.55, t);
  overlays(o, t);
};
// Chapter title card for long videos. o.kicker replaces the "CHAPTER n" line (e.g. 'SENSOR 3').
T.chapter = (o) => (lt, t) => {
  themeBg(o.theme || 'dark', t, o.seed || 81);
  const p = eob(prog(lt, 0.05, 0.45));
  txt(o.kicker || ('CHAPTER ' + o.n), 540, 820, 64, COL.cyan, { font: 'Plex', weight: 600 });
  ctx.save(); ctx.translate(540, 1050); ctx.scale(p, p);
  (o.lines || [o.title]).forEach((ln, i, arr) => txt(ln, 0, (i - (arr.length - 1) / 2) * 120, 104, COL.yellow, { stroke: 14 }));
  ctx.restore();
  drawProp(o.prop, 540, 1480, 0.7 * p, t);
};
T.cta = (beat, seed) => ctaScene(beat, seed || 101);
