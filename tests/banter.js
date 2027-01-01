'use strict';
// Reactive dialogue, gossip, idle lines, barks, new characters. Run: node tests/banter.js
const h = require('./harness')();
const { g, W, GTK, step, press, talkAll, check } = h;
const B = GTK.banter;

step(3); press('KeyE'); step(2); talkAll();
g.flags.dressed = true; g.clothes = { kengat: 1, housut: 1, paita: 1 };

// Rami is hidden until the "vene" clue; reveal him so the loops below cover him too.
g.clues = { vene: 1 }; GTK.finale.sync(g);
// ---- every NPC: placed in free space, has a dialogue function and enough idle lines ----
const ids = new Set(); let bad = [];
for (const n of g.npcs) {
  ids.add(n.id);
  const sc = n.scene; g.scene = sc;
  if (g.collides(n.x, n.y, 4) && !n.seated) bad.push(n.id + '@' + sc);
  if (!GTK.dialogue.npc[n.talk || n.id]) bad.push('no dialogue ' + n.id);
}
g.scene = 'out';
check('all NPCs stand on free ground and have dialogue', bad.length === 0, bad.join(' '));
const named = [...ids].filter((id) => !g.npcs.find((n) => n.id === id).ambient || id === 'rami');   // ambient extras share a pool
const poor = named.filter((id) => !(B.idle[id] && B.idle[id].length >= 4));
check('every named character has 4+ idle lines', poor.length === 0, poor.join(','));
check('character count is 22+', ids.size >= 22, ids.size);
check('idle pools reach 4-8 lines for the main cast', named.every((id) => B.idle[id].length <= 8));

// ---- idle lines: no immediate repeats, whole bag used before repeating ----
const npc = { flags: {} }; const pool = B.idle.reijo; const seq = [];
for (let i = 0; i < pool.length * 3; i++) seq.push(B.bagPick(npc, 'idle', pool));
check('no line twice in a row', seq.every((l, i) => i === 0 || l !== seq[i - 1]));
check('each bag contains every line once', new Set(seq.slice(0, pool.length)).size === pool.length);

// ---- talking repeatedly gives varied output ----
function talkTo(id, scene, keepP) {
  const n = h.npc(id, scene); g.scene = scene || 'out'; g.state = 'play'; g.player.x = n.x; g.player.y = n.y + 8; if (!keepP) g.promille = 0;
  step(2); press('KeyE'); step(2);
  const text = g.dlg ? g.dlg.lines.map((l) => l.text) : [];
  talkAll(); return text;
}
const seen = new Set();
for (let i = 0; i < 14; i++) talkTo('reijo').forEach((t) => seen.add(t));
check('Reijo says many different things', seen.size >= 8, seen.size);

// ---- small talk: one line per meeting, and nothing twice before the bag is empty ----
const rep = [];
['kalle', 'aune', 'lasse', 'osmo', 'helmi'].forEach((id) => {
  const n = g.npcs.find((x) => x.id === id), f = GTK.dialogue.npc[n.talk || n.id], said = [];
  n.flags = { met: true, said: {}, told: {} };
  for (let i = 0; i < 4; i++) {
    const res = f.call(GTK.dialogue.npc, g, n); if (!res.small) { rep.push(id + ' not small'); return; }
    said.push(B.wrap(g, n, res.lines, false, res).filter((l) => res.small.concat(B.idle[id] || []).indexOf(l.text) >= 0).map((l) => l.text));
  }
  if (said.some((l) => l.length !== 1) || new Set(said.map((l) => l[0])).size !== 4) rep.push(id);
});
check('small talk is one fresh line per meeting', rep.length === 0, rep.join(', '));

// ---- reactions ----
function reactionTexts(id, scene, setup) {
  const n = h.npc(id, scene); const all = new Set();
  for (let i = 0; i < 80; i++) { n.flags.said = {}; n.flags.met = true; setup(); talkTo(id, scene, true).forEach((t) => all.add(t)); }
  return all;
}
const nakedLines = new Set(B.reactions.find((r) => r.key === 'naked').lines);
let r = reactionTexts('reijo', 'out', () => { g.clothes = {}; g.flags.dressed = false; });
check('naked player gets a naked reaction', [...r].some((t) => nakedLines.has(t)));
g.clothes = { kengat: 1, housut: 1, paita: 1 }; g.flags.dressed = true;
r = reactionTexts('reijo', 'out', () => {});
check('dressed player gets no naked reaction', ![...r].some((t) => nakedLines.has(t)));
const wetLines = new Set(B.reactions.find((r2) => r2.key === 'wet').lines);
r = reactionTexts('reijo', 'out', () => { g.wetT = 30; });
check('wet player gets a wet reaction', [...r].some((t) => wetLines.has(t)));
g.wetT = 0;
r = reactionTexts('tuula', 'out', () => { g.heat = 50; });
check('wanted player gets a police reaction', [...r].some((t) => /Jari|Poliisi/.test(t)));
g.heat = 0;
r = reactionTexts('pesonen', 'europub', () => { g.promille = 2.4; g.flags.pubPass = true; });
check('Pesonen has his own drunk reaction', [...r].some((t) => /vettä|tuuliviiri/.test(t)));

