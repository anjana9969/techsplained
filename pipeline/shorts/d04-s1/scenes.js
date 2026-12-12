// Day 4 Short 1: how an induction stove heats only the pan (custom cooktop, coil, pan props)
const FIELD = '#3EE7FF';
// ---------- props ----------
// Pan in side view, bottom centre at (x, y). o.heat 0..1 (base glows), o.boil 0..1 (bubbles), o.steam 0..1, o.water (default true)
function panSide(x, y, s, t, o = {}) {
  const heat = o.heat || 0, boil = o.boil || 0;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (heat > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; blob(0, -14, 330, '#FF5A1A', 0.45 * heat); ctx.restore(); }
  // handle
  RR(230, -158, 250, 34, 17); ctx.fillStyle = '#2A2F3B'; ctx.fill(); circ(250, -141, 7); ctx.fillStyle = '#9AA3B8'; ctx.fill();
  // body
  ctx.beginPath(); ctx.moveTo(-264, -200); ctx.lineTo(-250, 0); ctx.lineTo(250, 0); ctx.lineTo(264, -200); ctx.closePath();
  let g = ctx.createLinearGradient(-264, 0, 264, 0); g.addColorStop(0, '#6A7286'); g.addColorStop(0.3, '#D9DFE9'); g.addColorStop(0.7, '#AEB6C6'); g.addColorStop(1, '#5E667A');
  ctx.fillStyle = g; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = '#3A4152'; ctx.stroke();
  // inside + water
  ctx.beginPath(); ctx.moveTo(-250, -200); ctx.lineTo(-237, -30); ctx.lineTo(237, -30); ctx.lineTo(250, -200); ctx.closePath(); ctx.fillStyle = '#1A1D25'; ctx.fill();
  if (o.water !== false) {
    ctx.save(); ctx.beginPath(); ctx.moveTo(-250, -200); ctx.lineTo(-237, -30); ctx.lineTo(237, -30); ctx.lineTo(250, -200); ctx.closePath(); ctx.clip();
    const top = -150;
    ctx.beginPath(); ctx.moveTo(-260, top); for (let xx = -260; xx <= 260; xx += 10) ctx.lineTo(xx, top + Math.sin(xx * 0.05 + t * 9) * 4 * boil); ctx.lineTo(260, 0); ctx.lineTo(-260, 0); ctx.closePath();
    g = ctx.createLinearGradient(0, top, 0, -30); g.addColorStop(0, '#6FC3FF'); g.addColorStop(1, '#2A7FD8'); ctx.fillStyle = g; ctx.fill();
    if (boil > 0) for (let i = 0; i < 26; i++) { const life = (t * (0.9 + hash(i) * 0.8) + hash(i * 3)) % 1, bx = -220 + hash(i * 7) * 440, byy = lerp(-34, top, life);
      if (hash(i * 11) > boil) continue; circ(bx + Math.sin(life * 9 + i) * 6, byy, 5 + 8 * life); ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.lineWidth = 3; ctx.stroke(); }
    ctx.restore();
  }
  // base slab (heats up)
  RR(-250, -30, 500, 30, 6); g = ctx.createLinearGradient(0, -30, 0, 0);
  g.addColorStop(0, heat > 0 ? `rgb(${Math.round(lerp(120, 255, heat))},${Math.round(lerp(128, 110, heat))},${Math.round(lerp(140, 40, heat))})` : '#7A8294'); g.addColorStop(1, '#3A4152');
  ctx.fillStyle = g; ctx.fill();
  // steam
  const st = o.steam || 0;
  if (st > 0) { ctx.lineCap = 'round';
    for (let i = -2; i <= 2; i++) for (let k = 0; k < 12; k++) { const yy = -215 - k * 16, xx = i * 90 + Math.sin(k * 0.6 - t * 5 + i * 2) * 16, xx2 = i * 90 + Math.sin((k + 1) * 0.6 - t * 5 + i * 2) * 16;
      ctx.strokeStyle = `rgba(255,255,255,${0.55 * st * (1 - k / 12)})`; ctx.lineWidth = 12 - k * 0.6; ctx.beginPath(); ctx.moveTo(xx, yy); ctx.lineTo(xx2, yy - 16); ctx.stroke(); } }
  ctx.restore();
}
// Induction cooktop in side view; glass top surface at (cx, gy). o.coil 0..1 (x-ray coil), o.field 0..1, o.warm 0..1 (glass warm under the pan), o.cool 0..1
function cooktopSide(cx, gy, t, o = {}) {
  RR(cx - 470, gy + 30, 940, 190, 22); ctx.fillStyle = '#20242E'; ctx.fill();
  const cl = o.coil || 0;
  if (cl > 0) {
    ctx.save(); ctx.globalAlpha = cl; RR(cx - 460, gy + 36, 920, 176, 18); ctx.fillStyle = '#06222E'; ctx.fill(); ctx.strokeStyle = rgba(COL.cyan, 0.5); ctx.lineWidth = 3; ctx.stroke();
    for (let i = -6; i <= 6; i++) { const x = cx + i * 36, v = 0.5 + 0.5 * Math.sin(t * 10 + (i < 0 ? 0 : Math.PI));
      circ(x, gy + 90, 15); const g = ctx.createRadialGradient(x - 5, gy + 85, 2, x, gy + 90, 15); g.addColorStop(0, '#FFD0A0'); g.addColorStop(1, '#B8642A'); ctx.fillStyle = g; ctx.fill();
      if (o.current > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; blob(x, gy + 90, 34, COL.yellow, 0.5 * o.current * v); ctx.restore(); } }
    ctx.restore();
  }
  // glass
  RR(cx - 480, gy, 960, 36, 10); let g = ctx.createLinearGradient(0, gy, 0, gy + 36); g.addColorStop(0, '#2A2F3B'); g.addColorStop(1, '#05060A'); ctx.fillStyle = g; ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.3)'; ctx.fillRect(cx - 470, gy + 3, 940, 3);
  if (o.cool > 0) { ctx.save(); ctx.globalAlpha = o.cool; ctx.fillStyle = rgba(COL.cyan, 0.45); ctx.fillRect(cx - 480, gy, 210, 36); ctx.fillRect(cx + 270, gy, 210, 36); ctx.restore(); }
  if (o.warm > 0) { ctx.save(); ctx.globalAlpha = o.warm; g = ctx.createLinearGradient(cx - 270, 0, cx + 270, 0); g.addColorStop(0, 'rgba(255,120,40,0)'); g.addColorStop(0.5, 'rgba(255,120,40,0.85)'); g.addColorStop(1, 'rgba(255,120,40,0)'); ctx.fillStyle = g; ctx.fillRect(cx - 270, gy, 540, 36); ctx.restore(); }
  // field lines
  const fl = o.field || 0;
  if (fl > 0) {
    const dir = Math.sin(t * Math.PI * 2 / 0.9) >= 0 ? 1 : -1;
    ctx.save(); ctx.lineCap = 'round';
    for (let k = 1; k <= 4; k++) {
      const rx = 40 + 60 * k, ry = 70 + 62 * k;
      ctx.globalAlpha = fl * (1 - k * 0.12); ctx.strokeStyle = FIELD; ctx.lineWidth = 6; ctx.setLineDash([22, 16]); ctx.lineDashOffset = -dir * t * 90;
      ctx.beginPath(); ctx.ellipse(cx, gy + 90, rx, ry, 0, Math.PI, Math.PI * 2); ctx.stroke();
      ctx.setLineDash([]); ctx.save(); ctx.translate(cx, gy + 90 - ry); ctx.rotate(dir > 0 ? 0 : Math.PI); ctx.fillStyle = FIELD;
      ctx.beginPath(); ctx.moveTo(18, 0); ctx.lineTo(-14, -15); ctx.lineTo(-14, 15); ctx.closePath(); ctx.fill(); ctx.restore();
    }
    ctx.restore();
  }
}
// Top view of the cooktop. o.xray 0..1 reveals the copper spiral, o.current 0..1 shows charges moving back and forth.
function spiralPt(u) { const th = u * Math.PI * 12, r = 40 + 220 * u; return [Math.cos(th) * r, Math.sin(th) * r]; }
function cooktopTop(cx, cy, s, t, o = {}) {
  ctx.save(); ctx.translate(cx, cy); ctx.scale(s, s);
  ctx.save(); ctx.globalAlpha = 0.5; blob(0, 40, 560, '#000000', 0.6); ctx.restore();
  RR(-420, -420, 840, 840, 46); let g = ctx.createLinearGradient(-420, -420, 420, 420); g.addColorStop(0, '#2A2F3B'); g.addColorStop(0.5, '#0A0B10'); g.addColorStop(1, '#1A1D25');
  ctx.fillStyle = g; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = '#4A5266'; ctx.stroke();
  const xr = o.xray || 0;
  if (xr > 0) {
    ctx.save(); circ(0, 0, 300 * eo(xr)); ctx.clip();
    ctx.fillStyle = '#06222E'; ctx.fillRect(-320, -320, 640, 640);
    ctx.beginPath(); for (let k = 0; k <= 600; k++) { const [px, py] = spiralPt(k / 600); k ? ctx.lineTo(px, py) : ctx.moveTo(px, py); }
    ctx.lineCap = 'round'; ctx.strokeStyle = '#8A4A1A'; ctx.lineWidth = 20; ctx.stroke(); ctx.strokeStyle = '#E8955A'; ctx.lineWidth = 12; ctx.stroke(); ctx.strokeStyle = 'rgba(255,230,200,0.6)'; ctx.lineWidth = 3; ctx.stroke();
    if (o.current > 0) {
      ctx.save(); ctx.globalCompositeOperation = 'lighter';
      const sh = 0.02 * Math.sin(t * Math.PI * 2 / 0.7);
      for (let k = 0; k < 40; k++) { const u = clamp(k / 40 + sh + 0.012); const [px, py] = spiralPt(u); blob(px, py, 26, COL.yellow, 0.7 * o.current); circ(px, py, 6); ctx.fillStyle = rgba('#FFFFFF', o.current); ctx.fill(); }
      ctx.restore();
    }
    ctx.restore();
  }
  circ(0, 0, 270); ctx.lineWidth = 6; ctx.strokeStyle = 'rgba(255,255,255,0.45)'; ctx.stroke();
  [[-160, '−'], [0, '⏻'], [160, '+']].forEach(([bx, ch]) => txt(ch, bx, 365, 46, 'rgba(255,255,255,0.75)', { weight: 700 }));
  if (o.on) { circ(250, 365, 10); ctx.fillStyle = COL.red; ctx.fill(); }
  ctx.restore();
}
// Pan bottom seen from below, with swirling currents. o.eddy 0..1, o.heat 0..1, o.alu (aluminium look)
function panBottom(x, y, r, t, o = {}) {
  ctx.save(); ctx.translate(x, y);
  circ(0, 0, r); let g = ctx.createRadialGradient(-r * 0.3, -r * 0.3, r * 0.1, 0, 0, r);
  if (o.alu) { g.addColorStop(0, '#F4F6FA'); g.addColorStop(1, '#B8C0CF'); } else { g.addColorStop(0, '#C9D0DC'); g.addColorStop(1, '#6A7286'); }
  ctx.fillStyle = g; ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = '#3A4152'; ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,0.18)'; ctx.lineWidth = 2; for (let k = 1; k < 9; k++) { circ(0, 0, r * k / 9); ctx.stroke(); }
  const ht = o.heat || 0;
  if (ht > 0) { ctx.save(); circ(0, 0, r); ctx.clip(); ctx.globalCompositeOperation = 'lighter'; blob(0, 0, r * 1.1, '#FF5A1A', 0.75 * ht); blob(0, 0, r * 0.5, '#FFD93D', 0.35 * ht); ctx.restore(); }
  const ed = o.eddy || 0;
  if (ed > 0) {
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    [[0, 0, 0.55], [-0.45, -0.35, 0.28], [0.45, 0.3, 0.3], [0.35, -0.45, 0.22], [-0.4, 0.42, 0.24]].forEach(([fx, fy, fr], j) => {
      const cxx = fx * r, cyy = fy * r, rr = fr * r, dirn = j % 2 ? -1 : 1;
      ctx.strokeStyle = rgba(COL.orange, 0.55 * ed); ctx.lineWidth = 6; circ(cxx, cyy, rr); ctx.stroke();
      for (let k = 0; k < 6; k++) { const a = dirn * t * 4 + k * Math.PI / 3; blob(cxx + Math.cos(a) * rr, cyy + Math.sin(a) * rr, 22, COL.yellow, 0.8 * ed); }
    });
    ctx.restore();
  }
  ctx.restore();
}
function fridgeMagnet(x, y, s, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot * Math.PI / 180); ctx.scale(s, s);
  ctx.save(); ctx.globalAlpha = 0.4; blob(8, 14, 120, '#000000', 0.6); ctx.restore();
  RR(-90, -70, 180, 140, 40); ctx.fillStyle = COL.pink; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = '#0A0A12'; ctx.stroke();
  circ(-30, -10, 10); ctx.fillStyle = '#0A0A12'; ctx.fill(); circ(30, -10, 10); ctx.fill();
  ctx.beginPath(); ctx.arc(0, 10, 30, 0.2 * Math.PI, 0.8 * Math.PI); ctx.lineWidth = 7; ctx.stroke();
  ctx.restore();
}
function gasFlame(x, y, s, t) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalCompositeOperation = 'lighter';
  for (let i = -5; i <= 5; i++) { const h = 70 + 30 * Math.sin(t * 13 + i * 2); const bx = i * 44;
    ctx.beginPath(); ctx.moveTo(bx - 18, 0); ctx.quadraticCurveTo(bx - 8, -h * 0.6, bx + Math.sin(t * 9 + i) * 6, -h); ctx.quadraticCurveTo(bx + 8, -h * 0.6, bx + 18, 0); ctx.closePath();
    ctx.fillStyle = 'rgba(80,140,255,0.6)'; ctx.fill(); blob(bx, -h * 0.4, 40, '#FF9A3D', 0.3); }
  ctx.restore();
}

