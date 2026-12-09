// Shared props and scenes used across Shorts.

// ---------------- light travelling along a path ----------------
function photonPath(pts, t, o = {}) {
  const { speed = 900, spacing = 70, reach = 1, alpha = 1, color = COL.magenta, r = 13, from = 0 } = o;
  if (alpha <= 0 || reach <= 0) return;
  const segs = []; let total = 0;
  for (let i = 0; i < pts.length - 1; i++) { const L = Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]); segs.push([pts[i], pts[i + 1], total, L]); total += L; }
  const at = d => { for (const [a, b, s0, L] of segs) if (d <= s0 + L + 1e-6) { const q = (d - s0) / L; return [lerp(a[0], b[0], q), lerp(a[1], b[1], q)]; } const l = segs[segs.length - 1]; return l[1]; };
  const lim = total * reach;
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  // faint beam
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.strokeStyle = rgba(color, 0.22 * alpha); ctx.lineWidth = r * 2.6;
  ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]);
  let acc = 0;
  for (const [a, b, s0, L] of segs) { if (s0 >= lim) break; const q = Math.min(1, (lim - s0) / L); ctx.lineTo(lerp(a[0], b[0], q), lerp(a[1], b[1], q)); }
  ctx.stroke();
  const off = (t * speed) % spacing;
  for (let d = off + from; d < lim; d += spacing) {
    const [px, py] = at(d), fade = Math.min(1, d / 60, (lim - d) / 60 + 0.2) * alpha;
    blob(px, py, r * 3.2, color, 0.55 * fade);
    circ(px, py, r * 0.55); ctx.fillStyle = rgba('#FFFFFF', 0.95 * fade); ctx.fill();
  }
  ctx.restore();
}

// ---------------- people ----------------
const SKIN = { base: '#C98B62', shade: '#9E6644', light: '#E6AE86', blush: '#FF6F8E', lip: '#8A3B3B' };
function face(o) {
  const { x, y, s = 1, t = 0, look = 0, lookY = 0, mouth = 'smile', shirt = '#3EE7FF', hair = '#1B1024', surprise = 0 } = o;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  // torso + neck
  let g = ctx.createLinearGradient(0, 300, 0, 900); g.addColorStop(0, shirt); g.addColorStop(1, rgba(shirt, 0.35));
  ctx.beginPath(); ctx.moveTo(-420, 900); ctx.quadraticCurveTo(-400, 360, -110, 330); ctx.lineTo(110, 330); ctx.quadraticCurveTo(400, 360, 420, 900); ctx.closePath(); ctx.fillStyle = g; ctx.fill();
  ctx.fillStyle = SKIN.shade; RR(-78, 180, 156, 170, 50); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-110, 330); ctx.quadraticCurveTo(0, 420, 110, 330); ctx.lineWidth = 14; ctx.strokeStyle = rgba('#000000', 0.25); ctx.stroke();
  // ears
  [[-1], [1]].forEach(([sd]) => {
    ctx.save(); ctx.translate(sd * 228, 30);
    ctx.beginPath(); ctx.ellipse(0, 0, 48, 78, sd * 0.12, 0, Math.PI * 2); ctx.fillStyle = SKIN.base; ctx.fill();
    ctx.beginPath(); ctx.ellipse(sd * 6, 2, 26, 50, sd * 0.12, 0, Math.PI * 2); ctx.fillStyle = SKIN.shade; ctx.fill();
    ctx.restore();
  });
  // head
  g = ctx.createRadialGradient(-60, -60, 40, 0, 0, 300); g.addColorStop(0, SKIN.light); g.addColorStop(0.6, SKIN.base); g.addColorStop(1, SKIN.shade);
  ctx.beginPath(); ctx.ellipse(0, 0, 232, 272, 0, 0, Math.PI * 2); ctx.fillStyle = g; ctx.fill();
  // hair
  ctx.beginPath(); ctx.moveTo(-246, 10); ctx.bezierCurveTo(-270, -260, -110, -330, 10, -318); ctx.bezierCurveTo(170, -320, 280, -230, 248, 10);
  ctx.bezierCurveTo(230, -90, 170, -130, 120, -120); ctx.bezierCurveTo(60, -80, -20, -150, -70, -120); ctx.bezierCurveTo(-140, -90, -200, -120, -246, 10); ctx.closePath();
  ctx.fillStyle = hair; ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.18)'; ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-120, -250); ctx.quadraticCurveTo(-40, -290, 40, -282); ctx.stroke();
  // brows
  ctx.strokeStyle = hair; ctx.lineWidth = 16; ctx.lineCap = 'round';
  [[-1], [1]].forEach(([sd]) => { ctx.beginPath(); ctx.moveTo(sd * 50, -78 - surprise * 22); ctx.quadraticCurveTo(sd * 90, -100 - surprise * 30, sd * 130, -80 - surprise * 18); ctx.stroke(); });
  // eyes
  const bl = (t % 3.7) < 0.12 ? 0.12 : 1;
  [[-1], [1]].forEach(([sd]) => {
    ctx.save(); ctx.translate(sd * 90, 6); ctx.scale(1, bl * (1 + surprise * 0.12));
    ctx.beginPath(); ctx.ellipse(0, 0, 44, 50, 0, 0, Math.PI * 2); ctx.fillStyle = '#FFFFFF'; ctx.fill();
    circ(look * 14, lookY * 12 + 4, 25); ctx.fillStyle = '#2A1A12'; ctx.fill();
    circ(look * 14, lookY * 12 + 4, 13); ctx.fillStyle = '#05030A'; ctx.fill();
    circ(look * 14 + 9, lookY * 12 - 6, 7); ctx.fillStyle = '#FFFFFF'; ctx.fill();
    ctx.restore();
  });
  // nose
  ctx.strokeStyle = SKIN.shade; ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(-8, 50); ctx.quadraticCurveTo(-30, 96, 4, 100); ctx.stroke();
  // blush
  blob(-140, 105, 70, SKIN.blush, 0.35); blob(140, 105, 70, SKIN.blush, 0.35);
  // mouth
  if (mouth === 'o' || surprise > 0.5) { ctx.beginPath(); ctx.ellipse(0, 165, 34, 44, 0, 0, Math.PI * 2); ctx.fillStyle = SKIN.lip; ctx.fill(); }
  else { ctx.beginPath(); ctx.moveTo(-70, 145); ctx.quadraticCurveTo(0, 215, 70, 145); ctx.quadraticCurveTo(0, 178, -70, 145); ctx.fillStyle = SKIN.lip; ctx.fill(); }
  ctx.restore();
}
function faceEar(o, side = 1) { return [o.x + side * 228 * (o.s || 1), o.y + 30 * (o.s || 1)]; }

