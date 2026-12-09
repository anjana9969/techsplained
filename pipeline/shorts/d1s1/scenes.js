// Day 1 Short 1: your TV remote has a secret light (infrared LED + IR receiver)
// Ported from the original sample renderer; uses kit/core.js and kit/props.js.
// ---------------- scenes ----------------

const SC = [];
// 1 Hook
SC.push((lt, t) => {
  bg('#2A0B4F', '#07030F'); ctx.save(); ctx.globalCompositeOperation = 'lighter'; blob(820, 650, 700, '#FF2DAA', 0.35); blob(180, 1500, 800, '#3D5BFF', 0.32); ctx.restore();
  bokeh(t, [COL.pink, COL.cyan, COL.purple], 18, 1);
  const tS = wt(1, 'secret'), tN = wt(1, 'never');
  const r = { x: 540, y: 1220, rot: lerp(-24, -14, lt / 4.4), s: 1.3, t };
  const tip = remoteTip(r);
  const z = 1 + 0.28 * eo(prog(t, tS - 0.15, tS + 0.25));
  ctx.save(); ctx.translate(tip[0], tip[1]); ctx.scale(z, z); ctx.translate(-tip[0], -tip[1]);
  remote({ ...r, press: 'ok', pressAmt: Math.max(0, Math.sin(Math.PI * prog(t, 0.2, 0.7))) });
  const np = prog(t, tN - 0.1, tN + 0.3);
  if (np > 0) {
    ctx.save(); ctx.setLineDash([22, 18]); ctx.lineDashOffset = -t * 120; ctx.strokeStyle = rgba(COL.magenta, 0.85 * np); ctx.lineWidth = 7;
    for (let k = -3; k <= 3; k++) { const a = (r.rot - 90 + k * 14) * Math.PI / 180; ctx.beginPath(); ctx.moveTo(tip[0] + Math.cos(a) * 40, tip[1] + Math.sin(a) * 40); ctx.lineTo(tip[0] + Math.cos(a) * 420, tip[1] + Math.sin(a) * 420); ctx.stroke(); }
    ctx.restore();
  }
  ctx.restore();
  const tipS = [lerp(tip[0], tip[0], z), tip[1]];
  circleAnno(tipS[0], tipS[1], 120, 82, prog(t, tS, tS + 0.45));
  arrowAnno(940, 1040, tipS[0] + 110, tipS[1] + 70, prog(t, tS + 0.2, tS + 0.55));
  emoji('👀', 880, 1560, 150, prog(t, tN + 0.2, tN + 0.5), -10);
  sticker("YOU'VE NEVER SEEN IT", 520, 1500, -5, COL.yellow, '#0A0A12', prog(t, tN - 0.05, tN + 0.3), 56);
});
// 2 Moment
SC.push((lt, t) => {
  room(t);
  const tP = wt(2, 'press'), tO = wt(2, 'obeys'), tW = wt(2, 'wire'), tT = wt(2, 'touch');
  const tvo = { x: 540, y: 860, w: 600, h: 340, t, show: t > tP + 0.45 ? 'space' : 'ocean', glitch: Math.max(0, 1 - Math.abs(t - (tP + 0.45)) / 0.22), bounce: Math.sin(Math.PI * prog(t, tO, tO + 0.4)), ch: t > tP + 0.45 ? 6 : 5 };
  tvo.sensor = Math.sin(Math.PI * prog(t, tP + 0.25, tP + 0.75));
  tv(tvo);
  sofa(1500);
  const r = { x: 300, y: 1470, rot: 38, s: 0.66 };
  remote({ ...r, press: 'ok', pressAmt: Math.sin(Math.PI * prog(t, tP - 0.15, tP + 0.25)) });
  const tip = remoteTip(r), sp = tvSensor(tvo);
  const pp = prog(t, tP - 0.05, tP + 0.7);
  if (pp > 0 && pp < 1) pulses(tip[0], tip[1], sp[0], sp[1], t, { stop: Math.min(1.01, pp * 1.6), alpha: 1 - Math.max(0, pp - 0.8) * 5 });
  sparks(540, 860, tO, t, COL.yellow, 22);
  stamp('NO WIRE', 300, 1200, -10, COL.pink, prog(t, tW - 0.1, tW + 0.35), 84);
  stamp('NO TOUCH', 770, 1330, 8, COL.cyan, prog(t, tT - 0.1, tT + 0.35), 84);
});
// 3 Question
SC.push((lt, t) => {
  bg('#06144A', '#020617'); ctx.save(); ctx.globalCompositeOperation = 'lighter'; blob(300, 700, 700, '#3D7BFF', 0.3); blob(900, 1500, 700, '#9B5CFF', 0.3); ctx.restore();
  bokeh(t, [COL.cyan, COL.blue], 16, 9);
  const tvo = { x: 790, y: 860, w: 400, h: 230, t, show: 'space', ch: 6 };
  tv(tvo);
  const r = { x: 240, y: 1450, rot: 34, s: 0.52 };
  remote(r);
  const tip = remoteTip(r), sp = tvSensor(tvo);
  ctx.save(); ctx.setLineDash([6, 26]); ctx.lineDashOffset = -t * 80; ctx.lineCap = 'round'; ctx.strokeStyle = 'rgba(255,255,255,0.7)'; ctx.lineWidth = 8;
  ctx.beginPath(); ctx.moveTo(tip[0], tip[1]); ctx.quadraticCurveTo(540, 900, sp[0], sp[1]); ctx.stroke(); ctx.restore();
  const qp = eob(prog(lt, 0.05, 0.45));
  ctx.save(); ctx.translate(560, 1150); ctx.rotate(Math.sin(t * 4) * 0.08); ctx.scale(qp, qp);
  ctx.globalCompositeOperation = 'lighter'; blob(0, 0, 260, COL.yellow, 0.35); ctx.globalCompositeOperation = 'source-over';
  txt('?', 0, 20, 330, COL.yellow, { stroke: 18 }); ctx.restore();
  emoji('🤔', 850, 1380, 150, prog(t, wt(3, 'air') - 0.2, wt(3, 'air') + 0.2), 8);
});
// 4 Inside: x-ray then LED macro
SC.push((lt, t) => {
  const tO = wt(4, 'open'), tTip = wt(4, 'tip'), tI = wt(4, 'infrared');
  const macro = t >= tI - 0.45;
  if (!macro) {
    bg('#03303A', '#010B10'); grid('#3EE7FF', 0.07, 90, t); ctx.save(); ctx.globalCompositeOperation = 'lighter'; blob(540, 1100, 800, '#1FD1C2', 0.22); ctx.restore();
    const xr = prog(t, tO - 0.1, tO + 0.55);
    const r = { x: 540, y: 1180, rot: 0, s: 1.32, xray: xr };
    remote(r);
    if (xr > 0 && xr < 1) { const sy = lerp(700, 1660, xr); ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rgba(COL.cyan, 0.6); ctx.fillRect(330, sy - 4, 420, 8); blob(540, sy, 260, COL.cyan, 0.35); ctx.restore(); }
    label('BATTERIES', 540 + 46, 1180 + 300, 110, 1500, prog(t, tO + 0.5, tO + 1.0), COL.orange, 'left');
    label('THE BRAIN', 540, 1180 - 110, 760, 1000, prog(t, tO + 0.8, tO + 1.3), COL.cyan, 'left');
    const tip = remoteTip(r);
    circleAnno(tip[0], tip[1] + 8, 120, 70, prog(t, tTip - 0.05, tTip + 0.4));
    if (t > tTip) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; blob(tip[0], tip[1], 160, COL.magenta, 0.6 + 0.3 * Math.sin(t * 12)); ctx.restore(); }
  } else {
    const ml = t - (tI - 0.45);
    bg('#3A0640', '#0A010F'); ctx.save(); ctx.globalCompositeOperation = 'lighter'; blob(540, 1050, 900, '#FF3DF0', 0.25); ctx.restore();
    rays(540, 960, t, '#FF3DF0', 0.08, 16);
    bokeh(t, [COL.pink, COL.purple], 14, 21);
    const gl = 0.7 + 0.3 * Math.sin(t * 10);
    bigLED(540, 1080, 2.3, gl, t);
    label('INFRARED LED', 540 + 150, 1080 - 230, 640, 640, prog(ml, 0.25, 0.9), COL.pink, 'left');
    sparks(540, 920, tI + 0.1, t, '#FFD6FF', 26);
  }
});
// 5 Invisible
SC.push((lt, t) => {
  bg('#0B1240', '#02030C'); ctx.save(); ctx.globalCompositeOperation = 'lighter'; blob(300, 1100, 600, '#3D7BFF', 0.22); blob(900, 1100, 500, '#FF3DF0', 0.25); ctx.restore();
  bokeh(t, [COL.cyan, COL.pink, COL.yellow], 14, 33);
  const x0 = 70, x1 = 690, x2 = 1010, y = 1080, sp = eo(prog(lt, 0.05, 0.6));
  let g = ctx.createLinearGradient(x0, 0, x1, 0);
  ['#7A4BFF', '#3D7CFF', '#2FD2FF', '#36E07A', '#F3E04B', '#FF9A3D', '#FF3B3B'].forEach((c, i, a) => g.addColorStop(i / (a.length - 1), c));
  RR(x0, y - 60, (x1 - x0) * sp, 120, 26); ctx.fillStyle = g; ctx.fill();
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = 0.4; ctx.filter = 'blur(18px)'; RR(x0, y - 60, (x1 - x0) * sp, 120, 26); ctx.fillStyle = g; ctx.fill(); ctx.filter = 'none'; ctx.restore();
  const ip = prog(lt, 0.5, 1.0);
  ctx.save(); ctx.globalAlpha = ip; RR(x1 + 10, y - 60, x2 - x1 - 10, 120, 26); ctx.fillStyle = '#1E0620'; ctx.fill(); ctx.setLineDash([16, 12]); ctx.lineWidth = 6; ctx.strokeStyle = COL.magenta; ctx.stroke(); ctx.restore();
  ctx.save(); ctx.lineWidth = 7; ctx.lineCap = 'round';
  let first = true; ctx.beginPath();
  for (let x = x0; x <= x0 + (x1 - x0) * sp; x += 4) { const f = lerp(0.12, 0.05, (x - x0) / (x1 - x0)); const yy = y - 250 + Math.sin(x * f - t * 6) * 50; first ? ctx.moveTo(x, yy) : ctx.lineTo(x, yy); first = false; }
  const wg = ctx.createLinearGradient(x0, 0, x1, 0); ['#9B6BFF', '#3EE7FF', '#5CFF8A', '#FFD93D', '#FF3B3B'].forEach((c, i, a) => wg.addColorStop(i / (a.length - 1), c)); ctx.strokeStyle = wg; ctx.stroke();
  if (ip > 0) { ctx.setLineDash([14, 12]); ctx.strokeStyle = rgba(COL.magenta, ip); ctx.beginPath(); for (let x = x1; x <= x2; x += 4) { const yy = y - 250 + Math.sin(x * 0.035 - t * 6) * 50; x === x1 ? ctx.moveTo(x, yy) : ctx.lineTo(x, yy); } ctx.stroke(); }
  ctx.restore();
  txt('WE SEE THIS', (x0 + x1) / 2, y + 130, 50, '#FFFFFF', { stroke: 10 });
  if (ip > 0) { ctx.save(); ctx.globalAlpha = ip; txt('INFRARED', (x1 + x2) / 2 + 4, y + 130, 44, COL.magenta, { stroke: 10 }); ctx.restore(); }
  emoji('👁️', (x0 + x1) / 2, y + 290, 140, prog(lt, 0.2, 0.5));
  const tC = wt(5, 'cannot');
  emoji('🙈', (x1 + x2) / 2 + 4, y + 290, 150, prog(t, tC - 0.15, tC + 0.25), 6);
});
// 6 Twist
SC.push((lt, t) => {
  bg('#2A0A4A', '#090212'); ctx.save(); ctx.globalCompositeOperation = 'lighter'; blob(800, 800, 700, '#FF4FA8', 0.28); blob(200, 1500, 700, '#9B5CFF', 0.25); ctx.restore();
  bokeh(t, [COL.pink, COL.purple], 14, 41);
  const tvo = { x: 770, y: 880, w: 440, h: 255, t, show: 'ocean', ch: 6, q: prog(lt, 0.6, 1.1) };
  tv(tvo);
  const r = { x: 240, y: 1490, rot: 36, s: 0.6 };
  remote({ ...r, led: 0.8 });
  const tip = remoteTip(r), sp = tvSensor(tvo);
  const bp = eo(prog(lt, 0.05, 0.45));
  beam(tip[0], tip[1], lerp(tip[0], sp[0], bp), lerp(tip[1], sp[1], bp), 1);
  bubble('VOLUME UP?', 400, 730, COL.cyan, prog(t, wt(6, 'volume') - 0.1, wt(6, 'volume') + 0.3), 1);
  bubble('CHANNEL 5?', 700, 1260, COL.yellow, prog(t, wt(6, 'channel') - 0.1, wt(6, 'channel') + 0.3), -1);
  emoji('🤨', 960, 700, 120, prog(lt, 0.9, 1.2), 10);
});
// 7 Clue: blink, scope, codes
SC.push((lt, t) => {
  const tTh = wt(7, 'thousands'), tSe = wt(7, 'secret'), tMo = wt(7, 'morse'), tEv = wt(7, 'every', 1);
  if (t < tTh - 0.35) {
    bg('#14031F', '#040108'); rays(540, 820, t, '#FF3DF0', 0.07, 18);
    const on = Math.floor(t * 9) % 2 === 0 ? 1 : 0.1;
    const r = { x: 540, y: 1260, rot: -8, s: 1.15 };
    remote({ ...r, led: on, ledColor: COL.magenta, ledWhite: 0.9 });
    if (on > 0.5) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = 'rgba(255,61,240,0.06)'; ctx.fillRect(0, 0, W, H); ctx.restore(); }
    sticker('BLINK!', 800, 1640, 8, COL.pink, '#FFFFFF', prog(t, wt(7, 'blinks') - 0.05, wt(7, 'blinks') + 0.25), 62);
  } else if (t < tEv - 0.3) {
    bg('#031A12', '#010604'); ctx.save(); ctx.globalCompositeOperation = 'lighter'; blob(540, 1050, 800, '#5CFF8A', 0.18); ctx.restore();
    const sx = 70, sy = 600, sw = 940, sh = 540;
    RR(sx - 20, sy - 20, sw + 40, sh + 40, 34); ctx.fillStyle = '#0B1512'; ctx.fill(); ctx.strokeStyle = '#2A4A3E'; ctx.lineWidth = 4; ctx.stroke();
    RR(sx, sy, sw, sh, 20); ctx.fillStyle = '#031008'; ctx.fill();
    ctx.save(); RR(sx, sy, sw, sh, 20); ctx.clip();
    ctx.strokeStyle = 'rgba(92,255,138,0.12)'; ctx.lineWidth = 2; for (let x = sx; x < sx + sw; x += 62) { ctx.beginPath(); ctx.moveTo(x, sy); ctx.lineTo(x, sy + sh); ctx.stroke(); } for (let y = sy; y < sy + sh; y += 62) { ctx.beginPath(); ctx.moveTo(sx, y); ctx.lineTo(sx + sw, y); ctx.stroke(); }
    const base = sy + sh * 0.62, top = sy + sh * 0.28;
    ctx.globalCompositeOperation = 'lighter'; ctx.lineJoin = 'miter';
    [[16, 0.25], [6, 1]].forEach(([lw, al]) => {
      ctx.strokeStyle = al < 1 ? rgba(COL.green, 0.35) : '#C8FFD9'; ctx.lineWidth = lw; ctx.beginPath();
      for (let x = sx; x <= sx + sw; x += 3) {
        const u = (x - sx) * 0.9 + t * 900;
        const burst = Math.floor(u / 140) % 3 !== 2;
        const hi = burst && (Math.floor(u / 9) % 2 === 0);
        const y = hi ? top : base; x === sx ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
      }
      ctx.stroke();
    });
    ctx.restore();
    txt('FLICKERS EVERY SECOND', sx + 30, sy + 50, 32, COL.green, { align: 'left', font: 'Plex', weight: 600 });
    const cnt = Math.floor(lerp(0, 38000, eo(prog(t, tTh - 0.3, tTh + 1.2))) / 100) * 100;
    txt(cnt.toLocaleString('en-US') + '+', sx + sw - 30, sy + 52, 46, '#FFFFFF', { align: 'right', stroke: 8 });
    const cp = prog(t, tSe - 0.1, tSe + 0.4);
    if (cp > 0) {
      const pat = [1, 1, 3, 1, 3, 3, 1, 3], cols = [COL.yellow, COL.pink, COL.cyan];
      let x = 150; pat.forEach((u, i) => { const w = u === 1 ? 46 : 130; ctx.save(); ctx.globalAlpha = clamp(cp * 3 - i * 0.25); RR(x, 1236, w, 46, 23); ctx.fillStyle = cols[i % 3]; ctx.fill(); ctx.restore(); x += w + 26; });
      sticker('SECRET CODE', 540, 1370, -4, COL.yellow, '#0A0A12', cp, 58);
    }
    stamp('MORSE CODE', 740, 1500, 6, COL.cyan, prog(t, tMo - 0.1, tMo + 0.3), 56);
  } else {
    bg('#1A0A3A', '#05020D'); ctx.save(); ctx.globalCompositeOperation = 'lighter'; blob(540, 1000, 800, '#9B5CFF', 0.25); ctx.restore();
    bokeh(t, [COL.yellow, COL.cyan, COL.pink], 12, 55);
    const rows = [['VOL +', COL.cyan, [1, 1, 3, 1, 3, 3]], ['CH 6', COL.pink, [3, 1, 1, 3, 1, 1]], ['POWER', COL.red, [3, 3, 1, 3, 1, 3]]];
    rows.forEach((rw, i) => {
      const y = 800 + i * 260, rp = eob(prog(t, tEv - 0.25 + i * 0.3, tEv + 0.2 + i * 0.3));
      if (rp <= 0) return;
      ctx.save(); ctx.translate(540, y); ctx.scale(rp, rp); ctx.translate(-540, -y);
      RR(70, y - 95, 940, 190, 40); ctx.fillStyle = 'rgba(10,8,20,0.85)'; ctx.fill(); ctx.strokeStyle = rw[1]; ctx.lineWidth = 5; ctx.stroke();
      RR(110, y - 52, 250, 104, 52); ctx.fillStyle = rw[1]; ctx.fill(); txt(rw[0], 235, y + 4, 44, '#0A0A12');
      let x = 410; rw[2].forEach((u, k) => { const w = u === 1 ? 40 : 96; const on = (Math.floor(t * 7) % rw[2].length) === k;
        ctx.save(); if (on) { ctx.globalCompositeOperation = 'lighter'; blob(x + w / 2, y, 90, rw[1], 0.5); ctx.globalCompositeOperation = 'source-over'; }
        RR(x, y - 22, w, 44, 22); ctx.fillStyle = on ? '#FFFFFF' : rw[1]; ctx.fill(); ctx.restore(); x += w + 18; });
      ctx.restore();
    });
    sticker('EVERY BUTTON = ITS OWN CODE', 540, 1530, -3, COL.yellow, '#0A0A12', prog(t, wt(7, 'own') - 0.1, wt(7, 'own') + 0.3), 46);
  }
});
// 8 Decision
SC.push((lt, t) => {
  bg('#05304A', '#010A12'); ctx.save(); ctx.globalCompositeOperation = 'lighter'; blob(540, 850, 900, '#3EE7FF', 0.2); blob(900, 1600, 600, '#5CFF8A', 0.15); ctx.restore();
  bokeh(t, [COL.cyan, COL.green], 14, 61);
  const tS = wt(8, 'sensor'), tD = wt(8, 'decodes'), tE = wt(8, 'exactly');
  const vp = eo(prog(t, tE, tE + 0.8));
  const tvo = { x: 540, y: 900, w: 780, h: 440, t, show: 'space', ch: 6, vol: tE > 0 && t > tE - 0.2 ? 0.4 + 0.3 * vp : -1, volLabel: 'VOLUME ' + Math.round(16 + 8 * vp), bounce: Math.sin(Math.PI * prog(t, tE + 0.7, tE + 1.1)) };
  tvo.sensor = 0.55 + 0.45 * Math.max(0, Math.sin(t * 26));
  tv(tvo);
  const sp = tvSensor(tvo);
  pulses(-60, 1800, sp[0], sp[1], t, { color: COL.cyan, stop: 1.0 });
  label('IR SENSOR', sp[0], sp[1] + 12, 560, 1280, prog(t, tS - 0.05, tS + 0.6), COL.cyan, 'left');
  circleAnno(sp[0], sp[1], 64, 44, prog(t, tS + 0.15, tS + 0.5));
  const dp = prog(t, tD - 0.15, tD + 0.45);
  if (dp > 0) {
    ctx.save(); ctx.globalAlpha = clamp(dp * 2); ctx.translate(540, 1500);
    RR(-470, -95, 940, 190, 40); ctx.fillStyle = 'rgba(5,12,20,0.9)'; ctx.fill(); ctx.strokeStyle = COL.cyan; ctx.lineWidth = 4; ctx.stroke();
    const bits = '10110010'; for (let i = 0; i < bits.length; i++) { const show = dp * 8 > i; if (!show) continue; txt(bits[i], -400 + i * 52, 4, 62, bits[i] === '1' ? COL.green : '#7A8AA0', { font: 'Plex', weight: 600 }); }
    ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(40, 0); ctx.lineTo(110, 0); ctx.moveTo(90, -18); ctx.lineTo(112, 0); ctx.lineTo(90, 18); ctx.stroke();
    if (dp > 0.6) { RR(140, -52, 300, 104, 52); ctx.fillStyle = COL.green; ctx.fill(); txt('VOL +', 290, 4, 52, '#0A0A12'); }
    ctx.restore();
  }
  emoji('✅', 880, 690, 150, prog(t, tE + 0.6, tE + 0.9), 8);
  confetti(540, 760, tE + 0.65, t, 70);
});
// 9 Payoff
SC.push((lt, t) => {
  bg('#4A1406', '#120302'); ctx.save(); ctx.globalCompositeOperation = 'lighter'; blob(700, 900, 800, '#FF9A3D', 0.25); blob(200, 1500, 600, '#FF3B3B', 0.2); ctx.restore();
  bokeh(t, [COL.orange, COL.yellow], 12, 71);
  const tC = wt(9, 'cushion'), tDd = wt(9, 'dead'), tL = wt(9, 'light'), tR = wt(9, 'reach');
  const tvo = { x: 790, y: 860, w: 430, h: 250, t, show: 'space', ch: 6 };
  const r = { x: 230, y: 1500, rot: 36, s: 0.58 };
  const tip = remoteTip(r), sp = tvSensor(tvo);
  const cIn = eob(prog(t, tC - 0.3, tC + 0.1)), cOut = eio(prog(t, tL - 0.25, tL + 0.35));
  const mx = lerp(tip[0], sp[0], 0.5), my = lerp(tip[1], sp[1], 0.5);
  const cx = mx - cOut * 900, cy = lerp(-300, my, Math.min(1, cIn)) - cOut * 500;
  const blocking = cIn > 0.7 && cOut < 0.3;
  tvo.sensor = blocking ? 0 : 0.5 + 0.5 * Math.max(0, Math.sin(t * 26));
  tv(tvo); remote({ ...r, led: 0.6 });
  pulses(tip[0], tip[1], sp[0], sp[1], t, { color: COL.cyan, stop: blocking ? 0.42 : 1.0 });
  if (blocking) { const bx = lerp(tip[0], sp[0], 0.42), by = lerp(tip[1], sp[1], 0.42); sparks(bx, by, Math.floor(t * 6) / 6, t, COL.cyan, 12); }
  cushion(cx, cy, -12 - cOut * 50, 1);
  stamp('BLOCKED!', 540, 1240, -8, COL.red, prog(t, tDd - 0.15, tDd + 0.2), 100, 1 - prog(t, tL - 0.25, tL + 0.05));
  emoji('❌', sp[0] + 90, sp[1] - 120, 120, blocking ? prog(t, tC + 0.2, tC + 0.5) : 0);
  emoji('✅', sp[0] + 90, sp[1] - 120, 120, prog(t, tR - 0.1, tR + 0.2));
  sparks(sp[0], sp[1], tR, t, COL.green, 20);
});
// 10 Proof
SC.push((lt, t) => {
  bg('#1C0838', '#05010B'); ctx.save(); ctx.globalCompositeOperation = 'lighter'; blob(540, 1000, 900, '#9B5CFF', 0.28); blob(900, 1600, 600, '#FF4FA8', 0.2); ctx.restore();
  bokeh(t, [COL.purple, COL.pink], 16, 81);
  const tPf = wt(10, 'proof'), tCam = wt(10, 'camera'), tPr = wt(10, 'press'), tSee = wt(10, 'see');
  const flick = t > tPr + 0.1 ? (Math.sin(t * 50) > 0 ? 1 : 0.3) * (0.8 + 0.2 * Math.sin(t * 13)) : 0;
  const px = 540, py = 1180, pw = 520, ph = 980;
  cameraPhone(px, py, pw, ph, t, flick);
  label('FRONT CAMERA', px, py - ph / 2 + 40, 640, 650, prog(t, tCam - 0.1, tCam + 0.5), COL.yellow, 'left');
  const glowY = py - 16;
  circleAnno(px, glowY, 150, 110, prog(t, tPr + 0.35, tPr + 0.8));
  arrowAnno(920, 1500, px + 140, glowY + 90, prog(t, tPr + 0.55, tPr + 0.9));
  sticker('TRY IT', 230, 690, -8, COL.yellow, '#0A0A12', prog(t, tPf - 0.05, tPf + 0.3), 60, '');
  emoji('🤯', 860, 1550, 170, prog(t, tSee - 0.1, tSee + 0.25), 8);
});
// 11 CTA: like + subscribe
SC.push((lt, t) => {
  bg('#3A0718', '#0B0205'); ctx.save(); ctx.globalCompositeOperation = 'lighter'; blob(540, 1000, 850, '#FF3B3B', 0.25); blob(200, 1600, 600, '#FF4FA8', 0.2); ctx.restore();
  bokeh(t, [COL.red, COL.pink, COL.yellow], 16, 101);
  const tL = wt(11, 'like'), tS = wt(11, 'subscribe'), tH = wt(11, 'hidden');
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
});
// 12 Closer
SC.push((lt, t) => {
  bg('#3A0650', '#0A0114'); rays(540, 1100, t, '#FF3DF0', 0.09, 16);
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; blob(540, 1100, 800, '#FF4FA8', 0.25); ctx.restore();
  bokeh(t, [COL.pink, COL.cyan, COL.yellow], 18, 91);
  const r = { x: 470, y: 1300, rot: 30, s: 0.95 };
  remote({ ...r, led: Math.floor(t * 8) % 2 ? 1 : 0.3 });
  const tip = remoteTip(r);
  [COL.cyan, COL.pink, COL.yellow].forEach((c, i) => pulses(tip[0], tip[1], tip[0] + 600, tip[1] - 520 + i * 160, t + i * 0.3, { color: c, width: 11 }));
  sticker('SECRET CODE', 540, 1560, -4, COL.yellow, '#0A0A12', prog(t, wt(12, 'remember') - 0.05, wt(12, 'remember') + 0.3), 62);
  emoji('🔐', 880, 1420, 130, prog(t, wt(12, 'remember') + 0.2, wt(12, 'remember') + 0.5), 10);
});


function CUTS(idx) {
  if (idx === 3) return [wt(4, 'infrared') - 0.45];
  if (idx === 6) return [wt(7, 'thousands') - 0.35, wt(7, 'every', 1) - 0.3];
  return [];
}
function IMPACTS() {
  return [[wt(1, 'secret'), 18], [wt(2, 'wire'), 12], [wt(2, 'touch'), 12], [wt(9, 'cushion') + 0.08, 26], [wt(9, 'dead'), 18], [wt(8, 'exactly') + 0.65, 10]];
}
