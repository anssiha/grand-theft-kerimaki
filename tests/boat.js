'use strict';
// The old boat, its repair, rowing and Nuotiosaari. Run: node tests/boat.js
const h = require('./harness')();
const { g, W, GTK, step, press, key, talkAll, check, els } = h;
const C = GTK.clues, B = GTK.boat;
step(3); press('KeyE'); step(2); talkAll();
g.state = 'play'; g.scene = 'out'; g.flags.dressed = true; g.clothes = { kengat: 1, housut: 1, paita: 1 };
const rami = g.npcs.find((n) => n.id === 'rami');
const goto = (x, y) => { g.state = 'play'; g.scene = 'out'; g.player.x = x; g.player.y = y; step(3); };
const hold = (code, cond, max) => { key(code, true); let n = 0; while (!cond() && n++ < (max || 1500)) step(1); key(code, false); return n; };
const dockPier = () => goto(W.pier.x + W.pier.w - 12, W.pier.y + 12);

// ---- the island is land, but cut off ----
check('island interior is walkable', !g.collides(W.campfire.x, W.campfire.y, 4) && !g.collides(W.landIsle.x, W.landIsle.y, 4) && !g.collides(rami.x, rami.y, 4));
check('water surrounds the island', g.collides(W.island.x - 10, W.island.y + 40, 4) && g.collides(W.island.x + W.island.w + 10, W.island.y + 40, 4) && g.collides(W.island.x + 80, W.island.y - 10, 4) && g.collides(W.island.x + 80, W.island.y + W.island.h + 10, 4));
check('the island corners are chamfered water', g.collides(W.island.x + 4, W.island.y + 4, 3));
check('no random tree sits on the campfire', !W.trees.some((t) => Math.hypot(t.x - W.campfire.x, t.y - W.campfire.y) < 16));

// ---- before the clue: a sunken wreck ----
dockPier();
check('wreck can be examined from the pier end', g.interact && g.interact.kind === 'boat' && g.interact.act === 'wreck', g.interact && g.interact.kind);
press('KeyE'); step(2); talkAll();
check('before the clue it is just a wreck with a warning', g.state === 'play' && !g.q.vene);
check('oars are not lying around', !g.pickups.some((p) => p.type === 'airot'));

// ---- clue starts the repair task ----
['sauna', 'nakit', 'kirkko'].forEach((k) => C.find(g, k, true));
C.find(g, 'vene', true);
check('finding the vene clue starts the boat task', g.q.vene === 1);
check('clue text mentions the island', /Nuotiosaar/.test(C.byId.vene.text));
check('Taisto tells what is needed', (() => { const t = g.npcs.find((n) => n.id === 'taisto'); const r = GTK.boat.reminder(g).join(' '); return /Pokkari/.test(r) && /Kosti/.test(r) && /haukea/.test(r) && t; })());
// a wreck without parts
dockPier(); press('KeyE'); step(2); talkAll();
check('without parts the boat stays sunk', g.q.vene === 1);
// goal arrow walks through the steps: oars from Pokkari, plug from Taisto, tar from Kosti
Object.assign(g.player, W.spots.far); g.arrowQuest = false; step(3);
check('goal 1: the oars (package chain)', /Airot/.test(els.goalText.textContent), els.goalText.textContent);
g.give('airot');
check('picking up the oars', g.q.veneAirot === 1, g.q.veneAirot);
Object.assign(g.player, W.spots.far); step(3);
check('goal 2: the plug (pike bite)', /Tulppa/.test(els.goalText.textContent), els.goalText.textContent);
g.give('tulppa'); Object.assign(g.player, W.spots.far); step(3);
check('goal 3: the tar (Opa and Kosti)', /Terva/.test(els.goalText.textContent), els.goalText.textContent);
g.give('terva');
check('parts counted', B.have(g).length === 3 && B.missing(g).length === 0);
Object.assign(g.player, W.spots.far); step(3);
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
// the island sits north of the pier: row round it on the east side
hold('KeyD', () => g.player.x >= W.boatIsle.x, 600);
hold('KeyW', () => g.player.y <= 100, 1500);
check('rowing north up the lake', g.player.y <= 101 && B.fits(g.player.x, g.player.y), g.player.y);
hold('KeyD', () => false, 120);
check('cannot row onto dry land to the east', g.player.x <= W.w - 4);
hold('KeyS', () => g.player.y >= W.boatIsle.y, 900);   // back down to the island's dock level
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
g.flags.rowing = false; Object.assign(g.player, W.spots.woods);
check('load restores rowing', GTK.save.load() && g.flags.rowing === true && B.fits(g.player.x, g.player.y));
GTK.save.clear();
press('KeyE'); step(2);
check('landed on the island', g.flags.rowing === false && g.flags.boatAt === 'isle' && !g.collides(g.player.x, g.player.y, 4));
step(3); check('goal: talk to Rami', /Rami istuu nuotion/.test(els.goalText.textContent), els.goalText.textContent);
g.player.x = rami.x - 12; g.player.y = rami.y + 6; step(3);
check('Rami can be talked to on the island', g.interact && g.interact.kind === 'npc' && g.interact.npc.id === 'rami');
check('island visited is remembered on the map', g.flags.visited && g.flags.visited.nuotiosaari === true, JSON.stringify(g.flags.visited));

// ---- row back ----
goto(W.landIsle.x, W.landIsle.y);
check('boat waits at the island', g.interact && g.interact.act === 'board', g.interact && g.interact.act);
press('KeyE'); step(2); check('rowing again', g.flags.rowing === true);
hold('KeyS', () => g.player.y >= W.boat.y, 1500);
hold('KeyA', () => g.player.x <= W.boat.x + 6, 600);
step(2);
check('back at the pier dock', g.interact && g.interact.act === 'land-pier', g.interact && g.interact.act + ' @' + g.player.x + ',' + g.player.y);
press('KeyE'); step(2);
check('stepped onto the pier', !g.flags.rowing && g.flags.boatAt === 'pier' && !g.collides(g.player.x, g.player.y, 4));

// ---- safety nets ----
Object.assign(g.player, W.spots.bay); g.flags.rowing = false; step(3);
check('standing in the lake without a boat puts you on the pier', !g.collides(g.player.x, g.player.y, 3), g.player.x + ',' + g.player.y);
g.flags.rowing = true; B.abandon(g);
check('passing out in the boat sends it home', !g.flags.rowing && g.flags.boatAt === 'pier');
check('drunk rowing never leaves the water', (() => { g.state = 'play'; g.promille = 1.5; g.flags.rowing = true; g.player.x = W.boat.x; g.player.y = W.boat.y; key('KeyW', true); for (let i = 0; i < 600; i++) { g.promille = 1.5; step(1); } key('KeyW', false); const ok = B.fits(g.player.x, g.player.y); g.flags.rowing = false; return ok; })());
h.done();
