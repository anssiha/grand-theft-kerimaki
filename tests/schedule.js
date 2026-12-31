'use strict';
// Daily rhythm of the villagers. Run: node tests/schedule.js
process.env.GTK_SCHEDULE = '1';
const h = require('./harness')();
const { g, W, GTK, step, press, talkAll, check } = h;
const S = GTK.schedule;
step(3); press('KeyE'); step(2); talkAll();
g.state = 'play'; g.flags.dressed = true; g.scene = 'out'; g.player.x = 100; g.player.y = 100;   // far from everyone
const at = (hh) => { g.min = hh * 60; step(3); g.player.x = 100; g.player.y = 100; g.scene = 'out'; g.state = 'play'; step(3); };
const where = (id) => g.npcs.find((n) => n.id === id).scene;

at(12);
check('at noon everyone is at their post', where('tuula') === 'out' && where('pirkko') === 'koira' && where('ijas') === 'koulu' && where('kauko') === 'kirkko');
at(23);
check('Tuula and Kauko go home at 22', where('tuula') === 'hidden' && where('kauko') === 'hidden');
check('Ijäs and the vicar are gone in the evening', where('ijas') === 'hidden' && where('pappi') === 'hidden');
check('Pirkko is still serving at 23', where('pirkko') === 'koira');
check('Mauno drinks at Wanha Koira in the evening', where('mauno') === 'koira');
check('Taisto sleepwalks outside the museum at night', where('taisto') === 'out' && g.npcs.find((n) => n.id === 'taisto').ambient);
at(3);
check('Pirkko is home at 03:00', where('pirkko') === 'hidden');
check('Mauno is back at the station', where('mauno') === 'poliisiasema');
at(8);
check('morning: everyone back', where('tuula') === 'out' && where('pirkko') === 'koira' && where('ijas') === 'koulu' && where('taisto') === 'kalamuseo');
// Not while the player is watching
const tu = g.npcs.find((n) => n.id === 'tuula');
g.min = 12 * 60; step(3); g.scene = 'out'; g.player.x = tu.x + 30; g.player.y = tu.y + 10; g.state = 'play';
g.min = 23 * 60; step(60);
check('nobody vanishes while you watch', tu.scene === 'out');
g.player.x = 100; g.player.y = 100; step(30);
check('they go once you look away', tu.scene === 'hidden');
// Hidden characters do not break the arrow
g.clues = {}; g.min = 23 * 60; g.flags.dressed = true; GTK.clues.find(g, 'sauna', true); g.state = 'play'; g.scene = 'out'; step(5);
let ok = true; try { for (let i = 0; i < 5; i++) { g.min = i * 300; step(3); g.arrowQuest = i % 2 === 0; } } catch (e) { ok = false; }
check('objective survives absent villagers', ok);
h.done();
