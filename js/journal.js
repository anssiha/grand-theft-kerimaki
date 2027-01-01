'use strict';

// The journal (key J) and the choice menu.
//
// Journal: shows the goal, the next lead and the timeline of last night with
// every clue found so far (unfound ones show a small hint), plus the favours
// that are currently open. It pauses the game while it is open.
//
// Menu: g.openMenu({ title, options: [{ label, note }], onPick(i) }) shows a
// list the player can pick from with up/down + E (or by tapping). The last
// option should be a "cancel" choice; Esc/J also cancels (onPick(-1)).
GTK.journal = (function () {
  const g = GTK.game.state;
  const C = GTK.clues;
  const input = GTK.input;
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s).replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));

  // ---- Help: one list of controls, shared by the title screen and the pause menu --------
  const KEYS = [
    ['WASD / nuolet', 'liiku, ajoneuvossa kaasu ja ohjaus'],
    ['Shift', 'juokse'],
    ['E / väli', 'puhu, nouse ja poistu ajoneuvosta, jatka'],
    ['J', 'muistikirja: vihjeet ja palvelukset'],
    ['K', 'kartta käymistäsi paikoista'],
    ['P', 'puhelin: soita, lehti, radio, taksi'],
    ['Tab', 'vaihda ruudun nuolen kohde'],
    ['Esc', 'valikko: tallenna, ohjeet, alusta'],
    ['M', 'äänet pois ja päälle'],
  ];
  const TOUCH = [
    ['Peukalo ruudulla', 'liiku'],
    ['Tatti ääriasentoon', 'juokse'],
    ['E', 'puhu, nouse, poistu, jatka'],
    ['📓', 'muistikirja: vihjeet ja palvelukset'],
    ['🗺', 'kartta käymistäsi paikoista'],
    ['📱', 'puhelin: soita, lehti, radio, taksi'],
    ['➤', 'vaihda ruudun nuolen kohde'],
    ['☰', 'valikko: tallenna, ohjeet, alusta'],
  ];
  const isTouch = () => !!(GTK.touch && GTK.touch.isOn());
  const helpRows = (touch) => (touch === undefined ? isTouch() : touch) ? TOUCH : KEYS;
  const helpList = (touch) => helpRows(touch).map(([k, d]) => '<li><b>' + esc(k) + '</b> ' + esc(d) + '</li>').join('');
  function openHelp() {
    openHtml('OHJEET',
      '<ul class="helpKeys">' + helpList() + '</ul>' +
      '<p><b>Tavoite.</b> Etsi suntio Rami, jolla on kirkon avaimet. Puhu kyläläisille ja tutki epäilyttävät paikat. Löydetyt vihjeet kertyvät muistikirjaan.</p>' +
      '<p><b>Raha.</b> Palauta pulloja K-marketin koneeseen, tee palveluksia kyläläisille tai kalasta.</p>' +
      '<p><b>Humala.</b> Yli yhden promillen maailma alkaa kallistua. Selviät nukkumalla (sänky, punkka tai katsomon alla) tai soittamalla taksin, kun on rahaa.</p>' +
      '<p><b>Tallennus.</b> Peli tallentuu itsestään. Otsikkoruudusta voi jatkaa tallennuksesta.</p>');
  }

  // ---- Open favours -----------------------------------------------------------
  function openFavours() {
    const q = g.q, out = [];
    const stops = { 1: 'Ilpolle (koulu)', 2: 'Pappille (kirkko)', 3: 'Railille (stadion)', 4: 'Matille (Wanha Koira)', 5: 'Pokkarille (Europub)' };
    if (q.paketti >= 1 && q.paketti <= 5) out.push('Kiertävä paketti: vie se ' + stops[q.paketti] + '.');
    if (q.vene === 1) {
      const B = GTK.boat;
      out.push('Taisto: korjaa vanha vene laiturin päässä (' + (B ? B.have(g).length : 0) + '/3: airot, tulppa, terva) ja souda Nuotiosaareen.');
    }
    if (q.vene === 2) out.push('Souda veneellä Nuotiosaareen. Rami on siellä.');
    if (q.rehtori === 1) out.push('Ijäs: pyyhi liitutaulu koulussa.');
    if (q.rehtori === 2) out.push('Ijäs: kerro, että taulu on puhdas.');
    if (q.kello === 1) out.push('Pappi: soita kirkonkelloja.');
    if (q.kello === 2) out.push('Pappi: kerro, että kellot soivat.');
    if (q.velka === 1) out.push('Pirkko: peri 3 € Matilta.');
    if (q.velka === 2) out.push('Pirkko: vie Matin kolikot hänelle.');
    if (q.kissa === 1) out.push('Raili: etsi Mauri-kissa stadionin pohjoispuolelta.');
    if (q.kissa === 2) out.push('Raili: vie Mauri hänelle.');
    if (q.kalja === 1) out.push('Matti: juo kaksi olutta hänen kanssaan (' + Math.max(0, g.stats.drinks - q.kaljaBase) + '/2).');
    if (GTK.sidequests) GTK.sidequests.open(g).forEach(t => out.push(t));
    return out;
  }

  // ---- Journal ------------------------------------------------------------------
  function render() {
    const n = C.count(g);
    const lead = C.nextLead(g);
    let goal;
    if (C.knowsRami(g)) goal = 'Rami on Nuotiosaaressa. Hanki veneen osat (airot, tulppa, terva), korjaa Taiston vanha vene museon takana olevan laiturin päässä ja souda sinne.';
    else if (lead) goal = 'Seuraava johtolanka: ' + lead.text + '.';
    else goal = 'Ei uusia johtolankoja juuri nyt. Puhu kyläläisille uudestaan, tee palveluksia ja kokeile uusia paikkoja.';
    let html = '<p class="jGoal"><b>Tavoite:</b> löydä Rami ja avaa kirkko. Vihjeitä ' + n + '/' + C.total + '.</p>';
    html += '<p class="jLead">' + esc(goal) + '</p>';
    html += '<h3>Viime yö</h3><ol class="jClues">';
    // Timeline order, found and unfound mixed, so the gaps are visible.
    C.list.forEach((c) => {
      if (C.has(g, c.id)) {
        html += '<li class="found"><b>' + esc(c.time) + ' · ' + esc(c.place) + ' · ' + esc(c.title) + '</b><span>' + esc(c.text) + '</span></li>';
      } else {
        html += '<li class="lost"><b>??:?? · ???</b><span>' + esc(c.hint) + '</span></li>';
      }
    });
    html += '</ol>';
    const fav = openFavours();
    html += '<h3>Palvelukset</h3>';
    html += fav.length ? '<ul class="jFav">' + fav.map(t => '<li>' + esc(t) + '</li>').join('') + '</ul>' : '<p class="jLead">Ei avoimia palveluksia. Kysy kyläläisiltä, tarvitseeko joku apua.</p>';
    $('jBody').innerHTML = html;
  }

  // Shows arbitrary HTML in the journal overlay (used for the newspaper).
  function openHtml(title, html, cls) {
    g.stateBefore = g.state;
    g.state = 'journal';
    $('jTitle').textContent = title;
    $('jBody').innerHTML = html;
    $('jBody').scrollTop = 0;
    $('journal').classList.toggle('paper', cls === 'paper');
    $('journal').classList.toggle('map', cls === 'map');
    $('journal').hidden = false;
  }

  function open() {
    g.stateBefore = g.state;
    g.state = 'journal';
    render();
    $('jBody').scrollTop = 0;
    $('journal').hidden = false;
  }
  function close() {
    $('journal').hidden = true; $('journal').classList.remove('paper'); $('journal').classList.remove('map'); $('jTitle').textContent = 'MUISTIKIRJA';
    g.state = 'play';
  }

  function update(dt) {
    if (input.consume('journal') || input.consume('menu') || input.consume('map') || input.consume('act')) { close(); return; }
    const dy = (input.held('down') ? 1 : 0) - (input.held('up') ? 1 : 0);
    if (dy) $('jBody').scrollTop += dy * dt * 260;
  }

  // ---- Menu ---------------------------------------------------------------------
  const menu = { spec: null, sel: 0 };

  function paintMenu() {
    const list = $('menuList');
    list.innerHTML = '';
    menu.spec.options.forEach((o, i) => {
      const li = document.createElement('li');
      li.className = i === menu.sel ? 'sel' : '';
      li.innerHTML = '<span>' + esc(o.label) + '</span>' + (o.note ? '<em>' + esc(o.note) + '</em>' : '');
      li.addEventListener('pointerdown', (e) => { e.preventDefault(); e.stopPropagation(); menu.sel = i; paintMenu(); input.tap('act'); });
      list.appendChild(li);
    });
  }

  function openMenu(spec) {
    menu.spec = spec; menu.sel = 0;
    g.state = 'menu';
    $('menuTitle').textContent = spec.title || '';
    $('menuHint').textContent = isTouch()
      ? (spec.required ? 'Napauta valintaa' : 'Napauta valintaa · 📓 peruuta')
      : (spec.required ? '↑↓ valitse · [E] ok' : '↑↓ valitse · [E] ok · [J] tai [Esc] peruuta');
    paintMenu();
    $('menu').hidden = false;
  }

  function pick(i) {
    const spec = menu.spec;
    menu.spec = null;
    $('menu').hidden = true;
    g.state = 'play';
    if (spec && spec.onPick) spec.onPick(i);
  }

  function menuUpdate() {
    const n = menu.spec.options.length;
    if (input.consume('up')) { menu.sel = (menu.sel + n - 1) % n; paintMenu(); }
    if (input.consume('down')) { menu.sel = (menu.sel + 1) % n; paintMenu(); }
    if (input.consume('journal') || input.consume('menu')) { pick(-1); return; }
    if (input.consume('act')) pick(menu.sel);
  }

  g.openMenu = openMenu;

  // The title screen lists the same controls (touch.js swaps in the touch list when needed).
  const tc = document.getElementById('titleControls');
  if (tc) tc.innerHTML = helpList(false);

  return { openHtml, openHelp, helpList, open, close, update, render, openMenu, menuUpdate, openFavours };
})();
