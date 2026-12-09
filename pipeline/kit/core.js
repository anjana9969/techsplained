const cv = document.getElementById('c'), ctx = cv.getContext('2d');
const W = 1080, H = 1920;
const COL = { cyan: '#3EE7FF', pink: '#FF4FA8', yellow: '#FFD93D', green: '#5CFF8A', orange: '#FF9A3D', red: '#FF3B3B',
  purple: '#9B5CFF', blue: '#3D7BFF', white: '#FFFFFF', magenta: '#FF3DF0' };
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const lerp = (a, b, p) => a + (b - a) * p;
const prog = (t, a, b) => clamp((t - a) / (b - a));
const eo = p => 1 - Math.pow(1 - p, 3);
const eio = p => p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
const eob = p => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(p - 1, 3) + c1 * Math.pow(p - 1, 2); };
const hash = n => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
function rgba(hex, a) { const h = hex.replace('#', ''); const n = parseInt(h, 16); return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`; }
function RR(x, y, w, h, r) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); }
function circ(x, y, r) { ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); }

function wt(beat, word, nth = 0) {
  word = word.toLowerCase();
  let n = 0;
  for (const s of TL.sentences) {
    if (s.beat !== beat) continue;
    for (const w of s.words) {
      if (w.w.replace(/[.,!?“”]/g, '').toLowerCase() === word.toLowerCase()) { if (n === nth) return w.s; n++; }
    }
  }
  console.error('missing word', beat, word);
  return 0;
}
const B = TL.beats;

// ---------------- background helpers ----------------
function bg(top, bot) { const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, top); g.addColorStop(1, bot); ctx.fillStyle = g; ctx.fillRect(-200, -200, W + 400, H + 400); }
function blob(x, y, r, color, a) { const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, rgba(color, a)); g.addColorStop(1, rgba(color, 0)); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, 2 * r, 2 * r); }
function bokeh(t, colors, n, seed) {
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < n; i++) {
    const h1 = hash(seed + i), h2 = hash(seed + i * 3.1), h3 = hash(seed + i * 7.7);
    const x = (h1 * W + Math.sin(t * 0.3 + i) * 30), y = ((h2 * H) - t * (10 + h3 * 25) + H * 10) % H;
    const r = 8 + h3 * 34, c = colors[i % colors.length];
    blob(x, y, r * 2.2, c, 0.10 + 0.08 * Math.sin(t * 1.3 + i));
  }
  ctx.restore();
}
function grid(color, a, step = 90, t = 0) {
  ctx.save(); ctx.strokeStyle = rgba(color, a); ctx.lineWidth = 2;
  const off = (t * 20) % step;
  for (let x = -step; x < W + step; x += step) { ctx.beginPath(); ctx.moveTo(x + off, 0); ctx.lineTo(x + off, H); ctx.stroke(); }
  for (let y = -step; y < H + step; y += step) { ctx.beginPath(); ctx.moveTo(0, y + off); ctx.lineTo(W, y + off); ctx.stroke(); }
  ctx.restore();
}
function rays(cx, cy, t, color, a, n = 14) {
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.translate(cx, cy); ctx.rotate(t * 0.15);
  for (let i = 0; i < n; i++) {
    ctx.rotate(Math.PI * 2 / n);
    const g = ctx.createLinearGradient(0, 0, 0, -1300); g.addColorStop(0, rgba(color, a)); g.addColorStop(1, rgba(color, 0));
    ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-90, -1300); ctx.lineTo(90, -1300); ctx.closePath(); ctx.fill();
  }
  ctx.restore();
}

// ---------------- text, stickers, annotations ----------------
function txt(s, x, y, size, color, o = {}) {
  ctx.save(); ctx.font = `${o.weight || 900} ${size}px ${o.font || 'Mont'}`; ctx.textAlign = o.align || 'center'; ctx.textBaseline = 'middle';
  if (o.stroke) { ctx.lineJoin = 'round'; ctx.lineWidth = o.stroke; ctx.strokeStyle = o.strokeColor || '#000'; ctx.strokeText(s, x, y); }
  ctx.fillStyle = color; ctx.fillText(s, x, y); ctx.restore();
}
function emoji(ch, x, y, size, p, rot = 0) {
  if (p <= 0) return;
  const s = eob(clamp(p));
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot * Math.PI / 180 + Math.sin(p * 9) * 0.04); ctx.scale(s, s);
  ctx.font = `${size}px "Noto Color Emoji"`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(ch, 0, 0); ctx.restore();
}
function sticker(text, x, y, rot, bgc, fg, p, size = 54, emo = '') {
  if (p <= 0) return;
  const s = eob(clamp(p));
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot * Math.PI / 180); ctx.scale(s, s);
  ctx.font = `900 ${size}px Mont`; const tw0 = ctx.measureText(text).width;
  const w = tw0 + (emo ? size * 1.3 : 0) + 70, h = size * 1.75;
  RR(-w / 2 + 8, -h / 2 + 10, w, h, 22); ctx.fillStyle = 'rgba(0,0,0,0.55)'; ctx.fill();
  RR(-w / 2, -h / 2, w, h, 22); ctx.fillStyle = bgc; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = '#000'; ctx.stroke();
  ctx.fillStyle = fg; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText(text, -w / 2 + 35, 4);
  if (emo) { ctx.font = `${Math.round(size * 0.95)}px "Noto Color Emoji"`; ctx.fillText(emo, -w / 2 + 35 + tw0 + size * 0.25, 4); }
  ctx.restore();
}
function stamp(text, x, y, rot, color, p, size = 92, fade = 1) {
  if (p <= 0 || fade <= 0) return;
  const s = lerp(1.7, 1, eo(clamp(p * 1.6))), a = clamp(p * 3) * fade;
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot * Math.PI / 180); ctx.scale(s, s); ctx.globalAlpha = a;
  ctx.font = `900 ${size}px Mont`; const w = ctx.measureText(text).width + 60, h = size * 1.45;
  RR(-w / 2, -h / 2, w, h, 18); ctx.lineWidth = 10; ctx.strokeStyle = color; ctx.stroke();
  ctx.fillStyle = rgba(color, 0.16); ctx.fill();
  ctx.fillStyle = color; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, 0, 6);
  ctx.restore();
}
function circleAnno(x, y, rx, ry, p, color = COL.red) {
  if (p <= 0) return;
  ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = 11; ctx.lineCap = 'round';
  ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 12;
  ctx.beginPath();
  const end = Math.PI * 2.15 * eo(clamp(p));
  for (let a = 0; a <= end; a += 0.05) {
    const wob = 1 + 0.04 * Math.sin(a * 3 + 1);
    const px = x + Math.cos(a - 1.2) * rx * wob, py = y + Math.sin(a - 1.2) * ry * wob;
    if (a === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.stroke(); ctx.restore();
}
function arrowAnno(x1, y1, x2, y2, p, color = COL.red) {
  if (p <= 0) return;
  const q = eo(clamp(p)), ex = lerp(x1, x2, q), ey = lerp(y1, y2, q), ang = Math.atan2(y2 - y1, x2 - x1);
  ctx.save(); ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineWidth = 16; ctx.lineCap = 'round';
  ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 12;
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(ex - Math.cos(ang) * 30, ey - Math.sin(ang) * 30); ctx.stroke();
  ctx.translate(ex, ey); ctx.rotate(ang); ctx.beginPath(); ctx.moveTo(14, 0); ctx.lineTo(-46, -36); ctx.lineTo(-46, 36); ctx.closePath(); ctx.fill();
  ctx.restore();
}
function label(text, ax, ay, lx, ly, p, color = '#FFFFFF', align = 'left') {
  if (p <= 0) return;
  const q = eo(clamp(p * 1.5)), tp = clamp((p - 0.3) / 0.7);
  ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = 4; ctx.globalAlpha = 0.95;
  circ(ax, ay, 9); ctx.fillStyle = color; ctx.fill();
  ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(lerp(ax, lx, q), lerp(ay, ly, q)); ctx.stroke();
  ctx.font = '600 46px Plex'; const w = ctx.measureText(text).width;
  const bx = align === 'left' ? lx : lx - w - 40;
  ctx.globalAlpha = tp;
  RR(bx, ly - 40, w + 40, 78, 14); ctx.fillStyle = 'rgba(0,0,0,0.75)'; ctx.fill(); ctx.lineWidth = 3; ctx.stroke();
  ctx.fillStyle = color; ctx.textBaseline = 'middle'; ctx.textAlign = 'left'; ctx.fillText(text, bx + 20, ly + 1);
  ctx.restore();
}
function confetti(x, y, t0, t, n = 60) {
  const dt = t - t0; if (dt < 0 || dt > 2.2) return;
  const cols = [COL.yellow, COL.pink, COL.cyan, COL.green, COL.orange, COL.purple];
  ctx.save();
  for (let i = 0; i < n; i++) {
    const a = hash(i + 3) * Math.PI * 2, sp = 500 + hash(i * 7 + 1) * 900;
    const px = x + Math.cos(a) * sp * dt, py = y + Math.sin(a) * sp * dt * 0.8 + 900 * dt * dt;
    ctx.save(); ctx.translate(px, py); ctx.rotate(dt * 8 + i); ctx.globalAlpha = clamp(1.6 - dt);
    ctx.fillStyle = cols[i % cols.length]; ctx.fillRect(-9, -5, 18, 10); ctx.restore();
  }
  ctx.restore();
}
function sparks(x, y, t0, t, color, n = 18) {
  const dt = t - t0; if (dt < 0 || dt > 0.9) return;
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = color; ctx.lineCap = 'round';
  for (let i = 0; i < n; i++) {
    const a = hash(i + 11) * Math.PI * 2, sp = 300 + hash(i * 5) * 600, d = sp * dt;
    ctx.globalAlpha = clamp(1 - dt / 0.9); ctx.lineWidth = 6;
    ctx.beginPath(); ctx.moveTo(x + Math.cos(a) * d * 0.6, y + Math.sin(a) * d * 0.6); ctx.lineTo(x + Math.cos(a) * d, y + Math.sin(a) * d); ctx.stroke();
  }
  ctx.restore();
}
function bubble(text, x, y, color, p, tailDir = 1) {
  if (p <= 0) return;
  const s = eob(clamp(p));
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.font = '900 50px Mont'; const w = ctx.measureText(text).width + 70, h = 100;
  ctx.fillStyle = 'rgba(0,0,0,0.5)'; RR(-w / 2 + 8, -h / 2 + 10, w, h, 50); ctx.fill();
  ctx.fillStyle = color; RR(-w / 2, -h / 2, w, h, 50); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-20 * tailDir, h / 2 - 4); ctx.lineTo(10 * tailDir, h / 2 + 38); ctx.lineTo(26 * tailDir, h / 2 - 4); ctx.fill();
  ctx.lineWidth = 5; ctx.strokeStyle = '#000'; RR(-w / 2, -h / 2, w, h, 50); ctx.stroke();
  ctx.fillStyle = '#0A0A12'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, 0, 4);
  ctx.restore();
}

// ---------------- light, pulses ----------------
function glowDot(x, y, r, color, a) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; blob(x, y, r, color, a); ctx.restore(); }
function pulses(x1, y1, x2, y2, t, o = {}) {
  const { speed = 700, pattern = [18, 18, 60, 18, 60, 60, 18], gap = 30, stop = 1.01, alpha = 1, color = COL.cyan, width = 13 } = o;
  const L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L;
  const unit = pattern.reduce((a, b) => a + b + gap, 0) + 70, off = (t * speed) % unit;
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.lineCap = 'round';
  for (let rep = -1; rep < L / unit + 2; rep++) {
    let pos = rep * unit + off;
    for (const seg of pattern) {
      const a = clamp(pos, 0, L * stop), b = clamp(pos + seg, 0, L * stop); pos += seg + gap;
      if (b - a < 2) continue;
      const mid = (a + b) / 2 / L, fade = Math.min(1, mid * 6, (stop - mid) * 10) * alpha;
      if (fade <= 0) continue;
      const ax = x1 + ux * a, ay = y1 + uy * a, bx = x1 + ux * b, by = y1 + uy * b;
      ctx.globalAlpha = fade * 0.35; ctx.strokeStyle = color; ctx.lineWidth = width * 3;
      ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(bx, by); ctx.stroke();
      ctx.globalAlpha = fade; ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = width * 0.6;
      ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(bx, by); ctx.stroke();
      ctx.strokeStyle = color; ctx.lineWidth = width; ctx.globalAlpha = fade * 0.8;
      ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(bx, by); ctx.stroke();
    }
  }
  ctx.restore();
}
function beam(x1, y1, x2, y2, a, color = COL.magenta) {
  if (a <= 0) return;
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.lineCap = 'round';
  [[60, 0.12], [30, 0.3], [12, 0.9]].forEach(([w, al]) => { ctx.globalAlpha = al * a; ctx.strokeStyle = w === 12 ? '#FFE6FF' : color; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); });
  ctx.restore();
}


// ---------------- captions ----------------
function captions(t) {
  const cap = document.getElementById('cap');
  let page = null;
  for (const p of TL.pages) { if (t >= p.start - 0.03 && t < p.end) page = p; }
  if (!page) { cap.innerHTML = ''; return; }
  const s = TL.sentences[page.sent];
  let html = '';
  page.words.forEach(wi => {
    const w = s.words[wi];
    if (t < w.s - 0.03) return;
    const a = clamp((t - w.s + 0.03) / 0.13), sc = 1.12 - 0.12 * eo(a);
    const cls = 'w' + (w.key && w.col ? ' ' + w.col : '');
    html += `<span class="${cls}" style="transform: scale(${sc.toFixed(3)}) rotate(${(w.key ? -2 : 0)}deg)">${w.w}</span>`;
  });
  cap.innerHTML = html;
}

// grain
const grain = document.createElement('canvas'); grain.width = grain.height = 256;
(() => { const g = grain.getContext('2d'), im = g.createImageData(256, 256); for (let i = 0; i < im.data.length; i += 4) { const v = Math.floor(hash(i * 0.37) * 255); im.data[i] = im.data[i + 1] = im.data[i + 2] = v; im.data[i + 3] = 255; } g.putImageData(im, 0, 0); })();


// ---------------- generic render loop ----------------
// Each Short's scenes.js defines: SC (array of scene functions (lt, t)), and optionally
//   CUTS(idx) -> extra sub-cut times inside scene idx, IMPACTS() -> [[time, amplitude], ...]
const shakes = [];
let _impacts = null;
function render(t) {
  let idx = B.findIndex(b => t >= b.scene_start && t < b.scene_end);
  if (idx < 0) idx = t < 0 ? 0 : B.length - 1;
  const b = B[idx], lt = t - b.scene_start, d = b.scene_end - b.scene_start;
  const cuts = [b.scene_start].concat(typeof CUTS === 'function' ? CUTS(idx) : []);
  let lastCut = cuts[0]; for (const c of cuts) if (t >= c) lastCut = c;
  const since = t - lastCut;
  const punch = idx === 0 && lastCut === 0 ? 0 : clamp(1 - since / 0.26);
  const z = (1 + 0.035 * clamp(lt / d)) * (1 + 0.12 * eo(punch) * punch);
  let sx = 0, sy = 0;
  if (_impacts === null) _impacts = typeof IMPACTS === 'function' ? IMPACTS() : [];
  for (const [ti, amp] of _impacts) { const dt = t - ti; if (dt > 0 && dt < 0.4) { const k = amp * Math.exp(-dt * 9); sx += Math.sin(dt * 90) * k; sy += Math.cos(dt * 77) * k; } }
  if (since < 0.15 && punch > 0) { sx += Math.sin(t * 120) * 8 * (1 - since / 0.15); }
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; ctx.filter = 'none';
  ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
  ctx.save(); ctx.translate(W / 2 + sx, H / 2 + sy); ctx.scale(z, z); ctx.translate(-W / 2, -H / 2);
  SC[idx](lt, t);
  ctx.restore();
  let g = ctx.createRadialGradient(W / 2, H * 0.55, H * 0.3, W / 2, H * 0.55, H * 0.85); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,0.6)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.save(); ctx.globalCompositeOperation = 'screen'; blob(W * (0.1 + 0.08 * Math.sin(t * 0.4)), H * 0.1, 600, '#FF6A3D', 0.12); ctx.restore();
  ctx.save(); ctx.globalAlpha = 0.05; ctx.globalCompositeOperation = 'overlay'; const ox = Math.floor(hash(Math.floor(t * 30)) * 256), oy = Math.floor(hash(Math.floor(t * 30) + 9) * 256);
  for (let x = -ox; x < W; x += 256) for (let y = -oy; y < H; y += 256) ctx.drawImage(grain, x, y); ctx.restore();
  if (punch > 0) { ctx.fillStyle = `rgba(255,255,255,${0.3 * punch * punch})`; ctx.fillRect(0, 0, W, H); }
  const pg = ctx.createLinearGradient(0, 0, W, 0); pg.addColorStop(0, COL.cyan); pg.addColorStop(0.5, COL.pink); pg.addColorStop(1, COL.yellow);
  if (!/noprogress/.test(location.search)) { ctx.fillStyle = 'rgba(255,255,255,0.15)'; ctx.fillRect(0, 0, W, 12); ctx.fillStyle = pg; ctx.fillRect(0, 0, W * clamp(t / TL.duration), 12); }
  captions(t);
  return idx;
}
window.render = render;
window.addEventListener('load', () => {
  Promise.all([document.fonts.load('900 60px Mont'), document.fonts.load('600 30px Plex'), document.fonts.load('60px "Noto Color Emoji"')]).then(() => { window.READY = true; render(0); });
});
