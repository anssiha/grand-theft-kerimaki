'use strict';
// Rami clues, journal and menu. Run: node tests/clues.js
const h = require('./harness')();
const { g, W, GTK, step, press, key, talkAll, check, els } = h;
const C = GTK.clues;

step(3); press('KeyE'); step(2); talkAll();
g.state = 'play'; g.scene = 'out'; g.flags.dressed = true; g.clothes = { kengat: 1, housut: 1, paita: 1 };

// ---- data integrity ----
const ids = C.list.map((c) => c.id);
check('clue ids are unique', new Set(ids).size === ids.length);
check('twelve clues, eight on the main path', C.total === 12 && C.list.filter((c) => c.main).length === 8, C.total);
check('prerequisites point at real clues', C.list.every((c) => !c.need || c.need.of.every((k) => ids.includes(k))));
check('leads name real npcs and scenes', C.list.filter((c) => c.lead).every((c) => {
  const where = c.lead.scene === 'out' ? W.npcs : (W.interiors[c.lead.scene] || {}).npcs || [];
  return where.some((n) => n.id === c.lead.npc);
}));
check('every clue has text and a hint', C.list.every((c) => c.text.length > 30 && c.hint.length > 10));

// ---- finding clues ----
check('no clues at start', C.count(g) === 0);
check('kirkko is locked before sauna', !C.can(g, 'kirkko') && C.find(g, 'kirkko') === false);
check('first find returns true', C.find(g, 'sauna') === true);
check('finding again returns false', C.find(g, 'sauna') === false);
check('count goes up once', C.count(g) === 1 && g.clueN === 1);
check('toast mentions the journal', /Uusi vihje/.test(els.toast.textContent) && /\[J\]/.test(els.toast.textContent), els.toast.textContent);
check('kirkko opens after sauna', C.can(g, 'kirkko') && C.find(g, 'kirkko'));
check('vene needs two lake clues', !C.can(g, 'vene'));
C.find(g, 'nakit');
check('vene is open with kirkko + nakit', C.can(g, 'vene'));
check('knowsRami is false until vene', !C.knowsRami(g));

// ---- leads ----
const fresh = () => { g.clues = {}; g.clueSeq = 0; g.clueN = 0; };
fresh();
let lead = C.nextLead(g);
check('first lead is Reijo', lead && lead.npc === 'reijo', lead && lead.npc);
C.find(g, 'sauna', true);
g.flags.pubPass = false;
lead = C.nextLead(g);
check('after sauna the next lead is Aaro (pub is still closed to us)', lead && lead.npc === 'aaro', lead && lead.npc);
['pubi', 'tikka', 'haaste', 'nakit', 'kirkko', 'hayka'].forEach((id) => { g.clues[id] = 1; });
check('hayka cannot be skipped via nextLead once found', C.nextLead(g) === null || C.nextLead(g).id !== 'hayka');

// ---- journal ----
fresh(); C.find(g, 'sauna', true); C.find(g, 'pubi', true);
g.state = 'play'; g.dlg = null;
step(2); press('KeyJ'); step(2);
check('J opens the journal', g.state === 'journal', g.state);
const body = els.jBody.innerHTML;
check('journal lists a found clue', /Hauki tarvitsee happea/.test(body) && /Reijon mukaan/.test(body));
check('journal hints at unfound clues', /Erkko muistaa tappionsa/.test(body) && /\?\?:\?\?/.test(body));
check('journal shows counts and a lead', /2\/12/.test(body) && /Seuraava johtolanka/.test(body));
const t0 = g.clock; step(60);
check('game is paused while the journal is open', g.clock === t0);
press('KeyJ'); step(2);
check('J closes the journal', g.state === 'play', g.state);
step(2); press('KeyJ'); step(2); press('KeyE'); step(2);
check('E also closes the journal', g.state === 'play', g.state);

// ---- menu ----
let picked = null;
g.openMenu({ title: 'Valitse', options: [{ label: 'A' }, { label: 'B', note: '2 €' }, { label: 'Ei mitään' }], onPick: (i) => { picked = i; } });
check('menu opens', g.state === 'menu', g.state);
press('KeyS'); step(2); press('KeyE'); step(2);
check('down + E picks the second option', picked === 1, picked);
check('menu closed', g.state === 'play', g.state);
picked = null;
g.openMenu({ title: 'Valitse', options: [{ label: 'A' }, { label: 'B' }], onPick: (i) => { picked = i; } });
press('KeyW'); step(2); press('KeyE'); step(2);
check('up wraps to the last option', picked === 1, picked);
picked = null;
g.openMenu({ title: 'Valitse', options: [{ label: 'A' }, { label: 'B' }], onPick: (i) => { picked = i; } });
press('KeyJ'); step(2);
check('J cancels the menu (-1)', picked === -1, picked);

// ---- objective text ----
fresh(); g.state = 'play'; g.scene = 'out'; g.arrowQuest = false; step(3);
check('goal text points at the lead', /Reijo/.test(els.goalText.textContent), els.goalText.textContent);
check('clue counter in the HUD', els.valClues.textContent === '0/12', els.valClues.textContent);
g.q.rehtori = 1; g.arrowQuest = true; step(3);
check('Tab mode shows the open favour', /liitutaulu/i.test(els.goalText.textContent), els.goalText.textContent);

// ---- save / load ----
GTK.save.clear(); g.q.rehtori = 0; fresh(); g.state = 'play';
C.find(g, 'sauna', true); C.find(g, 'pubi', true);
check('save works', GTK.save.save());
fresh();
check('load works', GTK.save.load());
check('clues survive save/load', C.has(g, 'sauna') && C.has(g, 'pubi') && C.count(g) === 2 && g.clueN === 2);
GTK.save.clear();

// ---- flashbacks ----
(function () {
  GTK.clues.showMemories = true;
  const g2 = g; g2.clues = {}; g2.clueSeq = 0; g2.memoryQueue = []; g2.state = 'play'; g2.dlg = null; g2.promille = 0;
  GTK.clues.find(g2, 'sauna', true);
  check('finding a clue queues its memory', g2.memoryQueue.length === 1);
  g2.scene = 'out'; g2.player.vehicle = null; step(3);
  check('the memory is shown as a dialogue', g2.state === 'dialog' && g2.memoryQueue.length === 0, g2.state);
  check('with a sepia flashback', g2.flashEnd > g2.time);
  talkAll();
  check('all clues have a memory', GTK.clues.list.every((c) => GTK.clues.memoryOf(c.id)));
})();
h.done();
