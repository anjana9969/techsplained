// Day 1 long video intro: a phone full of hidden senses, then the card for sensor 1.
const SC = [];
const ALL = ['light', 'prox', 'face', 'motion', 'compass', 'baro', 'gps'];

// 1 Hook: feel, see, hear, north
SC.push((lt, t) => {
  themeBg('purple', t, 3);
  const zp = eo(prog(lt, 0, 0.6));
  callPhone({ x: 540, y: 1190 + Math.sin(t * 2) * 12, s: 0.82 * (0.9 + 0.1 * zp), rot: -6 + Math.sin(t * 1.3) * 3, t, content: homeScreen });
  [['✋', 'feel', 220, 820, -10], ['👀', 'see', 860, 820, 8], ['👂', 'hear', 200, 1560, -8], ['🧭', 'north', 870, 1560, 10]]
    .forEach(([e, w, x, y, r]) => { const ta = wt(1, w); emoji(e, x, y + Math.sin(t * 3 + x) * 8, 170, prog(t, ta - 0.12, ta + 0.18), r); });
});
// 2 Question: how many senses?
SC.push(T.question({ theme: 'blue', seed: 9, prop: (x, y, s, t) => callPhone({ x, y, s: s * 0.62, rot: -10, t, content: homeScreen }),
  x: 330, y: 1300, s: 1, qAt: { beat: 2, word: 'senses', off: -0.2 }, qx: 720, qy: 1050,
  emojis: [{ e: '🤔', at: { beat: 2, word: 'really' }, x: 820, y: 1640 }] }));
// 3 A whole team of tiny sensors (x-ray), smaller than rice
SC.push((lt, t) => {
  themeBg('teal', t, 11);
  const t0 = wt(3, 'team'), tR = wt(3, 'rice');
  const lit = {}, labels = {};
  ALL.forEach((k, i) => { lit[k] = prog(t, t0 + i * 0.34 - 0.1, t0 + i * 0.34 + 0.2); labels[k] = prog(t, t0 + i * 0.34, t0 + i * 0.34 + 0.4); });
  xrayPhone(540, 1180, 0.8, t, { lit, labels, open: 1 });
  emoji('🍚', 540, 1745, 120, prog(t, tR - 0.15, tR + 0.15), -6);
  sticker('SMALLER THAN RICE', 540, 1600, -4, COL.yellow, '#0A0A12', prog(t, tR - 0.1, tR + 0.2), 50, '');
});
// 4 Let's open one up and meet them
SC.push((lt, t) => {
  themeBg('dark', t, 21);
  const tO = wt(4, 'open'), tM = wt(4, 'meet');
  const op = eio(prog(t, tO - 0.2, tO + 0.8));
  const lit = {}; ALL.forEach((k, i) => { lit[k] = prog(t, tO + 0.4 + i * 0.12, tO + 0.7 + i * 0.12) * (0.75 + 0.25 * Math.sin(t * 5 + i)); });
  xrayPhone(540, 1200, 0.82, t, { lit, open: op, rot: -4 + 4 * op });
  sticker('MEET THE TEAM', 540, 760, -5, COL.pink, '#FFFFFF', prog(t, tM - 0.1, tM + 0.2), 60, '👋');
});
// 5 Card: sensor 1, the motion sensor
SC.push(T.chapter({ kicker: 'SENSOR 1', lines: ['MOTION', 'SENSOR'], prop: '📳', seed: 81 }));

function CUTS(idx) { return []; }
function IMPACTS() { return [[wt(1, 'phone'), 12], [wt(5, 'sensor'), 14]]; }
