// Day 1 Short 2: why your screen goes dark at your ear (proximity sensor)

function cheek(x, y, r, flatX, p = 1) {
  // a big cheek pressing against glass from the right; flattened left of flatX
  if (p <= 0) return;
  ctx.save(); ctx.globalAlpha = p;
  ctx.beginPath(); ctx.rect(flatX, y - r - 20, W, 2 * r + 40); ctx.clip();
  const g = ctx.createRadialGradient(x - r * 0.3, y - r * 0.3, r * 0.1, x, y, r); g.addColorStop(0, SKIN.light); g.addColorStop(0.7, SKIN.base); g.addColorStop(1, SKIN.shade);
  circ(x, y, r); ctx.fillStyle = g; ctx.fill();
  blob(x - r * 0.25, y + r * 0.1, r * 0.55, SKIN.blush, 0.35);
  ctx.save(); circ(x, y, r); ctx.clip();
  ctx.beginPath(); ctx.moveTo(x - r * 1.1, y - r * 0.55); ctx.quadraticCurveTo(x - r * 0.2, y - r * 0.85, x + r * 1.1, y - r * 0.35); ctx.lineTo(x + r * 1.1, y - r * 1.2); ctx.lineTo(x - r * 1.1, y - r * 1.2); ctx.closePath(); ctx.fillStyle = '#1B1024'; ctx.fill();
  ctx.restore();
  ctx.beginPath(); ctx.ellipse(x + r * 0.22, y - r * 0.02, r * 0.17, r * 0.28, 0.15, 0, Math.PI * 2); ctx.fillStyle = SKIN.base; ctx.fill(); ctx.strokeStyle = SKIN.shade; ctx.lineWidth = 6; ctx.stroke();
  ctx.beginPath(); ctx.ellipse(x + r * 0.24, y, r * 0.08, r * 0.16, 0.15, 0, Math.PI * 2); ctx.fillStyle = SKIN.shade; ctx.fill();
  ctx.restore();
  // contact patch
  const dx = x - flatX;
  if (dx < r) { const hh = Math.sqrt(r * r - dx * dx); ctx.save(); ctx.globalAlpha = 0.55 * p; RR(flatX - 6, y - hh, 14, 2 * hh, 7); ctx.fillStyle = SKIN.shade; ctx.fill(); ctx.restore(); }
}

function catchBall(a, b, t, speed = 1.7, arc = 130, alpha = 1) {
  // a glowing ball of light thrown back and forth between a and b
  const pos = u => { const k = u % 2, q = k < 1 ? k : 2 - k, e = eio(q); return [lerp(a[0], b[0], e), lerp(a[1], b[1], e) - Math.sin(Math.PI * e) * arc]; };
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (let i = 8; i >= 0; i--) { const [px, py] = pos(t * speed - i * 0.025); blob(px, py, 70 - i * 5, COL.magenta, (0.5 - i * 0.05) * alpha); }
  const [px, py] = pos(t * speed); blob(px, py, 40, '#FFFFFF', 0.9 * alpha);
  ctx.restore();
  return pos(t * speed);
}

// hook / closer composition: face + phone at the ear + ball of light going back and forth
function catchComp(t, o = {}) {
  backdrop('#2A0B4F', '#07030F', '#FF2DAA', '#3D5BFF', t, o.seed || 1, [COL.pink, COL.cyan, COL.purple]);
  const f = { x: 330, y: 1210, s: 1.05, t, look: 0.9, surprise: o.surprise || 0 };
  face(f);
  const ear = faceEar(f, 1);
  const ph = { x: 0, y: 0, s: 0.9, turn: 0.62, t, ir: 0.6 + 0.4 * Math.sin(t * 14) };
  const geo = phoneGeom(ph);
  ph.x = ear[0] + 150 - geo.L * ph.s; ph.y = ear[1] - 80 + (PH.h / 2) * ph.s;
  callPhone(ph);
  const e = phoneSensor(ph, 'e');
  const skin = [ear[0] + 30, ear[1] - 10];
  return { f, ph, e, skin, ear };
}

