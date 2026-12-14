// Day 6 Short 1: how Bluetooth avoids crashing into other signals (frequency hopping across 79 channels, adaptive hopping, the name)
// Bluetooth signals are drawn in cyan, Wi-Fi in yellow, the speaker in pink. The Bluetooth logo itself is never drawn: only the two runes.
const BTC = '#3EE7FF', WFC = '#FFD93D', SPC = '#FF4FA8';
// ---------- props ----------
function earbud(x, y, s, flip = 1, glow = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s * flip, s);
  ctx.save(); ctx.globalAlpha = 0.45; blob(10, 60, 150, '#000000', 0.6); ctx.restore();
  ctx.save(); ctx.rotate(0.25); RR(-22, 10, 44, 170, 22); let g = ctx.createLinearGradient(-22, 0, 22, 0); g.addColorStop(0, '#C9D0DC'); g.addColorStop(0.5, '#FFFFFF'); g.addColorStop(1, '#AAB3C4'); ctx.fillStyle = g; ctx.fill();
  ctx.lineWidth = 3; ctx.strokeStyle = '#8A93A8'; ctx.stroke(); circ(0, 170, 9); ctx.fillStyle = '#5E667A'; ctx.fill(); ctx.restore();
  circ(0, 0, 66); g = ctx.createRadialGradient(-20, -24, 6, 0, 0, 70); g.addColorStop(0, '#FFFFFF'); g.addColorStop(1, '#C9D0DC'); ctx.fillStyle = g; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = '#8A93A8'; ctx.stroke();
  ctx.beginPath(); ctx.ellipse(-26, -4, 22, 30, 0.3, 0, Math.PI * 2); ctx.fillStyle = '#2A2F3B'; ctx.fill();
  if (glow > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; blob(0, 0, 160, BTC, 0.45 * glow); ctx.restore(); }
  ctx.restore();
}
function earbudPair(x, y, s, glow = 0) { earbud(x - 70 * s, y, s, 1, glow); earbud(x + 70 * s, y, s, -1, glow); }
function router(x, y, s, t, glow = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.save(); ctx.globalAlpha = 0.45; blob(10, 50, 300, '#000000', 0.6); ctx.restore();
  [-1, 1].forEach(sd => { ctx.save(); ctx.translate(sd * 140, -40); ctx.rotate(sd * 0.22); RR(-14, -190, 28, 200, 14); ctx.fillStyle = '#2A2F3B'; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = '#5E667A'; ctx.stroke(); ctx.restore(); });
  RR(-210, -60, 420, 130, 34); let g = ctx.createLinearGradient(0, -60, 0, 70); g.addColorStop(0, '#4A5266'); g.addColorStop(1, '#1A1D25'); ctx.fillStyle = g; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = '#6E778C'; ctx.stroke();
  for (let k = 0; k < 4; k++) { const on = (Math.floor(t * 6 + k * 1.7) % 3) !== 0; circ(-120 + k * 50, 10, 10); ctx.fillStyle = on ? COL.green : '#1E4A2A'; ctx.fill(); }
  txt('Wi-Fi', 130, 10, 34, '#FFFFFF', { font: 'Plex', weight: 600 });
  if (glow > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; blob(0, 0, 260, WFC, 0.4 * glow); ctx.restore(); }
  ctx.restore();
}
function smartSpeaker(x, y, s, t, glow = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.save(); ctx.globalAlpha = 0.45; blob(10, 60, 260, '#000000', 0.6); ctx.restore();
  RR(-120, -180, 240, 360, 100); let g = ctx.createLinearGradient(-120, 0, 120, 0); g.addColorStop(0, '#2A2F3B'); g.addColorStop(0.45, '#5E667A'); g.addColorStop(1, '#1A1D25'); ctx.fillStyle = g; ctx.fill();
  ctx.save(); RR(-120, -180, 240, 360, 100); ctx.clip(); ctx.fillStyle = 'rgba(0,0,0,0.35)';
  for (let gy = -130; gy < 170; gy += 22) for (let gx = -110; gx < 120; gx += 22) { circ(gx + ((gy / 22) % 2 ? 11 : 0), gy, 5); ctx.fill(); } ctx.restore();
  ctx.beginPath(); ctx.ellipse(0, -168, 96, 18, 0, 0, Math.PI * 2); ctx.fillStyle = '#14161D'; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = rgba(SPC, 0.6 + 0.4 * Math.sin(t * 5)); ctx.stroke();
  if (glow > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; blob(0, 0, 260, SPC, 0.4 * glow); ctx.restore(); }
  ctx.restore();
}
// radio waves: arcs leaving (x, y) towards angle ang (radians), moving outwards
function waves(x, y, ang, t, color, a, o = {}) {
  if (a <= 0) return;
  const n = o.n || 4, reach = o.reach || 260, spread = o.spread || 0.55, sp = o.speed || 0.9;
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.lineCap = 'round';
  for (let k = 0; k < n; k++) { const q = (t * sp + k / n) % 1, r = 40 + q * reach;
    ctx.strokeStyle = rgba(color, a * (1 - q) * 0.9); ctx.lineWidth = 9; ctx.beginPath(); ctx.arc(x, y, r, ang - spread, ang + spread); ctx.stroke(); }
  ctx.restore();
}
const HOOK = { ear: [250, 900], wifi: [800, 920], spk: [540, 1470], mid: [540, 1160] };
function hookScene(t, o = {}) {
  themeBg('purple', t, 3);
  const a = o.waves === undefined ? 1 : o.waves, m = HOOK.mid;
  const ang = p => Math.atan2(m[1] - p[1], m[0] - p[0]);
  waves(HOOK.ear[0], HOOK.ear[1], ang(HOOK.ear), t, BTC, a * (o.ea || 1), { reach: 300 });
  waves(HOOK.wifi[0], HOOK.wifi[1], ang(HOOK.wifi), t + 0.3, WFC, a * (o.wa || 1), { reach: 300 });
  waves(HOOK.spk[0], HOOK.spk[1], ang(HOOK.spk), t + 0.6, SPC, a * (o.sa || 1), { reach: 260 });
  earbudPair(HOOK.ear[0], HOOK.ear[1] + Math.sin(t * 2) * 8, 0.85 * (o.pe || 1), o.ge || 0);
  router(HOOK.wifi[0], HOOK.wifi[1] + Math.sin(t * 2 + 1) * 8, 0.62 * (o.pw || 1), t, o.gw || 0);
  smartSpeaker(HOOK.spk[0], HOOK.spk[1] + Math.sin(t * 2 + 2) * 8, 0.62 * (o.ps || 1), t, o.gs || 0);
}
// side view of a bus with gadgets in the windows
function bus(x, y, s, t, chat = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.save(); ctx.globalAlpha = 0.45; blob(0, 230, 560, '#000000', 0.5); ctx.restore();
  RR(-470, -230, 940, 420, 60); let g = ctx.createLinearGradient(0, -230, 0, 190); g.addColorStop(0, '#FFC93D'); g.addColorStop(1, '#E08A1A'); ctx.fillStyle = g; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = '#7A4A0A'; ctx.stroke();
  ctx.fillStyle = '#C4561A'; ctx.fillRect(-470, 60, 940, 26);
  const gad = ['📱', '🎧', '⌚', '📱', '🎧'];
  for (let k = 0; k < 5; k++) { const wx = -400 + k * 162; RR(wx, -180, 140, 150, 20); ctx.fillStyle = '#9FD8FF'; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = '#5A3A0A'; ctx.stroke();
    ctx.save(); RR(wx, -180, 140, 150, 20); ctx.clip(); ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.beginPath(); ctx.moveTo(wx + 20, -180); ctx.lineTo(wx + 60, -180); ctx.lineTo(wx + 10, -30); ctx.lineTo(wx - 30, -30); ctx.fill(); ctx.restore();
    ctx.font = '78px "Noto Color Emoji"'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(gad[k], wx + 70, -100 + Math.sin(t * 3 + k) * 4); }
  RR(380, -180, 70, 240, 12); ctx.fillStyle = '#9FD8FF'; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = '#5A3A0A'; ctx.stroke();
  [-300, 300].forEach(wx => { circ(wx, 190, 70); ctx.fillStyle = '#1A1D25'; ctx.fill(); circ(wx, 190, 30); ctx.fillStyle = '#9AA3B8'; ctx.fill(); });
  ctx.restore();
  if (chat > 0) for (let k = 0; k < 5; k++) { const wx = x + (-330 + k * 162) * s, wy = y - 105 * s; waves(wx, wy - 70 * s, -Math.PI / 2 + (k - 2) * 0.25, t + k * 0.37, [BTC, WFC, SPC, BTC, COL.green][k], chat, { reach: 220, n: 3, spread: 0.5, speed: 1.2 }); }
}
// a bright music note (the 🎵 emoji is dark grey, too faint on these backgrounds)
function noteGlyph(x, y, s, rot = 0, color = '#FFFFFF') {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot * Math.PI / 180); ctx.scale(s, s);
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; blob(0, 0, 90, BTC, 0.35); ctx.restore();
  ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  const shape = () => { ctx.beginPath(); ctx.ellipse(-22, 30, 26, 19, -0.4, 0, Math.PI * 2); ctx.moveTo(2, 26); ctx.lineTo(2, -52); ctx.quadraticCurveTo(26, -40, 34, -14); };
  ctx.strokeStyle = 'rgba(0,0,0,0.7)'; ctx.lineWidth = 16; shape(); ctx.stroke();
  ctx.fillStyle = color; ctx.beginPath(); ctx.ellipse(-22, 30, 26, 19, -0.4, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = color; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(2, 26); ctx.lineTo(2, -52); ctx.quadraticCurveTo(26, -40, 34, -14); ctx.stroke();
  ctx.restore();
}
// ---------- the channel board ----------
const NCH = 79;
function geo(o) { return { x0: o.x0 || 110, x1: o.x1 || 970, y0: o.y0 || 880, y1: o.y1 || 1440 }; }
function laneX(i, o = {}) { const G = geo(o); return G.x0 + (i + 0.5) * (G.x1 - G.x0) / NCH; }
// o.reveal 0..1, o.wifi [from, to] lanes, o.wifiA 0..1 (yellow block), o.skip 0..1 (cross out the Wi-Fi lanes), o.busy lane index, o.busyA
function laneBoard(t, o = {}) {
  const G = geo(o), lw = (G.x1 - G.x0) / NCH, rev = o.reveal === undefined ? 1 : o.reveal;
  RR(G.x0 - 34, G.y0 - 40, G.x1 - G.x0 + 68, G.y1 - G.y0 + 110, 30); ctx.fillStyle = 'rgba(4,8,20,0.82)'; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = rgba(BTC, 0.45); ctx.stroke();
  for (let i = 0; i < NCH; i++) {
    if ((i + 1) / NCH > rev + 1e-6) break;
    const x = G.x0 + i * lw;
    ctx.fillStyle = i % 2 ? 'rgba(62,231,255,0.13)' : 'rgba(62,231,255,0.24)';
    ctx.fillRect(x + 1, G.y0, lw - 2, G.y1 - G.y0);
  }
  if (o.wifi && o.wifiA > 0) {
    const xa = G.x0 + o.wifi[0] * lw, xb = G.x0 + (o.wifi[1] + 1) * lw;
    ctx.save(); ctx.globalAlpha = o.wifiA; ctx.fillStyle = rgba(WFC, 0.32 + 0.08 * Math.sin(t * 7)); ctx.fillRect(xa, G.y0, xb - xa, G.y1 - G.y0);
    ctx.strokeStyle = WFC; ctx.lineWidth = 5; ctx.strokeRect(xa, G.y0, xb - xa, G.y1 - G.y0);
    // squiggly Wi-Fi traffic inside the block
    ctx.strokeStyle = rgba(WFC, 0.9); ctx.lineWidth = 4; ctx.beginPath();
    for (let yy = G.y0 + 10; yy < G.y1 - 10; yy += 6) { const xx = (xa + xb) / 2 + Math.sin(yy * 0.08 + t * 14) * (xb - xa) * 0.38; yy === G.y0 + 10 ? ctx.moveTo(xx, yy) : ctx.lineTo(xx, yy); } ctx.stroke();
    if (o.skip > 0) { ctx.globalAlpha = o.wifiA * o.skip; ctx.fillStyle = 'rgba(10,10,20,0.55)'; ctx.fillRect(xa, G.y0, xb - xa, G.y1 - G.y0);
      ctx.strokeStyle = COL.red; ctx.lineWidth = 14; ctx.lineCap = 'round'; const q = eo(clamp(o.skip * 1.4));
      ctx.beginPath(); ctx.moveTo(xa + 10, G.y0 + 20); ctx.lineTo(lerp(xa + 10, xb - 10, q), lerp(G.y0 + 20, G.y1 - 20, q)); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(xb - 10, G.y0 + 20); ctx.lineTo(lerp(xb - 10, xa + 10, q), lerp(G.y0 + 20, G.y1 - 20, q)); ctx.stroke(); }
    ctx.restore();
  }
  if (o.busy !== undefined && o.busyA > 0) {
    const xa = G.x0 + o.busy * lw;
    ctx.save(); ctx.globalAlpha = o.busyA; ctx.fillStyle = rgba(COL.red, 0.55 + 0.15 * Math.sin(t * 12)); ctx.fillRect(xa - lw, G.y0, lw * 3, G.y1 - G.y0);
    ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 3; ctx.beginPath();
    for (let yy = G.y0 + 6; yy < G.y1 - 6; yy += 5) { const xx = xa + lw / 2 + Math.sin(yy * 0.3 + t * 30) * lw * 1.2; yy === G.y0 + 6 ? ctx.moveTo(xx, yy) : ctx.lineTo(xx, yy); } ctx.stroke();
    ctx.restore();
  }
  if (o.labels !== false) {
    txt('2.402 GHz', G.x0 - 10, G.y1 + 40, 30, 'rgba(255,255,255,0.75)', { font: 'Plex', weight: 600, align: 'left' });
    txt('2.480 GHz', G.x1 + 10, G.y1 + 40, 30, 'rgba(255,255,255,0.75)', { font: 'Plex', weight: 600, align: 'right' });
  }
}
// the signal sitting on one lane (with a music note), plus a fading trail of the last few lanes
function hopDot(t, lanes, o = {}) {
  const G = geo(o);
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  lanes.forEach((ln, k) => {
    const x = laneX(ln, o), a = k === 0 ? 1 : 0.45 / k;
    ctx.fillStyle = rgba(o.color || '#FFFFFF', 0.9 * a); ctx.fillRect(x - 6, G.y0 + 4, 12, G.y1 - G.y0 - 8);
    blob(x, (G.y0 + G.y1) / 2, 90, o.color || BTC, 0.55 * a);
  });
  ctx.restore();
  if (o.note !== false && lanes.length) noteGlyph(laneX(lanes[0], o), G.y0 - 80, 0.9, 0);
}
// pseudo-random hop pattern; allowed = optional list of usable lanes
function hopLane(k, allowed) { const h = hash(k * 3.71 + 11.3); return allowed ? allowed[Math.floor(h * allowed.length)] : Math.floor(h * NCH); }
function hopTrail(t, t0, rate, allowed, n = 4) { const k = Math.floor(Math.max(0, t - t0) * rate); const out = []; for (let j = 0; j < n && k - j >= 0; j++) out.push(hopLane(k - j, allowed)); return out; }
// ---------- runes (drawn with strokes; Younger Futhark Hagall and Bjarkan) ----------
function runeH(x, y, s, p, color = COL.yellow) {
  if (p <= 0) return;
  const q = eo(clamp(p));
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  [[36, 'rgba(0,0,0,0.6)'], [24, color]].forEach(([lw, c]) => { ctx.strokeStyle = c; ctx.lineWidth = lw;
    ctx.beginPath(); ctx.moveTo(0, -200); ctx.lineTo(0, lerp(-200, 200, q)); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-110, -110); ctx.lineTo(lerp(-110, 110, q), lerp(-110, 110, q)); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(110, -110); ctx.lineTo(lerp(110, -110, q), lerp(-110, 110, q)); ctx.stroke(); });
  ctx.globalCompositeOperation = 'lighter'; blob(0, 0, 300, color, 0.25 * q);
  ctx.restore();
}
function runeB(x, y, s, p, color = COL.yellow) {
  if (p <= 0) return;
  const q = eo(clamp(p));
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const pts = [[-60, -200], [70, -100], [-60, 0], [80, 100], [-60, 200]];
  [[36, 'rgba(0,0,0,0.6)'], [24, color]].forEach(([lw, c]) => { ctx.strokeStyle = c; ctx.lineWidth = lw;
    ctx.beginPath(); ctx.moveTo(-60, -200); ctx.lineTo(-60, lerp(-200, 200, q)); ctx.stroke();
    ctx.beginPath(); const m = Math.max(1, Math.floor(q * 4 + 1e-6)); ctx.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i <= m; i++) { const f = i < m || q * 4 >= 4 ? 1 : (q * 4) % 1 || 1; ctx.lineTo(lerp(pts[i - 1][0], pts[i][0], f), lerp(pts[i - 1][1], pts[i][1], f)); } ctx.stroke(); });
  ctx.globalCompositeOperation = 'lighter'; blob(0, 0, 300, color, 0.25 * q);
  ctx.restore();
}
// a Viking king: the shared face with a beard and a crown (no horns: real Viking helmets had none)
function vikingKing(x, y, s, t) {
  face({ x, y, s, t, hair: '#C0602A', shirt: '#3D5BFF', mouth: 'smile' });
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = '#C0602A'; ctx.strokeStyle = '#8A3E14'; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(-200, 60); ctx.quadraticCurveTo(-210, 300, -60, 360); ctx.quadraticCurveTo(0, 420, 60, 360); ctx.quadraticCurveTo(210, 300, 200, 60);
  ctx.quadraticCurveTo(150, 200, 70, 200); ctx.quadraticCurveTo(0, 240, -70, 200); ctx.quadraticCurveTo(-150, 200, -200, 60); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-110, 150); ctx.quadraticCurveTo(-50, 110, 0, 132); ctx.quadraticCurveTo(50, 110, 110, 150); ctx.quadraticCurveTo(50, 140, 0, 150); ctx.quadraticCurveTo(-50, 140, -110, 150); ctx.fill();
  // crown
  ctx.beginPath(); ctx.moveTo(-170, -250); ctx.lineTo(-170, -400); ctx.lineTo(-95, -320); ctx.lineTo(0, -430); ctx.lineTo(95, -320); ctx.lineTo(170, -400); ctx.lineTo(170, -250); ctx.closePath();
  let g = ctx.createLinearGradient(0, -430, 0, -250); g.addColorStop(0, '#FFF2B8'); g.addColorStop(1, '#E8B84A'); ctx.fillStyle = g; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = '#8A6410'; ctx.stroke();
  [[-95, -285, COL.red], [0, -295, COL.blue], [95, -285, COL.green]].forEach(([cx, cy, c]) => { circ(cx, cy, 18); ctx.fillStyle = c; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = '#FFFFFF'; ctx.stroke(); });
  ctx.restore();
}
function statusScreen(w, h, t) {
  homeScreen(w, h, t);
  ctx.fillStyle = 'rgba(0,0,0,0.55)'; ctx.fillRect(-w / 2, -h / 2, w, 80);
  txt('9:41', -w / 2 + 70, -h / 2 + 44, 32, '#FFFFFF', { font: 'Plex', weight: 600 });
  RR(w / 2 - 110, -h / 2 + 30, 60, 28, 8); ctx.lineWidth = 3; ctx.strokeStyle = '#FFFFFF'; ctx.stroke(); ctx.fillStyle = COL.green; RR(w / 2 - 106, -h / 2 + 34, 40, 20, 5); ctx.fill();
  RR(w / 2 - 175, -h / 2 + 24, 44, 40, 10); ctx.fillStyle = rgba(BTC, 0.35 + 0.25 * Math.sin(t * 6)); ctx.fill();
  txt('?', w / 2 - 153, -h / 2 + 45, 30, '#FFFFFF');
}