function finger(o) {
  const { x, y, rot = 0, s = 1 } = o;
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot * Math.PI / 180); ctx.scale(s, s);
  ctx.save(); ctx.globalAlpha = 0.45; blob(26, 300, 200, '#000000', 0.7); ctx.restore();
  let g = ctx.createLinearGradient(-60, 0, 60, 0); g.addColorStop(0, SKIN.shade); g.addColorStop(0.35, SKIN.light); g.addColorStop(1, SKIN.shade);
  RR(-58, 0, 116, 700, 58); ctx.fillStyle = g; ctx.fill();
  RR(-36, 14, 72, 96, 30); ctx.fillStyle = '#F4C6B4'; ctx.fill(); ctx.strokeStyle = rgba('#000000', 0.15); ctx.lineWidth = 3; ctx.stroke();
  RR(-24, 22, 30, 12, 6); ctx.fillStyle = 'rgba(255,255,255,0.5)'; ctx.fill();
  ctx.strokeStyle = rgba('#000000', 0.18); ctx.lineWidth = 5; ctx.lineCap = 'round';
  [230, 250, 430, 450].forEach(yy => { ctx.beginPath(); ctx.moveTo(-26, yy); ctx.quadraticCurveTo(0, yy + 8, 26, yy); ctx.stroke(); });
  ctx.restore();
}

