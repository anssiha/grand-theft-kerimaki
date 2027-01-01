'use strict';
// The shipped story path with the side stories switched off: Rami is missing, and the three boat parts
// come from the three quests that stay (package chain -> oars, pike bite -> plug, Opa's Saab -> tar).
// Run: node tests/rami.js
process.env.GTK_SIDEQUESTS = '0';
const h = require('./harness')();
const { g, W, GTK, step, press, talkAll, check, visit } = h;
const C = GTK.clues;

step(3); press('KeyE'); step(2); talkAll();
g.flags.dressed = true; g.clothes = { kengat: 1, housut: 1, paita: 1 }; g.promille = 0; g.flags.pubPass = true;
const talk = (id, scene) => { g.state = 'play'; g.scene = scene || 'out'; visit(id, scene || 'out'); if (g.state === 'menu') { press('KeyJ'); step(2); } g.state = 'play'; };

check('side stories are off by default in the game', (() => { const cfg = require('fs').readFileSync(__dirname + '/../js/config.js', 'utf8'); return /sideQuests: false/.test(cfg); })());
check('the tests run with them off here', GTK.config.sideQuests === false);
check('there is no Kimmo and no Kauko', !g.npcs.some((n) => n.id === 'kimmo' || n.id === 'kauko'));
check('Rami waits hidden until the boat clue', g.npcs.find((n) => n.id === 'rami').scene === 'hidden');

// ---- side stories do not start ----
talk('raili'); check('Raili offers no cat quest', g.q.kissa === 0);
talk('matti'); check('Matti offers no beer favour', g.q.kalja === 0);
talk('ijas', 'koulu'); check('Ijäs offers no board quest', g.q.rehtori === 0);
talk('pirkko', 'koira'); check('Pirkko offers no debt quest', g.q.velka === 0);
talk('sepi', 'europub'); talk('sepi', 'europub'); check('Sepi offers no tooth quest', g.q.hammas === 0);
talk('uolevi'); check('Uolevi offers no trunks quest', g.q.uimahousut === 0);
talk('pappi'); check('the vicar offers no bell quest', g.q.kello === 0);

// ---- oars: the package chain ends at Pokkari ----
g.q.paketti = 0; g.npcs.find((n) => n.id === 'reijo').flags.met = false;
talk('reijo'); check('Reijo starts the package chain', g.q.paketti === 1 && C.has(g, 'sauna'));
['ilpo', 'pappi', 'raili', 'matti'].forEach((id, i) => { talk(id, id === 'matti' ? 'out' : 'out'); });
check('the package reached Pokkari', g.q.paketti === 5, g.q.paketti);
check('no oars yet', !g.q.veneAirot);
talk('pokkari');
check('Pokkari swaps the tape for the oars', g.q.paketti === 6 && g.q.veneAirot === 1 && C.has(g, 'pokkari') && g.flags.pubPass);

// ---- plug: who bit the pike ----
['nakit', 'kirkko'].forEach((k) => C.find(g, k, true));
talk('taisto', 'kalamuseo');
check('Taisto tells about the boat after two lake clues', C.has(g, 'vene') && g.q.vene === 1);
talk('taisto', 'kalamuseo');
check('the next talk starts the pike-bite quest', g.q.murha === 1, g.q.murha);
['tuula', 'mauno'].forEach((id) => talk(id, id === 'mauno' ? 'poliisiasema' : 'out'));
talk('taisto', 'kalamuseo');
check('the confession gives the plug', g.q.murha === 3 && g.q.veneTulppa === 1, g.q.murha + '/' + g.q.veneTulppa);

// ---- tar: Opa's Saab ----
talk('kosti'); check('Kosti starts the car quest', g.q.opa === 1 && g.q.eggs > 0);
g.q.opaHits = 5; g.q.opa = 2; talk('kosti');
check('Kosti pays in tar', g.q.opa === 3 && g.q.veneTerva === 1);

// ---- the boat is complete ----
check('all three parts are in hand', GTK.boat.have(g).length === 3 && GTK.boat.missing(g).length === 0, GTK.boat.have(g).join());
h.done();
