// Day 3 Short 1: what the lines on a barcode mean (template-based)

// EAN-13 style pattern (illustrative): 95 modules, 1 = black
const DIGITS = '012345678900';
const BARS = (() => {
  const L = ['0001101', '0011001', '0010011', '0111101', '0100011', '0110001', '0101111', '0111011', '0110111', '0001011'];
  const R = L.map(c => c.split('').map(b => b === '1' ? '0' : '1').join(''));
  let s = '101';
  for (let i = 0; i < 6; i++) s += L[+DIGITS[i]];
  s += '01010';
  for (let i = 6; i < 12; i++) s += R[+DIGITS[i]];
  return s + '101';
})();
function barcodeProp(x, y, s, t, o = {}) {
  const w = 760, h = 420, m = w / BARS.length;
  ctx.save(); ctx.translate(x, y); ctx.rotate((o.rot || 0) * Math.PI / 180); ctx.scale(s, s);
  ctx.save(); ctx.globalAlpha = 0.5; blob(10, 30, 520, '#000000', 0.6); ctx.restore();
  RR(-w / 2 - 50, -h / 2 - 50, w + 100, h + 160, 30); ctx.fillStyle = '#FFFFFF'; ctx.fill();
  for (let i = 0; i < BARS.length; i++) if (BARS[i] === '1') {
    const guard = i < 3 || (i >= 45 && i < 50) || i >= 92;
    ctx.fillStyle = o.hi && o.hi(i) ? COL.pink : '#0A0A12';
    ctx.fillRect(-w / 2 + i * m, -h / 2, m + 0.6, h + (guard ? 40 : 0));
  }
  ctx.fillStyle = '#0A0A12'; ctx.font = '600 58px Plex'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('5', -w / 2 - 25, h / 2 + 55);
  for (let i = 0; i < 12; i++) {
    const gx = i < 6 ? -w / 2 + (3 + i * 7 + 3.5) * m : -w / 2 + (50 + (i - 6) * 7 + 3.5) * m;
    ctx.fillStyle = o.digitGlow && o.digitGlow(i) ? COL.pink : '#0A0A12';
    ctx.fillText(DIGITS[i] === undefined ? '' : DIGITS[i], gx, h / 2 + 55);
  }
  ctx.restore();
}
function laser(x, y, s, t, a = 1, sweep = 0) {
  if (a <= 0) return;
  const w = 760 * s, yy = y + Math.sin(t * 6) * 6 + sweep;
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  ctx.fillStyle = rgba('#FF2A2A', 0.85 * a); ctx.fillRect(x - w / 2 - 80 * s, yy - 4, w + 160 * s, 8);
  blob(x, yy, w * 0.6, '#FF2A2A', 0.25 * a);
  ctx.restore();
}
function priceTag(x, y, p, text) {
  if (p <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.rotate(-0.08); ctx.scale(p, p);
  RR(-210, -80, 420, 160, 28); ctx.fillStyle = COL.green; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = '#FFFFFF'; ctx.stroke();
  txt(text, 0, 4, 76, '#0A0A12'); ctx.restore();
}

const SC = [];
// 1 Hook
function hookScene(lt, t, b) {
  themeBg('purple', t, 1);
  barcodeProp(540, 1180 + Math.sin(t * 2) * 12, 1.05, t, { rot: -6 + Math.sin(t * 1.3) * 2 });
  laser(540, 1150, 1.05, t, 0.6 + 0.4 * Math.sin(t * 9));
}
SC.push((lt, t) => {
  hookScene(lt, t);
  overlays({ sticker: { text: 'SECRET MESSAGE', at: { beat: 1, word: 'secret' }, emoji: '🤫', y: 720 },
             emojis: [{ e: '👀', at: { beat: 1, word: 'lines' }, x: 880, y: 1640 }] }, t);
});
// 2 Moment: beep + price
SC.push((lt, t) => {
  themeBg('green', t, 5);
  const tB = wt(2, 'beep'), tP = wt(2, 'price');
  const slide = eo(prog(lt, 0, 0.6));
  barcodeProp(lerp(-300, 540, slide), 1250, 0.85, t, { rot: -4 });
  laser(540, 1230, 0.85, t, prog(t, tB - 0.25, tB));
  if (t > tB && t < tB + 0.25) { ctx.save(); ctx.fillStyle = 'rgba(255,60,60,0.25)'; ctx.fillRect(0, 0, W, H); ctx.restore(); }
  priceTag(540, 820, eob(prog(t, tP - 0.15, tP + 0.25)), 'Rs. 250');
  emoji('🛒', 880, 1700, 140, prog(t, wt(2, 'bag') - 0.2, wt(2, 'bag') + 0.1), 8);
  stamp('BEEP!', 260, 1700, -10, COL.yellow, prog(t, tB - 0.05, tB + 0.2), 96);
});
// 3 Question
SC.push(T.question({ prop: (x, y, s, t) => barcodeProp(x, y, s * 0.75, t, { rot: -10 }), x: 330, y: 1500, s: 0.9, qAt: { beat: 3, word: 'price', off: -0.1 }, qx: 650, qy: 980,
  emojis: [{ e: '🤔', at: { beat: 3, word: 'turn' }, x: 860, y: 1650 }] }));
// 4 Inside: it's a number; bars and gaps stand for digits
SC.push((lt, t) => {
  themeBg('teal', t, 11);
  const tN = wt(4, 'number'), tW = wt(4, 'widths'), tG = wt(4, 'gaps'), tD = wt(4, 'digits');
  const grp = Math.floor(((t - tD) * 4) % 12);
  barcodeProp(540, 1250, 1.0, t, {
    hi: i => t > tW && t < tG - 0.1 && BARS[i] === '1' && i % 2 === 0,
    digitGlow: i => t > tD && i === grp,
  });
  const np = eob(prog(t, tN - 0.2, tN + 0.2));
  if (np > 0) { ctx.save(); ctx.translate(540, 760); ctx.scale(np, np); txt('5 012345 678900', 0, 0, 78, COL.yellow, { font: 'Plex', weight: 600, stroke: 10 }); ctx.restore(); }
  if (t > tG - 0.1) { ctx.save(); ctx.globalAlpha = prog(t, tG - 0.1, tG + 0.2) * (t < tD ? 1 : 0.4); ctx.strokeStyle = COL.pink; ctx.lineWidth = 6; RR(540 - 380 + 120, 1250 - 210, 60, 420, 8); ctx.stroke(); ctx.restore(); }
  label('BAR WIDTHS = DIGITS', 540, 1480, 300, 1700, prog(t, tD - 0.1, tD + 0.4), COL.green, 'left');
});
// 5 Twist: it only sees light
SC.push(T.statement({ theme: 'red', lines: ['IT ONLY', 'SEES LIGHT'], at: { beat: 5, word: 'only' }, prop: '👀', propY: 1580, s: 0.6,
  stamp: { text: 'NO NUMBERS', at: { beat: 5, word: 'numbers' }, y: 760, color: COL.orange, size: 70 } }));
// 6 Clue: bright gaps, dark bars -> a pattern
SC.push((lt, t) => {
  themeBg('dark', t, 21);
  const tR = wt(6, 'red'), tBr = wt(6, 'brightly'), tH = wt(6, 'hardly'), tS = wt(6, 'sensor'), tPa = wt(6, 'pattern');
  barcodeProp(540, 960, 0.85, t, {});
  const sweep = clamp((t - tR) / 3.2);
  const w = 760 * 0.85, lx = 540 - w / 2;
  laser(540, 940, 0.85, t, prog(t, tR - 0.2, tR + 0.1));
  // reflected light signal drawn as it is read
  const gx = 110, gy = 1460, gw = 860, gh = 220;
  RR(gx - 20, gy - gh / 2 - 60, gw + 40, gh + 120, 26); ctx.fillStyle = 'rgba(6,10,16,0.85)'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.15)'; ctx.lineWidth = 3; ctx.stroke();
  txt('LIGHT BOUNCING BACK', gx + 10, gy - gh / 2 - 22, 34, COL.yellow, { align: 'left', font: 'Plex', weight: 600 });
  const read = prog(t, tBr - 0.4, tS + 0.4);
  ctx.save(); ctx.strokeStyle = COL.yellow; ctx.lineWidth = 6; ctx.shadowColor = COL.yellow; ctx.shadowBlur = 14; ctx.beginPath();
  const n = BARS.length, upto = Math.floor(n * read);
  for (let i = 0; i < upto; i++) { const x0 = gx + (i / n) * gw, x1 = gx + ((i + 1) / n) * gw, v = BARS[i] === '1' ? gy + gh / 2 - 10 : gy - gh / 2 + 30; if (i === 0) ctx.moveTo(x0, v); else ctx.lineTo(x0, v); ctx.lineTo(x1, v); }
  ctx.stroke(); ctx.restore();
  label('WHITE GAP = BRIGHT', lx + 30, 940, 140, 700, prog(t, tBr - 0.1, tBr + 0.4), COL.yellow, 'left');
  label('BLACK BAR = DARK', lx + w - 30, 960, 940, 1250, prog(t, tH - 0.1, tH + 0.4), COL.pink, 'right');
  emoji('📡', 900, 1760, 120, prog(t, tS - 0.1, tS + 0.2), 8);
  sticker('= THE NUMBER', 380, 1780, -5, COL.green, '#0A0A12', prog(t, tPa + 0.6, tPa + 0.9), 52, '');
});
// 7 Decision: number -> computer -> product + price
SC.push(T.steps({ theme: 'teal', items: [
  { prop: (x, y, s, t) => barcodeProp(x, y, s * 0.55, t, {}), text: '5 012345 678900', at: { beat: 7, word: 'then' }, size: 44, s: 0.9 },
  { prop: '🖥️', text: 'LOOK IT UP', at: { beat: 7, word: 'looks' } },
  { prop: '🧃', text: 'JUICE: Rs. 250', at: { beat: 7, word: 'product' }, color: COL.green },
] }));
// 8 Payoff: the price isn't in the barcode
SC.push((lt, t) => {
  themeBg('pink', t, 31);
  const tTw = wt(8, 'twist:'), tIs = wt(8, 'isn\'t'), tNu = wt(8, 'number');
  barcodeProp(540, 1150, 0.8, t, { digitGlow: () => t > tNu });
  priceTag(780, 820, eob(prog(t, tTw - 0.2, tTw + 0.2)), 'Rs. 250');
  if (t > tIs) emoji('❌', 780, 820, 230, prog(t, tIs - 0.05, tIs + 0.2));
  sticker('PLOT TWIST', 300, 760, -8, COL.yellow, '#0A0A12', prog(t, tTw - 0.15, tTw + 0.15), 58, '🤯');
  label('ONLY A PRODUCT NUMBER', 540, 1360, 220, 1640, prog(t, tNu - 0.2, tNu + 0.3), COL.cyan, 'left');
});
// 9 Surprise: the first scan was chewing gum, 1974
SC.push(T.counter({ theme: 'gold', from: 2026, to: 1974, from_at: { beat: 9, word: 'first', off: -0.3 }, to_at: { beat: 9, word: '1974', off: 0.2 },
  format: v => String(Math.round(v)), prop: '🍬', s: 0.75, unit: 'FIRST EVER SCAN', sticker: { text: 'A PACK OF GUM!', at: { beat: 9, word: 'gum' }, y: 720 } }));
// 10 CTA
SC.push(T.cta(10, 109));
// 11 Closer -> loops into the hook
SC.push((lt, t) => {
  hookScene(lt, t);
  overlays({ stamp: { text: 'BEEP!', at: { beat: 11, word: 'beep' }, x: 300, y: 1700, rot: -10, color: COL.yellow, size: 90 } }, t);
});

function CUTS(idx) { return []; }
function IMPACTS() { return [[wt(1, 'secret'), 14], [wt(2, 'beep'), 18], [wt(5, 'only'), 14], [wt(8, 'twist:'), 16], [wt(8, 'isn\'t'), 12], [wt(9, '1974'), 14]]; }
