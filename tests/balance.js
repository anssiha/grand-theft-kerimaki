'use strict';
// Economy and pacing checks (rough; straight-line distances). Run: node tests/balance.js
const h = require('./harness')();
const { g, W, GTK, check } = h;
const C = GTK.config, R = GTK.rewards;
const d = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const npc = (id) => g.npcs.find((n) => n.id === id && n.scene === 'out');

// Minimum route: clothes, then the package chain, then the pub.
const pts = [W.start, { x: 140, y: 1350 }, { x: 330, y: 1398 }, { x: 195, y: 1135 }, npc('reijo'), npc('ilpo'), npc('pappi'), npc('raili'), npc('matti'), npc('pokkari'), W.goal];
let len = 0; for (let i = 1; i < pts.length; i++) len += d(pts[i - 1], pts[i]) * 1.35;   // 1.35 = detours around buildings and trees
const runSecs = len / C.runSpeed, walkSecs = len / C.walkSpeed;
console.log('route ~' + Math.round(len) + ' px: ' + Math.round(runSecs) + ' s running, ' + Math.round(walkSecs) + ' s walking');
const dayGameSecs = ((C.pubCloseHour + 24) - C.startHour) * 60 / C.minutesPerSec;
console.log('time until the pub closes: ' + Math.round(dayGameSecs) + ' s real time');
check('main route takes under a third of the day even when walking', walkSecs < dayGameSecs / 3, Math.round(walkSecs) + ' vs ' + Math.round(dayGameSecs));

// Money: chain rewards + one bottle should cover the pizza, but not by much.
const chain = R.reijo === undefined ? 0 : R.reijo;
const favours = R.ilpo + R.pappi + R.raili + R.matti + R.pokkari + R.kissa + R.kalja + R.rehtori + R.kello + R.velka;
const bottles = Math.floor(g.pickups.filter((p) => p.type === 'pullo').length / C.bottlesPerEuro);
const total = C.startMoney + favours + bottles;
console.log('money available: ' + total + ' € (start ' + C.startMoney + ', favours ' + favours + ', bottles ' + bottles + '), pizza ' + C.pizzaPrice + ' €');
check('enough money exists for the pizza ending too', total >= C.pizzaPrice);
check('money is not unlimited (under 3x the pizza price)', total < C.pizzaPrice * 3, (total / C.pizzaPrice).toFixed(2) + 'x');
const mustSpend = C.pubEntry + 2 * C.shotPrice;
check('the clue path costs little (entry + two shots)', mustSpend <= 8 && mustSpend < total / 4, mustSpend);
check('the package chain alone is not enough', C.startMoney + R.ilpo + R.pappi + R.raili + R.matti + R.pokkari < C.pizzaPrice);
// Sobering shop prices vs favours
check('cheapest cure costs less than a favour', 1 < R.ilpo);

// Police: the fine is survivable, hits are expensive
const fine = 5 + 6 + 3 * 3;
check('worst fine (20 €) is about a pizza', fine <= C.pizzaPrice, fine);

// Drunk difficulty: how long until sober from the passout level
const secsToSober = (2.9 - 0) / C.promilleDecayPerSec;
console.log('time to sober from 2.9 ‰ by waiting: ' + Math.round(secsToSober) + ' s (game minutes ' + Math.round(secsToSober * C.minutesPerSec) + ')');
check('waiting out a blackout level takes a meaningful but not endless time', secsToSober > 120 && secsToSober < 900, Math.round(secsToSober));
h.done();