// ---------- scenes ----------
const SC = [];
// 1 Hook: your earbuds, the Wi-Fi and your neighbour's speaker can all share the same airwaves. So why don't they crash?
SC.push((lt, t) => {
  const tE = wt(1, 'earbuds'), tW = wt(1, 'wi-fi'), tS = wt(1, 'speaker'), tSa = wt(1, 'same'), tC = wt(1, 'crash');
  const hi = (a) => clamp(1 - Math.abs(t - a - 0.25) / 0.45);
  hookScene(t, { ge: hi(tE), gw: hi(tW), gs: hi(tS), pe: 1 + 0.12 * hi(tE), pw: 1 + 0.12 * hi(tW), ps: 1 + 0.12 * hi(tS), waves: 0.55 + 0.45 * prog(t, tSa - 0.3, tSa + 0.2) });
  const pc = prog(t, tC - 0.1, tC + 0.2);
  if (pc > 0) { emoji('💥', HOOK.mid[0], HOOK.mid[1], 220, pc, -8); stamp('CRASH?', 500, 720, -6, COL.red, pc, 92); }
  sticker('SAME AIRWAVES', 540, 700, -4, COL.cyan, '#0A0A12', prog(t, tSa - 0.1, tSa + 0.2) * (t < tC - 0.2 ? 1 : 0), 52, '📡');
});
// 2 Picture a busy bus, full of phones, earbuds and watches, all chatting at once
SC.push((lt, t) => {
  themeBg('orange', t, 7);
  const tBu = wt(2, 'busy'), tCh = wt(2, 'chatting'), tOn = wt(2, 'once');
  const pin = eo(prog(lt, 0, 0.6));
  bus(lerp(1500, 540, pin), 1180, 0.98, t, prog(t, tCh - 0.5, tCh + 0.2));
  sticker('BUSY BUS', 300, 760, -6, COL.yellow, '#0A0A12', prog(t, tBu - 0.1, tBu + 0.2) * (t < tOn - 0.3 ? 1 : 0), 54, '🚌');
  stamp('ALL AT ONCE!', 540, 1600, -5, COL.pink, prog(t, tOn - 0.15, tOn + 0.15), 76);
});
// 3 So how does your music squeeze through?
SC.push((lt, t) => {
  themeBg('blue', t, 9);
  const tMu = wt(3, 'music'), tSq = wt(3, 'squeeze');
  for (let k = 0; k < 7; k++) waves(540 + Math.sin(k * 2.1) * 300, 1250 + Math.cos(k * 1.3) * 200, k * 0.9, t + k * 0.21, [WFC, SPC, COL.green, COL.orange][k % 4], 0.65, { reach: 200, n: 3 });
  callPhone({ x: 230, y: 1300, s: 0.42, t, content: homeScreen });
  earbudPair(850, 1330, 0.7, 0.4);
  const pm = prog(t, tMu - 0.2, tSq + 0.6);
  if (pm > 0) { const x = lerp(300, 800, eio(pm)), y = 1300 - Math.sin(pm * Math.PI) * 160 + Math.sin(t * 25) * 10 * (pm > 0.3 && pm < 0.8 ? 1 : 0); noteGlyph(x, y, 1.3, Math.sin(t * 9) * 15); }
  bigQ(560, 880, eob(prog(t, tSq - 0.2, tSq + 0.25)), t, 260);
});
// 4 Classic Bluetooth splits its radio band into 79 narrow channels, like lanes on a road
SC.push((lt, t) => {
  themeBg('dark', t, 11);
  const tBl = wt(4, 'bluetooth'), tBa = wt(4, 'band'), t79 = wt(4, '79'), tCh = wt(4, 'channels'), tLa = wt(4, 'lanes');
  const rev = eio(prog(t, tBa - 0.2, tCh + 0.2));
  laneBoard(t, { reveal: rev, labels: rev > 0.98 });
  if (rev <= 0) { const p = eob(prog(t, tBl - 0.2, tBl + 0.2)); if (p > 0) { ctx.save(); ctx.translate(540, 1160); ctx.scale(p, p); RR(-380, -110, 760, 220, 40); ctx.fillStyle = 'rgba(4,8,20,0.82)'; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = BTC; ctx.stroke(); txt('2.4 GHz RADIO BAND', 0, 0, 56, BTC, { stroke: 8 }); ctx.restore(); } }
  const n = Math.round(NCH * rev);
  if (rev > 0) txt(n + (n === 1 ? ' CHANNEL' : ' CHANNELS'), 540, 770, 70, COL.yellow, { stroke: 12 });
  if (t > tLa - 0.2) { const p = prog(t, tLa - 0.2, tLa + 0.3); for (let k = 0; k < 6; k++) { const ln = [6, 20, 33, 47, 60, 72][k]; const yy = lerp(1500, 860, ((t * 0.6 + k * 0.37) % 1)); ctx.save(); ctx.globalAlpha = p; ctx.font = '78px "Noto Color Emoji"'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.translate(laneX(ln), yy); ctx.rotate(-Math.PI / 2); ctx.fillText('🚗', 0, 0); ctx.restore(); }
    sticker('LIKE LANES ON A ROAD', 540, 1640, -3, COL.green, '#0A0A12', p, 48, '🛣️'); }
});
// 5 But it never stays in one lane. It hops to a new channel, up to 1,600 times a second!
SC.push((lt, t) => {
  themeBg('dark', t, 13);
  const tNe = wt(5, 'never'), tHo = wt(5, 'hops'), t16 = wt(5, '1600'), tTi = wt(5, 'times');
  laneBoard(t, {});
  let lanes;
  if (t < tHo - 0.1) lanes = [hopLane(Math.floor(Math.max(0, t - tNe) * 2.2))];
  else lanes = hopTrail(t, tHo - 0.1, lerp(4, 24, prog(t, tHo, t16)), null, 5);
  hopDot(t, lanes, {});
  const pr = prog(t, t16 - 0.15, t16 + 0.25), p = eob(pr);
  if (pr > 0) { ctx.save(); ctx.translate(540, 760); ctx.scale(p, p); txt('1,600 HOPS', 0, 0, 96, COL.yellow, { stroke: 14 }); ctx.restore(); txt('EVERY SECOND!', 540, 1600, 60, '#FFFFFF', { stroke: 10 }); }
  else sticker('HOP!', 540, 760, -5, COL.cyan, '#0A0A12', prog(t, tHo - 0.1, tHo + 0.2), 64, '🐇');
});
// 6 Your phone and earbuds follow the same hopping pattern, so they jump together, in perfect step
SC.push((lt, t) => {
  themeBg('teal', t, 15);
  const tSa = wt(6, 'same'), tTo = wt(6, 'together'), tPe = wt(6, 'perfect');
  const o = { y0: 740, y1: 1080 };
  laneBoard(t, Object.assign({ labels: false }, o));
  const lanes = hopTrail(t, wt(6, 'your'), 3.2, null, 3), ln = lanes[0];
  hopDot(t, lanes, Object.assign({ note: false }, o));
  const px = 230, ex = 850, dy = 1420, lx = laneX(ln, o);
  ctx.save(); ctx.setLineDash([14, 12]); ctx.lineWidth = 6; ctx.strokeStyle = rgba(BTC, 0.9);
  ctx.beginPath(); ctx.moveTo(px, 1165); ctx.lineTo(lx, 1080); ctx.stroke(); ctx.beginPath(); ctx.moveTo(ex, 1165); ctx.lineTo(lx, 1080); ctx.stroke(); ctx.restore();
  callPhone({ x: px, y: dy, s: 0.34, t, content: homeScreen });
  earbudPair(ex, dy + 20, 0.6, 0.5);
  const tag = 'CH ' + String(ln + 1).padStart(2, '0');
  [[px, 1205], [ex, 1205]].forEach(([x, y]) => { RR(x - 110, y - 40, 220, 80, 20); ctx.fillStyle = 'rgba(0,0,0,0.8)'; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = BTC; ctx.stroke(); txt(tag, x, y + 2, 44, BTC, { font: 'Plex', weight: 600 }); });
  sticker('SAME PATTERN', 540, 1610, -3, COL.green, '#0A0A12', prog(t, tSa - 0.1, tSa + 0.2) * (t < tTo - 0.2 ? 1 : 0), 52, '🔁');
  sticker('IN PERFECT STEP', 540, 1610, 3, COL.yellow, '#0A0A12', prog(t, tTo - 0.1, tTo + 0.2), 52, '👯');
});
// 7 If a lane is busy, only a tiny piece of your song gets hit, and Bluetooth just sends it again
const BUSY = 40;
SC.push((lt, t) => {
  themeBg('dark', t, 17);
  const tBu = wt(7, 'busy'), tTi = wt(7, 'tiny'), tHi = wt(7, 'hit'), tAg = wt(7, 'again'), tSe = wt(7, 'sends');
  laneBoard(t, { busy: BUSY, busyA: prog(t, tBu - 0.3, tBu) });
  let lanes = hopTrail(t, lt < 0 ? 0 : t - lt, 3, null, 3);
  const onBusy = t > tHi - 0.35 && t < tSe - 0.1;
  if (onBusy) lanes = [BUSY].concat(lanes.slice(1));
  if (t >= tSe - 0.1) lanes = [hopLane(91 + Math.floor((t - tSe + 0.1) * 3))];
  hopDot(t, lanes, { color: onBusy ? COL.red : BTC });
  if (onBusy) { emoji('💥', laneX(BUSY), 1160, 170, prog(t, tHi - 0.3, tHi), 10); sticker('HIT!', laneX(BUSY), 760, -6, COL.red, '#FFFFFF', prog(t, tHi - 0.3, tHi), 60, ''); }
  sticker('BUSY LANE', 540, 760, -4, COL.red, '#FFFFFF', prog(t, tBu - 0.1, tBu + 0.2) * (t < tTi - 0.1 ? 1 : 0), 54, '🚧');
  sticker('TINY PIECE', 540, 760, 3, COL.cyan, '#0A0A12', prog(t, tTi - 0.1, tTi + 0.2) * (t < tHi - 0.35 ? 1 : 0), 54, '🧩');
  sticker('SENT AGAIN!', 540, 760, -4, COL.green, '#0A0A12', prog(t, tSe - 0.1, tSe + 0.2), 58, '✅');
});
// 8 Newer Bluetooth even learns which lanes the Wi-Fi is using, and skips them
const WIFI = [8, 29];
const FREE = Array.from({ length: NCH }, (_, i) => i).filter(i => i < WIFI[0] || i > WIFI[1]);
SC.push((lt, t) => {
  themeBg('dark', t, 19);
  const tLe = wt(8, 'learns'), tWi = wt(8, 'wi-fi'), tSk = wt(8, 'skips');
  const wa = prog(t, tLe - 0.3, tLe + 0.2), sk = prog(t, tSk - 0.2, tSk + 0.4);
  laneBoard(t, { wifi: WIFI, wifiA: wa, skip: sk });
  const lanes = hopTrail(t, lt < 0 ? 0 : t - lt, 4, t > tSk - 0.2 ? FREE : null, 3);
  hopDot(t, lanes, {});
  const rx = (laneX(WIFI[0]) + laneX(WIFI[1])) / 2;
  router(rx, 1600, 0.42 * eob(prog(t, tWi - 0.3, tWi + 0.1)), t, 0.6);
  // scanning line while it learns
  const sp = prog(t, tLe - 0.2, tWi + 0.2);
  if (sp > 0 && sp < 1) { const x = lerp(110, 970, sp); ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rgba(COL.green, 0.8); ctx.fillRect(x - 4, 880, 8, 560); blob(x, 1160, 200, COL.green, 0.3); ctx.restore(); }
  sticker('IT LEARNS', 540, 760, -4, COL.purple, '#FFFFFF', prog(t, tLe - 0.1, tLe + 0.2) * (t < tSk - 0.3 ? 1 : 0), 56, '🧠');
  sticker('SKIPS THE WI-FI LANES', 540, 760, 3, COL.green, '#0A0A12', prog(t, tSk - 0.1, tSk + 0.2), 50, '↪️');
});
// 9 And the name? It comes from a Viking king, Harald Bluetooth, who united Denmark and Norway over 1,000 years ago!
SC.push((lt, t) => {
  themeBg('gold', t, 21);
  const tNa = wt(9, 'name'), tVi = wt(9, 'viking'), tHa = wt(9, 'harald'), tUn = wt(9, 'united'), t1k = wt(9, '1000');
  const pkr = prog(t, tVi - 0.3, tVi + 0.2), pk = eob(pkr);
  if (pkr > 0) vikingKing(540, 1260 + (1 - pk) * 500, 0.78, t);
  else bigQ(540, 1150, eob(prog(t, tNa - 0.2, tNa + 0.2)), t, 320);
  sticker('HARALD BLUETOOTH', 540, 1640 - 40, -3, COL.cyan, '#0A0A12', prog(t, tHa - 0.1, tHa + 0.2) * (t < t1k - 0.2 ? 1 : 0), 52, '👑');
  sticker('UNITED DENMARK AND NORWAY', 540, 720, 3, COL.yellow, '#0A0A12', prog(t, tUn - 0.1, tUn + 0.2) * (t < t1k - 0.2 ? 1 : 0), 42, '🤝');
  stamp('1,000+ YEARS AGO', 540, 1600, -5, COL.orange, prog(t, t1k - 0.15, t1k + 0.15), 76);
});
// 10 Look at the Bluetooth symbol on your phone. It's his initials, H and B, in Viking runes!
SC.push((lt, t) => {
  const tLo = wt(10, 'look'), tSy = wt(10, 'symbol'), tIt = wt(10, "it's"), tH = wt(10, 'h'), tB = wt(10, 'b'), tRu = wt(10, 'runes');
  if (t < tIt - 0.12) {
    themeBg('blue', t, 23);
    callPhone({ x: 540, y: 1180, s: 0.82, t, content: statusScreen });
    const p = prog(t, tSy - 0.3, tSy + 0.2);
    emoji('🔍', 650, 880, 170, p, -10);
    sticker('CHECK YOUR PHONE', 540, 720, -4, COL.cyan, '#0A0A12', prog(t, tLo - 0.1, tLo + 0.2), 50, '👀');
  } else {
    themeBg('dark', t, 25);
    runeH(330, 1130, 1.1, prog(t, tIt - 0.05, tH + 0.1), COL.yellow);
    runeB(770, 1130, 1.1, prog(t, tH + 0.1, tB + 0.1), COL.yellow);
    const ph = prog(t, tH - 0.1, tH + 0.2), pb = prog(t, tB - 0.1, tB + 0.2);
    if (ph > 0) { ctx.save(); ctx.globalAlpha = ph; txt('H', 330, 1430, 110, COL.orange, { stroke: 14 }); ctx.restore(); }
    if (pb > 0) { ctx.save(); ctx.globalAlpha = pb; txt('B', 770, 1430, 110, COL.orange, { stroke: 14 }); ctx.restore(); }
    sticker('HIS INITIALS', 540, 740, -4, COL.yellow, '#0A0A12', prog(t, tIt, tIt + 0.25) * (t < tRu - 0.2 ? 1 : 0), 54, '✍️');
    stamp('VIKING RUNES!', 540, 1600, -5, COL.green, prog(t, tRu - 0.15, tRu + 0.15), 78);
  }
});
// 11 CTA
SC.push(T.cta(11, 133));
// 12 Closer -> loops into the hook
SC.push((lt, t) => {
  const tMu = wt(12, 'music'), tCr = wt(12, 'crowded');
  hookScene(t, { waves: 0.55 + 0.25 * prog(t, tCr - 0.2, tCr + 0.3) * (1 - prog(t, tCr + 0.5, tCr + 1.2)) });
  const pm = prog(t, tMu - 0.2, tMu + 0.2) * (1 - prog(t, tCr + 0.6, tCr + 1.1));
  if (pm > 0) noteGlyph(540, 1160 + Math.sin(t * 4) * 10, 1.4 * eob(pm), Math.sin(t * 6) * 10);
});

function CUTS(idx) {
  if (idx === 9) return [wt(10, "it's") - 0.12];
  return [];
}
function IMPACTS() { return [[wt(1, 'crash'), 12], [wt(2, 'once'), 8], [wt(5, '1600'), 12], [wt(7, 'hit'), 12], [wt(8, 'skips'), 10], [wt(9, '1000'), 10], [wt(10, 'runes'), 10]]; }
