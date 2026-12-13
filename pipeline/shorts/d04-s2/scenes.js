// Day 4 Short 2: why your microwave has a spinning plate (oven, hot-spot and chocolate props from kit/props.js)
const SC = [];
// ---------- helpers ----------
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

// A plate of rice and curry from above. o.hot 0..1 glows the left half, o.cold 0..1 frosts the right half.
function leftovers(x, y, s, t, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.save(); ctx.globalAlpha = 0.5; blob(14, 34, 420, '#000000', 0.6); ctx.restore();
  circ(0, 0, 330); let g = ctx.createRadialGradient(-80, -90, 40, 0, 0, 330); g.addColorStop(0, '#FFFFFF'); g.addColorStop(1, '#C9D0DC'); ctx.fillStyle = g; ctx.fill();
  ctx.lineWidth = 6; ctx.strokeStyle = '#8A93A8'; ctx.stroke();
  circ(0, 0, 262); ctx.fillStyle = '#EEF1F7'; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(120,130,150,0.4)'; ctx.stroke();
  ctx.save(); circ(0, 0, 250); ctx.clip();
  for (let i = 0; i < 90; i++) { const a = hash(i) * Math.PI * 2, rr = Math.sqrt(hash(i * 3)) * 210; ctx.save(); ctx.translate(Math.cos(a) * rr, Math.sin(a) * rr); ctx.rotate(hash(i * 5) * 3);
    ctx.beginPath(); ctx.ellipse(0, 0, 16, 7, 0, 0, Math.PI * 2); ctx.fillStyle = i % 4 ? '#FFFDF5' : '#F2E6C8'; ctx.fill(); ctx.restore(); }
  circ(-70, -50, 105); g = ctx.createRadialGradient(-90, -70, 10, -70, -50, 105); g.addColorStop(0, '#F0963A'); g.addColorStop(1, '#B8541A'); ctx.fillStyle = g; ctx.fill();
  for (let i = 0; i < 7; i++) { circ(-70 + Math.cos(i * 0.9) * 55, -50 + Math.sin(i * 0.9) * 50, 16); ctx.fillStyle = i % 2 ? '#FFD08A' : '#8A3A12'; ctx.fill(); }
  circ(100, 90, 80); ctx.fillStyle = '#4E9A33'; ctx.fill(); for (let i = 0; i < 6; i++) { circ(100 + Math.cos(i) * 40, 90 + Math.sin(i) * 36, 22); ctx.fillStyle = '#6CC24A'; ctx.fill(); }
  const ht = o.hot || 0, cd = o.cold || 0;
  if (ht > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; blob(-140, -10, 300, '#FF4A1A', 0.65 * ht * (0.85 + 0.15 * Math.sin(t * 7))); blob(-150, 0, 120, '#FFD93D', 0.35 * ht); ctx.restore(); }
  if (cd > 0) {
    ctx.save(); ctx.globalAlpha = cd; const cg = ctx.createLinearGradient(0, 0, 260, 0); cg.addColorStop(0, 'rgba(120,210,255,0)'); cg.addColorStop(0.4, 'rgba(150,220,255,0.55)'); cg.addColorStop(1, 'rgba(200,240,255,0.75)');
    ctx.fillStyle = cg; ctx.fillRect(0, -260, 260, 520);
    ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 4; ctx.lineCap = 'round';
    [[130, -120], [190, 20], [90, 170], [200, 150], [70, -10]].forEach(([fx, fy], k) => { for (let a = 0; a < 3; a++) { const an = a * Math.PI / 3 + k; ctx.beginPath(); ctx.moveTo(fx - Math.cos(an) * 18, fy - Math.sin(an) * 18); ctx.lineTo(fx + Math.cos(an) * 18, fy + Math.sin(an) * 18); ctx.stroke(); } });
    ctx.restore();
  }
  ctx.restore();
  if (ht > 0) { ctx.lineCap = 'round'; for (let i = -1; i <= 1; i++) for (let k = 0; k < 10; k++) { const yy = -120 - k * 16, xx = -150 + i * 60 + Math.sin(k * 0.6 - t * 5 + i * 2) * 14, xx2 = -150 + i * 60 + Math.sin((k + 1) * 0.6 - t * 5 + i * 2) * 14;
    ctx.strokeStyle = `rgba(255,255,255,${0.6 * ht * (1 - k / 10)})`; ctx.lineWidth = 12 - k * 0.8; ctx.beginPath(); ctx.moveTo(xx, yy); ctx.lineTo(xx2, yy - 16); ctx.stroke(); } }
  ctx.restore();
}

