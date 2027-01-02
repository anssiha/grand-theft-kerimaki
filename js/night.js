'use strict';

// The lost night between the Kerihovi prologue and the morning in the changing room. The player can only
// watch: the pub gets blurry and goes dark, a few scraps with the time of night pass by on a black
// screen, and then the eyes open slowly there. Once it has been seen in this browser, holding E
// (or a finger on the screen) for a moment skips it; a single press does nothing. The scraps are in GTK.dialogue.night.
//
// It sets g.haze (0..1, see effects.js) and g.blackout (0..1).
GTK.night = (function () {
  const U = GTK.util;
  const EVENING = 8, SCRAP = 6, MORNING = 7.5;
  const HOLD = 1.2;             // seconds E has to stay down to skip
  const KEY = 'gtk.nightSeen';
  const enabled = { on: true };
  // Eyelids in the morning: [share of the phase, blackout]. Two blinks before they stay open.
  const LIDS = [[0, 1], [0.1, 1], [0.24, 0.45], [0.36, 1], [0.52, 0.25], [0.62, 0.95], [0.8, 0], [1, 0]];
  let t = 0, moved = false, seen = false, shown = -1, cb = null;
  let hold = -1;                // how long E has been down, -1 = not pressed during the night

  const $ = (id) => document.getElementById(id);
  const scraps = () => GTK.dialogue.night;

  function wasSeen() { try { return localStorage.getItem(KEY) === '1'; } catch (e) { return false; } }
  function lids(k) {
    for (let i = 1; i < LIDS.length; i++) {
      const a = LIDS[i - 1], b = LIDS[i];
      if (k <= b[0]) return a[1] + (b[1] - a[1]) * (k - a[0]) / (b[0] - a[0]);
    }
    return 0;
  }

  // `onDark` runs once when the screen is black (change the scene there), `onEnd` when the eyes are open.
  function start(g, onDark, onEnd) {
    if (!enabled.on) { onDark(); onEnd(); return; }
    t = 0; moved = false; shown = -1; hold = -1; cb = { onDark, onEnd };
    seen = wasSeen();
    g.state = 'night';
    $('nightHint').hidden = !seen;
    $('nightBar').style.width = '0%';
    $('night').hidden = false;
  }

  function dark() { if (!moved) { moved = true; cb.onDark(); } }

  function finish(g) {
    dark();
    g.haze = 0; g.blackout = 0;
    $('night').hidden = true; $('nightText').classList.remove('on');
    try { localStorage.setItem(KEY, '1'); } catch (e) { /* ignore */ }
    cb.onEnd();
  }

  function update(g, dt) {
    if (GTK.input.consume('act')) hold = 0;             // an E still down from the dialogue does not count
    if (!GTK.input.held('act')) hold = -1;
    else if (hold >= 0) hold += dt;
    if (seen) {
      $('nightBar').style.width = U.clamp(hold / HOLD, 0, 1) * 100 + '%';
      if (hold >= HOLD) { finish(g); return; }
    }
    t += dt;
    const list = scraps(), morning = EVENING + list.length * SCRAP;
    if (t < EVENING) {
      g.haze = Math.pow(t / EVENING, 1.4);
      g.blackout = U.clamp((t - EVENING * 0.55) / (EVENING * 0.4), 0, 1);
      return;
    }
    dark();
    if (t < morning) {
      g.blackout = 1;
      const k = t - EVENING, i = Math.floor(k / SCRAP), into = k - i * SCRAP;
      if (i !== shown) { shown = i; $('nightTime').textContent = list[i].who; $('nightLine').textContent = list[i].text; }
      $('nightText').classList.toggle('on', into > 0.15 && into < SCRAP - 0.6);
      return;
    }
    $('nightText').classList.remove('on');
    const k = (t - morning) / MORNING;
    if (k >= 1) { finish(g); return; }
    g.haze = 1 - k * k;
    g.blackout = lids(k);
  }

  // The song of the moment (a track of GTK.audio): the pub's tango sinks away, each scrap has its own
  // with a short silence when it changes (two scraps in a row may share a song), and the last one goes on until the eyes are open.
  function song() {
    const list = scraps(), k = t - EVENING, i = Math.floor(k / SCRAP);
    if (k < 0) return 'sumu';
    if (i >= list.length - 1) return list[list.length - 1].song;
    return k - i * SCRAP < SCRAP - 0.4 || list[i + 1].song === list[i].song ? list[i].song : null;
  }

  // The HUD belongs to the morning; the evening has neither a clock nor buttons to show.
  function sync(g) {
    document.body.classList.toggle('evening', !!g.evening);
    document.body.classList.toggle('night', g.state === 'night');
  }

  const el = $('night');
  if (el) {
    el.addEventListener('pointerdown', (e) => { e.preventDefault(); GTK.input.set('act', true); });
    ['pointerup', 'pointercancel'].forEach((ev) => window.addEventListener(ev, () => { if (hold >= 0) GTK.input.set('act', false); }));
  }

  return { start, update, song, sync, enabled, seconds: () => EVENING + scraps().length * SCRAP + MORNING };
})();
