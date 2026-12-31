'use strict';
// The Kimmo story path: every clue can be earned from the right person.
// Run: node tests/story.js
const h = require('./harness')();
const { g, W, GTK, step, press, talkAll, check, els, visit } = h;
const C = GTK.clues;

step(3); press('KeyE'); step(2); talkAll();
g.state = 'play'; g.scene = 'out';
g.flags.dressed = true; g.clothes = { kengat: 1, housut: 1, paita: 1 };
g.money = 30; g.promille = 0;

const talk = (id, scene) => { g.state = 'play'; g.scene = scene || 'out'; visit(id, scene || 'out'); if (g.state === 'menu') { press('KeyJ'); step(2); } g.state = 'play'; };
const has = (id) => C.has(g, id);

// ---- Reijo: the sauna night, and the package ----
talk('reijo');
check('Reijo tells about the sauna night', has('sauna'));
check('and starts the package chain', g.q.paketti === 1);
check('toast mentions the new clue', /Saunayö/.test(els.toast.textContent), els.toast.textContent);

// ---- gated clues stay shut until the right condition ----
talk('tuula'); check('Tuula: nakit after the sauna clue', has('nakit'));
talk('kauko', 'kirkko'); check('Kauko: church clue', has('kirkko'));
talk('ilpo'); check('Ilpo: his guest', has('ilpo') && g.q.paketti === 2, g.q.paketti);
check('two lake clues are in hand', C.can(g, 'vene'));

// reset the lake clues to test Taisto's gate
['nakit', 'kirkko'].forEach((k) => delete g.clues[k]);
talk('taisto', 'kalamuseo');
check('Taisto holds back with fewer than two lake clues', !has('vene'));
['nakit', 'kirkko'].forEach((k) => C.find(g, k, true));

// ---- Erkko needs darts ----
g.flags.pubPass = true;
talk('erkko', 'europub');
check('Erkko wants darts first', !has('tikka'));
g.flags.dartsPlayed = true;
talk('erkko', 'europub');
check('Erkko tells about the darts loss after a game', has('tikka'));

// ---- Pesonen ----
talk('pesonen', 'europub'); check('Pesonen: the tab', has('pubi'));

// ---- Viina-Aaro: a shot buys the story ----
g.scene = 'koira'; g.state = 'play';
const aaro = h.npc('aaro', 'koira'); g.player.x = aaro.x; g.player.y = aaro.y + 8; step(2); press('KeyE'); step(2); talkAll();
check('Aaro offers a shot', g.state === 'menu', g.state);
const m0 = g.money; press('KeyE'); step(2); talkAll(); step(2);
check('shot bought, story told, clue found', g.money === m0 - GTK.config.shotPrice && g.flags.aaroShot && has('haaste'), g.money + '/' + has('haaste'));
g.state = 'play';

// ---- Pokkari: delivering the teddy gives the lake clue ----
g.scene = 'out'; g.q.paketti = 5; delete g.clues.pokkari; g.flags.pubPass = true;
talk('pokkari');
check('Pokkari names the thief once the teddy is returned', has('pokkari') && g.q.paketti === 6);

// ---- Hayka needs two other clues ----
delete g.clues.hayka;
const hay = h.npc('hayka'); g.player.x = hay.x; g.player.y = hay.y + 8;
talk('hayka');
check('Håykkä saw Kimmo with a pike', has('hayka'));

// ---- Taisto reveals the boat ----
talk('taisto', 'kalamuseo');
check('Taisto: the boat and the pier', has('vene') && C.knowsKimmo(g));

// ---- side notes ----
talk('mauno', 'poliisiasema'); check('Mauno: police do not know', has('poliisi'));
g.q.rehtori = 1; g.scene = 'koira'; g.scene = 'koulu'; g.state = 'play';
const board = W.interiors.koulu.props.find((p) => p.id === 'taulu'); g.player.x = board.x; g.player.y = board.y + 8; step(2); press('KeyE'); step(2); talkAll();
check('wiping the board reveals the artist', has('taulu') && g.q.rehtori === 2);
check('the pike prop notices it is gone', (() => { g.scene = 'kalamuseo'; g.state = 'play'; const p = W.interiors.kalamuseo.props.find((q) => q.id === 'hauki'); g.player.x = p.x; g.player.y = p.y + 4; step(2); press('KeyE'); step(2); const t = g.dlg ? g.dlg.lines[0].text : ''; talkAll(); return /Lainassa/.test(t); })());

check('all twelve clues earned', C.count(g) === 12, C.count(g));
check('journal says where Kimmo is', (() => { g.state = 'play'; g.scene = 'out'; step(2); press('KeyJ'); step(2); const t = els.jBody.innerHTML; press('KeyJ'); return /Nuotiosaare/.test(t); })());
// ---- the arrow sends you to the dart board before Erkko ----
g.clues = {}; g.clueSeq = 0; g.flags.dartsPlayed = false; g.flags.pubPass = true; g.flags.dressed = true;
['sauna', 'haaste'].forEach((k) => C.find(g, k, true)); g.flags.aaroShot = true;
const lead = C.nextLead(g);
check('first dart-board, then Erkko', lead && lead.id === 'pubi' || (lead && lead.id === 'tikka' && lead.prop === 'tikat'), lead && lead.id);
C.find(g, 'pubi', true);
const lead2 = C.nextLead(g);
check('Erkko lead points at the dart board until darts are played', lead2 && lead2.id === 'tikka' && lead2.prop === 'tikat', JSON.stringify(lead2));
g.flags.dartsPlayed = true;
check('afterwards at Erkko himself', C.nextLead(g).npc === 'erkko' && !C.nextLead(g).prop);
h.done();
