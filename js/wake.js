'use strict';

// Waking up after passing out. Each spot is data: where you wake, what the
// story is, what it costs, and what happens next. Add a spot = add an entry.
//
//   scene/x/y   where you end up (or `place(g)` for dynamic placement)
//   weight      base likelihood; near/scene boosts it when you passed out close by
//   when(g)     optional condition
//   vomit       leave a puddle where you wake up
//   apply(g)    side effects (money, items, status)
//   lines       what you realise (array of strings, or fn(g, lost) -> array)
//   noPockets   skip the generic "pockets checked / hangover is back" lines
//   after(g)    runs when the dialogue closes (e.g. start a chase)
GTK.wakeSpots = [
  {
    id: 'koulu', scene: 'koulu', x: 240, y: 196, weight: 2, vomit: true, near: { x: 680, y: 760, r: 600 },
    lines: [
      'Heräät kylmältä lattialta. Pulpetit. Liitutaulu. Haju.',
      'Olet oksentanut Kerimäen koulun luokkahuoneen lattialle. Se on yllättävän paljon. Ja yllättävän vihreää.',
      'Käytävältä kuuluu vesiämpärin kolinaa. Ilpo. Hän ei ole iloinen.',
    ],
    after(g) { GTK.chase.spawn(g, 'ilpo', { x: 300, y: 110, scene: 'koulu' }); },
  },
  {
    id: 'kirkko', scene: 'kirkko', x: 150, y: 226, weight: 1.2, near: { x: 1100, y: 760, r: 400 },
    apply(g) { g.money = Math.max(0, g.money - 2); },
    lines: [
      'Heräät kirkon penkin alta. Katossa kaikuu jotain. Se on sinun kuorsauksesi.',
      'Kauko katsoo sinua penkistä. Hän ei sano mitään. Hän on nähnyt pahempaakin. Ei ole.',
      'Kolehtihaarikasta on käyty. Joku pani siihen sinun kahden euron setelin. Kukaan ei muista kuka. Tiedät kuka.',
    ],
  },
  {
    id: 'ranta', scene: 'out', x: 2262, y: 640, weight: 1, near: { x: 2100, y: 640, r: 500 },
    apply(g) { g.wetT = 60; },
    lines: [
      'Heräät rannalta. Aallot nuolevat kenkiäsi. Housut on märät. Ne ovat märkiä jostain, mitä et halua selvittää.',
      'Kalamuseon takaa kuuluu Taiston ääni: "Se on eloton! Ei, ei, se oli vain... hei, oletko elossa?"',
      'Olet elossa. Märkä, mutta elossa. Vaatteet painavat, ja liikut hitaammin hetken.',
    ],
  },
  {
    id: 'stadion', scene: 'out', x: 1050, y: 1190, weight: 1, near: { x: 1170, y: 1190, r: 400 },
    lines: [
      'Heräät stadionin maalissa. Sinulla on verkko päällä. Se sopii sinulle.',
      'Raili seisoo kentän laidalla: "Kuule nuori mies! Pyysin sinua tekemään palveluksia, en makaamaan maalissa!"',
      'Painat verkon pois. Pelissä ei ollut tänään ketään. Kenttä oli vain sinun.',
    ],
  },
  {
    id: 'pubi', scene: 'europub', x: 130, y: 246, weight: 1.4, when: (g) => g.flags.pubPass,
    apply(g) { g.hangover = Math.max(0, g.hangover - 5); },
    lines: [
      'Heräät Europubin pöydän alta. Jalkasi on jonkun jakkaralla. Jakkaran omistaja ei ole paikalla.',
      'Pesonen pyyhkii lasia: "Hyvää huomenta. Maksoit pöydän alla nukkumisesta etukäteen. Sitä ei ole hinnastossa, mutta minä en kysynyt."',
      'Sepi nukkuu tiskillä. Erkko katsoo biljardipalloa liian pitkään. Normaali päivä.',
    ],
  },
  {
    // Never picked at random: you get here by crashing a vehicle at speed (see startCrash in game.js).
    id: 'terveyskeskus', scene: 'terveyskeskus', x: 120, y: 134, weight: 0, when: () => false, noPockets: true,
    lines(g, fee) {
      return [
        'Piip. Piip. Piip. Katossa on loisteputki, ja se vilkkuu sinulle. Olet sängyssä. Sinulla on ranneke.',
        'Helmi seisoo jalkopäässä ja lukee papereita: "Mopolla seinään. Taas. Ei murtumia, ei aivotärähdystä. Ihme."',
        fee > 0
          ? 'Helmi: "Hoito maksoi ' + fee + ' €. Otin ne taskustasi, koska et reagoinut. Kuittia ei tule, koska kuittirulla on mopossa."'
          : 'Helmi: "Hoito olisi maksanut, mutta taskusi olivat tyhjät. Kirjasin sen ystävällisyytenä. Älä kerro lääkärille."',
        g.promille > 0.5
          ? 'Helmi: "Verikoe näytti vähän muutakin kuin verta. Annoin tiputuksen. Nyt olet vähemmän... sinä."'
          : 'Kello on vierähtänyt, mutta pää on selkeämpi. Helmi vilkaisee ovea: "Kävele ulos. Äläkä ota sitä mopoa."',
      ];
    },
  },
  {
    id: 'muurahaiskeko', scene: 'out', place(g) {
      const a = GTK.world.anthill; g.player.x = a.x + 6; g.player.y = a.y + 12;
    }, weight: 0.6,
    apply(g) { g.hangover = Math.min(100, g.hangover + 10); },
    lines: [
      'Heräät. Jokin kutittaa. Kaikkialla. Tunnet sen jo.',
      'Muurahaiset ovat tulleet takaisin. Ne ovat tuoneet ystäviä ja huonekaluja. Sinulla on vaatteet, mutta ne eivät pidä sitä esteenä.',
      'Raavit niskaasi ja nouset. Keon asukkaat vilkuttavat. Sinä et vilkuta takaisin.',
    ],
  },
  {
    id: 'traktori', scene: 'out', weight: 1.2,
    place(g) {
      const v = g.vehicles.find(vv => vv.type === GTK.vehicleTypes.traktori);
      const base = g.lastOut || GTK.world.start;
      for (let i = 0; i < 60; i++) {
        const x = base.x + (Math.random() - 0.5) * 240, y = base.y + (Math.random() - 0.5) * 160;
        if (!g.collides(x, y, 14) && !g.collides(x, y + 18, 5)) {
          v.x = x; v.y = y; v.h = Math.random() * 6.28; v.speed = 0;
          g.player.x = x; g.player.y = y + 18; return;
        }
      }
      g.player.x = base.x; g.player.y = base.y;
    },
    lines: [
      'Heräät traktorin kuormalavalta. Lavalla on heinää, yksi kenkä ja kana. Kana katsoo sinua odottavasti.',
      'Traktori on siirtynyt. Se ei ole siirtynyt itsestään. Tai on. Et muista, kumpi on pahempi vaihtoehto.',
      'Kana ei ole sinun. Mutta se ei lähde mihinkään.',
    ],
  },
  {
    id: 'harjumaja', scene: 'harjumaja', x: 60, y: 100, weight: 1, near: { x: 200, y: 1250, r: 500 },
    apply(g) { g.hangover = Math.max(0, g.hangover - 10); },
    lines: [
      'Heräät Harjumajan punkasta. Joku on peitellyt sinut. Peitto haisee vahalta.',
      'Reijo kolistelee keittiössä: "Oletko vihdoin hereillä? Nukuit kolme tuntia. Puhuit unissasi Pokkarista. Se oli kiusallista."',
      'Selkä on kunnossa, kerrankin. Krapulakin helpotti hieman.',
    ],
  },
];

