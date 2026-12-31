'use strict';

// Touch controls: a floating virtual stick on the left, action buttons on the
// right, tap-to-advance for dialogue and the title screens. Only shown on touch
// devices (or after GTK.touch.enable()).
GTK.touch = (function () {
  const I = GTK.input;
  let on = false, root = null, knob = null, stickEl = null;
  const stick = { id: null, ox: 0, oy: 0 };
  const R = 46;            // stick radius in CSS px

  function releaseStick() {
    stick.id = null;
    ['left', 'right', 'up', 'down'].forEach((a) => I.set(a, false));
    if (stickEl) stickEl.classList.remove('active');
  }

  function moveStick(x, y) {
    let dx = x - stick.ox, dy = y - stick.oy;
    const d = Math.hypot(dx, dy);
    if (d > R) { dx *= R / d; dy *= R / d; }
    if (knob) knob.style.transform = 'translate(' + dx + 'px,' + dy + 'px)';
    const t = R * 0.3;
    I.set('left', dx < -t); I.set('right', dx > t); I.set('up', dy < -t); I.set('down', dy > t);
  }

  function build() {
    root = document.createElement('div');
    root.id = 'touch';
    root.innerHTML =
      '<div id="stickZone"><div id="stick"><i id="knob"></i></div></div>' +
      '<div id="tbtns">' +
      '<button type="button" data-a="journal" class="small">📓</button>' +
      '<button type="button" data-a="phone" class="small">📱</button>' +
      '<button type="button" data-a="tab" class="small">➤</button>' +
      '<button type="button" data-a="menu" class="small">☰</button>' +
      '<button type="button" data-a="map" class="small">🗺</button>' +
      '<button type="button" data-a="run">JUOKSE</button>' +
      '<button type="button" data-a="act" class="big">E</button>' +
      '</div>';
    document.body.appendChild(root);
    knob = document.getElementById('knob');
    stickEl = document.getElementById('stick');
    const zone = document.getElementById('stickZone');

    zone.addEventListener('pointerdown', (e) => {
      if (stick.id !== null) return;
      e.preventDefault();
      stick.id = e.pointerId; stick.ox = e.clientX; stick.oy = e.clientY;
      stickEl.style.left = e.clientX + 'px'; stickEl.style.top = e.clientY + 'px';
      stickEl.classList.add('active');
      if (zone.setPointerCapture) zone.setPointerCapture(e.pointerId);
      moveStick(e.clientX, e.clientY);
    });
    zone.addEventListener('pointermove', (e) => { if (e.pointerId === stick.id) { e.preventDefault(); moveStick(e.clientX, e.clientY); } });
    const end = (e) => { if (e.pointerId === stick.id) { releaseStick(); if (knob) knob.style.transform = ''; } };
    zone.addEventListener('pointerup', end);
    zone.addEventListener('pointercancel', end);

    root.querySelectorAll('#tbtns button').forEach((b) => {
      const a = b.dataset.a;
      b.addEventListener('pointerdown', (e) => { e.preventDefault(); I.set(a, true); b.classList.add('down'); });
      const up = (e) => { e.preventDefault(); I.set(a, false); b.classList.remove('down'); };
      b.addEventListener('pointerup', up);
      b.addEventListener('pointercancel', up);
      b.addEventListener('pointerleave', up);
    });

    // Tapping the dialogue box or full-screen overlays acts like pressing E.
    ['dialog', 'title', 'ending'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.addEventListener('pointerdown', (e) => { if (e.target.closest('button')) return; e.preventDefault(); I.tap('act'); });
    });
  }

  function enable() {
    if (on) return;
    on = true;
    document.body.classList.add('touch');
    build();
    const set = (id, txt) => { const e = document.getElementById(id); if (e) e.innerHTML = txt; };
    set('titleControls', '<li><b>Vasen peukalo</b> liiku</li><li><b>JUOKSE</b> pidä pohjassa</li><li><b>E</b> puhu, nouse, poistu, jatka</li><li><b>➤</b> vaihda nuoli</li>');
    set('titleStart', 'Napauta aloittaaksesi');
    set('endStart', 'Napauta uudestaan');
  }

  const detect = () => ('ontouchstart' in window) || (navigator.maxTouchPoints > 0) || (typeof location !== 'undefined' && /[?&]touch=1/.test(location.search || ''));
  if (detect()) enable();

  // Fullscreen button (not on iOS Safari, which lacks the API for non-video).
  function initFullscreen() {
    const b = document.getElementById('fsBtn');
    const el = document.documentElement;
    if (!b) return;
    if (!(el.requestFullscreen || el.webkitRequestFullscreen)) { b.hidden = true; return; }
    b.addEventListener('click', (e) => {
      e.target.blur();
      const fs = document.fullscreenElement || document.webkitFullscreenElement;
      if (fs) { (document.exitFullscreen || document.webkitExitFullscreen).call(document); }
      else {
        const p = (el.requestFullscreen || el.webkitRequestFullscreen).call(el);
        if (p && p.catch) p.catch(() => {});
        try { if (screen.orientation && screen.orientation.lock) screen.orientation.lock('landscape').catch(() => {}); } catch (err) { /* ignore */ }
      }
    });
  }
  initFullscreen();

  return { enable, isOn: () => on, releaseStick };
})();