// ---------------- phone on a call ----------------
const PH = { w: 460, h: 940, th: 46 };
function phoneGeom(o) {
  const a = (o.turn || 0) * Math.PI / 2, cx = Math.cos(a), sn = Math.sin(a);
  const Wd = PH.w * cx + PH.th * sn;
  return { cx, sn, Wd, L: -Wd / 2 };
}
// local (front-face) point -> world, honouring turn/rot/scale
function phonePt(o, fx, fy) {
  const { cx, L } = phoneGeom(o);
  const lx = L + (fx + PH.w / 2) * cx, ly = fy;
  const r = (o.rot || 0) * Math.PI / 180, s = o.s || 1;
  return [o.x + (lx * Math.cos(r) - ly * Math.sin(r)) * s, o.y + (lx * Math.sin(r) + ly * Math.cos(r)) * s];
}
const SENS = { e: [-84, -PH.h / 2 + 40], d: [-84, -PH.h / 2 + 104] };
function phoneSensor(o, which = 'e') { return phonePt(o, SENS[which][0], SENS[which][1]); }

function callScreen(w, h, t, o) {
  let g = ctx.createLinearGradient(0, -h / 2, 0, h / 2); g.addColorStop(0, '#4A1F86'); g.addColorStop(1, '#0C2C63');
  ctx.fillStyle = g; ctx.fillRect(-w / 2, -h / 2, w, h);
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; blob(-120, -260, 300, '#FF4FA8', 0.28); blob(140, 260, 320, '#3EE7FF', 0.2); ctx.restore();
  circ(0, -190, 104); g = ctx.createLinearGradient(0, -294, 0, -86); g.addColorStop(0, '#FFD93D'); g.addColorStop(1, '#FF9A3D'); ctx.fillStyle = g; ctx.fill();
  ctx.lineWidth = 6; ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.stroke();
  ctx.font = '120px "Noto Color Emoji"'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(o.avatar || '👵', 0, -182);
  txt(o.name || 'GRANDMA', 0, -36, 52, '#FFFFFF');
  const secs = 12 + Math.floor(t);
  txt('0' + Math.floor(secs / 60) + ':' + String(secs % 60).padStart(2, '0'), 0, 26, 36, 'rgba(255,255,255,0.8)', { font: 'Plex', weight: 600 });
  [['🔇', -128], ['⌨️', 0], ['🔊', 128]].forEach(([e, bx]) => { circ(bx, 210, 54); ctx.fillStyle = 'rgba(255,255,255,0.16)'; ctx.fill(); ctx.font = '50px "Noto Color Emoji"'; ctx.fillText(e, bx, 214); });
  circ(0, 350, 62); ctx.fillStyle = '#FF3B3B'; ctx.fill();
  ctx.save(); ctx.translate(0, 352); ctx.rotate(Math.PI * 0.75); ctx.font = '56px "Noto Color Emoji"'; ctx.fillText('📞', 0, 0); ctx.restore();
}