GTK.wake = (function () {
  const U = GTK.util;

  function pick(g) {
    const here = g.lastOut || GTK.world.start;
    let total = 0;
    const cands = [];
    for (const s of GTK.wakeSpots) {
      if (s.when && !s.when(g)) continue;
      if (s.id === g.lastWake && GTK.wakeSpots.length > 1) continue;
      let w = s.weight || 1;
      if (s.scene === g.scene && g.scene !== 'out') w += 3;
      if (s.near && U.dist(here.x, here.y, s.near.x, s.near.y) < s.near.r) w += 2;
      cands.push({ s, w }); total += w;
    }
    let r = Math.random() * total;
    for (const c of cands) { r -= c.w; if (r <= 0) return c.s; }
    return cands[cands.length - 1].s;
  }

  // Apply a wake spot: move the player, leave vomit, show the story.
  function run(g, lost, spotId) {
    const s = spotId ? GTK.wakeSpots.find(x => x.id === spotId) : pick(g);
    g.lastWake = s.id;
    g.stats.wakeSpots = g.stats.wakeSpots || {};
    g.stats.wakeSpots[s.id] = (g.stats.wakeSpots[s.id] || 0) + 1;
    g.changeScene(s.scene, s.x || 0, s.y || 0);
    if (s.place) s.place(g);
    g.player.vehicle = null;
    if (s.vomit || Math.random() < 0.3) g.vomits.push({ scene: s.scene, x: g.player.x + 6, y: g.player.y + 4 });
    if (s.apply) s.apply(g);
    const lines = typeof s.lines === 'function' ? s.lines(g, lost) : s.lines;
    if (s.noPockets) {
      g.openDialog('Sinä', lines, () => { if (s.after) s.after(g); });
      return s;
    }
    const lossLine = lost > 0
      ? 'Taskut on käyty läpi. ' + lost + ' € puuttuu. Ei hätää, joku tarvitsi sitä selvästi enemmän.'
      : 'Taskut on käyty läpi. Löytyi tyhjää. Joku on pettynyt.';
    g.openDialog('Sinä', lines.concat([lossLine, 'Krapula on takaisin. Promillet putosivat. Päässä soi jukeboksi.']), () => { if (s.after) s.after(g); });
    return s;
  }

  return { pick, run };
})();
