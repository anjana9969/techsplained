// Generic scenes for videos made on the owner's PC by publish/pc/ts_make.py (no Claude).
// ts_make.py writes auto.js with window.AUTO = {seed, beats: [...]}; each beat has:
//   role: 'hook' | 'intro' | 'answer' | 'wow' | 'cta' | 'closer' | 'title' | 'ask'
//   props: emoji list, keys: [{w, n, text}] (word to time a sticker on, nth occurrence in the beat, sticker text),
//   q: {w, n} (hook question: when the big ? pops), num: {w, n, value, dec, unit} (a number to count up),
//   lines: ['BIG', 'TEXT'] (intro / title), count (title: the big number)
const SC = [];
const _A = window.AUTO || { beats: [] };
const _TH = ['purple', 'blue', 'teal', 'orange', 'green', 'pink', 'gold', 'dark', 'red'];
const _SCOL = [[COL.yellow, '#0A0A12'], [COL.cyan, '#0A0A12'], [COL.pink, '#FFFFFF'], [COL.green, '#0A0A12'], [COL.orange, '#0A0A12']];
function _th(i) { return _TH[(i * 2 + (_A.seed || 0)) % _TH.length]; }
function _kt(b, k) { return wt(b.beat, k.w, k.n || 0); }
function _start(b) { return B[b.beat - 1].start; }
// key-word stickers: alternate between the top (y 760) and the bottom (y 1600) of the picture
function _stickers(b, t, top = 760, bottom = 1600) {
  const ks = b.keys || [];
  ks.forEach((k, j) => {
    const t0 = _kt(b, k), next = ks[j + 2] ? _kt(b, ks[j + 2]) - 0.15 : 1e9;
    if (t > next) return;
    const [bgc, fg] = _SCOL[(j + (_A.seed || 0)) % _SCOL.length];
    const size = k.text.length > 14 ? 46 : 56;
    sticker(k.text, 540, j % 2 ? bottom : top, j % 2 ? 3 : -4, bgc, fg, prog(t, t0 - 0.1, t0 + 0.2), size, '');
  });
}
function _float(t, k = 1) { return Math.sin(t * 2 * k) * 14; }
// the hook picture (also the closer, so the Short loops)
function _hookPic(b0, t, i) {
  themeBg(_th(0), t, 3);
  const ps = b0.props || ['💡'];
  drawProp(ps[0], 540, 1150 + _float(t), 1.25, t, { rot: Math.sin(t * 1.3) * 4 });
  if (ps[1]) drawProp(ps[1], 830, 1530 + _float(t, 1.3), 0.45, t, { rot: 8 });
}
function _hook(b, i) {
  return (lt, t) => {
    _hookPic(b, t, i);
    if (b.q) bigQ(840, 880, eob(prog(t, _kt(b, b.q) - 0.2, _kt(b, b.q) + 0.25)), t, 250);
    _stickers(b, t);
  };
}
function _closer(b, i) {
  const b0 = _A.beats[0];
  return (lt, t) => { _hookPic(b0, t, i); };  // the same picture the hook starts with, so the Short loops
}
function _intro(b, i) {
  return T.statement({ theme: _th(i), seed: 11 + i, lines: b.lines || ["LET'S", 'FIND OUT!'], at: _start(b) - 0.05, size: 116,
    color: COL.yellow, prop: (b.props || [])[0] || '🔍', propY: 1560, s: 0.55, y: 1080 });
}
function _counter(b, i) {
  const n = b.num;
  return (lt, t) => {
    themeBg(_th(i), t, 21 + i);
    const tn = _kt(b, n), p = eo(prog(t, tn - 0.35, tn + 0.5));
    const v = lerp(0, n.value, p);
    const str = v.toLocaleString('en-US', { minimumFractionDigits: n.dec || 0, maximumFractionDigits: n.dec || 0 });
    drawProp((b.props || [])[0], 540, 1450 + _float(t), 0.6, t);
    ctx.save(); ctx.translate(540, 1000); const pop = 1 + 0.06 * Math.sin(Math.PI * clamp((t - tn - 0.5) / 0.3)); ctx.scale(pop, pop);
    ctx.globalCompositeOperation = 'lighter'; blob(0, 0, 420, COL.yellow, 0.3); ctx.globalCompositeOperation = 'source-over';
    const sz = str.length > 7 ? 150 : 190;
    if (p > 0) txt(str, 0, 0, sz, COL.yellow, { stroke: 16 });
    ctx.restore();
    if (n.unit && p > 0) txt(n.unit, 540, 1150, n.unit.length > 16 ? 48 : 64, '#FFFFFF', { stroke: 10 });
    const ks = (b.keys || []).filter(k => !(k.w === n.w && (k.n || 0) === (n.n || 0)));
    if (b.role === 'wow') stamp('ONE MORE THING!', 540, 1000, -5, COL.pink, prog(t, _start(b) - 0.05, _start(b) + 0.3), 70, 1 - prog(t, tn - 0.6, tn - 0.35));
    _stickers(Object.assign({}, b, { keys: ks }), t, 760, 1640);
  };
}
// x-ray look: the outer prop, a scan line, then the inner prop
function _reveal(b, i) {
  return (lt, t) => {
    bg('#03303A', '#010B10'); grid('#3EE7FF', 0.07, 90, t);
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; blob(540, 1150, 800, '#1FD1C2', 0.2); ctx.restore();
    const ps = b.props || ['💡'], k0 = (b.keys || [])[0], t0 = k0 ? _kt(b, k0) - 0.3 : _start(b) + 0.3;
    const p = prog(t, t0, t0 + 0.9), y = 1170, s = 1.15;
    drawProp(ps[0], 540, y, s, t, { alpha: 1 - 0.65 * p });
    if (p > 0) {
      ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, lerp(y - 420 * s, y + 420 * s, p)); ctx.clip();
      drawProp(ps[1] || ps[0], 540, y, s * 0.75, t, { glow: COL.cyan }); ctx.restore();
      if (p < 1) { const sy = lerp(y - 420 * s, y + 420 * s, p); ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rgba(COL.cyan, 0.7); ctx.fillRect(60, sy - 4, W - 120, 8); blob(540, sy, 360, COL.cyan, 0.3); ctx.restore(); }
    }
    _stickers(b, t);
  };
}
// one big prop that pops at the first key word
function _hero(b, i) {
  return (lt, t) => {
    themeBg(_th(i), t, 31 + i);
    const ps = b.props || ['💡'], k0 = (b.keys || [])[0], t0 = k0 ? _kt(b, k0) : _start(b);
    const zp = eo(prog(t, t0 - 0.1, t0 + 0.4));
    drawProp(ps[0], 540, 1170 + _float(t), 1.15 * (1 + 0.12 * zp) * (0.9 + 0.1 * eo(prog(lt, 0, 0.4))), t, { rot: Math.sin(t * 1.3) * 4 });
    const k1 = (b.keys || [])[1];
    if (ps[1] && k1) emoji(ps[1], 850, 920, 170, prog(t, _kt(b, k1) - 0.2, _kt(b, k1) + 0.1), 10);
    _stickers(b, t);
  };
}
// two props with something travelling between them
function _pair(b, i) {
  return (lt, t) => {
    themeBg(_th(i), t, 41 + i);
    const ps = b.props || ['💡'], A = [270, 1300], Bp = [810, 1020];
    drawProp(ps[0], A[0], A[1] + _float(t), 0.72, t, { rot: -6 });
    drawProp(ps[1] || '✨', Bp[0], Bp[1] + _float(t, 1.2), 0.72, t, { rot: 6, alpha: prog(lt, 0.1, 0.5) });
    const k0 = (b.keys || [])[0], tg = k0 ? _kt(b, k0) : _start(b) + 0.3;
    pulses(A[0] + 110, A[1] - 90, Bp[0] - 110, Bp[1] + 90, t, { color: COL.yellow, stop: Math.min(1.01, prog(t, tg - 0.4, tg + 0.5) * 1.1) });
    _stickers(b, t);
  };
}
function _wow(b, i) {
  return (lt, t) => {
    themeBg('gold', t, 51 + i);
    const ps = b.props || ['🤯'];
    stamp('ONE MORE THING!', 540, 760, -5, COL.pink, prog(t, _start(b) - 0.05, _start(b) + 0.3), 70, 1 - prog(t, (b.keys && b.keys[0] ? _kt(b, b.keys[0]) : 1e9) - 0.4, (b.keys && b.keys[0] ? _kt(b, b.keys[0]) : 1e9) - 0.2));
    drawProp(ps[0], 540, 1170 + _float(t), 1.1, t, { rot: Math.sin(t * 1.3) * 5 });
    emoji('🤯', 860, 1520, 150, prog(t, _start(b) + 0.2, _start(b) + 0.5), 8);
    _stickers(b, t);
  };
}
// compilation intro: a big number and the topics popping in a ring
function _title(b, i) {
  return (lt, t) => {
    themeBg('purple', t, 61);
    const ps = b.props || [];
    ps.forEach((e, j) => { const a = -Math.PI / 2 + j * 2 * Math.PI / Math.max(1, ps.length), r = 380;
      emoji(e, 540 + Math.cos(a) * r, 1180 + Math.sin(a) * r * 1.1, 130, prog(t, _start(b) + 0.15 * j, _start(b) + 0.15 * j + 0.3), 0); });
    const p = eob(prog(t, _start(b) - 0.1, _start(b) + 0.3));
    if (p > 0) { ctx.save(); ctx.translate(540, 1150); ctx.scale(p, p); txt(String(b.count || ''), 0, -40, 300, COL.yellow, { stroke: 20 });
      (b.lines || []).forEach((ln, j) => txt(ln, 0, 150 + j * 90, 76, '#FFFFFF', { stroke: 12 })); ctx.restore(); }
  };
}
function _ask(b, i) {
  return T.hero({ prop: '💬', theme: 'blue', seed: 71, s: 1.1, y: 1180 });
}

_A.beats.forEach((b, i) => {
  if (b.role === 'cta') SC.push(T.cta(b.beat, 101 + i));
  else if (b.role === 'hook') SC.push(_hook(b, i));
  else if (b.role === 'closer') SC.push(_closer(b, i));
  else if (b.role === 'intro') SC.push(_intro(b, i));
  else if (b.role === 'title') SC.push(_title(b, i));
  else if (b.role === 'ask') { const f = _ask(b, i); SC.push((lt, t) => { f(lt, t); _stickers(b, t); }); }
  else if (b.num) SC.push(_counter(b, i));
  else if (b.role === 'wow') SC.push(_wow(b, i));
  else if ((b.own || 0) < 2) SC.push(_hero(b, i));  // one picture only: no x-ray or travel between two things
  else SC.push([_reveal, _hero, _pair][(b.variant !== undefined ? b.variant : i) % 3](b, i));
});
function IMPACTS() {
  const out = [];
  _A.beats.forEach(b => { if (b.num) out.push([_kt(b, b.num) + 0.5, 10]); if (b.role === 'wow' && b.keys && b.keys[0]) out.push([_kt(b, b.keys[0]), 8]); });
  return out;
}