function callPhone(o) {
  const { x, y, s = 1, rot = 0, screen = 1, xray = 0, ir = 0, det = 0, grid = 0, touchOff = 0, t = 0, content = null } = o;
  const { w, h, th } = PH, { cx, sn, Wd, L } = phoneGeom(o);
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot * Math.PI / 180); ctx.scale(s, s);
  ctx.save(); ctx.globalAlpha = 0.45; blob(18, h / 2 + 10, Math.max(110, Wd * 0.75), '#000000', 0.6); ctx.restore();
  // metal side
  if (sn > 0.01) {
    const sx0 = L + w * cx, sw = th * sn;
    RR(sx0 - Math.min(40, w * cx), -h / 2, sw + Math.min(40, w * cx), h, Math.min(46, (sw + 20) / 2));
    let g = ctx.createLinearGradient(sx0, 0, sx0 + sw, 0); g.addColorStop(0, '#2A2F3B'); g.addColorStop(0.45, '#7A8398'); g.addColorStop(1, '#1A1D25');
    ctx.fillStyle = g; ctx.fill();
    ctx.fillStyle = '#9AA3B8'; RR(sx0 + sw * 0.35, -h / 2 + 210, Math.max(3, sw * 0.35), 120, 4); ctx.fill(); RR(sx0 + sw * 0.35, -h / 2 + 360, Math.max(3, sw * 0.35), 80, 4); ctx.fill();
  }
  if (cx > 0.03) {
    ctx.save(); ctx.translate(L + w * cx / 2, 0); ctx.scale(cx, 1);
    RR(-w / 2, -h / 2, w, h, 70); let g = ctx.createLinearGradient(-w / 2, 0, w / 2, 0); g.addColorStop(0, '#5A6276'); g.addColorStop(0.08, '#1A1D25'); g.addColorStop(0.92, '#14161D'); g.addColorStop(1, '#4A5266'); ctx.fillStyle = g; ctx.fill();
    RR(-w / 2 + 14, -h / 2 + 14, w - 28, h - 28, 58); ctx.fillStyle = '#030306'; ctx.fill();
    ctx.save(); RR(-w / 2 + 14, -h / 2 + 14, w - 28, h - 28, 58); ctx.clip();
    if (screen > 0) {
      if (content) content(w, h, t); else callScreen(w, h, t, o);
      if (screen < 1) { ctx.fillStyle = `rgba(0,0,0,${1 - screen})`; ctx.fillRect(-w / 2, -h / 2, w, h); }
    }
    if (grid > 0) {
      for (let gx = -w / 2 + 40; gx < w / 2 - 20; gx += 46) for (let gy = -h / 2 + 60; gy < h / 2 - 30; gy += 46) {
        circ(gx, gy, 5); ctx.fillStyle = touchOff > 0.5 ? rgba('#7A8090', 0.8 * grid) : rgba(COL.cyan, 0.85 * grid); ctx.fill();
      }
      if (touchOff > 0) { ctx.fillStyle = rgba('#0A0A12', 0.45 * touchOff * grid); ctx.fillRect(-w / 2, -h / 2, w, h); }
    }
    // glass sheen
    g = ctx.createLinearGradient(-w / 2, -h / 2, w / 2, h / 2); g.addColorStop(0, 'rgba(255,255,255,0.12)'); g.addColorStop(0.35, 'rgba(255,255,255,0)'); ctx.fillStyle = g; ctx.fillRect(-w / 2, -h / 2, w, h);
    ctx.restore();
    // earpiece slit + punch-hole camera
    RR(-70, -h / 2 + 6, 140, 9, 5); ctx.fillStyle = '#2A2E38'; ctx.fill();
    if (o.island) { RR(-96, -h / 2 + 26, 192, 54, 27); ctx.fillStyle = '#000000'; ctx.fill(); }
    else { circ(70, -h / 2 + 44, 13); ctx.fillStyle = '#05060A'; ctx.fill(); ctx.strokeStyle = '#2E3442'; ctx.lineWidth = 3; ctx.stroke(); }
    if (xray > 0) {
      ctx.save(); ctx.globalAlpha = xray;
      RR(-128, -h / 2 + 14, 88, 118, 14); ctx.fillStyle = '#0B0E14'; ctx.fill(); ctx.strokeStyle = COL.cyan; ctx.lineWidth = 4; ctx.stroke();
      circ(SENS.e[0], SENS.e[1], 13); ctx.fillStyle = '#5A1450'; ctx.fill(); ctx.strokeStyle = '#FF8AE6'; ctx.lineWidth = 2; ctx.stroke();
      RR(SENS.d[0] - 13, SENS.d[1] - 11, 26, 22, 4); ctx.fillStyle = '#123A44'; ctx.fill(); ctx.strokeStyle = '#8AF2FF'; ctx.lineWidth = 2; ctx.stroke();
      ctx.restore();
    }
    ctx.restore();
  } else {
    ctx.fillStyle = '#0A0B10'; RR(L - 2, -h / 2 + 24, 8, h - 48, 4); ctx.fill();
  }
  // emitter / detector glow (in local unrotated coords)
  const ex = L + (SENS.e[0] + w / 2) * cx, dx = L + (SENS.d[0] + w / 2) * cx;
  if (ir > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; blob(ex, SENS.e[1], 110 * (0.6 + 0.4 * ir), COL.magenta, 0.8 * ir); blob(ex, SENS.e[1], 34, '#FFFFFF', 0.8 * ir); ctx.restore(); }
  if (det > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; blob(dx, SENS.d[1], 120 * (0.6 + 0.4 * det), COL.cyan, 0.85 * det); blob(dx, SENS.d[1], 30, '#FFFFFF', 0.8 * det); ctx.restore(); }
  ctx.restore();
}

