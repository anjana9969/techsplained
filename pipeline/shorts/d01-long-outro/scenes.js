// Day 1 long video outro.
const SC = [];
const KEYS = [['motion', 'motion'], ['prox', 'proximity'], ['light', 'light'], ['compass', 'compass'], ['baro', 'pressure'], ['gps', 'gps'], ['face', 'face']];
// 1 Recap: every sensor lights up, then "7 hidden senses"
SC.push((lt, t) => {
  themeBg('dark', t, 7);
  const lit = {}, labels = {};
  KEYS.forEach(([k, w]) => { const ta = wt(1, w); lit[k] = prog(t, ta - 0.12, ta + 0.15); labels[k] = prog(t, ta - 0.1, ta + 0.35); });
  const t7 = wt(1, '7'), tP = wt(1, 'pocket');
  xrayPhone(540, 1180, 0.8, t, { lit, labels, open: 1 });
  stamp('7 HIDDEN SENSES', 540, 1700, -5, COL.yellow, prog(t, t7 - 0.05, t7 + 0.25), 76);
  if (t > tP) confetti(540, 1180, tP, t, 60);
});
// 2 Like and subscribe
SC.push(T.cta(2, 111));
// 3 Question for the comments
SC.push(T.question({ theme: 'pink', seed: 15, prop: (x, y, s, t) => xrayPhone(x, y, s * 0.5, t, { lit: { motion: 1, light: 1, compass: 1, baro: 1, gps: 1, face: 1, prox: 1 } }),
  x: 320, y: 1300, s: 1, qAt: { beat: 3, word: 'surprised', off: -0.2 }, qx: 740, qy: 1020,
  emojis: [{ e: '💬', at: { beat: 3, word: 'comments' }, x: 800, y: 1560, size: 180 }],
  sticker: { text: 'TELL ME BELOW', at: { beat: 3, word: 'tell' }, y: 1760, emoji: '👇', bg: COL.cyan } }));

function CUTS(idx) { return []; }
function IMPACTS() { return [[wt(1, '7'), 14]]; }
