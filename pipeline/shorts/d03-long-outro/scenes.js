// Day 3 long video outro.
const SC = [];
// 1 Recap: magnetron, water, plate, door
SC.push((lt, t) => {
  themeBg('dark', t, 7);
  const items = [['magnetron', 300, 960, 'MAGNETRON', COL.orange, (x, y) => magnetronCut(x, y, 0.55, t, { electrons: 1, swirl: 1, ring: 1 })],
    ['water', 780, 960, 'WATER', COL.cyan, (x, y) => waterMolecule(x, y, 0.85, Math.sin(t * 8) * 0.9, { charges: 1 })],
    ['plate', 300, 1480, 'PLATE', COL.yellow, (x, y) => hotSpotsTop(x, y, 0.42, t, { plate: 1, spin: t * 0.9 })],
    ['door', 780, 1480, 'DOOR', COL.pink, (x, y) => meshMacro(x, y - 10, 150, t, {})]];
  items.forEach(([w, x, y, name, col, draw]) => {
    const ta = wt(1, w), p = prog(t, ta - 0.25, ta + 0.15); if (p <= 0) return;
    const q = eob(p);
    ctx.save(); ctx.translate(x, y); ctx.scale(q, q); ctx.translate(-x, -y);
    RR(x - 220, y - 240, 440, 480, 36); ctx.fillStyle = 'rgba(8,10,20,0.85)'; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = col; ctx.stroke();
    ctx.save(); RR(x - 220, y - 240, 440, 480, 36); ctx.clip(); draw(x, y - 30); ctx.restore();
    txt(name, x, y + 190, 50, col, { stroke: 10 });
    ctx.restore();
  });
});
// 2 Like and subscribe
SC.push(T.cta(2, 117));
// 3 Question for the comments
SC.push(T.question({ theme: 'pink', seed: 15, prop: (x, y, s, t) => ovenFront(x, y, s * 0.5, t, { waves: 0.7, steam: 0.6 }), x: 320, y: 1350, s: 1,
  qAt: { beat: 3, word: 'surprised', off: -0.2 }, qx: 740, qy: 1000,
  emojis: [{ e: '💬', at: { beat: 3, word: 'comments' }, x: 820, y: 1520, size: 180 }],
  sticker: { text: 'TELL ME BELOW', at: { beat: 3, word: 'tell' }, y: 1760, emoji: '👇', bg: COL.cyan } }));
function CUTS(idx) { return []; }
function IMPACTS() { return []; }
