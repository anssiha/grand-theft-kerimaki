'use strict';
// Headless test harness: loads the game scripts into a vm with a stubbed DOM
// and canvas, so game logic can be driven frame by frame from Node.
//
//   const h = require('./harness')(); h.step(60); h.press('KeyE');
const fs = require('fs');
const vm = require('vm');
const path = require('path');

const JS = path.join(__dirname, '..', 'js');
const FILES = ['config', 'util', 'geo', 'items', 'kerimaki', 'world', 'dialogue', 'sidequests', 'input', 'render', 'effects', 'game'];
// Optional files, loaded in this order when present (added in later phases).
const OPTIONAL = ['clock', 'chase', 'banter', 'events', 'darts', 'clues', 'finale', 'critters', 'schedule', 'mood', 'news', 'blackout', 'night', 'phone', 'fishing', 'wake', 'audio'];
// Optional files that need GTK.game, so they load after it.
const AFTER_GAME = ['journal', 'touch', 'save', 'settings', 'extras', 'map', 'boat'];

function ctxStub() {
  const h = {
    get(t, k) {
      if (k === 'measureText') return () => ({ width: 20 });
      if (k === 'createRadialGradient' || k === 'createLinearGradient') return () => ({ addColorStop() {} });
      if (k in t) return t[k];
      return () => {};
    },
    set(t, k, v) { t[k] = v; return true; },
  };
  return new Proxy({}, h);
}

function elStub() {
  return {
    style: {}, classList: { add() {}, remove() {}, toggle() {} }, hidden: false, textContent: '', innerHTML: '',
    getContext: () => ctxStub(), width: 480, height: 270, setAttribute() {}, dataset: {}, listeners: {},
    addEventListener(t, f) { (this.listeners[t] = this.listeners[t] || []).push(f); },
    fire(t, ev) { (this.listeners[t] || []).forEach((f) => f(Object.assign({ preventDefault() {}, target: { closest: () => null, blur() {} } }, ev))); },
    querySelectorAll: () => [], closest: () => null, blur() {}, setPointerCapture() {},
    appendChild() {}, getBoundingClientRect: () => ({ left: 0, top: 0, width: 480, height: 270 }),
  };
}

module.exports = function load() {
  const els = {};
  const listeners = {};
  let raf = null;
  const sandbox = {
    console, Math, Set, Object, String, Number, Array, JSON, Date, Map, Promise, setTimeout, clearTimeout,
    document: { getElementById: (id) => els[id] || (els[id] = elStub()), createElement: () => elStub(), body: elStub(), documentElement: elStub(), addEventListener() {}, visibilityState: 'visible' },
    requestAnimationFrame: (f) => { raf = f; },
    localStorage: (() => { const m = {}; return { getItem: (k) => (k in m ? m[k] : null), setItem: (k, v) => { m[k] = String(v); }, removeItem: (k) => { delete m[k]; } }; })(),
    navigator: { maxTouchPoints: 0, userAgent: 'node' },
    performance: { now: () => Date.now() },
    AudioContext: undefined,
  };
  sandbox.window = sandbox;
  sandbox.addEventListener = (t, f) => { (listeners[t] = listeners[t] || []).push(f); };
  vm.createContext(sandbox);
  const files = FILES.slice(0, FILES.length - 1)
    .concat(OPTIONAL.filter((f) => fs.existsSync(path.join(JS, f + '.js'))))
    .concat(['game'])
    .concat(AFTER_GAME.filter((f) => fs.existsSync(path.join(JS, f + '.js'))));
  for (const f of files) vm.runInContext(fs.readFileSync(path.join(JS, f + '.js'), 'utf8'), sandbox, { filename: f + '.js' });

  const GTK = sandbox.GTK;
  if (GTK.schedule && !process.env.GTK_SCHEDULE) GTK.schedule.enabled.on = false;   // tests walk to NPCs at any hour; tests/schedule.js turns it on
  if (GTK.mood && !process.env.GTK_MOOD) GTK.mood.enabled.on = false;                 // sober villagers keep quiet; tested in tests/mood.js
  if (GTK.blackout && !process.env.GTK_BLACKOUT) GTK.blackout.enabled.on = false;       // tested in tests/blackout.js
  if (GTK.night && !process.env.GTK_NIGHT) GTK.night.enabled.on = false;             // half a minute without input; tested in tests/night-start.js
  if (GTK.news && !process.env.GTK_NEWS) GTK.news.enabled.on = false;                 // radio and morning paper are tested in tests/news.js
  if (GTK.clues && !process.env.GTK_MEMORIES) GTK.clues.showMemories = false;     // flashbacks interrupt scripted tests; tests/clues.js turns them on
  GTK.config.sideQuests = process.env.GTK_SIDEQUESTS !== '0';   // the game ships with them off; most suites cover them, tests/rami.js runs without
  const g = GTK.game.state;
  const W = GTK.world;
  let t = 0;
  const api = {
    GTK, g, W, els, sandbox,
    key(code, down) { (listeners[down ? 'keydown' : 'keyup'] || []).forEach((f) => f({ code, preventDefault() {} })); },
    step(n) { for (let i = 0; i < n; i++) { t += 16; raf(t); } },
    press(c) { api.key(c, true); api.key(c, false); },
    // Presses through a conversation. Questions to the player (a menu while a dialogue is open) get
    // the last option, which by convention is the one that moves the story on.
    prefer: /^(Nakki, kiitos|Kävinkö mie täällä)/,
    talkAll() {
      let n = 0;
      while ((g.state === 'dialog' || (g.state === 'menu' && g.dlg)) && n++ < 120) {
        if (g.state === 'menu') {
          // Some answers are always worth hearing (Tuula's kiosk); otherwise take the last one.
          const ln = g.dlg.lines[g.dlg.i], want = ln && ln.opts ? ln.opts.findIndex((o) => api.prefer.test(o.label)) : -1;
          if (want >= 0) { for (let i = 0; i < want; i++) { api.press('ArrowDown'); api.step(1); } api.press('KeyE'); api.step(2); continue; }
          api.press('ArrowUp'); api.step(1); api.press('KeyE'); api.step(2); continue; }
        api.step(90); api.press('KeyE'); api.step(2);
      }
    },
    npc(id, scene) { return g.npcs.find((n) => n.id === id && n.scene === (scene || 'out')); },
    visit(id, scene) { const n = api.npc(id, scene); g.player.x = n.x; g.player.y = n.y + 8; api.step(2); api.press('KeyE'); api.step(2); api.talkAll(); },
    // Test bookkeeping
    results: [],
    check(name, cond, extra) { api.results.push({ name, ok: !!cond }); console.log((cond ? 'PASS ' : 'FAIL ') + name + (extra !== undefined ? '  [' + extra + ']' : '')); },
    done() { const bad = api.results.filter((r) => !r.ok); console.log('\n' + (api.results.length - bad.length) + '/' + api.results.length + ' passed'); process.exit(bad.length ? 1 : 0); },
  };
  return api;
};
