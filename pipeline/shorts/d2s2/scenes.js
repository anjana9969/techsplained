// Day 2 Short 2: how your phone knows which way is up (accelerometer)

function videoContent(flip) {
  return (w, h, t) => {
    ctx.fillStyle = '#05050A'; ctx.fillRect(-w / 2, -h / 2, w, h);
    ctx.save(); ctx.rotate(-flip * Math.PI / 2);
    const vw = lerp(w - 24, h - 40, flip), vh = lerp((w - 24) * 9 / 16, w - 24, flip);
    ctx.save(); ctx.translate(-vw / 2, -vh / 2); ctx.beginPath(); ctx.rect(0, 0, vw, vh); ctx.clip(); showOcean(vw, vh, t); ctx.restore();
    ctx.fillStyle = 'rgba(255,255,255,0.3)'; ctx.fillRect(-vw / 2 + 20, vh / 2 - 22, vw - 40, 6); ctx.fillStyle = COL.red; ctx.fillRect(-vw / 2 + 20, vh / 2 - 22, (vw - 40) * ((t * 0.05) % 1), 6);
    ctx.restore();
    if (flip < 0.3) {
      ctx.globalAlpha = 1 - flip / 0.3;
      txt('SUNSET SURF', -w / 2 + 40, (w - 24) * 9 / 32 + 70, 34, '#FFFFFF', { align: 'left' });
      txt('1.2M views', -w / 2 + 40, (w - 24) * 9 / 32 + 116, 26, 'rgba(255,255,255,0.6)', { align: 'left', font: 'Plex', weight: 600 });
      for (let i = 0; i < 3; i++) { RR(-w / 2 + 30, (w - 24) * 9 / 32 + 170 + i * 150, w - 60, 120, 16); ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fill(); }
      ctx.globalAlpha = 1;
    }
  };
}

function mems(x, y, s, t, o = {}) {
  const { dy = 0, gap = 0, hair = 0 } = o;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  RR(-490, -430, 980, 860, 44); ctx.fillStyle = '#141824'; ctx.fill(); ctx.strokeStyle = '#3A4152'; ctx.lineWidth = 5; ctx.stroke();
  const fixed = '#6A7390', mass = '#C8D2E6';
  // frame rails
  ctx.fillStyle = fixed; RR(-460, -340, 34, 680, 10); ctx.fill(); RR(426, -340, 34, 680, 10); ctx.fill();
  RR(-120, -410, 240, 40, 10); ctx.fill(); RR(-120, 370, 240, 40, 10); ctx.fill();
  // fixed fingers
  for (let k = 0; k <= 10; k++) { const fy = -300 + 60 * k; RR(-430, fy - 9, 210, 18, 6); ctx.fill(); RR(220, fy - 9, 210, 18, 6); ctx.fill(); }
  // gap glow
  if (gap > 0) {
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    for (let k = 0; k < 10; k++) {
      const my = -270 + 60 * k + dy, up = 12 + dy, dn = 12 - dy;
      [[-1], [1]].forEach(([sd]) => {
        const x0 = sd < 0 ? -400 : 230;
        ctx.fillStyle = rgba(COL.cyan, gap * clamp(9 / Math.max(2, up))); ctx.fillRect(x0, my - 9 - up, 170, up);
        ctx.fillStyle = rgba(COL.yellow, gap * clamp(9 / Math.max(2, dn))); ctx.fillRect(x0, my + 9, 170, dn);
      });
    }
    ctx.restore();
  }
  // springs
  ctx.strokeStyle = '#E8EEF8'; ctx.lineWidth = 7; ctx.lineJoin = 'round';
  [[-1], [1]].forEach(([sd]) => {
    const yA = sd * 375, yB = sd * 280 + dy; ctx.beginPath();
    for (let i = 0; i <= 10; i++) { const yy = lerp(yA, yB, i / 10), xx = (i % 2 ? 1 : -1) * (i === 0 || i === 10 ? 0 : 95); i ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); }
    ctx.stroke();
  });
  // proof mass + its fingers
  ctx.save(); ctx.translate(0, dy);
  ctx.fillStyle = mass;
  for (let k = 0; k < 10; k++) { const my = -270 + 60 * k; RR(-400, my - 9, 210, 18, 6); ctx.fill(); RR(190, my - 9, 210, 18, 6); ctx.fill(); }
  RR(-200, -280, 400, 560, 18); const g = ctx.createLinearGradient(-200, -280, 200, 280); g.addColorStop(0, '#E8EEF8'); g.addColorStop(1, '#8E9AB4'); ctx.fillStyle = g; ctx.fill();
  ctx.fillStyle = 'rgba(20,24,36,0.55)'; for (let i = 0; i < 5; i++) for (let k = 0; k < 7; k++) { RR(-160 + i * 72, -250 + k * 76, 30, 30, 5); ctx.fill(); }
  ctx.restore();
  if (hair > 0) {
    ctx.save(); ctx.globalAlpha = hair; ctx.rotate(-0.5);
    const hg = ctx.createLinearGradient(0, -60, 0, 60); hg.addColorStop(0, '#5A3A22'); hg.addColorStop(0.5, '#A8743F'); hg.addColorStop(1, '#4A2E1A');
    ctx.fillStyle = hg; ctx.fillRect(-900, 330 - 55, 1800, 110); ctx.restore();
  }
  ctx.restore();
}

