'use strict';

// Reactive and varied dialogue, layered on top of the per-character quest
// dialogue in dialogue.js:
//
//   reactions  one-liners that depend on the player's state (naked, drunk, wet,
//              broke, wanted, vehicle parked next to the NPC ...)
//   gossip     facts about what the player has done; Häykkä knows everything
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
      'Missä siun vaatteet on? Ei, älä kerro. En mie halua tietää.',
      'Sie oot alasti. Tiesitkö? Joku on varmaan jo sanonu.',
      'Mie katon nyt toisaalle. Kovasti.',
      'Siulla on hanan kuva niskassa. Nykyään se on kai muotia.',
    ] },
    { key: 'half', w: 3, when: (g) => { const c = clothesCount(g); return c > 0 && c < 3; }, lines: [
      'Siulta puuttuu vielä jotain päältä. Tai alta. Mie en laske.',
      'Puoliks puettu. Se on vähän ku puoliks tyhjä lasi, mutta nolompi.',
    ] },
    // --- drunkenness
    { key: 'drunk', w: 3, when: (g) => g.promille > 1.5, lines: [
      'Sie heilut. Tai kylä heiluu. Ei sillä oo väliä, istu.',
      'Sie haiset ku koko kyläkaupan alkoholiosasto.',
      'En mie tunne siuta, mutta sie näytät siltä, että haluat halata. Ei.',
      'Ota vettä. Tai istu. Tai molemmat. Mieluummin kauempana.',
    ] },
    { key: 'tipsy', w: 1, when: (g) => g.promille > 0.6 && g.promille <= 1.5, lines: [
      'Onko siulla jo se hymy? Se, mikä tulee kolmannesta tuopista.',
      'Päivää. Sie näytät reippaalta. Epäilyttävän reippaalta.',
    ] },
    { key: 'hang', w: 3, when: (g) => g.hangover > 70 && g.promille < 0.4, lines: [
      'Sie näytät siltä, että siut on pesty ja jätetty roikkumaan.',
      'Kahvia. Heti. Siun silmät on kaks pientä punasta sanaa: "auta".',
      'Krapula, vai? Mie tunnen sen. Kaikki tuntee.',
    ] },
    // --- other states
    { key: 'smell', w: 8, when: (g) => g.smelly, lines: [
      'Voi taivas. Sie haiset Jouhenjoelta. Kirkkoranta on tuolla, ja se on ilmanen.',
      'Mikä tuo haju on? Älä vastaa. Mene lampeen.',
      'Mie tunnen siut kauvas. Valitettavasti nenälläki.',
      'Pysy tuulen alapuolella. Ihan oikeesti. Alapuolella.',
      'Sie oot uinu Jouhenjoessa. Se on ensimmäinen virhe. Toinen on tulla tänne.',
    ] },
    { key: 'flat', w: 1, when: (g) => g.flags.dressed && g.clues && GTK.clues.count(g) === 0 && g.clock < 240, lines: [
      'Sie näytät siltä, että heräsit suihkun lattialta. Sen tunnistaa kyllä ilmeestä.',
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
      'Poliisi etsii siuta. En mie oo nähny siuta. Ketään. Mitään.',
      'Jari kysyi siusta. Sanoin, ettet oo täällä. Silti sie seisot siinä.',
    ] },
    { key: 'parked', w: 4, when: nearVehicle, lines: [
      'Onko tuo siun menopeli tuolla? Älä aja sillä miun yli.',
      'Tuo menopeli seisoo ihan väärässä paikassa. Mutta kuka mie oon sanomaan.',
    ] },
    // --- Per-character reactions
    { key: 'p-gate', to: ['pokkari'], w: 6, when: (g) => g.flags.knowsSecret, lines: [
      '...Muista, mitä lupasit. Ei sanaakaan Autiotalosta.',
      'Mie katon siuta ja mietin, kuka muu tietää. Älä vastaa.',
    ] },
    { key: 'pe-drunk', to: ['pesonen'], w: 8, when: (g) => g.promille > 2.0, lines: [
      'Enempää en anna. Voin tarjota vettä. Se on ku olut, mutta rehellistä.',
      'Sie seisot tuolla ku tuuliviiri. Pidä kiinni tiskistä.',
    ] },
    { key: 'mauno-watch', to: ['mauno'], w: 8, when: (g) => GTK.mood.drunk(g), lines: [
      'Mie näin siut ikkunasta. Sie kävelit samaa katua molempiin suuntiin yhtä aikaa.',
      'Mie en sano mitään. Mie vaan kirjaan. Kello, paikka ja kallistuskulma.',
    ] },
    { key: 'i-puke', to: ['ilpo'], w: 8, when: (g) => g.flags.mopped, lines: [
      'Sie. Mie muistan siut. Siun lattia oli kaikista lattioista se vihrein.',
      'Älä astu sisään. Mie näen jo siun kengistä, minne ne siut vie.',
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
      pokkari: 'Mie kuulin, että oot kolhinu kyläläisiä. Hyvä. Se säästää miun omaa vaivaa.',
      _: 'Kuulin, että ajelit jonku päälle. Kylä puhuu. Älä tee sitä enää.' } },
    { fact: 'jail', test: (g) => g.flags.jailed > 0, chance: 0.6, say: {
      hayka: 'Hoh hoh! Miun veljenpoika kertoi, että sie olit putkassa. Ei se kertonu sitä miulle. Se kertoi sen kaikille.',
      mauno: 'Selli on siun nimellä varattu. Tai se oli jonku muun. En mie tarkista.',
      _: 'Putkassako olit? Pekkakin oli siellä. Kaikki käy siellä joskus.' } },
    { fact: 'mopped', test: (g) => g.flags.mopped > 0, chance: 0.5, say: {
      hayka: 'Hoh! Sie oksensit koululle ja Ilpo pesetti sen siulla. Kylä nauroi. Mie nauroin eniten.',
      ijas: 'Koulun lattialla on ollut jotakin vihreää. Kukaan ei tunnusta. Minä katson sinua.',
      _: 'Joku oksensi koulun lattiaan. Ilpo oli aivan raivona. Se huusi. Kuului pitkälle.' } },
    { fact: 'puke', test: (g) => Object.keys(g.stats.wakeSpots || {}).length > 0, chance: 0.4, say: {
      hayka: 'Sie oot sammunu jossain! Hoh. Ei haittaa. Kaikki on joskus.',
      _: 'Joku sammui ja heräsi ihan väärässä paikassa. Se olit varmaan sie.' } },
    { fact: 'crash', test: (g) => g.flags.crashed > 0, chance: 0.6, say: {
      hayka: 'Hoh! Sie menit mopolla seinään ja päädyit Helmille. Mie tiesin sen jo ennen ku ambulanssi lähti. Hoh.',
      helmi: 'Sinä olet taas täällä. Sänky kolme on sinun. Siihen on tulossa nimikyltti.',
      _: 'Kuulin, että ajoit täysillä seinään ja päädyit terveyskeskukseen. Kylällä sanotaan, että seinä voitti.' } },
    { fact: 'fined', test: (g) => (g.stats.fines || 0) > 0, chance: 0.5, say: {
      hayka: 'Hoh! Poliisi puhalluttaa taas. Miun veljenpoika laskee aina, kuinka monta on saanu kiinni. Sie olit numero kaks.',
      _: 'Kuulin, että Jari pysäytti siut. Sakko heitettiin MobilePayllä. Jari oottaa sitä vieläki. Jari ottaa kaiken vakavasti.' } },
    { fact: 'secret', test: (g) => g.flags.knowsSecret, chance: 1, only: ['hayka'], say: {
      hayka: 'Hoh! Mie tiiän, että sie tiiät Pokkarin karaokekasetista. Mie tiesin sen kauan ennen siuta. En mie oo koskaan sanonu mitään. Muuta ku nyt.' } },
    { fact: 'kello', test: (g) => g.q.kello === 3, chance: 0.5, say: {
      pappi: 'Kellot soivat taas. Kiitos, lapsi. Suntio Rami ei olisi sitä hyväksynyt.',
      _: 'Kirkonkellot soi taas! Ensimmäistä kertaa viikkoon. Joku vihdoin teki jotain hyödyllistä.' } },
  ];

  // ---- Idle lines (repeat conversations) -------------------------------------
  const idle = {
    reijo: [
      'Tää pukukoppi on vuodelta 1952. Yhtä vanha ku miun polvet, ja paremmassa kunnossa.',
      'En mie kysy, miks sie heräsit alasti. Mie kysyn vaan, tarttetko saunaa.',
      'Mie haravoin latuja kesälläki. Se on terapiaa. Ei vaan oo vielä nimeä sille.',
      'Pokkarin karaoke... ei. Älä kysy. En mie tiiä mistään mitään.',
      'Kahvi on loppu. Sie sait viimesen kupin. Tää on semmonen talo.',
      'Hiihtäjät on oma kansansa. Ne ei koskaan kerro, kuinka kaukana kävi.',
    ],
    ilpo: [
      'Mie oon pessy tän lattian 11 000 kertaa. Ei se oo puhas. Se on vaan märkä.',
      'Koulun aula haisee kahvilta ja vanhoilta kengiltä. Mie rakastan sitä.',
      'Lapset jättää purkkaa pulpetin alle. Mie oon pyytäny sinne kameraa. Ijäs sano, että purkka kyllä pysyy siinä ilmanki.',
      'Avaimia on 127. Mie tunnen jokaisen. Yksikään ei sovi mihinkään.',
      'Ijäs sano, että pitäis pitää lomaa. Mie sanoin, ettei miulla oo lomalla mitään tekemistä. Se ei vastannu.',
      'Joka aamu vuodesta 1994. Välillä mietin, oonko mie pitäny lattian puhtaana vai lattia miut järjissäni. Ei oo kumpikaan onnistunu.',
      'Ne luulee, etten mie tiiä. Mie tiiän kaiken. Mie tyhjennän roskikset.',
    ],
    pappi: [
      'Jumala näkee kaiken. Myös sen, että sinä olet taas kirkon edessä. Taas.',
      'Kerimäen kirkko on maailman suurin puukirkko. Juuri nyt se on myös maailman suurin puukirkko, jossa ei vihitä ketään.',
      'Minä julistan evankeliumia kolmelletuhannelle. Tuoleja siis. Ihmisiä tulee yleensä kuusi.',
      'Ehtoollisviiniä on kuulemma vähemmän kuin eilen. Tutkin asiaa. Tutkin sitä huolellisesti. Joka ilta.',
      'Anteeksi. Minä olin ajatuksissani. Siellä oli rauhallisempaa.',
      'Synti on raskas taakka, mutta huonot kumisaappaat ovat raskaammat. ...Herran rauhaa.',
      'Sunnuntaina on messu. Tule. Vaatteet päällä.',
    ],
    raili: [
      'Nuorena mie tanssin joka lauantai. Sitte se mies meni naimisiin miun siskon kans. Kumpikaan ei osannu tanssia.',
      'Mie katon ikkunasta joka päivä. Joskus siellä on joku. Yleensä Ilpo.',
      'Piirakoita on kaks tusinaa. Ei, älä ota. Ne on häihin. Jos tulee häät.',
      'Nuoret ei ossaa enää leipoa. Ne ostaa pakastepiirakoita ja ihmettelee, miks elämä on kylmä keskeltä.',
      'Miun mies sano aina, että myöhemmin. Nyt se on hautausmaalla, ja sen kaivonkansi on vieläki maalaamatta.',
    ],
    matti: [
      'Mie oon istunu tällä terassilla kolkyt vuotta. Ihmiset kysyy reittiä. En mie tiiä sitä, mutta osotan aina johonki.',
      'Kerimäen karttaa ei oo. Se on kaikkien päässä. Siks kukaan ei löydä mitään.',
      'Pirkko on miun naapuri. Ei muuta. Ihan naapuri. Se tuo miulle piirakkaa. Joka päivä. Naapurina.',
      'Mie meinasin perustaa kalastuskerhon. Sitte muistin, etten mie kalasta.',
      'Joku kolahti. Se oli varmaan tuuli. Ei, se oli Pirkko. Tai tuuli.',
      'Älä kysy siitä paketista. En mie vastaa siitä, mitä muut laittaa paketteihin.',
    ],
    hayka: [
      'Mie oon ajanu tätä reittiä yli viiskyt vuotta. Pyörä on vaihettu kolme kertaa. Mie en.',
      'Hoh! Mie olin nuorena ihan niinku sie. Paitsi etten ollu. Mie olin kauniimpi.',
      'Marjaviini on miun salaisuus. Seittemän marjaa ja yks ainesosa, jota en kerro.',
      'Jari sano kerran, ettei pyörällä saa ajaa humalassa. Mie sanoin, etten oo kokeillu muuten.',
      'Hoh. Miun polvet ennustaa säätä. Aina väärin, mutta kovalla äänellä.',
      'Mie pysähyn vaan, jos on huhu. Tai viiniä.',
    ],
    ijas: [
      'Rehtori ei ole koskaan väärässä. Rehtori on joskus eri mieltä todellisuuden kanssa.',
      'Koulun menestys on mitattavissa. Mittari on rikki, mutta menestys on mitattavissa.',
      'Ilpo on tärkein työntekijämme. Älä kerro hänelle. Hän vaatisi uuden mopin.',
      'Minä olen johtanut tätä koulua 18 vuotta. Minulla on vain yksi hius. Sen nimi on Pertti.',
      'Pokkari oli ennen oppilaani. Nyt hän on... no. Hän on iso.',
      'Opetussuunnitelma on selvä. Matematiikka, suomi, ja kaikki muu on Ilpon asia.',
    ],
    pirkko: [
      'Matti? Ei ku... naapuri. Mie vaan vien sille piirakkaa. Ei se oo mitään. Ihan naapuriapua.',
      'Kerimäellä kaikki tietää kaiken. Älä kerro tätä kenellekään.',
      'Mie luen paljon. Kirjastosta. En mie palauta niitä. Kukaan ei oo kysyny.',
      'Aaro on istunu tuossa niin kauan, että se on kiinteistöverossa.',
      'Jos Rymy haukkuu, sie oot juonu tarpeeks. Jos sie haukut takasin, mie soitan taksin.',
      'Ootko nähny miehiä, jotka ossaa ostaa kukkia? En miekään.',
    ],
    rami: [
      'Hauki tietää miusta nyt kaiken. Kaiken.',
      'En mie oo vihanen. Mie oon... kypsä. Se on eri asia.',
      'Hei, mikä siun nimi oli? Ei, älä sano vielä. Sano sitte, ku mie tunnen jalkani.',
      'Mie tiesin, että sie tuut. Tai että joku tulee. Tai että hauki alkaa puhua.',
      'Soutaminen on helppoa. Takasin tuleminen on näköjään vaikeeta. Sinappi on vaikeinta.',
    ],
    helmi: [
      'Mopolla seinään. Kolme kertaa kuukaudessa. Se on tilasto, jota ei ole vielä uskallettu julkaista.',
      'Pyörätuoli on tuossa. Se on ollut siinä niin kauan, että se näkyy rakennuspiirustuksissa.',
      'Hoitajan työ on olla rauhallinen. Siksi en katso ikkunasta, kun mopo menee ohi.',
      'Verenpaine, kuume, humala. Kaikki mitataan samalla laitteella. Se on aina oikeassa.',
      'Jos tuntuu pahalta, tule käymään. Jos tuntuu hyvältä, mene pois. Näin tämä toimii.',
    ],
    mauno: [
      'Kerran joku ilmotti varastetun pyörän. Se oli pihassa. Lukossa. Ilmottajan avaimella.',
      'Se karaokeilta -97... Se oli miun uran suurin tutkinta. Se ei edenny.',
      'Jari on innokas. Niin mieki olin, ennen. Sitte tuli keskiviikko.',
      'Kahvinkeitin on virkaiältään vanhempi ku Jari. Ja luotettavampi.',
      'Putka on meijän ylpeys. Siellä on televisio, mutta sitä ei saa kattoa.',
    ],
    taisto: [
      'Hauki on 1,3 metriä. Se on suurin koskaan pyydetty. Se oli myös ainoa.',
      'Minä olen kalastaja. Olen kertonut siitä kaikille. Kukaan ei ole kysynyt.',
      'Järvi on elämän lähde. Se on myös paikka, johon minä pudotan kaiken.',
      'Vesi on joko matalalla tai korkealla. Se on minun filosofiani.',
      'Nukun nykyään huonosti. Herään väsyneenä ja jalat märkinä. Se johtunee ilmastosta.',
    ],
    kalle: [
      'Opas näkee kaiken. Lähinnä sen, ettei tuu ketään.',
      'Ahven on parempi ku hauki. Mutta sitä ei kysytä.',
      'Mie kirjotin museon esitteen. Siinä on kaks sivua. Toinen on hauesta.',
      'Viime viikolla oli kolme kävijää. Pappi, Rami ja yks eksyny pyöräilijä.',
      'Akvaariossa on yks kala. Sen nimi on Pertti. Ei se Ijäksen Pertti. Toinen Pertti.',
    ],
    pokkari: [
      'En mie oo kiusaaja. Mie oon... pienten ihmisten asiantuntija.',
      'Jos joku kysyy, en mie itkeny. Mie hikoilin silmistä.',
      'Pesonen on miun pomo. Pesonen pelkää miuta. Se on hyvä sopimus.',
      'Mie olin ennen kuuluisa. Yhen illan. Ei, älä kysy.',
      'Dingo ymmärsi miuta. Dingo ei koskaan kysyny tyhmiä.',
      'Mie seison ja katon. Ja jos joku nauraa, mie muistan sen.',
    ],
    pesonen: [
      'Ei, älä kerro. Mie arvaan. ...Olut.',
      'Pitsa on hyvää. Ananas ei ollu miun idea. Ananas vaan tuli.',
      'Sepi ei oo asiakas. Sepi on kalustoa.',
      'Miulla on yks sääntö: ei laulua kymmenen jälkeen. Kukaan ei noudata sitä.',
      'Biljardipöytä on vinossa. En mie korjaa sitä. Se tuo luonnetta.',
      'Miulla on hanassa kolme olutta. Ne maistuu samalta, mutta mie väitän muuta.',
    ],
    sepi: [
      'Mie oon ollu täällä aina. Kysy keneltä vaan. Älä kysy Pesoselta.',
      'Miulla on vaimo. Se asuu Joensuussa. Eiku ex-vaimo. Joensuussa se silti asuu.',
      'Jakkara on perintökalleus. Isä istu tässä. Ja sitte se kaatu tästä.',
      'Hic. En mie oo humalassa. Mie oon vaan... hyvin rentoutunu.',
      'Mie tunnen kaikki, ja kaikki tuntee miut. Siks tässä vieressä on aina tilaa.',
      'Kerran mie voitin kilpailun. En muista mikä se oli. Enkä oo varma, voitinko.',
    ],
    erkko: [
      'Biljardi on matematiikkaa. Ja mie oon matemaatikko. Pallot vaan ei oo.',
      'Mie oon iso, ku mie oon syöny kaikki ne pitsat. Jokainen oli sen arvonen.',
      'Myö ollaan Pokkarin kans ku kaks isoa koiraa, jotka ei uskalla haukkua toisiaan.',
      'Sepi on miun paras kaveri. Se ei muista sitä. Mie muistan molempien puolesta.',
      'Mie oon miettiny maailman kokoa. Se on pienempi ku luulin. Tai sitte mie istun lähellä.',
    ],
    sirkka: [
      'Sairasen kaupassa on kaikkea. Paitsi sitä, mitä sie haet.',
      'Vesi on hyllyssä, ja samaa vettä tulee hanasta. En mie neuvo. Mie vaan myyn.',
      'Mie oon ollu tässä kassalla 19 vuotta. Mie tunnen jokaisen kylän ostoskorin. Siun kori on surullinen.',
      'Pesonen ostaa joka aamu tupakkaa. Ei se polta. Se vaan ostaa.',
      'Ihmiset ostaa olutta ku leipää. Ja leipää ku se ois jotain erikoista.',
      'Tavaraa on, ja ku ei oo, nii ei sitä kukaan ossaa kaivatakaan. Paitsi sie. Sie ossaat kaivata kaikkea, mikä ei oo hyllyssä.',
      'Älä juo sitä tässä. Tai juo, mutta älä kato miuta silmiin.',
    ],
    tuula: [
      'Nakki on nakki. Ja sinappi on sinappi. Paitsi nyt, ku se on loppu.',
      'Mie oon myyny nakkeja 22 vuotta. En oo syöny yhtäkään. Mie vaan katon, ku muut syö.',
      'Humalaiset tilaa aina kaks. Toinen on niille, toinen on lattialle.',
      'Kioski aukee kuudelta. Ensimmäinen asiakas on aina Sepi. Ei se osta. Se vaan kattoo.',
      'Joku kysy kerran vegenakkia. Mie suljin luukun ja mietin elämääni.',
    ],
    lasse: [
      'Hiihtoseuralla on 14 jäsentä. Niistä 11 on kuollu. Mutta kokouksissa on silti hyvä henki.',
      'Latuja on 40 kilometriä. Niistä 38 on mutaa. Hiihtäjä näkee lumen, jota ei oo.',
      'Mie oon puheenjohtaja, ku olin se ainoo, joka tuli kokoukseen.',
      'Kerimäen urheilukenttä on maan paras hiihtostadion. Lunta ei oo, mutta pito on loistava.',
      'Mie voitin kerran SM-hopeaa. Veteraanisarjassa. Myö oltiin kaks. Se toinen ei ees tienny kilpailevansa.',
      'Hiihtäjä ei pysähy. Hiihtäjä vaan hidastaa, kunnes joku huomaa.',
    ],
    aaro: [
      'Kysy mitä vaan Wanhasta Koirasta. Ei, älä kysy. Mie kerron kuitenki.',
      'Wanha Koira rakennettiin 1923. Tai 1932. Mie olin paikalla. Tai sitte luin siitä kyltistä.',
      'Kermakannu tuli remontissa 1971. Sen suunnitteli arkkitehti, joka ei käyny täällä koskaan.',
      'Koira on elävä. Tai täytetty. Mie en oo varma, eikä oo koirakaan.',
      'Kellarissa on kuulemma aarre. Siellä on perunoita. Mutta ne on tosi vanhoja.',
      'Mie oon käyny täällä joka päivä viistoista vuotta. Kotona luullaan, että mie oon töissä.',
      'Pesonen on kilpailija. En mie sano siitä enempää. Sillä on jukeboksi.',
    ],
    hirvi: [
      '*Hirvi mulkaisee. Se ei näytä peloissaan olevalta.*',
      '*Hirvi pureskelee jotain. Se on todennäköisesti Matin postilaatikko.*',
      '*Hirvi puhaltaa nenästään. Se haisee metsältä ja kunnianhimolta.*',
      '*Hirvi vilkaisee tietä ja sitten sinua. Se on vähän pettynyt molempiin.*',
    ],
    kalamies: [
      'Ahven ei ota, hauki ei ota. Taisto ottaa, mutta vaan nokkaansa.',
      'Mie oon kalastanu täällä nelkyt vuotta. Kalat on oppinu siitä enemmän ku mie.',
      'Vene vuotaa. Mie en. Tai no, vähän.',
      'Älä kerro Kostille, että mie annan kalaa ilmaseks. Sen mielestä se on rikos.',
    ],
    haat: [
      'Onnea ja iloa! Ota kuohuviiniä. Ei, se loppu. Mutta onnea ja iloa!',
      'Morsian on miun serkun tytär. Tai joku semmonen. Mie tulin vaan syömään.',
      'Häät on ku hautajaiset, mutta ruoka on parempaa.',
      'Missä se bändi on? Tuolla. Soittaa humppaa. Aina.',
    ],
    opa: [
      'Saab on ku hyvä viini. Se paranee iän myötä. Tai ainaki ruostuu arvokkaasti.',
      'En mie oo velkaa kenellekään. Miulla on vaan... ajotusongelma.',
      'Kysykö joku miuta? Ei? Hyvä. Jatketaan samaan malliin.',
      'Miun auto on miun koti. Miun koti on miun auto. Ja kala on miun menneisyys.',
      'Auto on puhas. Auto on aina puhas. Älä kato sitä liian tarkkaan.',
    ],
    kosti: [
      'Tuoretta kalaa! Eilen vielä uiskenteli. Nyt uiskentelee vähän vähemmän.',
      'Mie lähetin Opalle laskun. Se lähetti takasin joulukortin.',
      'Muna on aseena aliarvostettu. Ja hyvää proteiinia, sanoo Kauppinen.',
      'Kala ei valehtele. Opa kyllä.',
    ],
    uolevi: [
      'Uimakausi alko vuonna 1962 ja jatkuu edelleen.',
      'Vesi on 17 astetta. Se on lämmin. Se on melekeen kuuma. Älä kysy keneltäkään muulta.',
      'Mie oon pelastanu täällä yhen ihmisen. Se seiso pohjassa koko ajan.',
      'Kirkkorannassa on Kerimäen puhtainta vettä. Jouhenjoki on... mielipidekysymys.',
      'Ankat on miun työkavereita. Ne on laiskoja.',
    ],
  };

  // ---- Barks: what passers-by shout as you walk past ------------------------
  const barks = {
    normal: [
      'Päivää!', 'Moi.', 'Kaunista päivää.', 'Taas se sama kylä.', 'Mitäs kuuluu?', 'Ei kai taas sada.',
      'Onko kaikki hyvin?', 'Jaa, siekö se olit?', 'Sie siinä.', 'Huomenta. Tai iltapäivää. Ihan sama.',
    ],
    naked: [
      'Voi hyvänen aika!', 'Hei! Pukeudu!', 'En mie nää mitään. En nää!', 'Onko tää taidetta?', 'Lapset, kattokaa muualle!',
      'Onko siulla hanan kuva niskassa?', 'Lämmin on, mutta ei sentään näin lämmin.',
    ],
    drunk: [
      'Menee jo hyvin.', 'Hoh, kaksi! Ei, yksi.', 'Älä kaadu. Tai kaadu, mutta toisaalle.', 'Hei, humalainen! Moi!',
      'Se väittää olevansa selvä. Kaikki väittää.', 'Pitäis soittaa jollekin.',
    ],
    vehicle: [
      'Hei! Hidasta!', 'Onko siulla ajokortti? Ei, älä vastaa.', 'Miun polvi!', 'Mopolla ei ajeta kävelytiellä!', 'Soitan Jarille!',
    ],
    wanted: [
      'Poliisi on perässä!', 'Juokse!', 'En mie nähny mitään. En!', 'Siellä tulee se Jari!',
    ],
  };

  // ---- Surreal talk: what people say to you when you are far gone ---------------
  const surreal = [
    'Kirkko käveli tänne. Se oli pahoillaan.',
    'Sie oot kala. Mie oon myös kala. Kaikki ollaan kaloja.',
    'Kuu on nakki. Kukaan ei uskonu miuta.',
    'Hauki sano, että siulla on hieno nenä.',
    'Maanantai on vuosi 1987 kolmen sekunnin ajan.',
    'Pesonen on iso olut. Iso olut on Pesonen.',
    'Taivas on lattialla. Katso alas!',
    'Kaikki kellot soi taaksepäin.',
    'Mikä siun nimi oli? Se on tiistai.',
    'Mie nukun. Sie näet unta. Kumpi meistä on pubi?',
    'Väritkö? Ne tuli takasin. Ne toi kaverit.',
    'Jänikset pitää kokousta. Sie oot esityslistalla.',
    'Miun varjo lähti kauppaan. Se ei oo palannu.',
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
    smell: ['Anteeksi, mutta te tuoksutte Jouhenjoelta. Kirkkoranta on aivan lähellä, ja se on ilmainen.'],
    flat: ['Näytätte siltä, että olette herännyt suihkun lattialta. Sen tunnistaa ryhdistä.'],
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
  const DIALECT = /(^|[^a-zåäö])(mie|sie|oo|miun|miuta|miut|miulla|miulle|siun|siuta|siut|siulla|siulle|toi|sano|palannu|tuli takasin)(?![a-zåäö])/i;
  const surrealFor = (n) => (formal(n) ? surreal.filter((s) => !DIALECT.test(s)) : surreal);

  // ---- Logic ---------------------------------------------------------------

  // Shuffled bag: every line once before any repeats; never the same line twice in a row.
  function bagPick(n, key, arr) {
    n.flags.bags = n.flags.bags || {};
    let bag = n.flags.bags[key];
    if (!bag || !bag.length || bag.some((i) => i >= arr.length)) {   // used up, or the pool has shrunk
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
    const pool = idle[n.talk || n.id] || [];
    // 0. Nothing new to tell (`small`): one line from a bag that holds the character's stock
    //    phrases and idle lines, so nothing repeats before everything has been said.
    const small = !first && res && res.small;
    if (small) out.splice(out.length - own, own, { who: n.name, text: bagPick(n, 'small', res.small.concat(pool)) });
    // 1. Reaction to your state, in front (rarely on a first meeting)
    if (Math.random() < (first ? 0.3 : 0.7)) {
      const r = pickReaction(g, n);
      n.flags.said = n.flags.said || {};
      // The same person rarely remarks on the same thing twice, and the village shares one bag of lines.
      if (r && (!n.flags.said[r.key] || Math.random() < 0.3)) {
        n.flags.said[r.key] = true;
        const own2 = !r.to && formal(n);
        g.flags.reactionBag = g.flags.reactionBag || {};
        out.unshift({ who: n.name, text: bagPick({ flags: g.flags.reactionBag }, (own2 ? 'formal-' : '') + r.key, own2 ? formalReactions[r.key] : r.lines) });
      }
    }
    // 2. Short repeat conversation: add a varied idle line
    const menu = () => out.findIndex((l) => l.opts);          // nothing is added after a question to the player
    if (!first && !small && own <= 2 && pool.length && menu() < 0) {
      out.push({ who: n.name, text: bagPick(n, 'idle', pool) });
    }
    // 2b. Far gone: people start saying nonsense
    if (g.promille > 1.5 && Math.random() < Math.min(0.8, (g.promille - 1.2) * 0.35)) {
      out.splice(Math.min(out.length, 1), 0, { who: n.name, text: U.pick(surrealFor(n)) });
    }
    // 3. Gossip about what you did, at the end
    if (!first && !n.animal) {
      const gl = pickGossip(g, n);
      if (gl) out.splice(menu() < 0 ? out.length : menu(), 0, { who: n.name, text: gl });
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
