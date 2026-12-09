// Day 2 Short 1: Face ID sees your face in the dark (dot projector + infrared camera)

function darkRoom(a) { ctx.save(); ctx.fillStyle = `rgba(3,3,12,${a})`; ctx.fillRect(-100, -100, W + 200, H + 200); ctx.restore(); }
const ISL = { proj: [-58, -PH.h / 2 + 53], cam: [58, -PH.h / 2 + 53], flood: [-14, -PH.h / 2 + 53] };

function hookComp(t, o = {}) {
  bg('#0A0D24', '#02030A'); ctx.save(); ctx.globalCompositeOperation = 'lighter'; blob(760, 1300, 700, '#5A2AFF', 0.2); blob(200, 700, 600, '#FF2DAA', 0.1); ctx.restore();
  bokeh(t, [COL.purple, COL.pink], 10, o.seed || 3);
  const f = { x: 390, y: 1150, s: 1.0, t, look: 0.6 };
  face(f);
  darkRoom(0.5);
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; blob(f.x + 260, f.y + 120, 520, '#6A7BFF', 0.16); ctx.restore();
  const ph = { x: 890, y: 1500, s: 0.62, turn: 0.6, rot: -6, t, island: true, content: lockScreen({ scan: o.scan || 0, open: o.open || 0 }) };
  callPhone(ph);
  const src = phonePt(ph, ISL.proj[0], ISL.proj[1]);
  const vis = o.vis === undefined ? 1 : o.vis;
  sprayCone(src, f, (o.spray || 0) * vis, t);
  dotsDraw(faceDotPts(f, 1), o.spray || 0, vis, f.s);
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; blob(src[0], src[1], 60, COL.magenta, 0.7 * (o.spray || 0) * vis); ctx.restore();
  return { f, ph, src };
}

const SC = [];
// 1 Hook
SC.push((lt, t) => {
  const tSp = wt(1, 'sprayed'), tN = wt(1, '30000'), tSi = wt(1, 'single');
  const z = 1 + 0.08 * eo(prog(t, tSp - 0.1, tSp + 0.5));
  ctx.save(); ctx.translate(540, 1150); ctx.scale(z, z); ctx.translate(-540, -1150);
  hookComp(t, { spray: prog(t, tSp - 0.15, tSp + 0.9), vis: 1 - 0.85 * prog(t, tSi - 0.1, tSi + 0.3) });
  ctx.restore();
  sticker('30,000 DOTS', 540, 700, -5, COL.yellow, '#0A0A12', prog(t, tN - 0.05, tN + 0.3), 70, '');
  stamp('INVISIBLE!', 540, 1730, -6, COL.pink, prog(t, tSi - 0.05, tSi + 0.3), 96);
  emoji('👀', 170, 1560, 140, prog(t, tSi + 0.1, tSi + 0.4), -10);
});