// Front x-ray of a microwave with no turntable: metal stirrer blades spin under a cover at the top, and the hot spots on
// the floor keep moving. o.blades 0..1 highlights the blades, o.spots 0..1, o.ang = blade angle.
function stirrerOven(x, y, s, t, o = {}) {
  const ang = o.ang === undefined ? t * 3 : o.ang;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.save(); ctx.globalAlpha = 0.45; blob(0, 280, 520, '#000000', 0.6); ctx.restore();
  RR(-400, -250, 800, 500, 42); ctx.fillStyle = 'rgba(6,26,40,0.92)'; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = rgba(COL.cyan, 0.9); ctx.stroke();
  ctx.save(); RR(-400, -250, 800, 500, 42); ctx.clip(); ctx.strokeStyle = rgba(COL.cyan, 0.08); ctx.lineWidth = 2;
  for (let i = -400; i <= 400; i += 40) { ctx.beginPath(); ctx.moveTo(i, -250); ctx.lineTo(i, 250); ctx.stroke(); }
  for (let j = -250; j <= 250; j += 40) { ctx.beginPath(); ctx.moveTo(-400, j); ctx.lineTo(400, j); ctx.stroke(); }
  ctx.restore();
  const [bx, by, bw, bh] = OVX.box, cx = bx + bw / 2;
  RR(bx, by, bw, bh, 14); ctx.fillStyle = 'rgba(255,200,120,0.08)'; ctx.fill(); ctx.lineWidth = 10; ctx.strokeStyle = 'rgba(200,210,230,0.55)'; ctx.stroke();
  // control panel side
  RR(196, -212, 170, 70, 12); ctx.fillStyle = '#04140B'; ctx.fill(); txt('1:00', 281, -176, 44, '#5CFF8A', { font: 'Plex', weight: 600 });
  // waves from the blades down to the floor
  const sp = o.spots === undefined ? 1 : o.spots;
  const hx = k => cx + Math.sin(ang * 0.5 + k * 2.1) * 170;
  if (sp > 0) for (let k = 0; k < 3; k++) sineWave(cx + Math.cos(ang + k * 2.1) * 60, by + 70, hx(k), by + bh - 40, 80, 16, t * 9 + k, { width: 7, alpha: 0.7 * sp });
  // floor + moving hot spots
  RR(bx + 20, by + bh - 34, bw - 40, 18, 8); ctx.fillStyle = 'rgba(220,235,255,0.25)'; ctx.fill();
  if (sp > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (let k = 0; k < 3; k++) { blob(hx(k), by + bh - 34, 110, '#FF4A1A', 0.75 * sp); blob(hx(k), by + bh - 34, 46, '#FFD93D', 0.6 * sp); } ctx.restore(); }
  soupBowl(cx, by + bh - 76, 0.75, t, 0.5);
  // cover + blades
  const bl = o.blades || 0;
  const hubY = by + 62;
  for (let k = 0; k < 4; k++) {
    const a = ang + k * Math.PI / 2, ex = Math.cos(a) * 190, ez = Math.sin(a);
    const w1 = 34, nx = -Math.sin(a) * w1, nzz = Math.cos(a) * w1;
    ctx.beginPath(); ctx.moveTo(cx + nx * 0.4, hubY + nzz * 0.12); ctx.lineTo(cx + ex + nx, hubY + ez * 44 + nzz * 0.3); ctx.lineTo(cx + ex - nx, hubY + ez * 44 - nzz * 0.3); ctx.lineTo(cx - nx * 0.4, hubY - nzz * 0.12); ctx.closePath();
    const g = ctx.createLinearGradient(cx, hubY - 30, cx + ex, hubY + 30); g.addColorStop(0, '#E8EEF8'); g.addColorStop(1, ez > 0 ? '#8A93A8' : '#5A6276');
    ctx.fillStyle = g; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = bl > 0 ? rgba(COL.yellow, 0.5 + 0.5 * bl) : '#2A2F3B'; ctx.stroke();
  }
  circ(cx, hubY, 16); ctx.fillStyle = '#DDE3EC'; ctx.fill();
  if (bl > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; blob(cx, hubY, 260, COL.yellow, 0.25 * bl); ctx.restore(); }
  RR(bx + 24, by + 18, bw - 48, 92, 14); ctx.fillStyle = 'rgba(255,255,255,0.10)'; ctx.fill(); ctx.save(); ctx.setLineDash([12, 10]); ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(255,255,255,0.45)'; ctx.stroke(); ctx.restore();
  ctx.restore();
}
function ruler6(x0, x1, y, p, top) {
  if (p <= 0) return;
  ctx.save(); ctx.globalAlpha = clamp(p * 2); ctx.strokeStyle = COL.yellow; ctx.lineWidth = 7;
  ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(lerp(x0, x1, eo(p)), y); ctx.stroke();
  [x0, x1].forEach(xx => { ctx.beginPath(); ctx.moveTo(xx, y - 26); ctx.lineTo(xx, y + 26); ctx.stroke(); });
  ctx.setLineDash([10, 10]); ctx.lineWidth = 4; [x0, x1].forEach(xx => { ctx.beginPath(); ctx.moveTo(xx, top); ctx.lineTo(xx, y); ctx.stroke(); }); ctx.restore();
  txt('6 CM', (x0 + x1) / 2, y + 72, 66, COL.yellow, { stroke: 12 });
}
// the oven from the front with the plate turning (hook and closer)
function hookOven(lt, t, zoom) {
  themeBg('orange', t, 5);
  const s = 1.2 * (zoom || 1);
  ovenFront(540, 1150 + Math.sin(t * 2) * 8, s, t, { spin: t * 1.5, steam: 0.7, timer: '1:30', waves: 0.25 });
}

