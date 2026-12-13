// Day 5 long video outro: recap, subscribe line, question for the comments.
const SC = [];
// 1 Recap: the field powers the card, a one-time code, phones and watches use a token
SC.push((lt, t) => {
  themeBg('dark', t, 7);
  const items = [['magnetic', 540, 860, 'POWER FROM THE FIELD', COL.cyan, (x, y) => { readerSide(x, y + 30, t, { field: 1, current: 1, n: 3, rx: 60, ry: 45, label: false }); cardSide(x, y - 15, t, { current: 1, chip: 1 }); }],
    ['one-time', 540, 1210, 'A ONE-TIME CODE', COL.pink, (x, y) => codeTicket(x, y, 0.62, t, '7F3A 91C2', { used: (t % 3) > 1.5 ? 1 : 0 })],
    ['phones', 540, 1560, 'A TOKEN, NOT YOUR NUMBER', COL.yellow, (x, y) => { smartWatch(x - 250, y, 0.3, t, { screen: 'pay' }); txt('8402 •••• 0718', x + 90, y, 44, COL.yellow, { font: 'Plex', weight: 600 }); }]];
  items.forEach(([w, x, y, name, col, draw]) => {
    const ta = wt(1, w), p = prog(t, ta - 0.25, ta + 0.15); if (p <= 0) return;
    const q = eob(p);
    ctx.save(); ctx.translate(x, y); ctx.scale(q, q); ctx.translate(-x, -y);
    RR(x - 470, y - 160, 940, 320, 36); ctx.fillStyle = 'rgba(8,10,20,0.85)'; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = col; ctx.stroke();
    ctx.save(); RR(x - 470, y - 160, 940, 320, 36); ctx.clip(); draw(x, y - 10); ctx.restore();
    txt(name, x, y + 128, 40, col, { stroke: 8 });
    ctx.restore();
  });
});
// 2 Like and subscribe
SC.push(T.cta(2, 137));
// 3 Card, phone or watch? Tell me in the comments
SC.push((lt, t) => {
  themeBg('pink', t, 15);
  const tC = wt(3, 'card'), tP = wt(3, 'phone'), tW = wt(3, 'watch'), tCo = wt(3, 'comments');
  const pc = eob(prog(t, tC - 0.25, tC + 0.1)), pp = eob(prog(t, tP - 0.25, tP + 0.1)), pw = eob(prog(t, tW - 0.25, tW + 0.1));
  if (pc > 0) bankCard(250, 1050, 0.36 * pc, t, { rot: -10 });
  if (pp > 0) callPhone({ x: 540, y: 1080, s: 0.4 * pp, t, content: walletScreen({ state: 'hold' }) });
  if (pw > 0) smartWatch(830, 1060, 0.46 * pw, t, { rot: 8, screen: 'pay' });
  emoji('💬', 540, 1500, 180, prog(t, tCo - 0.3, tCo), 0);
  sticker('TELL ME BELOW', 540, 1700, -4, COL.cyan, '#0A0A12', prog(t, wt(3, 'tell') - 0.1, wt(3, 'tell') + 0.2), 56, '👇');
});
function CUTS(idx) { return []; }
function IMPACTS() { return []; }
