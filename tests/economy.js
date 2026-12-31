'use strict';
// Bottles, deposit machine, bars and the Europub door fee. Run: node tests/economy.js
const h = require('./harness')();
const { g, W, GTK, step, press, talkAll, check, els } = h;
const C = GTK.config;

step(3); press('KeyE'); step(2); talkAll();
g.state = 'play'; g.scene = 'out'; g.flags.dressed = true; g.clothes = { kengat: 1, housut: 1, paita: 1 };

// ---- bottles ----
const out = g.pickups.filter((p) => p.type === 'pullo' && p.scene === 'out');
check('bottles lie around the village', out.length >= 20 && out.length <= 30, out.length);
check('bottles are away from walls', out.every((p) => !g.collides(p.x, p.y, 3)));
check('bottles are spread out (at least 60 px apart)', out.every((p, i) => out.every((q, j) => i === j || Math.hypot(p.x - q.x, p.y - q.y) >= 60)));
const b0 = out[0];
g.money = 10; g.player.x = b0.x; g.player.y = b0.y; step(3);
check('picking up a bottle gives no money, adds a bottle', g.money === 10 && g.bottles === 1 && g.stats.bottles === 1, g.money + '/' + g.bottles);
check('toast says how many bottles', /Taskussa 1 kpl/.test(els.toast.textContent), els.toast.textContent);
check('HUD shows the bottle count', els.valBottles.textContent === '1', els.valBottles.textContent);

// ---- bottle machine ----
g.scene = 'kmarket'; g.state = 'play';
const machine = W.interiors.kmarket.props.find((p) => p.id === 'pullokone');
const use = () => { g.player.x = machine.x; g.player.y = machine.y; step(2); press('KeyE'); step(2); talkAll(); };
use();
check('one bottle is not enough for a deposit', g.bottles === 1 && g.money === 10, g.bottles + '/' + g.money);
g.bottles = 7; use();
check('7 bottles pay 3 EUR and leave 1', g.money === 13 && g.bottles === 1, g.money + '/' + g.bottles);
g.bottles = 0; use();
check('empty-handed machine does nothing', g.money === 13 && g.bottles === 0);

// ---- Europub door fee ----
const reset = () => { g.scene = 'out'; g.state = 'play'; g.flags.pubPass = false; g.promille = 0; };
reset(); g.money = 1; h.visit('pokkari');
check('too poor for the door fee: no pass', !g.flags.pubPass && g.money === 1);
reset(); g.money = 5; h.visit('pokkari');
check('door fee paid, pass granted', g.flags.pubPass && g.money === 5 - C.pubEntry, g.money);
check('Pokkari does not charge twice', (() => { const m = g.money; h.visit('pokkari'); return g.money === m; })());

// ---- Wanha Koira bar (Pirkko) ----
g.scene = 'koira'; g.state = 'play'; g.money = 20; g.promille = 0;
const pirkko = h.npc('pirkko', 'koira'); g.player.x = pirkko.x; g.player.y = pirkko.y + 8; step(2); press('KeyE'); step(2); talkAll();
check('Pirkko opens the bar menu', g.state === 'menu', g.state);
press('KeyS'); step(2); press('KeyE'); step(2);
check('shot bought from Pirkko', g.money === 20 - C.shotPrice && g.promille > 0.3, g.money + '/' + g.promille);

// ---- items ----
check('shot item exists and raises promille a bit', GTK.items.shotti && (() => { g.promille = 0; GTK.items.shotti.apply(g); return g.promille > 0.3 && g.promille < 0.6; })());
check('bottle toast is a function, other messages are text', typeof GTK.items.pullo.msg === 'function' && typeof GTK.items.olut.msg === 'string');

h.done();
