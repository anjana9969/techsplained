// ---------------- the remote ----------------
const BTN = { power: [0, -262, 32], ok: [0, -92, 32], vol: [-58, 72, 34], ch: [58, 72, 34], n5: [0, 236, 26] };
function remoteTip(o) { const a = (o.rot || 0) * Math.PI / 180, s = o.s || 1; return [o.x + 330 * s * Math.sin(a), o.y - 330 * s * Math.cos(a)]; }
function remote(o) {
  const { x, y, rot = 0, s = 1, press = '', pressAmt = 0, led = 0, ledColor = COL.magenta, xray = 0, t = 0, ledWhite = 0 } = o;
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot * Math.PI / 180); ctx.scale(s, s);
  // shadow
  ctx.save(); const sg = ctx.createRadialGradient(30, 370, 10, 30, 370, 220); sg.addColorStop(0, 'rgba(0,0,0,0.55)'); sg.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = sg; ctx.fillRect(-220, 260, 500, 220); ctx.restore();
  // body
  RR(-100, -340, 200, 680, 96);
  let g = ctx.createLinearGradient(-100, 0, 100, 0); g.addColorStop(0, '#59627A'); g.addColorStop(0.16, '#2E3443'); g.addColorStop(0.65, '#1B1F29'); g.addColorStop(1, '#0D0F15');
  ctx.fillStyle = g; ctx.fill();
  const rg = ctx.createLinearGradient(-100, -340, 100, 340); rg.addColorStop(0, '#B7C3E0'); rg.addColorStop(0.45, '#3D4558'); rg.addColorStop(1, '#12151C');
  ctx.lineWidth = 4; ctx.strokeStyle = rg; ctx.stroke();
  ctx.save(); RR(-100, -340, 200, 680, 96); ctx.clip();
  let gl = ctx.createLinearGradient(-100, 0, -30, 0); gl.addColorStop(0, 'rgba(255,255,255,0.25)'); gl.addColorStop(1, 'rgba(255,255,255,0)'); ctx.fillStyle = gl; ctx.fillRect(-100, -340, 70, 680);
  const th = ctx.createRadialGradient(-30, -330, 5, -30, -330, 170); th.addColorStop(0, 'rgba(180,210,255,0.22)'); th.addColorStop(1, 'rgba(255,255,255,0)'); ctx.fillStyle = th; ctx.fillRect(-100, -340, 200, 220);
  ctx.restore();
  // IR window
  RR(-58, -332, 116, 32, 16); g = ctx.createLinearGradient(0, -332, 0, -300); g.addColorStop(0, '#8E1638'); g.addColorStop(1, '#25040E'); ctx.fillStyle = g; ctx.fill();
  ctx.strokeStyle = '#C24A6B'; ctx.lineWidth = 2.5; ctx.stroke();
  RR(-46, -328, 42, 7, 4); ctx.fillStyle = 'rgba(255,255,255,0.4)'; ctx.fill();
  // power
  circ(0, -262, 30); g = ctx.createRadialGradient(-8, -272, 4, 0, -262, 32); g.addColorStop(0, '#FF8A8A'); g.addColorStop(0.5, '#F03A3A'); g.addColorStop(1, '#A51818'); ctx.fillStyle = g; ctx.fill();
  ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(0, -260, 13, -Math.PI * 0.32, Math.PI * 1.32); ctx.stroke(); ctx.beginPath(); ctx.moveTo(0, -278); ctx.lineTo(0, -262); ctx.stroke();
  // colour keys
  ['#FF4D4D', '#3DDC84', '#FFD93D', '#3D8BFF'].forEach((c, i) => { RR(-82 + i * 42, -210, 36, 20, 10); ctx.fillStyle = c; ctx.fill(); RR(-78 + i * 42, -207, 20, 5, 3); ctx.fillStyle = 'rgba(255,255,255,0.45)'; ctx.fill(); });
  // d-pad
  circ(0, -92, 74); g = ctx.createRadialGradient(-20, -112, 10, 0, -92, 76); g.addColorStop(0, '#3A4253'); g.addColorStop(1, '#171A22'); ctx.fillStyle = g; ctx.fill(); ctx.strokeStyle = '#4F5A70'; ctx.lineWidth = 3; ctx.stroke();
  ctx.fillStyle = '#A9B4CC';
  [[0, -152, 0], [0, -32, Math.PI], [-60, -92, -Math.PI / 2], [60, -92, Math.PI / 2]].forEach(([ax, ay, r]) => { ctx.save(); ctx.translate(ax, ay); ctx.rotate(r); ctx.beginPath(); ctx.moveTo(0, -9); ctx.lineTo(10, 6); ctx.lineTo(-10, 6); ctx.closePath(); ctx.fill(); ctx.restore(); });
  const okS = press === 'ok' ? 1 - 0.1 * pressAmt : 1;
  ctx.save(); ctx.translate(0, -92); ctx.scale(okS, okS); circ(0, 0, 31); g = ctx.createRadialGradient(-8, -10, 3, 0, 0, 32); g.addColorStop(0, '#5A6478'); g.addColorStop(1, '#262B37'); ctx.fillStyle = g; ctx.fill();
  ctx.strokeStyle = '#6B7790'; ctx.lineWidth = 2; ctx.stroke(); ctx.fillStyle = '#E8EEF8'; ctx.font = '800 22px Mont'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('OK', 0, 1); ctx.restore();
  // rockers
  [[-80, '+', '−'], [36, '∧', '∨']].forEach(([rx, a1, a2]) => {
    RR(rx, 10, 44, 130, 22); g = ctx.createLinearGradient(rx, 0, rx + 44, 0); g.addColorStop(0, '#3A4253'); g.addColorStop(1, '#1D212B'); ctx.fillStyle = g; ctx.fill(); ctx.strokeStyle = '#4F5A70'; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = '#E8EEF8'; ctx.font = '800 26px Mont'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(a1, rx + 22, 42); ctx.fillText(a2, rx + 22, 108);
  });
  ctx.fillStyle = '#8D97AD'; ctx.font = '700 15px Mont'; ctx.textAlign = 'center'; ctx.fillText('VOL', -58, 158); ctx.fillText('CH', 58, 158);
  // number pad
  const nums = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '★', '0', '#'];
  nums.forEach((n, i) => {
    const cx = -56 + (i % 3) * 56, cy = 190 + Math.floor(i / 3) * 42;
    RR(cx - 23, cy - 15, 46, 30, 12); g = ctx.createLinearGradient(0, cy - 15, 0, cy + 15); g.addColorStop(0, '#363D4C'); g.addColorStop(1, '#1E222C'); ctx.fillStyle = g; ctx.fill();
    ctx.fillStyle = '#E3E9F5'; ctx.font = '700 18px Mont'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(n, cx, cy + 1);
  });
  // pressed glow + ripple
  if (press && pressAmt > 0 && BTN[press]) {
    const [bx, by, br] = BTN[press];
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; blob(bx, by, br * 3.2, COL.cyan, 0.65 * pressAmt); ctx.restore();
    ctx.strokeStyle = rgba(COL.cyan, pressAmt); ctx.lineWidth = 5; circ(bx, by, br + 6 + (1 - pressAmt) * 40); ctx.stroke();
  }
  // x-ray
  if (xray > 0) {
    ctx.save(); RR(-100, -340, 200, 680, 96); ctx.clip(); ctx.globalAlpha = xray;
    let xg = ctx.createLinearGradient(-100, 0, 100, 0); xg.addColorStop(0, '#0B3A5C'); xg.addColorStop(1, '#03121F'); ctx.fillStyle = xg; ctx.fillRect(-100, -340, 200, 680);
    RR(-80, -318, 160, 430, 18); ctx.fillStyle = 'rgba(30,170,110,0.55)'; ctx.fill(); ctx.strokeStyle = 'rgba(140,255,205,0.9)'; ctx.lineWidth = 2; ctx.stroke();
    ctx.strokeStyle = 'rgba(255,214,120,0.95)'; ctx.lineWidth = 3.5; ctx.lineJoin = 'round';
    [[[-60, -280], [-60, -200], [-20, -160], [-20, -120]], [[60, -280], [60, -220], [20, -180], [20, -120]], [[0, -300], [0, -240], [-40, -210]],
     [[-60, 40], [-60, -30], [-30, -60]], [[60, 40], [60, -40], [30, -70]], [[-30, 90], [30, 90], [50, 60]]].forEach(pts => {
      ctx.beginPath(); pts.forEach(([px, py], i) => i ? ctx.lineTo(px, py) : ctx.moveTo(px, py)); ctx.stroke(); });
    RR(-38, -122, 76, 76, 8); ctx.fillStyle = '#05070B'; ctx.fill(); ctx.strokeStyle = COL.cyan; ctx.lineWidth = 3; ctx.stroke();
    ctx.fillStyle = '#C9D3E3'; for (let i = 0; i < 6; i++) { ctx.fillRect(-48, -112 + i * 12, 10, 5); ctx.fillRect(38, -112 + i * 12, 10, 5); }
    ctx.fillStyle = 'rgba(62,231,255,0.9)'; ctx.font = '600 15px Plex'; ctx.textAlign = 'center'; ctx.fillText('CHIP', 0, -80);
    ctx.save(); ctx.translate(46, 10); ctx.rotate(0.3); RR(-12, -24, 24, 48, 12); ctx.fillStyle = '#C9D3E3'; ctx.fill(); ctx.restore();
    [[-66, 150], [6, 150]].forEach(([bx, by]) => {
      RR(bx, by, 60, 170, 16); let bgd = ctx.createLinearGradient(bx, 0, bx + 60, 0); bgd.addColorStop(0, 'rgba(255,154,61,0.85)'); bgd.addColorStop(1, 'rgba(160,70,10,0.85)'); ctx.fillStyle = bgd; ctx.fill();
      ctx.fillStyle = 'rgba(20,20,20,0.85)'; ctx.fillRect(bx, by + 110, 60, 60); ctx.fillStyle = '#FFF'; ctx.font = '800 26px Mont'; ctx.textAlign = 'center'; ctx.fillText('+', bx + 30, by + 30);
    });
    ctx.globalCompositeOperation = 'lighter'; blob(0, -318, 70, COL.magenta, 0.8);
    ctx.restore();
    ctx.save(); ctx.globalAlpha = xray; RR(-100, -340, 200, 680, 96); ctx.strokeStyle = COL.cyan; ctx.lineWidth = 5; ctx.stroke(); ctx.restore();
  }
  // LED glow
  if (led > 0) {
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    blob(0, -318, 150 + 120 * led, ledColor, 0.75 * led); blob(0, -318, 60, '#FFFFFF', 0.9 * led * (ledWhite || 0.6));
    ctx.restore();
  }
  ctx.restore();
}