// big sensor close-up: emitter dome + detector
function sensorMacro(x, y, s, irOn, detOn, t) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  RR(-430, -190, 860, 380, 46); let g = ctx.createLinearGradient(0, -190, 0, 190); g.addColorStop(0, '#0F5A3A'); g.addColorStop(1, '#06301E'); ctx.fillStyle = g; ctx.fill();
  ctx.strokeStyle = 'rgba(255,214,120,0.8)'; ctx.lineWidth = 5; ctx.lineJoin = 'round';
  [[[-430, 120], [-330, 120], [-300, 90]], [[430, -120], [340, -120], [300, -90]], [[-430, -60], [-350, -60]], [[430, 60], [350, 60]]].forEach(p => { ctx.beginPath(); p.forEach(([a, b], i) => i ? ctx.lineTo(a, b) : ctx.moveTo(a, b)); ctx.stroke(); });
  RR(-330, -140, 660, 280, 40); ctx.fillStyle = '#0A0C11'; ctx.fill(); ctx.strokeStyle = '#3A4152'; ctx.lineWidth = 4; ctx.stroke();
  // emitter
  circ(-160, 0, 100); g = ctx.createRadialGradient(-180, -20, 10, -160, 0, 100); g.addColorStop(0, '#6A2A66'); g.addColorStop(1, '#1A0618'); ctx.fillStyle = g; ctx.fill(); ctx.strokeStyle = '#FF8AE6'; ctx.lineWidth = 4; ctx.stroke();
  RR(-182, -22, 44, 44, 6); ctx.fillStyle = irOn > 0 ? '#FFFFFF' : '#C98AC0'; ctx.fill();
  if (irOn > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; blob(-160, 0, 320 * (0.7 + 0.3 * irOn), COL.magenta, 0.55 * irOn); blob(-160, 0, 90, '#FFFFFF', 0.6 * irOn); ctx.restore(); }
  // detector
  RR(70, -90, 180, 180, 18); ctx.fillStyle = '#0D2F38'; ctx.fill(); ctx.strokeStyle = '#8AF2FF'; ctx.lineWidth = 4; ctx.stroke();
  ctx.strokeStyle = 'rgba(138,242,255,0.4)'; ctx.lineWidth = 3; for (let i = 1; i < 5; i++) { ctx.beginPath(); ctx.moveTo(70 + i * 36, -90); ctx.lineTo(70 + i * 36, 90); ctx.stroke(); ctx.beginPath(); ctx.moveTo(70, -90 + i * 36); ctx.lineTo(250, -90 + i * 36); ctx.stroke(); }
  if (detOn > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; blob(160, 0, 280 * (0.7 + 0.3 * detOn), COL.cyan, 0.55 * detOn); blob(160, 0, 80, '#FFFFFF', 0.5 * detOn); ctx.restore(); }
  ctx.restore();
}