function chipOnBoard(x, y, s, glow) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (glow > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; blob(0, 0, 260, COL.green, 0.6 * glow); ctx.restore(); }
  RR(-70, -70, 140, 140, 12); ctx.fillStyle = '#0A0C12'; ctx.fill(); ctx.strokeStyle = glow > 0 ? COL.green : '#3A4152'; ctx.lineWidth = 4; ctx.stroke();
  ctx.fillStyle = '#C9D3E3'; for (let i = 0; i < 5; i++) { ctx.fillRect(-90, -50 + i * 25, 18, 8); ctx.fillRect(72, -50 + i * 25, 18, 8); }
  circ(-44, -44, 7); ctx.fillStyle = '#5A6278'; ctx.fill();
  ctx.restore();
}

function boardPhone(x, y, s, rot, xray, t, o = {}) {
  // phone with an x-ray view of the circuit board and the accelerometer chip
  const ph = { x, y, s, rot, t, content: o.content || videoContent(o.flip || 0) };
  callPhone(ph);
  ph.chip = phonePt(ph, 100, -90);
  if (xray <= 0) return ph;
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot * Math.PI / 180); ctx.scale(s, s); ctx.globalAlpha = xray;
  RR(-PH.w / 2 + 14, -PH.h / 2 + 14, PH.w - 28, PH.h - 28, 58); ctx.save(); ctx.clip();
  let g = ctx.createLinearGradient(0, -PH.h / 2, 0, PH.h / 2); g.addColorStop(0, '#0B3A3A'); g.addColorStop(1, '#03151A'); ctx.fillStyle = g; ctx.fillRect(-PH.w / 2, -PH.h / 2, PH.w, PH.h);
  RR(-190, -420, 380, 420, 22); ctx.fillStyle = 'rgba(30,170,110,0.5)'; ctx.fill(); ctx.strokeStyle = 'rgba(140,255,205,0.9)'; ctx.lineWidth = 3; ctx.stroke();
  ctx.strokeStyle = 'rgba(255,214,120,0.9)'; ctx.lineWidth = 4;
  [[[-150, -380], [-150, -250], [-60, -200]], [[150, -380], [150, -290], [60, -230]], [[-120, -60], [-40, -120]], [[120, -60], [60, -140]]].forEach(p => { ctx.beginPath(); p.forEach(([a, b], i) => i ? ctx.lineTo(a, b) : ctx.moveTo(a, b)); ctx.stroke(); });
  RR(-60, -280, 120, 120, 10); ctx.fillStyle = '#05070B'; ctx.fill(); ctx.strokeStyle = COL.cyan; ctx.lineWidth = 3; ctx.stroke();
  RR(-170, 60, 340, 340, 30); g = ctx.createLinearGradient(-170, 0, 170, 0); g.addColorStop(0, 'rgba(255,154,61,0.8)'); g.addColorStop(1, 'rgba(160,70,10,0.8)'); ctx.fillStyle = g; ctx.fill();
  txt('BATTERY', 0, 230, 34, '#1A0A02', { font: 'Plex', weight: 600 });
  ctx.restore();
  ctx.restore();
  ctx.save(); ctx.globalAlpha = xray;
  const cp = phonePt(ph, 100, -90);
  const rr = (rot || 0) * Math.PI / 180;
  chipOnBoard(cp[0], cp[1], s * 0.55, o.chipGlow || 0);
  ctx.restore();
  ph.chip = cp;
  return ph;
}

