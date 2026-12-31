'use strict';
// Hallucinations grow with promille. Run: node tests/hallu.js
const h = require('./harness')();
const { g, GTK, step, press, talkAll, check } = h;
step(3); press('KeyE'); step(2); talkAll();
g.state = 'play'; g.flags.dressed = true; g.scene = 'out';
const seen = new Set();
const run = (p, steps) => { for (let i = 0; i < steps; i++) { g.promille = p; g.visionCd = Math.min(g.visionCd, 0.01); step(2); g.visions.forEach((v) => seen.add(v.kind)); if (g.visions.length > 1) { /* let them live */ } } };
g.visions = []; g.promille = 0.5; g.visionCd = 0; step(30);
check('no hallucinations below 1 per mille', g.visions.length === 0);
const kindsLow = new Set();
g.visions = []; run(1.2, 60); seen.forEach((k) => kindsLow.add(k));
check('some hallucinations at 1.2', kindsLow.size > 0);
check('only mild kinds at 1.2', ['norsu', 'kala', 'nalle', 'nakki'].concat([]).length && [...kindsLow].every((k) => ['norsu', 'kala', 'nalle', 'nakki'].includes(k)), [...kindsLow].join());
seen.clear(); g.visions = []; run(2.9, 400);
check('absurd kinds appear above 2.4', ['kirkko', 'silmat', 'kuu'].some((k) => seen.has(k)), [...seen].join());
check('many at once when really drunk', (() => { g.visions = []; for (let i = 0; i < 30; i++) { g.promille = 2.9; g.visionCd = 0; step(2); } return g.visions.length >= 3; })(), g.visions.length);
// surreal talk
const n = g.npcs.find((x) => x.id === 'reijo');
g.promille = 3; let weird = 0;
for (let i = 0; i < 60; i++) { const out = GTK.banter.wrap(g, n, ['Moi.'], false, { lines: ['Moi.'] }); if (out.some((l) => l.text && GTK.banter.surreal.includes(l.text))) weird++; n.flags.told = {}; }
check('surreal lines in conversation when far gone', weird > 15, weird);
g.promille = 0.2; weird = 0;
for (let i = 0; i < 60; i++) { const out = GTK.banter.wrap(g, n, ['Moi.'], false, { lines: ['Moi.'] }); if (out.some((l) => l.text && GTK.banter.surreal.includes(l.text))) weird++; }
check('no surreal talk when sober', weird === 0);
h.done();