// ---------- scenes ----------
const GY = 1320;
function hookScene(lt, t, labels = true) {
  themeBg('orange', t, 3);
  cooktopSide(540, GY, t, { cool: labels ? 0.8 : 0.5, warm: 0.4 });
  panSide(540, GY, 1.0, t, { heat: 0.75, boil: 1, steam: 0.9 });
}
const SC = [];
// 1 Hook: boils water while the glass beside the pan stays cooler. How?
SC.push((lt, t) => {
  const tB = wt(1, 'boil'), tG = wt(1, 'glass'), tC = wt(1, 'cooler'), tH = wt(1, 'how');
  themeBg('orange', t, 3);
  const z = eo(prog(lt, 0, 0.8));
  ctx.save(); ctx.translate(540, 1200); ctx.scale(lerp(1.08, 1, z), lerp(1.08, 1, z)); ctx.translate(-540, -1200);
  cooktopSide(540, GY, t, { cool: prog(t, tC - 0.3, tC + 0.2), warm: 0.35 });
  panSide(540, GY, 1.0, t, { heat: 0.75, boil: lerp(0.4, 1, prog(t, tB - 0.2, tB + 0.6)), steam: lerp(0.3, 1, prog(t, tB - 0.2, tB + 0.8)) });
  ctx.restore();
  sticker('BOILING!', 540, 760, -5, COL.orange, '#0A0A12', prog(t, tB - 0.1, tB + 0.2), 62, '♨️');
  label('GLASS: MUCH COOLER', 140, GY + 18, 120, 1620, prog(t, tG - 0.1, tG + 0.5), COL.cyan, 'left');
  stamp('HOW?', 820, 1720, -8, COL.yellow, prog(t, tH - 0.1, tH + 0.2), 100);
});
// 2 Turn it on: nothing glows. Put a pan on top: the pan gets hot, fast
SC.push((lt, t) => {
  themeBg('dark', t, 7);
  const tN = wt(2, 'nothing'), tP = wt(2, 'pan'), tHo = wt(2, 'hot'), tF = wt(2, 'fast');
  const drop = eo(prog(t, tP - 0.3, tP + 0.25)), hot = prog(t, tHo - 0.4, tF + 0.4);
  cooktopSide(540, GY, t, {});
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; circ(880, GY + 120, 10); ctx.fillStyle = COL.red; ctx.fill(); ctx.restore();
  if (drop > 0) panSide(540, lerp(760, GY, drop), 1.0, t, { heat: hot, boil: hot * 0.6, steam: hot * 0.6 });
  sticker('NOTHING GLOWS', 540, 980, -4, COL.pink, '#FFFFFF', prog(t, tN - 0.1, tN + 0.2) * (1 - prog(t, tP - 0.5, tP - 0.2)), 60, '🤷');
  stamp('HOT, FAST!', 540, 1700, -6, COL.orange, prog(t, tF - 0.15, tF + 0.15), 96);
});
// 3 What's hiding under the glass?
SC.push(T.question({ theme: 'blue', seed: 9, prop: (x, y, s, t) => cooktopTop(x, y, s * 0.42, t, { on: true }), x: 330, y: 1400, s: 1,
  qAt: { beat: 3, word: 'hiding', off: -0.2 }, qx: 720, qy: 980, emojis: [{ e: '🔍', at: { beat: 3, word: 'glass' }, x: 870, y: 1650, size: 150 }] }));