// ---------------- like + subscribe call to action ----------------
function ctaScene(beat, seed = 101) {
  return (lt, t) => {
    bg('#3A0718', '#0B0205'); ctx.save(); ctx.globalCompositeOperation = 'lighter'; blob(540, 1000, 850, '#FF3B3B', 0.25); blob(200, 1600, 600, '#FF4FA8', 0.2); ctx.restore();
    bokeh(t, [COL.red, COL.pink, COL.yellow], 16, seed);
    const tL = wt(beat, 'like'), tS = wt(beat, 'subscribe'), tH = wt(beat, 'hidden');
    const lp = eob(prog(t, tL - 0.25, tL + 0.1));
    const liked = t > tL + 0.25;
    if (lp > 0) {
      ctx.save(); ctx.translate(540, 860); const pr = 1 - 0.08 * Math.sin(Math.PI * prog(t, tL + 0.12, tL + 0.38)); ctx.scale(lp * pr, lp * pr);
      const bw = 430, bh = 150;
      RR(-bw / 2 + 8, -bh / 2 + 12, bw, bh, 75); ctx.fillStyle = 'rgba(0,0,0,0.5)'; ctx.fill();
      RR(-bw / 2, -bh / 2, bw, bh, 75); ctx.fillStyle = liked ? COL.cyan : '#1E1E28'; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = liked ? '#FFFFFF' : '#5A5A70'; ctx.stroke();
      ctx.font = '92px "Noto Color Emoji"'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('👍', -110, 8);
      txt('LIKE', 60, 6, 74, liked ? '#0A0A12' : '#FFFFFF');
      ctx.restore();
    }
    sparks(540, 860, tL + 0.25, t, COL.cyan, 22);
    const sp2 = eob(prog(t, tL + 0.15, tL + 0.5));
    const subbed = t > tS + 0.38;
    if (sp2 > 0) {
      ctx.save(); ctx.translate(540, 1120); const pr = 1 - 0.08 * Math.sin(Math.PI * prog(t, tS + 0.22, tS + 0.48)); ctx.scale(sp2 * pr, sp2 * pr);
      const bw = 660, bh = 170;
      RR(-bw / 2 + 8, -bh / 2 + 12, bw, bh, 85); ctx.fillStyle = 'rgba(0,0,0,0.5)'; ctx.fill();
      RR(-bw / 2, -bh / 2, bw, bh, 85); ctx.fillStyle = subbed ? '#3A3A48' : '#FF2A2A'; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = '#FFFFFF'; ctx.stroke();
      if (!subbed) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; blob(0, 0, 420, '#FF2A2A', 0.25 + 0.15 * Math.sin(t * 8)); ctx.restore(); }
      txt(subbed ? 'SUBSCRIBED' : 'SUBSCRIBE', 0, 6, 78, '#FFFFFF');
      ctx.restore();
    }
    const bp2 = prog(t, tS + 0.45, tS + 0.8);
    if (bp2 > 0) { const wig = Math.sin(t * 30) * 22 * clamp(1 - (t - tS - 0.45) / 1.3); emoji('🔔', 880, 1330, 150, bp2, wig); }
    const tap1 = prog(t, tL - 0.3, tL + 0.35), tap2 = prog(t, tS - 0.05, tS + 0.55);
    if (tap1 > 0 && tap1 < 1) emoji('👆', lerp(860, 600, eo(clamp(tap1 * 1.5))) + 20, lerp(1180, 930, eo(clamp(tap1 * 1.5))) + 60, 130, 1, -10);
    else if (tap2 > 0 && tap2 < 1) emoji('👆', lerp(640, 600, eo(clamp(tap2 * 1.5))) + 20, lerp(980, 1190, eo(clamp(tap2 * 1.5))) + 60, 130, 1, -10);
    confetti(540, 1120, tS + 0.42, t, 70);
    sticker('MORE HIDDEN TECH', 540, 1500, -4, COL.yellow, '#0A0A12', prog(t, tH - 0.1, tH + 0.3), 54);
  };
}

// standard colourful backdrop
function backdrop(top, bot, c1, c2, t, seed, bokehCols) {
  bg(top, bot); ctx.save(); ctx.globalCompositeOperation = 'lighter'; blob(820, 650, 760, c1, 0.3); blob(220, 1500, 800, c2, 0.28); ctx.restore();
  bokeh(t, bokehCols || [c1, c2], 16, seed);
}