const SC = [];
// 1 Hook
SC.push((lt, t) => {
  const tS = wt(1, 'secret'), tF = wt(1, 'face');
  const z = 1 + 0.1 * eo(prog(t, tS - 0.1, tS + 0.4));
  ctx.save(); ctx.translate(560, 1150); ctx.scale(z, z); ctx.translate(-560, -1150);
  const c = catchComp(t, { surprise: prog(t, tF - 0.1, tF + 0.2) });
  catchBall(c.e, c.skin, t, 1.6, 110);
  ctx.restore();
  sticker('SECRET GAME', 540, 700, -5, COL.yellow, '#0A0A12', prog(t, tS - 0.05, tS + 0.3), 62, '🤫');
  circleAnno(c.skin[0] - 20, c.skin[1] + 20, 120, 150, prog(t, tF - 0.05, tF + 0.4), COL.cyan);
  emoji('😮', 150, 1650, 150, prog(t, tF + 0.1, tF + 0.4), -8);
});

// 2 Moment: phone to the ear, screen goes black; then cheek on the glass
SC.push((lt, t) => {
  const tE = wt(2, 'ear'), tB = wt(2, 'black'), tY = wt(2, 'your', 1), tSq = wt(2, 'squashes'), tN = wt(2, 'nothing'), tP = wt(2, 'pressed');
  if (t < tY - 0.3) {
    backdrop('#123A6B', '#040A18', '#3EE7FF', '#9B5CFF', t, 5, [COL.cyan, COL.purple]);
    const f = { x: 300, y: 1270, s: 0.96, t, look: 0.8 };
    face(f);
    const ear = faceEar(f, 1);
    const mv = eio(prog(t, tE - 0.7, tE + 0.5));
    const ph = { x: 0, y: 0, s: lerp(0.95, 0.8, mv), turn: lerp(0, 0.55, mv), t, screen: t < tB ? 1 : 0, rot: lerp(8, 0, mv) };
    const geo = phoneGeom(ph);
    ph.x = lerp(700, ear[0] + 70 - geo.L * ph.s, mv); ph.y = lerp(1250, ear[1] - 70 + (PH.h / 2) * ph.s, mv);
    callPhone(ph);
    if (t >= tB) { const p = prog(t, tB, tB + 0.25); ctx.save(); ctx.globalCompositeOperation = 'lighter'; blob(ph.x, ph.y - 200, 300, '#FFFFFF', 0.4 * (1 - p)); ctx.restore(); }
    stamp('SCREEN OFF', 720, 900, -7, COL.pink, prog(t, tB - 0.05, tB + 0.3), 80);
    emoji('📞', 880, 760, 120, prog(t, 4.35, 4.7), -12);
  } else {
    backdrop('#3A1206', '#0D0402', '#FF9A3D', '#FF4FA8', t, 7, [COL.orange, COL.pink]);
    const ph = { x: 470, y: 1230, s: 1.22, t, screen: 0.06, grid: 0 };
    callPhone(ph);
    const glassR = ph.x + (PH.w / 2 - 14) * ph.s;
    const cp = eo(prog(t, tY - 0.2, tSq + 0.1));
    const cx = lerp(1500, glassR + 330 - 70, cp);
    cheek(cx, 1180, 360, Math.min(cx - 360 + 2, glassR - 70), 1);
    const contact = cx - 360 < glassR;
    const flat = glassR - 70;
    // touch rings blocked
    [[1040, 0], [1180, 0.18], [1320, 0.36]].forEach(([yy, d], i) => {
      const p = prog(t, tSq + d, tSq + d + 0.35);
      if (!contact || p <= 0) return;
      ctx.save(); ctx.strokeStyle = rgba(COL.cyan, 1 - p * 0.5); ctx.lineWidth = 8; circ(flat - 30, yy, 30 + 50 * p); ctx.stroke(); ctx.restore();
      const xp = prog(t, tN - 0.1 + i * 0.08, tN + 0.15 + i * 0.08);
      if (xp > 0) emoji('❌', flat - 30, yy, 80, xp);
    });
    stamp('0 TAPS', 540, 1790, -6, COL.yellow, prog(t, tP - 0.1, tP + 0.25), 96);
  }
});

