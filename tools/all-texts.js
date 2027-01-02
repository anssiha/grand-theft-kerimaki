'use strict';
// Writes every text of the game to one file for proofreading: pelin-tekstit.md.
// First the dialogue as tools/export-dialogue.js shows it (dialogs.md), then all other texts
// picked from the source with their place (file:line).
// Run: node tools/dialogs.js export && node tools/all-texts.js
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..'), read = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');

const TITLES = {
  'index.html': 'Aloitussivu', 'js/game.js': 'Ilmoitukset, tavoitteet ja ovet', 'js/clues.js': 'Vihjeet ja muistikuvat', 'js/boat.js': 'Vene',
  'js/finale.js': 'Loppuratkaisu', 'js/extras.js': 'Lopputekstit ja saavutukset', 'js/journal.js': 'Muistikirja ja ohjeet', 'js/map.js': 'Kartta',
  'js/news.js': 'Radio ja Puruvesi-lehti', 'js/phone.js': 'Puhelin', 'js/wake.js': 'Heräämiset sammumisen jälkeen', 'js/clock.js': 'Kellonajat ja häät',
  'js/night.js': 'Yö', 'js/items.js': 'Tavarat', 'js/fishing.js': 'Kalastus', 'js/darts.js': 'Tikka', 'js/chase.js': 'Poliisi ja takaa-ajo',
  'js/events.js': 'Satunnaiset tapahtumat', 'js/critters.js': 'Eläimet', 'js/blackout.js': 'Sähkökatko', 'js/mood.js': 'Humala', 'js/schedule.js': 'Kylän päivärytmi',
  'js/dialogue.js': 'Muut dialogitekstit', 'js/banter.js': 'Muut reaktiot', 'js/sidequests.js': 'Tehtävät (vain hauen purija on pelissä käytössä, muut ovat pois päältä)',
  'js/world.js': 'Paikkojen ja esineiden nimet', 'js/render.js': 'Kyltit', 'js/audio.js': 'Kappaleet', 'js/config.js': 'Ajoneuvot',
  'js/save.js': 'Tallennus ja valikko', 'js/settings.js': 'Asetukset', 'js/touch.js': 'Kosketusohjaus', 'js/update.js': 'Päivitys',
};

const norm = (s) => s.replace(/\s+/g, ' ').trim();
const plain = (s) => norm(s.replace(/<br>\s*/g, ' / ').replace(/<(script|style)[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]*>?/g, ' ').replace(/^[^<]*>/, (m) => (/="|='/.test(m) ? ' ' : m)));
const isText = (s) => /[a-zäöå]{3}/i.test(s) && (/[A-ZÄÖÅ]/.test(s[0]) || / /.test(s)) && !/position:fixed|rgba|monospace|serif|use strict|\bpx\b|^Key[A-Z]|^Arrow|^#|^\.[a-z]|=>|;$|^[A-Z][a-z]+[A-Z]/.test(s);

// String literals of a script with their line. 'a' + x + 'b' becomes one text: a{…}b
function strings(src) {
  const out = [], re = /\/\*[\s\S]*?\*\/|\/\/[^\n]*|'((?:\\.|[^'\\\n])*)'|"((?:\\.|[^"\\\n])*)"|`((?:\\.|[^`\\])*)`/g;
  let m, end = 0, last = null;
  // What stands between two strings, without anything in balanced parentheses
  const bare = (s) => { let p; do { p = s; s = s.replace(/\([^()]*\)/g, ''); } while (s !== p); return s; };
  while ((m = re.exec(src))) {
    const t = [m[1], m[2], m[3]].find((x) => x !== undefined);
    if (t === undefined) continue;
    const gap = bare(src.slice(end, m.index)), text = t.replace(/\\n/g, ' ').replace(/\\(.)/g, '$1');
    if (last && /^\s*\+[^;,?:{}\[\]]*\+\s*$/.test(gap) && !/=>/.test(gap)) last.text += '{…}' + text;
    else if (last && /^\s*\+\s*$/.test(gap)) last.text += text;
    else out.push(last = { text, line: src.slice(0, m.index).split('\n').length });
    end = re.lastIndex;
    if (/^\s*\+\s*[\w.]+(\(\))?(\.\w+)*\s*(\+\s*(\(|$)|[;,)\]}]|$)/m.test(src.slice(end, end + 80).split('\n')[0]) && !/^\s*\+[^+]*\+\s*['"]/.test(src.slice(end, end + 200))) last.text += '{…}';
  }
  return out;
}

const dialogs = read('dialogs.md').trimEnd(), known = norm(dialogs), out = [
  '# Kerimäki Noir: pelin kaikki tekstit', '',
  'Luotu skriptillä `tools/all-texts.js`. Osa 1 on dialogit tilanteittain, osa 2 kaikki muut tekstit.',
  '`{…}` on kohta, johon peli lisää luvun tai nimen. Lopussa oleva `tiedosto:rivi` ei ole osa tekstiä: se kertoo, missä teksti on koodissa.', '',
  'Kieli: kylän väki puhuu kevyttä itämurretta (mie, sie, ku, ei oo), mutta **Pappi, Ijäs, Helmi ja Taisto puhuvat kirjakieltä**. Kertojan tekstit ovat kirjakieltä.', '',
  '# Osa 1: dialogit', '', dialogs.split('\n').slice(1).join('\n').trim(), '', '# Osa 2: muut tekstit', ''];

const files = Object.keys(TITLES).concat(fs.readdirSync(path.join(ROOT, 'js')).map((f) => 'js/' + f).filter((f) => !TITLES[f] && !/kerimaki|effects/.test(f)));
let n = 0;
files.forEach((f) => {
  const src = read(f), seen = new Set(), rows = [];
  const items = f === 'index.html'
    ? src.replace(/<!--[\s\S]*?-->|<(script|style)[\s\S]*?<\/\1>/g, (x) => x.replace(/[^\n]/g, '')).split('\n').map((l, i) => ({ text: l, line: i + 1 }))
    : strings(src);
  items.forEach(({ text, line }) => {
    const t = plain(text);
    if (!t || !isText(t) || seen.has(t) || (t.length > 14 && known.includes(t))) return;
    seen.add(t); rows.push('- ' + t + ' — `' + f + ':' + line + '`');
  });
  if (!rows.length) return;
  n += rows.length;
  out.push('## ' + (TITLES[f] || f), '', ...rows, '');
});
fs.writeFileSync(path.join(ROOT, 'pelin-tekstit.md'), out.join('\n'));
console.log('Wrote pelin-tekstit.md: dialogue and ' + n + ' other texts');
