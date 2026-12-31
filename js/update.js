'use strict';

// Registers the service worker and tells the player when a new version of the
// game is ready. Nothing reloads by itself: the player picks "Päivitä" in the
// banner (or on the title screen) when it suits them. The game is saved first
// and continues from the save after the reload.
(function () {
  const g = GTK.game.state;
  const $ = (id) => document.getElementById(id);
  let waiting = null, applying = false;

  // After an update reload: continue where the player was.
  try {
    if (sessionStorage.getItem('gtk.resume') === '1') {
      sessionStorage.removeItem('gtk.resume');
      if (GTK.save && GTK.save.has() && g.state === 'title') GTK.save.load();
    }
  } catch (e) { /* ignore */ }

  if (!('serviceWorker' in navigator) || !/^https?:/.test(location.protocol)) return;

  function offer(sw) {
    waiting = sw;
    $('updateBar').hidden = false;
    $('titleUpdate').hidden = false;
  }

  function apply() {
    if (!waiting) return;
    if (g.state !== 'title' && g.state !== 'play') { g.toast('Päivitä, kun et ole dialogissa tai valikossa.', 3); return; }
    if (g.state === 'play' && GTK.save) GTK.save.save();
    applying = true;
    try { sessionStorage.setItem('gtk.resume', '1'); } catch (e) { /* ignore */ }
    waiting.postMessage({ type: 'SKIP_WAITING' });
  }

  $('updNow').addEventListener('pointerdown', (e) => { e.preventDefault(); e.stopPropagation(); apply(); });
  $('updLater').addEventListener('pointerdown', (e) => { e.preventDefault(); e.stopPropagation(); $('updateBar').hidden = true; });
  $('titleUpdate').addEventListener('pointerdown', (e) => { e.preventDefault(); e.stopPropagation(); apply(); });
  window.addEventListener('keydown', (e) => { if (e.code === 'KeyU' && g.state === 'title' && waiting) apply(); });

  navigator.serviceWorker.addEventListener('controllerchange', () => { if (applying) location.reload(); });
  navigator.serviceWorker.register('sw.js').then((reg) => {
    if (reg.waiting && navigator.serviceWorker.controller) offer(reg.waiting);
    reg.addEventListener('updatefound', () => {
      const nw = reg.installing;
      if (nw) nw.addEventListener('statechange', () => { if (nw.state === 'installed' && navigator.serviceWorker.controller) offer(nw); });
    });
    const check = () => reg.update().catch(() => {});
    setInterval(check, 30 * 60 * 1000);
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') check(); });
  }).catch(() => {});
})();
