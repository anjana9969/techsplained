// Day 1 long video, sensor 3: the light sensor.
const SC = [];
// 1 Card
SC.push(T.chapter({ kicker: 'SENSOR 3', lines: ['LIGHT', 'SENSOR'], prop: '💡', seed: 85, theme: 'gold' }));
// 2 Sunny: screen brightens; dark room: it dims
SC.push((lt, t) => {
  const tS = wt(2, 'sunny'), tB = wt(2, 'brighter'), tD = wt(2, 'dark'), tDi = wt(2, 'dims');
  const night = eio(prog(t, tD - 0.4, tD + 0.3));
  themeBg('dark', t, 23);
  if (night < 1) { ctx.save(); ctx.globalAlpha = 1 - night; themeBg('gold', t, 5); ctx.save(); ctx.globalCompositeOperation = 'lighter'; rays(820, 700, t, '#FFE9A0', 0.18 * (1 - night)); ctx.restore(); ctx.restore(); }
  const up = eo(prog(t, tB - 0.3, tB + 0.4)), down = eo(prog(t, tDi - 0.2, tDi + 0.6));
  const level = lerp(lerp(0.55, 1, up), 0.32, down);
  callPhone({ x: 540, y: 1220, s: 0.9, rot: -4, t, content: homeScreen, screen: level });
  if (up > 0 && down < 1) glowDot(540, 1220, 520, '#FFFFFF', 0.22 * up * (1 - down));
  emoji('☀️', 860, 760, 190, prog(t, tS - 0.15, tS + 0.15) * (1 - night), 0);
  emoji('🌙', 860, 760, 170, prog(t, tD - 0.1, tD + 0.2), -10);
  sticker('AUTO BRIGHTNESS', 540, 1720, -5, COL.yellow, '#0A0A12', prog(t, wt(2, 'itself') - 0.1, wt(2, 'itself') + 0.2) * (1 - down), 50, '🔆');
  sticker('DIMS DOWN', 540, 1720, 5, COL.cyan, '#0A0A12', prog(t, tDi - 0.05, tDi + 0.25), 54, '🔅');
});
// 3 The sensor hides near the top of the screen
SC.push((lt, t) => {
  themeBg('teal', t, 31);
  const tT = wt(3, 'top'), tL = wt(3, 'light'), tS = wt(3, 'sensor');
  const z = eo(prog(lt, 0, 0.7));
  const o = { x: 540, y: lerp(1300, 1420, z), s: lerp(1.0, 1.35, z), rot: 0, t, content: homeScreen, xray: prog(t, tT - 0.1, tT + 0.4) };
  callPhone(o);
  const [sx, sy] = phoneSensor(o, 'd');
  circleAnno(sx, sy, 70, 60, prog(t, tL - 0.1, tL + 0.5), COL.yellow);
  if (t > tL) glowDot(sx, sy, 120, COL.yellow, 0.5 * prog(t, tL, tL + 0.4));
  label('LIGHT SENSOR', sx, sy, 560, 720, prog(t, tS - 0.2, tS + 0.3), COL.yellow, 'left');
});
// 4 Light in, electric current out: more light, more current
SC.push(T.meter({ theme: 'gold', seed: 41, title: 'ELECTRIC CURRENT', fromLevel: 0.12, toLevel: 0.92,
  riseAt: { beat: 4, word: 'more' }, peakAt: { beat: 4, word: 'current', nth: 1 }, threshold: 0.55,
  lowText: 'LITTLE LIGHT', highText: 'LOTS OF LIGHT', prop: '⚡', s: 0.6,
  emojis: [{ e: '☀️', at: { beat: 4, word: 'more' }, x: 880, y: 1640, size: 170 }],
  sticker: { text: 'LIGHT IN, CURRENT OUT', at: { beat: 4, word: 'electric' }, y: 655, bg: COL.cyan } }));
// 5 Sunlight can be 100 times brighter than a room: screen up to beat the glare
SC.push(T.counter({ theme: 'orange', seed: 43, from: 1, to: 100, from_at: { beat: 5, word: 'sunlight' }, to_at: { beat: 5, word: '100', off: 0.3 },
  format: v => Math.round(v) + 'x', unit: 'BRIGHTER THAN A ROOM', prop: '☀️', s: 0.75,
  sticker: { text: 'SCREEN UP!', at: { beat: 5, word: 'up' }, y: 720, emoji: '🔆', bg: COL.green } }));
// 6 In the dark: screen down, easy on the eyes, saves battery
SC.push((lt, t) => {
  themeBg('blue', t, 61);
  const tDn = wt(6, 'down'), tE = wt(6, 'eyes'), tBa = wt(6, 'battery');
  const dim = eo(prog(t, tDn - 0.4, tDn + 0.3));
  emoji('🌙', 220, 760, 150, prog(lt, 0, 0.3), -12);
  callPhone({ x: 540, y: 1200, s: 0.78, rot: 6, t, content: homeScreen, screen: lerp(0.9, 0.35, dim) });
  sticker('EASY ON YOUR EYES', 540, 1660, -4, COL.pink, '#FFFFFF', prog(t, tE - 0.1, tE + 0.2), 50, '👀');
  sticker('SAVES BATTERY', 540, 1790, 4, COL.green, '#0A0A12', prog(t, tBa - 0.1, tBa + 0.2), 50, '🔋');
});

function CUTS(idx) { return []; }
function IMPACTS() { return [[wt(1, 'sensor'), 14], [wt(5, '100'), 14]]; }
