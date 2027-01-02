'use strict';
// Exports the game's dialogue to one Markdown file, for proofreading or for review by another tool.
//   node tools/export-dialogue.js [output.md]      (default: tests/out/dialogit.md)
// It runs each NPC's dialogue function in the headless harness under several story states and
// writes what the player would read: lines, menu choices and their answers. Random pickers are
// sampled repeatedly so that most variants appear. Side effects (`after` callbacks) are not run.
const fs = require('fs');
const path = require('path');
const load0 = require('../tests/harness');
// Only what the shipped game shows: the switched-off side stories (config.sideQuests) are left out.
// Set GTK_EXPORT_SIDE=1 to export with them on.
const SIDE = process.env.GTK_EXPORT_SIDE === '1';
const load = () => { const h = load0(); h.GTK.config.sideQuests = SIDE; return h; };

const OUT = process.argv[2] || path.join(__dirname, '..', 'tests', 'out', 'dialogit.md');

function fmtLine(l, who) {
  if (typeof l === 'string') return who + ': ' + l;
  const w = l.who === '' ? '(kertoja)' : l.who || who;
  return w + ': ' + l.text;
}

// Flattens a list of lines (strings, {who,text}, or {text,opts}) to text rows.
function flatten(lines, who, depth) {
  const rows = [];
  const pad = '  '.repeat(depth);
  (lines || []).forEach((l) => {
    if (l && typeof l === 'object' && l.opts) {
      rows.push(pad + fmtLine({ text: l.text, who: l.who }, who) + '  [VALINTA]');
      l.opts.forEach((o) => {
        rows.push(pad + '  ▸ Sinä: "' + o.label + '"' + (o.ask ? '  (jää valikkoon)' : '  (jatkaa eteenpäin)'));
        flatten(o.lines, who, depth + 2).forEach((r) => rows.push(r));
      });
    } else rows.push(pad + fmtLine(l, who));
  });
  return rows;
}

function run(fn, h, n) {
  const seen = new Set(), all = [];
  for (let i = 0; i < n; i++) {
    let res;
    try { res = fn(); } catch (e) { return all; }
    if (!res || !res.lines) continue;
    const block = flatten(res.lines, h.who, 0).join('\n');
    if (!seen.has(block)) { seen.add(block); all.push(block); }
  }
  return all;
}

const out = ['# Kerimäki Noir: dialogit', '',
  'Luotu skriptillä `tools/export-dialogue.js`. Jokainen osio näyttää, mitä pelaaja lukee eri tilanteissa.',
  'Murre on tarkoituksellista (mie/sie, ku, ei oo). `[VALINTA]` = pelaajalle avautuu valikko, `▸` = vaihtoehto.', ''];

const base = load();
const npcList = [];
base.g.npcs.forEach((n) => { if (!npcList.some((x) => x.id === n.id)) npcList.push({ id: n.id, name: n.name, talk: n.talk || n.id }); });

function fresh(setup) {
  const h = load(); const g = h.g;
  g.flags.dressed = true; g.promille = 0; g.hangover = 0; g.scene = 'out'; g.min = 14 * 60; g.state = 'play';
  if (setup) setup(h);
  return h;
}
const allClues = (h) => h.GTK.clues.list.forEach((c) => { try { h.GTK.clues.find(h.g, c.id, true); } catch (e) { /* skip */ } });

// Runs one NPC's dialogue in harness h, `times` times, and returns the distinct text blocks.
function sample(h, info, times) {
  const D = h.GTK.dialogue; const f = D.npc[info.talk]; if (!f) return [];
  const n = h.g.npcs.find((x) => x.id === info.id); if (!n) return [];
  return run(() => f.call(D.npc, h.g, n), { who: info.name }, times);
}

// results[npcId] = [{label, blocks}]
const results = {}; npcList.forEach((i) => { results[i.id] = []; });
const seenBlock = {}; npcList.forEach((i) => { seenBlock[i.id] = new Set(); });
function record(info, label, blocks) {
  const fresh2 = blocks.filter((b) => !seenBlock[info.id].has(b));
  fresh2.forEach((b) => seenBlock[info.id].add(b));
  if (fresh2.length) results[info.id].push({ label, blocks: fresh2 });
}

