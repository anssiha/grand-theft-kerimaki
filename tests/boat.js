'use strict';
// The old boat, its repair, rowing and Nuotiosaari. Run: node tests/boat.js
const h = require('./harness')();
const { g, W, GTK, step, press, key, talkAll, check, els } = h;
const C = GTK.clues, B = GTK.boat;
step(3); press('KeyE'); step(2); talkAll();
g.state = 'play'; g.scene = 'out'; g.flags.dressed = true; g.clothes = { kengat: 1, housut: 1, paita: 1 };
const kimmo = g.npcs.find((n) => n.id === 'kimmo');
const goto = (x, y) => { g.state = 'play'; g.scene = 'out'; g.player.x = x; g.player.y = y; step(3); };
const hold = (code, cond, max) => { key(code, true); let n = 0; while (!cond() && n++ < (max || 1500)) step(1); key(code, false); return n; };
const dockPier = () => goto(W.pier.x + W.pier.w - 12, W.pier.y + 12);

// ---- the island is land, but cut off ----
check('island interior is walkable', !g.collides(W.campfire.x, W.campfire.y, 4) && !g.collides(W.landIsle.x, W.landIsle.y, 4) && !g.collides(kimmo.x, kimmo.y, 4));
check('water surrounds the island', g.collides(W.island.x - 10, W.island.y + 40, 4) && g.collides(W.island.x + W.island.w + 10, W.island.y + 40, 4) && g.collides(W.island.x + 80, W.island.y - 10, 4) && g.collides(W.island.x + 80, W.island.y + W.island.h + 10, 4));
check('the island corners are chamfered water', g.collides(W.island.x + 4, W.island.y + 4, 3));
check('no random tree sits on the campfire', !W.trees.some((t) => Math.hypot(t.x - W.campfire.x, t.y - W.campfire.y) < 16));

// ---- before the clue: a sunken wreck ----
dockPier();
check('wreck can be examined from the pier end', g.interact && g.interact.kind === 'boat' && g.interact.act === 'wreck', g.interact && g.interact.kind);
press('KeyE'); step(2); talkAll();
check('before the clue it is just a wreck with a warning', g.state === 'play' && !g.q.vene);
check('oars are not lying around yet', !g.pickups.some((p) => p.type === 'airot' && p.needs && g.q[p.needs.q] === p.needs.v));

// ---- clue starts the repair task ----
['sauna', 'nakit', 'kirkko'].forEach((k) => C.find(g, k, true));
C.find(g, 'vene', true);
check('finding the vene clue starts the boat task', g.q.vene === 1);
check('clue text mentions the island', /Nuotiosaar/.test(C.byId.vene.text));
check('Taisto tells what is needed', (() => { const t = g.npcs.find((n) => n.id === 'taisto'); const r = GTK.boat.reminder(g).join(' '); return /airot/.test(r) && /Sirkalta/.test(r) && t; })());
// a wreck without parts
dockPier(); press('KeyE'); step(2); talkAll();
check('without parts the boat stays sunk', g.q.vene === 1);
// goal arrow walks through the steps
g.player.x = 100; g.player.y = 100; g.arrowQuest = false; step(3);
check('goal 1: fetch the oars', /airot/.test(els.goalText.textContent), els.goalText.textContent);
const oars = g.pickups.find((p) => p.type === 'airot');
check('oars are visible after the clue', oars && oars.alive);
goto(oars.x, oars.y); step(5);
check('picking up the oars', g.q.veneAirot === 1 && !oars.alive, g.q.veneAirot);
g.player.x = 100; g.player.y = 100; step(3);
check('goal 2: buy the plug and tar', /tulppa/.test(els.goalText.textContent) && /terva/.test(els.goalText.textContent), els.goalText.textContent);

// ---- Sirkka sells the rest ----
let spec = null; const realMenu = g.openMenu; g.openMenu = (s) => { spec = s; };
const sirkka = g.npcs.find((n) => n.id === 'sirkka');
GTK.dialogue.npc.sirkka(g, sirkka).after();
g.openMenu = realMenu; g.state = 'play';
check('K-market sells tulppa and terva', spec && spec.options.some((o) => /Tulppa/.test(o.label)) && spec.options.some((o) => /Terva/.test(o.label)));
g.money = 20; g.give('tulppa'); g.give('terva');
check('parts counted', B.have(g).length === 3 && B.missing(g).length === 0);
g.player.x = 100; g.player.y = 100; step(3);
check('goal 3: repair at the pier end', /Korjaa vene/.test(els.goalText.textContent), els.goalText.textContent);