// 4 A flat coil of copper wire; electricity rushes back and forth, tens of thousands of times a second
SC.push((lt, t) => {
  bg('#03303A', '#010B10'); grid('#3EE7FF', 0.07, 90, t);
  const tCo = wt(4, 'coil'), tCu = wt(4, 'copper'), tBa = wt(4, 'back'), tTh = wt(4, 'thousands');
  cooktopTop(540, 1200, 1.0, t, { xray: prog(t, tCo - 0.5, tCo + 0.3), current: prog(t, tBa - 0.3, tBa + 0.2) });
  label('COPPER COIL', 540 + 200, 1200 - 120, 1040, 760, prog(t, tCu - 0.1, tCu + 0.4), COL.orange, 'right');
  sticker('BACK AND FORTH', 540, 1700, -4, COL.yellow, '#0A0A12', prog(t, tBa - 0.1, tBa + 0.2) * (t < tTh - 0.2 ? 1 : 0), 56, '↔️');
  sticker('20,000+ TIMES A SECOND', 540, 1700, 3, COL.green, '#0A0A12', prog(t, tTh - 0.1, tTh + 0.2), 50, '⚡');
});
// 5 That makes a magnetic field that keeps flipping
SC.push((lt, t) => {
  themeBg('dark', t, 11);
  const tM = wt(5, 'magnetic'), tF = wt(5, 'flipping');
  cooktopSide(540, GY, t, { coil: 1, current: 1, field: prog(t, tM - 0.3, tM + 0.4) });
  label('MAGNETIC FIELD', 540 + 160, GY + 90 - 194, 1040, 760, prog(t, tM - 0.05, tM + 0.4), FIELD, 'right');
  label('COIL', 540 - 216, GY + 90, 120, 1700, prog(lt, 0.1, 0.5), COL.orange, 'left');
  sticker('FLIP! FLIP! FLIP!', 640, 1700, 4, COL.cyan, '#0A0A12', prog(t, tF - 0.1, tF + 0.2), 50, '');
});
// 6 Twist: a magnetic field isn't heat... so why does the pan get hot?
SC.push(T.statement({ theme: 'red', seed: 71, lines: ['A FIELD', "ISN'T HEAT"], at: { beat: 6, word: 'isn\'t', off: -0.2 }, prop: '🤔', propY: 1600, s: 0.6,
  stamp: { text: 'SO WHY IS IT HOT?', at: { beat: 6, word: 'hot' , off: -0.3 }, y: 760, color: COL.orange, size: 64 } }));