// 2 Moment: lights off, unlock in the dark
function lamp(x, y, on) {
  ctx.strokeStyle = '#2A2440'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(x, -50); ctx.lineTo(x, y - 60); ctx.stroke();
  if (on > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; blob(x, y + 80, 900, '#FFC46B', 0.35 * on); blob(x, y + 20, 180, '#FFF3C4', 0.8 * on); ctx.restore(); }
  ctx.beginPath(); ctx.moveTo(x - 110, y + 20); ctx.lineTo(x + 110, y + 20); ctx.lineTo(x + 60, y - 70); ctx.lineTo(x - 60, y - 70); ctx.closePath();
  ctx.fillStyle = on > 0.5 ? '#FFB347' : '#3A2A44'; ctx.fill();
  circ(x, y + 24, 26); ctx.fillStyle = on > 0.5 ? '#FFF6D8' : '#4A4458'; ctx.fill();
}
SC.push((lt, t) => {
  const tOff = wt(2, 'off'), tPick = wt(2, 'pick'), tUn = wt(2, 'unlocks'), tIn = wt(2, 'instantly'), tDk = wt(2, 'darkness');
  const on = 1 - prog(t, tOff - 0.08, tOff + 0.02);
  bg(on > 0.5 ? '#4A2E7A' : '#0A0818', on > 0.5 ? '#1A0E33' : '#020107');
  ctx.save(); ctx.globalAlpha = 0.07 * (0.3 + on); ctx.fillStyle = '#FFFFFF'; for (let x = 0; x < W; x += 80) ctx.fillRect(x, 0, 3, H); ctx.restore();
  lamp(540, 700, on);
  const rise = eo(prog(t, tPick - 0.4, tPick + 0.5));
  const open = prog(t, tUn - 0.15, tUn + 0.15);
  const home = t > tIn - 0.05;
  const ph = { x: 540, y: lerp(2400, 1330, rise), s: 0.95, t, island: true, content: home ? homeScreen : lockScreen({ open, scan: prog(t, tUn - 0.6, tUn - 0.1) }) };
  if (rise > 0) {
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; blob(ph.x, ph.y - 200, 700, '#7A6BFF', 0.25 * (1 - on)); ctx.restore();
    callPhone(ph);
  }
  if (home) { const hp = prog(t, tIn - 0.05, tIn + 0.3); ctx.save(); ctx.globalCompositeOperation = 'lighter'; blob(ph.x, ph.y, 600, '#FFFFFF', 0.3 * (1 - hp)); ctx.restore(); }
  sticker('UNLOCKED', 540, 1820 - 100, -4, COL.green, '#0A0A12', prog(t, tIn - 0.05, tIn + 0.25), 64, '🔓');
  emoji('💡', 860, 820, 130, prog(lt, 0.0, 0.25) * (on > 0.5 ? 1 : 0), 8);
  const dk = prog(t, tDk - 0.2, tDk + 0.2);
  if (dk > 0) { ctx.save(); const g = ctx.createRadialGradient(540, 1300, 300, 540, 1300, 1100); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, `rgba(0,0,0,${0.75 * dk})`); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); }
  emoji('🌙', 220, 760, 140, dk, -12);
});

// 3 Question: normal cameras need light
SC.push((lt, t) => {
  backdrop('#06144A', '#020617', '#3D7BFF', '#9B5CFF', t, 9, [COL.cyan, COL.blue]);
  const tCam = wt(3, 'cameras'), tLi = wt(3, 'light'), tSo = wt(3, 'so'), tSee = wt(3, 'see');
  emoji('📷', 330, 760, 150, prog(t, tCam - 0.15, tCam + 0.15), -6);
  txt('+', 540, 760, 90, '#FFFFFF', { stroke: 12 });
  const sunGone = prog(t, tSo - 0.1, tSo + 0.2);
  emoji('☀️', 750, 760, 150, prog(t, tLi - 0.15, tLi + 0.15) * (1 - sunGone));
  if (sunGone > 0) emoji('🌑', 750, 760, 150, sunGone);
  const vx = 540, vy = 1270, vw = 760, vh = 760;
  RR(vx - vw / 2, vy - vh / 2, vw, vh, 30); ctx.fillStyle = '#05050A'; ctx.fill();
  ctx.save(); RR(vx - vw / 2, vy - vh / 2, vw, vh, 30); ctx.clip();
  for (let i = 0; i < 260; i++) { const nx = vx - vw / 2 + hash(i + Math.floor(t * 24) * 0.37) * vw, ny = vy - vh / 2 + hash(i * 3.3 + Math.floor(t * 24)) * vh; ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fillRect(nx, ny, 4, 4); }
  if (sunGone < 1) { ctx.globalAlpha = 1 - sunGone; face({ x: vx, y: vy + 40, s: 0.7, t, look: 0 }); ctx.globalAlpha = 1; }
  ctx.restore();
  ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 10; ctx.lineCap = 'round';
  [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => { const cx = vx + a * (vw / 2 - 30), cy = vy + b * (vh / 2 - 30); ctx.beginPath(); ctx.moveTo(cx, cy - b * 70); ctx.lineTo(cx, cy); ctx.lineTo(cx - a * 70, cy); ctx.stroke(); });
  txt('● REC', vx - vw / 2 + 110, vy - vh / 2 + 70, 34, COL.red, { font: 'Plex', weight: 600 });
  if (sunGone > 0.5) txt('TOO DARK', vx, vy - 230, 56, 'rgba(255,255,255,0.55)', { font: 'Plex', weight: 600 });
  const qp = eob(prog(t, tSee - 0.25, tSee + 0.15));
  if (qp > 0) { ctx.save(); ctx.translate(vx, vy + 40); ctx.rotate(Math.sin(t * 4) * 0.08); ctx.scale(qp, qp); ctx.globalCompositeOperation = 'lighter'; blob(0, 0, 260, COL.yellow, 0.35); ctx.globalCompositeOperation = 'source-over'; txt('?', 0, 20, 330, COL.yellow, { stroke: 18 }); ctx.restore(); }
});