// ---------------- TV ----------------
function showOcean(w, h, t) {
  let g = ctx.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#FF6F91'); g.addColorStop(0.45, '#FFC46B'); g.addColorStop(0.55, '#1FA2C9'); g.addColorStop(1, '#0B3D6B');
  ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
  blob(w * 0.68, h * 0.44, h * 0.32, '#FFF3B0', 0.9); circ(w * 0.68, h * 0.42, h * 0.11); ctx.fillStyle = '#FFF4C8'; ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.55)'; ctx.lineWidth = 3;
  for (let i = 0; i < 6; i++) { const yy = h * 0.6 + i * h * 0.07; ctx.beginPath(); for (let x = 0; x <= w; x += 10) { const yv = yy + Math.sin(x * 0.03 + t * 2 + i) * 4; x ? ctx.lineTo(x, yv) : ctx.moveTo(x, yv); } ctx.stroke(); }
  const bx = (w * 0.15 + t * 30) % (w + 120) - 60, by = h * 0.56;
  ctx.fillStyle = '#2A1A3A'; ctx.beginPath(); ctx.moveTo(bx - 40, by); ctx.lineTo(bx + 40, by); ctx.lineTo(bx + 28, by + 14); ctx.lineTo(bx - 28, by + 14); ctx.fill();
  ctx.beginPath(); ctx.moveTo(bx, by - 4); ctx.lineTo(bx, by - 60); ctx.lineTo(bx + 30, by - 8); ctx.closePath(); ctx.fill();
}
function showSpace(w, h, t) {
  let g = ctx.createLinearGradient(0, 0, w, h); g.addColorStop(0, '#1A0A4A'); g.addColorStop(1, '#3A0A5A'); ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
  for (let i = 0; i < 50; i++) { ctx.fillStyle = `rgba(255,255,255,${0.4 + 0.6 * Math.abs(Math.sin(t * 2 + i))})`; ctx.fillRect(hash(i) * w, hash(i + 50) * h, 3, 3); }
  const px = w * 0.62, py = h * 0.5, r = h * 0.24;
  blob(px, py, r * 2, '#FF4FA8', 0.35);
  g = ctx.createRadialGradient(px - r * 0.4, py - r * 0.4, r * 0.1, px, py, r); g.addColorStop(0, '#FFD08A'); g.addColorStop(0.6, '#FF7A59'); g.addColorStop(1, '#8A2A6A');
  circ(px, py, r); ctx.fillStyle = g; ctx.fill();
  ctx.save(); ctx.translate(px, py); ctx.rotate(-0.35); ctx.strokeStyle = 'rgba(255,230,180,0.85)'; ctx.lineWidth = 7; ctx.beginPath(); ctx.ellipse(0, 0, r * 1.7, r * 0.42, 0, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
  const sx = (t * 260) % (w + 300) - 150; ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(sx, h * 0.2); ctx.lineTo(sx - 80, h * 0.2 - 30); ctx.stroke();
}
function tvSensor(o) { return [o.x + o.w / 2 - 70, o.y + o.h / 2 + 20]; }
function tv(o) {
  const { x, y, w, h, show = 'ocean', t = 0, sensor = 0, vol = -1, volLabel = '', q = 0, glitch = 0, bounce = 0, ch = 5 } = o;
  ctx.save(); ctx.translate(x, y); const sc = 1 + 0.05 * bounce; ctx.scale(sc, sc);
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; blob(0, 0, w * 0.95, show === 'space' ? '#B04BFF' : '#FF8A5B', 0.28); ctx.restore();
  ctx.fillStyle = '#0B0D12'; ctx.beginPath(); ctx.moveTo(-w * 0.28, h / 2 + 30); ctx.lineTo(-w * 0.34, h / 2 + 80); ctx.lineTo(-w * 0.30, h / 2 + 80); ctx.lineTo(-w * 0.22, h / 2 + 30); ctx.fill();
  ctx.beginPath(); ctx.moveTo(w * 0.28, h / 2 + 30); ctx.lineTo(w * 0.34, h / 2 + 80); ctx.lineTo(w * 0.30, h / 2 + 80); ctx.lineTo(w * 0.22, h / 2 + 30); ctx.fill();
  RR(-w / 2 - 16, -h / 2 - 16, w + 32, h + 52, 20);
  let g = ctx.createLinearGradient(0, -h / 2, 0, h / 2 + 40); g.addColorStop(0, '#2A2F3B'); g.addColorStop(1, '#0B0D12'); ctx.fillStyle = g; ctx.fill(); ctx.strokeStyle = '#4A5266'; ctx.lineWidth = 3; ctx.stroke();
  ctx.save(); RR(-w / 2, -h / 2, w, h, 8); ctx.clip(); ctx.translate(-w / 2, -h / 2);
  if (show === 'space') showSpace(w, h, t); else showOcean(w, h, t);
  if (glitch > 0) {
    for (let i = 0; i < 9; i++) { const yy = hash(i + Math.floor(t * 30)) * h, hh = 10 + hash(i * 3) * 40; ctx.fillStyle = [rgba(COL.cyan, 0.55 * glitch), rgba(COL.pink, 0.55 * glitch), rgba('#FFFFFF', 0.4 * glitch)][i % 3]; ctx.fillRect((hash(i + 7) - 0.5) * 80 * glitch, yy, w, hh); }
  }
  if (q > 0) { ctx.globalAlpha = q * 0.55; ctx.fillStyle = '#000'; ctx.fillRect(0, 0, w, h); ctx.globalAlpha = q; txt('?', w / 2, h / 2 + 10, h * 0.75, '#FFFFFF', { stroke: 14 }); ctx.globalAlpha = 1; }
  if (vol >= 0) {
    const bw = w * 0.7, bx = (w - bw) / 2, by = h * 0.74;
    ctx.fillStyle = 'rgba(0,0,0,0.6)'; RR(bx - 26, by - 62, bw + 52, 110, 22); ctx.fill();
    txt(volLabel, bx, by - 26, 30, '#FFFFFF', { align: 'left', font: 'Plex', weight: 600 });
    ctx.fillStyle = 'rgba(255,255,255,0.22)'; RR(bx, by, bw, 18, 9); ctx.fill();
    g = ctx.createLinearGradient(bx, 0, bx + bw, 0); g.addColorStop(0, COL.cyan); g.addColorStop(1, COL.pink); ctx.fillStyle = g; RR(bx, by, bw * vol, 18, 9); ctx.fill();
  }
  const gg = ctx.createLinearGradient(0, 0, w, h); gg.addColorStop(0, 'rgba(255,255,255,0.14)'); gg.addColorStop(0.35, 'rgba(255,255,255,0)'); ctx.fillStyle = gg; ctx.fillRect(0, 0, w, h);
  ctx.restore();
  RR(-w / 2 + 20, -h / 2 + 18, 130, 50, 14); ctx.fillStyle = 'rgba(0,0,0,0.6)'; ctx.fill();
  txt('CH ' + ch, -w / 2 + 85, -h / 2 + 44, 28, COL.yellow, { font: 'Plex', weight: 600 });
  const sx = w / 2 - 70, sy = h / 2 + 20;
  RR(sx - 24, sy - 9, 48, 18, 9); ctx.fillStyle = '#2A0A12'; ctx.fill(); ctx.strokeStyle = sensor > 0 ? COL.cyan : '#5A2A38'; ctx.lineWidth = 2 + 3 * sensor; ctx.stroke();
  if (sensor > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; blob(sx, sy, 40 + 50 * sensor, COL.cyan, 0.8 * sensor); ctx.restore(); }
  circ(-w / 2 + 30, h / 2 + 20, 5); ctx.fillStyle = '#FF3B3B'; ctx.fill();
  ctx.restore();
}

// ---------------- room ----------------
function room(t) {
  bg('#2B1650', '#120822');
  ctx.save(); ctx.globalAlpha = 0.06; ctx.fillStyle = '#FFFFFF'; for (let x = 0; x < W; x += 70) ctx.fillRect(x, 0, 3, 1260); ctx.restore();
  // window with night city
  RR(60, 560, 270, 380, 16); ctx.fillStyle = '#0A1238'; ctx.fill();
  ctx.save(); RR(60, 560, 270, 380, 16); ctx.clip();
  let g = ctx.createLinearGradient(0, 560, 0, 940); g.addColorStop(0, '#1B2A6B'); g.addColorStop(1, '#5A2A7A'); ctx.fillStyle = g; ctx.fillRect(60, 560, 270, 380);
  for (let i = 0; i < 8; i++) { const bx = 60 + i * 36, bh = 120 + hash(i) * 180; ctx.fillStyle = '#0B0F2A'; ctx.fillRect(bx, 940 - bh, 32, bh);
    for (let k = 0; k < 8; k++) if (hash(i * 10 + k) > 0.45) { ctx.fillStyle = [COL.yellow, COL.cyan, COL.pink][k % 3]; ctx.globalAlpha = 0.7; ctx.fillRect(bx + 6 + (k % 2) * 12, 940 - bh + 14 + Math.floor(k / 2) * 26, 7, 10); ctx.globalAlpha = 1; } }
  ctx.restore();
  ctx.strokeStyle = '#3A2A55'; ctx.lineWidth = 10; RR(60, 560, 270, 380, 16); ctx.stroke(); ctx.beginPath(); ctx.moveTo(195, 560); ctx.lineTo(195, 940); ctx.stroke();
  // lamp
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; blob(930, 640, 420, '#FFB347', 0.42); ctx.restore();
  ctx.fillStyle = '#2A1A10'; ctx.fillRect(925, 680, 10, 560);
  ctx.beginPath(); ctx.moveTo(860, 690); ctx.lineTo(1000, 690); ctx.lineTo(970, 590); ctx.lineTo(890, 590); ctx.closePath(); g = ctx.createLinearGradient(0, 590, 0, 690); g.addColorStop(0, '#FFE3A3'); g.addColorStop(1, '#FFB04A'); ctx.fillStyle = g; ctx.fill();
  // floor
  g = ctx.createLinearGradient(0, 1240, 0, H); g.addColorStop(0, '#3A1E2E'); g.addColorStop(1, '#14080F'); ctx.fillStyle = g; ctx.fillRect(0, 1240, W, H - 1240);
  // console
  RR(200, 1060, 680, 120, 14); g = ctx.createLinearGradient(0, 1060, 0, 1180); g.addColorStop(0, '#8A5A3A'); g.addColorStop(1, '#4A2E1C'); ctx.fillStyle = g; ctx.fill();
  ctx.fillStyle = '#3A2414'; ctx.fillRect(230, 1180, 14, 60); ctx.fillRect(836, 1180, 14, 60);
  // plant
  ctx.fillStyle = '#C2563A'; RR(120, 1120, 90, 110, 14); ctx.fill();
  for (let i = 0; i < 7; i++) { ctx.save(); ctx.translate(165, 1125); ctx.rotate(-1.2 + i * 0.4 + Math.sin(t * 1.5 + i) * 0.04); ctx.fillStyle = i % 2 ? '#2FBF71' : '#1E9E5A'; ctx.beginPath(); ctx.ellipse(0, -90, 24, 95, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore(); }
}
function sofa(y) {
  let g = ctx.createLinearGradient(0, y, 0, y + 420); g.addColorStop(0, '#1FA3A3'); g.addColorStop(1, '#0D5A5F');
  RR(-40, y, W + 80, 420, 80); ctx.fillStyle = g; ctx.fill();
  RR(120, y - 70, 300, 170, 50); ctx.fillStyle = '#FF9A3D'; ctx.fill(); RR(140, y - 56, 120, 20, 10); ctx.fillStyle = 'rgba(255,255,255,0.25)'; ctx.fill();
  RR(660, y - 60, 300, 160, 50); ctx.fillStyle = '#FFD93D'; ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.12)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(0, y + 70); ctx.lineTo(W, y + 70); ctx.stroke();
}

// ---------------- LED macro ----------------
function bigLED(x, y, s, glow, t) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  let g = ctx.createLinearGradient(-60, 0, 60, 0); g.addColorStop(0, '#8A93A5'); g.addColorStop(0.5, '#F2F5FA'); g.addColorStop(1, '#7A8294');
  ctx.fillStyle = g; ctx.fillRect(-42, 40, 16, 300); ctx.fillRect(26, 40, 16, 260);
  if (glow > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; blob(0, -70, 300 * (0.7 + 0.3 * glow), COL.magenta, 0.55 * glow); blob(0, -70, 140, '#FFFFFF', 0.35 * glow); ctx.restore(); }
  RR(-86, 10, 172, 34, 8); g = ctx.createLinearGradient(0, 10, 0, 44); g.addColorStop(0, 'rgba(255,120,190,0.75)'); g.addColorStop(1, 'rgba(120,20,80,0.9)'); ctx.fillStyle = g; ctx.fill();
  ctx.beginPath(); ctx.moveTo(-74, 12); ctx.lineTo(-74, -110); ctx.arc(0, -110, 74, Math.PI, 0); ctx.lineTo(74, 12); ctx.closePath();
  g = ctx.createLinearGradient(-74, 0, 74, 0); g.addColorStop(0, 'rgba(255,90,170,0.55)'); g.addColorStop(0.5, 'rgba(255,160,220,0.28)'); g.addColorStop(1, 'rgba(150,20,90,0.65)'); ctx.fillStyle = g; ctx.fill();
  ctx.strokeStyle = 'rgba(255,190,230,0.8)'; ctx.lineWidth = 3; ctx.stroke();
  ctx.fillStyle = '#C9D0DC'; ctx.fillRect(-36, -40, 26, 60); ctx.fillRect(14, -60, 22, 80);
  ctx.beginPath(); ctx.moveTo(-40, -40); ctx.lineTo(-10, -40); ctx.lineTo(-4, -60); ctx.lineTo(-46, -60); ctx.closePath(); ctx.fill();
  ctx.fillStyle = glow > 0 ? '#FFFFFF' : '#FFC2E6'; ctx.fillRect(-30, -72, 14, 12);
  ctx.strokeStyle = '#E8EDF5'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-22, -72); ctx.quadraticCurveTo(0, -100, 20, -62); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,0.55)'; ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(0, -110, 52, Math.PI * 1.12, Math.PI * 1.45); ctx.stroke();
  ctx.restore();
}

