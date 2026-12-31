'use strict';

// Pickup definitions. `apply(g)` receives the game state object.
// shape is used by the renderer: bottle | can | thermos | spirits
GTK.items = {
  pullo: {
    name: 'Pullo',
    shape: 'bottle',
    color: '#3a8f3a',
    msg: (g) => 'Pullo! Taskussa ' + g.bottles + ' kpl. Pantti K-marketissa.',
    apply(g) { g.bottles = (g.bottles || 0) + 1; g.stats.bottles++; },
  },
  olut: {
    name: 'Olut',
    shape: 'can',
    color: '#e0b02a',
    msg: 'Olut. Krapulan vastalääke, ainakin periaatteessa.',
    apply(g) { g.drink(0.6, 12); },
  },
  lonkero: {
    name: 'Lonkero',
    shape: 'can',
    color: '#d86a8a',
    msg: 'Lonkero. Maistuu limsalta, mutta potkii kuin muuli.',
    apply(g) { g.drink(0.7, 10); },
  },
  kahvi: {
    name: 'Kahvi',
    shape: 'thermos',
    color: '#c0392b',
    msg: 'Kahvia. Krapula -25.',
    apply(g) {
      g.hangover = Math.max(0, g.hangover - 25);
      g.promille = Math.max(0, g.promille - 0.15);
    },
  },
  nakki: {
    name: 'Nakki',
    shape: 'can',
    color: '#c0562a',
    msg: 'Nakki ja sinappia. Krapula -20, promillet laskevat vähän.',
    apply(g) { g.hangover = Math.max(0, g.hangover - 20); g.promille = Math.max(0, g.promille - 0.1); },
  },
  kala: {
    name: 'Kala',
    shape: 'can',
    color: '#8aa0b0',
    msg: 'Raaka kala. Syöt sen. Miksi? Krapula +5, mutta olo on aika ylpeä.',
    apply(g) { g.hangover = Math.min(100, g.hangover + 5); g.promille = Math.max(0, g.promille - 0.05); },
  },
  vesi: {
    name: 'Vesi',
    shape: 'can',
    color: '#7ab8e8',
    msg: 'Vettä. Hämmästyttävän hyvää. Krapula -15.',
    apply(g) { g.hangover = Math.max(0, g.hangover - 15); g.promille = Math.max(0, g.promille - 0.15); },
  },
  uimahousut: {
    name: 'Uimahousut',
    shape: 'pants',
    color: '#2a6ac0',
    msg: 'Uolevin uimahousut. Märät, ruskeat ja kiistattoman hajuiset. Vie ne Uolevelle.',
    apply(g) { g.q.uimahousut = 2; },
  },
  puhelin: {
    name: 'Puhelin',
    shape: 'can',
    color: '#3a3a44',
    msg: 'Puhelin! Akkua 4 %. Paina P soittaaksesi (ensimmäisenä tietysti Kimmolle).',
    apply(g) { g.flags.phone = true; },
  },
  onki: {
    name: 'Onki',
    shape: 'thermos',
    color: '#8a6a3a',
    msg: 'Uolevin vanha onki. Mene veden ääreen ja paina E.',
    apply(g) { g.flags.rod = true; },
  },
  hammas: {
    name: 'Kultahammas',
    shape: 'tooth',
    color: '#f2c230',
    msg: 'Kultahammas! Se on vähän tahmainen. Vie se Sepille.',
    apply(g) { g.q.hammas = 2; },
  },
  kukat: {
    name: 'Kukat',
    shape: 'flower',
    color: '#e05a8a',
    msg: 'Kukkia. Ne ovat vähän lyttyyn, mutta tarkoitus on tärkein. Vie ne Pirkolle.',
    apply(g) { g.q.kukat = 2; },
  },
  kissa: {
    name: 'Mauri',
    shape: 'cat',
    color: '#d08a3a',
    msg: 'Mauri-kissa nousee olkapäällesi ja sihisee. Vie se Railille.',
    apply(g) { g.q.kissa = 2; },
  },
  kengat: {
    name: 'Kengät',
    shape: 'shoes',
    color: '#5a3a22',
    msg: 'Kengät! Toinen on märkä, mutta ne ovat kengät.',
    apply(g) { g.dress('kengat'); },
  },
  housut: {
    name: 'Housut',
    shape: 'pants',
    color: '#34495e',
    msg: 'Housut! Ne roikkuivat kuusessa. Älä kysy miksi.',
    apply(g) { g.dress('housut'); },
  },
  paita: {
    name: 'Paita',
    shape: 'shirt',
    color: '#c0392b',
    msg: 'Paita! Nuhjuinen, mutta sinun.',
    apply(g) { g.dress('paita'); },
  },
  marjaviini: {
    name: 'Mummon marjaviini',
    shape: 'spirits',
    color: '#c8a0d8',
    msg: 'Mummon marjaviini. Maistuu mansikalta ja kuulostaa vaaralta.',
    apply(g) { g.drink(1.0, 20); },
  },
  shotti: {
    name: 'Shotti',
    shape: 'spirits',
    color: '#e8d27a',
    msg: 'Shotti. Kurkku palaa, silmät kostuvat. Hyvä.',
    apply(g) { g.drink(0.4, 4); },
  },
  kossu: {
    name: 'Kossupullo',
    shape: 'spirits',
    color: '#dfeef5',
    msg: 'Kossua. Huono idea. Otat silti.',
    apply(g) { g.drink(1.2, 25); },
  },
};
