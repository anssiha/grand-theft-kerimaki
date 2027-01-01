'use strict';
// Passing out, wake-up spots and the Ilpo chase. Run: node tests/wake.js
const h = require('./harness')();
const { g, W, GTK, step, press, talkAll, check } = h;

function ready() {
  g.state = 'play'; g.scene = 'out'; g.flags.dressed = true; g.flags.pubPass = true;
  g.clothes = { kengat: 1, housut: 1, paita: 1 }; g.chasers = []; g.heat = 0; g.hangover = 0; g.vomits = [];
}
step(3); press('KeyE'); step(2); talkAll();

// ---- every wake spot is valid ----
for (const s of GTK.wakeSpots) {
  ready(); g.money = 10; Object.assign(g.player, W.spots.road);
  GTK.wake.run(g, 3, s.id);
  const S = g.scene === 'out' ? W : W.interiors[g.scene];
  check('wake spot ' + s.id + ': lands somewhere free', g.scene === (s.scene) && !g.collides(g.player.x, g.player.y, 4), g.scene + ' ' + (g.player.x | 0) + ',' + (g.player.y | 0));
  check('wake spot ' + s.id + ': opens dialogue', g.state === 'dialog');
  talkAll();
  check('wake spot ' + s.id + ': back to play', g.state === 'play');
  g.chasers = [];
}

// ---- pick() is varied and respects conditions ----
ready(); g.flags.pubPass = false;
const seen = {};
for (let i = 0; i < 400; i++) { g.lastWake = null; seen[GTK.wake.pick(g).id] = 1; }
check('pick covers many spots', Object.keys(seen).length >= 5, Object.keys(seen).join(','));
check('pub spot excluded without pass', !seen.pubi);
g.lastWake = 'koulu'; let repeat = false; for (let i = 0; i < 100; i++) if (GTK.wake.pick(g).id === 'koulu') repeat = true;
check('never the same spot twice in a row', !repeat);

// ---- passing out end-to-end ----
ready(); g.promille = 3.3; g.money = 10; Object.assign(g.player, W.spots.road);
for (let i = 0; i < 900 && g.state !== 'passout'; i++) step(1);
check('passes out', g.state === 'passout');
step(60 * 6); talkAll();
check('wakes up in play with lowered promille', g.state === 'play' && g.promille < 2);
check('base passout loss applied', g.money <= 10 - 0 && g.money >= 10 - GTK.config.passoutLoss - 2);

// ---- Ilpo: school wake-up chase ----
ready(); g.money = 8; g.hangover = 0;
GTK.wake.run(g, 0, 'koulu'); talkAll();
check('Ilpo spawned in the school', g.chasers.length === 1 && g.chasers[0].kind === 'ilpo' && g.chasers[0].scene === 'koulu');
check('vomit left on the school floor', g.vomits.some((v) => v.scene === 'koulu'));
// Run to the exit before he gets close
g.player.x = 240; g.player.y = 256; step(3);
check('player leaves school through exit zone', g.scene === 'out');
step(120);
check('Ilpo follows through the door', (g.chasers.length === 1 && g.chasers[0].scene === 'out') || g.state === 'dialog', g.chasers[0] && g.chasers[0].scene);
talkAll();
// Escape by distance
ready(); g.chasers = []; Object.assign(g.player, W.spots.crossroad);
GTK.chase.spawn(g, 'ilpo', { x: W.spots.road.x, y: W.spots.road.y, scene: 'out' }); g.chasers[0].state = 'chase'; g.chasers[0].t = 0;
GTK.chaserTypes.ilpo.speed = 0; step(60 * 7); GTK.chaserTypes.ilpo.speed = 64;
check('Ilpo gives up after you outrun him', g.chasers.length === 0);

// ---- Ilpo catches you ----
ready(); g.money = 8; GTK.wake.run(g, 0, 'koulu'); talkAll();
g.chasers[0].state = 'chase'; g.chasers[0].t = 0;
g.player.x = 200; g.player.y = 140; g.chasers[0].x = 204; g.chasers[0].y = 140;
step(2); check('Ilpo catch opens dialog', g.state === 'dialog'); talkAll();
check('mopping costs money and returns you outside', g.money === 5 && g.scene === 'out' && g.chasers.length === 0, g.money + ' ' + g.scene);
check('vomit cleaned after mopping', !g.vomits.some((v) => v.scene === 'koulu'));
h.done();
