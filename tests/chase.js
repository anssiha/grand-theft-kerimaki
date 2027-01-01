'use strict';
// Police / chase tests. Run: node tests/chase.js
const h = require('./harness')();
const { g, W, GTK, step, press, key, talkAll, check } = h;

function ready() {
  g.state = 'play'; g.scene = 'out'; g.flags.dressed = true; g.clothes = { kengat: 1, housut: 1, paita: 1 };
  g.chasers = []; g.heat = 0; g.heatHits = 0; g.heatDrunkDriving = false; g.policeCd = 0; g.hangover = 0;
  g.player.vehicle = null; g.vehicles.forEach((v) => { v.speed = 0; });
}
step(3); press('KeyE'); step(2); talkAll();

// ---- drunk driving raises heat and dispatches police ----
ready(); g.promille = 0.9;
const mopo = g.vehicles.find((v) => v.type.name === 'Mopo');
Object.assign(mopo, W.spots.road); mopo.h = 0; Object.assign(g.player, W.spots.road); g.player.vehicle = mopo;
for (let i = 0; i < 60 * 12 && !g.chasers.length; i++) step(1);
check('police dispatched after drunk driving', g.chasers.length === 1 && g.chasers[0].kind === 'poliisi', 'heat ' + g.heat.toFixed(0));
check('heat remembers drunk driving', g.heatDrunkDriving);
const c = g.chasers[0];
check('police spawned out of sight', Math.hypot(c.x - g.player.x, c.y - g.player.y) > 200);

// ---- police gets closer on foot ----
ready(); g.promille = 0; g.heat = 40; GTK.chase.spawn(g, 'poliisi', { x: g.player.x + 200, y: g.player.y });
Object.assign(g.player, W.spots.road); Object.assign(g.chasers[0], W.spots.road2);
const d0 = 200; step(90);
const d1 = Math.hypot(g.chasers[0].x - g.player.x, g.chasers[0].y - g.player.y);
check('police closes distance while chasing', d1 < d0, d0 + ' -> ' + d1.toFixed(0));

// ---- ramming at speed stuns the officer ----
ready(); g.promille = 0; g.heat = 50;
Object.assign(mopo, W.spots.road); mopo.h = 0; mopo.speed = 150; g.player.vehicle = mopo; Object.assign(g.player, W.spots.road);
GTK.chase.spawn(g, 'poliisi', { x: W.spots.road.x + 12, y: W.spots.road.y }); g.chasers[0].state = 'chase'; g.chasers[0].t = 0;
step(2);
check('ramming stuns the officer instead of arrest', g.chasers.length === 1 && g.chasers[0].stun > 0 && g.state === 'play');

// ---- arrest with enough money: fine, no jail ----
ready(); g.promille = 0.8; g.money = 30; g.heatDrunkDriving = true; g.heatHits = 1; g.heat = 40;
Object.assign(g.player, W.spots.road);
GTK.chase.spawn(g, 'poliisi', { x: W.spots.road.x + 4, y: W.spots.road.y }); g.chasers[0].state = 'chase'; g.chasers[0].t = 0;
step(2);
check('catch opens arrest dialog', g.state === 'dialog');
talkAll();
const expectedFine = 5 + 6 + 3;
check('fine paid, no jail', g.money === 30 - expectedFine && g.scene === 'out', g.money);
check('heat reset and police on cooldown', g.heat === 0 && g.policeCd > 0 && g.chasers.length === 0);

// ---- arrest without money: jail ----
ready(); g.promille = 1.2; g.money = 3; g.heatDrunkDriving = true; g.heat = 40;
Object.assign(g.player, W.spots.road);
GTK.chase.spawn(g, 'poliisi', { x: W.spots.road.x + 4, y: W.spots.road.y }); g.chasers[0].state = 'chase'; g.chasers[0].t = 0;
step(2); talkAll(); step(2); talkAll();
check('broke player ends up in the cell', g.scene === 'poliisiasema', g.scene);
check('money taken, promille lowered', g.money === 0 && g.promille <= 0.3 + 1e-9);
const I = W.interiors.poliisiasema;
check('cell spawn is not inside a wall', !I.solids.some((s) => GTK.util.hitRect(I.jail.x, I.jail.y, 4, s)));
// Walk out of the cell and the station
g.state = 'play'; g.player.x = 240; g.player.y = 256; step(3);
check('can walk out of the station', g.scene === 'out');

// ---- escaping: far away for long enough ----
ready(); g.promille = 0; g.heat = 40;
Object.assign(g.player, W.spots.road);
GTK.chase.spawn(g, 'poliisi', { x: W.spots.road.x + 600, y: W.spots.road.y }); g.chasers[0].state = 'chase'; g.chasers[0].t = 0; g.chasers[0].stun = 99;
const defRef = GTK.chaserTypes.poliisi; const saved = defRef.giveUpDist; defRef.giveUpDist = 300;
g.chasers[0].stun = 0; g.chasers[0].ride = false; defRef.speed = 0; defRef.rideSpeed = 0;
step(60 * 9);
check('police gives up when far away', g.chasers.length === 0 && g.heat === 0);
defRef.giveUpDist = saved; defRef.speed = 66; defRef.rideSpeed = 135;

// ---- hiding indoors ----
ready(); g.heat = 40; Object.assign(g.player, W.spots.road);
GTK.chase.spawn(g, 'poliisi', { x: W.spots.road.x + 60, y: W.spots.road.y }); g.chasers[0].state = 'chase'; g.chasers[0].t = 0;
g.scene = 'koulu'; g.player.x = 240; g.player.y = 200;
step(5); check('chase pauses (waiting) when player is indoors', g.chasers[0] && g.chasers[0].state === 'waiting');
step(60 * 13); check('police gives up waiting', g.chasers.length === 0);

// ---- no police when sober on foot ----
ready(); g.promille = 0; Object.assign(g.player, W.spots.road); step(600);
check('no police for a sober pedestrian', g.chasers.length === 0 && g.heat === 0);
h.done();