// ---------------- lock screen, home screen ----------------
function lockIcon(x, y, s, open = 0, color = '#FFFFFF') {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.save(); ctx.translate(26, -6); ctx.rotate(-0.55 * open); ctx.translate(-26, -6 - 18 * open);
  ctx.strokeStyle = color; ctx.lineWidth = 13; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-26, -6); ctx.lineTo(-26, -34); ctx.arc(0, -34, 26, Math.PI, 0); ctx.lineTo(26, -6); ctx.stroke();
  ctx.restore();
  RR(-44, -12, 88, 70, 16); ctx.fillStyle = color; ctx.fill();
  circ(0, 14, 9); ctx.fillStyle = '#1A1030'; ctx.fill(); RR(-4, 16, 8, 20, 3); ctx.fill();
  ctx.restore();
}
function faceIdGlyph(x, y, s, p, color = '#FFFFFF') {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.strokeStyle = color; ctx.lineWidth = 8; ctx.lineCap = 'round';
  [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => { ctx.beginPath(); ctx.moveTo(a * 60, b * 30); ctx.lineTo(a * 60, b * 48); ctx.quadraticCurveTo(a * 60, b * 60, a * 48, b * 60); ctx.lineTo(a * 30, b * 60); ctx.stroke(); });
  ctx.globalAlpha = 0.4 + 0.6 * p;
  ctx.beginPath(); ctx.moveTo(-22, -18); ctx.lineTo(-22, -6); ctx.moveTo(22, -18); ctx.lineTo(22, -6); ctx.moveTo(2, -16); ctx.lineTo(2, 10); ctx.lineTo(-6, 10); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-22, 24); ctx.quadraticCurveTo(0, 40, 22, 24); ctx.stroke();
  ctx.restore();
}
function lockScreen(o) {
  return (w, h, t) => {
    let g = ctx.createLinearGradient(0, -h / 2, 0, h / 2); g.addColorStop(0, '#16235E'); g.addColorStop(1, '#4A1F86');
    ctx.fillStyle = g; ctx.fillRect(-w / 2, -h / 2, w, h);
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; blob(-120, 240, 320, '#FF4FA8', 0.3); blob(130, -120, 300, '#3EE7FF', 0.22); ctx.restore();
    lockIcon(0, -h / 2 + 150, 0.9, o.open || 0);
    txt(o.time || '2:41', 0, -h / 2 + 300, 128, '#FFFFFF', { weight: 600 });
    txt(o.date || 'Thursday, 10 December', 0, -h / 2 + 392, 30, 'rgba(255,255,255,0.85)', { font: 'Plex', weight: 600 });
    if (o.scan) faceIdGlyph(0, 120, 1.1, o.scan);
    RR(-70, h / 2 - 40, 140, 8, 4); ctx.fillStyle = 'rgba(255,255,255,0.8)'; ctx.fill();
  };
}
function homeScreen(w, h, t) {
  let g = ctx.createLinearGradient(0, -h / 2, 0, h / 2); g.addColorStop(0, '#0E5A6B'); g.addColorStop(1, '#3A1F86');
  ctx.fillStyle = g; ctx.fillRect(-w / 2, -h / 2, w, h);
  const ic = ['📷', '🎵', '💬', '🗺️', '☀️', '📺', '🎮', '📞', '✉️', '📅', '🧮', '⚙️', '🛒', '🎨', '📚', '⏰'];
  ic.forEach((e, i) => {
    const cx = -150 + (i % 4) * 100, cy = -h / 2 + 150 + Math.floor(i / 4) * 130;
    RR(cx - 40, cy - 40, 80, 80, 22); ctx.fillStyle = ['#FF4FA8', '#3EE7FF', '#5CFF8A', '#FFD93D', '#FF9A3D', '#9B5CFF'][i % 6]; ctx.fill();
    ctx.font = '48px "Noto Color Emoji"'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(e, cx, cy + 3);
  });
  RR(-w / 2 + 40, h / 2 - 170, w - 80, 120, 40); ctx.fillStyle = 'rgba(255,255,255,0.2)'; ctx.fill();
}