// 3 Question
SC.push((lt, t) => {
  backdrop('#06144A', '#020617', '#3D7BFF', '#9B5CFF', t, 9, [COL.cyan, COL.blue]);
  const f = { x: 250, y: 1500, s: 0.62, t, look: 1, surprise: 0.6 };
  face(f);
  const ph = { x: 800, y: 1150, s: 0.62, rot: 10, t };
  callPhone(ph);
  const e = phoneSensor(ph, 'e');
  ctx.save(); ctx.setLineDash([6, 26]); ctx.lineDashOffset = -t * 80; ctx.lineCap = 'round'; ctx.strokeStyle = 'rgba(255,255,255,0.7)'; ctx.lineWidth = 8;
  ctx.beginPath(); ctx.moveTo(e[0], e[1]); ctx.quadraticCurveTo(560, 760, f.x + 150, f.y - 150); ctx.stroke(); ctx.restore();
  const qp = eob(prog(lt, 0.05, 0.45));
  ctx.save(); ctx.translate(540, 1080); ctx.rotate(Math.sin(t * 4) * 0.08); ctx.scale(qp, qp);
  ctx.globalCompositeOperation = 'lighter'; blob(0, 0, 260, COL.yellow, 0.35); ctx.globalCompositeOperation = 'source-over';
  txt('?', 0, 20, 330, COL.yellow, { stroke: 18 }); ctx.restore();
  emoji('🤔', 880, 1640, 150, prog(t, wt(3, 'there') - 0.2, wt(3, 'there') + 0.2), 8);
});

// 4 Inside: the top of the phone, x-ray, then the sensor close-up
SC.push((lt, t) => {
  const tTop = wt(4, 'top'), tHid = wt(4, 'hiding'), tSen = wt(4, 'sensor'), tWith = wt(4, 'with'), tLi = wt(4, 'light'), tIR = wt(4, 'infrared');
  if (t < tWith - 0.3) {
    bg('#03303A', '#010B10'); grid('#3EE7FF', 0.07, 90, t); ctx.save(); ctx.globalCompositeOperation = 'lighter'; blob(540, 1100, 800, '#1FD1C2', 0.22); ctx.restore();
    const zz = eio(prog(t, tTop - 0.4, tTop + 0.4));
    const ph = { x: 540, y: lerp(1250, 1680, zz), s: lerp(0.95, 1.9, zz), t, xray: prog(t, tHid - 0.1, tHid + 0.5) };
    callPhone(ph);
    const xr = ph.xray;
    if (xr > 0 && xr < 1) { const top = ph.y - PH.h / 2 * ph.s, sy = lerp(top, top + 380, xr); ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rgba(COL.cyan, 0.6); ctx.fillRect(ph.x - 440, sy - 4, 880, 8); blob(ph.x, sy, 300, COL.cyan, 0.3); ctx.restore(); }
    const e = phoneSensor(ph, 'e'), d = phoneSensor(ph, 'd');
    circleAnno((e[0] + d[0]) / 2, (e[1] + d[1]) / 2, 150, 140, prog(t, tTop - 0.05, tTop + 0.4));
    label('PROXIMITY SENSOR', e[0] + 40, (e[1] + d[1]) / 2, 330, 640, prog(t, tSen - 0.1, tSen + 0.5), COL.cyan, 'left');
    emoji('👀', 860, 1500, 130, prog(t, tHid, tHid + 0.3), -8);
  } else {
    bg('#3A0640', '#0A010F'); ctx.save(); ctx.globalCompositeOperation = 'lighter'; blob(540, 1150, 900, '#FF3DF0', 0.22); ctx.restore();
    rays(380, 1150, t, '#FF3DF0', 0.07, 16);
    bokeh(t, [COL.pink, COL.purple], 14, 21);
    const irOn = t > tLi - 0.2 ? 0.75 + 0.25 * Math.sin(t * 12) : 0;
    sensorMacro(540, 1150, 1.08, irOn, 0, t);
    label('INFRARED LIGHT', 540 - 160 * 1.08, 1150 - 40, 120, 820, prog(t, tIR - 0.15, tIR + 0.45), COL.pink, 'left');
    sparks(540 - 160 * 1.08, 1150, tLi, t, '#FFD6FF', 24);
  }
});

