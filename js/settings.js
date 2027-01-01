'use strict';

// Settings page of the pause menu: sound on/off, volume and full screen. Sound is on by default;
// GTK.audio stores both sound settings in localStorage.
GTK.settings = (function () {
  const g = GTK.game.state, A = GTK.audio;
  const LEVELS = [['hiljainen', 0.4], ['normaali', 0.7], ['kova', 1]];

  // The level closest to the stored volume.
  function level() {
    let best = 0;
    LEVELS.forEach((l, i) => { if (Math.abs(l[1] - A.volume()) < Math.abs(LEVELS[best][1] - A.volume())) best = i; });
    return best;
  }

  function open(sel, back) {
    const options = [
      { label: 'Äänet', note: A.isMuted() ? 'pois' : 'päällä', run() { A.setMuted(!A.isMuted()); A.sfx('pickup'); } },
      { label: 'Äänenvoimakkuus', note: LEVELS[level()][0], run() { A.setVolume(LEVELS[(level() + 1) % LEVELS.length][1]); A.setMuted(false); A.sfx('pickup'); } },
    ];
    if (GTK.touch.canFullscreen()) options.push({ label: 'Koko näyttö', note: 'päälle tai pois', close: true, run() { GTK.touch.toggleFullscreen(); } });
    options.push({ label: 'Takaisin', close: true, run() { if (back) back(); } });
    g.openMenu({
      title: 'ASETUKSET', options, sel,
      onPick(i) {
        const o = options[i];
        if (!o) return;
        o.run();
        if (!o.close) open(i, back);
      },
    });
  }

  return { open: (back) => open(0, back) };
})();