// 1 Hook: the spinning plate is secretly fighting hot spots. What hot spots?
SC.push((lt, t) => {
  const tSp = wt(1, 'spinning'), tFi = wt(1, 'fighting'), tWh = wt(1, 'what'), tSq = wt(1, 'spots', 1);
  if (t < tWh - 0.1) {
    hookOven(lt, t, lerp(1.06, 1, eo(prog(lt, 0, 0.8))));
    label('SPINNING PLATE', 408, 1290, 120, 1640, prog(t, tSp - 0.1, tSp + 0.4), COL.yellow, 'left');
    sticker('SECRETLY FIGHTING', 540, 760, -5, COL.red, '#FFFFFF', prog(t, tFi - 0.1, tFi + 0.2), 58, '🥊');
  } else {
    themeBg('red', t, 27);
    hotSpotsTop(540, 1170, 1.1, t, { spots: prog(t, tWh - 0.1, tWh + 0.4), plate: 0 });
    stamp('HOT SPOTS?', 540, 1690, -6, COL.yellow, prog(t, tSq - 0.1, tSq + 0.2), 92);
    emoji('🤔', 880, 760, 140, prog(t, tWh, tWh + 0.3), 10);
  }
});
// 2 Leftovers: one bite burning hot, the next still cold
SC.push((lt, t) => {
  themeBg('purple', t, 21);
  const tB = wt(2, 'burning'), tC = wt(2, 'cold'), tO = wt(2, 'one'), tN = wt(2, 'next');
  leftovers(540, 1180 + Math.sin(t * 2) * 8, 1.15, t, { hot: prog(t, tB - 0.3, tB + 0.3), cold: prog(t, tC - 0.3, tC + 0.3) });
  const f1 = prog(t, tO - 0.3, tO + 0.1), f2 = prog(t, tN - 0.3, tN + 0.1);
  if (f1 > 0) emoji('🍴', lerp(380, 760, eo(f2)), lerp(1080, 1240, eo(f2)), 150, f1, -20);
  sticker('BURNING HOT!', 330, 770, -6, COL.orange, '#0A0A12', prog(t, tB - 0.1, tB + 0.2), 54, '🥵');
  sticker('STILL COLD?!', 740, 1640, 5, COL.cyan, '#0A0A12', prog(t, tC - 0.1, tC + 0.2), 54, '🥶');
});
// 3 Why can't a microwave heat everything the same?
SC.push(T.question({ theme: 'blue', seed: 9, prop: (x, y, s, t) => ovenFront(x, y, s * 0.7, t, { spin: t * 1.5, steam: 0.6, waves: 0.4 }), x: 360, y: 1430, s: 1,
  qAt: { beat: 3, word: 'why', off: -0.2 }, qx: 730, qy: 980, emojis: [{ e: '⚖️', at: { beat: 3, word: 'same' }, x: 860, y: 1640, size: 150 }] }));
