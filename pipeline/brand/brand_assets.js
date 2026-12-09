// Brand pictures drawn with the same kit as the videos. Each function sizes the canvas, draws, and returns a PNG data URL.
function sizeTo(w, h) { cv.width = w; cv.height = h; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, w, h); }
// the videos' backdrop at any size: dark gradient, two coloured glows, bokeh, faint circuit traces, vignette
function brandBg(w, h, o) {
  const { top = '#2A0B4F', bot = '#07030F', c1 = '#FF2DAA', c2 = '#3D5BFF', seed = 3, dots = 26, traces = 18 } = o || {};
  let g = ctx.createLinearGradient(0, 0, 0, h); g.addColorStop(0, top); g.addColorStop(1, bot); ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  blob(w * 0.8, h * 0.25, Math.max(w, h) * 0.42, c1, 0.26); blob(w * 0.18, h * 0.9, Math.max(w, h) * 0.45, c2, 0.26);
  ctx.restore();
  // circuit traces: right-angle paths with a node at each end
  ctx.save(); ctx.lineWidth = Math.max(2, w / 900); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  for (let i = 0; i < traces; i++) {
    let x = hash(seed * 13 + i) * w, y = hash(seed * 29 + i * 1.7) * h;
    const col = i % 3 === 0 ? '#FFD678' : '#3EE7FF';
    ctx.strokeStyle = rgba(col, 0.10); ctx.fillStyle = rgba(col, 0.16);
    circ(x, y, ctx.lineWidth * 2.2); ctx.fill();
    ctx.beginPath(); ctx.moveTo(x, y);
    for (let k = 0; k < 4; k++) {
      const L = (0.04 + 0.08 * hash(seed + i * 7 + k)) * w;
      if (k % 2 === 0) x += (hash(i * 3 + k) < 0.5 ? -1 : 1) * L; else y += (hash(i * 5 + k) < 0.5 ? -1 : 1) * L * 0.6;
      ctx.lineTo(x, y);
    }
    ctx.stroke(); circ(x, y, ctx.lineWidth * 2.2); ctx.fill();
  }
  ctx.restore();
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < dots; i++) {
    const x = hash(seed + i) * w, y = hash(seed + i * 3.1) * h, r = (8 + hash(seed + i * 7.7) * 34) * (w / 1080) * 0.8;
    blob(x, y, r * 2.2, i % 2 ? c1 : c2, 0.10 + 0.08 * hash(i * 9.3));
  }
  ctx.restore();
  g = ctx.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.3, w / 2, h / 2, Math.max(w, h) * 0.75);
  g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,0.55)'); ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
}
window.ASSETS = {
  bannerBg() { sizeTo(2560, 1440); brandBg(2560, 1440, { seed: 7, dots: 34, traces: 26 }); return cv.toDataURL('image/jpeg', 0.93); },
  avatarBg() { sizeTo(800, 800); brandBg(800, 800, { seed: 11, dots: 10, traces: 7, c1: '#FF2DAA', c2: '#3D5BFF' }); return cv.toDataURL('image/png'); },
  phone() {
    sizeTo(900, 1300);
    xrayPhone(450, 640, 1.0, 1.7, { open: 1, rot: -12, lit: { face: 1, light: 1, prox: 1, motion: 1, compass: 1, baro: 1, gps: 1 } });
    return cv.toDataURL('image/png');
  },
  remote() {
    sizeTo(1000, 1500);
    const o = { x: 640, y: 900, s: 1.0, rot: -35, t: 1.2, led: 1 };
    const [tx, ty] = remoteTip(o);
    const a = o.rot * Math.PI / 180, dx = Math.sin(a), dy = -Math.cos(a);
    photonPath([[tx, ty], [tx + dx * 620, ty + dy * 620]], 1.35, { color: COL.magenta, r: 15, spacing: 64, speed: 900 });
    glowDot(tx, ty, 150, COL.magenta, 0.6);
    remote(o);
    glowDot(tx, ty, 60, '#FFFFFF', 0.35);
    return cv.toDataURL('image/png');
  },
};