// ---------------- phone ----------------
function cameraPhone(x, y, w, h, t, flick, o = {}) {
  ctx.save(); ctx.translate(x, y);
  ctx.save(); ctx.globalAlpha = 0.5; blob(20, h / 2 + 10, w * 0.7, '#000000', 0.7); ctx.restore();
  RR(-w / 2, -h / 2, w, h, 70); let g = ctx.createLinearGradient(-w / 2, 0, w / 2, 0); g.addColorStop(0, '#5A6276'); g.addColorStop(0.08, '#1A1D25'); g.addColorStop(0.92, '#14161D'); g.addColorStop(1, '#4A5266'); ctx.fillStyle = g; ctx.fill();
  RR(-w / 2 + 16, -h / 2 + 16, w - 32, h - 32, 56); ctx.fillStyle = '#05060A'; ctx.fill();
  ctx.save(); RR(-w / 2 + 16, -h / 2 + 16, w - 32, h - 32, 56); ctx.clip();
  g = ctx.createLinearGradient(0, -h / 2, 0, h / 2); g.addColorStop(0, '#221630'); g.addColorStop(1, '#0E0A16'); ctx.fillStyle = g; ctx.fillRect(-w / 2, -h / 2, w, h);
  remote({ x: 0, y: 330, rot: 0, s: 1.05, led: flick, ledColor: '#B57BFF', ledWhite: 1 });
  if (flick > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; blob(0, 330 - 346, 260 * flick, '#D9B8FF', 0.9 * flick); blob(0, -16, 90, '#FFFFFF', flick); ctx.restore(); }
  ctx.fillStyle = 'rgba(0,0,0,0.55)'; ctx.fillRect(-w / 2, h / 2 - 260, w, 260);
  ['VIDEO', 'PHOTO', 'PORTRAIT'].forEach((m, i) => txt(m, (i - 1) * 150, h / 2 - 222, 26, i === 1 ? COL.yellow : '#FFFFFF', { font: 'Plex', weight: 600 }));
  circ(0, h / 2 - 120, 52); ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 7; ctx.stroke(); circ(0, h / 2 - 120, 40); ctx.fillStyle = '#FFFFFF'; ctx.fill();
  RR(-w / 2 + 50, h / 2 - 150, 62, 62, 12); ctx.fillStyle = '#3A3050'; ctx.fill();
  circ(w / 2 - 82, h / 2 - 120, 30); ctx.fillStyle = 'rgba(255,255,255,0.18)'; ctx.fill();
  txt('●  REC-READY', 0, -h / 2 + 70, 22, 'rgba(255,255,255,0.6)', { font: 'Plex', weight: 600 });
  ctx.restore();
  circ(0, -h / 2 + 40, 12); ctx.fillStyle = '#0A0B10'; ctx.fill(); ctx.strokeStyle = '#3A4152'; ctx.lineWidth = 3; ctx.stroke();
  ctx.restore();
}

// ---------------- cushion ----------------
function cushion(x, y, rot, a) {
  if (a <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot * Math.PI / 180); ctx.globalAlpha = a;
  ctx.save(); ctx.globalAlpha = 0.5 * a; blob(10, 170, 200, '#000000', 0.8); ctx.restore();
  RR(-170, -150, 340, 300, 90); let g = ctx.createLinearGradient(-170, -150, 170, 150); g.addColorStop(0, '#FFD34D'); g.addColorStop(1, '#E08A00'); ctx.fillStyle = g; ctx.fill();
  ctx.save(); RR(-170, -150, 340, 300, 90); ctx.clip(); ctx.fillStyle = 'rgba(255,79,168,0.6)';
  for (let i = -4; i <= 4; i++) for (let k = -3; k <= 3; k++) { circ(i * 44 + (k % 2) * 22, k * 44, 9); ctx.fill(); }
  ctx.restore();
  RR(-146, -126, 292, 252, 72); ctx.setLineDash([12, 10]); ctx.strokeStyle = 'rgba(255,255,255,0.7)'; ctx.lineWidth = 4; ctx.stroke(); ctx.setLineDash([]);
  ctx.restore();
}


// ---------------- x-ray phone with its sensors (long video: every sensor in your phone) ----------------
// Chip spots in phone-local coordinates (phone 460 x 940). Label spots (lx, ly, align) assume the phone at (540, 1180), s = 0.8.
const XCHIPS = {
  face:    { x: 0,    y: -390, w: 170, h: 46,  col: '#FF4FA8', name: 'FACE SCANNER', lx: 560, ly: 720, al: 'left' },
  light:   { x: -150, y: -390, w: 52,  h: 46,  col: '#FFD93D', name: 'LIGHT', lx: 40, ly: 850, al: 'left' },
  prox:    { x: 150,  y: -390, w: 52,  h: 46,  col: '#FF2DAA', name: 'PROXIMITY', lx: 1040, ly: 850, al: 'right' },
  motion:  { x: -95,  y: -90,  w: 116, h: 116, col: '#3EE7FF', name: 'MOTION', lx: 40, ly: 1080, al: 'left' },
  compass: { x: 105,  y: -170, w: 92,  h: 92,  col: '#5CFF8A', name: 'COMPASS', lx: 1040, ly: 1010, al: 'right' },
  baro:    { x: 105,  y: 40,   w: 92,  h: 92,  col: '#9B5CFF', name: 'PRESSURE', lx: 1040, ly: 1250, al: 'right' },
  gps:     { x: -40,  y: 250,  w: 150, h: 100, col: '#FF9A3D', name: 'GPS', lx: 40, ly: 1450, al: 'left' },
};
// o.lit / o.labels: {key: 0..1}; o.open: 0..1 slides the front glass away; o.rot in degrees.
function xrayPhone(x, y, s, t, o = {}) {
  const w = 460, h = 940, lit = o.lit || {}, open = clamp(o.open === undefined ? 1 : o.open);
  ctx.save(); ctx.translate(x, y); ctx.rotate((o.rot || 0) * Math.PI / 180); ctx.scale(s, s);
  ctx.save(); ctx.globalAlpha = 0.45; blob(0, h / 2 + 20, 330, '#000000', 0.6); ctx.restore();
  RR(-w / 2, -h / 2, w, h, 70); let g = ctx.createLinearGradient(0, -h / 2, 0, h / 2); g.addColorStop(0, '#08303A'); g.addColorStop(1, '#061A2E');
  ctx.fillStyle = g; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = rgba(COL.cyan, 0.9); ctx.stroke();
  ctx.save(); RR(-w / 2 + 16, -h / 2 + 16, w - 32, h - 32, 56); ctx.clip();
  ctx.strokeStyle = rgba(COL.cyan, 0.14); ctx.lineWidth = 3;
  for (let i = -5; i <= 5; i++) { ctx.beginPath(); ctx.moveTo(i * 44, -h / 2); ctx.lineTo(i * 44, h / 2); ctx.stroke(); }
  for (let j = -11; j <= 11; j++) { ctx.beginPath(); ctx.moveTo(-w / 2, j * 44); ctx.lineTo(w / 2, j * 44); ctx.stroke(); }
  // gold traces between chips
  ctx.strokeStyle = 'rgba(255,214,120,0.35)'; ctx.lineWidth = 5; ctx.lineJoin = 'round';
  [[[-95, -32], [-95, 120], [-40, 200]], [[105, -124], [105, -6]], [[-37, -90], [60, -90], [60, -170]], [[-150, -367], [-150, -200], [-95, -148]], [[0, -367], [0, -250], [105, -216]]]
    .forEach(pth => { ctx.beginPath(); pth.forEach(([a, b], i) => i ? ctx.lineTo(a, b) : ctx.moveTo(a, b)); ctx.stroke(); });
  // battery
  RR(-170, 360 - 30, 340, 70, 14); ctx.strokeStyle = 'rgba(255,255,255,0.18)'; ctx.lineWidth = 4; ctx.stroke();
  ctx.restore();
  for (const [k, c] of Object.entries(XCHIPS)) {
    const p = clamp(lit[k] || 0);
    if (p > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; blob(c.x, c.y, 150 * (0.6 + 0.4 * p), c.col, 0.55 * p); ctx.restore(); }
    ctx.fillStyle = 'rgba(200,210,230,0.55)';
    const pins = Math.max(2, Math.round(c.w / 26));
    for (let i = 0; i < pins; i++) { const px = c.x - c.w / 2 + (i + 0.5) * c.w / pins; ctx.fillRect(px - 3, c.y - c.h / 2 - 9, 6, 9); ctx.fillRect(px - 3, c.y + c.h / 2, 6, 9); }
    RR(c.x - c.w / 2, c.y - c.h / 2, c.w, c.h, 10); ctx.fillStyle = '#0B0E14'; ctx.fill();
    ctx.lineWidth = 4; ctx.strokeStyle = p > 0 ? c.col : 'rgba(255,255,255,0.35)'; ctx.stroke();
    if (p > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; blob(c.x, c.y, Math.min(c.w, c.h) * 0.6, '#FFFFFF', 0.45 * p); ctx.restore(); }
  }
  ctx.restore();
  if (open < 1) { // the phone's front (glass + screen) sliding off to the right
    ctx.save(); ctx.globalAlpha = 1 - open;
    callPhone({ x: x + open * 760, y: y - open * 160, s, rot: (o.rot || 0) + open * 28, t, content: homeScreen });
    ctx.restore();
  }
  for (const [k, p] of Object.entries(o.labels || {})) {
    const c = XCHIPS[k]; if (!c || p <= 0) continue;
    label(c.name, x + c.x * s, y + c.y * s, c.lx, c.ly, p, c.col, c.al);
  }
}

// ---------------- map app screen (phone content) ----------------
// o.heading: direction of the blue dot's cone in degrees (0 = up); o.dx/o.dy move the dot.
function mapScreen(o = {}) {
  return (w, h, t) => {
    ctx.fillStyle = '#E9EEF1'; ctx.fillRect(-w / 2, -h / 2, w, h);
    RR(-w / 2 + 24, -h / 2 + 110, 190, 230, 34); ctx.fillStyle = '#BFE6B3'; ctx.fill();
    RR(60, 170, 170, 190, 30); ctx.fillStyle = '#BFE6B3'; ctx.fill();
    ctx.fillStyle = '#A9D5F6'; ctx.beginPath(); ctx.moveTo(w / 2, -40); ctx.bezierCurveTo(80, 40, 20, 260, -w / 2, 330);
    ctx.lineTo(-w / 2, 420); ctx.bezierCurveTo(70, 350, 150, 120, w / 2, 60); ctx.closePath(); ctx.fill();
    ctx.lineCap = 'round';
    [[-w / 2, -150, w / 2, -110, 22], [-60, -h / 2, -20, h / 2, 22], [120, -h / 2, 150, h / 2, 16], [-w / 2, 160, w / 2, 230, 16]].forEach(([a, b, c, d, lw]) => {
      ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = lw + 8; ctx.beginPath(); ctx.moveTo(a, b); ctx.lineTo(c, d); ctx.stroke();
    });
    ctx.strokeStyle = '#FFC95C'; ctx.lineWidth = 16; ctx.beginPath(); ctx.moveTo(-w / 2, -150); ctx.lineTo(w / 2, -110); ctx.stroke();
    // search bar
    RR(-w / 2 + 30, -h / 2 + 34, w - 60, 62, 31); ctx.fillStyle = '#FFFFFF'; ctx.fill();
    txt('Search here', -w / 2 + 70, -h / 2 + 66, 26, '#80868B', { align: 'left', font: 'Plex', weight: 600 });
    // blue dot + heading cone
    const dx = o.dx || 0, dy = o.dy === undefined ? 40 : o.dy, hd = ((o.heading || 0) - 90) * Math.PI / 180;
    ctx.save(); ctx.translate(dx, dy);
    const cg = ctx.createRadialGradient(0, 0, 10, 0, 0, 170); cg.addColorStop(0, 'rgba(26,115,232,0.55)'); cg.addColorStop(1, 'rgba(26,115,232,0)');
    ctx.fillStyle = cg; ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 170, hd - 0.5, hd + 0.5); ctx.closePath(); ctx.fill();
    const pr = (t % 1.6) / 1.6; circ(0, 0, 24 + 60 * pr); ctx.fillStyle = `rgba(26,115,232,${0.35 * (1 - pr)})`; ctx.fill();
    circ(0, 0, 26); ctx.fillStyle = '#FFFFFF'; ctx.fill(); circ(0, 0, 19); ctx.fillStyle = '#1A73E8'; ctx.fill();
    ctx.restore();
  };
}


