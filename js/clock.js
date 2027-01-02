'use strict';

// In-game time of day. The game starts at 10:00. One game hour takes
// `secondsPerHour` real seconds. Evening darkens the outdoors, the pub closes
// at 02:00 (and throws you out into the next morning), and the police are more
// eager at night.
GTK.clock = (function () {
  const C = GTK.config;

  function init(g) {
    g.min = C.startHour * 60;     // minutes since midnight of day 1 (can exceed 1440)
    g.day = 1;
  }

  const hour = (g) => (g.min / 60) % 24;

  function hhmm(g) {
    const m = Math.floor(g.min) % 1440;
    return String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0');
  }

  // 0 = full daylight, 1 = deepest night. Smooth ramps at dusk and dawn.
  function darkness(g) {
    const h = hour(g);
    const ramp = (x, a, b) => Math.min(1, Math.max(0, (x - a) / (b - a)));
    if (h >= 18 && h < 23) return ramp(h, 18, 23);
    if (h >= 23 || h < 4) return 1;
    if (h >= 4 && h < 7) return 1 - ramp(h, 4, 7);
    return 0;
  }

  const isNight = (g) => darkness(g) > 0.6;

  // The pub closes at pubCloseHour (after midnight) of the current "day"
  // (a day runs from startHour to the next morning).
  function pubOpen(g) {
    const dayStart = (g.day - 1) * 1440 + C.startHour * 60;
    const closeAt = (g.day - 1) * 1440 + 1440 + C.pubCloseHour * 60;
    return g.min >= dayStart && g.min < closeAt;
  }

  function update(g, dt) {
    const before = g.min;
    g.min += dt * C.minutesPerSec;
    const closeAt = (g.day - 1) * 1440 + 1440 + C.pubCloseHour * 60;
    if (before < closeAt - 30 && g.min >= closeAt - 30 && g.scene === 'europub') {
      g.toast('Pesonen huutaa: "Viimeinen tilaus! Kiinni 30 minuutin päästä!"', 4);
    }
    weddingWatch(g);
    if (g.min >= closeAt) endOfDay(g);   // also catches time skipped while passed out
  }

  // The wedding pressure: the guests wait at the church, and the bride Hilla gets less patient each
  // hour. Nothing is lost when the time runs out; the wedding just slips to the next day.
  const WEDDING_CALLS = [
    [12, 'Hääväki on kokoontunut kirkolle. Kaikki kyselevät suntiota. Kukaan ei kysy sormuksista. Vielä.'],
    [14, (g) => g.flags.ringsLie
      ? 'Hilla (viesti): "Mummo haluaa nähdä sormukset. Mie sanoin, että ne on siulla. Onhan ne?"'
      : 'Hilla (viesti): "Löytykö Rami? Vieraat alkaa kysellä. Mummo kysyy, onko tää vitsi."'],
    [16, 'Hilla (viesti): "Kaksi tuntia. KAKSI. Kerro nyt edes, että sie elät."'],
    [18, 'Hilla lähtee kirkolta itkien ja hääpuku perässä. Häät siirtyvät. Sormukset pitää silti löytää.'],
  ];
  function weddingWatch(g) {
    if (g.day !== 1 || g.flags.won || g.state !== 'play') return;
    const i = g.flags.weddingCall || 0, c = WEDDING_CALLS[i];
    if (!c || g.min < c[0] * 60) return;
    g.flags.weddingCall = i + 1;
    g.toast(typeof c[1] === 'function' ? c[1](g) : c[1], 6);
    if (c[0] === 18) g.flags.weddingSlipped = true;
  }

  // Night is over for you: pass out wherever you are and wake up next morning.
  function endOfDay(g) {
    if (g.state !== 'play') { g.pendingDayEnd = true; return; }
    g.pendingDayEnd = false;
    g.dayEnd = true;
    g.toast(g.scene === 'europub' ? 'Pesonen: "KIINNI! Ulos!"' : 'Yö on pitkä, ja sinä olet väsynyt.', 4);
    g.passout();
  }

  // Called after the wake-up scene has been placed.
  function afterWake(g) {
    if (!g.dayEnd) { g.min += 120; return; }   // an ordinary blackout costs two hours
    g.dayEnd = false;
    g.day++;
    g.pendingPaper = true;           // the morning paper (news.js)
    g.min = (g.day - 1) * 1440 + C.startHour * 60;
    g.flags.orderedAt = null;
    g.flags.pizzaReady = false;
    g.hangover = Math.min(100, g.hangover + 20);
    g.toast('Uusi päivä. Kello on ' + hhmm(g) + '. Pitsa meni Erkolle.', 5);
  }

  // Rain: roughly one 90-minute spell in four, the same every run (a function of the clock).
  const raining = (g) => { const k = (Math.floor(g.min / 90) * 7 + 5) % 9; return k === 0 || k === 1; };

  return { init, update, raining, hhmm, darkness, isNight, pubOpen, endOfDay, afterWake };
})();