function downArrow(x, y, len, a, color = COL.pink, labelText = 'DOWN') {
  if (a <= 0) return;
  ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineWidth = 22; ctx.lineCap = 'round';
  ctx.shadowColor = rgba(color, 0.8); ctx.shadowBlur = 30;
  ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + len - 50); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x, y + len + 20); ctx.lineTo(x - 50, y + len - 50); ctx.lineTo(x + 50, y + len - 50); ctx.closePath(); ctx.fill();
  ctx.shadowBlur = 0; txt(labelText, x, y + len + 90, 64, color, { stroke: 12 });
  ctx.restore();
}

const SC = [];
// 1 Hook: phone turns sideways, the video turns with it
function hookPhone(t, lt, turnAt, flipAt) {
  const tr = eio(prog(t, turnAt - 0.35, turnAt + 0.35));
  const fl = eio(prog(t, flipAt - 0.2, flipAt + 0.3));
  const ph = { x: 540, y: 1250, s: 1.0, rot: 90 * tr, t, content: videoContent(fl) };
  callPhone(ph);
  return { tr, fl };
}
SC.push((lt, t) => {
  backdrop('#2A0B4F', '#07030F', '#FF2DAA', '#3D5BFF', t, 1, [COL.pink, COL.cyan, COL.purple]);
  const tSi = wt(1, 'sideways'), tTu = wt(1, 'turns'), tKn = wt(1, 'know');
  const { tr } = hookPhone(t, lt, tSi + 0.1, tTu);
  if (tr > 0 && tr < 1) { ctx.save(); ctx.strokeStyle = rgba(COL.yellow, 0.9); ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(540, 1250, 620, -Math.PI * 0.85, -Math.PI * 0.85 + tr * 1.2); ctx.stroke(); ctx.restore(); }
  emoji('🔄', 880, 760, 130, prog(t, tSi - 0.1, tSi + 0.2), 0);
  const qp = eob(prog(t, tKn - 0.25, tKn + 0.15));
  if (qp > 0) { ctx.save(); ctx.translate(540, 1250); ctx.rotate(Math.sin(t * 4) * 0.08); ctx.scale(qp, qp); ctx.globalCompositeOperation = 'lighter'; blob(0, 0, 260, COL.yellow, 0.35); ctx.globalCompositeOperation = 'source-over'; txt('?', 0, 20, 330, COL.yellow, { stroke: 18 }); ctx.restore(); }
});

// 2 Moment: no eyes, but it knows which way is down
SC.push((lt, t) => {
  backdrop('#0B1240', '#02030C', '#3D7BFF', '#9B5CFF', t, 11, [COL.cyan, COL.blue]);
  const tNo = wt(2, 'no'), tFl = wt(2, 'floor'), tAl = wt(2, 'always'), tDn = wt(2, 'down');
  const wob = Math.sin(t * 1.7) * 28 + Math.sin(t * 2.9) * 12;
  const ph = { x: 540, y: 1080, s: 0.7, rot: wob, t, content: videoContent(0) };
  callPhone(ph);
  emoji('👁️', 330, 760, 130, prog(t, tNo - 0.1, tNo + 0.2));
  emoji('❌', 330, 760, 170, prog(t, tNo + 0.15, tNo + 0.4));
  ctx.save(); ctx.fillStyle = '#2A2440'; ctx.fillRect(0, 1760, W, 200); ctx.restore();
  txt('FLOOR', 540, 1830, 48, 'rgba(255,255,255,0.5)', { font: 'Plex', weight: 600 });
  downArrow(540, 1440, 200, prog(t, tAl - 0.2, tAl + 0.2), COL.pink, '');
  stamp('ALWAYS KNOWS DOWN', 540, 760, -5, COL.yellow, prog(t, tDn - 0.1, tDn + 0.25), 60);
});

// 3 Question
SC.push((lt, t) => {
  backdrop('#06144A', '#020617', '#3D7BFF', '#5CFF8A', t, 21, [COL.cyan, COL.green]);
  const ph = boardPhone(540, 1250, 0.95, -6, eo(prog(lt, 0.1, 0.7)), t);
  const qp = eob(prog(t, wt(3, 'turn') - 0.3, wt(3, 'turn') + 0.1));
  if (qp > 0) { ctx.save(); ctx.translate(ph.chip[0], ph.chip[1]); ctx.scale(qp, qp); ctx.globalCompositeOperation = 'lighter'; blob(0, 0, 220, COL.yellow, 0.35); ctx.globalCompositeOperation = 'source-over'; txt('?', 0, 14, 220, COL.yellow, { stroke: 14 }); ctx.restore(); }
  emoji('🤔', 850, 1650, 140, prog(t, wt(3, 'feels') - 0.1, wt(3, 'feels') + 0.2), 8);
});

