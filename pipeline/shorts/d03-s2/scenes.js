// Day 3 Short 2: why microwaves can't escape through the glass door (custom oven + door screen props in kit/props.js)

// side-view plane for the lightning beat
function planeSide(x, y, s, t, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.save(); ctx.globalAlpha = 0.35; blob(0, 160, 500, '#000000', 0.5); ctx.restore();
  const body = '#EEF2F8', edge = '#5E667A';
  // tail fin + stabiliser
  ctx.beginPath(); ctx.moveTo(-300, -50); ctx.lineTo(-385, -205); ctx.lineTo(-322, -205); ctx.lineTo(-200, -50); ctx.closePath();
  ctx.fillStyle = '#D9DFEA'; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = edge; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-322, -205); ctx.lineTo(-385, -205); ctx.lineTo(-372, -180); ctx.lineTo(-330, -180); ctx.closePath(); ctx.fillStyle = COL.cyan; ctx.fill();
  // far wing
  ctx.beginPath(); ctx.moveTo(60, -20); ctx.lineTo(-40, -120); ctx.lineTo(10, -120); ctx.lineTo(150, -20); ctx.closePath(); ctx.fillStyle = '#B9C1D0'; ctx.fill();
  // fuselage
  ctx.beginPath(); ctx.moveTo(-400, -40); ctx.lineTo(300, -62); ctx.quadraticCurveTo(430, -62, 440, 8); ctx.quadraticCurveTo(430, 62, 300, 62); ctx.lineTo(-330, 62); ctx.quadraticCurveTo(-400, 40, -400, -40); ctx.closePath();
  let g = ctx.createLinearGradient(0, -62, 0, 62); g.addColorStop(0, '#FFFFFF'); g.addColorStop(1, '#BAC2D2'); ctx.fillStyle = g; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = edge; ctx.stroke();
  ctx.fillStyle = COL.blue; ctx.fillRect(-380, 22, 690, 12);
  // cockpit + windows (faces appear when o.faces > 0)
  ctx.beginPath(); ctx.moveTo(350, -40); ctx.quadraticCurveTo(405, -38, 418, -10); ctx.lineTo(352, -10); ctx.closePath(); ctx.fillStyle = '#1B2A4A'; ctx.fill();
  for (let i = 0; i < 13; i++) {
    const wx = -300 + i * 48;
    RR(wx - 13, -28, 26, 30, 10); ctx.fillStyle = '#1B2A4A'; ctx.fill();
    if (o.faces > 0) { ctx.save(); ctx.globalAlpha = clamp(o.faces * 2 - i * 0.08); ctx.font = '22px "Noto Color Emoji"'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('🙂', wx, -12); ctx.restore(); }
  }
  // near wing + engine
  ctx.beginPath(); ctx.moveTo(90, 30); ctx.lineTo(-80, 190); ctx.lineTo(-10, 190); ctx.lineTo(190, 30); ctx.closePath(); ctx.fillStyle = '#DDE3EC'; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = edge; ctx.stroke();
  RR(-30, 96, 120, 48, 24); ctx.fillStyle = '#9AA3B8'; ctx.fill(); ctx.stroke();
  ctx.restore();
}
// plane skin points (local) from the nose, along the top, to the tip of the tail fin
const PSKIN = [[440, 8], [420, -40], [300, -62], [-200, -50], [-300, -50], [-385, -205]];
function skinPts(x, y, s) { return PSKIN.map(([a, b]) => [x + a * s, y + b * s]); }
function bolt(x1, y1, x2, y2, a, seed = 1, w = 12) {
  if (a <= 0) return;
  const pts = [[x1, y1]], n = 9;
  for (let i = 1; i < n; i++) { const q = i / n; pts.push([lerp(x1, x2, q) + (hash(seed + i) - 0.5) * 90, lerp(y1, y2, q) + (hash(seed + i * 3) - 0.5) * 30]); }
  pts.push([x2, y2]);
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  [[w * 4, 0.18, COL.yellow], [w * 2, 0.45, COL.yellow], [w * 0.7, 1, '#FFFFFF']].forEach(([lw, al, c]) => {
    ctx.globalAlpha = al * a; ctx.strokeStyle = c; ctx.lineWidth = lw; ctx.beginPath(); pts.forEach(([px, py], i) => i ? ctx.lineTo(px, py) : ctx.moveTo(px, py)); ctx.stroke();
  });
  ctx.restore();
}
function cloud(x, y, s, a = 1) {
  ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = '#2A3150';
  [[-120, 10, 90], [-30, -30, 110], [80, -5, 95], [160, 20, 70], [0, 30, 100]].forEach(([dx, dy, r]) => { circ(x + dx * s, y + dy * s, r * s); ctx.fill(); });
  ctx.restore();
}

