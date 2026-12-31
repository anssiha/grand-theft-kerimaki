'use strict';
// Health centre tests. Run: node tests/crash.js
const h = require('./harness')();
const { g, W, GTK, step, press, talkAll, check } = h;

step(3); press('KeyE'); step(2); talkAll();
g.state = 'play'; g.scene = 'out'; g.flags.dressed = true; g.clothes = { kengat: 1, housut: 1, paita: 1 };
g.hangover = 40; g.chasers = []; g.heat = 0;

// ---- the building exists and can be entered ----
const b = W.buildings.find((x) => x.id === 'terveyskeskus');
check('terveyskeskus building exists', !!b && b.enter === 'terveyskeskus');
check('terveyskeskus interior exists', !!W.interiors.terveyskeskus);
check('terveyskeskus has a nurse', W.interiors.terveyskeskus.npcs.some((n) => n.id === 'helmi'));
const door = { x: b.door.x, y: b.y + b.h + 6 };
g.player.x = door.x; g.player.y = door.y; g.player.vehicle = null; step(2); press('KeyE'); step(3);
check('can walk into the terveyskeskus', g.scene === 'terveyskeskus', g.scene);
g.changeScene('out', door.x, door.y + 20); g.state = 'play';

// ---- slow bump does not send you there ----
const mopo = g.vehicles.find((v) => v.type.name === 'Mopo');
function ram(speed, promille, money) {
  g.state = 'play'; g.scene = 'out'; g.money = money === undefined ? 10 : money; g.promille = promille; g.min = 600;
  g.dayEnd = false; g.chasers = [];
  mopo.x = b.x + b.w / 2; mopo.y = b.y + b.h + 30; mopo.h = -Math.PI / 2;   // straight at the south wall of the building
  g.player.x = mopo.x; g.player.y = mopo.y; g.player.vehicle = mopo; mopo.speed = speed;
  for (let i = 0; i < 40 && g.state === 'play'; i++) { mopo.speed = speed; step(1); }
}
ram(80, 0);
check('slow bump stays outside', g.scene === 'out' && g.state === 'play', g.scene + '/' + g.state);

// ---- hard crash blacks out, then you wake in the health centre ----
const minBefore = 600;
ram(170, 1.0);
check('hard crash starts a blackout', g.state === 'passout' && g.passKind === 'crash', g.state + '/' + g.passKind);
check('driver leaves the vehicle', g.player.vehicle === null);
for (let i = 0; i < 60 * 6 && g.state === 'passout'; i++) step(1);
check('wake up in the terveyskeskus', g.scene === 'terveyskeskus', g.scene);
check('hospital fee charged', g.money === 10 - GTK.config.hospitalFee, 'money ' + g.money);
check('promille dropped', g.promille <= 0.45, g.promille.toFixed(2));
check('time passed', g.min >= minBefore + GTK.config.crashMinutes - 1, 'min ' + g.min);
check('crash recorded', g.flags.crashed === 1);
check('wreck stays outside and stopped', mopo.speed === 0 && !g.player.vehicle);
check('no police left behind', g.chasers.length === 0 && g.heat === 0);
talkAll(); step(2);
check('can walk after the dialogue', g.state === 'play', g.state);
check('crash is not a random wake spot', !GTK.wakeSpots.find((s) => s.id === 'terveyskeskus').when());

// ---- a broke player is not charged below zero ----
g.changeScene('out', door.x, door.y + 20);
ram(170, 0.2, 2);
for (let i = 0; i < 60 * 6 && g.state === 'passout'; i++) step(1);
check('fee capped by money', g.money === 0, 'money ' + g.money);
check('crashed twice', g.flags.crashed === 2);

// ---- the nurse talks ----
talkAll();
g.state = 'play';
const helmi = h.npc('helmi', 'terveyskeskus');
g.player.x = helmi.x; g.player.y = helmi.y + 12; g.promille = 0; step(2); press('KeyE'); step(2);
check('nurse opens a dialog', g.state === 'dialog', g.state);

h.done();