// 4 Inside: the chip, then the weight on springs
SC.push((lt, t) => {
  const tCh = wt(4, 'chip'), tAc = wt(4, 'accelerometer'), tCa = wt(4, 'carved'), tWe = wt(4, 'weight'), tSp = wt(4, 'springs'), tHa = wt(4, 'hair');
  if (t < tCa - 0.3) {
    bg('#03303A', '#010B10'); grid('#3EE7FF', 0.07, 90, t); ctx.save(); ctx.globalCompositeOperation = 'lighter'; blob(540, 1100, 800, '#1FD1C2', 0.22); ctx.restore();
    const zz = eio(prog(t, tCh - 0.4, tCh + 0.4));
    const ph = boardPhone(lerp(540, 380, zz), lerp(1250, 1350, zz), lerp(0.95, 1.6, zz), 0, 1, t, { chipGlow: prog(t, tCh - 0.1, tCh + 0.3) });
    circleAnno(ph.chip[0], ph.chip[1], 110 * lerp(1, 1.6, zz), 100 * lerp(1, 1.6, zz), prog(t, tCh, tCh + 0.4), COL.yellow);
    label('ACCELEROMETER', ph.chip[0] + 40, ph.chip[1] - 40, 330, 720, prog(t, tAc - 0.1, tAc + 0.5), COL.green, 'left');
  } else {
    bg('#0A0D18', '#020306'); ctx.save(); ctx.globalCompositeOperation = 'lighter'; blob(540, 1150, 900, '#3EE7FF', 0.12); ctx.restore();
    const bob = Math.sin(t * 5) * 6;
    mems(540, 1180, 0.95, t, { dy: bob, hair: prog(t, tHa - 0.4, tHa) });
    label('WEIGHT', 540, 1180, 720, 700, prog(t, tWe - 0.1, tWe + 0.4), COL.yellow, 'left');
    label('SPRINGS', 540 + 60, 1180 - 310, 160, 700, prog(t, tSp - 0.1, tSp + 0.4), COL.cyan, 'left');
    sticker('HUMAN HAIR', 640, 1700, -6, '#A8743F', '#FFFFFF', prog(t, tHa - 0.1, tHa + 0.25), 54, '');
  }
});

