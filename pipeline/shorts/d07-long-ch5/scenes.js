// Day 7 long video, chapter 5: why your phone also uses Wi-Fi and phone towers (and how the internet speeds up GPS)
const SC = [];
function netList(w, h, t, o = {}) {
  let g = ctx.createLinearGradient(0, -h / 2, 0, h / 2); g.addColorStop(0, '#0E1530'); g.addColorStop(1, '#1A0E36'); ctx.fillStyle = g; ctx.fillRect(-w / 2, -h / 2, w, h);
  txt('WI-FI NEARBY', 0, -h / 2 + 110, 34, 'rgba(255,255,255,0.85)', { font: 'Plex', weight: 600 });
  const nets = ['CAFE_GUEST', 'HOME-5G', 'LIBRARY_FREE', 'SHOP_123'];
  nets.forEach((n, i) => { const y = -h / 2 + 200 + i * 110, p = clamp((o.p || 0) * 5 - i);
    RR(-w / 2 + 30, y - 42, w - 60, 84, 18); ctx.fillStyle = 'rgba(255,255,255,0.1)'; ctx.fill();
    txt(n, -w / 2 + 60, y, 30, '#FFFFFF', { align: 'left', font: 'Plex', weight: 600 });
    for (let k = 0; k < 3; k++) { RR(w / 2 - 120 + k * 18, y + 14 - k * 12, 12, 12 + k * 12, 3); ctx.fillStyle = COL.yellow; ctx.fill(); }
    if (p > 0) { ctx.save(); ctx.globalAlpha = p; circ(w / 2 - 50, y, 20); ctx.fillStyle = COL.green; ctx.fill(); txt('✓', w / 2 - 50, y + 2, 26, '#0A0A12'); ctx.restore(); } });
}
function mapPins(t, p, seed = 3) {
  ctx.save(); RR(90, 700, 900, 900, 40); ctx.fillStyle = '#E9EEF1'; ctx.fill(); ctx.clip();
  ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 26; [[90, 900, 990, 980], [400, 700, 330, 1600], [700, 700, 760, 1600], [90, 1350, 990, 1300]].forEach(([a, b, c, d]) => { ctx.beginPath(); ctx.moveTo(a, b); ctx.lineTo(c, d); ctx.stroke(); });
  ctx.fillStyle = '#BFE6B3'; RR(450, 1020, 220, 230, 30); ctx.fill();
  for (let k = 0; k < 26; k++) { const q = clamp(p * 26 - k); if (q <= 0) continue; const x = 140 + hash(k + seed) * 800, y = 760 + hash(k * 3 + seed) * 800;
    const e = k % 3 === 0 ? '🗼' : '📶'; emoji(e, x, y, 58, q, 0); }
  ctx.restore();
}
function roofRoom(t) {
  bg('#2A1A3A', '#120A1A');
  ctx.fillStyle = '#4A2A1A'; ctx.beginPath(); ctx.moveTo(-40, 860); ctx.lineTo(540, 600); ctx.lineTo(1120, 860); ctx.lineTo(1120, 920); ctx.lineTo(540, 660); ctx.lineTo(-40, 920); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#3A2440'; ctx.fillRect(60, 900, 960, 760); ctx.fillStyle = '#5A3A2A'; ctx.fillRect(60, 1600, 960, 60);
}
// 1 Chapter card
SC.push(T.chapter({ kicker: 'CHAPTER 5', lines: ['WI-FI AND', 'TOWERS'], prop: '📶', seed: 91, theme: 'orange' }));
// 2 Satellite signals need a clear view of the sky; walls, roofs and tall buildings can block them
SC.push((lt, t) => {
  const tCl = wt(2, 'clear'), tWa = wt(2, 'walls'), tBl = wt(2, 'block');
  if (t < tWa - 0.12) {
    themeBg('blue', t, 93);
    ctx.fillStyle = '#2E7D4A'; ctx.fillRect(0, 1500, W, 460);
    [[200, 760], [540, 690], [880, 760]].forEach(([x, y], i) => { gpsSat(x, y, 0.26, t, { glow: 0.5, color: GPS4[i] }); pulses(x, y + 40, 540, 1330, t, { color: GPS4[i], speed: 420, stop: Math.min(1.01, prog(t, lt < 0 ? 0 : t - lt, tCl) * 1.1) }); });
    callPhone({ x: 540, y: 1440, s: 0.26, t, content: mapScreen({ heading: 0, dy: 40 }) });
    sticker('CLEAR VIEW', 540, 1640 - 10, -4, COL.green, '#0A0A12', prog(t, tCl - 0.1, tCl + 0.2), 54, '✅');
  } else {
    bg('#0A1440', '#02061A');
    const ends = [[335, 1100], [470, 840], [750, 920]];
    [[200, 700], [540, 640], [880, 700]].forEach(([x, y], i) => { gpsSat(x, y, 0.24, t, { glow: 0.4, color: GPS4[i] }); pulses(x, y + 40, ends[i][0], ends[i][1], t, { color: GPS4[i], speed: 420 }); emoji('💥', ends[i][0], ends[i][1] + 10, 80, prog(t, tWa, tWa + 0.3), 0); });
    citySkyline(1620, t, {});
    callPhone({ x: 540, y: 1480, s: 0.22, t, content: mapScreen({ heading: 0, dy: 40 }) });
    stamp('BLOCKED!', 540, 1300, -6, COL.red, prog(t, tBl - 0.15, tBl + 0.15), 90);
  }
});
// 3 When the sky is hidden, your phone looks for other clues: the Wi-Fi networks and phone towers around it
SC.push((lt, t) => {
  roofRoom(t);
  const tHi = wt(3, 'hidden'), tCl = wt(3, 'clues:'), tWi = wt(3, 'wi-fi'), tTo = wt(3, 'towers');
  callPhone({ x: 540, y: 1330, s: 0.3, t, content: mapScreen({ heading: 0, dy: 40 }) });
  const wp = prog(t, tWi - 0.3, tWi + 0.2), tp = prog(t, tTo - 0.3, tTo + 0.2);
  wifiRouter(230, 1200, 0.42 * eob(wp), t, wp); if (wp > 0) gpsArcs(300, 1180, 0, t, COL.yellow, wp, { reach: 200 });
  cellTower(900, 1600, 0.75 * eob(tp), t, { waves: tp });
  emoji('🔍', 640, 1180, 110, prog(t, tCl - 0.2, tCl + 0.1), 10);
  sticker('SKY HIDDEN', 540, 1000, -4, COL.purple, '#FFFFFF', prog(t, tHi - 0.1, tHi + 0.2) * (t < tWi - 0.3 ? 1 : 0), 52, '🏠');
  label('WI-FI', 230, 1160, 100, 1000, prog(t, tWi - 0.1, tWi + 0.4), COL.yellow, 'left');
  label('PHONE TOWER', 900, 1080, 1040, 1000, prog(t, tTo - 0.1, tTo + 0.4), COL.orange, 'right');
});
// 4 Phone makers keep a huge map of where Wi-Fi hotspots and towers are, helped by phones like yours
SC.push((lt, t) => {
  themeBg('teal', t, 95);
  const tHu = wt(4, 'huge'), tMa = wt(4, 'map'), tHe = wt(4, 'helped'), tYo = wt(4, 'yours');
  mapPins(t, prog(t, tMa - 0.4, tHe + 0.4));
  const hp = prog(t, tHe - 0.2, tYo + 0.3);
  if (hp > 0) [[230, 1500], [820, 1450], [520, 820]].forEach(([x, y], i) => { const q = clamp(hp * 3 - i); if (q <= 0) return; callPhone({ x, y, s: 0.16, t, content: homeScreen }); bubble('+1', x + 70, y - 110, COL.green, q, -1); });
  sticker('A HUGE MAP', 540, 690, -4, COL.yellow, '#0A0A12', prog(t, tHu - 0.1, tHu + 0.2), 54, '🗺️');
});
// 5 Spot a few networks it knows, and your phone works out roughly where you are, even indoors
SC.push((lt, t) => {
  const tKn = wt(5, 'knows'), tRo = wt(5, 'roughly'), tIn = wt(5, 'indoors');
  if (t < tRo - 0.3) {
    themeBg('purple', t, 97);
    callPhone({ x: 540, y: 1160, s: 0.86, t, content: (w, h, tt) => netList(w, h, tt, { p: prog(t, tKn - 0.5, tKn + 0.4) }) });
    sticker('I KNOW THESE!', 540, 720, -4, COL.green, '#0A0A12', prog(t, tKn - 0.1, tKn + 0.2), 52, '💡');
  } else {
    roofRoom(t);
    callPhone({ x: 540, y: 1250, s: 0.62, t, content: mapScreen({ heading: 0, dy: 40 }) });
    const rp = prog(t, tRo - 0.3, tRo + 0.3);
    ctx.save(); ctx.globalAlpha = 0.55 * rp; circ(540, 1250 + 40 * 0.62, 150); ctx.fillStyle = '#1A73E8'; ctx.fill(); ctx.restore();
    if (rp > 0) { ctx.save(); ctx.globalAlpha = rp; ctx.lineWidth = 6; ctx.strokeStyle = '#1A73E8'; circ(540, 1250 + 40 * 0.62, 150); ctx.stroke(); ctx.restore(); }
    sticker('ROUGHLY HERE', 540, 1000, -4, COL.cyan, '#0A0A12', rp * (t < tIn - 0.2 ? 1 : 0), 50, '📍');
    stamp('EVEN INDOORS!', 540, 1000, -5, COL.green, prog(t, tIn - 0.15, tIn + 0.15), 70);
  }
});
// 6 The internet helps GPS too: satellites send their data really slowly, 50 bits a second. A plain GPS can take up to 12.5 minutes!
SC.push((lt, t) => {
  const tIn = wt(6, 'internet'), tSl = wt(6, 'slowly:'), t50 = wt(6, '50'), tPl = wt(6, 'plain'), t12 = wt(6, '125');
  if (t < tPl - 0.12) {
    themeBg('dark', t, 99);
    gpsSat(540, 800, 0.62, t, { glow: 0.4 });
    // slow trickle of bits
    const sp = prog(t, tSl - 0.4, tSl);
    if (sp > 0) for (let k = 0; k < 5; k++) { const q = ((t * 0.25 + k / 5) % 1); ctx.save(); ctx.globalAlpha = sp * Math.min(1, (1 - q) * 3); txt(k % 2 ? '1' : '0', 540, lerp(900, 1300, q), 52, COL.green, { font: 'Plex', weight: 600, stroke: 6 }); ctx.restore(); }
    const bp = clamp((t - tSl) * 0.02);
    RR(140, 1380, 800, 60, 30); ctx.fillStyle = 'rgba(255,255,255,0.15)'; ctx.fill(); RR(140, 1380, 800 * Math.max(0.02, bp), 60, 30); ctx.fillStyle = COL.green; ctx.fill();
    txt('DOWNLOADING ORBIT DATA...', 540, 1490, 38, '#FFFFFF', { font: 'Plex', weight: 600, stroke: 6 });
    emoji('🐌', 860, 1300, 120, prog(t, tSl - 0.2, tSl + 0.1), 0);
    sticker('THE INTERNET HELPS', 540, 700, -4, COL.cyan, '#0A0A12', prog(t, tIn - 0.1, tIn + 0.2) * (t < t50 - 0.3 ? 1 : 0), 50, '🌐');
    stamp('50 BITS A SECOND', 540, 1620, -5, COL.red, prog(t, t50 - 0.15, t50 + 0.15), 62);
  } else {
    themeBg('red', t, 101);
    const p = eo(prog(t, t12 - 0.4, t12 + 0.5));
    clockFaceMin(540, 1100, 260, p);
    const pt = eob(prog(t, t12 - 0.2, t12 + 0.2));
    if (prog(t, t12 - 0.2, t12 + 0.2) > 0) { ctx.save(); ctx.translate(540, 1500); ctx.scale(pt, pt); txt('UP TO 12.5 MINUTES', 0, 0, 76, COL.yellow, { stroke: 12 }); ctx.restore(); }
    emoji('😴', 870, 760, 130, prog(t, t12 + 0.3, t12 + 0.6), 8);
  }
});
function clockFaceMin(x, y, r, p) {
  ctx.save(); ctx.translate(x, y); circ(0, 0, r); ctx.fillStyle = '#F4F6FA'; ctx.fill(); ctx.lineWidth = 20; ctx.strokeStyle = '#3A4152'; ctx.stroke();
  for (let k = 0; k < 12; k++) { ctx.save(); ctx.rotate(k * Math.PI / 6); ctx.fillStyle = '#1A1D25'; RR(-5, -r * 0.88, 10, k % 3 ? r * 0.1 : r * 0.17, 3); ctx.fill(); ctx.restore(); }
  const a = Math.PI * 2 * (12.5 / 60) * p;
  ctx.globalAlpha = 0.5; ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, r * 0.84, -Math.PI / 2, -Math.PI / 2 + a); ctx.closePath(); ctx.fillStyle = COL.red; ctx.fill(); ctx.globalAlpha = 1;
  ctx.rotate(a); ctx.strokeStyle = '#1A1D25'; ctx.lineWidth = 14; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(0, 20); ctx.lineTo(0, -r * 0.78); ctx.stroke();
  ctx.restore(); circ(x, y, 16); ctx.fillStyle = '#1A1D25'; ctx.fill();
}
// 7 Your phone grabs that data over the internet instead, so it finds you much faster
SC.push((lt, t) => {
  themeBg('green', t, 103);
  const tGr = wt(7, 'grabs'), tIn = wt(7, 'internet'), tFi = wt(7, 'finds'), tFa = wt(7, 'faster');
  cellTower(220, 1500, 0.8, t, { waves: 1, color: COL.cyan, reach: 300 });
  const dp = eio(prog(t, tGr - 0.2, tIn + 0.4));
  callPhone({ x: 720, y: 1200, s: 0.62, t, content: dp < 1 || t < tFi - 0.2 ? (w, h, tt) => { ctx.fillStyle = '#0E1530'; ctx.fillRect(-w / 2, -h / 2, w, h); txt('GETTING DATA', 0, -60, 34, '#FFFFFF', { font: 'Plex', weight: 600 });
      RR(-170, 0, 340, 40, 20); ctx.fillStyle = 'rgba(255,255,255,0.15)'; ctx.fill(); RR(-170, 0, 340 * Math.max(0.05, dp), 40, 20); ctx.fillStyle = COL.cyan; ctx.fill(); txt(Math.round(dp * 100) + '%', 0, 110, 40, COL.cyan, { font: 'Plex', weight: 600 }); }
    : mapScreen({ heading: 0, dy: 40 }) });
  if (t > tFi - 0.2) circleAnno(720, 1200 + 40 * 0.62, 70, 70, prog(t, tFi - 0.2, tFi + 0.4), COL.green);
  sticker('VIA THE INTERNET', 540, 720, -4, COL.cyan, '#0A0A12', prog(t, tIn - 0.1, tIn + 0.2) * (t < tFa - 0.3 ? 1 : 0), 50, '⚡');
  stamp('MUCH FASTER!', 540, 720, -5, COL.green, prog(t, tFa - 0.15, tFa + 0.15), 76);
});

function CUTS(idx) { if (idx === 1) return [wt(2, 'walls') - 0.12]; if (idx === 4) return [wt(5, 'roughly') - 0.3]; if (idx === 5) return [wt(6, 'plain') - 0.12]; return []; }
function IMPACTS() { return [[wt(1, 'chapter'), 12], [wt(2, 'block'), 12], [wt(5, 'indoors'), 8], [wt(6, '125'), 12], [wt(7, 'faster'), 10]]; }
