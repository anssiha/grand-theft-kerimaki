'use strict';

// Village media, both built from what the player has actually done:
//  - Radio Kerimäki: a short bulletin appears at the bottom of the screen every minute or two.
//  - Puruvesi, the local paper: a morning edition after each night, and on request
//    (phone menu, or buy a copy at Sairasen kauppa).
// Everything is data: add an entry to `radioRules` or `paperRules`.
GTK.news = (function () {
  const U = GTK.util, C = GTK.config;
  const hourOf = (g) => Math.floor((g.min / 60) % 24);
  const raining = (g) => GTK.clock && GTK.clock.raining(g);
  const s = (g, k) => (g.stats[k] || 0);

  // ---- Radio ------------------------------------------------------------------
  // w: weight, once: only the first time it is eligible (default true)
  const radioRules = [
    { id: 'smell', w: 6, once: false, when: (g) => g.smelly, text: 'Terveysviranomaiset tiedottavat: Kerimäen keskustassa liikkuu haju. Lähde on selvitetty. Lähde liikkuu itse.' },
    { id: 'wash', w: 4, when: (g) => g.stats.washed > 0, text: 'Kirkkorannan uimamestari Uolevi kiittää: vesi on edelleen kirkasta. Hän ei kommentoi, miksi.' },
    { id: 'rain', w: 4, once: false, when: (g) => raining(g), text: 'Sää: sataa. Huomenna sataa myös, jos arvailu sallitaan. Kalat ovat tyytyväisiä, muut eivät.' },
    { id: 'sun', w: 2, once: false, when: (g) => !raining(g) && hourOf(g) >= 8 && hourOf(g) < 20, text: 'Sää: poutaa. Puruveden pinta on tyyni, mikä on kalojen mielestä tylsää.' },
    { id: 'close', w: 8, when: (g) => hourOf(g) === 1 || hourOf(g) === 0, text: 'Kerihovi sulkeutuu kello kaksi. Pesonen muistuttaa: tämä ei ole ehdotus.' },
    { id: 'night', w: 3, when: (g) => hourOf(g) >= 22 || hourOf(g) < 4, text: 'Yöohjelmassa humppaa ja tuskaa. Soittopyyntöjä ei oteta, koska kukaan ei ole hereillä.' },
    { id: 'morning', w: 2, when: (g) => hourOf(g) >= 6 && hourOf(g) < 11, text: 'Huomenta Kerimäki. Muista juoda vettä ja olla kertomatta kenellekään, mitä eilen tapahtui.' },
    { id: 'heat', w: 9, once: false, when: (g) => g.heat > 20, text: 'Poliisi tiedottaa: Jari on liikkeellä ja hänellä on kiire. Kansalaisia kehotetaan olemaan kiinnostavia jossakin muualla.' },
    { id: 'crash', w: 7, when: (g) => g.flags.crashed > 0, text: 'Terveyskeskus kertoo: mopolla on taas ajettu seinään. Helmi on ottanut asian henkilökohtaisesti.' },
    { id: 'jail', w: 6, when: (g) => g.flags.jailed > 0, text: 'Poliisiaseman yö oli rauhallinen. Mauno nukkui pöydällä. Selli oli taas auki.' },
    { id: 'hare', w: 5, when: (g) => s(g, 'scared') >= 8, text: 'Jänisyhdistys ilmaisee huolensa: viime aikoina kylällä on juostu heidän perässään. Syyllisestä ei ole tietoa. Tai on.' },
    { id: 'roadkill', w: 8, when: (g) => s(g, 'roadkill') > 0, text: 'Surusanoma jäniskunnalle. Kyläläiset muistavat vainajaa hiljaa. Saab ei ollut osallisena. Tai oli, mutta ei ollut syyllinen.' },
    { id: 'fish', w: 5, when: (g) => s(g, 'fish') >= 3, text: 'Kalamarkkinat: Kosti ilmoittaa, että kalan hinta on noussut, koska joku onkii hänen reviirillään.' },
    { id: 'pike', w: 7, when: (g) => g.stats.pike > 0, text: 'Museossa kaikki hauet ovat tallella. Yksi ei, mutta se on eri asia.' },
    { id: 'boot', w: 4, when: (g) => g.stats.boots > 0, text: 'Jouhenjoesta on löydetty saapas. Löytötavaratoimisto on avoin keskiviikkoisin, ei muulloin.' },
    { id: 'opa', w: 9, when: (g) => g.q.opaHits > 0 && g.q.opa < 3, text: 'Kerihovin pihalla seisova Saab on saanut osansa omelettiaineksista. Poliisi etsii kanaa. Opa kiistää kaiken.' },
    { id: 'opadone', w: 3, when: (g) => g.q.opa >= 3, text: 'Opan auto on pesty. Pesu kesti kolme tuntia ja vaati kaksi ämpäriä, ei sormea. Kalavelka on yhä maksamatta.' },
    { id: 'tooth', w: 5, when: (g) => g.q.hammas === 1, text: 'Kadonnut: kultahammas, väriltään keltainen. Löytäjälle luvataan runsas palkkio, kuusi euroa, sekä Sepin ikuinen kiitollisuus.' },
    { id: 'flowers', w: 4, when: (g) => g.q.kukat === 1 || g.q.kukat === 2, text: 'Kukkakauppa ilmoittaa, ettei kukkia ole myyty. Joku kuitenkin poimii niitä. Kimppu on matkalla, tiedot salaisia.' },
    { id: 'trunks', w: 5, when: (g) => g.q.uimahousut === 1, text: 'Kirkkorannan uimamestari kertoo: uimahousut ovat joessa. Hän ei itse käy hakemassa, koska se on joki.' },
    { id: 'murder', w: 6, when: (g) => g.q.murha === 1, text: 'Museossa tutkitaan hauen purentavammoja. Ahvenen kuolema on todettu luonnolliseksi. Hauen ei.' },
    { id: 'drunk', w: 6, when: (g) => g.promille > 2, text: 'Tilastokeskus: alkoholin kulutus Kerimäellä on tänään ennätyksellistä. Selitystä ei tarvita, ilmeisesti.' },
    { id: 'clues', w: 4, when: (g) => GTK.clues.count(g) >= 3, text: 'Kysytty: missä on suntio Rami? Kyläläiset eivät tiedä, mutta kaikki ovat nähneet hänet. Se on tavallista.' },
    { id: 'rami', w: 8, when: (g) => GTK.clues.knowsRami(g), text: 'Nuotiosaaren suunnalta kuuluu huutoa, jossa on sana "sinappi". Kalamiehet ovat tehneet ilmoituksen. Selitys on saaressa.' },
    { id: 'phone', w: 3, when: (g) => (g.q.calls || 0) >= 2, text: 'Teleoperaattori: matkapuhelinverkko kuuluu Kerimäellä hyvin kaikkialla paitsi saunassa. Reijo sanoo, että se on ominaisuus.' },
    { id: 'flat', w: 6, when: (g) => g.clock < 240 && g.flags.dressed, text: 'Suntio on ilmoitettu kadonneeksi. Poliisi ei ole huolissaan. Ilmoituksen teki Pappi, kahdesti.' },
    { id: 'naked', w: 5, when: (g) => !g.flags.dressed, text: 'Poliisi muistuttaa: alasti ei saa poistua pukukopista. Se on enemmän suositus kuin laki, mutta naapuri on soittanut.' },
    { id: 'filler1', w: 1, once: false, when: () => true, text: 'Kerimäki, maailman suurin puinen kirkko. Edelleen. Kukaan ei ole yrittänyt isompaa.' },
    { id: 'filler2', w: 1, once: false, when: () => true, text: 'Kuntaliitosta: päätöstä lykätään. Syy: kukaan ei muista, mistä oli kysymys.' },
    { id: 'filler3', w: 1, once: false, when: () => true, text: 'Seuraavaksi musiikkia: Kerimäen Kaiho, humppaversio. Ja sitten sama uudestaan, kun kukaan ei valittanut.' },
    { id: 'filler4', w: 1, once: false, when: () => true, text: 'Puruvesi-lehti kertoo, että tämän päivän lehti on jo myyty loppuun. Sitä ei painettu.' },
  ];

  function nextBulletin(g) {
    g.flags.radioSeen = g.flags.radioSeen || {};
    const pool = radioRules.filter((r) => { let ok = false; try { ok = r.when(g); } catch (e) { ok = false; } return ok && !(r.once !== false && g.flags.radioSeen[r.id]); });
    if (!pool.length) return null;
    const total = pool.reduce((a, r) => a + r.w, 0);
    let x = Math.random() * total;
    for (const r of pool) { x -= r.w; if (x <= 0) return r; }
    return pool[0];
  }

  function radioUpdate(g, dt) {
    // The bulletin is only drawn while playing; keep it alive meanwhile so a dialogue does not swallow it.
    if (g.state !== 'play') { if (g.radioMsg) g.radioUntil += dt; return; }
    g.radioT = (g.radioT === undefined ? 40 : g.radioT) - dt;
    if (g.radioMsg && g.clock > g.radioUntil) g.radioMsg = null;
    if (g.radioT > 0) return;
    g.radioT = 70 + Math.random() * 50;
    const r = nextBulletin(g);
    if (!r) return;
    g.flags.radioSeen[r.id] = true;
    g.radioMsg = r.text; g.radioUntil = g.clock + 9; g.radioN = (g.radioN || 0) + 1;
  }

  // ---- Puruvesi, the paper ----------------------------------------------------
  const delta = (g, k) => s(g, k) - ((g.flags.paperSnap || {})[k] || 0);
  const snapKeys = ['hits', 'bumps', 'drinks', 'scared', 'roadkill', 'fish', 'bottles', 'earned', 'boots', 'pike', 'maxPromille'];
  const snap = (g) => { const o = {}; snapKeys.forEach((k) => { o[k] = s(g, k); }); o.clues = GTK.clues.count(g); o.opaHits = g.q.opaHits || 0; o.crashed = g.flags.crashed || 0; o.blackouts = g.flags.blackouts || 0; o.jailed = g.flags.jailed || 0; return o; };
  const was = (g, k) => (g.flags.paperSnap || {})[k] || 0;

  // pri: higher wins the headline. text(g) returns [headline, body]
  const paperRules = [
    { pri: 101, when: (g) => g.day === 1 && GTK.clues.count(g) === 0 && !g.flags.dressed, t: () => ['KRIISI KERIMÄELLÄ! SUNTIO RAMI KATEISSA', 'Maailman suurin puukirkko on auki, mutta häitä ei kuulu. Bestmania ei ole tavoitettu kommentoimaan. Morsian Hilla kertoo, ettei hän ole huolissaan. Kukaan ei usko häntä.'] },
    { pri: 100, when: (g) => GTK.clues.knowsRami(g), t: () => ['RAMI LÖYTYY? SAARELTA KUULUU HUUTOA', 'Silminnäkijät kertovat soutuveneestä, hauesta ja pyyhkeestä. Poliisi ei kommentoi, koska ei tiedä.'] },
    { pri: 88, when: (g) => (g.flags.blackouts || 0) > was(g, 'blackouts'), t: () => ['SÄHKÖT KATKESIVAT: KYLÄ PIMEÄNÄ ILLAN AJAN', 'Sähköyhtiö syyttää oravaa. Orava ei kommentoi. Pesonen sanoo, että olut oli joka tapauksessa lämmintä.'] },
    { pri: 90, when: (g) => (g.flags.crashed || 0) > was(g, 'crashed'), t: () => ['MOPOLLA SEINÄÄN: "SE OLI SEINÄN VIKA"', 'Terveyskeskus on tottunut. Helmi pyytää kuljettajia ottamaan huomioon, että seinät eivät väisty.'] },
    { pri: 85, when: (g) => (g.flags.jailed || 0) > was(g, 'jailed'), t: () => ['PUTKA TÄYNNÄ: YKSI VIERAS', 'Mauno kertoo, että yö oli rauhallinen. Vieras nukkui, Mauno nukkui. Selli oli taas auki, kuten aina.'] },
    { pri: 80, when: (g) => delta(g, 'roadkill') > 0, t: (g) => ['SURU-UUTISIA JÄNISKUNNALLE', 'Kerimäen jänisyhdistys pitää vainajan muistoa hiljaa. Auto oli tuntematon' + (g.q.opa >= 1 ? ', mutta ei Opan' : '') + '. Silminnäkijät puhuvat "hyvin nopeasta aamusta".'] },
    { pri: 75, when: (g) => (g.q.opaHits || 0) > was(g, 'opaHits'), t: (g) => ['MUNALLA MOLEMMILLE PUOLILLE: SAAB ON KUIN OMELETTI', 'Opan Saab on saanut ' + g.q.opaHits + ' osumaa. Poliisi etsii kanaa. Opa epäilee naapuria. Kosti ei kommentoi, mutta hymyilee.'] },
    { pri: 70, when: (g) => delta(g, 'hits') >= 3, t: (g) => ['KYLÄLÄISIÄ KOLHITTU: ' + delta(g, 'hits') + ' YHDESSÄ PÄIVÄSSÄ', 'Poliisi epäilee yksittäistä liikennöitsijää. Silminnäkijöiden mukaan syyllinen "haisi kahvilta ja huonoilta päätöksiltä".'] },
    { pri: 65, when: (g) => g.smelly, t: () => ['KESKUSTAAN LEVINNYT HAJU: LÄHDE LIIKKUU', 'Jouhenjoen suunnalta tulee haju, joka liikkuu itsenäisesti. Kirkkoranta on ilmainen. Haju ei ole.'] },
    { pri: 60, when: (g) => delta(g, 'fish') >= 2, t: (g) => ['KALASAALIS KASVAA: ' + delta(g, 'fish') + ' KALAA YHDESSÄ PÄIVÄSSÄ', 'Kosti on ilahtunut. Kalat eivät. Kosti myy edelleen "hyvin tuoretta kalaa", mikä on hänen mukaansa totta.'] },
    { pri: 55, when: (g) => delta(g, 'scared') >= 5, t: () => ['JÄNIKSET JUOKSEVAT: SYYTÄ EI TIEDETÄ', 'Eläinsuojeluyhdistys kysyy: kuka juoksee metsässä ja huutaa? Vastaus on kylällä tiedossa.'] },
    { pri: 50, when: (g) => g.q.murha >= 3, t: () => ['HAUKI-MURHA RATKAISTU: TEKIJÄ UNISSAKÄVELIJÄ', 'Taisto kiistää kaiken, mutta nukkuu museon ovella haarukka kädessä. Hammasjäljet vastaavat.'] },
    { pri: 48, when: (g) => g.q.hammas >= 3, t: () => ['SEPIN KULTAHAMMAS LÖYTYI: "ELÄMÄ ON TAAS ELÄMÄÄ"', 'Hammas löytyi kylältä. Palkkio maksettu: kuusi euroa. Sepi hymyilee, ja hymy kiiltää.'] },
    { pri: 46, when: (g) => g.q.kukat >= 3, t: () => ['KUKKIA PIRKOLLE: "TUNTEMATON IHAILIJA"', 'Pirkko tietää, kuka. Matti ei tiedä, että Pirkko tietää. Kaikki muut tietävät molemmat.'] },
    { pri: 45, when: (g) => g.q.uimahousut >= 3, t: () => ['UOLEVIN UIMAHOUSUT LÖYTYIVÄT JOESTA', 'Löytäjä on tuntematon, mutta haisee. Uimamestari ei tutki asiaa tämän pidemmälle.'] },
    { pri: 40, when: (g) => delta(g, 'drinks') >= 8, t: (g) => ['KULUTUSENNÄTYS: ' + delta(g, 'drinks') + ' JUOMAA YHDESSÄ PÄIVÄSSÄ', 'Pesonen ei kommentoi, koska kirjaa vain. Tilastokeskus pitää lukua "outona mutta uskottavana".'] },
    { pri: 35, when: (g) => g.stats.maxPromille > 2.5, t: () => ['KERIMÄKI HUMALASSA: KUKAAN EI MUISTA MITÄÄN', 'Silminnäkijät eivät kerro mitään. Tai kertovat, mutta toistavat itseään.'] },
    { pri: 30, when: (g) => GTK.clues.count(g) >= 6, t: () => ['KYSELIJÄ KYLÄLLÄ: ETSITÄÄN RAMIA', 'Kyläläiset kertovat nähneensä "pitkän, hymyilevän miehen pyyhkeessä". Poliisi ei ole nähnyt ketään, mutta on kuullut kaikesta.'] },
    { pri: 25, when: (g) => g.flags.dressed && g.day === 1, t: () => ['ALASTON MIES KÄVELI KYLÄLLÄ: "NAAPURI SOITTI"', 'Naapurin mukaan mies kulki ulos pukukopista kengät jalassa mutta housut kädessä. Asia on käsitelty.'] },
    { pri: 20, when: (g) => raining(g), t: () => ['SADE JATKUU KERIMÄELLÄ', 'Viikon sääennuste: sadetta, sumua, kalan hajua. Sateenvarjoja saa Sairasen kaupasta, mutta niitä ei ole.'] },
    { pri: 0, when: () => true, t: () => [U.pick(['RAUHALLINEN YÖ KERIMÄELLÄ: KALA NOUSI PINTAAN, EI KUKAAN MUU', 'KUNTALIITOSKESKUSTELU JATKUU: PÄÄTÖSTÄ EI TEHTY', 'KIRKKO SEISOO EDELLEEN: "SE ON ISO"', 'UUTISTYHJIÖ: KIRJOITETTU YHDEN KALAN HISTORIA']), 'Toimitus pahoittelee, ettei tapahtunut mitään. Tämä on kylän suurin uutinen kuukauteen.'] },
  ];

  const classifieds = [
    'MYYDÄÄN: Saab 1991, ongelmaton. Munat eivät kuulu kauppaan. Puh. Opa.',
    'LÖYTYNYT: kolmas saapas. Toinen sama. Kysy Jouhenjoelta.',
    'ETSITÄÄN: kukkia (ei hautausmaalta). Palkkio. Matti.',
    'OSTETAAN: sinappia. Mieluiten nyt. Kysy Tuulalta.',
    'VUOKRATAAN: uimapuku, käytetty kerran. Puh. Uolevi. Ei kysymyksiä.',
    'MYYDÄÄN: tikkataulu, hieman vinossa. Erkko ei halua puhua asiasta.',
    'HUOM: Kirkkoranta on ilmainen. Jouhenjoki ei ole uimapaikka. Sillä on mielipiteitä.',
  ];
  const horoscopes = [
    'Oinas: tänään kannattaa välttää tuttavia. Etenkin pitkiä ja hymyileviä.',
    'Kala: oma päivä. Ei tosin kenellekään, mutta se on silti sinun.',
    'Kaksoset: sinun pitäisi olla kahdessa paikassa. Olet kolmannessa.',
    'Neitsyt: älä avaa pakettia. Se kolisee.',
    'Skorpioni: jääkaappi tietää enemmän kuin sinä.',
    'Vaaka: tasapaino on tärkeää. Paitsi laiturilla.',
  ];

  function generate(g) {
    const hits = paperRules.filter((r) => { try { return r.when(g); } catch (e) { return false; } }).sort((a, b) => b.pri - a.pri);
    const head = hits[0].t(g);
    const items = hits.slice(1, 4).filter((r) => r.pri > 0).map((r) => r.t(g));
    const rain = raining(g);
    let h = '<div class="paperHead"><span>PURUVESI</span><small>Kerimäen sanomalehti · päivä ' + g.day + ' · kello ' + GTK.clock.hhmm(g) + ' · hinta: MobilePay-heitto</small></div>';
    h += '<h3 class="big">' + head[0] + '</h3><p>' + head[1] + '</p>';
    items.forEach((t) => { h += '<h4>' + t[0] + '</h4><p>' + t[1] + '</p>'; });
    h += '<div class="paperBox"><b>Sää:</b> ' + (rain ? 'sateista, jopa sadetta' : 'poutaa tai ei') + '. <b>Horoskooppi:</b> ' + horoscopes[g.day % horoscopes.length] + '</div>';
    h += '<div class="paperBox small"><b>Pikku-ilmoituksia:</b><br>' + classifieds[(g.day * 3) % classifieds.length] + '<br>' + classifieds[(g.day * 3 + 2) % classifieds.length] + '</div>';
    return h;
  }

  // Morning edition: store it and mark the day's snapshot.
  function deliver(g) {
    g.flags.paper = generate(g);
    g.flags.paperDay = g.day;
    g.flags.paperSnap = snap(g);
    g.paperShow = true;
  }

  function read(g) {
    if (!g.flags.paper) { g.flags.paper = generate(g); g.flags.paperSnap = snap(g); g.flags.paperDay = g.day; }
    GTK.journal.openHtml('PURUVESI', g.flags.paper, 'paper');
  }

  function update(g, dt) {
    if (!enabled.on) return;
    radioUpdate(g, dt);
    if (g.state === 'play' && g.pendingPaper && !g.dlg) { g.pendingPaper = false; deliver(g); read(g); g.paperShow = false; }
  }

  const enabled = { on: true };
  return { enabled, update, deliver, read, generate, nextBulletin, radioRules, paperRules };
})();
