'use strict';
// Taxi home when far gone, and Opa raging about the egged car. Run: node tests/taxi.js
const h = require('./harness')();
const { g, W, GTK, step, press, talkAll, check, els } = h;
step(3); press('KeyE'); step(2); talkAll();
g.state = 'play'; g.flags.dressed = true; g.flags.phone = true; g.scene = 'out';
const open = (n) => { g.state = 'play'; GTK.phone.open(g); for (let i = 0; i < n; i++) { press('KeyS'); step(1); } press('KeyE'); step(2); };
Object.assign(g.player, W.spots.crossroad);
const fare = GTK.phone.fareFor(g);
check('fare is between 5 and 14', fare >= 5 && fare <= 14, fare);
g.promille = 0.5; g.money = 50; open(6);
check('no taxi when nearly sober', g.money === 50 && g.scene === 'out');
talkAll(); g.state = 'play';
g.promille = 2.2; g.money = fare - 1; open(6);
check('no taxi without money', g.scene === 'out' && g.money === fare - 1);
talkAll(); g.state = 'play';
g.money = 40; g.hangover = 50; g.min = 23 * 60; open(6); talkAll();
check('ride charges the fare and takes you to the flat', g.scene === 'asunto' && g.money === 40 - fare, g.scene + '/' + g.money);
check('arrival spot is free', !g.collides(g.player.x, g.player.y, 5));
check('sleep menu offered on arrival', g.state === 'menu', g.state);
g.state = 'play';
// Opa
const opa = g.npcs.find((n) => n.id === 'opa');
g.q.opaHits = 2; opa.flags.met = false;
const d = GTK.dialogue.npc.opa(g, opa);
check('Opa is furious about the car even on a first meeting', /muna|munia/i.test(d.lines.join(' ')) && opa.flags.met === true);
g.q.opaHits = 5; check('and more so after five hits', /5|Viis|MUN SAAB|VIIS/.test(JSON.stringify(GTK.dialogue.npc.opa(g, opa).lines)));
h.done();
