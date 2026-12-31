'use strict';
// Phone, fishing and sauna. Run: node tests/fishphone.js
const h = require('./harness')();
const { g, W, GTK, step, press, talkAll, check, visit } = h;

step(3); press('KeyE'); step(2); talkAll();
g.flags.dressed = true; g.clothes = { kengat: 1, housut: 1, paita: 1 }; g.state = 'play';

// ---- phone ----
const ph = g.pickups.find((p) => p.type === 'puhelin');
check('phone lies in the flat', ph && ph.scene === 'asunto');
press('KeyP'); step(2);
check('no phone, no menu', g.state === 'play');
g.player.x = ph.x; g.player.y = ph.y; step(3);
check('picked up the phone', g.flags.phone);
press('KeyP'); step(2); check('P opens the phone menu', g.state === 'menu', g.state);
press('KeyE'); step(2); talkAll(); g.state = 'play';
check('calling Kimmo plays voicemail', g.q.calls === 1);
GTK.clues.find(g, 'sauna', true); ['nakit', 'kirkko', 'vene'].forEach((k) => GTK.clues.find(g, k, true));
check('after the boat clue the call points to the pier', GTK.phone.kimmoLines(g).join(' ').indexOf('aiturille') >= 0);
g.flags.phone = false; g.scene = 'asunto'; g.flags.handle = true; g.player.x = W.interiors.asunto.exit.x + 18; g.player.y = W.interiors.asunto.exit.y + 3; step(3);
check('forgotten phone is handed over at the door', g.flags.phone && g.scene === 'out');

// ---- fishing ----
g.scene = 'out'; g.state = 'play';
const rod = g.pickups.find((p) => p.type === 'onki');
check('no spot without a rod', GTK.fishing.spot(g) === null);
g.player.x = rod.x; g.player.y = rod.y; step(3);
check('rod picked up', g.flags.rod);
const pond = W.swim.find((s) => s.id === 'kirkkolampi');
g.player.x = pond.x - 22; g.player.y = pond.y + pond.h / 2; g.state = 'play'; step(2);
check('fishing offered at Kirkkolampi', g.interact && g.interact.kind === 'fish', g.interact && g.interact.kind);
press('KeyE'); step(2);
check('cast started', g.fishing && g.fishing.state === 'wait');
g.fishing.wait = 0.1; step(20);
check('fish bites', g.fishing && g.fishing.state === 'bite');
press('KeyE'); step(2);
check('hooked something and the cast ended', !g.fishing);
// forced catches
g.fishing = null; g.q.fishN = 0; g.q.fishVal = 0;
let caught = 0;
for (let i = 0; i < 40; i++) { g.fishing = { sp: { kind: 'lake', tx: 0, ty: 0 }, state: 'bite', t: 0, wait: 0, bt: 0 }; press('KeyE'); step(2); if (g.q.fishN > caught) caught = g.q.fishN; }
check('lake catches add up', g.q.fishN > 10 && g.q.fishVal >= g.q.fishN, g.q.fishN + '/' + g.q.fishVal);
g.state = 'play'; g.fishing = { sp: { kind: 'pond', tx: 0, ty: 0 }, state: 'wait', t: 0, wait: 99, bt: 0 };
press('KeyE'); step(2); check('pressing early cancels the cast', !g.fishing);
g.fishing = { sp: { kind: 'pond', tx: 0, ty: 0 }, state: 'wait', t: 0, wait: 99, bt: 0 };
g.player.moving = true; GTK.fishing.update(g, 0.016); g.player.moving = false;
check('walking away reels in', !g.fishing);
const n = g.q.fishN, v = g.q.fishVal, m = g.money;
visit('kosti'); check('Kosti buys the fish', g.q.fishN === 0 && g.money === m + v, (g.money - m) + ' vs ' + v);
g.player.x = W.pier.x + 30; g.player.y = W.pier.y + 12; g.state = 'play'; step(2);
check('fishing from the pier', GTK.fishing.spot(g) && GTK.fishing.spot(g).kind === 'lake');
const rv = W.swim.find((s) => s.id === 'jouhenjoki'); g.player.x = rv.x + 40; g.player.y = rv.y - 14; step(2);
check('fishing from the river bank', GTK.fishing.spot(g) && GTK.fishing.spot(g).kind === 'river');

// ---- sauna removes the smell ----
g.smelly = true; g.state = 'play'; g.scene = 'harjumaja';
const sp = W.interiors.harjumaja.props.find((p) => p.id === 'sauna'); g.player.x = sp.x; g.player.y = sp.y; step(3); press('KeyE'); step(2); talkAll(); g.state = 'play';
check('the sauna washes the smell off', !g.smelly);
h.done();
