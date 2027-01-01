'use strict';

// Power cut ("sähkökatko"). It is a pure function of the in-game clock, so it needs no saved
// state: each evening the village loses power for a while. The first one is on day 1 at
// 19:30 (so the player meets it early), later ones vary between 18:00 and 22:00.
// While it lasts: the screen is nearly black with a small light around the player, the
// shops and the bottle machine are dead, the radio crackles, and electronic locks (the bedroom
// cupboard) open by themselves.
GTK.blackout = (function () {
  const DURATION = 110;                 // game minutes

  function startOf(day) {
    const h = day === 1 ? 19.5 : 18 + ((day * 7) % 9) / 2;       // 18.0 .. 22.0
    return (day - 1) * 1440 + h * 60;
  }
  function active(g) {
    if (!enabled.on) return false;
    const s = startOf(g.day);
    return g.min >= s && g.min < s + DURATION;
  }
  const enabled = { on: true };

  // Where the player appears on screen (0..1), for the light circle.
  function lightCenter(g) {
    const vw = GTK.config.viewW, vh = GTK.config.viewH, pl = g.player;
    if (g.scene === 'out') return { x: (pl.x - g.cam.x) / vw, y: (pl.y - 12 - g.cam.y) / vh };
    const I = GTK.world.interiors[g.scene], z = I && I.zoom ? I.zoom : 1;
    const ox = (vw - vw / z) / 2, oy = (vh - vh / z) / 2;
    return { x: (pl.x - ox) * z / vw, y: (pl.y - 12 - oy) * z / vh };
  }

  function draw(sctx, W, H, g) {
    if (!active(g)) return;
    const c = lightCenter(g), t = g.time;
    const r = H * (0.2 + Math.sin(t * 9) * 0.006);
    const grad = sctx.createRadialGradient(c.x * W, c.y * H, r * 0.25, c.x * W, c.y * H, r * 1.5);
    grad.addColorStop(0, 'rgba(4,4,12,0)');
    grad.addColorStop(1, 'rgba(2,2,8,0.93)');
    sctx.fillStyle = grad; sctx.fillRect(0, 0, W, H);
    sctx.fillStyle = 'rgba(255,190,90,0.05)'; sctx.beginPath(); sctx.arc(c.x * W, c.y * H, r, 0, Math.PI * 2); sctx.fill();
  }

  function update(g) {
    const on = active(g);
    if (on && !g.boOn) {
      g.boOn = true;
      g.flags.blackouts = (g.flags.blackouts || 0) + 1;
      g.toast('Sähkökatko! Koko kylä pimeni.', 4);
      g.radioMsg = '...krrrh... sähköt katkesivat... tämä lähetys tulee paristoilla... krrrh... pysykää rauhallisina...';
      g.radioUntil = g.clock + 10; g.radioN = (g.radioN || 0) + 1;
    } else if (!on && g.boOn) {
      g.boOn = false;
      g.toast('Sähköt palasivat. Jääkaapit alkoivat hurista kuin mitään ei olisi tapahtunut.', 4);
    }
  }

  // Shops and machines that need power.
  function hook() {
    const D = GTK.dialogue;
    const dead = (id, lines) => {
      const orig = D.npc[id];
      D.npc[id] = function (g, npc) { return active(g) ? { lines } : orig.call(this, g, npc); };
    };
    dead('sirkka', ['Sähkökatko. Kassa ei aukea, eikä mulla oo laskinta. Kynttilöitä ei oo. Tule sitte ku valot palaa.']);
    dead('tuula', ['Nakkikeitin on kylmä. Sähkökatko. Nyt ei oo nakkeja, vaan filosofiaa. Tule myöhemmin.']);
    const pk = D.props.pullokone;
    D.props.pullokone = function (g) { return active(g) ? { lines: ['Pullonpalautusautomaatin näyttö on musta. Se on sähkökatkon kunniaksi hiljaa. Pullot odottavat.'] } : pk.call(this, g); };
  }
  hook();

  return { enabled, active, startOf, update, draw, DURATION };
})();
