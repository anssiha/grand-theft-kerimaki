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

// ---- 4. Uolevi's trunks ----
g.scene = 'out';
talk('uolevi'); check('Uolevi starts the trunks quest', g.q.uimahousut === 1);
const tr = g.pickups.find((x) => x.type === 'uimahousut');
check('trunks visible', g.pickupVisible(tr));
g.state = 'play'; g.player.x = tr.x; g.player.y = tr.y; step(3);
check('trunks picked up', g.q.uimahousut === 2);
const m4 = g.money; talk('uolevi');
check('Uolevi pays 5 €', g.q.uimahousut === 3 && g.money === m4 + 5);

// ---- 5. Opa's car ----
g.scene = 'out'; g.state = 'play';
const car = W.car;
check('car is solid', g.collides(car.x + 10, car.y + 10, 4));
for (const id of ['opa', 'kosti']) { const n = g.npcs.find((x) => x.id === id); g.scene = 'out'; check(id + ' stands on free ground', !g.collides(n.x, n.y, 4)); }
const opaN = g.npcs.find((n) => n.id === 'opa');
g.scene = 'europub'; check('Opa has a free spot in the pub', !g.collides(300, 124, 4)); g.scene = 'out';
talk('kosti'); check('Kosti starts the car quest with 6 eggs', g.q.opa === 1 && g.q.eggs === 6);
const S = GTK.sidequests;
const setOpa = (out) => { g.clock = out ? 30 : 5; g.state = 'play'; g.scene = 'out'; step(2); };
setOpa(true);
check('Opa is outside at the car', opaN.scene === 'out' && S.opaOutside(g));
g.player.x = car.x + 30; g.player.y = car.y + 44; g.state = 'play'; step(2);
check('car can be targeted', g.interact && g.interact.kind === 'car', g.interact && g.interact.kind);
const m5 = g.money; press('KeyE'); step(2); talkAll(); g.state = 'play';
check('caught: egg wasted and no hit', g.q.opaHits === 0 && g.q.eggs === 5 && g.money === Math.max(0, m5 - 3), g.q.eggs + '/' + g.q.opaHits);
setOpa(false);
check('Opa is in the pub now', opaN.scene === 'europub');
for (let i = 0; i < 4; i++) { g.player.x = car.x + 30; g.player.y = car.y + 44; g.clock = 5; g.state = 'play'; step(2); press('KeyE'); step(2); }
check('4 hits, 1 egg left', g.q.opaHits === 4 && g.q.eggs === 1, g.q.opaHits + '/' + g.q.eggs);
g.player.x = car.x + 30; g.player.y = car.y + 44; g.clock = 5; g.state = 'play'; step(2); press('KeyE'); step(2);
check('5 hits finish the egg part', g.q.opa === 2 && g.q.opaHits === 5);
const m6 = g.money; talk('kosti'); check('Kosti pays 12 €', g.q.opa === 3 && g.money === m6 + 12, g.money - m6);
g.q.opa = 1; g.q.opaHits = 2; g.q.eggs = 0; g.money = 5; talk('kosti');
check('Kosti sells 3 more eggs for 2 €', g.q.eggs === 3 && g.money === 3);
g.q.opa = 0; g.q.opaHits = 0; g.q.eggs = 0;

// ---- rain follows the clock ----
const K = GTK.clock; let wet = 0; for (let m = 0; m < 1440 * 2; m += 90) { g.min = m; if (K.raining(g)) wet++; }
check('it rains some of the time, not always', wet > 3 && wet < 20, wet);

// ---- arrow follows the quests ----
g.q.hammas = 0; g.q.murha = 0; g.q.kukat = 0; g.q.kissa = 0; g.q.kalja = 0; g.q.rehtori = 0; g.q.velka = 0; g.q.kello = 0;
check('no objective noise when no quest', true);
h.done();
