'use strict';

// Reactive and varied dialogue, layered on top of the per-character quest
// dialogue in dialogue.js:
//
//   reactions  one-liners that depend on the player's state (naked, drunk, wet,
//              broke, wanted, vehicle parked next to the NPC ...)
//   gossip     facts about what the player has done; Håykkä knows everything
//   idle       4-8 repeat lines per character, served from a shuffled bag so
//              the same line never comes twice in a row
//   barks      speech bubbles from passers-by when you walk past
//
// Everything is data; `wrap` (called from talk() in game.js) and `update`
// (barks, per frame) are the only logic.
GTK.banter = (function () {
  const U = GTK.util;

  // ---- Reactions ---------------------------------------------------------
  // when(g, npc) -> bool. `once: true` shows the line at most once per NPC.
  // `to`: npc ids it applies to ('*' = everyone). Specific beats generic.
  const clothesCount = (g) => ['kengat', 'housut', 'paita'].filter(k => g.clothes[k]).length;
  const nearVehicle = (g, n) => g.vehicles.some(v => v.type && U.dist(v.x, v.y, n.x, n.y) < 55);

  const reactions = [
    // --- state of dress
    { key: 'naked', w: 5, when: (g) => clothesCount(g) === 0, lines: [
      'Missä sun vaatteet ovat? Ei, älä kerro. En halua tietää.',
      'Sä olet alasti. Tiesitkö? Joku on varmaan jo sanonut.',
      'Mä katson nyt toisaalle. Kovasti.',
      'Muurahaisia sun takapuolessa. Nykyään se on muotia.',
    ] },
    { key: 'half', w: 3, when: (g) => { const c = clothesCount(g); return c > 0 && c < 3; }, lines: [
      'Sulta puuttuu vielä jotain päältä. Tai alta. Mä en laske.',
      'Puoliksi puettu. Se on vähän kuin puoliksi tyhjä lasi, mutta nolompi.',
    ] },
    // --- drunkenness
    { key: 'drunk', w: 3, when: (g) => g.promille > 1.5, lines: [
      'Sä heilut. Tai kylä heiluu. Ei sillä ole väliä, istu.',
      'Sä haiset koko kyläkaupan alkoholiosastolta.',
      'Mä en tunne sua, mutta sä näytät siltä, että haluat halata. Ei.',
      'Ota vettä. Tai istu. Tai molemmat. Mieluiten kauempana musta.',
    ] },
    { key: 'tipsy', w: 1, when: (g) => g.promille > 0.6 && g.promille <= 1.5, lines: [
      'Onko sulla jo se hymy? Se, joka tulee kolmannesta tuopista.',
      'Päivää. Sä näytät reippaalta. Epäilyttävän reippaalta.',
    ] },
    { key: 'hang', w: 3, when: (g) => g.hangover > 70 && g.promille < 0.4, lines: [
      'Sä näytät siltä, että sut on pesty ja jätetty roikkumaan.',
      'Kahvia. Heti. Sun silmät ovat kaksi pientä punaista sanaa: "auta".',
      'Krapula, vai? Mä tunnistan sen. Kaikki tunnistavat.',
    ] },
    // --- other states
    { key: 'smell', w: 8, when: (g) => g.smelly, lines: [
      'Voi taivas. Sä haiset Jouhenjoelta. Kirkkolampi on tuolla, ja se on ilmainen.',
      'Mikä tuo haju on? Älä vastaa. Mene lampeen.',
      'Mä tunnen sut kaukaa. Valitettavasti myös nenällä.',
      'Pysy tuulen alapuolella. Ihan oikeasti. Alapuolella.',
      'Sä olet uinut Jouhenjoessa. Se on ensimmäinen virhe. Toinen on tulla tänne.',
    ] },
    { key: 'flat', w: 1, when: (g) => g.flags.dressed && g.clues && GTK.clues.count(g) === 0 && g.clock < 240, lines: [
      'Sä näytät siltä, että heräsit kylpyhuoneen lattialla. Kuka tahansa tunnistaa sen ilmeestä.',
      'Onko sulla ovenkahva takataskussa? Ei? Katso jääkaapista. Se on Kimmon juttu.',
    ] },
    { key: 'rain', w: 3, when: (g) => g.rainLevel > 0.5, lines: [
      'Sataa. Kerimäellä sataa aina. Se on osa kylän tunnelmaa ja vesivahinkoja.',
      'Hyvä sää kalalle. Huono sää kaikelle muulle.',
      'Sä olet märkä ja mä olen märkä. Ollaan nyt vain märkiä yhdessä.',
    ] },
    { key: 'wet', w: 4, when: (g) => g.wetT > 0, lines: [
      'Sä loiskut. Missä sä olet uinut? Älä vastaa.',
      'Märät housut. Selitystä ei tarvita, mutta mä haluan sellaisen.',
    ] },
    { key: 'broke', w: 1, when: (g) => g.money === 0, lines: [
      'Sulla ei ole rahaa, eihän? Mä näen sen. Taskut roikkuvat.',
    ] },
    { key: 'rich', w: 1, when: (g) => g.money >= 30, lines: [
      'Sulla on rahaa. Mistä? Ei, älä kerro. Mä en halua olla todistaja.',
      'Sun taskut kilisevät. Älä käy Kossu-Aaron lähellä.',
    ] },
    { key: 'wanted', w: 5, when: (g) => g.heat >= 30 || g.chasers.some(c => c.kind === 'poliisi'), lines: [
      'Poliisi etsii sua. Mä en ole nähnyt sua. Ketään. Mitään.',
      'Jari kysyi susta. Sanoin, ettet ole täällä. Silti sä seisot siinä.',
    ] },
    { key: 'parked', w: 4, when: nearVehicle, lines: [
      'Onko tuo sun ajoneuvo tuolla? Älä aja sillä mun yli.',
      'Tuo kulkuneuvo seisoo ihan väärässä paikassa. Mutta kuka mä olen sanomaan.',
    ] },
    // --- Per-character reactions
    { key: 'p-gate', to: ['pokkari'], w: 6, when: (g) => g.flags.knowsSecret, lines: [
      '...Muista, mitä lupasit. Ei sanaakaan Nallesta.',
      'Mä katson sua ja mietin, kuka muu tietää. Älä vastaa.',
    ] },
    { key: 'pe-drunk', to: ['pesonen'], w: 8, when: (g) => g.promille > 2.0, lines: [
      'Mä en anna enempää. Voin tarjota vettä, joka on kuin olut, mutta rehellinen.',
      'Sä seisot tuolla kuin tuuliviiri. Pidä kiinni tiskistä.',
    ] },
    { key: 'i-puke', to: ['ilpo'], w: 8, when: (g) => g.flags.mopped, lines: [
      'Sä. Mä muistan sut. Sun lattia oli kaikista lattioista se vihrein.',
      'Älä astu sisään. Mä näen jo sun kengistä, mihin ne sut vie.',
    ] },
    { key: 'ij-naked', to: ['ijas'], w: 8, when: (g) => clothesCount(g) < 3, lines: [
      'Koulun pihalla ei ole pukeutumispakkoa. Mutta rehtori suosittelee.',
    ] },
    { key: 'k-cat', to: ['raili'], w: 5, when: (g) => g.q.kissa === 2, lines: [
      'MAURI! Onko tuo MAURI? Anna se heti tänne, mä olen ollut huolesta suunniltani.',
    ] },
  ];

  // ---- Gossip ------------------------------------------------------------
  // The village talks. `test(g)` is true once the thing has happened.
  // `by` lists who spreads it ('*' = anyone, with `chance`); `say` has lines
  // per speaker with a `_` fallback.
  const gossip = [
    { fact: 'hit', test: (g) => g.stats.hits > 0, chance: 0.6, say: {
      hayka: 'Hoh! Kuulin, että ajoit jonkun päälle. Kylällä kerrotaan, että hän lensi aika kauas. Hyvä. Hoh.',
      pesonen: 'Joku kertoi, että ajelet ihmisten päälle. Sepi sanoi, että se oli mopo. Sepi sanoo ties mitä.',
      pokkari: 'Mä kuulin, että oot kolhinut kyläläisiä. Hyvä. Se säästää mun omaa vaivaa.',
      _: 'Kuulin, että ajelit jonkun päälle. Kylä puhuu. Älä tee sitä enää.' } },
    { fact: 'jail', test: (g) => g.flags.jailed > 0, chance: 0.6, say: {
      hayka: 'Hoh hoh! Mun veljenpoika kertoi, että sä olit putkassa. Hän ei kertonut sitä mulle. Hän kertoi sen kaikille.',
      mauno: 'Selli on sun nimellä varattu. Tai se oli jonkun muun. Mä en tarkista.',
      _: 'Putkassa kuulemma? Pekka oli siellä myös. Kaikki käyvät siellä joskus.' } },
    { fact: 'mopped', test: (g) => g.flags.mopped > 0, chance: 0.5, say: {
      hayka: 'Hoh! Sä oksensit koululle ja Ilpo pesetti sen sulla. Kylä nauroi. Mä nauroin eniten.',
      ijas: 'Koulun lattialla on ollut jotain vihreää. Kukaan ei tunnusta. Mä katson sua.',
      _: 'Joku oksensi koulun lattiaan. Ilpo oli aivan raivona. Hän huusi. Se kuului pitkälle.' } },
    { fact: 'puke', test: (g) => Object.keys(g.stats.wakeSpots || {}).length > 0, chance: 0.4, say: {
      hayka: 'Sä olet sammunut jossain! Hoh. Ei haittaa. Kaikki ovat joskus.',
      _: 'Joku sammui ja heräsi aivan väärässä paikassa. Se olit varmaan sä.' } },
    { fact: 'crash', test: (g) => g.flags.crashed > 0, chance: 0.6, say: {
      hayka: 'Hoh! Sä menit mopolla seinään ja päädyit Helmille. Mä tiesin sen jo ennen kuin ambulanssi lähti. Hoh.',
      helmi: 'Sä olet taas täällä. Sänky kolme on sun. Sille on tulossa nimikyltti.',
      _: 'Kuulin, että ajoit täysillä seinään ja päädyit terveyskeskukseen. Kylä sanoo, että seinä voitti.' } },
    { fact: 'fined', test: (g) => (g.stats.fines || 0) > 0, chance: 0.5, say: {
      hayka: 'Hoh! Poliisi puhalluttaa taas. Mun veljenpoika laskee aina, kuinka monta hän on saanut kiinni. Sä olit numero kaksi.',
      _: 'Kuulin, että Jari sakotti sut. Se tulee kalliiksi. Hän ottaa sen vakavasti. Hän ottaa kaiken vakavasti.' } },
    { fact: 'secret', test: (g) => g.flags.knowsSecret, chance: 1, only: ['hayka'], say: {
      hayka: 'Hoh! Mä tiedän, että tiedät Nalle-Pekasta. Mä tiesin sen kauan ennen sua. Mä en ole koskaan sanonut mitään. Muuta kuin nyt.' } },
    { fact: 'kello', test: (g) => g.q.kello === 3, chance: 0.5, say: {
      pappi: 'Kellot soivat taas. Kiitos, lapsi. Kauko heräsi. Se ei ollut hänen tarkoituksensa.',
      kauko: 'Joku soitti kelloja. Heräsin. Se oli kamalaa. Hyvää työtä.',
      _: 'Kirkonkellot soivat taas! Ensimmäistä kertaa viikkoon. Joku vihdoin teki jotain hyödyllistä.' } },
  ];

  // ---- Idle lines (repeat conversations) -------------------------------------
  const idle = {
    reijo: [
      'Harjumajan hiihtomaja on vuodelta 1952. Se on yhtä vanha kuin mun polvet, ja huonompi kunnossa.',
      'Mä en kysy, miksi heräsit alasti. Mä kysyn vain, onko sulla sauna-aikaa.',
      'Mä siivoan latuja kesälläkin. Se on terapiaa. Sellaista, jolle ei ole vielä nimeä.',
      'Pokkarin nalle... ei. Älä kysy. Mä en tiedä mistään.',
      'Kahvi on loppu. Se on aina loppu. Se on sellainen talo.',
      'Hiihtäjät ovat oma kansansa. Ne eivät koskaan kerro, kuinka kauas ovat menneet.',
    ],
    ilpo: [
      'Mä olen pessyt tämän lattian 11 000 kertaa. Se ei ole siisti. Se on vain märkä.',
      'Koulun aula haisee kahvilta ja vanhoilta kengiltä. Mä rakastan sitä.',
      'Lapset jättävät purkkaa pulpetin alle. Mä olen pyytänyt rehtoria laittamaan sinne kameran. Hän ei kuuntele.',
      'Avaimia on 127. Mä tunnen jokaisen. Yksikään ei sovi mihinkään.',
      'Ijäs sanoi, että mä saan lomaa. Mä sanoin, ettei mulla ole mitään tekemistä lomalla. Hän ei vastannut.',
      'Se kuvittelee, että mä en tiedä. Mä tiedän kaiken. Mä olen siivooja.',
    ],
    pappi: [
      'Jumala näkee kaiken. Myös sen, että sä olet taas kirkon edessä. Taas.',
      'Kerimäen kirkko on maailman suurin puukirkko. Se on aika hyvä. Kaikki muu on pienempää.',
      'Mä julistan evankeliumia 400 hengelle. Tulee yleensä kuusi. Ja Kauko, joka ei kuuntele.',
      'Ehtoollisviiniä on kuulemma vähemmän kuin eilen. Tutkin asiaa. Tutkin sitä huolellisesti. Joka ilta.',
      'Anteeksi. Mä olin ajatuksissa. Se on iän tuoma vaiva.',
      'Sunnuntaina on messu. Tule. Vaatteet päällä.',
    ],
    raili: [
      'Mauri on ollut kateissa jo kolme viikkoa. Mä en nuku. Mä en syö. Mä leivon vain karjalanpiirakoita.',
      'Nuorena mä tanssin joka lauantai. Sitten se mies meni naimisiin mun siskon kanssa. Se on toinen tarina.',
      'Kunnon kissa palaa aina kotiin. Mauri ei ole kunnon kissa. Mutta mä rakastan sitä.',
      'Mä katson ikkunasta joka päivä. Joskus siellä on joku. Yleensä Ilpo.',
      'Piirakoita on kaksi tusinaa. Ei, älä ota. Ne ovat pastorille. Hän ei ole koskaan syönyt yhtäkään.',
      'Nuoret eivät osaa enää leipoa. Ne ostavat. Sairasen kaupasta. Ihmisten muistot ovat pakastimessa.',
    ],
    matti: [
      'Mä olen istunut tällä terassilla 30 vuotta. Ihmiset tulevat, kysyvät reittiä, ja mä en tiedä. Mutta mä näytän asialliselta.',
      'Kerimäen karttaa ei ole. Se on kaikkien päässä. Siksi kukaan ei löydä mitään.',
      'Pirkko on mun naapuri. Ei muuta. Ihan naapuri. Hän tuo mulle piirakkaa. Joka päivä. Naapurina.',
      'Mä olen miettinyt, että perustaisin kalastuskerhon. Sitten muistin, että mä en kalasta.',
      'Jokin kolahti. Se oli varmaan tuuli. Ei, se oli Pirkko. Tai tuuli.',
      'Älä kysy mun paketista. Mä en ole vastuussa siitä, mitä toinen laittaa pakettiin.',
    ],
    hayka: [
      'Mä olen ajanut tämän reitin 52 vuotta. Pyörä on vaihdettu kolme kertaa. Mä en.',
      'Hoh! Mä olin nuorena ihan kuin sä. Paitsi etten ollut. Mä olin kauniimpi.',
      'Marjaviini on mun salaisuus. Seitsemän marjaa ja yksi ainesosa, jota en kerro.',
      'Jari kävi kerran sanomassa, että mun polkupyörällä ei saa ajaa humalassa. Mä sanoin, että mä en ole koskaan ajanut muuten.',
      'Hoh. Mun polvet kirjoittavat kirjeitä. Kukaan ei vastaa.',
      'Mä pysähdyn vain, jos kyseessä on huhu. Tai viini.',
    ],
    ijas: [
      'Rehtori ei ole koskaan väärässä. Rehtori on joskus erimielinen ajan kanssa.',
      'Koulun menestys on mitattavissa. Mittari on rikki, mutta menestys on mitattavissa.',
      'Ilpo on tärkein työntekijämme. Älä kerro hänelle. Hän vaatii palkankorotusta.',
      'Mä olen vetänyt tätä koulua 18 vuotta. Mulla on vain yksi hius. Se on nimeltään Pertti.',
      'Pokkari oli ennen oppilaani. Nyt hän on... no. Hän on iso.',
      'Opetussuunnitelma on selvä. Matematiikka, suomi, ja kaikki muu on Ilpon asia.',
    ],
    pirkko: [
      'Matti? Ei kun... naapuri. Mä tuon sille vain piirakoita. Ei se ole mitään. Ihan naapuriapua.',
      'Kerimäellä kaikki tietävät kaiken. Älä sano tätä kenellekään.',
      'Mä luen paljon. Kirjastosta. Mä en palauta niitä. Kukaan ei kysy.',
      'Matilta putosi hammas tällä viikolla. Kukaan ei ihmettele, missä se on.',
      'Raili on tehnyt taas kissapostereita. Hän laittaa niitä lyhtypylväisiin. Pylväät eivät välitä.',
      'Oletko nähnyt miehiä, jotka osaavat ostaa kukkia? Mä en ole.',
    ],
    kauko: [
      'Mä en nuku. Mä lepään. Silmät kiinni. Kuuntelen.',
      'Kirkossa on hyvä akustiikka. Kuorsaus kuuluu takarivillekin.',
      'Mä soitin kelloja 40 vuotta. Nyt joku muu soittaa. En ymmärrä. Mutta hyvä.',
      'Pappi sanoo, että Jumala kuulee kaiken. Silloin Hän kuulee myös mun nimeni. En halua sitä.',
      'Penkki on kova. Sitä ei voi ymmärtää muuten kuin istumalla.',
    ],
    kimmo: [
      'Zzz... hauki... sä et saa... zzz...',
      'Mä en nukkunut. Mä lepäsin silmiä. Hauki on todistaja.',
      'Hei, mikä sun nimi oli? Ei, älä sano. Sano vasta, kun olen hereillä.',
      'Mä tiesin, että sä tulet. Tai että joku tulee. Tai että hauki tulee.',
      'Soutaminen on helppoa. Pysähtyminen on vaikeaa. Se selittää nukahtamisen.',
    ],
    helmi: [
      'Mopolla seinään. Kolme kertaa kuukaudessa. Se on tilasto, jota ei ole vielä uskallettu julkaista.',
      'Pyörätuoli on sinne päin. Se on ollut siellä niin kauan, että se on osa rakennetta.',
      'Hoitajan työ on olla rauhallinen. Siksi mä en vilkaise ikkunasta, kun mopot menevät ohi.',
      'Verenpaine, kuume, humala. Kaikki mitataan samalla laitteella. Se on aina oikeassa.',
      'Jos tuntuu pahalta, tule käymään. Jos tuntuu hyvältä, mene pois. Näin tämä toimii.',
    ],
    mauno: [
      'Täällä ei ole tapahtunut mitään sitten vuoden 1997. Se oli hyvä vuosi.',
      'Pokkarin nalle... Se oli suurin tutkimus, jonka olen koskaan johtanut. Se ei edennyt.',
      'Jari on innokas. Mä olin myös, ennen. Sitten tuli keskiviikko.',
      'Kahvinkeitin on rikki. Se on ollut rikki 8 vuotta. Kukaan ei ole tilannut uutta, koska rikkinäinen keitin on jo perinne.',
      'Putka on meidän ylpeys. Siellä on televisio, mutta sitä ei saa käyttää.',
    ],
    taisto: [
      'Hauki on 1,3 metriä. Se on suurin koskaan pyydetty. Se oli myös ainoa. Ja se on täytetty.',
      'Mä olen kalastaja. Mä olen kertonut siitä kaikille. Kukaan ei ole kysynyt.',
      'Järvi on elämän lähde. Se on myös paikka, jonne mä pudotan kaiken.',
      'Joko vesi on matalalla tai korkealla. Se on mun filosofia.',
      'Syöksykala on mun uusin keksintö. Se ei toimi. Mutta se näyttää hyvältä.',
    ],
    kalle: [
      'Museon oppaana mä näen kaiken. Pääasiassa sen, ettei tule ketään.',
      'Ahven on parempi kuin hauki. Mutta sitä ei kysytä.',
      'Mä kirjoitan kirjaa. Se kertoo kalasta. Ja ihmisistä. Ja kalasta.',
      'Viime viikolla oli kolme kävijää. Ne olivat Pappi, Kauko ja yksi eksynyt pyöräilijä.',
      'Mulla on akvaario. Siellä on yksi kala. Se on nimeltään Pertti. Ei, toinen Pertti.',
    ],
    pokkari: [
      'Mä en ole kiusaaja. Mä olen... asiantuntija pienten ihmisten kanssa.',
      'Jos joku kysyy, mä en itkenyt. Mä hikoilin silmistä.',
      'Pubi on mun työpaikka. Pesonen on mun pomo. Pesonen pelkää mua. Se on hyvä sopimus.',
      'Mä olin ennen kuuluisa. Sitten kuvat vuodettiin. Ei, älä kysy.',
      'Nalle-Pekka oli mun paras ystävä. Hän ei koskaan kiusannut mua.',
      'Pitkä päivä. Seison, katson, ja jos joku nauraa, mä muistan sen.',
    ],
    pesonen: [
      'Pesonen. Mitä saisi olla? Ei, älä kerro, mä arvaan.',
      'Pitsa on hyvää. Hinta on kova. Elämä on sellaista.',
      'Jos joku kysyy, mä en tarjoile Sepille. Mä vain en ota maksua.',
      'Mulla on sääntö: ei laulua klo 22 jälkeen. Se on ainoa sääntö. Kukaan ei noudata sitä.',
      'Biljardipöytä on vinossa. Mä en ole korjannut sitä. Se tuo persoonaa.',
      'Mulla on hanassa kolme eri olutta. Ne maistuvat samalta, mutta mä kerron, että ne ovat eri.',
    ],
    sepi: [
      'Mä olen ollut täällä aina. Kysy keneltä tahansa. Älä kysy Pesoselta.',
      'Mulla on vaimo. Se asuu Joensuussa. Ei, ex-vaimo. Se asuu Joensuussa.',
      'Jakkara on mun. Se on mun perintö. Isä jätti sen mulle. Ja velan.',
      'Hic. Mä en ole humalassa. Mä olen vain... hyvin rentoutunut.',
      'Mä tunnen kaikki, ja kaikki tuntevat mut. Siksi kukaan ei istu mun viereen.',
      'Kerran mä voitin kilpailun. En muista mitä. Mutta voitin.',
    ],
    erkko: [
      'Biljardi on matematiikkaa. Mä olen matemaatikko. Mulla vain on huono tuuri.',
      'Mä olen iso, koska mä olen syönyt kaikki ne pitsat. Jokainen oli sen arvoinen.',
      'Pokkari ja mä ollaan kavereita. Vähän niin kuin kaksi isoa koiraa, jotka eivät uskalla haukkua toisiaan.',
      'Sepi on mun paras kaveri. Hän ei muista sitä. Mä muistan kaiken.',
      'Mä olen miettinyt maailman kokoa. Se on pienempi kuin mä luulin.',
    ],
    sirkka: [
      'Sairasen kaupassa on kaikkea. Paitsi sitä, mitä sä haet.',
      'Vesi on tänään kaksi prosenttia kalliimpi. Hanavesi on ilmaista, mutta hana on lukitun oven takana.',
      'Mä olen ollut tässä kassalla 19 vuotta. Mä tunnen jokaisen kylän ostoskorin.',
      'Pesonen tulee joka aamu ostamaan tupakkaa. Ei, hän ei polta. Hän vain ostaa.',
      'Ihmiset ostavat olutta kuin se olisi leipää. Ja leipää kuin se olisi olutta.',
      'Älä juo sitä tässä. Tai juo, mutta älä katso mua.',
    ],
    tuula: [
      'Nakki on nakki. Ja sinappi on sinappi. Se on filosofia, jota ei tarvitse selittää.',
      'Mä olen myynyt nakkeja 22 vuotta. Mä en ole koskaan syönyt yhtäkään. Mä katson vain, kun muut syövät.',
      'Humalaiset ostavat aina kaksi. Toinen on heille, toinen on... ei kenellekään. Ne vain ostavat kaksi.',
      'Kioski aukeaa aamulla kuudelta. Ensimmäinen asiakas on aina Sepi. Hän ei osta. Hän vain katsoo.',
      'Mulla on salainen sinappi. Ei, se ei ole salainen. Se on vain halpaa.',
    ],
    lasse: [
      'Hiihtoseuralla on 14 jäsentä. Heistä 11 on kuollut. Mutta jäsenmaksut maksetaan silti.',
      'Latuja on 40 kilometriä. Niistä 38 on mutaa. Mutta hiihtäjä näkee lumen, jota ei ole.',
      'Mä olen puheenjohtaja, koska kukaan muu ei halunnut. Se on kunniatehtävä.',
      'Harjumajan hiekkakenttä on parasta hiihtostadionia. Siinä ei ole lunta, mutta ei myöskään ongelmia.',
      'Kerran mä voitin SM-hopeaa. Veteraanisarjassa. Kolmen hengen kisassa. Kolmas oli kuollut.',
      'Hiihtäjä ei pysähdy. Hiihtäjä vain hidastaa, kun se on ylämäki. Ja kun se on alamäki.',
    ],
    aaro: [
      'Mä tiedän kaiken Wanhasta Koirasta. Kysy mitä vain. Ei, älä kysy. Mä kerron kuitenkin.',
      'Wanha Koira rakennettiin vuonna 1923. Tai 1932. Tai joku muu vuosi. Mä olin silloin paikalla.',
      'Kermakannu tuli vuoden 1971 remontissa. Sen suunnitteli arkkitehti, joka ei koskaan käynyt täällä.',
      'Koira on elävä. Tai täytetty. Mä en ole varma, mutta se on ollut samassa paikassa kolmekymmentä vuotta.',
      'Täällä on huhu, että kellarissa on aarre. Siellä on perunoita. Mutta ne ovat tosi vanhoja.',
      'Mä olen ollut täällä joka päivä viimeiset 15 vuotta. Mulle ei ole maksettu mitään. Silti mä tulen.',
      'Pesonen on kilpailija. Mä en sano siitä enempää. Se on kilpailija.',
    ],
    hirvi: [
      '*Hirvi mulkaisee. Se ei näytä peloissaan.*',
      '*Hirvi pureskelee jotain. Se on todennäköisesti Matin postilaatikko.*',
      '*Hirvi puhaltaa nenästään. Se haisee metsältä ja kunnianhimolta.*',
      '*Hirvi vilkaisee tietä ja sitten sinua. Se on vähän pettynyt molempiin.*',
    ],
    kalamies: [
      'Ahven ei ota, hauki ei ota. Eikä Taistokaan ota, mutta ei se ole kalasta kiinni.',
      'Mä olen kalastanut täällä 40 vuotta. Saalis: yksi saapas.',
      'Vene vuotaa. Mä en. Tai no, vähän.',
      'Älä kerro Taistolle, että mä myyn kalaa. Se on hänen bisneksensä, vaikka hän ei sitä tiedä.',
    ],
    haat: [
      'Onnea ja iloa! Ota kuohuviiniä. Ei, ei ole. Mutta onnea ja iloa!',
      'Morsian on mun serkun tytär. Tai joku sellainen. Mä tulin vain ruokaan.',
      'Häät ovat kuin hautajaiset, mutta ruoka on parempaa.',
      'Missä se bändi on? Tuolla. Soittaa humppaa. Aina.',
    ],
    opa: [
      'Saab on kuin hyvä viini. Se paranee iän myötä. Tai ainakin ruostuu hitaammin.',
      'Mä en ole velkaa kenellekään. Mä olen vain... ajoitusongelmainen.',
      'Kuka siellä? Ei kukaan. Hyvä. Ei kukaan koskaan.',
      'Mun auto on mun koti. Mun koti on mun auto. Ja kala on mun velka.',
      'Auto on puhdas. Auto on aina puhdas. Älä katso sitä liian tarkasti.',
    ],
    kosti: [
      'Tuoretta kalaa! Eilen vielä uiskenteli. Nyt uiskentelee vähän vähemmän.',
      'Opa on velkaa. Mä en sano summaa. Ihan sama, sanon: 140 euroa.',
      'Muna on aseena aliarvostettu. Ja halpa.',
      'Kala ei valehtele. Mutta Opa kyllä.',
    ],
    uolevi: [
      'Uimakausi alkoi vuonna 1962 ja jatkuu edelleen.',
      'Vesi on 17 astetta. Se on lämmintä. Se on lähes kuuma. Älä kysy keneltä.',
      'Mä olen pelastanut täällä yhden ihmisen. Hän oli jo pelastettu.',
      'Kirkkolampi on puhtainta vettä Kerimäellä. Jouhenjoki on... mielipidekysymys.',
      'Ankat ovat mun työtovereita. Ne ovat laiskoja.',
    ],
    ambient: [
      'Päivää. En tunne sua. Se on hyvä.',
      'Mä menen kauppaan. Ei, se on kiinni. Mä vain kävelen.',
      'Kerimäki on kaunis kylä. Jos ei katso liikaa.',
      'Siellä oli kala. Iso. Sitten se oli pieni. Sitten se oli mun appi.',
    ],
  };

  // ---- Barks: what passers-by shout as you walk past ------------------------
  const barks = {
    normal: [
      'Päivää!', 'Moi.', 'Kaunista päivää.', 'Taas se sama kylä.', 'Mitäs kuuluu?', 'Ei kai taas sataa.',
      'Onko kaikki hyvin?', 'Jaa, sinäkö se olit?', 'Sä siinä.', 'Huomenta. Tai iltapäivää. Ihan sama.',
    ],
    naked: [
      'Voi hyvänen aika!', 'Hei! Pukeudu!', 'Mä en näe mitään. Mä en näe!', 'Onko tämä taidetta?', 'Lapset, katsokaa toisaalle!',
      'Sulla on muurahaisia siellä.', 'Ilmaa on, mutta ei sentään näin paljon.',
    ],
    drunk: [
      'Menee jo hyvin.', 'Hoh, kaksi! Ei, yksi.', 'Älä kaadu. Tai kaadu, mutta toisaalle.', 'Hei, humalainen! Moi!',
      'Se väittää olevansa selvä. Kaikki väittävät.', 'Pitäisi soittaa jollekin.',
    ],
    vehicle: [
      'Hei! Hidasta!', 'Onko sulla ajokortti? Ei, älä vastaa.', 'Mun polvi!', 'Mopolla ei ajeta kävelytiellä!', 'Soitan Jarille!',
    ],
    wanted: [
      'Poliisi on perässä!', 'Juokse!', 'Mä en nähnyt mitään. En!', 'Siellä tulee se Jari!',
    ],
  };

  // ---- Logic ---------------------------------------------------------------

  // Shuffled bag: every line once before any repeats; never the same line twice in a row.
  function bagPick(n, key, arr) {
    n.flags.bags = n.flags.bags || {};
    let bag = n.flags.bags[key];
    if (!bag || !bag.length) {
      bag = arr.map((_, i) => i);
      for (let i = bag.length - 1; i > 0; i--) { const j = (Math.random() * (i + 1)) | 0; const t = bag[i]; bag[i] = bag[j]; bag[j] = t; }
      if (n.flags.lastIdle !== undefined && bag.length > 1 && arr[bag[bag.length - 1]] === n.flags.lastIdle) { bag.unshift(bag.pop()); }
    }
    const line = arr[bag.pop()];
    n.flags.bags[key] = bag; n.flags.lastIdle = line;
    return line;
  }

  function pickReaction(g, n) {
    const cands = reactions.filter((r) => {
      if (r.to && r.to.indexOf(n.id) < 0) return false;
      if (n.flags.said && n.flags.said[r.key] && r.once) return false;
      return r.when(g, n);
    });
    if (!cands.length) return null;
    // Per-character reactions (with `to`) beat the generic ones.
    const specific = cands.filter(r => r.to);
    const pool = specific.length ? specific : cands;
    let total = pool.reduce((s, r) => s + r.w, 0), roll = Math.random() * total;
    for (const r of pool) { roll -= r.w; if (roll <= 0) return r; }
    return pool[0];
  }

  function pickGossip(g, n) {
    n.flags.told = n.flags.told || {};
    const cands = gossip.filter((gs) => {
      if (n.flags.told[gs.fact] || !gs.test(g)) return false;
      if (gs.only && gs.only.indexOf(n.id) < 0) return false;
      const line = gs.say[n.id] || gs.say._;
      if (!line) return false;
      return n.id === 'hayka' || Math.random() < (gs.chance || 0.4);
    });
    if (!cands.length) return null;
    const gs = U.pick(cands);
    n.flags.told[gs.fact] = true;
    return gs.say[n.id] || gs.say._;
  }

  // Called by talk(): `lines` is prelude + the character's own lines.
  function wrap(g, n, lines, first, res) {
    const out = lines.slice();
    const own = (res && res.lines ? res.lines.length : lines.length);
    // 1. Reaction to your state, in front (rarely on a first meeting)
    if (Math.random() < (first ? 0.3 : 0.7)) {
      const r = pickReaction(g, n);
      if (r) {
        n.flags.said = n.flags.said || {}; n.flags.said[r.key] = true;
        out.unshift({ who: n.name, text: U.pick(r.lines) });
      }
    }
    // 2. Short repeat conversation: add a varied idle line
    if (!first && own <= 2) {
      const pool = idle[n.talk || n.id] || idle.ambient;
      out.push({ who: n.name, text: bagPick(n, 'idle', pool) });
    }
    // 3. Gossip about what you did, at the end
    if (!first && !n.animal) {
      const gl = pickGossip(g, n);
      if (gl) out.push({ who: n.name, text: gl });
    }
    return out;
  }

  // Passers-by bark when you come near. Only NPCs flagged `ambient: true` (and
  // the cycling granny) do this, so quest characters stay calm.
  function update(g, dt) {
    if (g.state !== 'play') return;
    const pl = g.player;
    for (const n of g.npcs) {
      if (n.scene !== g.scene || !(n.ambient || n.bike)) continue;
      n.barkCd = (n.barkCd || 0) - dt;
      if (n.barkCd > 0 || n.bubble) continue;
      if (U.dist(pl.x, pl.y, n.x, n.y) > 60) continue;
      const wanted = g.heat >= 30;
      const pool = n.barks ? n.barks : wanted ? barks.wanted
        : (!g.flags.dressed && ['kengat', 'housut', 'paita'].every(k => !g.clothes[k])) ? barks.naked
        : pl.vehicle ? barks.vehicle
        : g.promille > 1.3 ? barks.drunk : barks.normal;
      n.bubble = { text: U.pick(pool), t: 2.2 };
      n.barkCd = 10 + Math.random() * 8;
    }
  }

  return { wrap, update, reactions, gossip, idle, barks, bagPick };
})();
