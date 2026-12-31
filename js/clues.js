'use strict';

// The search for Kimmo. Clues are facts about last night that villagers can
// tell you. Finding one stores it in g.clues (id -> order found) and it shows
// up in the journal (journal.js). Everything is data: add an entry to `list`.
//
//   id/title/text/hint  what the journal shows (hint is shown until found)
//   time/place          where it sits in the timeline of the night
//   main                part of the main path (the rest are side notes)
//   need                prerequisites: { of: [ids], n: how many of them }
//   lead                where to go next: { scene, npc, text }; with `avail(g)`
//                       it makes the objective arrow point at the right person
//   pri                 order in which leads are suggested (lower first)
//
// `find(g, id)` checks the prerequisites itself, so giver code can simply call
// it when the player talks to the right person.
GTK.clues = (function () {
  const list = [
    {
      id: 'pubi', main: true, time: '18:30', place: 'Europub', title: 'Europubin lasku',
      text: 'Pesosen kirjanpidon mukaan te tilasitte kaksi pitsaa ja yhdeksän olutta. Kimmo maksoi "myöhemmin" ja lupasi hoitaa Pokkarin asian.',
      hint: 'Pesonen kirjaa kaiken ylös. Melkein kaiken.',
      lead: { scene: 'europub', npc: 'pesonen', text: 'Kysy Pesoselta (Europub)' }, pri: 2,
      avail: (g) => !!g.flags.pubPass,
    },
    {
      id: 'tikka', main: true, time: '21:00', place: 'Europub', title: 'Tikkatappio',
      text: 'Kimmo voitti Erkon tikassa kolme kertaa putkeen. Erkko väittää, että taulu oli vinossa. Kimmo sanoi lähtevänsä "hakemaan jotain Pokkarilta".',
      hint: 'Erkko muistaa tappionsa täsmälleen.',
      lead: { scene: 'europub', npc: 'erkko', text: 'Kysy Erkolta (Europub)' }, pri: 3,
      avail: (g) => !!g.flags.pubPass,
    },
    {
      id: 'haaste', main: true, time: '23:30', place: 'Wanha Koira', title: 'Haaste',
      text: 'Viina-Aaro haastoi Kimmon varastamaan Pokkarin lapsuuden nallen. Kimmo sanoi "helppo nakki" ja lähti saman tien. Sinä lähdit perässä, koska kukaan ei kieltänyt.',
      hint: 'Joku Wanhassa Koirassa teki eilen ehdotuksen. Se oli huono ehdotus.',
      lead: { scene: 'koira', npc: 'aaro', text: 'Kysy Viina-Aarolta (Wanha Koira)' }, pri: 4,
      avail: (g) => !!g.flags.dressed,
    },
    {
      id: 'sauna', main: true, time: '02:00', place: 'Harjumaja', title: 'Saunayö',
      text: 'Reijon mukaan te olitte saunassa kahdestaan. Kimmo pakkasi jotain pakettiin ja lähti ennen aamua pyyhe päällä itään. Sinä menit "haukkaamaan happea" ja kaaduit muurahaiskekoon. Reijo kantoi sinut sieltä Kimmon kämpälle nukkumaan.',
      hint: 'Reijo oli saunassa. Hän näki, milloin Kimmo lähti.',
      lead: { scene: 'out', npc: 'reijo', text: 'Kysy Reijolta (Harjumaja)' }, pri: 1,
      avail: (g) => !!g.flags.dressed,
    },
    {
      id: 'pokkari', main: true, time: '03:30', place: 'Europubin ovi', title: 'Pokkarin raivo',
      text: 'Pokkari huusi, että Kimmo vei Nalle-Pekan ja juoksi järven suuntaan. Hän etsii Kimmoa edelleen. Kimmon ei kannata antaa löytyä hänelle ensin.',
      hint: 'Pokkari tietää, kuka vei nallen. Hänelle pitää vain antaa jotain takaisin.',
    },
    {
      id: 'taulu', time: '04:00', place: 'Koulu', title: 'Liitutaulun taiteilija',
      text: 'Ijäksen karikatyyrin koulun taululle piirsi Kimmo. Nurkassa on pieni signeeraus: "K". Ijäs ei tiedä sitä vielä.',
      hint: 'Liitutaulun piirros on tehty taidolla. Joku on allekirjoittanut sen.',
    },
    {
      id: 'ilpo', time: '04:30', place: 'Koulu', title: 'Ilpon vieras',
      text: 'Ilpo löysi Kimmon varastosta nukkumasta. Kimmo lupasi pitää suunsa kiinni, jos Ilpo ei kerro kenellekään. Ilpo kertoi juuri sinulle.',
      hint: 'Ilpo vartioi varastoaan. Hänellä saattoi olla yöllä vieras.',
      need: { of: ['sauna'], n: 1 },
    },
    {
      id: 'kirkko', main: true, time: '05:00', place: 'Kirkko', title: 'Kauko näki jotain',
      text: 'Kauko heräsi, kun pyyhkeeseen kääriytynyt mies istui viereen ja kysyi, voiko kalat herättää kirkonkelloilla. Sitten tämä lähti kohti rantaa.',
      hint: 'Kauko nukkuu kirkossa. Kuka tahansa voi istua hänen viereensä.',
      lead: { scene: 'kirkko', npc: 'kauko', text: 'Kysy Kaukolta (kirkko)' }, pri: 6,
      need: { of: ['sauna'], n: 1 },
      avail: (g) => g.clues && !!g.clues.sauna,
    },
    {
      id: 'nakit', main: true, time: '06:00', place: 'Nakkikioski', title: 'Kaksitoista nakkia',
      text: 'Kimmo osti Tuulalta kaksitoista nakkia kerralla ja kysyi, voiko kalaa syöttää nakilla. Tuula ei tiennyt. Hän myi silti.',
      hint: 'Tuula muistaa jokaisen, joka ostaa liikaa nakkeja.',
      lead: { scene: 'out', npc: 'tuula', text: 'Kysy Tuulalta (nakkikioski)' }, pri: 5,
      need: { of: ['sauna'], n: 1 },
      avail: (g) => g.clues && !!g.clues.sauna,
    },
    {
      id: 'hayka', main: true, time: '06:30', place: 'Pääkatu', title: 'Hauki kainalossa',
      text: 'Håykkä näki Kimmon kävelevän järvelle päin täytetty hauki kainalossa. Kimmo huusi: "Mie löysin sen!" Håykkä ei pysähtynyt, koska reitti oli kesken.',
      hint: 'Håykkä kertoo vain sen, minkä hän on itse nähnyt reitillään.',
      lead: { scene: 'out', npc: 'hayka', text: 'Etsi Håykkä (hän polkee pääkatua)' }, pri: 7,
      need: { of: ['sauna', 'pubi', 'tikka', 'haaste', 'pokkari', 'nakit', 'kirkko', 'ilpo', 'taulu'], n: 2 },
    },
    {
      id: 'vene', main: true, time: '07:00', place: 'Järvikalamuseo', title: 'Taiston vene',
      text: 'Taisto huomasi aamulla, että museon hauki ja hänen soutuveneensä olivat kadonneet. Sumussa joku souti hauki kainalossa Nuotiosaarta kohti. Saareen pääsee vain veneellä, ja Taiston vanha vene on uponnut laiturin päähän.',
      hint: 'Taisto huomaa asioita vasta, kun joku tulee kysymään oikeaa asiaa.',
      lead: { scene: 'kalamuseo', npc: 'taisto', text: 'Kysy Taistolta (Järvikalamuseo)' }, pri: 8,
      need: { of: ['nakit', 'hayka', 'pokkari', 'kirkko'], n: 2 },
      avail: (g) => ['nakit', 'hayka', 'pokkari', 'kirkko'].filter(k => g.clues && g.clues[k]).length >= 2,
    },
    {
      id: 'poliisi', time: '—', place: 'Poliisiasema', title: 'Poliisi ei tiedä',
      text: 'Mauno kertoo, ettei mitään Kimmoa ole ilmoitettu kadonneeksi. Hänen mielestään Kimmo on ihan hyvä siellä, missä on.',
      hint: 'Poliisi ei ole huolissaan. Poliisi ei ole koskaan huolissaan.',
    },
  ];

  const byId = {};
  list.forEach((c, i) => { c.order = i; byId[c.id] = c; });

  const has = (g, id) => !!(g.clues && g.clues[id]);
  const count = (g) => list.filter(c => has(g, c.id)).length;
  const mainCount = (g) => list.filter(c => c.main && has(g, c.id)).length;

  // Prerequisites met? (Side notes without `need` are always open.)
  function can(g, id) {
    const c = byId[id];
    if (!c) return false;
    if (!c.need) return true;
    return c.need.of.filter(k => has(g, k)).length >= c.need.n;
  }

  // Record a clue. Returns true only the first time (and only if allowed).
  // Flashbacks: a few lines of last night, shown (sepia) after a clue is found.
  const memory = {
    pubi: ['Europub, klo 18.30. Kimmo nojaa tiskiin: "Mie maksan myöhemmin." Pesonen kirjoittaa sen vihkoon yhdeksännen kerran.', 'Sinä sanot: "Ei se maksa." Kimmo vastaa: "Maksan sulle myöhemmin kans." Te kilistätte.'],
    tikka: ['Tikkataulu. Kimmo heittää silmät kiinni. Kolme kertaa kympin. Erkko katsoo taulua kuin se olisi pettänyt hänet.', 'Kimmo: "Taulu on vinossa." Erkko: "Ei oo." Kimmo: "Sitten se on mun käsi." Erkko ei vastaa.'],
    haaste: ['Wanha Koira. Aaro kallistaa tuoppiaan: "Lyön vetoa, ettet sie uskalla viedä Pokkarin nallea."', 'Kimmo nousee seisomaan, pyyhkii suunsa ja sanoo "helppo nakki". Sinä sanot "Kimmo, älä". Lause jää kesken.'],
    sauna: ['Harjumajan sauna. Kiuas sihisee, Reijo on lauteilla toinen jalka ylhäällä. Kimmo kantaa pakettia kuin vauvaa.', 'Kimmo: "Tää pitää viedä ennen aamua." Sinä: "Minne?" Kimmo: "Pois." Löylyä heitetään, aika katoaa.'],
    pokkari: ['Europubin ovi. Pokkari seisoo, kädet ristissä. Kimmo ojentaa nallen yhdellä kädellä, toisella vilkuttaa.', 'Pokkari ei sano mitään. Hänen alahuulensa tärisee. Kimmo juoksee. Sinä et.'],
    taulu: ['Koulu, yö. Kimmo piirtää liidulla taululle jotain, joka muistuttaa kalaa. Tai Ijästä.', 'Kimmo: "Taide on aina vähän vaarallista." Hän allekirjoittaa kulmaan "K." ja nostaa peukalon.'],
    ilpo: ['Koulun varasto. Kimmo nukahtaa mattojen päälle. Sinä istut vieressä ja ihmettelet, miksi kaikki on märkää.', 'Ilpo avaa oven, katsoo teitä ja sulkee sen hiljaa. Hän on ammattilainen.'],
    kirkko: ['Kirkko. Kimmo istuu etupenkissä ja kuiskaa: "Kalat kuulevat kellot, jos ne soivat tarpeeksi lujaa."', 'Kauko kuorsaa kaksi penkkiä edempänä. Kimmo nyökkää hänelle kunnioittavasti.'],
    nakit: ['Nakkikioski, kuuden aikaan. Kimmo ostaa kaksitoista nakkia ja kysyy, voiko kalaa syöttää nakilla.', 'Tuula sanoo "en tiedä". Kimmo sanoo "selvitetään". Tuula kirjaa tapauksen ennätykseksi.'],
    hayka: ['Aamun ensimmäinen valo. Håykkä ohittaa polkupyörällä. Kimmo kävelee järvelle päin pyyhe lanteilla ja hauki kainalossa.', 'Hän huutaa: "Mie löysin sen!" Håykkä ei pysähdy. Reitti on kesken. Reitti on aina kesken.'],
    vene: ['Laituri, aamu. Kimmo laskee hauen veneeseen kuin kuninkaan arkkuun ja työntää veneen vesille.', 'Kimmo: "Mie vien sen saareen. Hauki kuuluu järveen." Vene katoaa sumuun. Rannalta kuuluu huuto "älä". Se olet sinä, mutta myös kaiku.'],
    poliisi: ['Poliisiasema, ikkunan takana. Mauno katsoo teitä ja kääntää kyltin "TAUKO". Sinä vilkutat. Hän ei vilkuta takaisin.', 'Kimmo kuiskaa: "Se tietää kaiken." Sinä: "Se ei tiedä mitään." Kimmo: "Siks se on vaarallinen."'],
  };

  function find(g, id, silent) {
    const c = byId[id];
    if (!c || has(g, id) || !can(g, id)) return false;
    g.clues = g.clues || {};
    g.clueSeq = (g.clueSeq || 0) + 1;
    g.clues[id] = g.clueSeq;
    g.clueN = (g.clueN || 0) + 1;
    if (!silent) g.toast('Uusi vihje: ' + c.title + ' [J]', 3.4);
    if (memory[id]) { (g.memoryQueue = g.memoryQueue || []).push(id); }
    sync(g);
    return true;
  }

  // Next place worth visiting, or null. Not used for clues without a `lead`.
  function nextLead(g) {
    const cands = list.filter(c => c.lead && !has(g, c.id) && (!c.avail || c.avail(g)) && can(g, c.id));
    if (!cands.length) return null;
    cands.sort((a, b) => a.pri - b.pri);
    const lead = Object.assign({ id: cands[0].id }, cands[0].lead);
    // Erkko only talks to dart players: send the player to the dart board first.
    if (lead.id === 'tikka' && !g.flags.dartsPlayed) { lead.prop = 'tikat'; lead.text = 'Heitä tikkaa Europubissa (Erkko puhuu vain tikanheittäjille)'; }
    return lead;
  }

  // World changes that follow from what you know (the pier and Kimmo appear).
  function sync(g) {
    if (GTK.finale && GTK.finale.sync) GTK.finale.sync(g);
  }

  // Known place on the map for the final clue.
  const knowsKimmo = (g) => has(g, 'vene');

  const memoryOf = (id) => memory[id];
  return { showMemories: true, memoryOf, list, byId, has, count, mainCount, can, find, nextLead, sync, knowsKimmo, total: list.length };
})();