// ---------------- microwave oven (day 3 long video and its Shorts) ----------------
// Microwaves are always drawn in orange, visible light in yellow.
const MWC = '#FF9A3D';
// A sine wave drawn along the line (x1,y1)-(x2,y2). wl = wavelength in px, phase in radians, from/to = 0..1 of the length.
function sineWave(x1, y1, x2, y2, wl, amp, phase, o = {}) {
  const { color = MWC, width = 10, alpha = 1, glow = true, from = 0, to = 1 } = o;
  if (alpha <= 0 || to <= from) return;
  const L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L, nx = -uy, ny = ux;
  const d0 = L * from, d1 = L * to, step = Math.max(2, wl / 24);
  ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath();
  for (let d = d0, first = true; d <= d1 + 0.01; d += step, first = false) {
    const a = Math.sin((d / wl) * Math.PI * 2 - phase) * amp;
    const px = x1 + ux * d + nx * a, py = y1 + uy * d + ny * a;
    if (first) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  if (glow) { ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = 0.3 * alpha; ctx.strokeStyle = color; ctx.lineWidth = width * 3; ctx.stroke(); ctx.globalCompositeOperation = 'source-over'; }
  ctx.globalAlpha = alpha; ctx.strokeStyle = color; ctx.lineWidth = width; ctx.stroke();
  ctx.globalAlpha = 0.75 * alpha; ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = Math.max(1.5, width * 0.32); ctx.stroke();
  ctx.restore();
}
// A wave packet travelling right along y, centred at c, hitting a metal wall at xw and bouncing back (flipped).
function bouncePacket(x0, xw, y, c, wl, amp, o = {}) {
  const { color = MWC, width = 12, alpha = 1, sig = wl * 0.9 } = o;
  if (alpha <= 0) return;
  const f = x => Math.exp(-((x - c) ** 2) / (2 * sig * sig)) * Math.sin(((x - c) / wl) * Math.PI * 2);
  ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath();
  for (let x = x0; x <= xw; x += 4) { const v = (f(x) - f(2 * xw - x)) * amp; if (x === x0) ctx.moveTo(x, y + v); else ctx.lineTo(x, y + v); }
  ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = 0.3 * alpha; ctx.strokeStyle = color; ctx.lineWidth = width * 3; ctx.stroke();
  ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = alpha; ctx.lineWidth = width; ctx.stroke();
  ctx.globalAlpha = 0.75 * alpha; ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = width * 0.32; ctx.stroke();
  ctx.restore();
}
function soupBowl(x, y, s, t, steam = 0, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (steam > 0) {
    ctx.lineCap = 'round';
    for (let i = -1; i <= 1; i++) {
      for (let k = 0; k < 12; k++) {
        const yy = -40 - k * 12, xx = i * 34 + Math.sin(k * 0.7 - t * 5 + i * 2) * 12, xx2 = i * 34 + Math.sin((k + 1) * 0.7 - t * 5 + i * 2) * 12;
        ctx.strokeStyle = `rgba(255,255,255,${0.6 * steam * (1 - k / 12)})`; ctx.lineWidth = 10 - k * 0.5;
        ctx.beginPath(); ctx.moveTo(xx, yy); ctx.lineTo(xx2, yy - 12); ctx.stroke();
      }
    }
  }
  ctx.beginPath(); ctx.moveTo(-95, -12); ctx.quadraticCurveTo(-90, 74, 0, 78); ctx.quadraticCurveTo(90, 74, 95, -12); ctx.closePath();
  let g = ctx.createLinearGradient(-95, 0, 95, 0); g.addColorStop(0, '#2F6FD0'); g.addColorStop(0.45, '#7FC0FF'); g.addColorStop(1, '#1F4F9F'); ctx.fillStyle = g; ctx.fill();
  ctx.beginPath(); ctx.ellipse(0, -12, 95, 24, 0, 0, Math.PI * 2); ctx.fillStyle = '#1F4F9F'; ctx.fill();
  ctx.beginPath(); ctx.ellipse(0, -10, 84, 18, 0, 0, Math.PI * 2); ctx.fillStyle = o.soup || '#FF7A2D'; ctx.fill();
  ctx.beginPath(); ctx.ellipse(-24, -13, 34, 6, 0, 0, Math.PI * 2); ctx.fillStyle = 'rgba(255,255,255,0.3)'; ctx.fill();
  ctx.restore();
}
const _meshTile = (() => {
  const c = document.createElement('canvas'); c.width = c.height = 18; const g = c.getContext('2d');
  g.fillStyle = 'rgba(10,10,16,0.66)'; g.fillRect(0, 0, 18, 18); g.globalCompositeOperation = 'destination-out';
  g.beginPath(); g.arc(9, 9, 6, 0, Math.PI * 2); g.fill(); return c;
})();
let _meshPat = null;
function meshFill(x, y, w, h, a = 1) {
  if (a <= 0) return;
  if (!_meshPat) _meshPat = ctx.createPattern(_meshTile, 'repeat');
  ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = _meshPat; ctx.fillRect(x, y, w, h); ctx.restore();
}
// Inside of the oven seen through the window (back wall, turntable, food).
function ovenInside(x, y, w, h, t, light, spin, o = {}) {
  const cx = x + w / 2;
  let g = ctx.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, '#FFE7A3'); g.addColorStop(1, '#E8963A');
  ctx.fillStyle = g; ctx.fillRect(x, y, w, h);
  const bx = x + 70, by = y + 48, bw = w - 140, bh = h - 118;
  ctx.fillStyle = 'rgba(150,70,10,0.16)'; ctx.fillRect(bx, by, bw, bh);
  ctx.strokeStyle = 'rgba(110,50,0,0.35)'; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(x, y); ctx.lineTo(bx, by); ctx.moveTo(x + w, y); ctx.lineTo(bx + bw, by); ctx.moveTo(x, y + h); ctx.lineTo(bx, by + bh); ctx.moveTo(x + w, y + h); ctx.lineTo(bx + bw, by + bh);
  ctx.stroke(); ctx.strokeRect(bx, by, bw, bh);
  const ty = by + bh + 10;
  ctx.beginPath(); ctx.ellipse(cx, ty, w * 0.36, 30, 0, 0, Math.PI * 2); ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.75)'; ctx.lineWidth = 3; ctx.stroke();
  if (o.food !== false) {
    const fx = cx + Math.cos(spin) * w * 0.12, fy = ty - 36 + Math.sin(spin) * 8;
    if (o.foodFn) o.foodFn(fx, fy, 0.75, t); else soupBowl(fx, fy, 0.75 + 0.04 * Math.sin(spin), t, o.steam === undefined ? 0.6 : o.steam);
  }
  if (light > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; blob(cx, y + 40, w * 0.6, '#FFF3C4', 0.25 * light); ctx.restore(); }
  if (light < 1) { ctx.fillStyle = `rgba(16,16,24,${0.85 * (1 - light)})`; ctx.fillRect(x, y, w, h); }
}
function ovenWaves(x, y, w, h, t, a, wl = 180) {
  [[0.28, 0.0, 1], [0.52, 1.7, -1], [0.76, 3.1, 1]].forEach(([fy, ph, dir]) =>
    sineWave(x - 30, y + h * fy + 30 * dir, x + w + 30, y + h * fy - 30 * dir, wl, 30, t * 7 * dir + ph, { width: 10, alpha: a }));
}
// Front view of a microwave oven (800 x 500 at s = 1). The window is at local (-345..125, -178..178), centre (-110, 0).
// o: light 0..1, mesh 0..1 (door screen dots), waves 0..1, spin (turntable angle), steam, timer, doorHi 0..1, food (false = none), foodFn.
function ovenFront(x, y, s, t, o = {}) {
  const light = o.light === undefined ? 1 : o.light, mesh = o.mesh === undefined ? 1 : o.mesh;
  const spin = o.spin === undefined ? t * 1.3 : o.spin;
  ctx.save(); ctx.translate(x, y); ctx.rotate((o.rot || 0) * Math.PI / 180); ctx.scale(s, s);
  ctx.save(); ctx.globalAlpha = 0.5; blob(0, 280, 520, '#000000', 0.6); ctx.restore();
  ctx.fillStyle = '#1A1D25'; RR(-340, 236, 70, 28, 8); ctx.fill(); RR(270, 236, 70, 28, 8); ctx.fill();
  RR(-400, -250, 800, 500, 42);
  let g = ctx.createLinearGradient(0, -250, 0, 250); g.addColorStop(0, '#EEF1F7'); g.addColorStop(1, '#A9B1C2'); ctx.fillStyle = g; ctx.fill();
  ctx.lineWidth = 5; ctx.strokeStyle = '#5E667A'; ctx.stroke();
  RR(-382, -232, 568, 464, 30); g = ctx.createLinearGradient(-382, 0, 186, 0); g.addColorStop(0, '#2C313D'); g.addColorStop(1, '#14171F'); ctx.fillStyle = g; ctx.fill();
  const wx = -345, wy = -178, ww = 470, wh = 356;
  ctx.save(); RR(wx, wy, ww, wh, 22); ctx.clip();
  ovenInside(wx, wy, ww, wh, t, light, spin, o);
  meshFill(wx, wy, ww, wh, mesh);
  if (o.waves > 0) ovenWaves(wx, wy, ww, wh, t, o.waves);
  g = ctx.createLinearGradient(wx, wy, wx + ww, wy + wh); g.addColorStop(0, 'rgba(255,255,255,0.18)'); g.addColorStop(0.4, 'rgba(255,255,255,0)'); ctx.fillStyle = g; ctx.fillRect(wx, wy, ww, wh);
  ctx.restore();
  RR(wx, wy, ww, wh, 22); ctx.lineWidth = 6; ctx.strokeStyle = '#07080C'; ctx.stroke();
  RR(146, -160, 24, 320, 12); g = ctx.createLinearGradient(146, 0, 170, 0); g.addColorStop(0, '#F2F5FA'); g.addColorStop(1, '#78808F'); ctx.fillStyle = g; ctx.fill();
  RR(206, -212, 166, 72, 12); ctx.fillStyle = '#04140B'; ctx.fill();
  txt(o.timer || '1:30', 289, -175, 46, light > 0.2 ? '#5CFF8A' : '#24563A', { font: 'Plex', weight: 600 });
  for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) { RR(214 + c * 52, -118 + r * 46, 42, 32, 8); ctx.fillStyle = '#D9DFE9'; ctx.fill(); ctx.strokeStyle = '#8A93A8'; ctx.lineWidth = 2; ctx.stroke(); }
  RR(214, 80, 146, 56, 14); ctx.fillStyle = '#3DDC84'; ctx.fill(); txt('START', 287, 109, 27, '#05301A', { weight: 800 });
  RR(214, 150, 146, 46, 14); ctx.fillStyle = '#FF4D4D'; ctx.fill(); txt('STOP', 287, 174, 23, '#FFFFFF', { weight: 800 });
  if (o.doorHi > 0) { ctx.save(); ctx.globalAlpha = clamp(o.doorHi); ctx.shadowColor = COL.cyan; ctx.shadowBlur = 30; RR(-382, -232, 568, 464, 30); ctx.lineWidth = 12; ctx.strokeStyle = COL.cyan; ctx.stroke(); ctx.restore(); }
  ctx.restore();
}
// A round magnifier showing the door screen up close: a metal sheet full of holes, warm oven light behind.
function meshMacro(cx, cy, r, t, o = {}) {
  if (r <= 2) return;
  const hole = o.hole || 24, pitch = o.pitch || 72;
  ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = '#3A2614'; ctx.lineWidth = 46;
  ctx.beginPath(); ctx.moveTo(cx + (r + 14) * 0.7, cy + (r + 14) * 0.7); ctx.lineTo(cx + (r + 170) * 0.7, cy + (r + 170) * 0.7); ctx.stroke(); ctx.restore();
  ctx.save(); circ(cx, cy, r); ctx.clip();
  let g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r); g.addColorStop(0, '#FFEFB8'); g.addColorStop(1, '#F0A040'); ctx.fillStyle = g; ctx.fillRect(cx - r, cy - r, 2 * r, 2 * r);
  if (o.glow) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; blob(cx, cy, r, '#FFFFFF', 0.25 * o.glow); ctx.restore(); }
  ctx.beginPath(); ctx.rect(cx - r, cy - r, 2 * r, 2 * r);
  const n = Math.ceil(r / pitch) + 1;
  for (let j = -n; j <= n; j++) for (let i = -n - 1; i <= n + 1; i++) {
    const hx = cx + i * pitch + (Math.abs(j) % 2 ? pitch / 2 : 0), hy = cy + j * pitch * 0.87;
    ctx.moveTo(hx + hole, hy); ctx.arc(hx, hy, hole, 0, Math.PI * 2);
  }
  g = ctx.createLinearGradient(cx - r, cy - r, cx + r, cy + r); g.addColorStop(0, '#7A8396'); g.addColorStop(0.5, '#2E3340'); g.addColorStop(1, '#565E72');
  ctx.fillStyle = g; ctx.fill('evenodd');
  ctx.restore();
  ctx.save(); ctx.lineWidth = 24; ctx.strokeStyle = '#E8ECF4'; circ(cx, cy, r + 10); ctx.stroke(); ctx.lineWidth = 5; ctx.strokeStyle = '#07080C'; circ(cx, cy, r + 23); ctx.stroke(); circ(cx, cy, r - 2); ctx.stroke(); ctx.restore();
}
// Side view of the door screen: a metal wall with small gaps (the holes, drawn bigger than life). Returns the gap centres.
function screenSide(x, y0, y1, o = {}) {
  const gap = o.gap || 30, pitch = o.pitch || 90, th = o.th || 26, gaps = [];
  for (let yy = y0; yy < y1; yy += pitch) {
    const segH = Math.min(pitch - gap, y1 - yy);
    RR(x - th / 2, yy, th, segH, 8);
    const g = ctx.createLinearGradient(x - th / 2, 0, x + th / 2, 0); g.addColorStop(0, '#4A5266'); g.addColorStop(0.5, '#DDE3EC'); g.addColorStop(1, '#3A4152');
    ctx.fillStyle = g; ctx.fill();
    if (yy + pitch - gap / 2 < y1) gaps.push(yy + pitch - gap / 2);
  }
  return gaps;
}
function eyeBall(x, y, s, t, look = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(-110, 0); ctx.quadraticCurveTo(0, -95, 110, 0); ctx.quadraticCurveTo(0, 95, -110, 0); ctx.closePath();
  ctx.fillStyle = '#FFFFFF'; ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = '#0A0A12'; ctx.stroke();
  ctx.save(); ctx.clip(); circ(-18 + look * 20, 0, 46); ctx.fillStyle = '#3A7BD5'; ctx.fill(); circ(-18 + look * 20, 0, 22); ctx.fillStyle = '#05060A'; ctx.fill();
  circ(-4 + look * 20, -14, 10); ctx.fillStyle = '#FFFFFF'; ctx.fill(); ctx.restore();
  ctx.restore();
}

