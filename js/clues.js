'use strict';

// The search for Rami, the missing sexton. Clues are facts about last night that villagers can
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
      id: 'pubi', main: true, time: '19:00', place: 'Europub', title: 'Europubin ilta',
      text: 'Pesosen kirjanpidon mukaan istuit Europubissa suntio Ramin kanssa. Annoit vihkisormukset Ramille säilöön, ja Rami vannoi, etteivät ne ikinä huku. Lasku meni "MobilePay-heittona", jota kukaan ei ole vielä nähnyt. Sinä ehdotit, että käytäisiin katsomassa museon hauen kokoa.',
      hint: 'Pesonen kirjaa kaiken ylös. Melkein kaiken.',
      lead: { scene: 'europub', npc: 'pesonen', text: 'Kysy Pesoselta (Europub)' }, pri: 2,
      avail: (g) => !!g.flags.pubPass,
    },
    {
      id: 'tikka', time: '21:00', place: 'Europub', title: 'Tikkatappio',
      text: 'Rami hävisi Erkolle tikassa kolme kertaa putkeen ja sanoi, että kirkko ei häviä koskaan. Erkko väittää, että taulu oli vinossa.',
      hint: 'Erkko muistaa tappionsa täsmälleen.',
      lead: { scene: 'europub', npc: 'erkko', text: 'Kysy Erkolta (Europub)' }, pri: 3,
      avail: (g) => !!g.flags.pubPass,
    },
    {
      id: 'haaste', main: true, time: '23:30', place: 'Wanha Koira', title: 'Hauen koko',
      text: 'Viina-Aaron mukaan lupasit Ramille näyttää museon hauen kokoa, ja Aaro löi vetoa, ettette saa sitä pois museosta. Rami sanoi "helppo nakki" ja löi vihkisormukset pöytään panokseksi. Aaro käski pitää ne. Lähditte yhdessä.',
      hint: 'Joku Wanhassa Koirassa löi eilen vetoa. Se oli huono veto.',
      lead: { scene: 'koira', npc: 'aaro', text: 'Kysy Viina-Aarolta (Wanha Koira)' }, pri: 4,
      avail: (g) => !!g.flags.dressed,
    },
    {
      id: 'sali', time: '01:00', place: 'Liikuntahalli', title: 'Hyvä nostotekniikka',
      text: 'Kauppinen teki yöpunttia ja näki teidän tulevan museolta päin. Sinä kannoit hauen, selkä suorana. Rami kantoi vain pientä rasiaa.',
      hint: 'Joku liikuntahallin kulmalla arvioi aina, kuka jaksaa kantaa ja mitä.',
    },
    {
      id: 'sauna', main: true, time: '02:00', place: 'Kaukalo', title: 'Hauki tarvitsee happea',
      text: 'Reijon mukaan kävelitte kaukalon ohi kahdelta yöllä. Sinä kannoit täytettyä haukea kuin vauvaa, ja Rami sanoi, että "hauki tarvitsee happea". Menitte alas järvelle päin.',
      hint: 'Reijo oli pihalla yöllä. Hän näkee kaiken, mitä ohi kulkee.',
      lead: { scene: 'out', npc: 'reijo', text: 'Kysy Reijolta (pukukoppi)' }, pri: 1,
      avail: (g) => !!g.flags.dressed,
    },
    {
      id: 'bussi', time: '03:00', place: 'Bussipysäkki', title: 'Hauki lastenlipulla',
      text: 'Malinen ei päästänyt teitä yöbussiin. Rami yritti ostaa hauelle lastenlipun. Jäitte pysäkille ja lähditte rantaan päin.',
      hint: 'Yöbussin kuljettaja muistaa, kuka nousi kyytiin. Ja ketä ei huolittu.',
    },
    {
      id: 'hayka', main: true, time: '04:30', place: 'Ranta', title: 'Vene sumussa',
      text: 'Häykkä näki sumussa soutuveneen ja kaksi hahmoa. Toisella oli kainalossaan jotain pitkää ja kalamaista. Häykkä ei pysähtynyt, koska reitti oli kesken.',
      hint: 'Häykkä kertoo vain sen, minkä hän on itse nähnyt reitillään.',
      lead: { scene: 'out', npc: 'hayka', text: 'Etsi Häykkä (hän polkee kylää ympäri)' }, pri: 7,
      need: { of: ['sauna', 'pubi', 'tikka', 'haaste', 'pokkari', 'nakit', 'kirkko'], n: 2 },
    },
    {
      id: 'nakit', main: true, time: '05:30', place: 'Nakkikioski', title: 'Sinappi loppu',
      text: 'Tuula muistaa, että tulit aamulla yksin, ostit nakin ja kysyit sinappia. Sinappi oli loppu. Sanoit "käyn hakemassa" ja lähdit. Et ole palannut.',
      hint: 'Tuula muistaa jokaisen, joka kysyy sinappia. Tai ketsuppia. Ketsuppia hän ei muista.',
      lead: { scene: 'out', npc: 'tuula', text: 'Kysy Tuulalta (nakkikioski)' }, pri: 5,
      need: { of: ['sauna'], n: 1 },
      avail: (g) => g.clues && !!g.clues.sauna,
    },
    {
      id: 'pokkari', main: true, time: '06:00', place: 'Europubin ovi', title: 'Airot takavarikossa',
      text: 'Pokkari näki sinun kompuroivan rannalta aamulla yksin, airot olalla. Hän takavarikoi airot, ettei kukaan souda kännissä. Rami ei ollut mukana. Kukaan ei tiedä, missä hän on.',
      hint: 'Pokkari tietää jotain airoista. Hänelle pitää ensin antaa jotain takaisin.',
    },
    {
      id: 'kirkko', main: true, time: '06:00', place: 'Kirkon portaat', title: 'Sormuksia ei kuulu',
      text: 'Ramin piti tuoda vihkisormukset alttarille kello kuusi, mutta hän ei tullut. Papille hän oli jättänyt viestin: sormuksilla on "maailman paras vartija", joka ei puhu eikä nuku. Häävieraat alkavat kerääntyä.',
      hint: 'Pappi on ollut kirkon portailla jo tunnin. Hän haluaisi puhua jollekulle.',
      lead: { scene: 'out', npc: 'pappi', text: 'Puhu Papille (kirkko)' }, pri: 6,
      need: { of: ['sauna'], n: 1 },
      avail: (g) => g.clues && !!g.clues.sauna,
    },
    {
      id: 'vene', main: true, time: '07:00', place: 'Järvikalastusmuseo', title: 'Taiston vene',
      text: 'Taisto huomasi aamulla, että museon hauki ja hänen soutuveneensä olivat kadonneet. Sumussa joku souti Nuotiosaarta kohti. Saareen pääsee vain veneellä, ja Taiston vanha vene on uponnut laiturin päähän.',
      hint: 'Taisto huomaa asioita vasta, kun joku tulee kysymään oikeaa asiaa.',
      lead: { scene: 'kalamuseo', npc: 'taisto', text: 'Kysy Taistolta (Järvikalastusmuseo)' }, pri: 8,
      need: { of: ['nakit', 'hayka', 'pokkari', 'kirkko'], n: 2 },
      avail: (g) => ['nakit', 'hayka', 'pokkari', 'kirkko'].filter(k => g.clues && g.clues[k]).length >= 2,
    },
    {
      id: 'poliisi', time: '—', place: 'Poliisiasema', title: 'Poliisi ei tiedä',
      text: 'Mauno kertoo, ettei ketään suntiota ole ilmoitettu kadonneeksi. Hänen mielestään Rami on ihan hyvä siellä, missä on.',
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
    pubi: ['Europub, klo 19. Ojennat Ramille pienen rasian. Rami taputtaa taskuaan: "Ei nää ikinä huku."', 'Sinä sanot: "Otetaan vielä yhdet ja mennään katsomaan sitä hauen kokoa." Rami nyökkää. Se on päivän huonoin päätös.'],
    tikka: ['Tikkataulu. Rami heittää silmät kiinni ja osuu seinään. Kolmesti. Erkko katsoo taulua kuin se olisi pettänyt hänet.', 'Rami: "Kirkko ei häviä koskaan." Erkko: "Tää ei oo kirkko." Rami ei vastaa.'],
    haaste: ['Wanha Koira. Aaro kallistaa tuoppiaan: "Lyön vetoa, ettette saa sitä haukea pois museosta."', 'Rami nousee seisomaan, pyyhkii suunsa ja sanoo "helppo nakki". Sinä sanot "Rami, älä". Lause jää kesken.'],
    sauna: ['Kaukalon laita, yö. Sinä kannat täytettyä haukea kuin vauvaa. Reijo haravoi pimeässä ja ihmettelee.', 'Rami: "Hauki tarvitsee happea." Sinä: "Järvi on tuolla." Rami: "Siis juuri." Kävelette alas rantaan.'],
    sali: ['Liikuntahallin kulma, yö. Kauppinen nostaa tankoa katulampun alla ja laskee ääneen. Sinä kävelet ohi hauki sylissä.', 'Kauppinen: "Hyvä linja!" Rami: "Se on suntion koulutus." Rami ei kanna mitään.'],
    bussi: ['Pysäkki, kello kolme. Bussin ovi aukeaa. Rami: "Kaks aikuista ja yks hauki. Hauki on alle seitsemän."', 'Malinen sulkee oven. Sinä vilkutat bussille, kunnes se katoaa mutkaan.'],
    pokkari: ['Aamu. Pokkari seisoo Europubin ovella ja katsoo sinua. Sinulla on airot olalla.', 'Pokkari: "Ei kännissä souteta." Hän ottaa airot. Sinä et vastusta. Et muista, miksi sinulla oli airot.'],
    kirkko: ['Kirkon portaat, kuusi. Pappi seisoo ovella ja tärisee. Alttarilla on tyhjä tyyny.', 'Pappi: "Suntiolla on sormukset." Sinä: "Millä suntiolla?" Pappi katsoo sinua pitkään.'],
    nakit: ['Nakkikioski. Sinä tilaat nakin ja pyydät sinappia. Tuula kaivaa purkkia: se on tyhjä.', 'Sinä: "Mie käyn hakemassa." Tuula: "Mistä?" Sinä et tiedä. Kävelet pois ja jätät nakin tiskille.'],
    hayka: ['Sumu. Häykkä ohittaa polkupyörällä rannan. Soutuvene liukuu järvelle kaksi hahmoa sisällä.', 'Toisella on kainalossa jotain kalamaista. Häykkä ei pysähdy. Reitti on aina kesken.'],
    vene: ['Laituri, aamuyö. Hauki makaa veneen pohjalla kuin kuningas. Rami istuu keulassa ja taputtaa sen leukaa: "Siellä ne on tallessa."', 'Sinä soudat. Sumu sulkeutuu. Rannalta kuuluu huuto "älä". Et muista, kuka huusi.'],
    poliisi: ['Poliisiasema, ikkunan takana. Mauno katsoo sinua ja kääntää kyltin "TAUKO". Sinä vilkutat. Hän ei vilkuta takaisin.', 'Mauno: "Kukaan ei oo kateissa." Sinä: "Rami on." Mauno: "Kuka Rami?" Sinä et osaa sanoa.'],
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

  // World changes that follow from what you know (the pier and Rami appear).
  function sync(g) {
    if (GTK.finale && GTK.finale.sync) GTK.finale.sync(g);
  }

  // Known place on the map for the final clue.
  const knowsRami = (g) => has(g, 'vene');

  const memoryOf = (id) => memory[id];
  return { showMemories: true, memoryOf, list, byId, has, count, mainCount, can, find, nextLead, sync, knowsRami, total: list.length };
})();