// 4 Inside: the projector at the top, then spraying the dots
SC.push((lt, t) => {
  const tAb = wt(4, 'above'), tPr = wt(4, 'projector'), tEv = wt(4, 'every'), tSp = wt(4, 'sprays'), tN = wt(4, '30000'), tIR = wt(4, 'infrared');
  if (t < tEv - 0.3) {
    bg('#03303A', '#010B10'); grid('#3EE7FF', 0.07, 90, t); ctx.save(); ctx.globalCompositeOperation = 'lighter'; blob(540, 1100, 800, '#1FD1C2', 0.22); ctx.restore();
    const zz = eio(prog(t, tAb - 0.3, tAb + 0.6));
    const ph = { x: 540, y: lerp(1250, 1700, zz), s: lerp(0.95, 2.0, zz), t, island: true, content: lockScreen({}) };
    callPhone(ph);
    const xr = prog(t, tPr - 0.9, tPr - 0.3);
    const P = n => phonePt(ph, ISL[n][0], ISL[n][1]);
    if (xr > 0) {
      ctx.save(); ctx.globalAlpha = xr;
      const pr = P('proj'), cm = P('cam'), fl = P('flood');
      ctx.globalCompositeOperation = 'lighter'; blob(pr[0], pr[1], 120, COL.magenta, 0.7 * (0.7 + 0.3 * Math.sin(t * 14))); blob(cm[0], cm[1], 100, COL.cyan, 0.5); ctx.globalCompositeOperation = 'source-over';
      circ(pr[0], pr[1], 16 * ph.s); ctx.fillStyle = '#5A1450'; ctx.fill(); ctx.strokeStyle = '#FF8AE6'; ctx.lineWidth = 4; ctx.stroke();
      circ(cm[0], cm[1], 16 * ph.s); ctx.fillStyle = '#0D2F38'; ctx.fill(); ctx.strokeStyle = '#8AF2FF'; ctx.lineWidth = 4; ctx.stroke();
      circ(fl[0], fl[1], 9 * ph.s); ctx.fillStyle = '#3A3A48'; ctx.fill();
      ctx.restore();
    }
    const pr = P('proj');
    circleAnno(pr[0], pr[1], 110, 90, prog(t, tPr - 0.2, tPr + 0.25));
    label('DOT PROJECTOR', pr[0], pr[1] - 30, 200, 680, prog(t, tPr - 0.1, tPr + 0.45), COL.pink, 'left');
  } else {
    backdrop('#1A0630', '#05010B', '#FF2DAA', '#5A2AFF', t, 41, [COL.pink, COL.purple]);
    const f = { x: 390, y: 1180, s: 1.0, t, look: 0.6 };
    face(f);
    darkRoom(0.3);
    const ph = { x: 890, y: 1530, s: 0.62, turn: 0.6, rot: -6, t, island: true, content: lockScreen({ scan: 0.5 + 0.5 * Math.sin(t * 6) }) };
    callPhone(ph);
    const src = phonePt(ph, ISL.proj[0], ISL.proj[1]);
    const sp = prog(t, tSp - 0.3, tSp + 1.2);
    sprayCone(src, f, sp, t);
    dotsDraw(faceDotPts(f, 1), sp, 1, f.s);
    const cnt = Math.floor(lerp(0, 30000, eo(prog(t, tSp - 0.2, tN + 0.5))) / 100) * 100;
    if (t > tSp - 0.3) sticker(cnt.toLocaleString('en-US') + '+ DOTS', 540, 700, -4, COL.yellow, '#0A0A12', 1, 64, '');
    const ip = eob(prog(t, tIR - 0.15, tIR + 0.25));
    if (ip > 0) { ctx.save(); ctx.translate(800, 1000); ctx.rotate(-0.12); ctx.scale(ip, ip); ctx.globalCompositeOperation = 'lighter'; blob(0, 0, 240, COL.magenta, 0.4); ctx.globalCompositeOperation = 'source-over'; txt('INFRARED', 0, 0, 70, COL.magenta, { stroke: 12 }); ctx.restore(); }
  }
});

