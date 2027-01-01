'use strict';

// How drunk you are changes how the village treats you.
//   sober   < 0.5     some villagers do not open up (`sober` in GTK.dialogue.clueGivers)
//   golden  0.8-1.5   the golden buzz: you dare to ask, and people tell a little more (`golden`)
//   drunk   >= 1.8    Mauno keeps an eye on you near the police station, Pokkari keeps you out
// A sober refusal is only a nudge: the same person gives in on the third try, so nobody can get stuck.
GTK.mood = (function () {
  const enabled = { on: true };
  const REFUSALS = 2;
  const WATCH_RANGE = 200;      // px from the police station door
  const WATCH_HEAT = 6;         // heat per second; the normal decay is 4 (chase.js)

  const sober = (g) => g.promille < 0.5;
  const golden = (g) => g.promille >= 0.8 && g.promille <= 1.5;
  const drunk = (g) => g.promille >= GTK.config.refuseAbovePromille;

  // Does this villager refuse to talk about last night because you are too sober? Counts the refusals.
  function refuses(g, npc) {
    if (!enabled.on || !sober(g)) return false;
    const n = npc.flags.soberNo || 0;
    if (n >= REFUSALS) return false;
    npc.flags.soberNo = n + 1;
    return true;
  }

  // Mauno watches from the station window when you sway past.
  function update(g, dt) {
    if (!enabled.on) return;
    if (!drunk(g)) { g.maunoWatch = false; return; }
    if (g.scene !== 'out' || g.policeCd > 0) return;
    const b = GTK.world.buildings.find((q) => q.id === 'poliisi');
    if (Math.hypot(g.player.x - b.door.x, g.player.y - (b.y + b.h)) > WATCH_RANGE) return;
    if (!g.maunoWatch) {
      g.maunoWatch = true;
      g.toast('Mauno tarkkailee sinua aseman ikkunasta. Kävele suoraan. Tai kävele muualle.', 4);
    }
    GTK.chase.addHeat(g, WATCH_HEAT * dt, 'watched');
  }

  return { enabled, sober, golden, drunk, refuses, update };
})();