// X-ray front view of a microwave oven: cooking box, magnetron in the side compartment, waveguide along the top.
// o: mag (magnetron glow 0..1), guide (waveguide highlight), walls (metal walls highlight), waves (0..1 reach of the wave path), food, spin.
const OVX = { mag: [272, 70], guide: [[272, 10], [272, -178], [150, -178]], box: [-372, -222, 522, 444] };
function ovenXray(x, y, s, t, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.save(); ctx.globalAlpha = 0.45; blob(0, 280, 520, '#000000', 0.6); ctx.restore();
  RR(-400, -250, 800, 500, 42); ctx.fillStyle = 'rgba(6,26,40,0.92)'; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = rgba(COL.cyan, 0.9); ctx.stroke();
  ctx.save(); RR(-400, -250, 800, 500, 42); ctx.clip(); ctx.strokeStyle = rgba(COL.cyan, 0.08); ctx.lineWidth = 2;
  for (let i = -400; i <= 400; i += 40) { ctx.beginPath(); ctx.moveTo(i, -250); ctx.lineTo(i, 250); ctx.stroke(); }
  for (let j = -250; j <= 250; j += 40) { ctx.beginPath(); ctx.moveTo(-400, j); ctx.lineTo(400, j); ctx.stroke(); }
  ctx.restore();
  // cooking box with metal walls
  const [bx, by, bw, bh] = OVX.box, wa = o.walls || 0;
  RR(bx, by, bw, bh, 14); ctx.fillStyle = 'rgba(255,200,120,0.08)'; ctx.fill();
  ctx.lineWidth = 10 + 6 * wa; ctx.strokeStyle = wa > 0 ? rgba('#E8EEF8', 0.6 + 0.4 * wa) : 'rgba(200,210,230,0.55)';
  if (wa > 0) { ctx.save(); ctx.shadowColor = '#FFFFFF'; ctx.shadowBlur = 24 * wa; ctx.stroke(); ctx.restore(); } else ctx.stroke();
  // turntable + food
  ctx.beginPath(); ctx.ellipse(bx + bw / 2, by + bh - 50, bw * 0.38, 26, 0, 0, Math.PI * 2); ctx.fillStyle = 'rgba(255,255,255,0.18)'; ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.5)'; ctx.lineWidth = 3; ctx.stroke();
  if (o.food !== false) { const sp = o.spin === undefined ? t * 1.3 : o.spin; soupBowl(bx + bw / 2 + Math.cos(sp) * 60, by + bh - 88 + Math.sin(sp) * 6, 0.7, t, o.steam || 0.4); }
  // waveguide
  const gd = o.guide || 0;
  ctx.save(); ctx.lineJoin = 'round'; ctx.lineCap = 'butt';
  ctx.strokeStyle = gd > 0 ? rgba(COL.yellow, 0.55 + 0.45 * gd) : 'rgba(200,210,230,0.5)'; ctx.lineWidth = 56;
  ctx.beginPath(); OVX.guide.forEach(([a, b], i) => i ? ctx.lineTo(a, b) : ctx.moveTo(a, b)); ctx.stroke();
  ctx.strokeStyle = '#0A1A28'; ctx.lineWidth = 40; ctx.stroke();
  ctx.restore();
  // magnetron with cooling fins
  const [mx, my] = OVX.mag, mg = o.mag || 0;
  if (mg > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; blob(mx, my, 200, MWC, 0.55 * mg); ctx.restore(); }
  for (let i = 0; i < 7; i++) { RR(mx - 80, my - 66 + i * 20, 160, 8, 3); ctx.fillStyle = '#B8C0CF'; ctx.fill(); }
  RR(mx - 52, my - 76, 104, 152, 14); let g = ctx.createLinearGradient(mx - 52, 0, mx + 52, 0); g.addColorStop(0, '#C9783A'); g.addColorStop(0.5, '#F2A866'); g.addColorStop(1, '#9A4A1A');
  ctx.fillStyle = g; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = mg > 0 ? COL.yellow : '#5A2A0A'; ctx.stroke();
  RR(mx - 12, my - 110, 24, 40, 6); ctx.fillStyle = '#DDE3EC'; ctx.fill();
  // waves: along the waveguide, then bouncing around the box
  const wv = o.waves || 0;
  if (wv > 0) {
    const pts = [[mx, my - 90], ...OVX.guide.slice(1), [120, -178], [-60, 200], [-250, -200], [-360, 60], [-150, 210], [80, -210]];
    photonPath(pts, t, { reach: wv, color: MWC, speed: 700, spacing: 54, r: 11 });
  }
  ctx.restore();
}
// Cross-section of a magnetron: copper block with 8 cavities, hot cathode in the middle, electrons whirling.
// o: hot 0..1, electrons 0..1, swirl 0..1 (0 = straight out, 1 = whirling pinwheel), ring 0..1 (cavities ringing), out 0..1 (waves leaving)
function magnetronCut(x, y, s, t, o = {}) {
  const R = 300, r0 = 150;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.save(); ctx.globalAlpha = 0.45; blob(0, 40, 420, '#000000', 0.7); ctx.restore();
  if (o.out > 0) for (let k = 0; k < 3; k++) sineWave(-30 + k * 30, -R - 10, -60 + k * 60, -R - 520, 90, 22, t * 9 + k, { width: 8, alpha: o.out * (1 - k * 0.2), to: clamp(o.out * 1.2) });
  circ(0, 0, R); let g = ctx.createRadialGradient(-80, -90, 40, 0, 0, R); g.addColorStop(0, '#F6B27A'); g.addColorStop(0.6, '#C96A2E'); g.addColorStop(1, '#7A3A12');
  ctx.fillStyle = g; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = '#5A2A0A'; ctx.stroke();
  // cavities + slots (vacuum)
  ctx.fillStyle = '#0B0E18';
  for (let k = 0; k < 8; k++) {
    const a = k * Math.PI / 4 - Math.PI / 2, ca = Math.cos(a), sa = Math.sin(a);
    circ(ca * 218, sa * 218, 44); ctx.fill();
    ctx.save(); ctx.rotate(a); ctx.fillRect(r0 - 10, -12, 80, 24); ctx.restore();
  }
  circ(0, 0, r0); ctx.fill();
  if (o.ring > 0) {
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4 - Math.PI / 2, v = 0.5 + 0.5 * Math.sin(t * 14 + k * Math.PI); blob(Math.cos(a) * 218, Math.sin(a) * 218, 90, MWC, 0.85 * o.ring * v); }
    ctx.restore();
  }
  // electrons
  const ne = o.electrons || 0, sw = o.swirl || 0;
  if (ne > 0) {
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 64; i++) {
      const spoke = i % 4, life = ((t * 0.9 + hash(i) * 3) % 1), rr = 48 + life * 100;
      const a0 = (spoke * Math.PI / 2) * sw + hash(i * 7) * Math.PI * 2 * (1 - sw);
      const a = a0 + sw * (t * 3.2 + 1.6 * (rr - 48) / 100) + (hash(i * 3) - 0.5) * 0.25 * sw;
      const px = Math.cos(a) * rr, py = Math.sin(a) * rr, al = ne * clamp(life * 4) * clamp((1 - life) * 4);
      blob(px, py, 22, COL.cyan, 0.7 * al); circ(px, py, 5); ctx.fillStyle = rgba('#FFFFFF', al); ctx.fill();
    }
    ctx.restore();
  }
  // hot cathode
  const hot = o.hot === undefined ? 1 : o.hot;
  circ(0, 0, 40); g = ctx.createRadialGradient(0, 0, 4, 0, 0, 40); g.addColorStop(0, hot > 0.5 ? '#FFF6D0' : '#C9C9C9'); g.addColorStop(1, hot > 0.5 ? '#FF7A1A' : '#6A6A6A');
  ctx.fillStyle = g; ctx.fill();
  if (hot > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; blob(0, 0, 120, '#FF8A3D', 0.6 * hot); ctx.restore(); }
  ctx.restore();
}
function radarScope(x, y, r, t, o = {}) {
  ctx.save(); ctx.translate(x, y);
  circ(0, 0, r + 26); ctx.fillStyle = '#1A222C'; ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = '#4A5568'; ctx.stroke();
  circ(0, 0, r); let g = ctx.createRadialGradient(0, 0, 10, 0, 0, r); g.addColorStop(0, '#0B3A1E'); g.addColorStop(1, '#03140A'); ctx.fillStyle = g; ctx.fill();
  ctx.strokeStyle = 'rgba(92,255,138,0.35)'; ctx.lineWidth = 3;
  for (let k = 1; k <= 3; k++) { circ(0, 0, r * k / 3); ctx.stroke(); }
  ctx.beginPath(); ctx.moveTo(-r, 0); ctx.lineTo(r, 0); ctx.moveTo(0, -r); ctx.lineTo(0, r); ctx.stroke();
  const ang = (t * 2.2) % (Math.PI * 2);
  ctx.save(); ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, r, ang - 1.1, ang); ctx.closePath(); ctx.clip();
  g = ctx.createConicGradient(ang - 1.1, 0, 0); g.addColorStop(0, 'rgba(92,255,138,0)'); g.addColorStop(1.1 / (Math.PI * 2), 'rgba(92,255,138,0.55)'); g.addColorStop(1, 'rgba(92,255,138,0)');
  ctx.fillStyle = g; ctx.fillRect(-r, -r, 2 * r, 2 * r); ctx.restore();
  ctx.strokeStyle = '#B8FFCB'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(ang) * r, Math.sin(ang) * r); ctx.stroke();
  [[0.55, -0.8], [0.72, 2.2], [0.35, 3.9]].forEach(([d, a]) => {
    let since = (ang - a) % (Math.PI * 2); if (since < 0) since += Math.PI * 2;
    const v = clamp(1 - since / 3);
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; blob(Math.cos(a) * r * d, Math.sin(a) * r * d, 40, COL.green, 0.9 * v); ctx.restore();
    circ(Math.cos(a) * r * d, Math.sin(a) * r * d, 8); ctx.fillStyle = rgba('#DFFFE8', v); ctx.fill();
  });
  ctx.restore();
}
// A water molecule: big oxygen, two hydrogens. ang in radians (0 = hydrogens pointing down). o.charges 0..1 shows + and -.
function waterMolecule(x, y, s, ang, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(s, s);
  const ha = 52.25 * Math.PI / 180, d = 100;
  const hp = [[Math.sin(ha) * d, Math.cos(ha) * d], [-Math.sin(ha) * d, Math.cos(ha) * d]];
  ctx.strokeStyle = '#DDE3EC'; ctx.lineWidth = 16; hp.forEach(([a, b]) => { ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(a, b); ctx.stroke(); });
  hp.forEach(([a, b]) => { circ(a, b, 44); const g = ctx.createRadialGradient(a - 14, b - 14, 4, a, b, 44); g.addColorStop(0, '#FFFFFF'); g.addColorStop(1, '#AEB8C8'); ctx.fillStyle = g; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = '#5E667A'; ctx.stroke(); });
  circ(0, 0, 74); let g = ctx.createRadialGradient(-24, -24, 8, 0, 0, 74); g.addColorStop(0, '#FF8A8A'); g.addColorStop(1, '#C81E3A'); ctx.fillStyle = g; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = '#6A0A1A'; ctx.stroke();
  const minus = o.minus === undefined ? (o.charges || 0) : o.minus, plus = o.plus === undefined ? (o.charges || 0) : o.plus;
  if (minus > 0) { ctx.save(); ctx.globalAlpha = clamp(minus); ctx.translate(0, -122); ctx.rotate(-ang); txt('−', 0, -4, 92, COL.cyan, { stroke: 12 }); ctx.restore(); }
  if (plus > 0) { ctx.save(); ctx.globalAlpha = clamp(plus); ctx.translate(0, 172); ctx.rotate(-ang); txt('+', 0, 0, 92, '#FF6B6B', { stroke: 12 }); ctx.restore(); }
  ctx.restore();
}
// The family of light: radio .. microwaves .. infrared .. visible .. ultraviolet. o.hi = index to highlight, o.p = reveal 0..1
const SPECTRUM = [['RADIO', '#7A6AA8'], ['MICROWAVES', MWC], ['INFRARED', COL.magenta], ['VISIBLE', null], ['UV', '#9B5CFF']];
function spectrumBar(x, y, w, t, o = {}) {
  const h = 120, ws = [0.2, 0.27, 0.2, 0.18, 0.15];
  let cx = x - w / 2;
  SPECTRUM.forEach(([name, col], i) => {
    const sw = w * ws[i], p = clamp((o.p === undefined ? 1 : o.p) * 5 - i);
    if (p <= 0) { cx += sw; return; }
    const hi = o.hi === i ? (o.hiAmt === undefined ? 1 : o.hiAmt) : 0;
    ctx.save(); ctx.globalAlpha = p; ctx.translate(cx + sw / 2, y); ctx.scale(1 + 0.12 * hi, 1 + 0.25 * hi);
    RR(-sw / 2 + 3, -h / 2, sw - 6, h, 16);
    if (col) ctx.fillStyle = col; else { const g = ctx.createLinearGradient(-sw / 2, 0, sw / 2, 0); ['#FF3B3B', '#FF9A3D', '#FFD93D', '#5CFF8A', '#3D7BFF', '#9B5CFF'].forEach((c, k) => g.addColorStop(k / 5, c)); ctx.fillStyle = g; }
    ctx.fill(); ctx.lineWidth = hi > 0 ? 7 : 3; ctx.strokeStyle = hi > 0 ? '#FFFFFF' : 'rgba(0,0,0,0.5)'; ctx.stroke();
    ctx.restore();
    txt(name, cx + sw / 2, y + h / 2 + 46, 30, hi > 0 ? '#FFFFFF' : 'rgba(255,255,255,0.8)', { font: 'Plex', weight: 600 });
    cx += sw;
  });
}
// Chocolate bar seen from above (680 x 300 at s = 1). o.melt 0..1 adds glossy melted spots 240 px apart (6 cm).
function chocolateBar(x, y, s, t, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate((o.rot || 0) * Math.PI / 180); ctx.scale(s, s);
  ctx.save(); ctx.globalAlpha = 0.5; blob(10, 30, 420, '#000000', 0.6); ctx.restore();
  RR(-340, -150, 680, 300, 18); ctx.fillStyle = '#3B1E0E'; ctx.fill();
  for (let i = 0; i < 6; i++) for (let j = 0; j < 3; j++) {
    const cx = -340 + 10 + i * 111.6, cy = -150 + 10 + j * 93.3;
    RR(cx, cy, 101, 83, 10); const g = ctx.createLinearGradient(cx, cy, cx + 101, cy + 83); g.addColorStop(0, '#8A4A22'); g.addColorStop(1, '#4A220C'); ctx.fillStyle = g; ctx.fill();
    RR(cx + 12, cy + 10, 77, 63, 8); ctx.fillStyle = '#6A3416'; ctx.fill();
  }
  const m = o.melt || 0;
  if (m > 0) [-240, 0, 240].forEach((sx, k) => {
    const q = clamp(m * 1.4 - k * 0.2); if (q <= 0) return;
    ctx.save(); ctx.beginPath(); ctx.ellipse(sx, (k - 1) * 18, 78 * q, 62 * q, 0.3 * k, 0, Math.PI * 2);
    const g = ctx.createRadialGradient(sx - 18, (k - 1) * 18 - 16, 4, sx, (k - 1) * 18, 80); g.addColorStop(0, '#C8875A'); g.addColorStop(0.5, '#7A3A16'); g.addColorStop(1, '#4A200A');
    ctx.fillStyle = g; ctx.fill(); ctx.restore();
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; blob(sx, (k - 1) * 18, 120, '#FF9A3D', 0.25 * q); ctx.restore();
    ctx.beginPath(); ctx.ellipse(sx - 22, (k - 1) * 18 - 20, 24 * q, 9 * q, -0.4, 0, Math.PI * 2); ctx.fillStyle = 'rgba(255,255,255,0.45)'; ctx.fill();
  });
  ctx.restore();
}
// Top view of the oven floor: fixed hot spots, a turning plate carrying food through them.
// o.spots 0..1, o.plate 0..1, o.spin (angle), o.trail 0..1 (food glows where it passes hot spots)
const HOTSPOTS = [[-210, -170], [30, -190], [250, -150], [-120, 0], [130, 30], [-240, 180], [10, 200], [240, 190]];
function hotSpotsTop(x, y, s, t, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  RR(-400, -340, 800, 680, 30); let g = ctx.createLinearGradient(0, -340, 0, 340); g.addColorStop(0, '#2A303C'); g.addColorStop(1, '#161A22'); ctx.fillStyle = g; ctx.fill();
  ctx.lineWidth = 12; ctx.strokeStyle = '#C9D0DC'; ctx.stroke();
  const sp = o.spots === undefined ? 1 : o.spots;
  if (sp > 0) {
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    HOTSPOTS.forEach(([a, b], i) => { const v = 0.85 + 0.15 * Math.sin(t * 5 + i); blob(a, b, 130, '#FF4A1A', 0.75 * sp * v); blob(a, b, 55, '#FFD93D', 0.55 * sp * v); });
    ctx.restore();
  }
  const pl = o.plate || 0;
  if (pl > 0) {
    const ang = o.spin || 0;
    ctx.save(); ctx.globalAlpha = pl; ctx.rotate(ang);
    circ(0, 0, 290); ctx.fillStyle = 'rgba(220,235,255,0.22)'; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = 'rgba(255,255,255,0.7)'; ctx.stroke();
    // food: a plate of rice and curry, drawn as a lumpy ring of colours
    circ(0, 0, 210); ctx.fillStyle = '#F4F1EA'; ctx.fill();
    for (let i = 0; i < 40; i++) { const a = hash(i) * Math.PI * 2, rr = 40 + hash(i * 3) * 140; circ(Math.cos(a) * rr, Math.sin(a) * rr, 26 + hash(i * 5) * 14); ctx.fillStyle = i % 3 ? '#FFF8E8' : '#E8B04A'; ctx.fill(); }
    circ(80, -60, 70); ctx.fillStyle = '#D8742A'; ctx.fill(); circ(-90, 70, 60); ctx.fillStyle = '#5CAA3A'; ctx.fill();
    ctx.restore();
    if (o.glowFood) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; HOTSPOTS.forEach(([a, b]) => { if (Math.hypot(a, b) < 230) blob(a, b, 90, '#FFB347', 0.35 * pl); }); ctx.restore(); }
  }
  ctx.restore();
}