// 5 Twist: a weight is just a weight
SC.push((lt, t) => {
  backdrop('#2A0A4A', '#090212', '#FF4FA8', '#9B5CFF', t, 51, [COL.pink, COL.purple]);
  const sw = Math.sin(t * 3) * 40;
  ctx.save(); ctx.translate(540, 1150);
  ctx.strokeStyle = '#E8EEF8'; ctx.lineWidth = 5;
  ctx.beginPath(); for (let i = 0; i <= 12; i++) { const yy = lerp(-420, -150, i / 12), xx = (i % 2 ? 1 : -1) * (i === 0 || i === 12 ? 0 : 50) + sw * i / 12; i ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.stroke();
  RR(-150 + sw, -150, 300, 300, 24); const g = ctx.createLinearGradient(-150, -150, 150, 150); g.addColorStop(0, '#E8EEF8'); g.addColorStop(1, '#8E9AB4'); ctx.fillStyle = g; ctx.fill();
  txt('WEIGHT', sw, 0, 54, '#2A2F3B');
  ctx.restore();
  sticker('JUST A WEIGHT?', 540, 1600, -4, COL.yellow, '#0A0A12', prog(t, wt(5, 'just') - 0.1, wt(5, 'just') + 0.2), 60, '🤷');
  const qp = eob(prog(t, wt(5, 'moved') - 0.3, wt(5, 'moved') + 0.1));
  if (qp > 0) { ctx.save(); ctx.translate(860, 850); ctx.scale(qp, qp); txt('?', 0, 0, 220, COL.yellow, { stroke: 14 }); ctx.restore(); }
});

// 6 Clue: comb fingers and changing gaps
SC.push((lt, t) => {
  bg('#0A0D18', '#020306'); ctx.save(); ctx.globalCompositeOperation = 'lighter'; blob(540, 1150, 900, '#FFD93D', 0.08); ctx.restore();
  const tFi = wt(6, 'fingers'), tCo = wt(6, 'combs'), tSh = wt(6, 'shifts'), tGa = wt(6, 'gaps'), tEl = wt(6, 'electricity');
  const move = t > tSh - 0.2 ? Math.sin((t - tSh) * 3.2) * 8 : 0;
  const zoomIn = eio(prog(t, tFi - 0.4, tFi + 0.3));
  ctx.save(); ctx.translate(lerp(540, 1067, zoomIn), lerp(1180, 1200, zoomIn)); ctx.scale(lerp(0.95, 1.7, zoomIn), lerp(0.95, 1.7, zoomIn));
  mems(0, 0, 1, t, { dy: move, gap: prog(t, tGa - 0.2, tGa + 0.3) });
  ctx.restore();
  label('COMB FINGERS', 520, 1000, 160, 700, prog(t, tFi - 0.1, tFi + 0.4), COL.cyan, 'left');
  sticker('GAPS CHANGE', 540, 1650, -4, COL.yellow, '#0A0A12', prog(t, tGa - 0.1, tGa + 0.25), 58, '');
  emoji('⚡', 900, 760, 150, prog(t, tEl - 0.1, tEl + 0.2), 10);
  if (t > tEl) { const v = 0.5 + 0.5 * Math.sin(t * 12); stamp('MEASURED!', 360, 1820 - 80, -6, COL.green, prog(t, tEl + 0.1, tEl + 0.4), 64); }
});

// 7 Decision: gravity + three directions
SC.push((lt, t) => {
  backdrop('#2A0A30', '#08020A', '#FF4FA8', '#3EE7FF', t, 71, [COL.pink, COL.cyan]);
  const tGr = wt(7, 'gravity'), tDn = wt(7, 'down'), tTh = wt(7, 'three'), tMa = wt(7, 'match');
  if (t < tTh - 0.4) {
    mems(540, 1060, 0.6, t, { dy: lerp(0, 8, eo(prog(t, tGr, tDn))) });
    emoji('🌍', 540, 1720, 200, prog(t, tGr - 0.2, tGr + 0.1));
    downArrow(540, 1330, 180, prog(t, tGr - 0.1, tGr + 0.3), COL.pink, '');
    txt('GRAVITY', 830, 1450, 60, COL.pink, { stroke: 10 });
  } else {
    const cx = 540, cy = 1150;
    const ax = [[COL.red, 'X', [320, 120]], [COL.green, 'Y', [0, -340]], [COL.cyan, 'Z', [-280, 200]]];
    ax.forEach(([c, n, [dx, dy]], i) => {
      const p = eo(prog(t, tTh - 0.3 + i * 0.25, tTh + 0.1 + i * 0.25)); if (p <= 0) return;
      ctx.save(); ctx.strokeStyle = c; ctx.fillStyle = c; ctx.lineWidth = 18; ctx.lineCap = 'round'; ctx.shadowColor = c; ctx.shadowBlur = 24;
      const ex = cx + dx * p, ey = cy + dy * p; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(ex, ey); ctx.stroke();
      const a = Math.atan2(dy, dx); ctx.translate(ex, ey); ctx.rotate(a); ctx.beginPath(); ctx.moveTo(30, 0); ctx.lineTo(-30, -30); ctx.lineTo(-30, 30); ctx.closePath(); ctx.fill(); ctx.restore();
      txt(n, cx + dx * 1.2, cy + dy * 1.2, 80, c, { stroke: 12 });
    });
    circ(cx, cy, 30); ctx.fillStyle = '#FFFFFF'; ctx.fill();
    sticker('3 DIRECTIONS', 540, 700, -4, COL.yellow, '#0A0A12', prog(t, tTh - 0.1, tTh + 0.25), 64, '');
    const mp = eo(prog(t, tMa - 0.6, tMa));
    if (mp > 0) { const ph = { x: 860, y: 1620, s: 0.38, rot: 90 * mp, t, content: videoContent(mp) }; callPhone(ph); }
  }
});

// 8 Payoff: tilt, slide, flip
SC.push((lt, t) => {
  backdrop('#06301A', '#010A05', '#5CFF8A', '#3EE7FF', t, 81, [COL.green, COL.cyan]);
  const tTi = wt(8, 'tilt'), tSl = wt(8, 'slides'), tFl = wt(8, 'flips');
  const tr = eio(prog(t, tTi - 0.2, tSl));
  const fl = eio(prog(t, tFl - 0.25, tFl + 0.1));
  const ph = { x: 540, y: 1180, s: 0.9, rot: 90 * tr, t, content: videoContent(fl) };
  callPhone(ph);
  // inset: the weight sliding
  ctx.save(); ctx.translate(280, 1600); ctx.scale(0.62, 0.62); RR(-260, -200, 520, 400, 40); ctx.fillStyle = 'rgba(10,12,20,0.9)'; ctx.fill(); ctx.strokeStyle = COL.yellow; ctx.lineWidth = 8; ctx.stroke();
  const off = lerp(0, 120, tr); RR(-90 + off, -90, 180, 180, 20); ctx.fillStyle = '#C8D2E6'; ctx.fill();
  ctx.strokeStyle = '#E8EEF8'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(-250, 0); ctx.lineTo(-90 + off, 0); ctx.moveTo(90 + off, 0); ctx.lineTo(250, 0); ctx.stroke();
  ctx.restore();
  txt('WEIGHT SLIDES', 280, 1430, 40, COL.yellow, { font: 'Plex', weight: 600, stroke: 8 });
  sparks(540, 1180, tFl, t, COL.green, 26);
  confetti(540, 1100, tFl + 0.05, t, 60);
  sticker('FLIPPED!', 760, 760, 6, COL.green, '#0A0A12', prog(t, tFl - 0.05, tFl + 0.2), 64, '✅');
});

// 9 Surprise: step counter
SC.push((lt, t) => {
  backdrop('#3A1206', '#0D0402', '#FF9A3D', '#FFD93D', t, 91, [COL.orange, COL.yellow]);
  const tSt = wt(9, 'steps'), tBo = wt(9, 'bounce');
  const steps = Math.max(0, Math.floor((t - tSt + 0.3) * 2.6));
  for (let i = 0; i < Math.min(steps, 7); i++) emoji(i % 2 ? '🦶' : '🦶', 300 + (i % 2) * 160, 1800 - i * 120, 110, 1, i % 2 ? 10 : -10);
  const ph = { x: 720, y: 1150, s: 0.68, rot: 6 + Math.sin(t * 8) * 3, t, content: (w, h) => {
    let g = ctx.createLinearGradient(0, -h / 2, 0, h / 2); g.addColorStop(0, '#0E5A3A'); g.addColorStop(1, '#063A28'); ctx.fillStyle = g; ctx.fillRect(-w / 2, -h / 2, w, h);
    txt('STEPS', 0, -200, 60, '#FFFFFF'); txt(String(1200 + steps * 2), 0, -60, 150, COL.green, { stroke: 12 });
    ctx.lineWidth = 26; ctx.strokeStyle = 'rgba(255,255,255,0.15)'; ctx.beginPath(); ctx.arc(0, 200, 150, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = COL.green; ctx.beginPath(); ctx.arc(0, 200, 150, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * clamp(0.3 + steps * 0.03)); ctx.stroke();
  } };
  callPhone(ph);
  const b = Math.abs(Math.sin(t * Math.PI * 2.6)) * 30;
  ctx.save(); ctx.translate(300, 900); RR(-120, -120 - b, 240, 240, 26); ctx.fillStyle = '#C8D2E6'; ctx.fill(); txt('WEIGHT', 0, -b, 40, '#2A2F3B'); ctx.restore();
  sticker('STEP COUNTER', 540, 700, -4, COL.yellow, '#0A0A12', prog(t, tSt - 0.1, tSt + 0.2), 60, '👣');
  stamp('BOUNCE!', 300, 1180, -8, COL.pink, prog(t, tBo - 0.1, tBo + 0.2), 70);
});

// 10 CTA
SC.push(ctaScene(10, 107));

// 11 Closer: loops into the hook (phone upright, video small)
SC.push((lt, t) => {
  backdrop('#2A0B4F', '#07030F', '#FF2DAA', '#3D5BFF', t, 1, [COL.pink, COL.cyan, COL.purple]);
  callPhone({ x: 540, y: 1250, s: 1.0, rot: 0, t, content: videoContent(0) });
  sticker('TINY WEIGHT', 540, 700, -5, COL.yellow, '#0A0A12', prog(t, wt(11, 'remember') - 0.05, wt(11, 'remember') + 0.3), 64, '⚖️');
});

function CUTS(idx) {
  if (idx === 3) return [wt(4, 'carved') - 0.3];
  if (idx === 6) return [wt(7, 'three') - 0.4];
  return [];
}
function IMPACTS() {
  return [[wt(1, 'turns'), 12], [wt(2, 'down'), 12], [wt(4, 'chip'), 12], [wt(6, 'electricity'), 10], [wt(7, 'gravity'), 16], [wt(8, 'flips'), 18], [wt(9, 'bounce'), 12]];
}
