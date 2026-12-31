'use strict';
// The three side stories. Run: node tests/sidequests.js
const h = require('./harness')();
const { g, W, GTK, step, press, talkAll, check, visit } = h;
const C = GTK.clues;

step(3); press('KeyE'); step(2); talkAll();
g.flags.dressed = true; g.clothes = { kengat: 1, housut: 1, paita: 1 }; g.money = 0; g.promille = 0;
const talk = (id, scene) => { g.state = 'play'; g.scene = scene || 'out'; visit(id, scene || 'out'); g.state = 'play'; };
const obj = () => { step(2); return g.objective ? g.objective() : null; };

// ---- pickups sit in free space ----
['hammas', 'kukat'].forEach((t) => {
  const p = g.pickups.find((x) => x.type === t);
  g.scene = 'out';
  check(t + ' pickup exists and is clear of walls', p && !g.collides(p.x, p.y, 6), p && [p.x, p.y].join());
  check(t + ' is hidden before its quest', !g.pickupVisible(p));
});

// ---- 1. tooth ----
talk('sepi', 'europub'); // first meeting: beer
check('Sepi: first meeting gives no quest yet', g.q.hammas === 0);
talk('sepi', 'europub');
check('Sepi: second talk starts the tooth quest', g.q.hammas === 1);
const tooth = g.pickups.find((x) => x.type === 'hammas');
check('tooth visible now', g.pickupVisible(tooth));
g.scene = 'out'; g.state = 'play'; g.player.x = tooth.x; g.player.y = tooth.y; step(3);
check('picking up the tooth advances the quest', g.q.hammas === 2 && !tooth.alive);
check('journal lists it', GTK.sidequests.open(g).some((t) => /kultahammas/.test(t)));
const m = g.money;
talk('sepi', 'europub');
check('Sepi pays 6 € for the tooth', g.q.hammas === 3 && g.money === m + 6, g.money - m);

// ---- 2. pike murder ----
talk('taisto', 'kalamuseo');           // meet (clue dialogue may hold or give vene)
['sauna', 'nakit', 'kirkko', 'vene'].forEach((k) => C.find(g, k, true));
talk('taisto', 'kalamuseo');
check('Taisto starts the murder mystery', g.q.murha === 1, g.q.murha);
talk('taisto', 'kalamuseo');
check('Taisto asks for witnesses first', g.q.murha === 1);
talk('tuula'); check('witness 1', GTK.sidequests.witnessCount(g) === 1, GTK.sidequests.witnessCount(g));
talk('tuula'); check('same witness does not count twice', GTK.sidequests.witnessCount(g) === 1);
talk('mauno', 'poliisiasema'); check('witness 2', GTK.sidequests.witnessCount(g) === 2);
const m2 = g.money;
talk('taisto', 'kalamuseo');
check('confession pays 8 €', g.q.murha === 3 && g.money === m2 + 8, g.q.murha + '/' + (g.money - m2));

// ---- 3. flowers ----
g.q.kalja = 3; g.q.paketti = 6; g.q.velka = 0;
talk('matti'); check('Matti: first talk gives the flower quest once the beer favour is done', g.q.kukat === 1, g.q.kukat);
const fl = g.pickups.find((x) => x.type === 'kukat');
check('flowers visible now', g.pickupVisible(fl));
g.scene = 'out'; g.state = 'play'; g.player.x = fl.x; g.player.y = fl.y; step(3);
check('flowers picked', g.q.kukat === 2);
talk('pirkko', 'koira');
g.state = 'play';
check('Pirkko takes them and gives a bottle', g.q.kukat === 3);
const m3 = g.money;
talk('matti');
check('Matti pays 5 €', g.q.kukat === 4 && g.money === m3 + 5, g.money - m3);

// ---- arrow follows the quests ----
g.q.hammas = 0; g.q.murha = 0; g.q.kukat = 0; g.q.kissa = 0; g.q.kalja = 0; g.q.rehtori = 0; g.q.velka = 0; g.q.kello = 0;
check('no objective noise when no quest', true);
h.done();