// 7 The flipping field stirs up swirling currents in the iron; they heat it up
SC.push((lt, t) => {
  themeBg('dark', t, 13);
  const tI = wt(7, 'iron'), tS = wt(7, 'swirling'), tP = wt(7, 'push'), tH = wt(7, 'heat');
  const gy = 1060;
  cooktopSide(540, gy, t, { coil: 1, current: 1, field: 1 });
  panSide(540, gy, 0.9, t, { heat: prog(t, tH - 0.4, tH + 0.6), boil: 0.2 * prog(t, tH, tH + 1) });
  label('IRON PAN', 540 - 200, gy - 60, 120, 760, prog(t, tI - 0.1, tI + 0.4), '#DDE3EC', 'left');
  const mp = eob(prog(t, tS - 0.4, tS + 0.1));
  if (mp > 0) {
    ctx.save(); ctx.globalAlpha = clamp(mp); ctx.strokeStyle = 'rgba(255,255,255,0.5)'; ctx.lineWidth = 4; ctx.setLineDash([10, 10]);
    ctx.beginPath(); ctx.moveTo(540, gy - 10); ctx.lineTo(540, 1370); ctx.stroke(); ctx.restore();
    panBottom(540, 1560, 190 * mp, t, { eddy: prog(t, tS - 0.2, tS + 0.3), heat: prog(t, tH - 0.4, tH + 0.6) });
    label('SWIRLING CURRENTS', 540 + 130, 1560 - 90, 1040, 1300, prog(t, tS + 0.1, tS + 0.6), COL.orange, 'right');
  }
  stamp('HEAT!', 860, 1780, -6, COL.red, prog(t, tH - 0.1, tH + 0.2), 80);
});
// 8 The pan itself is the heater; the glass only warms from the hot pan, so it can still be hot after cooking
SC.push((lt, t) => {
  themeBg('orange', t, 17);
  const tIt = wt(8, 'itself'), tHe = wt(8, 'heater'), tWa = wt(8, 'warms'), tSt = wt(8, 'still');
  cooktopSide(540, GY, t, { warm: prog(t, tWa - 0.3, tWa + 0.4), cool: 0.6 });
  panSide(540, GY, 1.0, t, { heat: 1, boil: 1, steam: 1 });
  sticker('THE PAN IS THE HEATER', 540, 760, -4, COL.orange, '#0A0A12', prog(t, tHe - 0.1, tHe + 0.2), 50, '🔥');
  label('WARMED BY THE PAN', 540 + 120, GY + 20, 1040, 1560, prog(t, tWa - 0.1, tWa + 0.4), COL.orange, 'right');
  sticker('CAN STILL BE HOT!', 540, 1720, 3, COL.red, '#FFFFFF', prog(t, tSt - 0.1, tSt + 0.2), 54, '⚠️');
});
// 9 The heat starts in the pan, little is wasted: it can boil water faster than gas
SC.push((lt, t) => {
  themeBg('pink', t, 31);
  const tS = wt(9, 'starts'), tW = wt(9, 'wasted'), tF = wt(9, 'faster');
  [[300, 'INDUCTION', COL.green, 0, tS], [780, 'GAS', COL.orange, 1, tS + 0.5]].forEach(([x, title, col, kind, ta]) => {
    const pq = prog(t, ta - 0.3, ta + 0.1); if (pq <= 0) return;
    const p = eob(pq);
    ctx.save(); ctx.translate(x, 1150); ctx.scale(p, p);
    RR(-230, -330, 460, 660, 40); ctx.fillStyle = 'rgba(10,10,20,0.8)'; ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = col; ctx.stroke();
    ctx.save(); RR(-230, -330, 460, 660, 40); ctx.clip();
    if (kind === 0) { RR(-200, 82, 400, 20, 6); ctx.fillStyle = '#05060A'; ctx.fill(); panSide(0, 80, 0.62, t, { heat: 0.9, boil: 1, steam: 0.9 }); }
    else { gasFlame(0, 100, 0.9, t); panSide(0, 30, 0.62, t, { heat: 0.4, boil: 0.5, steam: 0.4 });
      const wp = prog(t, tW - 0.3, tW + 0.3); if (wp > 0) [-1, 1].forEach(d => arrowAnno(d * 150, 20, d * 215, -120, wp, COL.orange)); }
    ctx.restore();
    txt(title, 0, 250, 62, col, { stroke: 12 });
    ctx.restore();
  });
  sticker('LESS HEAT WASTED', 540, 700, -4, COL.green, '#0A0A12', prog(t, tW - 0.1, tW + 0.2), 54, '');
  emoji('🏆', 300, 890, 140, prog(t, tF - 0.1, tF + 0.2), -8);
  stamp('FASTER THAN GAS!', 540, 1700, -5, COL.yellow, prog(t, tF - 0.1, tF + 0.2), 72);
});
// 10 Test your pans: a fridge magnet sticks = it works; plain aluminium pans won't
SC.push((lt, t) => {
  themeBg('teal', t, 35);
  const tT = wt(10, 'test'), tM = wt(10, 'magnet'), tSt = wt(10, 'sticks'), tWo = wt(10, 'won\'t');
  panBottom(300, 1150, 220, t, {});
  txt('IRON / STEEL', 300, 1430, 44, '#FFFFFF', { stroke: 10 });
  const mi = eo(prog(t, tM - 0.3, tSt + 0.1));
  fridgeMagnet(lerp(-200, 300, mi), 1150, 1.0, lerp(-30, 0, mi));
  if (t > tSt + 0.1) { emoji('✅', 450, 960, 120, prog(t, tSt + 0.1, tSt + 0.35), 8); ctx.save(); ctx.globalCompositeOperation = 'lighter'; blob(300, 1150, 180, COL.green, 0.3 * clamp(1 - (t - tSt - 0.1) / 0.6)); ctx.restore(); }
  const ap = prog(t, tWo - 1.2, tWo - 0.8);
  if (ap > 0) {
    ctx.save(); ctx.globalAlpha = ap; panBottom(790, 1150, 220, t, { alu: true }); ctx.restore();
    txt('ALUMINIUM', 790, 1430, 44, '#FFFFFF', { stroke: 10 });
    const mi2 = eo(prog(t, tWo - 1.0, tWo - 0.5)), fall = prog(t, tWo - 0.5, tWo + 0.5);
    if (mi2 > 0) fridgeMagnet(lerp(1250, 790, mi2) + 30 * fall, 1150 + 560 * fall * fall, 1.0, lerp(30, 0, mi2) + 50 * fall);
    emoji('❌', 940, 960, 120, prog(t, tWo - 0.1, tWo + 0.15), -8);
  }
  sticker('THE MAGNET TEST', 540, 760, -4, COL.pink, '#FFFFFF', prog(t, tT - 0.1, tT + 0.2), 58, '🧲');
  sticker('IT WORKS!', 300, 1600, -6, COL.green, '#0A0A12', prog(t, tSt + 0.2, tSt + 0.5) * (t < tWo - 1.3 ? 1 : 0), 54, '');
});
// 11 CTA
SC.push(T.cta(11, 119));
// 12 Closer -> loops into the hook
SC.push((lt, t) => {
  hookScene(lt, t, true);
  label('COOL GLASS', 140, GY + 18, 120, 1620, prog(t, wt(12, 'cool') - 0.1, wt(12, 'cool') + 0.4), COL.cyan, 'left');
  sticker('BOILING!', 540, 760, -5, COL.orange, '#0A0A12', prog(t, wt(12, 'boiling') - 0.1, wt(12, 'boiling') + 0.2), 62, '♨️');
});

function CUTS(idx) {
  if (idx === 6) return [wt(7, 'as') - 0.12];
  if (idx === 7) return [wt(8, 'the', 2) - 0.12];
  return [];
}
function IMPACTS() { return [[wt(1, 'how'), 12], [wt(2, 'fast'), 12], [wt(6, 'isn\'t'), 14], [wt(7, 'heat'), 14], [wt(9, 'faster'), 12]]; }