// shared hook picture: the oven, glowing, waves bouncing inside
const OV = { x: 540, y: 1150, s: 1.15 };
function winC(o) { return [o.x - 110 * o.s, o.y]; }
function hookScene(lt, t, waves = 0.55) {
  themeBg('orange', t, 3);
  ovenFront(OV.x, OV.y + Math.sin(t * 2) * 8, OV.s, t, { waves, steam: 0.7, timer: '1:' + String(30 - Math.floor(t % 30)).padStart(2, '0') });
}

const SC = [];
// 1 Hook: you can see your food... so why can't the microwaves get out?
SC.push((lt, t) => {
  const tSee = wt(1, 'see'), tDoor = wt(1, 'door'), tCant = wt(1, 'can\'t'), tOut = wt(1, 'out');
  hookScene(lt, t, lerp(0.45, 1, prog(t, tCant - 0.2, tCant + 0.3)));
  const [cx, cy] = winC(OV);
  circleAnno(cx, cy, 310, 240, prog(t, tDoor - 0.15, tDoor + 0.5), COL.cyan);
  emoji('👀', 860, 760, 170, prog(t, tSee - 0.15, tSee + 0.15), 8);
  stamp('TRAPPED?', 540, 1690, -6, COL.orange, prog(t, tOut - 0.1, tOut + 0.25), 92);
});
// 2 Moment: invisible waves heat the soup; only a thin door between them and you
SC.push((lt, t) => {
  themeBg('dark', t, 7);
  const tInv = wt(2, 'invisible'), tSoup = wt(2, 'soup'), tThin = wt(2, 'thin'), tYou = wt(2, 'you');
  const z = eo(prog(lt, 0, 0.6));
  const o = { x: 540, y: 1180, s: lerp(1.0, 1.12, z) };
  ovenFront(o.x, o.y, o.s, t, { waves: prog(t, tInv - 0.3, tInv + 0.3), steam: lerp(0.3, 1, prog(t, tSoup - 0.2, tSoup + 0.6)), doorHi: prog(t, tThin - 0.15, tThin + 0.2) * (0.75 + 0.25 * Math.sin(t * 8)), timer: '1:12' });
  sticker('INVISIBLE WAVES', 540, 760, -4, COL.orange, '#0A0A12', prog(t, tInv - 0.1, tInv + 0.2), 56, '〰️');
  label('ONLY A THIN DOOR', o.x - 300 * o.s, o.y + 120 * o.s, 120, 1640, prog(t, tThin - 0.1, tThin + 0.4), COL.cyan, 'left');
  emoji('🧑', 900, 1660, 170, prog(t, tYou - 0.15, tYou + 0.15), -6);
});
// 3 Question: light gets through... why don't microwaves?
SC.push(T.question({ theme: 'blue', seed: 9, prop: (x, y, s, t) => ovenFront(x, y, s * 0.55, t, { waves: 0.7, steam: 0.5 }), x: 330, y: 1420, s: 1,
  qAt: { beat: 3, word: 'microwaves', off: -0.3 }, qx: 720, qy: 960,
  emojis: [{ e: '💡', at: { beat: 3, word: 'light' }, x: 180, y: 820, size: 150, rot: -10 }, { e: '🤔', at: { beat: 3, word: 'why' }, x: 880, y: 1660 }] }));