// ---------------- tap to pay (day 5 long video and its Shorts) ----------------
// The reader's magnetic field is always drawn in cyan (FIELDC), the card's antenna in copper, data in green.
const FIELDC = '#3EE7FF';
// point at fraction u (0..1) along the edge of a rectangle, clockwise from the top-left corner
function rectPt(x0, y0, w, h, u) {
  const L = 2 * (w + h); let d = ((u % 1) + 1) % 1 * L;
  if (d < w) return [x0 + d, y0]; d -= w;
  if (d < h) return [x0 + w, y0 + d]; d -= h;
  if (d < w) return [x0 + w - d, y0 + h]; d -= w;
  return [x0, y0 + h - d];
}
// Bank card (856 x 540 at s = 1, ID-1 proportions). o.xray 0..1 shows the antenna: 4 windings of copper wire in the upper part
// of the card (as in real credit and debit cards) joined to the chip; o.current 0..1 sends glowing charges round the loop;
// o.chip 0..1 lights the chip up; o.num, o.name, o.bank, o.color ([c1, c2]); o.back (true = no printed number).
const CARD_CHIP = [-270, -30];
function bankCard(x, y, s, t, o = {}) {
  const [c1, c2] = o.color || ['#3D5BFF', '#9B5CFF'], xr = o.xray || 0;
  ctx.save(); ctx.translate(x, y); ctx.rotate((o.rot || 0) * Math.PI / 180); ctx.scale(s, s);
  ctx.save(); ctx.globalAlpha = 0.5; blob(14, 34, 560, '#000000', 0.55); ctx.restore();
  RR(-428, -270, 856, 540, 40);
  let g = ctx.createLinearGradient(-428, -270, 428, 270); g.addColorStop(0, c1); g.addColorStop(1, c2);
  ctx.fillStyle = g; ctx.fill();
  if (xr > 0) { ctx.fillStyle = rgba('#041A24', 0.82 * xr); ctx.fill(); }
  ctx.lineWidth = 4; ctx.strokeStyle = xr > 0 ? rgba(COL.cyan, 0.35 + 0.5 * xr) : 'rgba(255,255,255,0.35)'; ctx.stroke();
  ctx.save(); ctx.globalAlpha = 1 - 0.85 * xr;
  ctx.save(); RR(-428, -270, 856, 540, 40); ctx.clip(); ctx.globalCompositeOperation = 'lighter'; blob(-220, -270, 520, '#FFFFFF', 0.16); ctx.restore();
  txt(o.bank || 'MY BANK', -370, -196, 44, '#FFFFFF', { align: 'left' });
  if (!o.back) {
    txt(o.num || '1234 5678 9012 3456', -370, 112, 56, '#FFFFFF', { align: 'left', font: 'Plex', weight: 600 });
    txt(o.name || 'A. CARDHOLDER', -370, 196, 34, 'rgba(255,255,255,0.85)', { align: 'left', font: 'Plex', weight: 600 });
  }
  ctx.restore();
  const wind = k => { const m = 26 + k * 15; return [-428 + m, -270 + m, 856 - 2 * m, 340 - 2 * m + k * 15]; };
  if (xr > 0) {
    ctx.save(); ctx.globalAlpha = xr; ctx.lineJoin = 'round';
    for (let k = 0; k < 4; k++) { const [a, b, w, h] = wind(k); ctx.beginPath(); ctx.rect(a, b, w, h); ctx.lineWidth = 7; ctx.strokeStyle = '#B8642A'; ctx.stroke(); ctx.lineWidth = 2.5; ctx.strokeStyle = '#FFD0A0'; ctx.stroke(); }
    const [ia, ib] = wind(3);
    ctx.lineWidth = 5; ctx.strokeStyle = '#E8955A'; ctx.beginPath(); ctx.moveTo(ia, CARD_CHIP[1] - 30); ctx.lineTo(CARD_CHIP[0] - 60, CARD_CHIP[1] - 30); ctx.moveTo(ia, CARD_CHIP[1] + 30); ctx.lineTo(CARD_CHIP[0] - 60, CARD_CHIP[1] + 30); ctx.stroke();
    ctx.restore();
  }
  const cur = o.current || 0;
  if (cur > 0) {
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    for (let k = 0; k < 4; k++) { const [a, b, w, h] = wind(k); for (let i = 0; i < 9; i++) { const [px, py] = rectPt(a, b, w, h, i / 9 + t * 0.35 + k * 0.03); blob(px, py, 26, COL.yellow, 0.7 * cur); circ(px, py, 5); ctx.fillStyle = rgba('#FFFFFF', cur); ctx.fill(); } }
    ctx.restore();
  }
  // chip
  const [cx, cy] = CARD_CHIP;
  RR(cx - 62, cy - 50, 124, 100, 16); g = ctx.createLinearGradient(cx - 62, cy - 50, cx + 62, cy + 50); g.addColorStop(0, '#FFF2B8'); g.addColorStop(0.5, '#E8B84A'); g.addColorStop(1, '#9A7012');
  ctx.fillStyle = g; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = '#6A4A08'; ctx.stroke();
  ctx.strokeStyle = 'rgba(90,60,0,0.7)'; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(cx - 62, cy - 16); ctx.lineTo(cx - 20, cy - 16); ctx.moveTo(cx - 62, cy + 16); ctx.lineTo(cx - 20, cy + 16); ctx.moveTo(cx + 20, cy - 16); ctx.lineTo(cx + 62, cy - 16); ctx.moveTo(cx + 20, cy + 16); ctx.lineTo(cx + 62, cy + 16);
  ctx.moveTo(cx - 20, cy - 50); ctx.lineTo(cx - 20, cy + 50); ctx.moveTo(cx + 20, cy - 50); ctx.lineTo(cx + 20, cy + 50); ctx.stroke();
  const ch = o.chip || 0;
  if (ch > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; blob(cx, cy, 200, COL.green, 0.55 * ch); blob(cx, cy, 70, '#FFFFFF', 0.4 * ch); ctx.restore(); }
  ctx.restore();
}
function cardChipPt(x, y, s, rot = 0) { const r = rot * Math.PI / 180; return [x + (CARD_CHIP[0] * Math.cos(r) - CARD_CHIP[1] * Math.sin(r)) * s, y + (CARD_CHIP[0] * Math.sin(r) + CARD_CHIP[1] * Math.cos(r)) * s]; }
// Card machine, front view (440 x 800 at s = 1); the tap zone is the screen (centre (0, -200)).
// o.screen: 'tap' | 'read' | 'ok' | 'pin' | 'no'; o.amount; o.coil 0..1 (x-ray of the reader coil under the screen); o.ripple 0..1 (field rings)
const TERM_TAP = [0, -200];
function payTerminal(x, y, s, t, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate((o.rot || 0) * Math.PI / 180); ctx.scale(s, s);
  ctx.save(); ctx.globalAlpha = 0.5; blob(14, 40, 520, '#000000', 0.6); ctx.restore();
  RR(-220, -400, 440, 800, 60); let g = ctx.createLinearGradient(-220, 0, 220, 0); g.addColorStop(0, '#2A2F3B'); g.addColorStop(0.5, '#3A4152'); g.addColorStop(1, '#1A1D25');
  ctx.fillStyle = g; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = '#5E667A'; ctx.stroke();
  RR(-185, -355, 370, 310, 28); ctx.fillStyle = '#061424'; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = '#0A0B10'; ctx.stroke();
  const sc = o.screen || 'tap', amt = o.amount || '450.00';
  ctx.save(); RR(-185, -355, 370, 310, 28); ctx.clip();
  if (sc === 'ok') { ctx.fillStyle = '#0E6B3A'; ctx.fillRect(-185, -355, 370, 310); txt('✓', 0, -230, 120, '#FFFFFF', { weight: 900 }); txt('APPROVED', 0, -110, 46, '#FFFFFF'); }
  else if (sc === 'no') { ctx.fillStyle = '#7A1020'; ctx.fillRect(-185, -355, 370, 310); txt('✕', 0, -230, 110, '#FFFFFF', { weight: 900 }); txt('DECLINED', 0, -110, 46, '#FFFFFF'); }
  else if (sc === 'idle') { txt('READY', 0, -290, 40, 'rgba(255,255,255,0.8)'); txt('- - -', 0, -190, 64, 'rgba(255,255,255,0.5)', { font: 'Plex', weight: 600 }); }
  else if (sc === 'pin') { txt('ENTER PIN', 0, -290, 40, '#FFFFFF'); const n = Math.floor(clamp(o.pinDots || 0) * 4 + 1e-6);
    for (let k = 0; k < 4; k++) { circ(-96 + k * 64, -190, 20); ctx.fillStyle = k < n ? '#FFFFFF' : 'rgba(255,255,255,0.18)'; ctx.fill(); } txt(amt, 0, -100, 40, COL.green, { font: 'Plex', weight: 600 }); }
  else {
    txt(sc === 'read' ? 'READING...' : 'TAP TO PAY', 0, -310, 36, '#FFFFFF');
    txt(amt, 0, -110, 52, COL.green, { font: 'Plex', weight: 600 });
    ctx.save(); ctx.translate(0, -210); ctx.strokeStyle = sc === 'read' ? COL.yellow : 'rgba(255,255,255,0.85)'; ctx.lineWidth = 7; ctx.lineCap = 'round';
    for (let k = 1; k <= 3; k++) { ctx.globalAlpha = sc === 'read' ? 0.4 + 0.6 * (0.5 + 0.5 * Math.sin(t * 9 - k)) : 0.85; ctx.beginPath(); ctx.arc(-40, 0, 22 * k, -0.7, 0.7); ctx.stroke(); }
    ctx.restore();
  }
  ctx.restore();
  const cl = o.coil || 0;
  if (cl > 0) {
    ctx.save(); ctx.globalAlpha = cl; ctx.lineJoin = 'round';
    for (let k = 0; k < 4; k++) { const m = 22 + k * 14; RR(-185 + m, -355 + m, 370 - 2 * m, 310 - 2 * m, 24); ctx.lineWidth = 7; ctx.strokeStyle = '#B8642A'; ctx.stroke(); ctx.lineWidth = 2.5; ctx.strokeStyle = '#FFD0A0'; ctx.stroke(); }
    if (o.current > 0) { ctx.globalCompositeOperation = 'lighter'; for (let k = 0; k < 4; k++) { const m = 22 + k * 14; for (let i = 0; i < 8; i++) { const [px, py] = rectPt(-185 + m, -355 + m, 370 - 2 * m, 310 - 2 * m, i / 8 + Math.sin(t * 12) * 0.03 + k * 0.05); blob(px, py, 22, COL.yellow, 0.7 * o.current); } } }
    ctx.restore();
  }
  // keypad
  const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '✕', '0', '✓'];
  keys.forEach((k, i) => { const kx = -130 + (i % 3) * 130, ky = 20 + Math.floor(i / 3) * 90; RR(kx - 52, ky - 34, 104, 68, 16);
    ctx.fillStyle = k === '✕' ? '#C0392B' : k === '✓' ? '#1E8E4E' : '#5E667A'; if (o.pressKey === i) ctx.fillStyle = '#FFFFFF'; ctx.fill(); txt(k, kx, ky + 2, 38, o.pressKey === i ? '#0A0A12' : '#FFFFFF', { weight: 800 }); });
  const rp = o.ripple || 0;
  if (rp > 0) {
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.lineWidth = 8;
    for (let k = 0; k < 4; k++) { const q = (t * 0.9 + k / 4) % 1; ctx.strokeStyle = rgba(FIELDC, 0.7 * rp * (1 - q)); circ(TERM_TAP[0], TERM_TAP[1], 120 + q * 300); ctx.stroke(); }
    ctx.restore();
  }
  ctx.restore();
}
// Magnetic field loops above a flat coil centred at (cx, cy) (side view): dashed half-ellipses whose arrows flip direction.
function fieldLoops(cx, cy, t, a, o = {}) {
  if (a <= 0) return;
  const n = o.n || 4, rx0 = o.rx || 70, ry0 = o.ry || 80, flip = o.flip === undefined ? 0.9 : o.flip;
  const dir = Math.sin(t * Math.PI * 2 / flip) >= 0 ? 1 : -1;
  ctx.save(); ctx.lineCap = 'round';
  for (let k = 1; k <= n; k++) {
    const rx = rx0 * k, ry = ry0 * k * (o.squash || 1);
    ctx.globalAlpha = a * (1 - k * 0.12); ctx.strokeStyle = FIELDC; ctx.lineWidth = 6; ctx.setLineDash([22, 16]); ctx.lineDashOffset = -dir * t * 90;
    ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, 0, Math.PI, Math.PI * 2); ctx.stroke();
    ctx.setLineDash([]); ctx.save(); ctx.translate(cx, cy - ry); ctx.rotate(dir > 0 ? 0 : Math.PI); ctx.fillStyle = FIELDC;
    ctx.beginPath(); ctx.moveTo(18, 0); ctx.lineTo(-14, -15); ctx.lineTo(-14, 15); ctx.closePath(); ctx.fill(); ctx.restore();
  }
  ctx.restore();
}
// Phone wallet screen for callPhone({content}). o.state: 'hold' | 'look' | 'done'; o.token (show the token under the card)
function walletScreen(o = {}) {
  return (w, h, t) => {
    let g = ctx.createLinearGradient(0, -h / 2, 0, h / 2); g.addColorStop(0, '#0E1530'); g.addColorStop(1, '#1A0E36'); ctx.fillStyle = g; ctx.fillRect(-w / 2, -h / 2, w, h);
    txt('WALLET', 0, -h / 2 + 120, 34, 'rgba(255,255,255,0.8)', { font: 'Plex', weight: 600 });
    bankCard(0, -h / 2 + 300, 0.46, t, { back: true, color: o.color });
    if (o.token) { txt('TOKEN', 0, -h / 2 + 470, 30, COL.yellow, { font: 'Plex', weight: 600 }); txt(o.tokenNum || '8402 •••• 0718', 0, -h / 2 + 515, 34, '#FFFFFF', { font: 'Plex', weight: 600 }); }
    const st = o.state || 'hold';
    if (st === 'look') { faceIdGlyph(0, 150, 1.2, o.scan || 0.5, COL.cyan); txt('UNLOCK TO PAY', 0, 290, 30, '#FFFFFF', { font: 'Plex', weight: 600 }); }
    else if (st === 'done') { circ(0, 170, 80); ctx.fillStyle = '#1E8E4E'; ctx.fill(); txt('✓', 0, 176, 90, '#FFFFFF'); txt('DONE', 0, 300, 40, '#FFFFFF'); }
    else { ctx.save(); ctx.translate(-30, 170); ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 7; ctx.lineCap = 'round'; for (let k = 1; k <= 3; k++) { ctx.globalAlpha = 0.4 + 0.6 * (0.5 + 0.5 * Math.sin(t * 6 - k)); ctx.beginPath(); ctx.arc(0, 0, 26 * k, -0.7, 0.7); ctx.stroke(); } ctx.restore();
      txt('HOLD NEAR READER', 0, 300, 30, '#FFFFFF', { font: 'Plex', weight: 600 }); }
  };
}
// Smartwatch, front view (about 300 x 760 at s = 1). o.screen: 'pay' | 'done' | 'clock'
function smartWatch(x, y, s, t, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate((o.rot || 0) * Math.PI / 180); ctx.scale(s, s);
  ctx.save(); ctx.globalAlpha = 0.5; blob(12, 36, 360, '#000000', 0.6); ctx.restore();
  [-1, 1].forEach(sd => { RR(-120, sd > 0 ? 150 : -390, 240, 240, 40); ctx.fillStyle = o.band || '#FF4FA8'; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(0,0,0,0.35)'; ctx.stroke(); });
  RR(150, -70, 26, 90, 10); ctx.fillStyle = '#9AA3B8'; ctx.fill();
  RR(-165, -200, 330, 400, 80); let g = ctx.createLinearGradient(-165, -200, 165, 200); g.addColorStop(0, '#5E667A'); g.addColorStop(0.5, '#2A2F3B'); g.addColorStop(1, '#14161D'); ctx.fillStyle = g; ctx.fill();
  ctx.lineWidth = 5; ctx.strokeStyle = '#8A93A8'; ctx.stroke();
  RR(-140, -175, 280, 350, 60); ctx.fillStyle = '#05060A'; ctx.fill();
  ctx.save(); RR(-140, -175, 280, 350, 60); ctx.clip();
  const sc = o.screen || 'pay';
  if (sc === 'clock') { txt('10:09', 0, 0, 90, '#FFFFFF', { weight: 600 }); }
  else if (sc === 'done') { circ(0, -10, 80); ctx.fillStyle = '#1E8E4E'; ctx.fill(); txt('✓', 0, -4, 90, '#FFFFFF'); txt('DONE', 0, 120, 40, '#FFFFFF'); }
  else { bankCard(0, -40, 0.28, t, { back: true, color: o.color }); txt('HOLD NEAR', 0, 90, 30, '#FFFFFF', { font: 'Plex', weight: 600 }); txt('READER', 0, 128, 30, '#FFFFFF', { font: 'Plex', weight: 600 }); }
  ctx.restore();
  ctx.restore();
}
// A paper ticket holding a one-time code (560 x 240 at s = 1). o.used 0..1 stamps it USED.
function codeTicket(x, y, s, t, code, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate((o.rot || 0) * Math.PI / 180); ctx.scale(s, s);
  ctx.save(); ctx.globalAlpha = 0.45; blob(10, 26, 360, '#000000', 0.6); ctx.restore();
  ctx.beginPath(); ctx.moveTo(-280, -120); ctx.lineTo(280, -120); ctx.lineTo(280, -30); ctx.arc(280, 0, 30, -Math.PI / 2, Math.PI / 2, true); ctx.lineTo(280, 120); ctx.lineTo(-280, 120); ctx.lineTo(-280, 30); ctx.arc(-280, 0, 30, Math.PI / 2, -Math.PI / 2, true); ctx.closePath();
  ctx.fillStyle = o.paper || '#FFF6DC'; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = '#B8A070'; ctx.stroke();
  ctx.save(); ctx.setLineDash([10, 10]); ctx.strokeStyle = '#C9B488'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-200, -100); ctx.lineTo(-200, 100); ctx.stroke(); ctx.restore();
  txt('ONE-TIME', -240, -40, 22, '#8A6A2A', { font: 'Plex', weight: 600, align: 'left' }); txt('CODE', -240, -10, 22, '#8A6A2A', { font: 'Plex', weight: 600, align: 'left' });
  txt(code, 45, 6, 72, '#2A2018', { font: 'Plex', weight: 600 });
  if (o.used > 0) stamp('USED', 40, 0, -12, COL.red, o.used, 96);
  ctx.restore();
}
// Side view of a card reader's flat coil (720 wide at s = 1) with its top surface at y = gy. o.current 0..1 lights the wires
// (the two sides of the loop light in turn: the current flips back and forth), o.field 0..1 draws the magnetic field above it.
function readerSide(cx, gy, t, o = {}) {
  RR(cx - 380, gy, 760, 150, 28); let g = ctx.createLinearGradient(0, gy, 0, gy + 150); g.addColorStop(0, '#3A4152'); g.addColorStop(1, '#1A1D25'); ctx.fillStyle = g; ctx.fill();
  ctx.lineWidth = 4; ctx.strokeStyle = '#5E667A'; ctx.stroke();
  RR(cx - 360, gy + 6, 720, 10, 5); ctx.fillStyle = 'rgba(255,255,255,0.18)'; ctx.fill();
  const cur = o.current || 0, ph = Math.sin(t * Math.PI * 2 / 0.6);
  for (let i = 0; i < 4; i++) [-1, 1].forEach(sd => {
    const x = cx + sd * (190 + i * 34), y = gy + 60;
    circ(x, y, 14); const gg = ctx.createRadialGradient(x - 4, y - 4, 2, x, y, 14); gg.addColorStop(0, '#FFD0A0'); gg.addColorStop(1, '#B8642A'); ctx.fillStyle = gg; ctx.fill();
    if (cur > 0) { const v = 0.5 + 0.5 * ph * sd; ctx.save(); ctx.globalCompositeOperation = 'lighter'; blob(x, y, 34, COL.yellow, 0.6 * cur * v); ctx.restore(); }
  });
  if (o.label !== false) txt(o.label || 'CARD MACHINE', cx, gy + 118, 34, 'rgba(255,255,255,0.75)', { font: 'Plex', weight: 600 });
  fieldLoops(cx, gy + 60, t, o.field || 0, { n: o.n || 4, rx: o.rx || 80, ry: o.ry || 95, flip: o.flip });
}
// Side view of a bank card (600 wide at s = 1), centre (cx, y). o.current 0..1 lights the antenna wires, o.chip 0..1 the chip.
function cardSide(cx, y, t, o = {}) {
  ctx.save(); ctx.translate(cx, y); ctx.rotate((o.rot || 0) * Math.PI / 180);
  RR(-300, -14, 600, 28, 10); let g = ctx.createLinearGradient(-300, 0, 300, 0); g.addColorStop(0, '#3D5BFF'); g.addColorStop(1, '#9B5CFF'); ctx.fillStyle = g; ctx.fill();
  ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(255,255,255,0.5)'; ctx.stroke();
  const cur = o.current || 0;
  for (let i = 0; i < 4; i++) [-1, 1].forEach(sd => { const x = sd * (270 - i * 16); circ(x, 0, 6); ctx.fillStyle = '#E8955A'; ctx.fill();
    if (cur > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; blob(x, 0, 26, COL.yellow, 0.6 * cur); ctx.restore(); } });
  RR(-200, -20, 90, 12, 4); g = ctx.createLinearGradient(-200, 0, -110, 0); g.addColorStop(0, '#FFF2B8'); g.addColorStop(1, '#9A7012'); ctx.fillStyle = g; ctx.fill();
  if (o.chip > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; blob(-155, -10, 110, COL.green, 0.6 * o.chip); ctx.restore(); }
  ctx.restore();
}

// ---------------- GPS (day 7 long video and its Shorts) ----------------
// The four satellites of a fix use GPS4 colours (cyan, pink, yellow, green); signals travel as pulses() in the satellite's colour.
const GPS4 = ['#3EE7FF', '#FF4FA8', '#FFD93D', '#5CFF8A'];
// GPS satellite (about 540 x 260 at s = 1): gold body, two solar wings, antennas pointing down at the Earth.
// o.rot (degrees), o.glow 0..1 (sending), o.color (glow colour), o.clock 0..1 shows a clock badge on the body.
function gpsSat(x, y, s, t, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate((o.rot || 0) * Math.PI / 180); ctx.scale(s, s);
  if (o.glow > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; blob(0, 60, 300, o.color || COL.cyan, 0.45 * o.glow); ctx.restore(); }
  [-1, 1].forEach(sd => {
    ctx.fillStyle = '#9AA3B8'; ctx.fillRect(sd > 0 ? 70 : -112, -7, 42, 14);
    const x0 = sd > 0 ? 110 : -270;
    RR(x0, -58, 160, 116, 8); let g = ctx.createLinearGradient(x0, -58, x0 + 160, 58); g.addColorStop(0, '#1C3C9A'); g.addColorStop(1, '#3D7BFF');
    ctx.fillStyle = g; ctx.fill(); ctx.strokeStyle = '#B8C6E8'; ctx.lineWidth = 3; ctx.stroke();
    ctx.strokeStyle = 'rgba(200,215,255,0.5)'; ctx.lineWidth = 2;
    for (let k = 1; k < 4; k++) { ctx.beginPath(); ctx.moveTo(x0 + k * 40, -58); ctx.lineTo(x0 + k * 40, 58); ctx.stroke(); }
    ctx.beginPath(); ctx.moveTo(x0, 0); ctx.lineTo(x0 + 160, 0); ctx.stroke();
  });
  RR(-70, -82, 140, 164, 14); let g = ctx.createLinearGradient(-70, -82, 70, 82); g.addColorStop(0, '#FFE9A0'); g.addColorStop(0.5, '#E8B84A'); g.addColorStop(1, '#9A7012');
  ctx.fillStyle = g; ctx.fill(); ctx.strokeStyle = '#6A4A08'; ctx.lineWidth = 4; ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-50, -62); ctx.lineTo(10, 62); ctx.moveTo(0, -72); ctx.lineTo(52, 32); ctx.stroke();
  RR(-52, 82, 104, 26, 6); ctx.fillStyle = '#D9DFE9'; ctx.fill();
  for (let k = 0; k < 4; k++) { RR(-46 + k * 24, 106, 16, 32, 5); ctx.fillStyle = '#C9D0DC'; ctx.fill(); }
  const ck = o.clock || 0;
  if (ck > 0) { ctx.save(); ctx.globalAlpha = clamp(ck); circ(0, 0, 50); ctx.fillStyle = '#FFFFFF'; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = COL.pink; ctx.stroke();
    ctx.strokeStyle = '#0A0A12'; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -32); ctx.stroke();
    ctx.save(); ctx.rotate(t * 6); ctx.strokeStyle = COL.red; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(0, 6); ctx.lineTo(0, -40); ctx.stroke(); ctx.restore(); ctx.restore(); }
  ctx.restore();
}
// Stylised Earth (orthographic globe) of radius r. o.spin (radians) turns it; default turns slowly with t.
const GPS_LAND = [[-0.6, 0.55, 0.5, 0.32], [0.35, 0.3, 0.42, 0.3], [0.75, -0.25, 0.32, 0.45], [-1.45, -0.3, 0.42, 0.5], [2.2, 0.45, 0.62, 0.33],
  [2.65, -0.45, 0.32, 0.22], [-2.3, 0.65, 0.42, 0.25], [1.6, 0.95, 0.9, 0.12], [-0.2, -1.2, 1.4, 0.12]];
