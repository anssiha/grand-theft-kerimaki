'use strict';
// Service worker: makes the game work offline. Network first (so updates
// show up immediately and local development is never stale), cache as fallback.
// BUILD is replaced with the commit id when the site is deployed (see .github/workflows/pages.yml).
// Any change to this file makes browsers fetch a new worker, which the game offers to the player.
const BUILD = 'dev';
const CACHE = 'gtk-' + BUILD;
const FILES = [
  './', 'index.html', 'css/style.css', 'manifest.webmanifest',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png',
  'js/config.js', 'js/util.js', 'js/geo.js', 'js/items.js', 'js/kerimaki.js', 'js/world.js', 'js/dialogue.js', 'js/input.js',
  'js/render.js', 'js/effects.js', 'js/clock.js', 'js/chase.js', 'js/banter.js', 'js/events.js', 'js/darts.js', 'js/clues.js', 'js/finale.js', 'js/critters.js', 'js/schedule.js', 'js/news.js', 'js/blackout.js', 'js/night.js', 'js/map.js', 'js/boat.js', 'js/phone.js', 'js/fishing.js', 'js/sidequests.js', 'js/wake.js', 'js/audio.js', 'js/game.js',
  'js/journal.js', 'js/extras.js', 'js/touch.js', 'js/save.js', 'js/settings.js', 'js/update.js',
];

self.addEventListener('install', (e) => {
  // No skipWaiting here: the new worker waits until the player chooses to update (see js/update.js).
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))));
});
self.addEventListener('message', (e) => { if (e.data && e.data.type === 'SKIP_WAITING') self.skipWaiting(); });
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    // no-cache: ask the server every time. GitHub Pages lets browsers reuse files for ten minutes,
    // which would mix old and new scripts right after a release.
    fetch(e.request, { cache: 'no-cache' }).then((r) => {
      const copy = r.clone();
      caches.open(CACHE).then((c) => c.put(e.request, copy));
      return r;
    }).catch(() => caches.match(e.request).then((r) => r || caches.match('index.html')))
  );
});
