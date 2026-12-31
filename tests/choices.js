'use strict';
// Choices inside dialogue, long-line splitting, and the Reijo / anthill story. Run: node tests/choices.js
const h = require('./harness')();
const { g, GTK, step, press, talkAll, check, npc } = h;
step(3); press('KeyE'); step(2);
// intro now ends with a question
check('intro contains a question', GTK.dialogue.intro.some((l) => l && l.opts));
// split of long lines
g.state = 'play';
g.openDialog('X', ['Tämä on ensimmäinen lause, joka on aika pitkä ja jatkuu vielä. Tämä on toinen lause, joka on myös pitkä ja kiertelee. Kolmas lause on lyhyt.']);
check('long line is cut at sentence ends', g.dlg.lines.length >= 2 && g.dlg.lines.every((l) => l.text.length <= 140), g.dlg.lines.map((l) => l.text.length).join());
g.dlg = null; g.state = 'play';
// choice: picking an asked option brings the question back without that option
g.openDialog('Mies', ['Alku.', { text: 'Kysy jotain.', opts: [
  { label: 'A?', ask: true, lines: ['Vastaus A.'] },
  { label: 'B?', ask: true, lines: ['Vastaus B.'] },
  { label: 'Valmis.', lines: ['Loppu.'] },
] }], () => { g.flags.testDone = true; });
const advance = () => { step(90); press('KeyE'); step(2); };
advance(); advance();                          // 'Alku.' then 'Kysy jotain.' -> menu
check('a question opens a menu', g.state === 'menu');
press('KeyE'); step(2);                        // pick A
check('player echo then answer', g.state === 'dialog' && g.dlg.lines[g.dlg.i].text === 'A?' && g.dlg.lines[g.dlg.i].who === 'Sinä');
advance(); check('answer follows', g.dlg.lines[g.dlg.i].text === 'Vastaus A.');
advance(); check('question returns', g.state === 'menu' || (g.dlg && g.dlg.lines[g.dlg.i].opts));
if (g.state !== 'menu') advance();
check('without the asked option', g.state === 'menu' && g.dlg.lines[g.dlg.i].opts.length === 2 && !g.dlg.lines[g.dlg.i].opts.some((o) => o.label === 'A?'));
press('Escape'); step(2);
check('cannot cancel an answer', g.state === 'menu');
press('ArrowUp'); step(1); press('KeyE'); step(2);   // Valmis
talkAll();
check('conversation ends and after() runs', g.state === 'play' && g.flags.testDone === true, g.state);
// Reijo
g.flags.dressed = true; g.state = 'play'; g.scene = 'out';
const r = npc('reijo'); g.player.x = r.x; g.player.y = r.y + 8; step(2); press('KeyE'); step(2);
let seen = [];
for (let i = 0; i < 40 && (g.state === 'dialog' || g.state === 'menu'); i++) {
  if (g.state === 'menu') { seen.push(g.dlg.lines[g.dlg.i].text); press('KeyE'); step(2); } else advance();
  if (g.state === 'play') break;
}
check('Reijo asks questions before the task', g.q.paketti === 1 && seen.length >= 1);
const src = require('fs').readFileSync(__dirname + '/../js/dialogue.js', 'utf8');
check('Reijo mentions carrying the hero to bed', /kannoin sut eilen yöllä Kimmon kämpälle/.test(src));
check('no more "en mie jaksanu nostaa"', !/jaksanu nostaa/.test(src));
h.done();
