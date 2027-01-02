'use strict';

// Darts minigame in Kerihovi. A crosshair drifts over the board; press E to
// throw. The more you have had to drink, the wilder it swings. Three darts
// per round. Good scores win a free beer from Erkko (limited to twice).
GTK.darts = (function () {
  const U = GTK.util;
  const st = { on: false, thrown: 0, scores: [], t: 0, ph: 0, x: 0, y: 0, hits: [], msg: '', done: 0 };
  let ui = null;

  function els() {
    if (ui) return ui;
    ui = { root: document.getElementById('darts'), board: document.getElementById('dartBoard'), cross: document.getElementById('dartCross'), info: document.getElementById('dartInfo'), marks: document.getElementById('dartMarks') };
    return ui;
  }

  function score(r) {
    if (r < 0.1) return 50;
    if (r < 0.22) return 25;
    if (r < 0.5) return 10;
    if (r < 0.8) return 5;
    if (r < 1) return 1;
    return 0;
  }

  function start(g) {
    g.state = 'darts';
    Object.assign(st, { on: true, thrown: 0, scores: [], t: 0, ph: Math.random() * 6, hits: [], msg: '', done: 0 });
    const u = els(); u.root.hidden = false; u.marks.innerHTML = '';
    render(g);
  }

  // Crosshair position in board units (-1..1 is the board).
  function aim(g) {
    const p = Math.min(g.promille, 3.2);
    const amp = 0.32 + p * 0.2;
    const t = st.t * (0.9 + p * 0.25) + st.ph;
    st.x = Math.sin(t) * amp + Math.sin(t * 2.3 + 1) * 0.05 * (1 + p);
    st.y = Math.cos(t * 1.37) * amp * 0.9 + Math.sin(t * 3.1) * 0.04 * (1 + p);
  }

  function render(g) {
    const u = els();
    u.cross.style.left = (50 + st.x * 40) + '%';
    u.cross.style.top = (50 + st.y * 40) + '%';
    const total = st.scores.reduce((a, b) => a + b, 0);
    u.info.textContent = st.done ? st.msg : ('Tikka ' + (st.thrown + 1) + '/3 · pisteet ' + total + ' · [E] heitä');
  }

  // Beers Erkko gives for a score.
  function payout(total) { return total >= 100 ? 2 : total >= 60 ? 1 : 0; }

  function finish(g) {
    const total = st.scores.reduce((a, b) => a + b, 0);
    g.flags.dartsPaid = g.flags.dartsPaid || 0;
    let pay = payout(total);
    if (g.flags.dartsPaid >= 2) pay = 0;
    if (pay) { g.flags.dartsPaid++; for (let i = 0; i < pay; i++) g.give('olut'); }
    g.stats.darts = (g.stats.darts || 0) + 1;
    g.flags.dartsPlayed = true;
    const lines = total >= 100 ? ['Tulos ' + total + '. Erkko: "Se oli... ei. Ei se ollu tuuria. Tässä palkinto."']
      : total >= 60 ? ['Tulos ' + total + '. Erkko tuhahtaa ja kaataa kaljan.']
      : ['Tulos ' + total + '. Yksi tikka on seinässä. Yksi on Sepin hiuksissa. Sepi ei huomaa.'];
    if (pay === 0 && payout(total) > 0) lines.push('Erkko: "Mie oon jo tarjonnu tänään tarpeeks. Tule huomenna."');
    st.on = false;
    els().root.hidden = true;
    g.state = 'play';
    g.openDialog('Erkko', lines);
  }

  function update(g, dt) {
    if (!st.on) return;
    st.t += dt;
    aim(g);
    if (GTK.input.consume('act')) {
      const r = Math.hypot(st.x, st.y), s = score(r);
      st.scores.push(s); st.thrown++;
      const m = document.createElement('i');
      m.style.left = (50 + st.x * 40) + '%'; m.style.top = (50 + st.y * 40) + '%';
      els().marks.appendChild(m);
      g.toast(s === 50 ? 'NAPAKYMPPI! 50' : s ? '+' + s : 'Ohi!', 1);
      if (st.thrown >= 3) finish(g);
    }
    if (GTK.input.consume('tab')) { st.on = false; els().root.hidden = true; g.state = 'play'; return; }
    render(g);
  }

  return { start, update, score, payout, state: st };
})();
