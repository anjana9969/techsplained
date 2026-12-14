// Day 7 long video, chapter 4: Einstein's correction (relativity and the GPS clocks)
const SC = [];
// analogue clock face; ang = hand angle (radians), col = rim colour
function clockFace(x, y, r, ang, col, o = {}) {
  ctx.save(); ctx.translate(x, y);
  ctx.save(); ctx.globalAlpha = 0.45; blob(8, 16, r * 1.5, '#000000', 0.6); ctx.restore();
  circ(0, 0, r); ctx.fillStyle = '#F4F6FA'; ctx.fill(); ctx.lineWidth = r * 0.09; ctx.strokeStyle = col; ctx.stroke();
  for (let k = 0; k < 12; k++) { ctx.save(); ctx.rotate(k * Math.PI / 6); ctx.fillStyle = '#1A1D25'; RR(-r * 0.025, -r * 0.88, r * 0.05, k % 3 ? r * 0.1 : r * 0.17, 3); ctx.fill(); ctx.restore(); }
  ctx.save(); ctx.rotate(ang); ctx.strokeStyle = '#FF3B3B'; ctx.lineWidth = r * 0.05; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(0, r * 0.15); ctx.lineTo(0, -r * 0.78); ctx.stroke(); ctx.restore();
  circ(0, 0, r * 0.07); ctx.fillStyle = '#FF3B3B'; ctx.fill();
  ctx.restore();
  if (o.label) txt(o.label, x, y + r + 60, 40, o.labelCol || '#FFFFFF', { stroke: 8 });
}
function badge(x, y, text, color, p, size = 56, rot = -3) {
  if (p <= 0) return; const s = eob(clamp(p));
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot * Math.PI / 180); ctx.scale(s, s); ctx.font = `600 ${size}px Plex`; const w = ctx.measureText(text).width + 70;
  RR(-w / 2, -size * 0.9, w, size * 1.8, 24); ctx.fillStyle = color; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = '#000'; ctx.stroke();
  txt(text, 0, 4, size, '#0A0A12', { font: 'Plex', weight: 600 }); ctx.restore();
}
// 1 Chapter card
SC.push(T.chapter({ kicker: 'CHAPTER 4', lines: ["EINSTEIN'S", 'CORRECTION'], prop: '🕰️', seed: 89, theme: 'gold' }));
// 2 GPS satellites race along at about 14,000 km an hour
SC.push((lt, t) => {
  themeBg('dark', t, 71);
  const tRa = wt(2, 'race'), t14 = wt(2, '14000'), tHo = wt(2, 'hour');
  gpsEarth(540, 2700, 1200, t, { spin: t * 0.6 });
  const sp = prog(t, tRa - 0.4, tRa + 0.2);
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (let k = 0; k < 14; k++) { const y = 860 + hash(k) * 520, len = 200 + hash(k + 4) * 400, x = W - ((t * 1400 * (0.6 + hash(k + 7)) + hash(k + 2) * 2000) % (W + 800)) + 400;
    ctx.strokeStyle = rgba('#FFFFFF', 0.35 * sp); ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + len, y); ctx.stroke(); }
  ctx.restore();
  gpsSat(540 + Math.sin(t * 9) * 4 * sp, 1080, 1.0, t, { rot: -8, glow: 0.3 });
  const p = eo(prog(t, t14 - 0.3, tHo + 0.2));
  if (prog(t, t14 - 0.3, tHo + 0.2) > 0) { txt(Math.round(lerp(0, 14000, p) / 100) * 100 === 14000 ? '14,000' : (Math.round(lerp(0, 14000, p) / 100) * 100).toLocaleString('en-US'), 540, 1480, 150, COL.cyan, { stroke: 16 });
    txt('KM AN HOUR', 540, 1610, 56, '#FFFFFF', { stroke: 10 }); }
  else sticker('ZOOM!', 540, 1500, -5, COL.cyan, '#0A0A12', sp, 70, '💨');
});
// 3 Moving clocks tick slower: up there, about 7 millionths of a second lost every day
SC.push((lt, t) => {
  themeBg('blue', t, 73);
  const tMo = wt(3, 'moving'), tSl = wt(3, 'slower'), t7 = wt(3, '7'), tLo = wt(3, 'lost');
  const slow = prog(t, tSl - 0.3, tSl + 0.2);
  clockFace(290, 1130, 190, t * 2.2, '#9AA3B8', { label: 'ON THE GROUND' });
  clockFace(790, 1130, 190, t * 2.2 - slow * (t - tSl + 0.3) * 0.9, COL.cyan, { label: 'MOVING FAST', labelCol: COL.cyan });
  const mp = prog(t, tMo - 0.3, tMo + 0.2);
  if (mp > 0) { ctx.save(); ctx.globalAlpha = mp; for (let k = 0; k < 4; k++) { ctx.strokeStyle = rgba(COL.cyan, 0.7); ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(560 - k * 10, 1020 + k * 60); ctx.lineTo(600 - k * 10 - 60, 1020 + k * 60); ctx.stroke(); } ctx.restore(); }
  sticker('TICKS SLOWER', 790, 820, 4, COL.cyan, '#0A0A12', prog(t, tSl - 0.1, tSl + 0.2) * (t < t7 - 0.2 ? 1 : 0), 46, '🐢');
  badge(540, 1580, '−0.000007 s A DAY', COL.cyan, prog(t, t7 - 0.15, t7 + 0.2), 54);
});
// 4 Clocks tick faster where gravity is weaker, far from the Earth: that adds about 45 millionths of a second a day
SC.push((lt, t) => {
  themeBg('purple', t, 75);
  const tFa = wt(4, 'faster'), tGr = wt(4, 'gravity'), tWe = wt(4, 'weaker'), tAd = wt(4, 'adds'), t45 = wt(4, '45');
  gpsEarth(540, 1500, 240, t);
  const gp = prog(t, tGr - 0.3, tGr + 0.3);
  if (gp > 0) for (let k = 1; k <= 5; k++) { ctx.save(); ctx.globalAlpha = gp * (0.85 - k * 0.15); ctx.strokeStyle = COL.pink; ctx.lineWidth = 9 - k; ctx.setLineDash([16, 12]); circ(540, 1500, 240 + k * 85); ctx.stroke(); ctx.restore(); }
  gpsSat(780, 880, 0.42, t, { clock: 1, glow: 0.3 });
  clockFace(300, 910, 120, t * 2.2 + prog(t, tFa - 0.2, tFa + 0.2) * (t - tFa + 0.2) * 1.2, COL.orange, {});
  sticker('WEAKER GRAVITY UP HERE', 540, 700, -3, COL.pink, '#FFFFFF', prog(t, tWe - 0.1, tWe + 0.2) * (t < t45 - 0.2 ? 1 : 0), 44, '🪶');
  sticker('TICKS FASTER', 300, 1095, -5, COL.orange, '#0A0A12', prog(t, tFa - 0.1, tFa + 0.2) * (t < tAd - 0.2 ? 1 : 0), 42, '🐇');
  badge(430, 1110, '+0.000045 s A DAY', COL.orange, prog(t, t45 - 0.15, t45 + 0.2), 50, 3);
});
// 5 Put together, the satellite clocks run about 38 millionths of a second fast, every day
SC.push((lt, t) => {
  themeBg('gold', t, 77);
  const tTo = wt(5, 'together'), t38 = wt(5, '38'), tFa = wt(5, 'fast'), tSi = wt(5, 'single');
  const rows = [['GRAVITY', '+45', COL.orange, tTo - 0.3], ['SPEED', '−7', COL.cyan, tTo + 0.1]];
  rows.forEach(([name, v, col, ta], i) => { const p = eob(prog(t, ta, ta + 0.3)); if (prog(t, ta, ta + 0.3) <= 0) return;
    ctx.save(); ctx.translate(540, 820 + i * 170); ctx.scale(p, p); RR(-400, -66, 800, 132, 28); ctx.fillStyle = 'rgba(0,0,0,0.7)'; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = col; ctx.stroke();
    txt(name, -350, 4, 54, '#FFFFFF', { align: 'left', stroke: 8 }); txt(v, 350, 4, 76, col, { align: 'right', stroke: 10 }); ctx.restore(); });
  const pl = prog(t, t38 - 0.6, t38 - 0.2);
  if (pl > 0) { ctx.save(); ctx.globalAlpha = pl; ctx.fillStyle = '#FFFFFF'; ctx.fillRect(160, 1080, 760 * eo(pl), 8); ctx.restore(); }
  const p3 = eob(prog(t, t38 - 0.2, t38 + 0.2));
  if (prog(t, t38 - 0.2, t38 + 0.2) > 0) { ctx.save(); ctx.translate(540, 1220); ctx.scale(p3, p3); txt('+38', 0, 0, 190, COL.yellow, { stroke: 18 }); ctx.restore(); txt('MILLIONTHS OF A SECOND', 540, 1360, 48, '#FFFFFF', { stroke: 10 }); }
  badge(540, 1530, 'FAST, EVERY DAY', COL.yellow, prog(t, tFa - 0.1, tFa + 0.2), 54);
  emoji('📅', 880, 1650, 110, prog(t, tSi - 0.2, tSi + 0.1), 8);
});
// 6 That sounds tiny, but radio signals travel more than 10 km in that time. Left alone, the error would keep growing every day.
SC.push((lt, t) => {
  const tTi = wt(6, 'tiny'), tSi = wt(6, 'signals'), t10 = wt(6, '10'), tAnd = wt(6, 'and'), tGr = wt(6, 'growing');
  if (t < tAnd - 0.12) {
    themeBg('red', t, 79);
    emoji('🤏', 200, 780, 130, prog(t, tTi - 0.2, tTi + 0.1), -8);
    txt('IN 0.000038 s', 640, 790, 60, COL.yellow, { font: 'Plex', weight: 600, stroke: 10 });
    // a ruler: a radio pulse covers more than 10 km in 38 millionths of a second
    const x0 = 110, x1 = 970, y = 1180;
    RR(x0 - 20, y - 60, x1 - x0 + 40, 120, 30); ctx.fillStyle = 'rgba(0,0,0,0.6)'; ctx.fill();
    for (let k = 0; k <= 11; k++) { const x = lerp(x0, x1, k / 11.4); ctx.fillStyle = '#FFFFFF'; ctx.fillRect(x - 2, y - (k % 5 ? 20 : 40), 4, k % 5 ? 40 : 80); }
    txt('0 KM', x0, y + 100, 40, '#FFFFFF', { stroke: 8 }); txt('11 KM', x1 - 20, y + 100, 40, COL.yellow, { stroke: 8 });
    const q = prog(t, tSi - 0.2, t10 + 0.2), px = lerp(x0, x1, eio(q));
    if (q > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createLinearGradient(x0, 0, px, 0); g.addColorStop(0, rgba(COL.cyan, 0)); g.addColorStop(1, rgba(COL.cyan, 0.9));
      ctx.fillStyle = g; ctx.fillRect(x0, y - 10, px - x0, 20); blob(px, y, 90, COL.cyan, 0.8); ctx.restore(); }
    stamp('MORE THAN 10 KM!', 540, 1500, -6, COL.red, prog(t, t10 - 0.1, t10 + 0.2), 76);
  } else {
    themeBg('red', t, 80);
    const days = [['DAY 1', '+0.000038 s'], ['DAY 2', '+0.000076 s'], ['DAY 3', '+0.000114 s']];
    days.forEach(([d, v], i) => { const ta = tGr - 0.4 + i * 0.35, p = eob(prog(t, ta, ta + 0.3)); if (prog(t, ta, ta + 0.3) <= 0) return;
      const y = 880 + i * 200, w = 820, bw = w * (i + 1) / 3;
      ctx.save(); ctx.translate(540, y); ctx.scale(p, p); RR(-w / 2, -70, w, 140, 30); ctx.fillStyle = 'rgba(0,0,0,0.55)'; ctx.fill();
      RR(-w / 2, -70, bw, 140, 30); ctx.fillStyle = rgba(COL.red, 0.75); ctx.fill(); RR(-w / 2, -70, w, 140, 30); ctx.lineWidth = 5; ctx.strokeStyle = '#FFFFFF'; ctx.stroke();
      txt(d + ':  ' + v, 0, 4, 46, '#FFFFFF', { font: 'Plex', weight: 600, stroke: 6 }); ctx.restore(); });
    emoji('📅', 540, 1560, 140, prog(t, tAnd - 0.2, tAnd + 0.1), -6);
    sticker('THE ERROR GROWS', 540, 720, -4, COL.yellow, '#0A0A12', prog(t, tGr - 0.1, tGr + 0.2), 54, '📈');
  }
});
// 7 Engineers set the satellite clocks to tick a tiny bit slower before launch; in orbit they stay in step, with help from ground control
SC.push((lt, t) => {
  const tEn = wt(7, 'engineers'), tSl = wt(7, 'slower'), tLa = wt(7, 'launch'), tOn = wt(7, 'once'), tSt = wt(7, 'step'), tCo = wt(7, 'control');
  if (t < tOn - 0.12) {
    themeBg('teal', t, 81);
    // launch pad: rocket with the satellite inside, and a dial set a touch slower
    ctx.fillStyle = '#3A3F4B'; ctx.fillRect(0, 1560, W, 400);
    ctx.save(); ctx.translate(300, 1180); ctx.font = '380px "Noto Color Emoji"'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.rotate(-Math.PI / 4); ctx.fillText('🚀', 0, 0); ctx.restore();
    const turn = eio(prog(t, tSl - 0.4, tSl + 0.3));
    ctx.save(); ctx.translate(780, 1050); circ(0, 0, 150); ctx.fillStyle = '#E8ECF4'; ctx.fill(); ctx.lineWidth = 14; ctx.strokeStyle = '#3A4152'; ctx.stroke();
    ctx.rotate(lerp(0, -0.5, turn)); ctx.fillStyle = '#FF3B3B'; RR(-10, -140, 20, 100, 8); ctx.fill(); ctx.restore();
    txt('SLOWER', 640, 840, 40, COL.cyan, { stroke: 8 }); txt('FASTER', 920, 840, 40, COL.orange, { stroke: 8 });
    const fp = prog(t, tSl, tSl + 0.4);
    if (fp > 0) { ctx.save(); ctx.globalAlpha = fp; txt('10.23 MHz', 780, 1270, 44, '#9AA3B8', { font: 'Plex', weight: 600, stroke: 6 }); ctx.strokeStyle = COL.red; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(660, 1270); ctx.lineTo(900, 1270); ctx.stroke();
      txt('10.22999999543', 780, 1340, 44, COL.cyan, { font: 'Plex', weight: 600, stroke: 6 }); txt('MHz', 780, 1400, 40, COL.cyan, { font: 'Plex', weight: 600, stroke: 6 }); ctx.restore(); }
    emoji('👷', 120, 1480, 140, prog(t, tEn - 0.2, tEn + 0.1), 0);
    sticker('BEFORE LAUNCH', 540, 720, -4, COL.yellow, '#0A0A12', prog(t, tLa - 0.15, tLa + 0.15), 52, '🛠️');
  } else {
    themeBg('dark', t, 83);
    gpsEarth(540, 2500, 1000, t, { spin: 0.6 });
    gpsSat(540, 820, 0.62, t, { clock: 1, glow: 0.4 });
    const tt = t - tOn;
    gpsClock(540, 1130, 0.78, t, { time: 5 + tt, label: 'IN ORBIT', color: COL.cyan });
    gpsClock(540, 1400, 0.78, t, { time: 5 + tt, label: 'ON THE GROUND', color: COL.green });
    stamp('IN STEP!', 540, 1610, -5, COL.green, prog(t, tSt - 0.15, tSt + 0.15) * (t < tCo - 0.4 ? 1 : 0), 72);
    const cp = prog(t, tCo - 0.5, tCo);
    if (cp > 0) { emoji('📡', 130, 1600, 140, cp, -10); pulses(150, 1540, 360, 840, t, { color: COL.yellow, stop: Math.min(1.01, cp * 1.1), speed: 500, width: 10 });
      sticker('GROUND CONTROL HELPS', 620, 1610, -4, COL.yellow, '#0A0A12', prog(t, tCo - 0.2, tCo + 0.1), 44, '🛠️'); }
  }
});

function CUTS(idx) { if (idx === 5) return [wt(6, 'and') - 0.12]; if (idx === 6) return [wt(7, 'once') - 0.12]; return []; }
function IMPACTS() { return [[wt(1, 'chapter'), 12], [wt(2, '14000'), 8], [wt(5, '38'), 14], [wt(6, '10'), 14], [wt(7, 'step'), 8]]; }
