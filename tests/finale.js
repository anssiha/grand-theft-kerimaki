'use strict';
// The pier, Rami and the endings. Run: node tests/finale.js
const h = require('./harness')();
const { g, W, GTK, step, press, talkAll, check, els } = h;
const C = GTK.clues;

step(3); press('KeyE'); step(2); talkAll();
g.state = 'play'; g.scene = 'out'; g.flags.dressed = true; g.clothes = { kengat: 1, housut: 1, paita: 1 };

// ---- the pier ----
check('pier is a walkable gap in the water', !g.collides(W.pier.x + 40, W.pier.y + 12, 4));
check('end of the pier stops you (open water)', g.collides(W.pier.x + W.pier.w + 6, W.pier.y + 12, 4));
check('water elsewhere is still solid', g.collides(700, 1250, 4) && g.collides(1500, 1250, 4));
check('the pier is reachable from the shore', ![4, 14, 30].some((d) => g.collides(W.pier.x + d, W.pier.y + 12, 4)), [4, 14, 30].map((d) => g.collides(W.pier.x + d, W.pier.y + 12, 4)).join());
const rami = g.npcs.find((n) => n.id === 'rami');
const atRami = () => { g.state = 'play'; g.scene = 'out'; g.player.x = rami.x - 12; g.player.y = rami.y + 6; step(3); };
check('Rami exists and starts hidden', rami && rami.scene === 'hidden');

// ---- hidden Rami cannot be talked to ----
atRami();
check('no interaction before the clue', !g.interact || g.interact.kind !== 'npc', g.interact && g.interact.kind);

// ---- clue reveals him, arrow points at the pier ----
g.flags.pubPass = true;
['sauna', 'nakit', 'kirkko'].forEach((k) => C.find(g, k, true));
check('vene is findable with two lake clues', C.find(g, 'vene', true));
check('Rami appears outside', rami.scene === 'out');
step(3);
check('interaction offered next to Rami on the island', g.interact && g.interact.kind === 'npc' && g.interact.npc.id === 'rami', g.interact && g.interact.kind);
Object.assign(g.player, W.spots.far); g.arrowQuest = false; step(3);
check('goal text names the next boat step', /Airot/.test(els.goalText.textContent), els.goalText.textContent);

// ---- save/load keeps him visible ----
GTK.save.clear(); g.state = 'play'; GTK.save.save();
rami.scene = 'hidden'; g.clues = {};
check('load restores clues', GTK.save.load());
check('and Rami is visible again', g.npcs.find((n) => n.id === 'rami').scene === 'out');
GTK.save.clear();

// ---- the finale, version A: teddy returned, pike released ----
g.q.paketti = 6; g.state = 'play'; g.scene = 'out';
const k2 = g.npcs.find((n) => n.id === 'rami');
atRami(); press('KeyE'); step(2); talkAll();
check('after the dialogue a pike menu opens', g.state === 'menu', g.state);
check('menu asks about the pike', /haukelle/.test(els.menuTitle.textContent), els.menuTitle.textContent);
press('KeyS'); step(2); press('KeyE'); step(3);
check('game ends with the Rami ending', g.state === 'ending' && g.endKind === 'rami', g.state + '/' + g.endKind);
check('ending title', els.endTitle.textContent === 'RAMI LÖYTYI', els.endTitle.textContent);
check('ending text: the church opens and the pike is released', /Pokkari odotti laiturilla/.test(els.endTag.textContent) && /vapautensa/.test(els.endTag.textContent), els.endTag.textContent);
check('ending text asks for the name', /Mikä siun nimi oli/.test(els.endTag.textContent));
check('pike choice remembered', g.flags.pike === 'released');
const u = GTK.extras.unlocked();
check('achievements: found Rami + free pike + detective', u.rami && u.hauki && !u['etsivä'], Object.keys(u).join());

// ---- version B: teddy not returned, pike kept ----
press('KeyE'); step(3);               // back to the title
g.state = 'play'; g.scene = 'out'; g.flags.dressed = true; g.q.paketti = 3;
['sauna', 'nakit', 'kirkko', 'vene'].forEach((k) => C.find(g, k, true));
atRami(); press('KeyE'); step(2); talkAll();
press('KeyS'); step(2); press('KeyS'); step(2); press('KeyE'); step(3);
check('B: Pokkari waited on the pier', /Pokkari odotti laiturilla/.test(els.endTag.textContent), els.endTag.textContent);
check('B: pike stays with Rami', /sakastin nurkassa/.test(els.endTag.textContent) && g.flags.pike === 'kept');

// ---- version C: J cancels the menu but the question comes back ----
press('KeyE'); step(3);
g.state = 'play'; g.scene = 'out'; g.flags.dressed = true;
['sauna', 'nakit', 'kirkko', 'vene'].forEach((k) => C.find(g, k, true));
atRami(); press('KeyE'); step(2); talkAll();
press('KeyJ'); step(3);
check('C: cancelling just asks again', g.state === 'menu', g.state);
press('KeyE'); step(3);
check('C: and then the first option ends it', g.state === 'ending' && g.flags.pike === 'returned');

// ---- the pizza ending is now the "gave up" ending ----
check('pizza ending mentions Rami', /Ramia/.test(GTK.extras.endings.pizza.tag));
h.done();
