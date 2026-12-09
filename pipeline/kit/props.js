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
