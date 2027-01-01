'use strict';
// Endings and achievements. Run: node tests/extras.js
const h = require('./harness')();
const { g, W, GTK, step, press, talkAll, check, sandbox } = h;
const X = GTK.extras;
step(3); press('KeyE'); step(2); talkAll();
g.flags.dressed = true; g.clothes = { kengat: 1, housut: 1, paita: 1 }; g.state = 'play';

check('at least 15 achievements', X.achievements.length >= 15, X.achievements.length);
check('every achievement has a name, description and a test', X.achievements.every((a) => a.name && a.desc && (a.test || a.win)));
check('four endings defined', Object.keys(X.endings).length >= 4);

// Achievements unlock from state and toast once
g.stats.hits = 5; step(60);
check('Kyläkolhija unlocks at 5 hits', X.unlocked().kolhi5);
const t = Date.now(); const stamp = X.unlocked().kolhi5; step(60);
check('stays unlocked, not re-unlocked', X.unlocked().kolhi5 === stamp);
check('persisted in localStorage', JSON.parse(sandbox.localStorage.getItem('gtk.ach')).kolhi5);
g.flags.knowsSecret = true; g.money = 55; step(60);
check('secret and rich achievements', X.unlocked().salaisuus && X.unlocked().pohatta);
g.flags.knowsSecret = false;

// Endings
g.state = 'play'; g.promille = 0.1; g.clock = 300; g.win();
check('plain win is the pizza ending', g.state === 'ending' && g.endKind === 'pizza');
check('win achievements: quick + sober', X.unlocked().pikaruoka && X.unlocked().selvin);
check('ending texts shown', h.els.endTitle.textContent === 'PITSA JA OLUT');
g.reinit(); g.flags.dressed = true; g.state = 'play'; g.flags.knowsSecret = true; g.win();
check('secret known -> karaoke ending', g.endKind === 'nalle' && h.els.endTitle.textContent.indexOf('KARAOKE') >= 0);
g.reinit(); g.state = 'play'; g.promille = 2.4; g.win();
check('drunk win unlocks Täysillä perille', X.unlocked().järkky);
check('non-pizza ending unlocks alternative achievement', (g.reinit(), g.state = 'play', g.win('jarvi'), X.unlocked().loppu2));

// Jail ending on the third night
g.reinit(); g.state = 'play'; g.flags.dressed = true; g.flags.jailed = 2;
GTK.chase.jail(g);
check('third night in the cell ends the game (putka)', g.state === 'ending' && g.endKind === 'putka', g.state + ' ' + g.endKind);

// Lake ending: passing out at the shore
g.reinit(); g.state = 'play'; g.flags.dressed = true; g.scene = 'out'; Object.assign(g.player, W.spots.lake);
check('shore detected', X.nearWater());
let lake = 0, other = 0;
for (let i = 0; i < 60; i++) { g.reinit(); g.state = 'play'; g.scene = 'out'; Object.assign(g.player, W.spots.lake); g.passout(); if (g.state === 'ending') lake++; else other++; }
check('passing out by the lake sometimes ends the game, sometimes not', lake > 5 && other > 5, lake + '/' + other);
g.reinit(); g.state = 'play'; g.scene = 'out'; Object.assign(g.player, W.spots.road); g.passout();
check('passing out inland never ends the game', g.state === 'passout');

// Early passout flag
g.reinit(); g.state = 'play'; g.min = 10 * 60 + 30; g.passout(); check('early passout recorded', g.flags.earlyPassout);
h.done();
