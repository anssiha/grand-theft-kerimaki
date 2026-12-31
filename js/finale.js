'use strict';

// The end of the search: Kimmo sleeps in Taisto's boat at the end of the pier
// behind the museum. He is hidden (scene 'hidden') until the player has the
// "vene" clue; `sync` flips that, also after loading a save.
GTK.finale = (function () {
  const W = GTK.world;

  function sync(g) {
    const k = g.npcs.find(n => n.id === 'kimmo');
    if (!k) return;
    k.scene = GTK.clues.knowsKimmo(g) ? 'out' : 'hidden';
  }

  // Where the objective arrow points once Kimmo is known to be at the pier.
  const target = () => ({ x: W.pier.x + W.pier.w - 8, y: W.pier.y + 12 });

  const pikeText = {
    returned: 'Hauki palasi museoon, ja Taisto itki ilosta. Se oli ensimmäinen kerta, kun museoon tuotiin jotain sisään.',
    released: 'Hauki sai vapautensa. Se kellui järvellä kuin kunniavieras, ja Taisto itki rannalla. Hauki ei uponnut. Se ei ole koskaan upponut.',
    kept: 'Hauki jäi Kimmolle. Se on nyt hänen sohvallaan, ja Kimmo sanoo sen olevan hänen toiseksi paras ystävänsä.',
  };

  // The text under the ending title, put together from what the player did.
  function endingText(g, pike) {
    const parts = ['Kimmo löytyi: pyyhe päällä, soutuveneessä, täytetty hauki kainalossa.'];
    parts.push(g.q.paketti === 6
      ? 'Pokkari odotti rannassa. Hän ei ollut vihainen vaan liikuttunut, ja halasi Kimmoa niin, että luut naksuivat.'
      : 'Pokkari odotti laiturin päässä rystyset valkoisina. Kimmo hyppäsi järveen ja ui Savonlinnaan.');
    parts.push(pikeText[pike]);
    const extra = [];
    if (g.q.hammas >= 3) extra.push('Sepi hymyili kultahampaallaan rannalla');
    if (g.q.kukat >= 4) extra.push('Matti ja Pirkko seisoivat käsi kädessä (melkein)');
    if (g.q.uimahousut >= 3) extra.push('Uolevi oli uimahousuissa, jotka haisivat yhä');
    if (g.q.opa >= 3) extra.push('Opa seisoi autonsa vieressä, joka haisi kananmunalle');
    if (g.flags.kaappi) extra.push('Kimmo huomasi kansion kadonneen ja sanoi vain: "No niin"');
    if (g.q.pokkari >= 3) extra.push('Pokkari seisoi etunenässä kahvitermos kädessä, silmät kosteina');
    if (g.q.murha >= 3) extra.push('Taisto nukkui laiturilla, haarukka kädessä');
    if (extra.length) parts.push('Rannalle oli kerääntynyt koko kylä: ' + extra.join('. ') + '.');
    parts.push('Kimmo kysyi vielä: "Mikä sun nimi oli?"');
    return parts.join(' ');
  }

  // Asks what to do with the pike, then ends the game.
  function chooseAndWin(g) {
    const opts = [
      { label: 'Vie hauki takaisin museoon', key: 'returned' },
      { label: 'Vapauta hauki järveen, kuten lupasit', key: 'released' },
      { label: 'Anna Kimmon pitää hauki', key: 'kept' },
    ];
    g.openMenu({
      title: 'Mitä haukelle tehdään?',
      options: opts.map(o => ({ label: o.label })),
      onPick(i) {
        if (i < 0) { chooseAndWin(g); return; }
        const pike = opts[i].key;
        g.flags.pike = pike;
        g.endTagOverride = endingText(g, pike);
        g.win('kimmo');
      },
    });
  }

  return { sync, target, chooseAndWin, endingText };
})();