// 1. First meeting, then later meetings (same game, so "met" flags carry over).
{
  const h = fresh();
  npcList.forEach((i) => record(i, 'Ensimmäinen kohtaaminen', sample(h, i, 1)));
  allClues(h);      // so that a clue story is not repeated under every random line
  npcList.forEach((i) => record(i, 'Myöhemmät kerrat (satunnaiset repliikit)', sample(h, i, 40)));
}
// 1b. Clue stories: everything a clue needs is known, but not the clue itself.
base.GTK.dialogue.clueGivers.concat([{ npc: 'aaro', clue: 'haaste' }]).forEach((spec) => {
  const h = fresh((hh) => { hh.g.flags.dartsPlayed = true; hh.g.flags.aaroShot = true; hh.g.min = 21 * 60; allClues(hh); delete hh.g.clues[spec.clue]; });
  const i = npcList.find((x) => x.id === spec.npc);
  const n = i && h.g.npcs.find((x) => x.id === i.id); if (!n) return;
  n.flags.met = true;
  record(i, 'Vihje: ' + h.GTK.clues.list.find((c) => c.id === spec.clue).title, sample(h, i, 1));
});
// 2. Every clue found: unlocks clue-giver and follow-up lines.
{
  const h = fresh(allClues);
  npcList.forEach((i) => record(i, 'Kun kaikki vihjeet on löydetty', sample(h, i, 1).concat(sample(h, i, 8))));
}
// 3. Each sidequest stage, one game per (key, value), shared by all NPCs.
const SIDE_KEYS = ['kissa', 'kalja', 'rehtori', 'velka', 'kello', 'pokkari', 'kana', 'tynnyri', 'sormus', 'hammas', 'kukat', 'uimahousut'];
Object.keys(base.g.q).filter((k) => SIDE || SIDE_KEYS.indexOf(k) < 0).forEach((k) => [1, 2, 3].forEach((v) => {
  const h = fresh((hh) => { hh.g.q[k] = v; if (k === 'eggs') hh.g.q.eggs = 3; });
  npcList.forEach((i) => record(i, 'Tehtävä ' + k + ' = ' + v, sample(h, i, 1).concat(sample(h, i, 6))));
}));
// 4. Drunk and naked variants.
{
  const h = fresh((hh) => { hh.g.promille = 1.8; }); npcList.forEach((i) => record(i, 'Humalassa (1,8 ‰)', sample(h, i, 6)));
  const hs = fresh((hh) => { hh.GTK.mood.enabled.on = true; hh.g.flags.pubPass = true; ['sauna', 'kirkko', 'nakit'].forEach((c) => hh.GTK.clues.find(hh.g, c, true)); });
  npcList.forEach((i) => record(i, 'Liian selvänä (alle 0,5 ‰)', sample(hs, i, 1)));
  const hg = fresh((hh) => { hh.g.promille = 1.0; ['sauna', 'kirkko', 'nakit'].forEach((c) => hh.GTK.clues.find(hh.g, c, true)); });
  npcList.forEach((i) => record(i, 'Kultaisessa nousuhumalassa (0,8–1,5 ‰)', sample(hg, i, 1)));
  const h2 = fresh((hh) => { hh.g.flags.dressed = false; }); npcList.forEach((i) => record(i, 'Alasti', sample(h2, i, 6)));
}

const idle = base.GTK.banter.idle;
npcList.forEach((info) => {
  const blocks = results[info.id];
  // Small talk added after short repeat conversations (banter.js), one line per block
  (idle[info.id] || []).forEach((t) => blocks.push({ label: 'Jutustelu', blocks: [info.name + ': ' + t] }));
  const n = base.g.npcs.find((x) => x.id === info.id);
  (n.barks || []).forEach((t) => { const b = info.name + ': ' + t; if (!seenBlock[info.id].has(b)) blocks.push({ label: 'Ohi kulkiessa', blocks: [b] }); });
  if (!blocks.length) return;
  out.push('## ' + info.name + ' (`' + info.id + '`)', '');
  blocks.forEach((r) => r.blocks.forEach((b) => out.push('**' + r.label + '**', '', '```', b, '```', '')));
});

// Props and self-talk.
{
  const h = fresh(); const D = h.GTK.dialogue;
  out.push('## Esineet ja paikat (pelaaja puhuu itsekseen)', '');
  Object.keys(D.props).forEach((id) => {
    let blocks = [];
    try { blocks = run(() => D.props[id].call(D.props, h.g, {}), { who: 'Sinä' }, 6); } catch (e) { /* skip */ }
    if (blocks.length) out.push('### ' + id, '', blocks.map((b) => '```\n' + b + '\n```').join('\n\n'), '');
  });
}

// Intro and banter.
{
  const h = fresh(); const D = h.GTK.dialogue; const B = h.GTK.banter;
  out.push('## Prologi (Kerihovi)', '', '```\n' + flatten(D.prologue, 'Rami', 0).join('\n') + '\n```', '');
  out.push('## Yö (kellonaika ja muistikuva mustalla ruudulla)', '', '```\n' + flatten(D.night, '', 0).join('\n') + '\n```', '');
  out.push('## Alkuteksti', '', '```\n' + flatten(D.intro, 'Sinä', 0).join('\n') + '\n```', '');
  if (B && B.reactions) {
    out.push('## Yhteiset reaktiot pelaajan tilaan', '');
    B.reactions.forEach((r) => r.lines.forEach((t) => out.push('**' + r.key + (r.to ? ' (' + r.to.join(', ') + ')' : '') + '**', '', '```', 'Joku: ' + t, '```', '')));
    out.push('## Juorut', '');
    B.gossip.forEach((x) => Object.keys(x.say).forEach((who) => out.push('**' + x.fact + (who === '_' ? '' : ' (' + who + ')') + '**', '', '```', 'Joku: ' + x.say[who], '```', '')));
  }
  if (B && B.barks) {
    out.push('## Ohikulkijoiden huudot', '');
    Object.keys(B.barks).forEach((k) => out.push('**' + k + '**', '', B.barks[k].map((s) => '- ' + s).join('\n'), ''));
  }
}

fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.writeFileSync(OUT, out.join('\n'));
console.log('Wrote ' + OUT + ' (' + out.join('\n').length + ' chars)');