// 4 Inside the metal box the microwaves bounce off the walls, crossing over each other
SC.push((lt, t) => {
  bg('#03303A', '#010B10'); grid('#3EE7FF', 0.07, 90, t);
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; blob(540, 1150, 800, '#1FD1C2', 0.18); ctx.restore();
  const tM = wt(4, 'metal'), tBo = wt(4, 'bounce'), tCr = wt(4, 'crossing');
  const s = 1.15, x = 540, y = 1180;
  ovenXray(x, y, s, t, { walls: prog(t, tM - 0.2, tM + 0.3), mag: 0.7, waves: prog(t, tBo - 0.8, tBo + 1.2), steam: 0.4 });
  const cp = prog(t, tCr - 0.3, tCr + 0.3);
  if (cp > 0) {
    const L = 112, R = 712, T0 = 960, B0 = 1400;
    sineWave(L + 20, T0, R - 20, B0, 120, 22, t * 9, { color: MWC, width: 9, alpha: cp, to: clamp(cp * 1.2) });
    sineWave(L + 20, B0, R - 20, T0, 120, 22, t * 9 + 1, { color: COL.pink, width: 9, alpha: cp, to: clamp(cp * 1.2) });
  }
  label('METAL WALLS', 300, 1180 - 255 * s + 30, 120, 760, prog(t, tM - 0.1, tM + 0.4), '#E8EEF8', 'left');
  sticker('BOUNCE!', 330, 1650, -6, COL.yellow, '#0A0A12', prog(t, tBo - 0.1, tBo + 0.2), 58, '💫');
  sticker('CROSSING OVER', 740, 1720, 5, COL.pink, '#FFFFFF', prog(t, tCr - 0.1, tCr + 0.2), 50, '❌');
});
// 5 Where they add up: hot spots. Where they cancel out: almost nothing heats
SC.push((lt, t) => {
  themeBg('dark', t, 25);
  const tAd = wt(5, 'add'), tHo = wt(5, 'hot'), tCa = wt(5, 'cancel'), tNo = wt(5, 'nothing');
  metalWall(XL, 820, 1500); metalWall(XR, 820, 1500);
  curve(XL, XR, 1100, x => 120 * wA(x, t), { color: MWC, width: 6, alpha: 0.35 });
  curve(XL, XR, 1100, x => 120 * wB(x, t), { color: COL.pink, width: 6, alpha: 0.35 });
  curve(XL, XR, 1100, x => 120 * (wA(x, t) + wB(x, t)), { color: COL.yellow, width: 13, alpha: prog(t, tAd - 0.3, tAd + 0.2) });
  const hp = prog(t, tHo - 0.2, tHo + 0.3), cp = prog(t, tCa - 0.2, tNo + 0.2);
  [273, 540, 807].forEach((x, k) => {
    if (hp > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; blob(x, 1100, 170, '#FF3B1A', 0.6 * hp * (0.8 + 0.2 * Math.sin(t * 6 + k))); ctx.restore();
      ctx.save(); ctx.globalAlpha = hp; txt('HOT', x, 1370, 54, COL.orange, { stroke: 10 }); ctx.restore(); }
  });
  [407, 673].forEach(x => { if (cp > 0) { ctx.save(); ctx.globalAlpha = cp; circ(x, 1100, 30); ctx.strokeStyle = COL.cyan; ctx.lineWidth = 7; ctx.stroke();
    txt('COLD', x, 850, 50, COL.cyan, { stroke: 10 }); ctx.restore(); } });
  sticker('ADD UP = HOT', 300, 1630, -5, COL.orange, '#0A0A12', prog(t, tAd - 0.1, tAd + 0.2), 48, '🔥');
  sticker('CANCEL = COLD', 770, 1740, 4, COL.cyan, '#0A0A12', prog(t, tCa - 0.1, tCa + 0.2), 48, '🧊');
});
// 6 The catch: those spots don't move
SC.push((lt, t) => {
  themeBg('red', t, 27);
  const tCt = wt(6, 'catch:'), tD = wt(6, "don't"), tM = wt(6, 'move');
  hotSpotsTop(540, 1180, 1.1, t, { spots: 1 });
  HOTSPOTS.forEach(([a, b], i) => emoji('📌', 540 + a * 1.1 + 10, 1180 + b * 1.1 - 40, 84, prog(t, tD - 0.3 + i * 0.05, tD - 0.05 + i * 0.05), 12));
  sticker('THE CATCH', 540, 760, -5, COL.pink, '#FFFFFF', prog(t, tCt - 0.1, tCt + 0.2), 58, '⚠️');
  stamp("THEY DON'T MOVE", 540, 1700, -5, COL.yellow, prog(t, tM - 0.15, tM + 0.15), 76);
});
// 7 If the hot spots can't move, your food has to
SC.push((lt, t) => {
  themeBg('orange', t, 29);
  const tF = wt(7, 'food'), tH = wt(7, 'has');
  const spin = Math.max(0, t - tH) * 1.2;
  hotSpotsTop(540, 1180, 1.1, t, { spots: 1, plate: prog(t, tF - 0.3, tF + 0.1), spin });
  if (t > tH - 0.2) { const p = prog(t, tH - 0.2, tH + 0.2); ctx.save(); ctx.globalAlpha = p; ctx.strokeStyle = COL.yellow; ctx.lineWidth = 12; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(540, 1180, 400, -0.6 + spin, 0.9 + spin); ctx.stroke(); const ea = 0.9 + spin;
    ctx.translate(540 + Math.cos(ea) * 400, 1180 + Math.sin(ea) * 400); ctx.rotate(ea + Math.PI / 2); ctx.fillStyle = COL.yellow; ctx.beginPath(); ctx.moveTo(30, 0); ctx.lineTo(-20, -26); ctx.lineTo(-20, 26); ctx.closePath(); ctx.fill(); ctx.restore(); }
  stamp('THE FOOD MOVES!', 540, 1700, -5, COL.green, prog(t, tH - 0.1, tH + 0.2), 80);
  sticker('SPOTS STUCK', 540, 760, 4, COL.red, '#FFFFFF', prog(lt, 0.1, 0.4), 54, '📌');
});
// 8 The plate carries every part of the food through the hot spots, and out again: more even heating
SC.push((lt, t) => {
  themeBg('red', t, 31);
  const tE = wt(8, 'every'), tO = wt(8, 'out'), tEv = wt(8, 'evenly');
  const spin = lt * 1.0, s = 1.1, cx = 540, cy = 1180;
  hotSpotsTop(cx, cy, s, t, { plate: 1, spin, spots: 1 });
  const ep = prog(t, tE - 0.2, tE + 0.2);
  if (ep > 0) {
    [[160, 0.6, '#FFFFFF'], [90, 2.8, COL.cyan]].forEach(([rr, a0, col], k) => {
      const lx = Math.cos(spin + a0) * rr, ly = Math.sin(spin + a0) * rr;
      let near = 0; HOTSPOTS.forEach(([a, b]) => { near = Math.max(near, clamp(1 - Math.hypot(a - lx, b - ly) / 110)); });
      const px = cx + lx * s, py = cy + ly * s;
      if (near > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; blob(px, py, 110, '#FFB347', 0.8 * near * ep); ctx.restore(); }
      ctx.save(); ctx.globalAlpha = ep; circ(px, py, 42); ctx.lineWidth = 8; ctx.strokeStyle = col; ctx.stroke(); ctx.restore();
    });
  }
  sticker('EVERY BITE GETS A TURN', 540, 760, -4, COL.yellow, '#0A0A12', prog(t, tE - 0.1, tE + 0.2) * (t < tEv - 0.3 ? 1 : 0), 48, '🔄');
  sticker('HEATS MORE EVENLY', 540, 1720, -4, COL.green, '#0A0A12', prog(t, tEv - 0.1, tEv + 0.2), 54, '✅');
  if (t > tO - 0.1 && t < tEv - 0.3) emoji('👋', 900, 1640, 130, prog(t, tO - 0.1, tO + 0.2), -10);
});
// 9 No spinning plate? Spinning metal blades hidden under a cover keep moving the hot spots
SC.push((lt, t) => {
  bg('#03303A', '#010B10'); grid('#3EE7FF', 0.07, 90, t);
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; blob(540, 1150, 800, '#1FD1C2', 0.16); ctx.restore();
  const tWo = wt(9, 'without'), tBl = wt(9, 'blades'), tMo = wt(9, 'moving');
  const s = 1.15, x = 540, y = 1190;
  stirrerOven(x, y, s, t, { ang: t * 2.6, blades: prog(t, tBl - 0.3, tBl + 0.3), spots: prog(t, tMo - 0.6, tMo + 0.2) * 0.8 + 0.2 });
  sticker('NO SPINNING PLATE?', 540, 1620, -4, COL.cyan, '#0A0A12', prog(t, tWo - 0.1, tWo + 0.2) * (t < tMo - 0.15 ? 1 : 0), 54, '🤔');
  label('SPINNING METAL BLADES', 540 - 111 * s, y - 160 * s, 120, 770, prog(t, tBl - 0.1, tBl + 0.5), COL.yellow, 'left');
  stamp('SPOTS ON THE MOVE', 540, 1640, -5, COL.orange, prog(t, tMo - 0.1, tMo + 0.2), 70);
});
// 10 With a grown-up: stop the plate, warm a bar of chocolate. It melts in spots about 6 cm apart
SC.push((lt, t) => {
  const tSe = wt(10, 'see'), tG = wt(10, 'grown-up'), tS = wt(10, 'stop'), tC = wt(10, 'chocolate'), tIt = wt(10, 'it'), t6 = wt(10, '6');
  if (t < tIt - 0.12) {
    themeBg('orange', t, 33);
    const m = prog(t, tC - 0.2, tIt);
    ovenFront(540, 1180, 1.12, t, { spin: Math.min(t, tS) * 1.5, mesh: 0.5, timer: t > tS ? '0:20' : '1:00', steam: 0,
      foodFn: (fx, fy, s2, tt) => chocolateBar(fx, fy + 8, 0.3, tt, { melt: m }) });
    sticker('WANT TO SEE THEM?', 540, 760, -4, COL.cyan, '#0A0A12', prog(t, tSe - 0.1, tSe + 0.2) * (t < tG - 0.1 ? 1 : 0), 54, '👀');
    sticker('WITH A GROWN-UP', 540, 760, 3, COL.green, '#0A0A12', prog(t, tG - 0.1, tG + 0.2), 54, '🧑');
    stamp('PLATE STOPPED', 540, 1680, -5, COL.red, prog(t, tS - 0.1, tS + 0.2), 76);
  } else {
    themeBg('gold', t, 35);
    const s = 1.3;
    chocolateBar(540, 1120, s, t, { melt: prog(t, tIt - 0.1, tIt + 1.2) });
    ruler6(540 - 240 * s, 540, 1400, prog(t, t6 - 0.3, t6 + 0.3), 1140);
    sticker('MELTED SPOTS!', 540, 770, -4, COL.orange, '#0A0A12', prog(t, tIt + 0.1, tIt + 0.4), 56, '🍫');
  }
});
// 11 CTA
SC.push(T.cta(11, 123));
// 12 Closer -> loops into the hook
SC.push((lt, t) => {
  hookOven(lt, t, 1);
  label('ROUND AND ROUND', 408, 1290, 120, 1640, prog(t, wt(12, 'round') - 0.1, wt(12, 'round') + 0.4), COL.yellow, 'left');
});

function CUTS(idx) {
  if (idx === 0) return [wt(1, 'what') - 0.1];
  if (idx === 9) return [wt(10, 'it') - 0.12];
  return [];
}
function IMPACTS() { return [[wt(1, 'what'), 12], [wt(6, "don't"), 14], [wt(7, 'has'), 12], [wt(10, '6'), 10]]; }
