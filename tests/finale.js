'use strict';
// The pier, Kimmo and the endings. Run: node tests/finale.js
const h = require('./harness')();
const { g, W, GTK, step, press, talkAll, check, els } = h;
const C = GTK.clues;

step(3); press('KeyE'); step(2); talkAll();
g.state = 'play'; g.scene = 'out'; g.flags.dressed = true; g.clothes = { kengat: 1, housut: 1, paita: 1 };

// ---- the pier ----
check('pier is a walkable gap in the water', !g.collides(W.pier.x + 40, W.pier.y + 12, 4));
check('end of the pier stops you (open water)', g.collides(W.pier.x + W.pier.w + 6, W.pier.y + 12, 4));
check('water elsewhere is still solid', g.collides(2320, 300, 4) && g.collides(2320, 900, 4));
check('the pier is reachable from the shore', !g.collides(2270, 616, 4), [2250, 2260, 2270].map((x) => g.collides(x, 616, 4)).join());
const kimmo = g.npcs.find((n) => n.id === 'kimmo');
check('Kimmo exists and starts hidden', kimmo && kimmo.scene === 'hidden');

// ---- hidden Kimmo cannot be talked to ----
g.player.x = W.pier.x + W.pier.w - 10; g.player.y = W.pier.y + 12; step(3);
check('no interaction before the clue', !g.interact || g.interact.kind !== 'npc', g.interact && g.interact.kind);

// ---- clue reveals him, arrow points at the pier ----
g.flags.pubPass = true;
['sauna', 'nakit', 'kirkko'].forEach((k) => C.find(g, k, true));
check('vene is findable with two lake clues', C.find(g, 'vene', true));
check('Kimmo appears outside', kimmo.scene === 'out');
step(3);
check('interaction offered at the pier', g.interact && g.interact.kind === 'npc' && g.interact.npc.id === 'kimmo', g.interact && g.interact.kind);
g.player.x = 100; g.player.y = 100; g.arrowQuest = false; step(3);
check('goal text names the pier', /laiturilla/.test(els.goalText.textContent), els.goalText.textContent);

// ---- save/load keeps him visible ----
GTK.save.clear(); g.state = 'play'; GTK.save.save();
kimmo.scene = 'hidden'; g.clues = {};
check('load restores clues', GTK.save.load());
check('and Kimmo is visible again', g.npcs.find((n) => n.id === 'kimmo').scene === 'out');
GTK.save.clear();

// ---- the finale, version A: teddy returned, pike released ----
g.q.paketti = 6; g.state = 'play'; g.scene = 'out';
const k2 = g.npcs.find((n) => n.id === 'kimmo');
g.player.x = W.pier.x + W.pier.w - 10; g.player.y = W.pier.y + 12; step(3); press('KeyE'); step(2); talkAll();
check('after the dialogue a pike menu opens', g.state === 'menu', g.state);
check('menu asks about the pike', /haukelle/.test(els.menuTitle.textContent), els.menuTitle.textContent);
press('KeyS'); step(2); press('KeyE'); step(3);
check('game ends with the Kimmo ending', g.state === 'ending' && g.endKind === 'kimmo', g.state + '/' + g.endKind);
check('ending title', els.endTitle.textContent === 'KIMMO LÖYTYI', els.endTitle.textContent);
check('ending text: teddy returned and pike released', /Pokkari odotti rannassa/.test(els.endTag.textContent) && /vapautensa/.test(els.endTag.textContent), els.endTag.textContent);
check('ending text asks for the name', /Mikä sun nimi oli/.test(els.endTag.textContent));
check('pike choice remembered', g.flags.pike === 'released');
const u = GTK.extras.unlocked();
check('achievements: found Kimmo + free pike + detective', u.kimmo && u.hauki && !u['etsivä'], Object.keys(u).join());

// ---- version B: teddy not returned, pike kept ----
press('KeyE'); step(3);               // back to the title
g.state = 'play'; g.scene = 'out'; g.flags.dressed = true; g.q.paketti = 3;
['sauna', 'nakit', 'kirkko', 'vene'].forEach((k) => C.find(g, k, true));
g.player.x = W.pier.x + W.pier.w - 10; g.player.y = W.pier.y + 12; step(3); press('KeyE'); step(2); talkAll();
press('KeyS'); step(2); press('KeyS'); step(2); press('KeyE'); step(3);
check('B: Pokkari waited with white knuckles', /rystyset valkoisina/.test(els.endTag.textContent), els.endTag.textContent);
check('B: pike stays with Kimmo', /sohvallaan/.test(els.endTag.textContent) && g.flags.pike === 'kept');

// ---- version C: J cancels the menu but the question comes back ----
press('KeyE'); step(3);
g.state = 'play'; g.scene = 'out'; g.flags.dressed = true;
['sauna', 'nakit', 'kirkko', 'vene'].forEach((k) => C.find(g, k, true));
g.player.x = W.pier.x + W.pier.w - 10; g.player.y = W.pier.y + 12; step(3); press('KeyE'); step(2); talkAll();
press('KeyJ'); step(3);
check('C: cancelling just asks again', g.state === 'menu', g.state);
press('KeyE'); step(3);
check('C: and then the first option ends it', g.state === 'ending' && g.flags.pike === 'returned');

// ---- the pizza ending is now the "gave up" ending ----
check('pizza ending mentions Kimmo', /Kimmo/.test(GTK.extras.endings.pizza.tag));
h.done();