// 5 Same light as the TV remote
SC.push((lt, t) => {
  backdrop('#2A0A3A', '#07020C', '#FF3DF0', '#3D5BFF', t, 33, [COL.pink, COL.purple]);
  const tSame = wt(5, 'same'), tInv = wt(5, 'invisible'), tRem = wt(5, 'remote');
  const r = { x: 250, y: 1350, rot: 28, s: 0.6 };
  remote({ ...r, led: 0.7 + 0.3 * Math.sin(t * 15) });
  const ph = { x: 830, y: 1330, s: 0.55, rot: -14, t, ir: 0.8 + 0.2 * Math.sin(t * 13) };
  callPhone(ph);
  const tip = remoteTip(r), e = phoneSensor(ph, 'e');
  const meet = [540, 930];
  pulses(tip[0], tip[1], meet[0] - 40, meet[1] + 40, t, { color: COL.magenta, stop: Math.min(1.01, prog(lt, 0, 0.6) * 1.2) });
  pulses(e[0], e[1], meet[0] + 40, meet[1] + 40, t + 0.2, { color: COL.magenta, stop: Math.min(1.01, prog(lt, 0.1, 0.7) * 1.2) });
  const ip = eob(prog(t, tSame - 0.15, tSame + 0.25));
  if (ip > 0) { ctx.save(); ctx.translate(meet[0], meet[1] - 40); ctx.scale(ip, ip); ctx.globalCompositeOperation = 'lighter'; blob(0, 0, 260, COL.magenta, 0.4); ctx.globalCompositeOperation = 'source-over'; txt('INFRARED', 0, 0, 84, COL.magenta, { stroke: 14 }); ctx.restore(); }
  sticker('SAME LIGHT!', 540, 1700, -4, COL.yellow, '#0A0A12', prog(t, tSame + 0.1, tSame + 0.4), 64, '');
  emoji('🙈', 540, 1110, 140, prog(t, tInv - 0.05, tInv + 0.3), 6);
  circleAnno(tip[0], tip[1] + 20, 110, 90, prog(t, tRem - 0.1, tRem + 0.35));
});

// 6 Nothing near: the light flies away
SC.push((lt, t) => {
  bg('#0B1240', '#02030C'); grid('#3D7BFF', 0.06, 120, t * 0.3);
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; blob(300, 1100, 700, '#3D7BFF', 0.18); ctx.restore();
  const tN = wt(6, 'nothing\'s'), tFl = wt(6, 'flies'), tNe = wt(6, 'never');
  const ph = { x: 0, y: 0, s: 1.0, turn: 0.8, t, ir: 0.8 + 0.2 * Math.sin(t * 16) };
  const geo = phoneGeom(ph); ph.x = 830 - geo.L; ph.y = 1560;
  callPhone(ph);
  const e = phoneSensor(ph, 'e'), d = phoneSensor(ph, 'd');
  photonPath([[e[0] - 6, e[1]], [-120, e[1] - 160]], t, { reach: prog(t, tFl - 0.6, tFl + 0.6), speed: 1100, spacing: 80 });
  label('LIGHT OUT', e[0] - 10, e[1], 580, 760, prog(t, tN - 0.1, tN + 0.5), COL.pink, 'right');
  label('DETECTOR', d[0] - 10, d[1], 600, 1560, prog(t, tNe - 0.2, tNe + 0.4), '#9AA3B8', 'right');
  sticker('NOTHING NEAR', 360, 1380, -6, COL.orange, '#0A0A12', prog(t, tN - 0.05, tN + 0.3), 56);
  stamp('NEVER COMES BACK', 500, 1790, 4, COL.pink, prog(t, tNe - 0.1, tNe + 0.3), 64);
  emoji('💨', 170, 900, 140, prog(t, tFl + 0.2, tFl + 0.5), -10);
});

