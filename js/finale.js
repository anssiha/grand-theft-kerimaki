'use strict';

// The end of the search: Rami sits by the old campfire on Nuotiosaari, which only a boat
// reaches (see boat.js). He is hidden (scene 'hidden') until the player has the "vene" clue;
// `sync` flips that, starts the boat repair task, and also runs after loading a save.
GTK.finale = (function () {
  const W = GTK.world;

  function sync(g) {
    const k = g.npcs.find(n => n.id === 'rami');
    if (!k) return;
    const known = GTK.clues.knowsRami(g);
    k.scene = known ? 'out' : 'hidden';
    if (known && !g.q.vene) g.q.vene = 1;
  }

  // Where the objective arrow points once Rami's whereabouts are known (the next boat step).
  const target = (g) => (GTK.boat ? GTK.boat.objective(g) : null);

  const pikeText = {
    returned: 'Hauki palasi museoon, ja Taisto itki ilosta. Se oli ensimmäinen kerta, kun museoon tuotiin jotain sisään.',
    released: 'Hauki sai vapautensa. Se kellui järvellä kuin kunniavieras, ja Taisto itki rannalla. Hauki ei uponnut. Se ei ole koskaan upponut.',
    kept: 'Hauki jäi Ramille. Se on nyt sakastin nurkassa, ja Rami sanoo sen olevan hänen toiseksi paras ystävänsä. Ensimmäinen on avainnippu.',
  };

  // The text under the ending title, put together from what the player did.
  function endingText(g, pike) {
    const parts = ['Rami löytyi Nuotiosaaresta: pyyhe päällä, nuotion ääressä, täytetty hauki kainalossa. Olit jättänyt hänet sinne, kun lähdit hakemaan sinappia. Vihkisormukset löytyivät hauen kurkusta. Souditte yhdessä takaisin.'];
    parts.push('Pokkari odotti laiturilla. Hän ei sanonut mitään, mutta silmät olivat kosteat. Kasetti oli yhä turvassa.');
    parts.push(g.flags.weddingSlipped
      ? 'Sormukset olivat perillä ja kellot soivat. Hilla oli ehtinyt lähteä kotiin itkemään, joten häät pidettiin vasta seuraavana päivänä. Hän antoi anteeksi. Melkein.'
      : 'Kellot soivat, ja häät alkoivat vain muutaman tunnin myöhässä. Sormukset tuoksuivat hauelta. Pappi kutsui sitä vertauskuvaksi.');
    if (g.flags.ringsLie) parts.push('Hilla sai kuulla valheestasi hääpuheessa. Sinä pidit sen puheen.');
    else if (g.flags.ringsTold) parts.push('Hilla oli ehtinyt laskea kymmeneen neljäsataa kertaa.');
    parts.push(pikeText[pike]);
    const extra = [];
    if (g.q.hammas >= 3) extra.push('Sepi hymyili kultahampaallaan rannalla');
    if (g.q.kukat >= 4) extra.push('Matti ja Pirkko seisoivat käsi kädessä (melkein)');
    if (g.q.uimahousut >= 3) extra.push('Uolevi oli uimahousuissa, jotka haisivat yhä');
    if (g.q.opa >= 3) extra.push('Opa seisoi autonsa vieressä, joka haisi kananmunalle');
    if (g.flags.kaappi) extra.push('Rami kysyi, mitä hänen kansiostaan jäi mieleen. Sinä vastasit: "Sinappi."');
    if (g.q.pokkari >= 3) extra.push('Pokkari seisoi etunenässä kahvitermos kädessä, silmät kosteina');
    if (g.q.murha >= 3) extra.push('Taisto nukkui laiturilla, haarukka kädessä');
    if (extra.length) parts.push('Rannalle oli kerääntynyt koko kylä: ' + extra.join('. ') + '.');
    parts.push('Rami kysyi vielä: "Mikä siun nimi oli?"');
    return parts.join(' ');
  }

  // Asks what to do with the pike, then ends the game.
  function chooseAndWin(g) {
    const opts = [
      { label: 'Vie hauki takaisin museoon', key: 'returned' },
      { label: 'Vapauta hauki järveen, kuten lupasit', key: 'released' },
      { label: 'Anna Ramin pitää hauki', key: 'kept' },
    ];
    g.openMenu({
      title: 'Mitä haukelle tehdään?',
      options: opts.map(o => ({ label: o.label })),
      onPick(i) {
        if (i < 0) { chooseAndWin(g); return; }
        const pike = opts[i].key;
        g.flags.pike = pike;
        g.endTagOverride = endingText(g, pike);
        g.win('rami');
      },
    });
  }

  return { sync, target, chooseAndWin, endingText };
})();