// 5 Twist: just dots
SC.push((lt, t) => {
  backdrop('#2A0A4A', '#090212', '#FF4FA8', '#9B5CFF', t, 51, [COL.pink, COL.purple]);
  const tJu = wt(5, 'just'), tDo = wt(5, 'dots', 1);
  ctx.save(); ctx.translate(540, 1150); ctx.rotate(Math.sin(t * 0.8) * 0.06); ctx.translate(-540, -1150);
  const pts = gridPts(170, 800, 740, 700, 34).map(([x, y, i]) => [x, y + Math.sin(x * 0.01 + t * 2) * 14, i]);
  dotsDraw(pts, eo(prog(lt, 0, 0.5)), 1, 1.1);
  ctx.restore();
  emoji('🤷', 540, 1150, 220, prog(t, tJu - 0.2, tJu + 0.15));
  sticker('JUST DOTS?', 540, 1700, -5, COL.yellow, '#0A0A12', prog(t, tDo - 0.15, tDo + 0.2), 64, '');
});

// 6 Clue: flat wall vs face
SC.push((lt, t) => {
  backdrop('#0B1240', '#02030C', '#3D7BFF', '#FF2DAA', t, 61, [COL.cyan, COL.pink]);
  const tFl = wt(6, 'flat'), tNe = wt(6, 'neat'), tFa = wt(6, 'face'), tBe = wt(6, 'bend'), tNo = wt(6, 'nose'), tCh = wt(6, 'cheeks'), tCn = wt(6, 'chin');
  const wp = eo(prog(t, tFl - 0.4, tFl + 0.1));
  if (wp > 0) {
    ctx.save(); ctx.globalAlpha = wp;
    RR(150, 640, 780, 420, 26); ctx.fillStyle = '#2A2F45'; ctx.fill(); ctx.strokeStyle = '#4A5274'; ctx.lineWidth = 4; ctx.stroke();
    ctx.restore();
    dotsDraw(gridPts(190, 670, 700, 360, 30), wp, 1, 0.9);
    label('FLAT WALL', 200, 1050, 150, 1130, prog(t, tFl - 0.1, tFl + 0.4), '#FFFFFF', 'left');
    emoji('✅', 900, 680, 110, prog(t, tNe - 0.1, tNe + 0.2), 8);
  }
  const fp = eo(prog(t, tFa - 0.5, tFa + 0.1));
  const f = { x: 540, y: 1530, s: 0.72, t, look: 0 };
  if (fp > 0) {
    ctx.save(); ctx.globalAlpha = fp; face(f); ctx.restore();
    darkRoom(0.25 * fp);
    const bend = eio(prog(t, tBe - 0.3, tBe + 0.5));
    dotsDraw(faceDotPts(f, bend), fp, 1, 0.8);
    circleAnno(f.x - 8, f.y + 70 * f.s, 70, 90, prog(t, tNo - 0.1, tNo + 0.3), COL.yellow);
    arrowAnno(130, 1420, f.x - 140 * f.s, f.y + 100 * f.s, prog(t, tCh - 0.1, tCh + 0.3), COL.cyan);
    arrowAnno(950, 1900, f.x + 30, f.y + 230 * f.s, prog(t, tCn - 0.1, tCn + 0.3), COL.green);
    label('YOUR FACE', f.x + 160 * f.s, f.y - 160 * f.s, 760, 1250, prog(t, tFa, tFa + 0.4), COL.pink, 'left');
  }
});

