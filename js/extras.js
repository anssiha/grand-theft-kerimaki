'use strict';

// Endings and achievements.
//
// Endings are data: `GTK.extras.endings[kind]` gives the title, tagline and a
// stats line. g.win(kind) in game.js shows them. Achievements are checked
// twice a second and stored in localStorage so they survive restarts.
GTK.extras = (function () {
  const g = GTK.game.state;
  const U = GTK.util;

  const endings = {
    rami: { title: 'RAMI LÖYTYI', tag: 'Rami löytyi Nuotiosaaresta. Hauki oli mukana.' },
    pizza: { title: 'PITSA JA OLUT', tag: 'Pitsa oli hyvää. Ramia ei löytynyt, kirkon ovet jäivät kiinni ja häät pidettiin pihalla. Morsian ei puhu sinulle enää.' },
    nalle: { title: 'PITSA, OLUT JA KARAOKE', tag: 'Pokkari nyyhkii tiskin vieressä. Autiotalon karaokekasetti pyörii jukeboksissa. Kirkon ovet ovat yhä kiinni, mutta kukaan ei kysy mitään.' },
    putka: { title: 'VAKITUINEN ASUKAS', tag: 'Mauno antoi sinulle avaimen. Putka on nyt koti. Televisiota ei saa käyttää, mutta sängyn saa.' },
    jarvi: { title: 'LÄHES KALA', tag: 'Heräsit rannalta, tai niin luulit. Taisto nosti sinut verkostaan ja kutsui sinua ahveneksi. Se tuntui kunnialta.' },
  };

  // Which ending to show for a given situation. `kind` can force one.
  function pickEnding(kind) {
    if (kind && endings[kind]) return kind;
    return g.flags.knowsSecret ? 'nalle' : 'pizza';
  }

  // Passing out right at the water's edge can end the game.
  function nearWater() {
    if (g.scene !== 'out') return false;
    return GTK.world.water.some((w) => g.player.x > w.x - 45 && g.player.x < w.x + w.w + 45 && g.player.y > w.y - 45 && g.player.y < w.y + w.h + 45);
  }

  // ---- Achievements ---------------------------------------------------------
  const wakeKinds = () => Object.keys(g.stats.wakeSpots || {}).length;
  const achievements = [
    { id: 'haisu',    name: 'Jokiuimari',           desc: 'Uida Jouhenjoessa ja ala haista.',      test: () => g.smelly },
    { id: 'puhdas',   name: 'Puhdas omatunto',      desc: 'Peseydy Kirkkolammessa.',               test: () => g.stats.washed > 0 },
    { id: 'jänis',    name: 'Jäniksen painajainen', desc: 'Säikäytä 15 jänistä.',                  test: () => g.stats.scared >= 15 },
    { id: 'jänis2',   name: 'Valitettava tapaus',   desc: 'Aja jäniksen yli.',                     test: () => g.stats.roadkill > 0 },
    { id: 'kämppä',   name: 'Nopea lähtijä',        desc: 'Pääse ulos kämpästä alle 90 sekunnissa.', test: () => g.flags.fastExit },
    { id: 'uimahousut', name: 'Uimahousujen pelastaja', desc: 'Pelasta Uolevin uimahousut joesta.', test: () => g.q.uimahousut >= 3 },
    { id: 'kaappi',    name: 'Bestmanin salaisuus',   desc: 'Avaa oma lukittu kaappi.',           test: () => g.flags.kaappi },
    { id: 'sahkokatko', name: 'Pimeän kylän asukas', desc: 'Selviä sähkökatkosta.',                 test: () => (g.flags.blackouts || 0) >= 1 },
    { id: 'pokkariystava', name: 'Pokkarin kaveri',   desc: 'Pokkari antaa sinulle ystävän piikin.',  test: () => g.q.pokkari >= 3 },
    { id: 'kana',     name: 'Kanankuiskaaja',       desc: 'Saa Maija-kana kiinni kävelemällä.',    test: () => g.q.kana >= 3 },
    { id: 'tynnyri',  name: 'Tynnyrimies',          desc: 'Kanna Pesosen kolme tynnyriä.',         test: () => g.q.tynnyri >= 2 },
    { id: 'sormus',   name: 'Sormusten herra',      desc: 'Onki Hillan sormus.',                   test: () => g.q.sormus >= 3 },
    { id: 'yökukkuja', name: 'Yökukkuja',           desc: 'Puhu kaikille kolmelle yöhahmolle.',    test: () => g.flags.nightFolk && Object.keys(g.flags.nightFolk).length >= 3 },
    { id: 'kolhi5',   name: 'Kyläkolhija',          desc: 'Kolhi 5 kyläläistä.',                   test: () => g.stats.hits >= 5 },
    { id: 'heräsit3', name: 'Maailmanmatkaaja',     desc: 'Herää kolmesta eri paikasta.',          test: () => wakeKinds() >= 3 },
    { id: 'aikainen', name: 'Aamuvirkku',           desc: 'Sammu ennen kello yhtätoista.',             test: () => g.flags.earlyPassout },
    { id: 'putka',    name: 'Yö putkassa',          desc: 'Päädy poliisiasemalle yöksi.',          test: () => g.flags.jailed > 0 },
    { id: 'kolari',   name: 'Täysillä seinään',     desc: 'Päädy terveyskeskukseen ajettuasi liian lujaa.', test: () => g.flags.crashed > 0 },
    { id: 'mopped',   name: 'Lattianpesijä',        desc: 'Pese koulun lattia Ilpon silmien alla.', test: () => g.flags.mopped > 0 },
    { id: 'nakit',    name: 'Nakkifriikki',         desc: 'Osta 5 nakkia Tuulalta.',               test: () => { const t = g.npcs.find(n => n.id === 'tuula'); return t && t.flags.sold >= 5; } },
    { id: 'paketti',  name: 'Postimies Pat',        desc: 'Vie paketti perille asti.',             test: () => g.q.paketti === 6 },
    { id: 'salaisuus',name: 'Autiotalon ystävä',     desc: 'Opi Pokkarin salaisuus.',               test: () => g.flags.knowsSecret },
    { id: 'juoru',    name: 'Håykän uskottu',       desc: 'Kuule 4 eri juorua Håykältä.',               test: () => { const h = g.npcs.find(n => n.id === 'hayka'); return h && h.flags.told && Object.keys(h.flags.told).length >= 4; } },
    { id: 'pohatta',  name: 'Kylän pohatta',        desc: 'Kanna mukana 50 €.',                    test: () => g.money >= 50 },
    { id: 'kello',    name: 'Kellonsoittaja',       desc: 'Soita kirkonkellot.',                   test: () => g.q.kello === 3 },
    { id: 'yö',       name: 'Yöeläjä',              desc: 'Ole ulkona kello 01:00.',               test: () => g.scene === 'out' && g.state === 'play' && Math.floor(g.min / 60) % 24 === 1 },
    { id: 'päivä2',   name: 'Toinen päivä',         desc: 'Elä yli ensimmäisen yön.',              test: () => g.day >= 2 },
    { id: 'poliisi',  name: 'Poliisin tuttu',       desc: 'Saa sakko Jarilta.',                    test: () => (g.stats.fines || 0) > 0 },
    { id: 'pikaruoka',name: 'Pikaruoka',            desc: 'Voita peli alle 8 minuutissa.',         win: (ctx) => ctx.secs < 480 && ctx.kind !== 'putka' && ctx.kind !== 'jarvi' },
    { id: 'selvin',   name: 'Selvin päin',          desc: 'Voita peli alle 0,3 promillella.',      win: (ctx) => g.promille < 0.3 && (ctx.kind === 'pizza' || ctx.kind === 'nalle' || ctx.kind === 'rami') },
    { id: 'järkky',   name: 'Täysillä perille',     desc: 'Voita peli yli 2 promillella.',         win: (ctx) => g.promille > 2 && (ctx.kind === 'pizza' || ctx.kind === 'nalle' || ctx.kind === 'rami') },
    { id: 'loppu2',   name: 'Vaihtoehtoinen loppu', desc: 'Näe jokin muu loppu kuin Ramin löytyminen.', win: (ctx) => ctx.kind !== 'rami' },
    { id: 'rami',     name: 'Löysit Ramin',         desc: 'Löydä Rami Nuotiosaaresta.',                win: (ctx) => ctx.kind === 'rami' },
    { id: 'hauki',    name: 'Vapaa hauki',          desc: 'Vapauta hauki järveen.',                win: (ctx) => ctx.kind === 'rami' && g.flags.pike === 'released' },
    { id: 'etsivä',   name: 'Etsivä',               desc: 'Löydä kaikki vihjeet ennen Ramia.', win: (ctx) => ctx.kind === 'rami' && GTK.clues.count(g) >= GTK.clues.total },
    { id: 'pikalöytö',name: 'Nopea etsivä',         desc: 'Löydä Rami alle 12 minuutissa.',       win: (ctx) => ctx.kind === 'rami' && ctx.secs < 720 },
  ];

  let unlocked = {};
  try { unlocked = JSON.parse(localStorage.getItem('gtk.ach') || '{}') || {}; } catch (e) { unlocked = {}; }
  const persist = () => { try { localStorage.setItem('gtk.ach', JSON.stringify(unlocked)); } catch (e) { /* ignore */ } };

  function unlock(a) {
    if (unlocked[a.id]) return false;
    unlocked[a.id] = Date.now(); persist();
    g.run = g.run || []; g.run.push(a.id);
    g.toast('★ Saavutus: ' + a.name, 4);
    return true;
  }

  let acc = 0;
  function update(dt) {
    if (g.state !== 'play') return;
    acc += dt; if (acc < 0.5) return; acc = 0;
    for (const a of achievements) if (a.test && !unlocked[a.id]) { let ok = false; try { ok = a.test(); } catch (e) { ok = false; } if (ok) unlock(a); }
  }

  function onWin(kind) {
    const ctx = { kind, secs: g.clock };
    for (const a of achievements) if (a.win && !unlocked[a.id] && a.win(ctx)) unlock(a);
  }

  const count = () => achievements.filter(a => unlocked[a.id]).length;
  function summaryHtml() {
    const got = (g.run || []).map(id => achievements.find(a => a.id === id)).filter(Boolean);
    return 'Saavutuksia: ' + count() + '/' + achievements.length + (got.length ? '<br>Tällä kertaa: ' + got.map(a => '★ ' + a.name).join(', ') : '');
  }
  const reset = () => { unlocked = {}; persist(); };

  return { endings, pickEnding, nearWater, achievements, update, onWin, count, summaryHtml, unlocked: () => unlocked, reset };
})();
