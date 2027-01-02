'use strict';
// The church is open, the bride asks about the rings, and the rings turn up inside the pike.
// Run: node tests/church.js
process.env.GTK_SIDEQUESTS = '0';
const h = require('./harness')();
const { g, W, GTK, step, press, talkAll, check } = h;
step(3); press('KeyE'); step(2); talkAll();
g.flags.dressed = true; g.clothes = { kengat: 1, housut: 1, paita: 1 }; GTK.events.enabled = false;
const find = (id) => g.npcs.find((n) => n.id === id);

// ---- the church ----
const b = W.buildings.find((q) => q.id === 'kirkko');
const moved = g.npcs.filter((n) => n.scene === 'out' && Math.abs(n.x - b.door.x) < 80); moved.forEach((n) => { n.x += 200; });
g.state = 'play'; g.scene = 'out'; g.player.x = b.door.x; g.player.y = b.y + b.h + 8; step(2); press('KeyE'); step(2);
check('the church door is open', g.scene === 'kirkko', g.scene);
step(40);
const mummo = find('mummo');
g.player.x = mummo.x + 44; g.player.y = mummo.y + 6; step(2);
check("Hilla's grandmother can be reached from the aisle", !g.collides(g.player.x, g.player.y, 5) && g.interact && g.interact.npc === mummo, g.interact && g.interact.kind);
press('KeyE'); step(2); check('she talks', g.state === 'dialog'); talkAll();

// ---- telling or lying to Hilla ----
const hilla = find('hilla'), q = GTK.dialogue.npc.hilla(g, hilla).lines.find((l) => l.opts);
check('Hilla asks about the rings', /sormukset/.test(q.text) && q.opts.length === 2);
const slip = (flag) => { g.flags.ringsLie = g.flags.ringsTold = false; if (flag) g.flags[flag] = true; return GTK.finale.endingText(g, 'kept'); };
check('the ending remembers the lie', /valheestasi/.test(slip('ringsLie')));
check('the ending remembers the truth', /laskea kymmeneen/.test(slip('ringsTold')));
slip();
hilla.flags.met = false; g.scene = 'out'; g.state = 'play'; Object.assign(hilla, W.spots.far); g.player.x = hilla.x; g.player.y = hilla.y + 12;
g.openDialog('Hilla', GTK.dialogue.npc.hilla(g, hilla).lines); talkAll();
check('answering sets one of the flags', !!g.flags.ringsLie !== !!g.flags.ringsTold, JSON.stringify([g.flags.ringsLie, g.flags.ringsTold]));

// ---- the rings ----
const rami = JSON.stringify(GTK.dialogue.npc.rami(g, find('rami')).lines);
check('the rings are in the pike', /annoin ne hauelle/.test(rami) && /kaksi sormusta/.test(rami));
check('the ending mentions the rings', /Vihkisormukset löytyivät hauen kurkusta/.test(GTK.finale.endingText(g, 'released')));
h.done();