// ---------------- infrared dot patterns ----------------
function faceDotPts(f, bend) {
  const pts = [];
  let i = 0;
  for (let gy = -250; gy <= 250; gy += 21) for (let gx = -224; gx <= 224; gx += 21) {
    i++;
    const e = (gx / 232) ** 2 + (gy / 272) ** 2; if (e > 1) continue;
    const z = Math.sqrt(1 - e);
    const nb = Math.exp(-(gx * gx) / (2 * 34 * 34) - ((gy - 60) ** 2) / (2 * 60 * 60));
    const ch = Math.exp(-((Math.abs(gx) - 130) ** 2) / (2 * 50 * 50) - ((gy - 90) ** 2) / (2 * 60 * 60));
    const dx = -bend * (z * 42 + nb * 60 + ch * 14), dy = bend * ((gx / 232) ** 2 * 34 + nb * 10);
    pts.push([f.x + (gx + dx) * f.s, f.y + (gy + dy) * f.s, i, z]);
  }
  return pts;
}
function dotsDraw(pts, amount, alpha, s = 1, color = COL.magenta) {
  if (alpha <= 0 || amount <= 0) return;
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (const [x, y, i] of pts) {
    if (hash(i * 1.37) > amount) continue;
    ctx.fillStyle = rgba(color, 0.28 * alpha); circ(x, y, 9 * s); ctx.fill();
    ctx.fillStyle = rgba('#FFE0FA', 0.95 * alpha); circ(x, y, 3.6 * s); ctx.fill();
  }
  ctx.restore();
}
function gridPts(x, y, w, h, step) {
  const pts = []; let i = 0;
  for (let gy = y; gy <= y + h; gy += step) for (let gx = x; gx <= x + w; gx += step) pts.push([gx, gy, i++]);
  return pts;
}
function sprayCone(src, f, a, t) {
  if (a <= 0) return;
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  const g = ctx.createRadialGradient(src[0], src[1], 0, src[0], src[1], Math.hypot(f.x - src[0], f.y - src[1]) + 300 * f.s);
  g.addColorStop(0, rgba(COL.magenta, 0.35 * a)); g.addColorStop(1, rgba(COL.magenta, 0));
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(src[0], src[1]); ctx.lineTo(f.x - 150 * f.s, f.y - 300 * f.s); ctx.lineTo(f.x - 180 * f.s, f.y + 300 * f.s); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = rgba(COL.magenta, 0.25 * a); ctx.lineWidth = 2;
  for (let k = 0; k < 14; k++) { const ty = f.y + (-280 + k * 40) * f.s, tx = f.x + (-160 + 60 * Math.sin(k * 1.7 + t * 3)) * f.s; ctx.beginPath(); ctx.moveTo(src[0], src[1]); ctx.lineTo(tx, ty); ctx.stroke(); }
  ctx.restore();
}
// 3D wireframe face map
function faceMesh(x, y, s, t, o = {}) {
  const { yaw = Math.sin(t * 1.2) * 0.5, color = COL.cyan, alpha = 1, rows = 16, cols = 14, build = 1 } = o;
  const P = (u, v) => {
    const lat = v * Math.PI * 0.47, lon = u * Math.PI * 0.5;
    const taper = 1 - 0.3 * Math.pow(Math.max(0, v), 1.5);
    let X = Math.sin(lon) * Math.cos(lat) * 232 * taper, Y = Math.sin(lat) * 290, Z = Math.cos(lon) * Math.cos(lat) * 170;
    Z += 100 * Math.exp(-(X * X) / (2 * 26 * 26) - ((Y - 40) ** 2) / (2 * 58 * 58));
    Z -= 40 * Math.exp(-((Math.abs(X) - 88) ** 2) / (2 * 36 * 36) - ((Y + 10) ** 2) / (2 * 26 * 26));
    Z += 24 * Math.exp(-(X * X) / (2 * 60 * 60) - ((Y - 150) ** 2) / (2 * 22 * 22));
    Z += 18 * Math.exp(-((Math.abs(X) - 120) ** 2) / (2 * 50 * 50) - ((Y - 60) ** 2) / (2 * 50 * 50));
    const Xr = X * Math.cos(yaw) + Z * Math.sin(yaw), Zr = -X * Math.sin(yaw) + Z * Math.cos(yaw);
    const k = 1000 / (1000 - Zr * 0.7);
    return [x + Xr * s * k, y + Y * s * k];
  };
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  for (const [lw, al, white] of [[8, 0.2, false], [2.6, 0.95, true]]) {
    ctx.strokeStyle = white ? rgba('#E8FFFF', al * alpha) : rgba(color, al * alpha); ctx.lineWidth = lw;
    for (let r = 0; r <= rows; r++) {
      if (r / rows > build) break;
      const v = -1 + 2 * r / rows; ctx.beginPath();
      for (let c = 0; c <= 40; c++) { const [px, py] = P(-1 + 2 * c / 40, v); c ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.stroke();
    }
    for (let c = 0; c <= cols; c++) {
      const u = -1 + 2 * c / cols; ctx.beginPath();
      for (let r = 0; r <= 40 * build; r++) { const [px, py] = P(u, -1 + 2 * r / 40); r ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.stroke();
    }
  }
  ctx.restore();
}
function photoCard(x, y, s, rot, t) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot * Math.PI / 180); ctx.scale(s, s);
  ctx.save(); ctx.globalAlpha = 0.5; blob(20, 30, 420, '#000000', 0.6); ctx.restore();
  RR(-260, -330, 520, 660, 18); ctx.fillStyle = '#F4F1EA'; ctx.fill();
  ctx.save(); RR(-226, -296, 452, 540, 8); ctx.clip();
  let g = ctx.createLinearGradient(0, -296, 0, 244); g.addColorStop(0, '#8FD3FF'); g.addColorStop(1, '#E7C6FF'); ctx.fillStyle = g; ctx.fillRect(-226, -296, 452, 540);
  face({ x: 0, y: -40, s: 0.62, t: 1, look: 0 });
  ctx.restore();
  txt('ME :)', 0, 290, 40, '#3A3A48', { font: 'Plex', weight: 600 });
  ctx.restore();
}
