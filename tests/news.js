'use strict';
// Radio Kerimäki, the Puruvesi paper and Sairasen kauppa. Run: node tests/news.js
process.env.GTK_NEWS = '1';
const h = require('./harness')();
const { g, W, GTK, step, press, talkAll, check, els, visit } = h;
const N = GTK.news;
step(3); press('KeyE'); step(2); talkAll();
g.state = 'play'; g.flags.dressed = true; g.clothes = { kengat: 1, housut: 1, paita: 1 }; g.scene = 'out';

// ---- radio ----
g.radioT = 0.01; step(3);
check('a bulletin appears', typeof g.radioMsg === 'string' && g.radioMsg.length > 10, g.radioMsg);
check('shown in the HUD', els.radio && els.radio.hidden === false && els.radioText.textContent === g.radioMsg);
g.smelly = true; g.flags.radioSeen = {}; 
let seen = false; for (let i = 0; i < 80 && !seen; i++) { const r = N.nextBulletin(g); if (r && r.id === 'smell') seen = true; }
check('state-dependent topics come up (smell)', seen);
g.smelly = false;
check('every rule is well-formed', N.radioRules.every((r) => r.id && r.text && typeof r.when === 'function'));
g.radioUntil = g.clock - 1; g.radioT = 99; step(3);
check('bulletins expire', !g.radioMsg);

// ---- paper ----
g.state = 'play';
const before = N.generate(g);
check('a paper is always produced', /PURUVESI|Kerimäen sanomalehti/.test(before) && /<h3/.test(before));
g.stats.roadkill = 2; g.q.opaHits = 3; g.flags.paperSnap = {};
const edition = N.generate(g);
check('headline reflects what you did (rabbit or car)', /JÄNIS|SAAB|MUNALLA/.test(edition), edition.slice(0, 200));
N.read(g);
check('reading opens the journal overlay as a paper', g.state === 'journal' && els.jTitle.textContent === 'PURUVESI');
press('KeyE'); step(2);
check('closing returns to play', g.state === 'play');
g.pendingPaper = true; g.flags.paperDay = 0; step(3);
check('morning paper opens by itself', g.state === 'journal' && g.flags.paperDay === g.day);
press('KeyJ'); step(2);

// ---- phone ----
g.flags.phone = true; press('KeyP'); step(2); check('phone menu', g.state === 'menu');
for (let i = 0; i < 5; i++) { press('KeyS'); step(1); }
press('KeyE'); step(2);
check('phone: radio option sets a bulletin', !!g.radioMsg && g.state === 'play', g.state);
g.state = 'play';

// ---- shop ----
const kc = W.buildings.find((b) => b.id === 'kmarket');
check('the shop is Sairasen kauppa', kc.name === 'Sairasen kauppa' && W.interiors.kmarket.name === 'Sairasen kauppa');
g.money = 20; g.q.bait = 0; g.q.opa = 1;
g.scene = 'kmarket'; visit('sirkka', 'kmarket');
check('Sirkka opens a shop menu', g.state === 'menu', g.state);
// items: olut, vesi, kahvi, nakki, madot, lehti, munat
for (let i = 0; i < 4; i++) { press('KeyS'); step(1); } press('KeyE'); step(2); talkAll(); g.state = 'play';
check('bought worms', g.q.bait === 3 && g.money === 19, g.q.bait + '/' + g.money);
g.scene = 'kmarket'; visit('sirkka', 'kmarket');
for (let i = 0; i < 6; i++) { press('KeyS'); step(1); } press('KeyE'); step(2); g.state = 'play';
check('bought eggs for the Opa quest', g.q.eggs >= 3, g.q.eggs);
g.q.opa = 0;
const props = W.interiors.kmarket.props.map((p) => p.id);
check('newspaper and worm shelves exist', props.includes('hylly_lehti') && props.includes('hylly_mato'));
g.scene = 'kmarket'; g.money = 5; g.state = 'play';
const lp = W.interiors.kmarket.props.find((p) => p.id === 'hylly_lehti'); g.player.x = lp.x; g.player.y = lp.y; step(3); press('KeyE'); step(2); talkAll(); step(3);
check('buying a paper opens it', g.state === 'journal' && g.money === 4, g.state + '/' + g.money);
press('KeyJ'); step(2);

// ---- bait speeds up fishing ----
g.scene = 'out'; g.flags.rod = true; g.q.bait = 2; g.state = 'play';
GTK.fishing.start(g, { kind: 'pond', tx: 0, ty: 0 });
check('worm shortens the wait and is used up', g.fishing.wait < 2.7 && g.q.bait === 1);
h.done();