// 7 Ear close: the light bounces back into the detector
function bounceComp(t, faceIn, gap, o = {}) {
  const f = { x: lerp(-500, 230, faceIn), y: 1120, s: 1.25, t, look: 1 };
  face(f);
  const ear = faceEar(f, 1);
  const ph = { x: 0, y: 0, s: 1.0, turn: 0.8, t, ir: 0.8 + 0.2 * Math.sin(t * 16), det: o.det || 0 };
  const geo = phoneGeom(ph); ph.x = ear[0] + gap - geo.L; ph.y = ear[1] - 20 + PH.h / 2 - 40;
  if (o.phoneX !== undefined) ph.x += o.phoneX;
  callPhone(ph);
  return { f, ear, ph, e: phoneSensor(ph, 'e'), d: phoneSensor(ph, 'd') };
}
SC.push((lt, t) => {
  backdrop('#063A3A', '#010A0A', '#1FD1C2', '#3D7BFF', t, 61, [COL.cyan, COL.green]);
  const tBr = wt(7, 'bring'), tCl = wt(7, 'close'), tBo = wt(7, 'bounces'), tSk = wt(7, 'skin'), tDe = wt(7, 'detector');
  const fin = eo(prog(t, tBr - 0.2, tCl + 0.2));
  const det = t > tBo + 0.6 ? 0.7 + 0.3 * Math.sin(t * 16) : 0;
  const c = bounceComp(t, fin, 290, { det });
  const hit = [c.ear[0] + 40, (c.e[1] + c.d[1]) / 2];
  if (fin < 0.98) photonPath([[c.e[0] - 6, c.e[1]], [-120, c.e[1] - 120]], t, { reach: 1, speed: 1100, spacing: 80 });
  else {
    const rp = prog(t, tBo - 0.5, tSk + 0.3);
    photonPath([[c.e[0] - 6, c.e[1]], hit, [c.d[0] - 6, c.d[1]]], t, { reach: 0.5 + 0.5 * rp, speed: 700, spacing: 60 });
  }
  sparks(hit[0], hit[1], tBo, t, '#FFD6FF', 20);
  circleAnno(hit[0] - 10, hit[1], 90, 110, prog(t, tSk - 0.1, tSk + 0.35), COL.yellow);
  label('DETECTOR', c.d[0] + 8, c.d[1], 560, 1560, prog(t, tDe - 0.2, tDe + 0.4), COL.cyan, 'left');
  sticker('BOUNCE!', 330, 1700, -8, COL.yellow, '#0A0A12', prog(t, tBo - 0.05, tBo + 0.3), 62, '🏓');
});

