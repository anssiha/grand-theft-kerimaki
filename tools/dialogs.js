'use strict';
// Dialogue round trip: export the game's dialogue to Markdown, let someone edit it, bring the edits back.
//
//   node tools/dialogs.js export            writes dialogs.md and tools/dialogs.base.md (the snapshot to diff against)
//   node tools/dialogs.js diff [edited.md]  lists what changed in the edited file (default: dialogs.md) compared with the base
//   node tools/dialogs.js apply [edited.md] applies every one-to-one line change to the source in js/ and prints the rest
//
// Only text that is found exactly once in js/*.js is replaced. Added or removed lines, new options, lines built
// from variables (prices, names) and lines whose source text has changed since the export are reported so that
// they can be handled by hand. After a successful apply, run `export` again to take a fresh snapshot.
const fs = require('fs');
const path = require('path');
const cp = require('child_process');

const ROOT = path.join(__dirname, '..');
const WORK = path.join(ROOT, 'dialogs.md');
const BASE = path.join(__dirname, 'dialogs.base.md');
const JS = path.join(ROOT, 'js');

function parse(md) {
  const blocks = []; let section = '', label = '', inCode = false, rows = [];
  md.split('\n').forEach((ln) => {
    if (inCode) {
      if (ln.startsWith('```')) { inCode = false; blocks.push({ section, label, rows }); label = ''; } else rows.push(ln);
      return;
    }
    if (ln.startsWith('```')) { inCode = true; rows = []; return; }
    const h = ln.match(/^#{2,3} (.*)$/); if (h) { section = h[1]; label = ''; return; }
    const b = ln.match(/^\*\*(.*)\*\*$/); if (b) label = b[1];
  });
  return blocks;
}

// A row's comparable parts: { kind, pre, text, post } so that only the words are compared and replaced.
function cell(row) {
  let m = row.match(/^(\s*)▸ Sinä: "(.*)"(.*)$/);
  if (m) return { kind: 'opt', pre: m[1] + '▸ Sinä: "', text: m[2], post: '"' + m[3] };
  m = row.match(/^(\s*[^:\n]{1,30}: )(.*?)(  \[VALINTA\])?$/);
  if (m) return { kind: 'say', pre: m[1], text: m[2], post: m[3] || '' };
  return { kind: 'raw', pre: '', text: row, post: '' };
}

function changes(base, edited) {
  const out = { replaced: [], structural: [], addedBlocks: [], removedBlocks: [] };
  const key = (b) => b.section + '\u0000' + b.label;
  const groups = {};
  base.forEach((b) => { (groups[key(b)] = groups[key(b)] || { base: [], edited: [] }).base.push(b); });
  edited.forEach((b) => { (groups[key(b)] = groups[key(b)] || { base: [], edited: [] }).edited.push(b); });
  Object.keys(groups).forEach((k) => {
    const { base: bs, edited: es } = groups[k];
    const n = Math.min(bs.length, es.length);
    for (let i = 0; i < n; i++) diffRows(bs[i], es[i], out);
    bs.slice(n).forEach((b) => out.removedBlocks.push(b));
    es.slice(n).forEach((b) => out.addedBlocks.push(b));
  });
  return out;
}

function diffRows(a, b, out) {
  const ra = a.rows, rb = b.rows;
  if (ra.join('\n') === rb.join('\n')) return;
  // Longest common subsequence of identical rows gives the anchors between which rows were edited.
  const n = ra.length, m = rb.length, L = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) L[i][j] = ra[i] === rb[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  let i = 0, j = 0; const gapA = [], gapB = [];
  const flush = () => {
    if (!gapA.length && !gapB.length) return;
    if (gapA.length === gapB.length) gapA.forEach((r, k) => out.replaced.push({ where: a.section + ' / ' + a.label, old: r, new: gapB[k] }));
    else out.structural.push({ where: a.section + ' / ' + a.label, old: gapA.slice(), new: gapB.slice() });
    gapA.length = 0; gapB.length = 0;
  };
  while (i < n || j < m) {
    if (i < n && j < m && ra[i] === rb[j]) { flush(); i++; j++; } else if (j < m && (i >= n || L[i][j + 1] >= L[i + 1][j])) gapB.push(rb[j++]); else gapA.push(ra[i++]);
  }
  flush();
}

const esc = (t) => t.replace(/\\/g, '\\\\').replace(/'/g, "\\'");
function sources() { return fs.readdirSync(JS).filter((f) => f.endsWith('.js')).map((f) => ({ file: path.join(JS, f), text: fs.readFileSync(path.join(JS, f), 'utf8') })); }

const words = (t) => new Set(t.toLowerCase().replace(/[^a-zåäö0-9 ]/g, ' ').split(/\s+/).filter(Boolean));
function similarity(a, b) { const A = words(a), B = words(b); let i = 0; A.forEach((w) => { if (B.has(w)) i++; }); return i / (A.size + B.size - i || 1); }

function plan(c) {
  const files = sources(); const todo = [], manual = []; let applied = 0;
  c.replaced.forEach((r) => {
    const o = cell(r.old), n = cell(r.new);
    if (o.kind !== n.kind || o.text === n.text) { manual.push({ r, why: 'muu kuin tekstin muutos' }); return; }
    // Lines picked at random on each export can pair up with an unrelated line; a real edit keeps some of the words.
    if (similarity(o.text, n.text) < 0.2) { manual.push({ r, why: 'liian erilainen (satunnaisvalinta vai kokonaan uusi repliikki?)' }); return; }
    if (/^[A-ZÅÄÖ][\wåäö-]*: "/.test(o.text) !== /^[A-ZÅÄÖ][\wåäö-]*: "/.test(n.text)) { manual.push({ r, why: 'nimi lainausmerkkien edessä poistui tai lisättiin' }); return; }
    const variants = [o.text, esc(o.text), o.text.replace(/"/g, '\\"')].filter((v, i, a) => a.indexOf(v) === i);
    let hits = [];
    files.forEach((f) => variants.forEach((v) => { let at = -1; while ((at = f.text.indexOf(v, at + 1)) >= 0) hits.push({ f, v, at }); }));
    hits = hits.filter((h, i) => hits.findIndex((x) => x.f === h.f && x.at === h.at) === i);
    if (hits.length === 1) todo.push({ r, hit: hits[0], newText: n.text });
    else if (!hits.length && files.some((f) => [n.text, esc(n.text)].some((v) => f.text.indexOf(v) >= 0))) applied++;
    else manual.push({ r, why: hits.length ? 'löytyi ' + hits.length + ' kohtaa' : 'ei löytynyt lähdekoodista sellaisenaan' });
  });
  return { todo, manual, applied };
}

function load(file) { return parse(fs.readFileSync(file, 'utf8')); }
const editedFile = () => path.resolve(process.argv[3] || WORK);

const cmd = process.argv[2];
if (cmd === 'export') {
  cp.execFileSync('node', [path.join(__dirname, 'export-dialogue.js'), WORK], { stdio: 'inherit' });
  fs.copyFileSync(WORK, BASE);
  console.log('Snapshot saved to tools/dialogs.base.md');
} else if (cmd === 'diff' || cmd === 'apply') {
  const c = changes(load(BASE), load(editedFile()));
  const { todo, manual, applied } = plan(c);
  console.log('Yksittäisiä rivimuutoksia: ' + c.replaced.length + ' (automaattisesti sovellettavissa: ' + todo.length + ', jo sovellettu: ' + applied + ', käsin: ' + manual.length + ')');
  console.log('Rakenteellisia muutoksia (rivejä lisätty/poistettu): ' + c.structural.length + ', uusia lohkoja: ' + c.addedBlocks.length + ', poistuneita lohkoja: ' + c.removedBlocks.length);
  if (cmd === 'apply') {
    const byFile = {};
    todo.forEach((t) => { (byFile[t.hit.f.file] = byFile[t.hit.f.file] || []).push(t); });
    Object.keys(byFile).forEach((file) => {
      let text = fs.readFileSync(file, 'utf8');
      // Replace from the end of the file so earlier offsets stay valid.
      byFile[file].sort((a, b) => b.hit.at - a.hit.at).forEach((t) => {
        const cur = text.substr(t.hit.at, t.hit.v.length);
        if (cur !== t.hit.v) return;
        text = text.slice(0, t.hit.at) + esc(t.newText) + text.slice(t.hit.at + t.hit.v.length);
      });
      fs.writeFileSync(file, text);
    });
    console.log('Sovellettu ' + todo.length + ' muutosta tiedostoihin: ' + Object.keys(byFile).map((f) => path.basename(f)).join(', '));
  }
  if (process.argv.includes('--verbose') || cmd === 'diff') {
    manual.forEach((m) => console.log('\n[KÄSIN: ' + m.why + '] ' + m.r.where + '\n  - ' + m.r.old.trim() + '\n  + ' + m.r.new.trim()));
    c.structural.forEach((s) => console.log('\n[RAKENNE] ' + s.where + '\n' + s.old.map((r) => '  - ' + r.trim()).join('\n') + '\n' + s.new.map((r) => '  + ' + r.trim()).join('\n')));
    c.addedBlocks.forEach((b) => console.log('\n[UUSI LOHKO] ' + b.section + ' / ' + b.label + '\n' + b.rows.map((r) => '  + ' + r.trim()).join('\n')));
    c.removedBlocks.forEach((b) => console.log('\n[POISTUNUT LOHKO] ' + b.section + ' / ' + b.label));
  }
} else console.log('Käyttö: node tools/dialogs.js export | diff [tiedosto] | apply [tiedosto]');