// ---- gossip ----
g.stats.hits = 2; g.stats.fines = 5; g.flags.jailed = 1; g.flags.mopped = 1; g.flags.knowsSecret = true;
const hn = h.npc('hayka'); hn.flags = { met: true };
const told = new Set();
for (let i = 0; i < 6; i++) talkTo('hayka').forEach((t) => told.add(t));
check('Häykkä knows everything and tells it', [...told].some((t) => /päälle/.test(t)) && [...told].some((t) => /putkassa/.test(t)) && [...told].some((t) => /karaokekasetista/.test(t)), told.size);
const firstTold = Object.keys(hn.flags.told).length;
for (let i = 0; i < 6; i++) talkTo('hayka');
check('gossip is told once per fact', Object.keys(hn.flags.told).length === firstTold);
g.stats.hits = 0; g.stats.fines = 0; g.flags.jailed = 0; g.flags.mopped = 0; g.flags.knowsSecret = false;

// ---- barks ----
const seppo = h.npc('seppo'); g.scene = 'out'; g.state = 'play';
g.player.x = seppo.x + 20; g.player.y = seppo.y; seppo.barkCd = 0; seppo.bubble = null;
B.update(g, 0.016);
check('passer-by barks when you walk past', seppo.bubble && seppo.bubble.text.length > 0);
const first = seppo.bubble; B.update(g, 0.016);
check('no bark spam (cooldown)', seppo.bubble === first);
g.clothes = {}; g.flags.dressed = false; seppo.bubble = null; seppo.barkCd = 0; B.update(g, 0.016);
check('naked player gets naked barks', B.barks.naked.indexOf(seppo.bubble.text) >= 0);
g.clothes = { kengat: 1, housut: 1, paita: 1 }; g.flags.dressed = true;
const ijas = h.npc('ijas', 'koulu'); g.scene = 'koulu'; ijas.barkCd = 0; B.update(g, 0.016);
check('quest characters never bark', !ijas.bubble);
g.scene = 'out';

// ---- ambient walkers move ----
const x0 = seppo.x; Object.assign(g.player, W.spots.far); step(180);
check('ambient walkers walk their route', Math.abs(seppo.x - x0) > 5 || Math.abs(seppo.y - 900) > 1, seppo.x - x0);

// ---- Tuula sells sausages ----
g.hangover = 60; g.promille = 0;
talkTo('tuula'); check('first visit serves a sausage for free', Math.abs(g.hangover - 40) < 0.5, g.hangover);
talkTo('tuula'); check('repeat visit serves again', Math.abs(g.hangover - 20) < 0.5);

// ---- Pesonen: bar menu (beer, shot), cut-off with free water ----
g.scene = 'europub'; g.flags.pubPass = true; g.flags.orderedAt = null; g.flags.waterGiven = false; g.promille = 0; g.hangover = 50;
talkTo('pesonen', 'europub');
check('Pesonen opens the bar menu', g.state === 'menu', g.state);
press('KeyE'); step(2);
check('first option is a free beer', g.promille > 0.5, g.promille);
g.promille = 0; talkTo('pesonen', 'europub'); press('KeyS'); step(2); press('KeyE'); step(2);
check('second option is a shot', g.promille > 0.3 && g.promille < 0.5, g.promille);
g.promille = 2.6; g.hangover = 50; talkTo('pesonen', 'europub', true);
check('very drunk: no menu, free water instead', g.state === 'play' && Math.abs(g.hangover - 35) < 0.5, g.state + '/' + g.hangover);
g.state = 'play';
g.scene = 'out';
// ---- dialogue never throws in odd states ----
let errs = 0;
for (const state of [{ p: 0 }, { p: 2.7 }, { p: 1.2 }]) {
  for (const n of g.npcs) { try { g.scene = n.scene; g.promille = state.p; n.flags = {}; g.player.x = n.x; g.player.y = n.y + 8; g.state = 'play'; step(1); press('KeyE'); step(1); talkAll(); } catch (e) { errs++; console.log(n.id, e.message); } }
}
check('talking to everyone in every state works', errs === 0);
h.done();
