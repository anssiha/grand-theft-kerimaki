'use strict';
// Sairasen kauppa and other phase-6 content. Run: node tests/shop.js
const h = require('./harness')();
const { g, W, GTK, step, press, talkAll, check } = h;
step(3); press('KeyE'); step(2); talkAll();
g.flags.dressed = true; g.clothes = { kengat: 1, housut: 1, paita: 1 }; g.state = 'play';

const I = W.interiors.kmarket;
const door = W.buildings.find((b) => b.id === 'kmarket');
g.scene = 'out'; g.player.x = door.door.x; g.player.y = door.y + door.h + 10; g.promille = 0; g.hangover = 50; step(2); press('KeyE'); step(3);
check('can enter Sairasen kauppa', g.scene === 'kmarket', g.scene);
check('prop and NPC positions are not inside walls/furniture', I.props.every((p) => !g.collides(p.x, p.y, 4)) && I.npcs.every((n) => !g.collides(n.x, n.y, 4)));
check('every prop has a dialogue', I.props.every((p) => GTK.dialogue.props[p.id]));

function use(id) {
  const p = I.props.find((q) => q.id === id); g.state = 'play'; g.player.x = p.x; g.player.y = p.y + 6; step(2); press('KeyE'); step(2); talkAll();
}
g.money = 30; g.promille = 0; g.hangover = 50;
use('hylly_olut'); check('beer: -4 €, drunker', g.money === 26 && g.promille > 0.4, g.money + ' ' + g.promille.toFixed(2));
use('hylly_vesi'); check('water: -1 €, less hangover', g.money === 25 && g.hangover < 40);
use('hylly_kahvi'); check('coffee: -2 €', g.money === 23);
use('hylly_lonkero'); check('lonkero: -5 €', g.money === 18);
use('hylly_kossu'); check('kossu: -8 €', g.money === 10);
g.money = 0; const p0 = g.promille; use('hylly_olut'); check('no money, no beer', g.money === 0 && g.promille === p0 || g.promille < p0 + 0.01);
use('pullokone'); check('bottle machine talks', g.state === 'play');
const sirkka = h.npc('sirkka', 'kmarket'); g.player.x = sirkka.x; g.player.y = sirkka.y + 12; g.state = 'play'; step(2); press('KeyE'); step(2);
check('Sirkka talks', g.state === 'dialog'); talkAll();
// leave
g.state = 'play'; g.player.x = 240; g.player.y = 256; step(3);
check('can leave Sairasen kauppa', g.scene === 'out');
h.done();