// 8 Decision: lots of light back = close, so touch turns off
SC.push((lt, t) => {
  const tLo = wt(8, 'lots'), tCl = wt(8, 'close'), tSo = wt(8, 'so'), tOff = wt(8, 'off'), tCh = wt(8, 'cheek'), tCant = wt(8, 'can\'t');
  if (t < tSo - 0.3) {
    bg('#031A12', '#010604'); ctx.save(); ctx.globalCompositeOperation = 'lighter'; blob(540, 1100, 800, '#5CFF8A', 0.18); ctx.restore();
    const sx = 90, sy = 760, sw = 900, sh = 560;
    RR(sx - 20, sy - 20, sw + 40, sh + 40, 34); ctx.fillStyle = '#0B1512'; ctx.fill(); ctx.strokeStyle = '#2A4A3E'; ctx.lineWidth = 4; ctx.stroke();
    RR(sx, sy, sw, sh, 20); ctx.fillStyle = '#031008'; ctx.fill();
    txt('LIGHT COMING BACK', sx + 40, sy + 70, 40, COL.green, { align: 'left', font: 'Plex', weight: 600 });
    const lvl = lerp(0.08, 0.93, eo(prog(t, tLo - 0.1, tCl + 0.1))) + 0.015 * Math.sin(t * 20);
    const bx = sx + 50, by = sy + 200, bw = sw - 100, bh = 120;
    RR(bx, by, bw, bh, 30); ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fill();
    let g = ctx.createLinearGradient(bx, 0, bx + bw, 0); g.addColorStop(0, COL.cyan); g.addColorStop(0.6, COL.yellow); g.addColorStop(1, COL.pink);
    RR(bx, by, bw * lvl, bh, 30); ctx.fillStyle = g; ctx.fill();
    const thx = bx + bw * 0.6; ctx.save(); ctx.setLineDash([14, 10]); ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(thx, by - 40); ctx.lineTo(thx, by + bh + 40); ctx.stroke(); ctx.restore();
    txt('FAR', bx + 20, by + bh + 90, 44, '#9AA3B8', { align: 'left', font: 'Plex', weight: 600 });
    txt('NEAR', bx + bw - 20, by + bh + 90, 44, lvl > 0.6 ? COL.pink : '#9AA3B8', { align: 'right', font: 'Plex', weight: 600 });
    txt(Math.round(lvl * 100) + '%', sx + sw - 40, sy + 72, 54, '#FFFFFF', { align: 'right', stroke: 8 });
    stamp('SOMETHING CLOSE!', 540, 1530, -5, COL.pink, prog(t, tCl - 0.1, tCl + 0.25), 70);
    emoji('📈', 860, 700, 120, prog(t, tLo, tLo + 0.3), 8);
  } else {
    backdrop('#2A0A30', '#08020A', '#FF4FA8', '#3EE7FF', t, 77, [COL.pink, COL.cyan]);
    const offp = prog(t, tOff - 0.1, tOff + 0.2);
    const ph = { x: 470, y: 1230, s: 1.2, t, screen: 1 - offp, grid: prog(lt, 0.0, 0.3), touchOff: offp };
    callPhone(ph);
    const glassR = ph.x + (PH.w / 2 - 14) * ph.s;
    const cp = eo(prog(t, tCh - 0.5, tCh + 0.1));
    const cx = lerp(1500, glassR + 330 - 70, cp);
    cheek(cx, 1230, 360, Math.min(cx - 360 + 2, glassR - 70), 1);
    stamp('TOUCH OFF', 470, 830, -6, COL.pink, prog(t, tOff - 0.05, tOff + 0.3), 84);
    const xp = prog(t, tCant - 0.1, tCant + 0.25);
    [[1100], [1260], [1420]].forEach(([yy], i) => { const p = prog(t, tCant - 0.15 + i * 0.07, tCant + 0.2 + i * 0.07); if (p > 0) emoji('🚫', glassR - 110, yy, 86, p); });
    emoji('😎', 860, 1700, 140, xp, -6);
  }
});

