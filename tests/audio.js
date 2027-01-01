'use strict';
// Audio runs against a recording fake AudioContext. Run: node tests/audio.js
const fs = require('fs'), path = require('path');
const stats = { osc: 0, noise: 0, nodes: 0 };
function fakeNode() {
  const n = new Proxy(function () {}, {
    get(t, k) {
      if (k === 'connect') return (x) => x;
      if (k === 'start' || k === 'stop') return () => {};
      if (k in t) return t[k];
      if (['frequency', 'gain', 'detune', 'delayTime', 'Q'].includes(k)) return (t[k] = { value: 0, setValueAtTime() {}, linearRampToValueAtTime() {}, exponentialRampToValueAtTime() {}, setTargetAtTime() {} });
      return undefined;
    },
    set(t, k, v) { t[k] = v; return true; },
  });
  stats.nodes++; return n;
}
class FakeAC {
  constructor() { this.currentTime = 0; this.state = 'running'; this.sampleRate = 8000; this.destination = fakeNode(); FakeAC.last = this; }
  createOscillator() { stats.osc++; return fakeNode(); }
  createGain() { return fakeNode(); } createBiquadFilter() { return fakeNode(); } createDelay() { return fakeNode(); }
  createBufferSource() { stats.noise++; return fakeNode(); }
  createBuffer(c, n) { return { getChannelData: () => new Float32Array(n) }; }
  resume() { this.state = 'running'; }
}
// Patch the harness sandbox before scripts load.
const Module = require('module');
const src = fs.readFileSync(path.join(__dirname, 'harness.js'), 'utf8').replace('AudioContext: undefined,', 'AudioContext: global.__FakeAC,');
global.__FakeAC = FakeAC;
const m = new Module(path.join(__dirname, 'harness_patched.js')); m.filename = path.join(__dirname, 'harness_patched.js'); m.paths = Module._nodeModulePaths(__dirname);
m._compile(src, m.filename);
const h = m.exports();
const { g, GTK, step, press, key, talkAll, check } = h;
step(3); key('KeyM', true); key('KeyM', false);   // first gesture unlocks and toggles mute
check('M mutes', GTK.audio.isMuted()); key('KeyM', true); key('KeyM', false);
check('M unmutes', !GTK.audio.isMuted());
press('KeyE'); step(2);
const before = stats.osc;
step(120); check('outdoor music schedules notes', stats.osc > before + 10, stats.osc - before);
g.state = 'play'; g.scene = 'kirkko'; step(120);
check('organ track in church', GTK.audio.TRACKS.urut && stats.osc > before + 20);
for (const name of Object.keys(GTK.audio.SFX)) { let ok = true; try { GTK.audio.sfx(name); } catch (e) { ok = false; console.log(e); } check('sfx ' + name + ' runs', ok); }
// Dialogue blips + driving + siren + drunk must not throw
g.scene = 'out'; g.promille = 2.2; g.siren = true; g.chasers = []; step(30);
const mopo = g.vehicles[0]; mopo.speed = 120; g.player.vehicle = mopo; step(30);
check('engine/siren/drunk update without errors', true);
g.player.vehicle = null; g.siren = false;
g.state = 'play'; h.visit('reijo'); check('dialogue with blips completes', g.state === 'play');
// ambience: every scene and condition must run without throwing, and schedule extra sound
const o0 = stats.osc, n0 = stats.noise;
for (const sc of ['out', 'europub', 'koira', 'asunto', 'harjumaja', 'kirkko']) { g.state = 'play'; g.scene = sc; g.promille = 0.2; step(400); }
g.scene = 'out'; g.min = 2 * 60; g.rainLevel = 0.6; step(300); g.rainLevel = 0; g.promille = 2.6; g.hangover = 90; step(300);
check('ambience schedules sounds in all scenes', stats.osc > o0 + 50 && stats.noise > n0 + 5, (stats.osc - o0) + '/' + (stats.noise - n0));
g.state = 'title'; step(120); check('title screen has its own track', GTK.audio.TRACKS.otsikko);
// songs: the melody fills its chords exactly, and every scrap of the night has a track
const T = GTK.audio.TRACKS, songs = Object.keys(T).filter((k) => T[k].length);
check('melodies fit their bars', songs.length >= 7 && songs.every((k) => T[k].length === T[k].prog.length * T[k].beats), songs.map((k) => k + ':' + T[k].length + '/' + T[k].prog.length * T[k].beats).join(' '));
check('every scrap of the night has its own song', new Set(GTK.dialogue.night.map((s) => s.song)).size === 5 && GTK.dialogue.night.every((s) => T[s.song]));
g.promille = 0; g.hangover = 0; g.evening = false; g.state = 'play'; g.scene = 'koira'; step(10); check('Wanha Koira has its own waltz', GTK.audio.playing() === 'koira');
g.scene = 'europub'; step(10); check('the jukebox plays', GTK.audio.playing() === GTK.audio.JUKEBOX[0], GTK.audio.playing());
GTK.dialogue.props.jukebox(g).after(); press('KeyS'); step(2); press('KeyS'); step(2); press('KeyE'); step(2); talkAll(); step(5);
check('a song can be picked', GTK.audio.playing() === 'muta' && g.state === 'play', GTK.audio.playing() + '/' + g.state);
GTK.audio.setVolume(0.3); check('volume stored', Math.abs(GTK.audio.volume() - 0.3) < 1e-9);
h.done();