// 7 Decision: infrared camera builds a 3D map and checks it
SC.push((lt, t) => {
  const tCam = wt(7, 'camera'), tRe = wt(7, 'reads'), t3 = wt(7, '3d'), tTh = wt(7, 'then'), tCk = wt(7, 'checks'), tSv = wt(7, 'saved');
  if (t < tTh - 0.3) {
    bg('#031A22', '#01070A'); grid('#3EE7FF', 0.06, 90, t); ctx.save(); ctx.globalCompositeOperation = 'lighter'; blob(540, 1150, 800, '#1FD1C2', 0.2); ctx.restore();
    const f = { x: 540, y: 1220, s: 0.95, t, look: 0 };
    const mb = prog(t, t3 - 1.1, t3 + 0.2);
    ctx.save(); ctx.globalAlpha = 1 - mb; ctx.filter = 'grayscale(1) brightness(0.55)'; face(f); ctx.filter = 'none'; ctx.restore();
    dotsDraw(faceDotPts(f, 1), 1, 1 - mb * 0.8, f.s);
    if (mb > 0) faceMesh(f.x, f.y, f.s, t, { build: mb, color: COL.cyan });
    const ph = { x: 900, y: 1720, s: 0.42, rot: -12, t, island: true, content: lockScreen({ scan: 1 }) };
    callPhone(ph);
    const cm = phonePt(ph, ISL.cam[0], ISL.cam[1]);
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; blob(cm[0], cm[1], 90, COL.cyan, 0.8); ctx.restore();
    label('INFRARED CAMERA', cm[0], cm[1], 560, 1640, prog(t, tCam - 0.1, tCam + 0.45), COL.cyan, 'right');
    if (t > tRe - 0.1 && mb < 0.5) { const sy = lerp(900, 1560, (t * 0.9) % 1); ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rgba(COL.cyan, 0.5); ctx.fillRect(250, sy - 3, 580, 6); ctx.restore(); }
    sticker('3D MAP', 540, 700, -5, COL.green, '#0A0A12', prog(t, t3 - 0.1, t3 + 0.25), 70, '');
  } else {
    bg('#05221A', '#010805'); ctx.save(); ctx.globalCompositeOperation = 'lighter'; blob(540, 1150, 800, '#5CFF8A', 0.16); ctx.restore();
    bokeh(t, [COL.green, COL.cyan], 12, 71);
    faceMesh(300, 1180, 0.62, t, { color: COL.cyan });
    faceMesh(780, 1180, 0.62, t, { color: COL.green, yaw: Math.sin(t * 1.2) * 0.35 });
    txt('NOW', 300, 1450, 54, COL.cyan, { stroke: 10 });
    txt('SAVED', 780, 1450, 54, COL.green, { stroke: 10 });
    const cp = prog(t, tCk - 0.2, tCk + 0.3);
    if (cp > 0) { const sx = lerp(120, 960, (t * 0.7) % 1); ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rgba(COL.yellow, 0.55 * cp); ctx.fillRect(sx - 4, 850, 8, 680); blob(sx, 1180, 200, COL.yellow, 0.15 * cp); ctx.restore(); }
    emoji('🔍', 540, 900, 120, cp, 0);
    sticker('SAVED AT SETUP', 780, 1610, 4, COL.green, '#0A0A12', prog(t, tSv - 0.1, tSv + 0.25), 46, '');
  }
});

// 8 Payoff: match, click, unlocked
SC.push((lt, t) => {
  const tM = wt(8, 'match'), tC = wt(8, 'click'), tU = wt(8, 'unlocked'), tD = wt(8, 'dark');
  bg('#0A0D24', '#02030A'); ctx.save(); ctx.globalCompositeOperation = 'lighter'; blob(540, 1150, 900, t > tC ? '#5CFF8A' : '#5A2AFF', 0.25); ctx.restore();
  bokeh(t, [COL.green, COL.cyan], 14, 81);
  const merge = eio(prog(t, tM - 0.4, tM + 0.3));
  if (t < tC - 0.05) {
    faceMesh(lerp(300, 540, merge), 1180, 0.62, t, { color: COL.cyan });
    faceMesh(lerp(780, 540, merge), 1180, 0.62, t, { color: COL.green });
    sticker('MATCH?', 540, 1560, -4, COL.yellow, '#0A0A12', prog(t, tM - 0.1, tM + 0.2), 66, '');
  } else {
    const lp = eob(prog(t, tC - 0.05, tC + 0.25));
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; blob(540, 1150, 500, COL.green, 0.4); ctx.restore();
    lockIcon(540, 1170, 3.2 * lp, prog(t, tC, tC + 0.2), '#FFFFFF');
    sparks(540, 1100, tC, t, COL.green, 26);
    confetti(540, 1100, tC + 0.05, t, 70);
    sticker('UNLOCKED', 540, 1560, -4, COL.green, '#0A0A12', prog(t, tU - 0.1, tU + 0.2), 72, '✅');
    emoji('🌙', 860, 760, 130, prog(t, tD - 0.1, tD + 0.2), 10);
  }
});

