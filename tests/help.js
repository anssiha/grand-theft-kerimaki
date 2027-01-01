'use strict';
// Controls list shared by the title screen and the help page. Run: node tests/help.js
const h = require('./harness')();
const { g, GTK, els, step, press, check } = h;
step(3);
const keys = GTK.journal.helpList(false), touch = GTK.journal.helpList(true);
for (const k of ['WASD / nuolet', 'Shift', 'E / väli', 'J', 'K', 'P', 'Tab', 'Esc', 'M']) check('keyboard list has ' + k, keys.includes('<b>' + k + '</b>'));
for (const k of ['📓', '🗺', '📱', '➤', '☰', '⚙', 'juokse']) check('touch list has ' + k, touch.includes(k));
check('title screen shows the keyboard list', els.titleControls.innerHTML === keys);
// help page content
g.state = 'play'; GTK.journal.openHelp();
check('help page opens', g.state === 'journal' && els.jTitle.textContent === 'OHJEET');
check('help page lists the controls and tips', els.jBody.innerHTML.includes('Tavoite') && els.jBody.innerHTML.includes('Tallennus') && els.jBody.innerHTML.includes('helpKeys'));
press('KeyK'); step(2); check('K also closes a page', g.state === 'play');
// every key in the input map is documented
const src = require('fs').readFileSync(__dirname + '/../js/input.js', 'utf8');
check('map key documented', /KeyK: 'map'/.test(src) && keys.includes('kartta'));
// menu hints: required questions cannot be cancelled
g.openMenu({ title: 't', options: [{ label: 'a' }], required: true, onPick() {} });
check('required menu hides cancel', !els.menuHint.textContent.includes('peruuta'));
g.state = 'play'; g.openMenu({ title: 't', options: [{ label: 'a' }], onPick() {} });
check('normal menu shows cancel keys', els.menuHint.textContent.includes('[Esc]'));
h.done();
