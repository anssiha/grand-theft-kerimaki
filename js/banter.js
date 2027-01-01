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
      'Missä sun vaatteet on? Ei, älä kerro. En mie halua tietää.',
      'Sie oot alasti. Tiesitkö? Joku on varmaan jo sanonu.',
      'Mie katon nyt toisaalle. Kovasti.',
      'Muurahaisia sun takapuolessa. Nykyään se on kai muotia.',
    ] },
    { key: 'half', w: 3, when: (g) => { const c = clothesCount(g); return c > 0 && c < 3; }, lines: [
      'Sulta puuttuu vielä jotain päältä. Tai alta. Mie en laske.',
      'Puoliksi puettu. Se on vähän kuin puoliksi tyhjä lasi, mutta nolompi.',
    ] },
    // --- drunkenness
    { key: 'drunk', w: 3, when: (g) => g.promille > 1.5, lines: [
      'Sie heilut. Tai kylä heiluu. Ei sillä oo väliä, istu.',
      'Sie haiset koko kyläkaupan alkoholiosastolta.',
      'En mie tunne sua, mutta sie näytät siltä, että haluat halata. Ei.',
      'Ota vettä. Tai istu. Tai molemmat. Mieluummin kauempana musta.',
    ] },
    { key: 'tipsy', w: 1, when: (g) => g.promille > 0.6 && g.promille <= 1.5, lines: [
      'Onko sulla jo se hymy? Se, mikä tulee kolmannesta tuopista.',
      'Päivää. Sie näytät reippaalta. Epäilyttävän reippaalta.',
    ] },
    { key: 'hang', w: 3, when: (g) => g.hangover > 70 && g.promille < 0.4, lines: [
      'Sie näytät siltä, että sut on pesty ja jätetty roikkumaan.',
      'Kahvia. Heti. Sun silmät on kaksi pientä punaista sanaa: "auta".',
      'Krapula, vai? Mie tunnistan sen. Kaikki tunnistavat.',
    ] },
    // --- other states
    { key: 'smell', w: 8, when: (g) => g.smelly, lines: [
      'Voi taivas. Sie haiset Jouhenjoelta. Kirkkolampi on tuolla, ja se on ilmanen.',
      'Mikä tuo haju on? Älä vastaa. Mene lampeen.',
      'Mie tunnen sut kauvas. Valitettavasti nenälläki.',
      'Pysy tuulen alapuolella. Ihan oikeesti. Alapuolella.',
      'Sie oot uinu Jouhenjoessa. Se on ensimmäinen virhe. Toinen on tulla tänne.',
    ] },
    { key: 'flat', w: 1, when: (g) => g.flags.dressed && g.clues && GTK.clues.count(g) === 0 && g.clock < 240, lines: [
      'Sie näytät siltä, että heräsit kylpyammeessa. Sen tunnistaa kyllä ilmeestä.',
      'Sie näytät siltä, ettet muista edes omaa nimeäsi. Onneks sitä ei kukaan kysy.',
    ] },
    { key: 'rain', w: 3, when: (g) => g.rainLevel > 0.5, lines: [
      'Sataa. Kerimäellä sataa aina. Se kuuluu kylän tunnelmaan. Ja vesivahinkoihin.',
      'Hyvä ilma kalalle. Huono kaikelle muulle.',
      'Sie oot märkä ja mie oon märkä. Ollaan nyt vaan märkiä yhessä.',
    ] },
    { key: 'wet', w: 4, when: (g) => g.wetT > 0, lines: [
      'Sie loiskut. Missä sie oot uinu? Älä vastaa.',
      'Märät housut. Selitystä ei tartte, mutta mie haluan sen silti.',
    ] },
    { key: 'wanted', w: 5, when: (g) => g.heat >= 30 || g.chasers.some(c => c.kind === 'poliisi'), lines: [
      'Poliisi etsii sua. En mie oo nähny sua. Ketään. Mitään.',
      'Jari kysyi susta. Sanoin, ettet oo täälä. Silti sie seisot siinä.',
    ] },
    { key: 'parked', w: 4, when: nearVehicle, lines: [
      'Onko tuo sun menopeli tuolla? Älä aja sillä mun yli.',
      'Tuo menopeli seisoo ihan väärässä paikassa. Mutta kuka mie oon sanomaan.',
    ] },
    // --- Per-character reactions
    { key: 'p-gate', to: ['pokkari'], w: 6, when: (g) => g.flags.knowsSecret, lines: [
      '...Muista, mitä lupasit. Ei sanaakaan Autiotalosta.',
      'Mie katon sua ja mietin, kuka muu tietää. Älä vastaa.',
    ] },
    { key: 'pe-drunk', to: ['pesonen'], w: 8, when: (g) => g.promille > 2.0, lines: [
      'Enempää en anna. Voin tarjota vettä. Se on kuin olut, mutta rehellistä.',
      'Sie seisot tuolla ku tuuliviiri. Pidä kiinni tiskistä.',
    ] },
    { key: 'mauno-watch', to: ['mauno'], w: 8, when: (g) => GTK.mood.drunk(g), lines: [
      'Mie näin sut ikkunasta. Sie kävelit samaa katua molempiin suuntiin yhtä aikaa.',
      'Mie en sano mitään. Mie vaan kirjaan. Kello, paikka ja kallistuskulma.',
    ] },
    { key: 'i-puke', to: ['ilpo'], w: 8, when: (g) => g.flags.mopped, lines: [
      'Sie. Mie muistan sut. Sun lattia oli kaikista lattioista se vihrein.',
      'Älä astu sisään. Mie näen jo sun kengistä, minne ne sut vie.',
    ] },
    { key: 'ij-naked', to: ['ijas'], w: 8, when: (g) => clothesCount(g) < 3, lines: [
      'Koulussa ei ole koulupukua. Jokin puku olisi kuitenkin toivottava.',
    ] },
    { key: 'k-cat', to: ['raili'], w: 5, when: (g) => g.q.kissa === 2, lines: [
      'MAURI! Onko tuo MAURI? Anna se heti tänne, mie oon ollu huolesta suunniltani.',
    ] },
  ];

  // ---- Gossip ------------------------------------------------------------
  // The village talks. `test(g)` is true once the thing has happened.
  // `by` lists who spreads it ('*' = anyone, with `chance`); `say` has lines
  // per speaker with a `_` fallback.
  const gossip = [
    { fact: 'hit', test: (g) => g.stats.hits > 0, chance: 0.6, say: {
      hayka: 'Hoh! Kuulin, että ajoit jonku päälle. Kylällä kerrotaan, että se lensi aika kauas. Hyvä. Hoh.',
      pesonen: 'Joku kertoi, että ajelet ihmisten päälle. Sepi sano, että se oli mopo. Sepi sanoo ties mitä.',
      pokkari: 'Mie kuulin, että oot kolhinu kyläläisiä. Hyvä. Se säästää mun omaa vaivaa.',
      _: 'Kuulin, että ajelit jonku päälle. Kylä puhuu. Älä tee sitä enää.' } },
    { fact: 'jail', test: (g) => g.flags.jailed > 0, chance: 0.6, say: {
      hayka: 'Hoh hoh! Mun veljenpoika kertoi, että sie olit putkassa. Ei se kertonu sitä mulle. Se kertoi sen kaikille.',
      mauno: 'Selli on sun nimellä varattu. Tai se oli jonku muun. En mie tarkista.',
      _: 'Putkassako olit? Pekkakin oli siellä. Kaikki käy siellä joskus.' } },
    { fact: 'mopped', test: (g) => g.flags.mopped > 0, chance: 0.5, say: {
      hayka: 'Hoh! Sie oksensit koululle ja Ilpo pesetti sen sulla. Kylä nauroi. Mie nauroin eniten.',
      ijas: 'Koulun lattialla on ollut jotakin vihreää. Kukaan ei tunnusta. Minä katson sinua.',
      _: 'Joku oksensi koulun lattiaan. Ilpo oli aivan raivona. Se huusi. Kuului pitkälle.' } },
    { fact: 'puke', test: (g) => Object.keys(g.stats.wakeSpots || {}).length > 0, chance: 0.4, say: {
      hayka: 'Sie oot sammunut jossain! Hoh. Ei haittaa. Kaikki ovat joskus.',
      _: 'Joku sammui ja heräsi ihan väärässä paikassa. Se olit varmaan sie.' } },
    { fact: 'crash', test: (g) => g.flags.crashed > 0, chance: 0.6, say: {
      hayka: 'Hoh! Sie menit mopolla seinään ja päädyit Helmille. Mie tiesin sen jo ennen ku ambulanssi lähti. Hoh.',
      helmi: 'Sinä olet taas täällä. Sänky kolme on sinun. Siihen on tulossa nimikyltti.',
      _: 'Kuulin, että ajoit täysillä seinään ja päädyit terveyskeskukseen. Kylällä sanotaan, että seinä voitti.' } },
    { fact: 'fined', test: (g) => (g.stats.fines || 0) > 0, chance: 0.5, say: {
      hayka: 'Hoh! Poliisi puhalluttaa taas. Mun veljenpoika laskee aina, kuinka monta on saanu kiinni. Sie olit numero kaks.',
      _: 'Kuulin, että Jari pysäytti sut. Sakko heitettiin MobilePayllä. Se oottaa sitä vieläkin. Se ottaa kaiken vakavasti.' } },
    { fact: 'secret', test: (g) => g.flags.knowsSecret, chance: 1, only: ['hayka'], say: {
      hayka: 'Hoh! Mie tiiän, että sie tiiät Pokkarin karaokekasetista. Mie tiesin sen kauan ennen sua. En mie oo koskaan sanonu mitään. Muuta ku nyt.' } },
    { fact: 'kello', test: (g) => g.q.kello === 3, chance: 0.5, say: {
      pappi: 'Kellot soivat taas. Kiitos, lapsi. Suntio Rami ei olisi sitä hyväksynyt.',
      _: 'Kirkonkellot soi taas! Ensimmäistä kertaa viikkoon. Joku vihdoin teki jotain hyödyllistä.' } },
  ];

  // ---- Idle lines (repeat conversations) -------------------------------------
  const idle = {
    reijo: [
      'Harjumajan hiihtomaja on vuodelta 1952. Se on yhtä vanha kuin mun polvet, ja huonompi kunnossa.',
      'Mie en kysy, miksi heräsit alasti. Mie kysyn vaan, onko sulla sauna-aikaa.',
      'Mie siivoan latuja kesälläkin. Se on terapiaa. Sellaista, jolle ei oo vielä nimeä.',
      'Pokkarin karaoke... ei. Älä kysy. Mie en tiedä mistään.',
      'Kahvi on loppu. Se on aina loppu. Se on sellainen talo.',
      'Hiihtäjät ovat oma kansansa. Ne eivät koskaan kerro, kuinka kauas ovat menneet.',
    ],
    ilpo: [
      'Mie oon pessyt tämän lattian 11 000 kertaa. Se ei oo siisti. Se on vaan märkä.',
      'Koulun aula haisee kahvilta ja vanhoilta kengiltä. Mie rakastan sitä.',
      'Lapset jättävät purkkaa pulpetin alle. Mie oon pyytänyt rehtoria laittamaan sinne kameran. Hän ei kuuntele.',
      'Avaimia on 127. Mie tunnen jokaisen. Yksikään ei sovi mihinkään.',
      'Ijäs sanoi, että mie saan lomaa. Mie sanoin, ettei mulla ole mitään tekemistä lomalla. Hän ei vastannut.',
      'Se kuvittelee, että mie en tiedä. Mie tiedän kaiken. Mie oon siivooja.',
    ],
    pappi: [
      'Jumala näkee kaiken. Myös sen, että sinä olet taas kirkon edessä. Taas.',
      'Kerimäen kirkko on maailman suurin puukirkko. Se on aika hyvä. Kaikki muu on pienempää.',
      'Minä julistan evankeliumia 400 hengelle. Tulee yleensä kuusi. Ja Rami, joka soittaa kelloja väärään aikaan.',
      'Ehtoollisviiniä on kuulemma vähemmän kuin eilen. Tutkin asiaa. Tutkin sitä huolellisesti. Joka ilta.',
      'Anteeksi. Minä olin ajatuksissa. Se on iän tuoma vaiva.',
      'Sunnuntaina on messu. Tule. Vaatteet päällä.',
    ],
    raili: [
      'Mauri on ollut kateissa jo kolme viikkoa. Mie en nuku. Mie en syö. Mie leivon vaan karjalanpiirakoita.',
      'Nuorena mie tanssin joka lauantai. Sitten se mies meni naimisiin mun siskon kanssa. Se on toinen tarina.',
      'Kunnon kissa palaa aina kotiin. Mauri ei oo kunnon kissa. Mutta mie rakastan sitä.',
      'Mie katson ikkunasta joka päivä. Joskus siellä on joku. Yleensä Ilpo.',
      'Piirakoita on kaksi tusinaa. Ei, älä ota. Ne ovat pastorille. Hän ei oo koskaan syönyt yhtäkään.',
      'Nuoret eivät osaa enää leipoa. Ne ostavat. Sairasen kaupasta. Ihmisten muistot ovat pakastimessa.',
    ],
    matti: [
      'Mie oon istunut tällä terassilla 30 vuotta. Ihmiset tulevat, kysyvät reittiä, ja mie en tiedä. Mutta mie näytän asialliselta.',
      'Kerimäen karttaa ei oo. Se on kaikkien päässä. Siksi kukaan ei löydä mitään.',
      'Pirkko on mun naapuri. Ei muuta. Ihan naapuri. Hän tuo mulle piirakkaa. Joka päivä. Naapurina.',
      'Mie oon miettinyt, että perustaisin kalastuskerhon. Sitten muistin, että mie en kalasta.',
      'Jokin kolahti. Se oli varmaan tuuli. Ei, se oli Pirkko. Tai tuuli.',
      'Älä kysy mun paketista. Mie en oo vastuussa siitä, mitä toinen laittaa pakettiin.',
    ],
    hayka: [
      'Mie oon ajanut tämän reitin 52 vuotta. Pyörä on vaihdettu kolme kertaa. Mie en.',
      'Hoh! Mie olin nuorena ihan kuin sie. Paitsi etten ollut. Mie olin kauniimpi.',
      'Marjaviini on mun salaisuus. Seitsemän marjaa ja yksi ainesosa, jota en kerro.',
      'Jari kävi kerran sanomassa, että mun polkupyörällä ei saa ajaa humalassa. Mie sanoin, että mie en oo koskaan ajanut muuten.',
      'Hoh. Mun polvet kirjoittavat kirjeitä. Kukaan ei vastaa.',
      'Mie pysähdyn vaan, jos kyseessä on huhu. Tai viini.',
    ],
    ijas: [
      'Rehtori ei ole koskaan väärässä. Rehtori on joskus erimielinen ajan kanssa.',
      'Koulun menestys on mitattavissa. Mittari on rikki, mutta menestys on mitattavissa.',
      'Ilpo on tärkein työntekijämme. Älä kerro hänelle. Hän vaatii palkankorotusta.',
      'Minä olen vetänyt tätä koulua 18 vuotta. Minulla on vain yksi hius. Se on nimeltään Pertti.',
      'Pokkari oli ennen oppilaani. Nyt hän on... no. Hän on iso.',
      'Opetussuunnitelma on selvä. Matematiikka, suomi, ja kaikki muu on Ilpon asia.',
    ],
    pirkko: [
      'Matti? Ei kun... naapuri. Mie tuon sille vaan piirakoita. Ei se ole mitään. Ihan naapuriapua.',
      'Kerimäellä kaikki tietävät kaiken. Älä sano tätä kenellekään.',
      'Mie luen paljon. Kirjastosta. Mie en palauta niitä. Kukaan ei kysy.',
      'Matilta putosi hammas tällä viikolla. Kukaan ei ihmettele, missä se on.',
      'Raili on tehnyt taas kissapostereita. Hän laittaa niitä lyhtypylväisiin. Pylväät eivät välitä.',
      'Oletko nähnyt miehiä, jotka osaavat ostaa kukkia? Mie en oo.',
    ],
    rami: [
      'Kuus tuntia. Hauen kanssa. Sie et voi kuvitella.',
      'Mie en ole vihainen. Mie olen ... kypsä. Se on eri asia.',
      'Hei, mikä sun nimi oli? Ei, älä sano. Sano vasta, kun olen hereillä.',
      'Mie tiesin, että sie tulet. Tai että joku tulee. Tai että hauki tulee.',
      'Soutaminen on helppoa. Pysähtyminen on vaikeaa. Sinappi on vaikeinta.',
    ],
    helmi: [
      'Mopolla seinään. Kolme kertaa kuukaudessa. Se on tilasto, jota ei ole vielä uskallettu julkaista.',
      'Pyörätuoli on sinne päin. Se on ollut siellä niin kauan, että se on osa rakennetta.',
      'Hoitajan työ on olla rauhallinen. Siksi minä en vilkaise ikkunasta, kun mopot menevät ohi.',
      'Verenpaine, kuume, humala. Kaikki mitataan samalla laitteella. Se on aina oikeassa.',
      'Jos tuntuu pahalta, tule käymään. Jos tuntuu hyvältä, mene pois. Näin tämä toimii.',
    ],
    mauno: [
      'Täällä ei oo tapahtunut mitään sitten vuoden 1997. Se oli hyvä vuosi.',
      'Pokkarin karaokeilta -97... Se oli suurin tutkimus, jonka olen koskaan johtanut. Se ei edennyt.',
      'Jari on innokas. Mie olin myös, ennen. Sitten tuli keskiviikko.',
      'Kahvinkeitin on rikki. Se on ollut rikki 8 vuotta. Kukaan ei oo tilannut uutta, koska rikkinäinen keitin on jo perinne.',
      'Putka on meidän ylpeys. Siellä on televisio, mutta sitä ei saa käyttää.',
    ],
    taisto: [
      'Hauki on 1,3 metriä. Se on suurin koskaan pyydetty. Se oli myös ainoa. Ja se on täytetty.',
      'Minä olen kalastaja. Minä olen kertonut siitä kaikille. Kukaan ei ole kysynyt.',
      'Järvi on elämän lähde. Se on myös paikka, jonne minä pudotan kaiken.',
      'Joko vesi on matalalla tai korkealla. Se on minun filosofiani.',
      'Syöksykala on minun uusin keksintö. Se ei toimi. Mutta se näyttää hyvältä.',
    ],
    kalle: [
      'Museon oppaana mie näen kaiken. Pääasiassa sen, ettei tule ketään.',
      'Ahven on parempi kuin hauki. Mutta sitä ei kysytä.',
      'Mie kirjoitan kirjaa. Se kertoo kalasta. Ja ihmisistä. Ja kalasta.',
      'Viime viikolla oli kolme kävijää. Ne olivat Pappi, Rami ja yksi eksynyt pyöräilijä.',
      'Mulla on akvaario. Siellä on yksi kala. Se on nimeltään Pertti. Ei, toinen Pertti.',
    ],
    pokkari: [
      'Mie en oo kiusaaja. Mie oon... asiantuntija pienten ihmisten kanssa.',
      'Jos joku kysyy, mie en itkenyt. Mie hikoilin silmistä.',
      'Pubi on mun työpaikka. Pesonen on mun pomo. Pesonen pelkää mua. Se on hyvä sopimus.',
      'Mie olin ennen kuuluisa. Sitten kuvat vuodettiin. Ei, älä kysy.',
      'Dingo oli mun paras ystävä. Hän ei koskaan kiusannut mua.',
      'Pitkä päivä. Seison, katson, ja jos joku nauraa, mie muistan sen.',
    ],
    pesonen: [
      'Pesonen. Mitä saisi olla? Ei, älä kerro, mie arvaan.',
      'Pitsa on hyvää. Hinta on kova. Elämä on sellaista.',
      'Jos joku kysyy, mie en tarjoile Sepille. Mie vaan en ota maksua.',
      'Mulla on sääntö: ei laulua klo 22 jälkeen. Se on ainoa sääntö. Kukaan ei noudata sitä.',
      'Biljardipöytä on vinossa. Mie en oo korjannut sitä. Se tuo persoonaa.',
      'Mulla on hanassa kolme eri olutta. Ne maistuvat samalta, mutta mie kerron, että ne ovat eri.',
    ],
    sepi: [
      'Mie oon ollut täällä aina. Kysy keneltä tahansa. Älä kysy Pesoselta.',
      'Mulla on vaimo. Se asuu Joensuussa. Ei, ex-vaimo. Se asuu Joensuussa.',
      'Jakkara on mun. Se on mun perintö. Isä jätti sen mulle. Ja velan.',
      'Hic. Mie en oo humalassa. Mie oon vaan... hyvin rentoutunut.',
      'Mie tunnen kaikki, ja kaikki tuntevat mut. Siksi kukaan ei istu mun viereen.',
      'Kerran mie voitin kilpailun. En muista mitä. Mutta voitin.',
    ],
    erkko: [
      'Biljardi on matematiikkaa. Mie oon matemaatikko. Mulla vaan on huono tuuri.',
      'Mie oon iso, koska mie oon syönyt kaikki ne pitsat. Jokainen oli sen arvoinen.',
      'Pokkari ja mie ollaan kavereita. Vähän niin kuin kaksi isoa koiraa, jotka eivät uskalla haukkua toisiaan.',
      'Sepi on mun paras kaveri. Hän ei muista sitä. Mie muistan kaiken.',
      'Mie oon miettinyt maailman kokoa. Se on pienempi kuin mie luulin.',
    ],
    sirkka: [
      'Sairasen kaupassa on kaikkea. Paitsi sitä, mitä sie haet.',
      'Vesi on tänään kaksi prosenttia kalliimpi. Hanavesi on ilmaista, mutta hana on lukitun oven takana.',
      'Mie oon ollut tässä kassalla 19 vuotta. Mie tunnen jokaisen kylän ostoskorin.',
      'Pesonen tulee joka aamu ostamaan tupakkaa. Ei, hän ei polta. Hän vaan ostaa.',
      'Ihmiset ostavat olutta kuin se olisi leipää. Ja leipää kuin se olisi olutta.',
      'Älä juo sitä tässä. Tai juo, mutta älä katso mua.',
    ],
    tuula: [
      'Nakki on nakki. Ja sinappi on sinappi. Se on filosofia, jota ei tarvitse selittää.',
      'Mie oon myynyt nakkeja 22 vuotta. Mie en oo koskaan syönyt yhtäkään. Mie katson vaan, kun muut syövät.',
      'Humalaiset ostavat aina kaksi. Toinen on heille, toinen on... ei kenellekään. Ne vaan ostavat kaksi.',
      'Kioski aukeaa aamulla kuudelta. Ensimmäinen asiakas on aina Sepi. Hän ei osta. Hän vaan katsoo.',
      'Mulla on salainen sinappi. Ei, se ei oo salainen. Se on vaan halpaa.',
    ],
    lasse: [
      'Hiihtoseuralla on 14 jäsentä. Heistä 11 on kuollut. Mutta jäsenmaksut maksetaan silti.',
      'Latuja on 40 kilometriä. Niistä 38 on mutaa. Mutta hiihtäjä näkee lumen, jota ei oo.',
      'Mie oon puheenjohtaja, koska kukaan muu ei halunnut. Se on kunniatehtävä.',
      'Harjumajan hiekkakenttä on paras hiihtostadion. Siinä ei oo lunta, mutta ei myöskään ongelmia.',
      'Kerran mie voitin SM-hopeaa. Veteraanisarjassa. Kolmen hengen kisassa. Kolmas oli kuollut.',
      'Hiihtäjä ei pysähdy. Hiihtäjä vaan hidastaa, kun se on ylämäki. Ja kun se on alamäki.',
    ],
    aaro: [
      'Mie tiedän kaiken Wanhasta Koirasta. Kysy mitä vaan. Ei, älä kysy. Mie kerron kuitenkin.',
      'Wanha Koira rakennettiin vuonna 1923. Tai 1932. Tai joku muu vuosi. Mie olin silloin paikalla.',
      'Kermakannu tuli vuoden 1971 remontissa. Sen suunnitteli arkkitehti, joka ei koskaan käynyt täällä.',
      'Koira on elävä. Tai täytetty. Mie en oo varma, mutta se on ollut samassa paikassa kolmekymmentä vuotta.',
      'Täällä on huhu, että kellarissa on aarre. Siellä on perunoita. Mutta ne ovat tosi vanhoja.',
      'Mie oon ollut täällä joka päivä viimeiset 15 vuotta. Mulle ei oo maksettu mitään. Silti mie tulen.',
      'Pesonen on kilpailija. Mie en sano siitä enempää. Se on kilpailija.',
    ],
    hirvi: [
      '*Hirvi mulkaisee. Se ei näytä peloissaan.*',
      '*Hirvi pureskelee jotain. Se on todennäköisesti Matin postilaatikko.*',
      '*Hirvi puhaltaa nenästään. Se haisee metsältä ja kunnianhimolta.*',
      '*Hirvi vilkaisee tietä ja sitten sinua. Se on vähän pettynyt molempiin.*',
    ],
    kalamies: [
      'Ahven ei ota, hauki ei ota. Eikä Taistokaan ota, mutta ei se ole kalasta kiinni.',
      'Mie oon kalastanut täällä 40 vuotta. Saalis: yksi saapas.',
      'Vene vuotaa. Mie en. Tai no, vähän.',
      'Älä kerro Taistolle, että mie myyn kalaa. Se on hänen bisneksensä, vaikka hän ei sitä tiedä.',
    ],
    haat: [
      'Onnea ja iloa! Ota kuohuviiniä. Ei, ei oo. Mutta onnea ja iloa!',
      'Morsian on mun serkun tytär. Tai joku sellainen. Mie tulin vaan ruokaan.',
      'Häät ovat kuin hautajaiset, mutta ruoka on parempaa.',
      'Missä se bändi on? Tuolla. Soittaa humppaa. Aina.',
    ],
    opa: [
      'Saab on kuin hyvä viini. Se paranee iän myötä. Tai ainakin ruostuu hitaammin.',
      'Mie en oo velkaa kenellekään. Mie oon vaan... ajoitusongelmainen.',
      'Kuka siellä? Ei kukaan. Hyvä. Ei kukaan koskaan.',
      'Mun auto on mun koti. Mun koti on mun auto. Ja kala on mun velka.',
      'Auto on puhdas. Auto on aina puhdas. Älä katso sitä liian tarkasti.',
    ],
    kosti: [
      'Tuoretta kalaa! Eilen vielä uiskenteli. Nyt uiskentelee vähän vähemmän.',
      'Opa on velkaa. Mie en sano summaa. Ihan sama, sanon: 140 euroa.',
      'Muna on aseena aliarvostettu. Ja halpa.',
      'Kala ei valehtele. Mutta Opa kyllä.',
    ],
    uolevi: [
      'Uimakausi alkoi vuonna 1962 ja jatkuu edelleen.',
      'Vesi on 17 astetta. Se on lämmintä. Se on lähes kuuma. Älä kysy keneltä.',
      'Mie oon pelastanut täällä yhden ihmisen. Hän oli jo pelastettu.',
      'Kirkkolampi on puhtainta vettä Kerimäellä. Jouhenjoki on... mielipidekysymys.',
      'Ankat ovat mun työtovereita. Ne ovat laiskoja.',
    ],
    ambient: [
      'Päivää. En tunne sua. Se on hyvä.',
      'Mie menen kauppaan. Ei, se on kiinni. Mie vaan kävelen.',
      'Kerimäki on kaunis kylä. Jos ei katso liikaa.',
      'Siellä oli kala. Iso. Sitten se oli pieni. Sitten se oli mun appi.',
    ],
  };

  // ---- Barks: what passers-by shout as you walk past ------------------------
  const barks = {
    normal: [
      'Päivää!', 'Moi.', 'Kaunista päivää.', 'Taas se sama kylä.', 'Mitäs kuuluu?', 'Ei kai taas sada.',
      'Onko kaikki hyvin?', 'Jaa, sinäkö se olit?', 'Sie siinä.', 'Huomenta. Tai iltapäivää. Ihan sama.',
    ],
    naked: [
      'Voi hyvänen aika!', 'Hei! Pukeudu!', 'Mie en näe mitään. Mie en näe!', 'Onko tämä taidetta?', 'Lapset, katsokaa toisaalle!',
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
      'Poliisi on perässä!', 'Juokse!', 'Mie en nähnyt mitään. En!', 'Siellä tulee se Jari!',
    ],
  };

  // ---- Surreal talk: what people say to you when you are far gone ---------------
  const surreal = [
    'Kirkko käveli tänne. Se oli pahoillaan.',
    'Sie oot kala. Mie oon myös kala. Kaikki ollaan kaloja.',
    'Kuu on nakki. Kukaan ei uskonut mua.',
    'Hauki sano, että sulla on hieno nenä.',
    'Maanantai on vuosi 1987 kolmen sekunnin ajan.',
    'Pesonen on iso olut. Iso olut on Pesonen.',
    'Taivas on lattialla. Katso alas!',
    'Kaikki kellot soi taaksepäin.',
    'Mikä sun nimi oli? Se on tiistai.',
    'Mie nukun. Sie näet unta. Kumpi meistä on pubi?',
    'Väritkö? Ne tuli takasin. Ne toi kaverit.',
    'Jänikset pitää kokousta. Sie oot esityslistalla.',
    'Mun varjo lähti kauppaan. Se ei oo palannu.',
    'Kuuletko? Järvi laulaa. Se laulaa Kerimäen Kaiho, mutta takaperin.',
  ];
  const dreamy = (g) => g.promille > 2.0;

  // ---- Standard Finnish speakers ---------------------------------------------
  // The vicar, the headmaster, the nurse and Taisto do not speak the dialect, so the shared lines
  // above have their own versions here (by reaction key and gossip fact; a missing key is skipped).
  const FORMAL = ['pappi', 'ijas', 'helmi', 'taisto'];
  const formal = (n) => FORMAL.indexOf(n.id) >= 0;
  const formalReactions = {
    naked: ['Teillä ei ole vaatteita. Oletan, että tiedätte sen itsekin.', 'Katson nyt toisaalle. Päättäväisesti.'],
    half: ['Teiltä puuttuu vielä jokin vaatekappale. En halua arvailla, mikä.'],
    drunk: ['Te huojutte. Tai sitten minä huojun, mutta se olisi uutta.', 'Suosittelen vettä. Ja tuolia. Tässä järjestyksessä.'],
    tipsy: ['Vaikutatte reippaalta. Epäilyttävän reippaalta.'],
    hang: ['Näytätte siltä, että yö on ollut pitkä ja aamu vielä pidempi.', 'Kahvi auttaisi. Katumus auttaisi myös, mutta kahvi on nopeampaa.'],
    smell: ['Anteeksi, mutta te tuoksutte Jouhenjoelta. Kirkkolampi on aivan lähellä, ja se on ilmainen.'],
    flat: ['Näytätte siltä, että olette herännyt kylpyammeessa. Sen tunnistaa ryhdistä.'],
    rain: ['Ulkona sataa. Kerimäellä se ei ole sää vaan tapa.'],
    wet: ['Te valutte vettä lattialle. En kysy, mistä se on peräisin.'],
    wanted: ['Poliisi kyseli teistä. Vastasin totuudenmukaisesti, etten ymmärrä teitä lainkaan.'],
    parked: ['Onko tuo ajoneuvo teidän? Se on pysäköity tavalla, jota en osaa kuvailla.'],
  };
  const formalGossip = {
    hit: 'Kuulin, että ajoitte jonkun päälle. Sellaista ei pidä tehdä edes vahingossa.',
    jail: 'Kuulin, että vietitte yön putkassa. Toivottavasti sänky oli edes tasainen.',
    mopped: 'Joku oli huonovointinen koulun lattialle. Ilpo on puhunut asiasta. Kovalla äänellä.',
    puke: 'Joku oli nukahtanut kylälle aivan väärään paikkaan. Kuvaus muistutti teitä.',
    crash: 'Kuulin, että ajoitte seinään. Seinä on kuulemma toipumassa.',
    fined: 'Konstaapeli Jari kertoi sakostanne. Hän odottaa yhä maksua puhelimeensa.',
    kello: 'Kirkonkellot soivat jälleen. Joku on vihdoin tehnyt jotakin hyödyllistä.',
  };
  const DIALECT = /(^|[^a-zåäö])(mie|sie|oo|mun|mua|sun|toi|sano|palannu|tuli takasin)(?![a-zåäö])/i;
  const surrealFor = (n) => (formal(n) ? surreal.filter((s) => !DIALECT.test(s)) : surreal);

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
      if (!r.to && formal(n) && !formalReactions[r.key]) return false;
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
    return gs.say[n.id] || (formal(n) && formalGossip[gs.fact]) || gs.say._;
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
        out.unshift({ who: n.name, text: U.pick(!r.to && formal(n) ? formalReactions[r.key] : r.lines) });
      }
    }
    // 2. Short repeat conversation: add a varied idle line
    if (!first && own <= 2 && !n.chat) {   // characters with `chat` lines of their own do not need it
      const pool = idle[n.talk || n.id] || idle.ambient;
      out.push({ who: n.name, text: bagPick(n, 'idle', pool) });
    }
    // 2b. Far gone: people start saying nonsense
    if (g.promille > 1.5 && Math.random() < Math.min(0.8, (g.promille - 1.2) * 0.35)) {
      out.splice(Math.min(out.length, 1), 0, { who: n.name, text: U.pick(surrealFor(n)) });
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
      n.bubble = { text: (g.promille > 1.5 && Math.random() < 0.5) ? U.pick(surreal.filter((s) => s.length <= 40)) : U.pick(pool), t: 2.2 };
      n.barkCd = 10 + Math.random() * 8;
    }
  }

  return { surreal, dreamy, wrap, update, reactions, gossip, idle, barks, bagPick };
})();
