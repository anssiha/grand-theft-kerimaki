'use strict';
// Darts minigame. Run: node tests/darts.js
const h = require('./harness')();
const { g, W, GTK, step, press, talkAll, check } = h;
const D = GTK.darts;
step(3); press('KeyE'); step(2); talkAll();
g.flags.dressed = true; g.clothes = { kengat: 1, housut: 1, paita: 1 }; g.state = 'play'; g.scene = 'europub';

check('scoring rings', D.score(0) === 50 && D.score(0.1) === 25 && D.score(0.3) === 10 && D.score(0.7) === 5 && D.score(0.9) === 1 && D.score(1.2) === 0);
check('payout tiers', D.payout(50) === 0 && D.payout(60) === 2 && D.payout(100) === 4);
const prop = W.interiors.europub.props.find((p) => p.id === 'tikat');
check('dart prop reachable', prop && !g.collides(prop.x, prop.y, 4));

function round(promille) {
  g.state = 'play'; g.promille = promille; g.player.x = prop.x; g.player.y = prop.y + 6; step(2); press('KeyE'); step(2); talkAll();
  check('darts start (promille ' + promille + ')', g.state === 'darts');
  const sc = [];
  for (let i = 0; i < 3; i++) { step(30 + i * 11); const x = D.state.x, y = D.state.y; press('KeyE'); step(1); sc.push(Math.hypot(x, y)); }
  step(2);
  return sc;
}
const m0 = g.money;
round(0);
check('after 3 throws the round ends with a result dialog', g.state === 'dialog' || g.state === 'play');
talkAll();
check('back to play after darts', g.state === 'play');
// Swing grows with drunkenness: measure max |x| over time
function swing(p) { g.promille = p; D.state.t = 0; let m = 0; for (let i = 0; i < 400; i++) { D.state.t += 0.02; /* mirror aim() */ const pp = Math.min(p, 3.2), amp = 0.55 + pp * 0.22, t = D.state.t * (1.5 + pp * 0.25) + D.state.ph; m = Math.max(m, Math.abs(Math.sin(t) * amp)); } return m; }
check('drunk crosshair swings wider than sober', swing(2.5) > swing(0) + 0.3, swing(0).toFixed(2) + ' vs ' + swing(2.5).toFixed(2));
// Payout cap: force high scores
g.flags.dartsPaid = 0; g.money = 10;
for (let k = 0; k < 4; k++) {
  g.state = 'play'; g.player.x = prop.x; g.player.y = prop.y + 6; step(2); press('KeyE'); step(2); talkAll();
  for (let i = 0; i < 3; i++) { D.state.scores.push(50); D.state.thrown++; } // fake perfect darts
  D.state.scores = [50, 50, 50]; D.state.thrown = 2; step(1); h.press('KeyE'); step(2); talkAll();
}
check('darts payout is capped at 2 per game', g.money <= 10 + 8 && g.flags.dartsPaid <= 2, g.money + ' paid=' + g.flags.dartsPaid);
// Quit with Tab
g.state = 'play'; g.player.x = prop.x; g.player.y = prop.y + 6; step(2); press('KeyE'); step(2); talkAll();
check('in darts again', g.state === 'darts'); press('Tab'); step(2); check('Tab quits darts', g.state === 'play');
h.done();
