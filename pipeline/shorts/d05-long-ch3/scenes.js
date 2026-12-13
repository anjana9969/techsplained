// Day 5 long video, chapter 3: the one-time code (cryptogram) that stops copying.
const SC = [];
const CODES = ['7F3A 91C2', '2B9E 04D7', 'C5A1 6F38'];
// 1 Chapter card
SC.push(T.chapter({ kicker: 'CHAPTER 3', lines: ['THE ONE-TIME', 'CODE'], prop: '🎟️', seed: 85, theme: 'pink' }));
// 2 If the card sends its details through the air, couldn't someone copy them and pay later?
SC.push((lt, t) => {
  themeBg('dark', t, 53);
  const tAi = wt(2, 'air'), tCo = wt(2, 'copy'), tLa = wt(2, 'later');
  bankCard(280, 960, 0.46, t, { rot: -8, chip: 1 });
  payTerminal(820, 1060, 0.55, t, { screen: 'read', ripple: 0.5 });
  const fl = prog(t, tAi - 0.6, tAi);
  if (fl > 0) photonPath([[360, 950], [720, 960]], t, { reach: fl, color: COL.green, speed: 500, spacing: 60, r: 11 });
  const sp = eob(prog(t, tCo - 0.6, tCo - 0.2));
  if (sp > 0) {
    emoji('🕵️', 280, 1480, 220 * sp, 1, -6);
    ctx.save(); ctx.strokeStyle = rgba(COL.green, 0.7); ctx.lineWidth = 5; ctx.setLineDash([10, 10]); ctx.beginPath(); ctx.moveTo(540, 960); ctx.quadraticCurveTo(560, 1250, 520, 1430); ctx.stroke(); ctx.restore();
    bankCard(700, 1480, 0.36 * sp, t, { rot: 8, color: ['#5E667A', '#2A2F3B'], name: 'COPY' });
  }
  sticker('COPY IT...', 540, 760, -4, COL.pink, '#FFFFFF', prog(t, tCo - 0.1, tCo + 0.2) * (t < tLa - 0.2 ? 1 : 0), 56, '📋');
  sticker('...AND PAY LATER?', 540, 760, 3, COL.orange, '#0A0A12', prog(t, tLa - 0.1, tLa + 0.2), 54, '🤔');
});
// 3 That's where the chip gets clever
SC.push((lt, t) => {
  themeBg('purple', t, 55);
  const tCh = wt(3, 'chip'), tCl = wt(3, 'clever');
  const z = eo(prog(lt, 0, 0.8)), s = lerp(0.9, 1.5, z);
  bankCard(540 + 270 * s * 0.6 * z, 1150, s, t, { chip: prog(t, tCh - 0.2, tCh + 0.2) });
  emoji('🧠', 820, 820, 150, prog(t, tCl - 0.2, tCl + 0.1), 10);
  sticker('THE CLEVER CHIP', 540, 1620, -4, COL.green, '#0A0A12', prog(t, tCl - 0.1, tCl + 0.2), 58, '✨');
});
// 4 Every tap: a brand-new secret code, just for that one payment
SC.push((lt, t) => {
  themeBg('blue', t, 57);
  const tEv = wt(4, 'every'), tBr = wt(4, 'brand-new'), tSe = wt(4, 'code'), tOn = wt(4, 'one');
  bankCard(300, 900, 0.42, t, { rot: -6, chip: 1 });
  const [chx, chy] = cardChipPt(300, 900, 0.42, -6);
  [[tBr, 0], [tBr + 0.9, 1], [tBr + 1.8, 2]].forEach(([ta, k]) => {
    const p = eob(prog(t, ta - 0.25, ta + 0.1)); if (p <= 0) return;
    const ty = 1140 + k * 200;
    ctx.save(); ctx.globalAlpha = clamp(p); codeTicket(lerp(chx, 600, clamp(p)), lerp(chy, ty, clamp(p)), 0.78 * p, t, CODES[k], { rot: -3 + k * 3 }); ctx.restore();
  });
  sticker('EVERY TAP', 760, 820, 5, COL.cyan, '#0A0A12', prog(t, tEv - 0.1, tEv + 0.2), 52, '👆');
  if (t > tSe - 0.1) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; blob(600, 1340, 420, COL.pink, 0.18 * prog(t, tSe - 0.1, tSe + 0.3)); ctx.restore(); }
  stamp('ONE CODE PER PAYMENT', 540, 1720, -4, COL.yellow, prog(t, tOn - 0.1, tOn + 0.2), 58);
});
// 5 The chip uses a secret key that's locked inside, and is never sent out
SC.push((lt, t) => {
  xrayChip(t);
  const tKe = wt(5, 'key'), tLo = wt(5, 'locked'), tNe = wt(5, 'never'), tOu = wt(5, 'out');
  emoji('🔑', 540, 1140, 230, prog(t, tKe - 0.3, tKe), -14);
  const lp = prog(t, tLo - 0.3, tLo);
  if (lp > 0) { ctx.save(); ctx.globalAlpha = lp; lockIcon(540, 1330, 2.2 * eob(lp), 0, COL.yellow); ctx.restore(); }
  const np = prog(t, tNe - 0.2, tNe + 0.3);
  if (np > 0) { arrowAnno(700, 1180, 1000, 1000, np, COL.red); ctx.save(); ctx.translate(870, 1080); ctx.lineCap = 'round'; ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 16; const q = eo(prog(t, tNe + 0.2, tOu + 0.2));
    ctx.beginPath(); ctx.moveTo(-50, -50); ctx.lineTo(-50 + 100 * q, -50 + 100 * q); ctx.moveTo(50, -50); ctx.lineTo(50 - 100 * q, -50 + 100 * q); ctx.stroke(); ctx.restore(); }
  sticker('SECRET KEY', 540, 760, -4, COL.yellow, '#0A0A12', prog(t, tKe - 0.1, tKe + 0.2), 58, '🔑');
  stamp('NEVER SENT OUT', 540, 1700, -5, COL.red, prog(t, tOu - 0.1, tOu + 0.2), 72);
});
function xrayChip(t) {
  bg('#03303A', '#010B10'); grid('#3EE7FF', 0.07, 90, t); ctx.save(); ctx.globalCompositeOperation = 'lighter'; blob(540, 1200, 700, '#1FD1C2', 0.16); ctx.restore();
  RR(240, 900, 600, 600, 60); let g = ctx.createLinearGradient(240, 900, 840, 1500); g.addColorStop(0, '#FFF2B8'); g.addColorStop(0.5, '#E8B84A'); g.addColorStop(1, '#9A7012');
  ctx.fillStyle = g; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = '#6A4A08'; ctx.stroke();
  RR(300, 960, 480, 480, 40); ctx.fillStyle = 'rgba(10,12,20,0.88)'; ctx.fill();
  ctx.strokeStyle = rgba(COL.cyan, 0.25); ctx.lineWidth = 3; for (let k = 0; k < 8; k++) { ctx.beginPath(); ctx.moveTo(300 + k * 60, 960); ctx.lineTo(300 + k * 60, 1440); ctx.stroke(); ctx.beginPath(); ctx.moveTo(300, 960 + k * 60); ctx.lineTo(780, 960 + k * 60); ctx.stroke(); }
  txt('CHIP', 540, 1000, 34, COL.cyan, { font: 'Plex', weight: 600 });
}
// 6 Your bank checks the code, so it knows the real card was there
SC.push((lt, t) => {
  themeBg('teal', t, 59);
  const tBa = wt(6, 'bank'), tCh = wt(6, 'checks'), tRe = wt(6, 'real');
  emoji('🏦', 760, 1000, 260, prog(t, tBa - 0.3, tBa), 0);
  const mv = eo(prog(lt, 0, 0.6));
  codeTicket(lerp(-200, 330, mv), 1300, 0.7, t, CODES[0], { rot: -4 });
  const cp = prog(t, tCh - 0.3, tCh + 0.4);
  if (cp > 0) emoji('🔍', 330 + Math.sin(t * 5) * 60 * (1 - prog(t, tRe - 0.3, tRe)), 1250, 170, cp, -10);
  emoji('✅', 560, 1150, 130, prog(t, tRe - 0.2, tRe + 0.1), 6);
  stamp('REAL CARD!', 540, 1640, -5, COL.green, prog(t, tRe - 0.1, tRe + 0.2), 84);
});
// 7 Each code only works once. A copied code gets turned down.
SC.push((lt, t) => {
  themeBg('red', t, 61);
  const tOn = wt(7, 'once'), tCo = wt(7, 'copied'), tTu = wt(7, 'turned');
  const split = t > tCo - 0.5;
  if (!split) {
    codeTicket(540, 1150, 1.2, t, CODES[0], { used: prog(t, tOn - 0.2, tOn + 0.2) });
    sticker('WORKS ONCE', 540, 1560, -4, COL.yellow, '#0A0A12', prog(t, tOn - 0.1, tOn + 0.2), 58, '1️⃣');
  } else {
    payTerminal(760, 1230, 0.75, t, { screen: t > tTu - 0.1 ? 'no' : 'read', ripple: 0.5 });
    emoji('🕵️', 240, 1500, 210, 1, -6);
    const mv = eo(prog(t, tCo - 0.5, tCo + 0.3));
    codeTicket(lerp(240, 470, mv), lerp(1260, 1020, mv), 0.55, t, CODES[0], { used: 1, rot: -10 });
    stamp('TURNED DOWN!', 540, 1720, -5, COL.red, prog(t, tTu - 0.1, tTu + 0.2), 76);
  }
});
// 8 Like a ticket that gets stamped USED the moment it's checked
SC.push((lt, t) => {
  themeBg('gold', t, 63);
  const tTi = wt(8, 'ticket'), tUs = wt(8, 'used'), tMo = wt(8, 'moment');
  emoji('🎟️', 540, 900, 200, prog(t, tTi - 0.3, tTi), -10);
  codeTicket(540, 1260, 1.25, t, CODES[1], { used: prog(t, tUs - 0.15, tUs + 0.2) });
  sticker('CHECKED = USED UP', 540, 1640, -4, COL.red, '#FFFFFF', prog(t, tMo - 0.1, tMo + 0.2), 52, '✔️');
});
// 9 So a copied code is useless
SC.push(T.statement({ theme: 'purple', seed: 65, lines: ['A COPIED CODE?', 'USELESS!'], at: { beat: 9, word: 'copied', off: -0.15 }, size: 100, color: COL.pink, prop: '🗑️', propY: 1560, s: 0.6 }));
function CUTS(idx) { return idx === 6 ? [wt(7, 'copied') - 0.5] : []; }
function IMPACTS() { return [[wt(1, 'chapter'), 12], [wt(5, 'never'), 10], [wt(7, 'turned'), 14], [wt(8, 'used'), 12], [wt(9, 'useless'), 10]]; }
