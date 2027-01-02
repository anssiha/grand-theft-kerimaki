'use strict';

// Touch controls: a floating virtual stick on the left, E on the right, the
// rarely needed buttons behind one ☰ button (which is ✕ while a page is open), tap-to-advance for dialogue and the title screens. Only shown on touch
// devices (or after GTK.touch.enable()).
//
// Running: drag the stick well past its ring (RUN_ON) to run; ease back inside
// RUN_OFF to walk again. On screens wider than 16:9 the HUD and the buttons move
// into the black side bars (see layout()) so they do not cover the game.
GTK.touch = (function () {
  const I = GTK.input;
  let on = false, root = null, knob = null, stickEl = null;
  const stick = { id: null, ox: 0, oy: 0 };
  const R = 46;            // stick radius in CSS px
  const RUN_ON = R * 1.5, RUN_OFF = R * 1.2;
  let running = false;

  function releaseStick() {
    stick.id = null;
    ['left', 'right', 'up', 'down', 'run'].forEach((a) => I.set(a, false));
    running = false;
    if (stickEl) stickEl.classList.remove('active', 'running');
  }

  function moveStick(x, y) {
    let dx = x - stick.ox, dy = y - stick.oy;
    const d = Math.hypot(dx, dy);
    if (d > RUN_ON) running = true; else if (d < RUN_OFF) running = false;
    I.set('run', running);
    if (stickEl) stickEl.classList.toggle('running', running);
    if (d > R) { dx *= R / d; dy *= R / d; }
    if (knob) knob.style.transform = 'translate(' + dx + 'px,' + dy + 'px)';
    const t = R * 0.3;
    I.set('left', dx < -t); I.set('right', dx > t); I.set('up', dy < -t); I.set('down', dy > t);
  }

  // Behind the ☰ button: [action, icon, label]
  const ITEMS = [['journal', '📓', 'Muistikirja'], ['phone', '📱', 'Puhelin'], ['map', '🗺', 'Kartta'], ['tab', '➤', 'Vaihda nuoli'], ['menu', '⚙', 'Valikko']];
  let menuOpen = false;
  function showMenu(v) {
    menuOpen = v;
    const el = document.getElementById('tmenu');
    if (el) el.hidden = !v;
  }
  // States with their own page on screen: the ☰ button closes it instead.
  const CLOSE = { journal: 'menu', menu: 'menu', darts: 'tab' };

  function build() {
    root = document.createElement('div');
    root.id = 'touch';
    root.innerHTML =
      '<div id="stickZone"><div id="stick"><i id="knob"></i></div></div>' +
      '<div id="tbtns">' +
      '<button type="button" data-a="act" class="big">E</button>' +
      '<button type="button" id="tmore"></button>' +
      '</div>' +
      '<div id="tmenu" hidden>' + ITEMS.map(([a, icon, label]) => '<button type="button" data-a="' + a + '"><i>' + icon + '</i>' + label + '</button>').join('') + '</div>';
    document.body.appendChild(root);
    knob = document.getElementById('knob');
    stickEl = document.getElementById('stick');
    const zone = document.getElementById('stickZone');

    zone.addEventListener('pointerdown', (e) => {
      if (stick.id !== null) return;
      e.preventDefault();
      showMenu(false);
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

    root.querySelectorAll('#tbtns button[data-a]').forEach((b) => {
      const a = b.dataset.a;
      b.addEventListener('pointerdown', (e) => { e.preventDefault(); I.set(a, true); b.classList.add('down'); });
      const up = (e) => { e.preventDefault(); I.set(a, false); b.classList.remove('down'); };
      b.addEventListener('pointerup', up);
      b.addEventListener('pointercancel', up);
      b.addEventListener('pointerleave', up);
    });

    document.getElementById('tmore').addEventListener('pointerdown', (e) => {
      e.preventDefault();
      const close = CLOSE[GTK.game.state.state];
      if (close) { showMenu(false); I.tap(close); } else showMenu(!menuOpen && GTK.game.state.state === 'play');
    });
    document.getElementById('tmenu').addEventListener('pointerdown', (e) => {
      const b = e.target.closest('button');
      e.preventDefault();
      if (!b) return;
      showMenu(false);
      if (GTK.game.state.state === 'play') I.tap(b.dataset.a);
    });

    // Tapping the dialogue box or full-screen overlays acts like pressing E.
    ['dialog', 'title', 'ending'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.addEventListener('pointerdown', (e) => { if (e.target.closest('button')) return; e.preventDefault(); I.tap('act'); });
    });
  }

  // Side bars: when the screen is wider than 16:9 the game leaves black strips on
  // both sides. If a strip (minus the notch inset) is wide enough, the HUD goes
  // into the left one and the buttons into the right one.
  const MIN_BAR = 56;
  let probe = null;
  function layout() {
    if (!on || typeof getComputedStyle !== 'function' || !(window.innerWidth > 0)) return;
    if (!probe) {
      probe = document.createElement('div');
      probe.style.cssText = 'position:fixed;left:0;top:0;width:0;height:0;visibility:hidden;pointer-events:none;padding:0 env(safe-area-inset-right,0px) 0 env(safe-area-inset-left,0px)';
      document.body.appendChild(probe);
    }
    const cs = getComputedStyle(probe);
    const il = parseFloat(cs.paddingLeft) || 0, ir = parseFloat(cs.paddingRight) || 0;
    const bar = Math.max(0, (window.innerWidth - window.innerHeight * 16 / 9) / 2);
    const ul = Math.max(0, bar - il), ur = Math.max(0, bar - ir);
    const st = document.documentElement.style;
    st.setProperty('--il', il + 'px'); st.setProperty('--ir', ir + 'px');
    st.setProperty('--ul', ul + 'px'); st.setProperty('--ur', ur + 'px');
    document.body.classList.toggle('bars-l', ul >= MIN_BAR);
    document.body.classList.toggle('bars-r', ur >= MIN_BAR);
  }

  function enable() {
    if (on) return;
    on = true;
    document.body.classList.add('touch');
    build();
    layout();
    if (window.addEventListener) { window.addEventListener('resize', layout); window.addEventListener('orientationchange', layout); }
    const set = (id, txt) => { const e = document.getElementById(id); if (e) e.innerHTML = txt; };
    set('titleControls', GTK.journal.helpList(true));
    set('jHint', 'Sulje: napauta E tai ✕');
    set('dartHint', '✕ lopeta');
    set('nightHintText', 'Pidä sormea ruudulla: ohita');
    set('titleStart', 'Napauta aloittaaksesi');
    set('endStart', 'Napauta uudestaan');
  }

  const detect = () => ('ontouchstart' in window) || (navigator.maxTouchPoints > 0) || (typeof location !== 'undefined' && /[?&]touch=1/.test(location.search || ''));
  if (detect()) enable();

  // Full screen (not on iOS Safari, which lacks the API for non-video): a button on the title
  // screen and a row in the settings.
  const docEl = document.documentElement;
  const canFullscreen = () => !!(docEl.requestFullscreen || docEl.webkitRequestFullscreen);
  function enterFullscreen() {
    const p = (docEl.requestFullscreen || docEl.webkitRequestFullscreen).call(docEl);
    try { if (screen.orientation && screen.orientation.lock) screen.orientation.lock('landscape').catch(() => {}); } catch (err) { /* ignore */ }
    return p && p.catch ? p : Promise.resolve();
  }
  function toggleFullscreen() {
    if (!canFullscreen()) return;
    if (document.fullscreenElement || document.webkitFullscreenElement) { (document.exitFullscreen || document.webkitExitFullscreen).call(document); return; }
    // A browser may accept the request only once the finger lifts, so try again then.
    enterFullscreen().catch(() => window.addEventListener('pointerup', () => enterFullscreen().catch(() => {}), { once: true }));
  }
  const fsBtn = document.getElementById('fsBtn');
  if (fsBtn) {
    fsBtn.hidden = !canFullscreen();
    fsBtn.addEventListener('click', (e) => { e.target.blur(); toggleFullscreen(); });
  }

  // The ☰ / ✕ button is hidden when it has nothing to do: during dialogue, its questions (which
  // must be answered), the title and so on.
  const usable = (state) => state === 'play' || (!!CLOSE[state] && !(state === 'menu' && GTK.game.state.dlg));

  // Called every frame: ☰ or ✕, and no open button list outside normal play.
  function sync(state) {
    if (!on) return;
    document.body.classList.toggle('page-open', !!CLOSE[state]);
    const more = document.getElementById('tmore');
    if (more) more.hidden = !usable(state);
    if (menuOpen && state !== 'play') showMenu(false);
  }

  return { enable, isOn: () => on, releaseStick, layout, sync, isMenuOpen: () => menuOpen, canFullscreen, toggleFullscreen };
})();
