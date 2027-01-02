'use strict';
// The Kerihovi prologue, the morning in the shower, the first Puruvesi headline and the wedding clock.
// Run: node tests/prologue.js
const h = require('./harness')();
const { g, GTK, step, press, talkAll, check } = h;

step(3); press('KeyE'); step(2);
check('the game starts in the Kerihovi the evening before', g.scene === 'europub' && g.state === 'dialog', g.scene + '/' + g.state);
check('Rami opens the prologue', g.dlg && g.dlg.lines.some((l) => l.who === 'Rami'));
talkAll();
check('after the prologue you wake up in the flat', g.scene === 'asunto' && !g.flags.dressed, g.scene);
check('the intro mentions the shower and the headline', GTK.dialogue.intro.some((l) => /suihkun lattialla/.test(l)) && GTK.dialogue.intro.some((l) => l.who === 'Puruvesi' && /RAMI|Rami/.test(l.text)));
check('the prologue has the pub cast', ['Pesonen', 'Pokkari', 'Rami'].every((n) => GTK.dialogue.prologue.some((l) => l.who === n)));
g.state = 'play';

// ---- the first paper ----
g.pendingPaper = false;
const html = GTK.news.generate(g);
check('the fixed first headline is about the missing sexton', /SUNTIO RAMI KATEISSA/.test(html), html.slice(0, 200));

// ---- wedding clock ----
g.scene = 'out'; g.state = 'play'; g.flags.dressed = true;
g.min = 12 * 60 + 1; step(2);
check('wedding call at 12:00', g.flags.weddingCall === 1);
g.min = 18 * 60 + 1; step(2); step(2); step(2);
check('at 18:00 the wedding slips', g.flags.weddingSlipped === true, g.flags.weddingCall);
check('the ending text reflects a slipped wedding', /seuraavana päivänä/.test(GTK.finale.endingText(g, 'kept')));
g.flags.weddingSlipped = false;
check('the player gives the rings to Rami in the prologue', GTK.dialogue.prologue.some((l) => l.who === 'Sinä' && /sormukset/.test(l.text)));
check('otherwise the wedding is only a few hours late', /muutaman tunnin/.test(GTK.finale.endingText(g, 'kept')));
h.done();
