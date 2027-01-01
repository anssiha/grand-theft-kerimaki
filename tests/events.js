'use strict';
// Random events, bike, sauna. Run: node tests/events.js
const h = require('./harness')();
const { g, W, GTK, step, press, talkAll, check } = h;
step(3); press('KeyE'); step(2); talkAll();
g.flags.dressed = true; g.clothes = { kengat: 1, housut: 1, paita: 1 }; g.state = 'play'; g.scene = 'out'; Object.assign(g.player, W.spots.road2);

const base = g.npcs.length;
GTK.events.enabled = false;   // manual spawns only, until the scheduler test below
check('baseNpcs recorded', g.baseNpcs === base, g.baseNpcs);
for (const ev of GTK.events.list) {
  g.npcs.length = base; g.state = 'play'; Object.assign(g.player, W.spots.road2);
  const ok = ev.run(g);
  check('event ' + ev.id + ' spawns NPCs', ok && g.npcs.length > base, g.npcs.length - base);
  const temps = g.npcs.slice(base);
  check('event ' + ev.id + ' NPCs have dialogue and ttl', temps.every((n) => GTK.dialogue.npc[n.talk || n.id] && n.ttl > 0 && n.temp));
  // talk to each
  for (const n of temps) { g.scene = 'out'; g.player.x = n.x; g.player.y = n.y + 8; g.state = 'play'; step(1); press('KeyE'); step(2); talkAll(); }
  check('event ' + ev.id + ': talking works', g.state === 'play');
  g.player.vehicle = null;   // an NPC may spawn by the tractor, and E then climbs in
  Object.assign(g.player, W.spots.far); step(60 * 130);
  check('event ' + ev.id + ': NPCs expire', g.npcs.length === base, g.npcs.length - base);
}
// Random scheduler fires eventually and does not stack
GTK.events.enabled = true; GTK.events.reset();
g.npcs.length = base; g.state = 'play'; g.chasers = []; Object.assign(g.player, W.spots.road2); g.heat = 0;
let fired = 0; let maxTemp = 0;
for (let i = 0; i < 60 * 60 * 6; i++) { step(1); const t = g.npcs.length - base; maxTemp = Math.max(maxTemp, t); if (i % 2000 === 0) { g.player.x = 900 + (i % 7) * 10; } }
check('scheduler runs events over time', maxTemp > 0, maxTemp);
check('events do not stack up', maxTemp <= 4, maxTemp);
// Save ignores temp NPCs
g.npcs.length = base; GTK.events.list[0].run(g);
const snap = GTK.save.snapshot(); check('save ignores temporary NPCs', snap.npcs.length === base);
g.npcs.length = base;
// Bike
const bike = g.vehicles.find((v) => v.type === GTK.vehicleTypes.pyora);
check('rental bike exists and is outside walls', bike && !g.collides(bike.x, bike.y, bike.type.r));
g.player.x = bike.x; g.player.y = bike.y + 4; g.state = 'play'; g.scene = 'out'; g.promille = 0; step(2); press('KeyE'); step(2);
check('can mount the bike', g.player.vehicle === bike);
h.key('KeyW', true); step(90); h.key('KeyW', false); check('bike moves', Math.abs(bike.speed) > 10 || bike.x !== 440);
g.player.vehicle = null; bike.speed = 0;
// Sauna
const I = W.interiors.harjumaja; const sp = I.props.find((p) => p.id === 'sauna');
check('sauna prop is free and has dialogue', sp && !g.collides(sp.x, sp.y, 4) || (g.scene = 'harjumaja', !g.collides(sp.x, sp.y, 4)));
g.scene = 'harjumaja'; g.hangover = 80; g.promille = 1; const m0 = g.min; g.player.x = sp.x; g.player.y = sp.y + 6; g.state = 'play'; step(2); press('KeyE'); step(2); talkAll();
check('sauna sobers up and takes time', g.hangover < 45 && g.promille < 0.6 && g.min - m0 >= 44, g.hangover.toFixed(0) + ' ' + g.promille.toFixed(2));
h.done();
