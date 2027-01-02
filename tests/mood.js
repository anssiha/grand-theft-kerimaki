'use strict';
// Drunkenness changes how the village treats you, and the phase 4 characters. Run: node tests/mood.js
process.env.GTK_MOOD = '1';
const h = require('./harness')();
const { g, W, GTK, step, press, talkAll, visit, npc, check } = h;
const C = GTK.clues, M = GTK.mood, D = GTK.dialogue;

step(3); press('KeyE'); step(2); talkAll();
g.flags.dressed = true; g.clothes = { kengat: 1, housut: 1, paita: 1 }; g.flags.pubPass = true;
const talk = (id, scene, p) => { g.state = 'play'; g.scene = scene || 'out'; g.promille = p; visit(id, scene || 'out'); const menu = g.state === 'menu'; if (menu) { press('KeyJ'); step(2); } g.state = 'play'; return menu; };

// ---- sober refusal, and no way to get stuck ----
const menu = talk('pesonen', 'europub', 0);
check('a sober player gets no clue from Pesonen', !C.has(g, 'pubi'));
check('but he still opens the bar', menu);
talk('pesonen', 'europub', 0.7);
check('after one beer he talks', C.has(g, 'pubi'));
C.find(g, 'sauna', true);
talk('hayka', 'out', 0); talk('hayka', 'out', 0);
check('a sober player is turned away twice', !C.has(g, 'hayka'));
talk('hayka', 'out', 0);
check('the third try works even sober', C.has(g, 'hayka'));
talk('tuula', 'out', 0);
check('most villagers do not mind a sober player', C.has(g, 'nakit'));

// ---- golden buzz ----
check('limits of the golden buzz', !M.golden({ promille: 0.7 }) && M.golden({ promille: 0.8 }) && M.golden({ promille: 1.5 }) && !M.golden({ promille: 1.6 }));
g.promille = 1.0;
const pappi = D.npc.pappi(g, npc('pappi')).lines.join(' ');
check('golden: people tell a little more', /lohdullista/.test(pappi));
talk('erkko', 'europub', 1.0);
check('golden: Erkko talks without darts', C.has(g, 'tikka'));

// ---- new characters ----
['malinen', 'seppo'].forEach((id) => { const n = W.npcs.find((q) => q.id === id); check(id + ' stands in the open', n && !g.trees && !W.solids.some((s) => GTK.util.hitRect(n.x, n.y, 4, s))); });
talk('malinen', 'out', 0.6); talk('kauppinen', 'liikuntahalli', 0.6);
check('their side clues', C.has(g, 'bussi') && C.has(g, 'sali'));
check('Reino and Lea are gone', !g.npcs.some((n) => n.id === 'reino' || n.id === 'lea'));
const lines = D.npc.pari(g, npc('ridge', 'europub')).lines;
check('Ridge and Brooke talk over each other', lines.some((l) => l.who === 'Ridge') && lines.some((l) => l.who === 'Brooke'));
D.npc.pari(g, npc('brooke', 'europub'));
check('meeting one is meeting both', npc('ridge', 'europub').flags.met && npc('brooke', 'europub').flags.met);

// ---- standard Finnish speakers never use the dialect, whatever state you are in ----
const dialect = /(^|[^a-zåäö])(mie|sie|ku|oo|siun|miun|siuta|miuta|siut|miut|siulla|miulla)(?![a-zåäö])/i;
const bad = [];
[['pappi', 'out'], ['ijas', 'koulu'], ['helmi', 'terveyskeskus'], ['taisto', 'kalamuseo']].forEach(([id, sc]) => {
  const n = npc(id, sc);
  [[0, {}], [1.2, {}], [2.4, {}], [2.4, { kengat: 1, housut: 1, paita: 1 }]].forEach(([p, clothes]) => {
    g.promille = p; g.hangover = 90; g.clothes = clothes; g.smelly = p > 2; g.stats.hits = 3; g.flags.jailed = 1; g.stats.fines = 1; g.flags.crashed = 1; g.flags.mopped = 1;
    for (let i = 0; i < 60; i++) {
      n.flags.told = {};
      const res = D.npc[id](g, n);
      GTK.banter.wrap(g, n, res.lines, false, res).concat(p ? D.prelude(g, n) : []).forEach((l) => { const t = typeof l === 'string' ? l : (l.who === 'Sinä' ? '' : l.text); if (dialect.test(t)) bad.push(id + ': ' + t); });
    }
  });
});
check('vicar, headmaster, nurse and Taisto speak standard Finnish', bad.length === 0, [...new Set(bad)].slice(0, 5).join(' | '));
g.clothes = { kengat: 1, housut: 1, paita: 1 }; g.smelly = false; g.flags.jailed = 0;

// ---- Mauno watches a drunk near the station ----
const st = W.buildings.find((b) => b.id === 'poliisi');
g.state = 'play'; g.scene = 'out'; g.heat = 0; g.chasers = []; g.policeCd = 0; g.promille = 1.2;
g.player.x = st.door.x; g.player.y = st.y + st.h + 30; step(30);
check('nobody minds a golden buzz', !g.maunoWatch && g.heat === 0, g.heat);
g.promille = 2.2; step(60);
check('Mauno watches at 1.8 and over', g.maunoWatch && g.heat > 0, g.heat);
g.heat = 0; Object.assign(g.player, W.spots.far); step(30);
check('not away from the station', g.heat === 0, g.heat);
check('the arrest of a drunk walker does not call him sober', !/näin selvä/.test(D.arrest(g, { warning: true, promille: 2, drunkDriving: false, hits: 0 }).join(' ')));
// Around Kerimäki people say miulla, siun, miut: never mulla, sun, mut.
const fs = require('fs'), path = require('path'), JS = path.join(__dirname, '..', 'js'), western = [];
fs.readdirSync(JS).forEach((f) => (fs.readFileSync(path.join(JS, f), 'utf8').replace(/\/\/[^\n]*/g, '').match(/(?<![a-zåäö'-])[ms]u(n|t|lla|lle|lta|a|sta|hun)(ki)?(?![a-zåäö'])/gi) || []).forEach((w) => western.push(f + ': ' + w)));
check('the dialect is miulla and siun, not mulla and sun', !western.length, western.join(', '));
h.done();