// ---- repair ----
dockPier(); check('repair offered', g.interact && g.interact.act === 'wreck' && /Korjaa/.test(g.interact.label), g.interact && g.interact.label);
press('KeyE'); step(2); talkAll();
check('boat is mended', g.q.vene === 2 && g.flags.boatAt === 'pier');
step(3); check('can board it', g.interact && g.interact.act === 'board', g.interact && g.interact.act);

// ---- rowing ----
press('KeyE'); step(2);
check('rowing mode on, boat under the player', g.flags.rowing === true && Math.hypot(g.player.x - W.boat.x, g.player.y - W.boat.y) < 2);
step(2); check('only a landing is offered at the pier dock', g.interact && g.interact.act === 'land-pier');
hold('KeyA', () => false, 60);
check('the pier (land) blocks the boat', g.player.x >= W.pier.x + W.pier.w + R() - 1, g.player.x);
function R() { return 5; }
const y0 = g.player.y; hold('KeyW', () => g.player.y <= 100, 1500);
check('rowing north up the lake', g.player.y <= 101 && B.fits(g.player.x, g.player.y), g.player.y);
hold('KeyD', () => false, 120);
check('cannot row onto dry land to the east', g.player.x <= W.w - 4);
hold('KeyA', () => g.player.x <= W.boatIsle.x, 1500);
check('reached the island dock', Math.abs(g.player.x - W.boatIsle.x) < 3 && B.fits(g.player.x, g.player.y), g.player.x + ',' + g.player.y);
hold('KeyA', () => false, 120);
check('the island blocks the bow', g.player.x >= W.island.x + W.island.w + 4, g.player.x);
// to the dock level
hold('KeyS', () => g.player.y >= W.boatIsle.y, 300); hold('KeyW', () => g.player.y <= W.boatIsle.y, 300);
step(2);
check('landing offered at the island', g.interact && g.interact.act === 'land-isle', g.interact && g.interact.act);

// ---- save mid-row keeps you on the water ----
GTK.save.clear(); g.state = 'play'; GTK.save.save();
g.flags.rowing = false; g.player.x = 300; g.player.y = 300;
check('load restores rowing', GTK.save.load() && g.flags.rowing === true && B.fits(g.player.x, g.player.y));
GTK.save.clear();
press('KeyE'); step(2);
check('landed on the island', g.flags.rowing === false && g.flags.boatAt === 'isle' && !g.collides(g.player.x, g.player.y, 4));
step(3); check('goal: talk to Kimmo', /Kimmo nukkuu nuotion/.test(els.goalText.textContent), els.goalText.textContent);
g.player.x = kimmo.x - 12; g.player.y = kimmo.y + 6; step(3);
check('Kimmo can be talked to on the island', g.interact && g.interact.kind === 'npc' && g.interact.npc.id === 'kimmo');
check('island visited is remembered on the map', g.flags.visited && g.flags.visited.nuotiosaari === true, JSON.stringify(g.flags.visited));

// ---- row back ----
goto(W.landIsle.x, W.landIsle.y);
check('boat waits at the island', g.interact && g.interact.act === 'board', g.interact && g.interact.act);
press('KeyE'); step(2); check('rowing again', g.flags.rowing === true);
hold('KeyD', () => g.player.x >= 2340, 600); hold('KeyS', () => g.player.y >= W.boat.y, 1500);
hold('KeyD', () => g.player.x >= W.boat.x - 6, 300);
step(2);
check('back at the pier dock', g.interact && g.interact.act === 'land-pier', g.interact && g.interact.act + ' @' + g.player.x + ',' + g.player.y);
press('KeyE'); step(2);
check('stepped onto the pier', !g.flags.rowing && g.flags.boatAt === 'pier' && !g.collides(g.player.x, g.player.y, 4));

// ---- safety nets ----
g.player.x = 2340; g.player.y = 300; g.flags.rowing = false; step(3);
check('standing in the lake without a boat puts you on the pier', !g.collides(g.player.x, g.player.y, 3), g.player.x + ',' + g.player.y);
g.flags.rowing = true; B.abandon(g);
check('passing out in the boat sends it home', !g.flags.rowing && g.flags.boatAt === 'pier');
check('drunk rowing never leaves the water', (() => { g.state = 'play'; g.promille = 1.5; g.flags.rowing = true; g.player.x = W.boat.x; g.player.y = W.boat.y; key('KeyW', true); for (let i = 0; i < 600; i++) { g.promille = 1.5; step(1); } key('KeyW', false); const ok = B.fits(g.player.x, g.player.y); g.flags.rowing = false; return ok; })());
h.done();