// 9 Surprise: a photo can't fool it
SC.push((lt, t) => {
  backdrop('#3A0A14', '#0B0205', '#FF3B3B', '#FF9A3D', t, 91, [COL.red, COL.orange]);
  const tPh = wt(9, 'photo'), tCa = wt(9, 'can\'t'), tFl = wt(9, 'flat'), tNo = wt(9, 'no'), tNs = wt(9, 'nose');
  const ph = { x: 880, y: 1540, s: 0.55, turn: 0.55, rot: -8, t, island: true, content: lockScreen({ open: 0 }) };
  callPhone(ph);
  const pin = eo(prog(t, tPh - 0.5, tPh + 0.1));
  const cx = lerp(-400, 400, pin);
  photoCard(cx, 1180, 0.9, -5, t);
  const src = phonePt(ph, ISL.proj[0], ISL.proj[1]);
  if (pin > 0.9) {
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = rgba(COL.magenta, 0.2); ctx.lineWidth = 2;
    for (let k = 0; k < 10; k++) { ctx.beginPath(); ctx.moveTo(src[0], src[1]); ctx.lineTo(cx + 210, 900 + k * 60); ctx.stroke(); } ctx.restore();
    dotsDraw(gridPts(cx - 190, 920, 380, 440, 26), prog(t, tPh + 0.1, tPh + 0.6), 1, 0.8);
  }
  const shake = t > tCa - 0.1 && t < tCa + 0.5 ? Math.sin(t * 60) * 14 : 0;
  const lk = phonePt(ph, -40, -PH.h / 2 + 150);
  if (t > tCa - 0.1) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; blob(lk[0] + shake, lk[1], 160, COL.red, 0.6); ctx.restore(); lockIcon(lk[0] + shake, lk[1], 0.9, 0, '#FF6B6B'); }
  stamp('NOT FOOLED!', 540, 760, -6, COL.red, prog(t, tCa - 0.05, tCa + 0.3), 90);
  label('FLAT = NO BUMPS', cx, 1440, 300, 1610, prog(t, tFl - 0.1, tFl + 0.4), COL.yellow, 'left');
  emoji('👃', 880, 1060, 150, prog(t, tNo - 0.15, tNo + 0.15), -6);
  emoji('🚫', 880, 1060, 190, prog(t, tNs - 0.05, tNs + 0.2));
});

// 10 Like + subscribe
SC.push(ctaScene(10, 103));

// 11 Closer: loops into the hook (no dots yet)
SC.push((lt, t) => {
  hookComp(t, { spray: 0, seed: 3 });
  sticker('SECRET DOTS', 540, 700, -5, COL.yellow, '#0A0A12', prog(t, wt(11, 'remember') - 0.05, wt(11, 'remember') + 0.3), 64, '🤫');
});

function CUTS(idx) {
  if (idx === 3) return [wt(4, 'every') - 0.3];
  if (idx === 6) return [wt(7, 'then') - 0.3];
  if (idx === 7) return [wt(8, 'click') - 0.05];
  return [];
}
function IMPACTS() {
  return [[wt(1, 'sprayed'), 14], [wt(1, 'single'), 12], [wt(2, 'off'), 16], [wt(2, 'instantly'), 10], [wt(4, 'projector'), 12],
          [wt(8, 'click'), 22], [wt(9, 'can\'t'), 18], [wt(9, 'nose'), 10]];
}
