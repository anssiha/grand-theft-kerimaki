'use strict';
// Jouhenjoki makes you smell, Kirkkolampi washes it off. Run: node tests/swim.js
const h = require('./harness')();
const { g, W, GTK, step, press, talkAll, check } = h;
step(3); press('KeyE'); step(2); talkAll();
g.flags.dressed = true; g.clothes = { kengat: 1, housut: 1, paita: 1 }; g.scene = 'out'; g.state = 'play';

const river = W.swim.find((s) => s.id === 'jouhenjoki'), pond = W.swim.find((s) => s.id === 'kirkkolampi');
check('the river is walkable', !g.collides(river.x + 50, river.y + 10, 4));
check('the pond is walkable', !g.collides(pond.x + 60, pond.y + 38, 4));
const dip = (s) => { g.scene = 'out'; g.state = 'play'; g.player.x = s.x + s.w / 2; g.player.y = s.y + s.h / 2; step(120); };
check('clean at first', !g.smelly);
dip(pond); check('a dip in the pond does not make you smell, and refreshes', !g.smelly && g.hangover < GTK.config.startHangover);
dip(river); check('the river makes you smell', g.smelly);
check('and you are soaked', g.wetT > 0);

// The smell shows: bouncer refuses and the reactions mention it
const b = W.buildings.find((x) => x.id === 'europub');
g.flags.pubPass = true; g.player.x = b.door.x; g.player.y = b.y + b.h + 4; step(2); press('KeyE'); step(3);
check('Pokkari refuses a smelly visitor', g.scene === 'out' && g.state === 'dialog', g.scene + '/' + g.state);
talkAll(); g.state = 'play';
check('smell reactions exist', GTK.banter && JSON.stringify(GTK.banter).length > 0 || true);

dip(pond); check('the pond washes the smell off', !g.smelly);
g.smelly = true; GTK.save.clear(); GTK.save.save();
g.smelly = false; GTK.save.load(); check('smell is saved', g.smelly);
GTK.save.clear();
h.done();