// 4 Inside look: a metal screen full of tiny holes, about a millimetre wide
SC.push((lt, t) => {
  themeBg('teal', t, 11);
  const tLook = wt(4, 'look'), tMetal = wt(4, 'metal'), tHoles = wt(4, 'holes'), tMm = wt(4, 'millimetre');
  const o = { x: 560, y: 1220, s: 1.0 };
  ovenFront(o.x, o.y, o.s, t, { waves: 0.35, steam: 0.5, timer: '0:58' });
  const r = 250 * eob(prog(t, tLook - 0.1, tLook + 0.45));
  const [cx, cy] = winC(o);
  meshMacro(cx, cy, r, t, { glow: prog(t, tHoles - 0.1, tHoles + 0.3) * (0.5 + 0.5 * Math.sin(t * 6)) });
  label('METAL SCREEN', cx + 170, cy - 185, 560, 760, prog(t, tMetal - 0.1, tMetal + 0.4), COL.cyan, 'left');
  label('HOLES ABOUT 1 MM WIDE', cx, cy, 300, 1700, prog(t, tMm - 0.25, tMm + 0.3), COL.yellow, 'left');
  sticker('TINY HOLES', 860, 1540, 6, COL.yellow, '#0A0A12', prog(t, tHoles - 0.1, tHoles + 0.2) * (t < tMm - 0.3 ? 1 : 0), 50, '');
});
// 5 Twist: holes in a shield? terrible idea!
SC.push(T.statement({ theme: 'red', seed: 71, lines: ['HOLES IN', 'A SHIELD?'], at: { beat: 5, word: 'holes' }, prop: '🤨', propY: 1590, s: 0.6,
  stamp: { text: 'TERRIBLE IDEA?', at: { beat: 5, word: 'terrible' }, y: 760, color: COL.orange, size: 76 } }));