function gpsEarth(x, y, r, t, o = {}) {
  const spin = o.spin === undefined ? t * 0.12 : o.spin;
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; blob(x, y, r * 1.45, '#3D7BFF', 0.32); ctx.restore();
  circ(x, y, r); let g = ctx.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.1, x, y, r); g.addColorStop(0, '#5FB0FF'); g.addColorStop(0.7, '#1A5FC4'); g.addColorStop(1, '#0B2E6B');
  ctx.fillStyle = g; ctx.fill();
  ctx.save(); circ(x, y, r); ctx.clip();
  GPS_LAND.forEach(([lon, lat, hw, hh]) => {
    const L = lon + spin, cz = Math.cos(lat) * Math.cos(L);
    if (cz < -0.15) return;
    const px = x + r * Math.cos(lat) * Math.sin(L), py = y - r * Math.sin(lat);
    ctx.beginPath(); ctx.ellipse(px, py, Math.max(4, r * hw * Math.max(0.12, Math.cos(L))), r * hh * Math.max(0.3, Math.cos(lat)), 0, 0, Math.PI * 2);
    ctx.fillStyle = '#3FBF6A'; ctx.fill();
  });
  g = ctx.createLinearGradient(x - r, y - r, x + r, y + r); g.addColorStop(0.4, 'rgba(0,0,25,0)'); g.addColorStop(1, 'rgba(0,0,25,0.6)'); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, 2 * r, 2 * r);
  ctx.restore();
  circ(x, y, r); ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(160,210,255,0.6)'; ctx.stroke();
}
// point on a tilted orbit ellipse; [x, y, depth] with depth > 0 = in front of the Earth
function gpsOrbitPt(cx, cy, rx, ry, tilt, u) { const x = rx * Math.cos(u), y = ry * Math.sin(u), c = Math.cos(tilt), s = Math.sin(tilt); return [cx + x * c - y * s, cy + x * s + y * c, Math.sin(u)]; }
function gpsOrbitPath(cx, cy, rx, ry, tilt, a = 0.25, color = '#FFFFFF') { if (a <= 0) return; ctx.save(); ctx.lineWidth = 3; ctx.setLineDash([10, 14]); ctx.strokeStyle = rgba(color, a); ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, tilt, 0, Math.PI * 2); ctx.stroke(); ctx.restore(); }
// radio arcs leaving (x, y) towards angle ang, moving outwards
function gpsArcs(x, y, ang, t, color, a, o = {}) {
  if (a <= 0) return;
  const n = o.n || 4, reach = o.reach || 260, spread = o.spread || 0.55, sp = o.speed || 0.9;
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.lineCap = 'round';
  for (let k = 0; k < n; k++) { const q = (t * sp + k / n) % 1, r = 40 + q * reach;
    ctx.strokeStyle = rgba(color, a * (1 - q) * 0.9); ctx.lineWidth = o.width || 9; ctx.beginPath(); ctx.arc(x, y, r, ang - spread, ang + spread); ctx.stroke(); }
  ctx.restore();
}
// Digital clock readout (660 x 160 at s = 1): 12:00:SS.nnnnnnnnn. o.time (seconds), o.text overrides, o.label above, o.color.
function gpsClock(x, y, s, t, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  RR(-330, -80, 660, 160, 28); ctx.fillStyle = 'rgba(0,0,0,0.8)'; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = o.color || COL.pink; ctx.stroke();
  const sec = o.time === undefined ? t : o.time, whole = Math.floor(sec), frac = sec - whole;
  // tenths follow the time; the tiny digits flicker every frame like a real fast counter
  const str = '12:00:' + String(whole % 60).padStart(2, '0') + '.' + String(Math.floor(frac * 10)) + String(Math.floor(hash(Math.floor(t * 30) * 1.37 + 5) * 1e8)).padStart(8, '0');
  txt(o.text || str, 0, 6, o.size || 50, o.color || COL.pink, { font: 'Plex', weight: 600 });
  if (o.label) txt(o.label, 0, -118, 40, '#FFFFFF', { font: 'Plex', weight: 600, stroke: 8 });
  ctx.restore();
}
// Mobile phone tower, base at (x, y), about 700 tall at s = 1. o.waves 0..1 sends arcs left and right.
function cellTower(x, y, s, t, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.strokeStyle = '#C9D0DC'; ctx.lineWidth = 9; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-95, 0); ctx.lineTo(-20, -600); ctx.moveTo(95, 0); ctx.lineTo(20, -600); ctx.stroke();
  ctx.lineWidth = 4; for (let k = 0; k < 6; k++) { const y0 = -k * 100, y1 = -(k + 1) * 100, w0 = 95 - k * 12.5, w1 = 95 - (k + 1) * 12.5;
    ctx.beginPath(); ctx.moveTo(-w0, y0); ctx.lineTo(w1, y1); ctx.moveTo(w0, y0); ctx.lineTo(-w1, y1); ctx.stroke(); }
  [-1, 0, 1].forEach(k => { RR(k * 44 - 15, -700, 30, 120, 8); ctx.fillStyle = '#F4F6FA'; ctx.fill(); ctx.strokeStyle = '#8A93A8'; ctx.lineWidth = 3; ctx.stroke(); });
  circ(0, -720, 12); ctx.fillStyle = (Math.floor(t * 2) % 2) ? COL.red : '#6A1A1A'; ctx.fill();
  ctx.restore();
  if (o.waves > 0) { gpsArcs(x - 60 * s, y - 640 * s, Math.PI, t, o.color || COL.orange, o.waves, { reach: o.reach || 260 }); gpsArcs(x + 60 * s, y - 640 * s, 0, t + 0.4, o.color || COL.orange, o.waves, { reach: o.reach || 260 }); }
}
// Wi-Fi router (about 440 x 330 at s = 1). glow 0..1
function wifiRouter(x, y, s, t, glow = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.save(); ctx.globalAlpha = 0.45; blob(10, 50, 300, '#000000', 0.6); ctx.restore();
  [-1, 1].forEach(sd => { ctx.save(); ctx.translate(sd * 140, -40); ctx.rotate(sd * 0.22); RR(-14, -190, 28, 200, 14); ctx.fillStyle = '#2A2F3B'; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = '#5E667A'; ctx.stroke(); ctx.restore(); });
  RR(-210, -60, 420, 130, 34); let g = ctx.createLinearGradient(0, -60, 0, 70); g.addColorStop(0, '#4A5266'); g.addColorStop(1, '#1A1D25'); ctx.fillStyle = g; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = '#6E778C'; ctx.stroke();
  for (let k = 0; k < 4; k++) { const on = (Math.floor(t * 6 + k * 1.7) % 3) !== 0; circ(-120 + k * 50, 10, 10); ctx.fillStyle = on ? COL.green : '#1E4A2A'; ctx.fill(); }
  txt('Wi-Fi', 130, 10, 34, '#FFFFFF', { font: 'Plex', weight: 600 });
  if (glow > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; blob(0, 0, 260, COL.yellow, 0.4 * glow); ctx.restore(); }
  ctx.restore();
}
// A row of city buildings standing on the line y (full width). o.dim 0..1 darkens the windows.
function citySkyline(y, t, o = {}) {
  const B = [[70, 430], [205, 640], [335, 520], [470, 780], [615, 560], [750, 700], [890, 470], [1020, 600]];
  B.forEach(([bx, bh], i) => { const bw = 128; RR(bx - bw / 2, y - bh, bw, bh + 40, 8); ctx.fillStyle = ['#2A2F4B', '#343A5C', '#22263E'][i % 3]; ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.12)'; ctx.lineWidth = 3; ctx.stroke();
    ctx.fillStyle = rgba('#FFD93D', 0.55 * (1 - (o.dim || 0)));
    for (let wy = y - bh + 30; wy < y - 30; wy += 46) for (let wx = bx - bw / 2 + 18; wx < bx + bw / 2 - 18; wx += 34) if (hash(wx * 7.1 + wy * 0.37) > 0.42) ctx.fillRect(wx, wy, 16, 22); });
}