// 9 Payoff: pull away, bounce disappears, screen wakes
SC.push((lt, t) => {
  backdrop('#06301A', '#010A05', '#5CFF8A', '#3EE7FF', t, 71, [COL.green, COL.cyan]);
  const tAw = wt(9, 'away'), tDis = wt(9, 'disappears'), tWk = wt(9, 'wakes');
  const away = eio(prog(t, tAw - 0.5, tAw + 0.4));
  const turn = 1 - eio(prog(t, tWk - 0.45, tWk + 0.1));
  const f = { x: 230, y: 1120, s: 1.25, t, look: 1 };
  face(f);
  const ear = faceEar(f, 1);
  const ph = { x: 0, y: 0, s: lerp(1.0, 0.8, away), turn: 0.8 * turn, t, ir: turn > 0.3 ? 0.8 : 0, det: t < tDis ? 0.8 : 0, screen: 1 };
  const geo0 = phoneGeom({ turn: 0.8 });
  ph.x = lerp(ear[0] + 290 - geo0.L, 800, away); ph.y = lerp(ear[1] - 20 + PH.h / 2 - 40, 1330, away);
  callPhone(ph);
  const e = phoneSensor(ph, 'e'), d = phoneSensor(ph, 'd');
  if (turn > 0.5) {
    if (t < tDis - 0.2) { const hit = [ear[0] + 40, (e[1] + d[1]) / 2]; photonPath([[e[0] - 6, e[1]], hit, [d[0] - 6, d[1]]], t, { reach: 1, speed: 700, spacing: 60, alpha: 1 - away * 0.3 }); }
    else photonPath([[e[0] - 6, e[1]], [-140, e[1] - 260]], t, { reach: 1, speed: 1100, spacing: 80 });
  }
  stamp('NO BOUNCE', 380, 1650, -7, COL.pink, prog(t, tDis - 0.1, tDis + 0.25), 70, 1 - prog(t, tWk - 0.4, tWk - 0.1));
  const wp = prog(t, tWk + 0.05, tWk + 0.35);
  if (wp > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; blob(ph.x, ph.y, 500, '#FFFFFF', 0.35 * (1 - wp)); ctx.restore(); }
  sticker('SCREEN ON', 540, 1720, -4, COL.green, '#0A0A12', wp, 62, '✅');
  sparks(ph.x, ph.y - 200, tWk + 0.05, t, COL.green, 22);
});

// 10 Proof: cover the top with a finger
SC.push((lt, t) => {
  backdrop('#1C0838', '#05010B', '#9B5CFF', '#FF4FA8', t, 81, [COL.purple, COL.pink]);
  const tTry = wt(10, 'try'), tCov = wt(10, 'cover'), tFi = wt(10, 'finger'), tWa = wt(10, 'watch'), tDk = wt(10, 'dark');
  const ph = { x: 500, y: 1250, s: 1.0, t };
  const e = phoneSensor(ph, 'e'), d = phoneSensor(ph, 'd');
  const fp = eio(prog(t, tCov - 0.2, tFi + 0.1));
  const dark = prog(t, tDk - 0.25, tDk);
  ph.screen = 1 - dark;
  callPhone(ph);
  finger({ x: lerp(1150, (e[0] + d[0]) / 2 + 10, fp), y: lerp(1900, (e[1] + d[1]) / 2 - 60, fp), rot: lerp(-35, -28, fp), s: 1.0 });
  sticker('TRY IT!', 250, 700, -8, COL.yellow, '#0A0A12', prog(t, tTry - 0.05, tTry + 0.3), 64, '');
  circleAnno((e[0] + d[0]) / 2, (e[1] + d[1]) / 2, 140, 120, prog(t, tCov + 0.3, tCov + 0.7), COL.yellow);
  arrowAnno(880, 1600, ph.x + 120, ph.y + 80, prog(t, tWa - 0.1, tWa + 0.3), COL.cyan);
  emoji('🤯', 860, 1700, 170, prog(t, tDk, tDk + 0.3), 8);
});

// 11 Like + subscribe
SC.push(ctaScene(11, 101));

// 12 Closer: loops into the hook
SC.push((lt, t) => {
  const c = catchComp(t, { seed: 1 });
  catchBall(c.e, c.skin, t, 1.6, 110);
  sticker('GAME OF CATCH', 540, 1700, -4, COL.yellow, '#0A0A12', prog(t, wt(12, 'remember') - 0.05, wt(12, 'remember') + 0.3), 60, '🏓');
});

function CUTS(idx) {
  if (idx === 1) return [wt(2, 'your', 1) - 0.3];
  if (idx === 3) return [wt(4, 'with') - 0.3];
  if (idx === 7) return [wt(8, 'so') - 0.3];
  return [];
}
function IMPACTS() {
  return [[wt(1, 'secret'), 16], [wt(2, 'black'), 14], [wt(2, 'pressed'), 14], [wt(7, 'bounces'), 12], [wt(8, 'close'), 14], [wt(8, 'off'), 14], [wt(10, 'dark'), 12]];
}