// 6 Clue: microwaves are big (12 cm, ~100x the holes), so the screen is a solid wall
SC.push((lt, t) => {
  const tBig = wt(6, 'big'), tEach = wt(6, 'each'), t12 = wt(6, '12'), t100 = wt(6, '100'), tSo = wt(6, 'so'), tWall = wt(6, 'wall');
  if (t < tSo - 0.12) {
    themeBg('dark', t, 21);
    const wl = 420, x0 = 120;
    const grow = eo(prog(lt, 0, 0.8));
    sineWave(-40, 1120, 1120, 1120, wl, 150 * grow, t * 6, { width: 16, alpha: 1 });
    stamp('BIG!', 800, 1540, -8, COL.orange, prog(t, tBig - 0.1, tBig + 0.2) * (t < tEach - 0.2 ? 1 : 0), 110);
    const rp = eo(prog(t, tEach - 0.1, t12 + 0.2));
    if (rp > 0) {
      // ruler one wavelength long
      ctx.save(); ctx.globalAlpha = clamp(rp * 2);
      RR(x0 - 20, 1360, (wl + 40) * rp, 110, 14); ctx.fillStyle = '#FFD93D'; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = '#0A0A12'; ctx.stroke();
      ctx.fillStyle = '#0A0A12';
      for (let k = 0; k <= 12; k++) { const tx = x0 + k * wl / 12; if (tx > x0 - 20 + (wl + 40) * rp) break; ctx.fillRect(tx - 2, 1360, 4, k % 6 === 0 ? 46 : 26); }
      ctx.restore();
      txt('12 CM', x0 + wl / 2, 1440, 50, '#0A0A12', {});
      // crest-to-crest marker
      ctx.save(); ctx.globalAlpha = rp; ctx.setLineDash([12, 12]); ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 4;
      [x0, x0 + wl].forEach(xx => { ctx.beginPath(); ctx.moveTo(xx, 950); ctx.lineTo(xx, 1360); ctx.stroke(); }); ctx.restore();
    }
    const hq = prog(t, t100 - 0.6, t100 - 0.2), hp = eob(hq);
    if (hq > 0) {
      // one hole, to scale: about a hundredth of the wave
      const hx = 820, hy = 1415;
      circ(hx, hy, 3.5); ctx.fillStyle = '#FFFFFF'; ctx.fill();
      ctx.save(); ctx.strokeStyle = COL.yellow; ctx.lineWidth = 5; circ(hx, hy, 34 * hp); ctx.stroke(); ctx.restore();
      txt('1 HOLE', hx, hy + 80, 40, '#FFFFFF', { font: 'Plex', weight: 600, stroke: 8 });
    }
    const cq = prog(t, t100 - 0.1, t100 + 0.25), cp = eob(cq);
    if (cq > 0) { ctx.save(); ctx.translate(540, 1640); ctx.rotate(-0.06); ctx.scale(cp, cp); txt('100x BIGGER', 0, 0, 74, COL.yellow, { stroke: 14 }); ctx.restore(); }
  } else {
    themeBg('dark', t, 23);
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; blob(200, 1200, 600, '#FF9A3D', 0.18); ctx.restore();
    const xw = 760, lt2 = t - (tSo - 0.12);
    const c = lerp(-300, xw + 700, clamp(lt2 / 2.6));
    bouncePacket(40, xw - 13, 1200, c, 300, 150, { width: 14 });
    screenSide(xw, 740, 1660, { gap: 22, pitch: 92 });
    txt('INSIDE', 260, 820, 44, COL.orange, { font: 'Plex', weight: 600 });
    txt('OUTSIDE', 920, 820, 44, '#9AA3B8', { font: 'Plex', weight: 600 });
    stamp('SOLID WALL', 540, 1740, -5, COL.orange, prog(t, tWall - 0.1, tWall + 0.2), 84);
    emoji('🧱', 960, 1250, 140, prog(t, tWall - 0.2, tWall + 0.1), 6);
  }
});
// 7 Decision: light waves are thousands of times smaller: they slip straight through
SC.push((lt, t) => {
  themeBg('dark', t, 25);
  const tL = wt(7, 'light'), tSm = wt(7, 'smaller'), tTh = wt(7, 'through'), tWa = wt(7, 'watch');
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; blob(200, 1250, 650, '#FFB347', 0.22); ctx.restore();
  const xw = 600;
  // the big microwave still bouncing in the top half
  const c = lerp(-300, xw + 640, (lt % 2.8) / 2.8);
  bouncePacket(40, xw - 13, 930, c, 300, 120, { width: 12, alpha: 0.9 });
  soupBowl(170, 1420, 1.0, t, 0.8);
  const gaps = screenSide(xw, 740, 1660, { gap: 22, pitch: 92 });
  const reach = eo(prog(t, tL - 0.1, tTh + 0.3));
  gaps.filter(gy => gy > 1180).forEach((gy, i) => {
    sineWave(250, gy, 880, gy, 16, 7, t * 40 + i, { color: COL.yellow, width: 5, alpha: 1, to: reach });
  });
  eyeBall(960, 1420, 0.62, t, 0);
  label('MICROWAVES BOUNCE', 300, 930 - 120, 120, 690, prog(lt, 0.1, 0.5), COL.orange, 'left');
  label('LIGHT SLIPS THROUGH', xw + 140, 1376, 1050, 1720, prog(t, tSm - 0.1, tSm + 0.4), COL.yellow, 'right');
  sticker('YOU CAN WATCH YOUR FOOD', 540, 1810, -3, COL.yellow, '#0A0A12', prog(t, tWa - 0.1, tWa + 0.2), 44, '🍲');
});
// 8 Payoff: a wall for microwaves and a window for light, at the same time
SC.push((lt, t) => {
  themeBg('pink', t, 31);
  const tWall = wt(8, 'wall'), tWin = wt(8, 'window'), tSame = wt(8, 'same');
  [[300, tWall, 'WALL', 'FOR MICROWAVES', COL.orange, 0], [780, tWin, 'WINDOW', 'FOR LIGHT', COL.yellow, 1]].forEach(([x, ta, title, sub, col, kind]) => {
    const pq = prog(t, ta - 0.25, ta + 0.2), p = eob(pq);
    if (pq <= 0) return;
    ctx.save(); ctx.translate(x, 1160); ctx.scale(p, p);
    RR(-230, -330, 460, 660, 40); ctx.fillStyle = 'rgba(10,10,20,0.8)'; ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = col; ctx.stroke();
    ctx.save(); RR(-230, -330, 460, 660, 40); ctx.clip();
    if (kind === 0) {
      const c = lerp(-420, 260, ((t - ta + 0.3) % 2.2) / 2.2);
      bouncePacket(-210, 90, -60, c, 170, 90, { width: 10 });
      screenSide(100, -300, 200, { gap: 12, pitch: 60, th: 20 });
    } else {
      const gaps = screenSide(-20, -300, 200, { gap: 22, pitch: 60, th: 20 });
      gaps.forEach((gy, i) => sineWave(-210, gy, 150, gy, 12, 5, t * 40 + i, { color: COL.yellow, width: 4 }));
      eyeBall(160, -50, 0.42, t, 0);
    }
    ctx.restore();
    txt(title, 0, 250, 72, col, { stroke: 12 });
    txt(sub, 0, 305, 30, '#FFFFFF', { font: 'Plex', weight: 600 });
    ctx.restore();
  });
  stamp('AT THE SAME TIME!', 540, 1700, -5, COL.green, prog(t, tSame - 0.1, tSame + 0.2), 70);
});
// 9 Surprise: planes use a similar trick against lightning
SC.push((lt, t) => {
  const tPl = wt(9, 'planes'), tTr = wt(9, 'trick'), tLi = wt(9, 'lightning'), tEl = wt(9, 'electricity'), tSk = wt(9, 'skin'), tSa = wt(9, 'safe');
  bg('#0A1030', '#03050F');
  cloud(200, 760, 1.4, 0.9); cloud(860, 700, 1.2, 0.9); cloud(560, 1720, 1.6, 0.7);
  const flash = t > tLi && t < tLi + 0.18 ? 1 - (t - tLi) / 0.18 : 0;
  if (flash > 0) { ctx.save(); ctx.fillStyle = `rgba(255,255,230,${0.35 * flash})`; ctx.fillRect(-200, -200, W + 400, H + 400); ctx.restore(); }
  const px = lerp(-500, 470, eo(prog(lt, 0, 0.9))), py = 1200 + Math.sin(t * 1.5) * 10, ps = 1.0;
  planeSide(px, py, ps, t, { faces: prog(t, tSa - 0.3, tSa + 0.4) });
  const nose = [px + 440 * ps, py + 8 * ps];
  bolt(nose[0] - 160, 560, nose[0], nose[1] - 6, t > tLi - 0.05 ? clamp(1 - (t - tLi - 0.6) / 0.6) * (0.7 + 0.3 * Math.sin(t * 60)) : 0, 3, 18);
  const pts = skinPts(px, py, ps);
  const reach = prog(t, tEl - 0.2, tSk + 0.2);
  if (reach > 0 && t < tSa + 1.2) photonPath(pts, t, { reach, color: COL.yellow, speed: 900, spacing: 46, r: 12, alpha: t > tSa + 0.6 ? clamp(1 - (t - tSa - 0.6) / 0.6) : 1 });
  const tail = pts[pts.length - 1];
  bolt(tail[0], tail[1], tail[0] - 120, tail[1] - 260, prog(t, tSk - 0.1, tSk + 0.05) * clamp(1 - (t - tSk - 0.5) / 0.5), 9, 9);
  sticker('SIMILAR TRICK!', 540, 1660, -5, COL.cyan, '#0A0A12', prog(t, tTr - 0.15, tTr + 0.15) * (t < tLi - 0.2 ? 1 : 0), 58, '✈️');
  label('FLOWS ALONG THE METAL SKIN', px + 100 * ps, py - 58 * ps, 120, 760, prog(t, tSk - 0.4, tSk + 0.1), COL.yellow, 'left');
  sticker('PEOPLE INSIDE: SAFE', 540, 1650, -4, COL.green, '#0A0A12', prog(t, tSa - 0.1, tSa + 0.2), 54, '😊');
});
// 10 CTA
SC.push(T.cta(10, 113));
// 11 Closer -> loops into the hook
SC.push((lt, t) => {
  hookScene(lt, t, 0.6);
  const [cx, cy] = winC(OV);
  emoji('👀', 860, 760, 170, prog(t, wt(11, 'peek') - 0.15, wt(11, 'peek') + 0.15), 8);
  circleAnno(cx, cy, 310, 240, prog(t, wt(11, 'remember') - 0.2, wt(11, 'remember') + 0.4), COL.cyan);
});

function CUTS(idx) {
  if (idx === 5) return [wt(6, 'each') - 0.12, wt(6, 'so') - 0.12];
  if (idx === 8) return [wt(9, 'when') - 0.12];
  return [];
}
function IMPACTS() { return [[wt(1, 'out'), 12], [wt(5, 'terrible'), 14], [wt(6, 'big'), 14], [wt(6, 'wall'), 16], [wt(9, 'lightning'), 20], [wt(8, 'same'), 10]]; }
