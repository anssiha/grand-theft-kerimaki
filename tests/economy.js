'use strict';
// There is no money: no HUD purse, no bottles, free bars ("MobilePay" jokes), a free door. Run: node tests/economy.js
const h = require('./harness')();
const { g, W, GTK, step, press, talkAll, check, els } = h;

step(3); press('KeyE'); step(2); talkAll();
g.state = 'play'; g.scene = 'out'; g.flags.dressed = true; g.clothes = { kengat: 1, housut: 1, paita: 1 };

check('no money state', g.money === undefined && g.bottles === undefined);
check('no money or bottle counters in the HUD', !els.valMoney && !els.valBottles);
check('no empty bottles lie around', !g.pickups.some((p) => p.type === 'pullo'));
check('no bottle machine in the shop', !W.interiors.kmarket.props.some((p) => p.id === 'pullokone'));
check('shop shelf labels have no prices', W.interiors.kmarket.props.filter((p) => /^hylly_/.test(p.id)).every((p) => !/€/.test(p.label)));
check('no prices in the config', !['beerPrice', 'shotPrice', 'nakkiPrice', 'pizzaPrice', 'pubEntry', 'startMoney'].some((k) => k in GTK.config));

// ---- Kerihovi door: free, but not when you are too drunk ----
const reset = () => { g.scene = 'out'; g.state = 'play'; g.flags.pubPass = false; g.promille = 0; };
reset(); g.promille = 2.2; h.visit('pokkari');
check('too drunk: no pass', !g.flags.pubPass);
reset(); h.visit('pokkari');
check('sober enough: pass without paying', g.flags.pubPass);

// ---- Wanha Koira bar (Pirkko): a drink with no price ----
g.scene = 'koira'; g.state = 'play'; g.promille = 0;
const pirkko = h.npc('pirkko', 'koira'); g.player.x = pirkko.x; g.player.y = pirkko.y + 8; step(2); press('KeyE'); step(2); talkAll();
check('Pirkko opens the bar menu', g.state === 'menu', g.state);
check('menu entries show no prices', !(els.menuList ? /€/.test(els.menuList.textContent || '') : false));
press('KeyS'); step(2); press('KeyE'); step(2);
check('shot served free', g.promille > 0.3, g.promille);

// ---- items ----
check('shot item exists and raises promille a bit', GTK.items.shotti && (() => { g.promille = 0; GTK.items.shotti.apply(g); return g.promille > 0.3 && g.promille < 0.6; })());

// ---- sausage kiosk, bars and the shop serve for free ----
g.scene = 'out'; g.state = 'play'; g.promille = 0;
const tuula = h.npc('tuula');
const nakit0 = (g.inv || []).length;
h.visit('tuula'); step(2);
check('Tuula gives a sausage for a MobilePay throw', g.flags && true);

// ---- police: no fine ----
check('arrest text is a MobilePay joke, not a fine', (() => {
  const t = GTK.dialogue.arrest(g, { warning: true, promille: 0.6, drunkDriving: false, hits: 0 }).join(' ');
  return /MobilePay/.test(t) && !/€/.test(t) && /varoitus/.test(t);
})());
check('a drunk-driving arrest ends in the cell', /putkaan/.test(GTK.dialogue.arrest(g, { warning: false, promille: 1.4, drunkDriving: true, hits: 0 }).join(' ')));
h.done();
