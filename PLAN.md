# Grand Theft Kerimäki: vaiheistus

Tämä on työjärjestys. Jokainen vaihe jättää pelin pelattavaan tilaan. Ruksit päivitetään sitä mukaa kuin vaiheet valmistuvat.

## Työtavat (yön yli ajettaessa)

- Vaiheet tehdään järjestyksessä. Yksi vaihe kerrallaan, ei rinnakkain.
- Jokaisen vaiheen lopuksi:
  1. `node --check` kaikille tiedostoille.
  2. Savutestit (`tests/`) ajetaan. Testit tallennetaan projektiin, ei väliaikaiskansioon.
  3. Headless-Chromella otetaan ruutukaappaukset uusista asioista ja katsotaan ne.
  4. `PLAN.md`:n ruksit ja `CHANGELOG.md` päivitetään.
- Jos jokin ei toimi eikä korjaudu kohtuullisessa ajassa, se merkitään `PLAN.md`:hen avoimeksi ja siirrytään eteenpäin. Peliä ei jätetä rikki.
- Ei riippuvuuksia, ei build-vaihetta. Kaikki relatiivisilla poluilla, jotta GitHub Pages toimii sellaisenaan.
- Muutokset pidetään pieninä ja datavetoisina (`world.js`, `dialogue.js`, `items.js`), kuten tähänkin asti.
- Ei kysymyksiä yön aikana. Oletukset on kirjattu tähän tiedostoon.

## Vaihe 0: Talous ja pohja

Rahaa on nyt liikaa (noin 40 € tarjolla, pitsa 12 €).

- [x] Pitsan hinta 12 € → **20 €**. Aloitusraha 4 € pysyy.
- [x] Palkkiot noin puoleen: paketin pysähdykset 2–3 €, Pokkarin vaitiolo 6 €, muut 3–4 €. Tarjolla yhteensä noin 30 €, eli tarvitaan noin 5–6 palvelusta.
- [x] Pullot 1 € ja vain kaksi kappaletta.
- [x] Rahanmenoa: sakot (poliisi), tiskiltä lisäolut 4 €, sammumisessa menetetään osa rahoista.
- [x] Palkkiot ja hinnat keskitetään yhteen paikkaan (`js/config.js`), jotta säätö on helppoa.
- [x] Siirrä savutestit projektiin (`tests/smoke.js`, `tests/screens.sh`). Testit eivät saa riippua väliaikaiskansiosta.
- [x] `CHANGELOG.md` aloitetaan.

## Vaihe 1: Jahtimoottori ja poliisi

Yleinen jahtaus-AI, jota käyttävät sekä poliisi että myöhemmin Ilpo.

- [x] Jahtaaja-NPC: tilat `idle → alert → chase → catch → cooldown`. Nopeus, näkökenttä ja kantama ovat dataa.
- [x] Törmäyskäyttäytyminen: jahtaaja väistelee seiniä (yksinkertainen ohjautuminen, ei reitinhakua).
- [x] Karkaaminen: pääset pakoon, kun olet riittävän kaukana tarpeeksi kauan, menet sisätilaan tai hyppäät ajoneuvoon, jota jahtaaja ei saa kiinni.
- [x] **Kyläpoliisi:** ilmestyy, kun ajat humalassa (> 0,5 ‰) tai ajat jonkun päälle. Aluksi jalan, kovemmassa tilanteessa poliisimopolla.
- [x] Kiinniotto: sakko (esim. 8 €, vähemmän jos rahaa on vähän), promillemittaus, hauska dialogi, puhallus. Jos rahat eivät riitä, otetaan esine tai yö putkassa (herää poliisiasemalta, katso vaihe 2).
- [x] Poliisi-NPC:t ja dialogi (esim. poliisi on Håykän veljenpoika: "En ole nähnyt mitään, mutta puhalla").
- [x] HUD: pieni varoitus kun poliisi huomaa.

## Vaihe 2: Sammuminen ja herääminen eri paikoista

Nykyinen sammuminen siirtää vain vähän sivuun. Tehdään siitä oma, monipuolinen järjestelmä.

- [x] Datavetoinen herätyspaikkataulukko (`world.js`: `wakeSpots`). Jokaisella paikalla on sijainti, kohtaus, dialogi ja seuraus.
- [x] Paikkoja (valitaan sattumanvaraisesti, painotettu sijainnin mukaan):
  - [x] **Koulu** (oma suosikki): heräät luokasta oksennettuna. **Ilpo jahtaa** sinua siivousvälineiden kanssa. Pääset pois ovesta tai Ilpo saa sinut kiinni (lattianpesu = aikaa ja rahaa pois).
  - [x] **Kirkon penkki:** Kauko herää, Pappi on närkästynyt.
  - [x] **Järven ranta** kalamuseon takana: Taisto ihmettelee. Märät vaatteet.
  - [x] **Stadionin maali.**
  - [x] **Europubin vessa.** Pokkari vahtii ovella.
  - [x] **Poliisiasema (putka):** jos poliisi sai kiinni.
  - [x] **Muurahaiskeko** (paluu alkuun, mutta vaatteet ovat tallessa).
  - [x] **Traktorin kuormalavalla** (traktori on liikkunut itsestään).
- [x] Seuraukset vaihtelevat: rahaa katoaa, esine häviää (esim. vaate), promillet putoavat, krapula nousee, joskus löytyy jotain (bonus).
- [x] Oksennus: pieni visuaalinen jälki lattialle. Näkyy sammumispaikalla.
- [x] Ilpon jahti: käyttää vaiheen 1 jahtimoottoria.

## Vaihe 3: Äänet

Ei äänitiedostoja. Kaikki WebAudiolla syntetisoituna (pieni, ei lataamista, toimii offline ja GitHub Pagesissa).

- [x] `js/audio.js`: master-ääni, mykistys (M), aloitus käyttäjän ensimmäisestä napautuksesta (selainten vaatimus).
- [x] Tehosteet: askeleet, esineen nosto, raha, ovi, jukeboksi, törmäys, tööttäys, kello (kirkonkello oikeasti soi), poliisisireeni, oksennus.
- [x] Moottorit: mopo (korkea), traktori (matala jyske), nopeuden mukaan.
- [x] Dialogiäänet: jokaiselle hahmolle oma "puhetonaliteetti" (hupaisa blip-ääni, kuten vanhoissa peleissä).
- [x] Musiikki: pieni proseduraalinen humppa/iskelmä-silmukka ulkona, jukeboksilla soi oikeasti, kirkossa urut, pubissa taustakohinaa.
- [x] Humala vaikuttaa ääneen: matalapäästösuodin, äänenkorkeuden huojunta, kaiku kovassa humalassa.
- [x] Äänenvoimakkuuden säätö HUD:ssa.

## Vaihe 4: Mobiili ja GitHub Pages

- [x] **Kosketusohjaus:** virtuaalinen ohjaussauva (vasen peukalo), toimintopainikkeet E (puhu/nouse) ja juoksu (oikea peukalo), Tab-nappi tehtävänuolelle. Näkyvät vain kosketuslaitteella.
- [x] Dialogin etenemisen napautus. Valikot ja nappulat tarpeeksi isoja.
- [x] Responsiivinen asettelu: pysty- ja vaakatila, `viewport`-meta, ei tuplanapautuszoomia, `touch-action: none`, ei sivun vierittymistä.
- [x] Koko näytön tila ja pysty-/vaakakehotus.
- [x] Suorituskyky: törmäysruudukko (spatial grid) staattisille esteille, `filter`-tehosteiden vara-ratkaisu (Safari/mobiili), tarvittaessa matalamman resoluution tila.
- [x] Tallennus (`localStorage`): automaattinen tallennus, "Jatka"-painike, nollaus. Välttämätön mobiilissa, koska välilehti voi kuolla.
- [x] PWA: `manifest.webmanifest`, ikonit (generoidaan canvasilla), service worker offline-käyttöön, "Lisää kotinäytölle".
- [x] GitHub Pages -valmius: kaikki polut relatiivisia, `.nojekyll`, README:ssä julkaisuohje, valinnainen GitHub Actions -workflow.
- [x] Testaus mobiilikoossa headless-Chromella (laiteemulaatio, kosketustapahtumat).

## Vaihe 5: Lisää dialogia

- [x] Reaktiojärjestelmä: NPC:t reagoivat pelaajan tilaan. Humalaan, vaatteisiin, ajoneuvoon (ajat mopolla heidän viereensä), rahamäärään, tehtävien tilaan, siihen onko Pokkarin salaisuus tiedossa.
- [x] Jokaiselle hahmolle 4–8 vaihtuvaa toistolinjaa (ei sama lause joka kerta) sekä oma tyyli.
- [x] Hahmojen väliset viittaukset (juoru kiertää: Håykkä tietää kaiken).
- [x] **Ambient-hahmot:** ohikulkijat ja kylänmiehet, jotka heittävät yhden repliikin ohi mennessä (puhekuplana).
- [x] Uusia hahmoja: kaupan kassa (siirretty vaiheeseen 6, tulee K-marketin mukana), nakkikioskin pitäjä, hiihtoseuran pj, viina-Aaro (vitsi: aina sama kaveri joka tietää kaiken Wanhasta Koirasta).
- [x] Pesosen tarjoilijadialogi laajennetaan: lisätilauksia ja kommentteja, jos juot tiskillä.
- [x] Roisi huumori säilyy (K-18), mutta ei kohdistu todellisiin ihmisiin muuten kuin lempeän naapurisovun hengessä.

## Vaihe 6: Syvyys ja silmänruoka

Ideoita, tehdään tässä järjestyksessä niin pitkälle kuin ehditään.

- [x] **Kauppa / K-market:** osta vettä, nakki, kahvi (selvittää), lisää olutta. Rahaa kuluu.
- [x] **Nakkikioski** stadionin lähellä: nakki + kahvi vähentää krapulaa.
- [x] **Kellonaika ja päivänvalo:** päivä kuluu, ilta tummuu (kerros päälle), pubi sulkeutuu, yöllä poliisi aktiivisempi.
- [x] **Satunnaiset tapahtumat:** hirvi tiellä, hääkulkue, traktori jumissa, kalamies tarjoaa kalaa.
- [x] **Minipelit (tikanheitto tehty; biljardi, pullonpalautus ja kalastus jäivät auki):** tikanheitto pubissa (humala heiluttaa tähtäintä), biljardi Erkon kanssa, pullonpalautusautomaatti, kalastus.
- [x] **Lisää ajoneuvoja (polkupyörä tehty; soutuvene ja potkukelkka jäivät auki):** potkukelkka (talvi?), soutuvene järvelle, polkupyörä (Håykän vuokra).
- [ ] **Varasto (EI tehty, jätetty tietoisesti: esineet käytetään heti, joten luettelolle ei ole tarvetta):** pieni esineluettelo (nalle, vaatteet, avain).
- [x] **Useita loppuja:** pitsa ja olut (nykyinen), putka (sakot), järvi (sammuit veteen), Pokkarin salaisuus (nalle-loppu), kokonaan alasti paikalla (viimeinen jätetty pois: Harjumajan portti estää alastomana etenemisen).
- [x] **Saavutukset:** "Kolhi 5 kyläläistä", "Heräsit kolmesta eri paikasta", "Sammuit ennen kymmentä".
- [x] **Sauna Harjumajalla:** selvittää hitaasti, mutta Reijo on siellä.

## Vaihe 7: Viimeistely ja QA

- [x] Tasapainotus (`tests/balance.js`): raha, humalan vaikeus, poliisin hankaluus, tehtävien määrä.
- [x] Kaikkien sisätilojen ja hahmojen läpikäynti ruutukaappauksin (`tests/screens.sh`).
- [x] Suorituskyvyn tarkistus (logiikka ~0,05 ms/ruutu, `tests/fuzz.js`).
- [x] Mobiili- ja pöytäkonetestaus (emuloidut koot, kosketustestit `tests/mobile.js`; oikeaa laitetta ei ollut käytettävissä).
- [x] README ja DESIGN ajan tasalle, `CHANGELOG.md` viimeistellään.

## Oletukset (kirjattu, jotta ei tarvitse kysyä)

| Asia | Oletus |
| --- | --- |
| Pitsan hinta | 20 € |
| Versionhallinta | Paikallinen git (käyttäjän lupa). Yksi commit per vaihe, ei pusketa minnekään. Ennen vaihetta tehdään lähtötilan commit |
| Ääni | Kaikki synteettistä (WebAudio), ei ulkoisia tiedostoja |
| Kieli | Pelin teksti suomeksi, koodikommentit englanniksi |
| Mobiili | Selain (Safari/Chrome), ei natiivia sovellusta |


# Kimmo-päämäärä (vaiheet 9–14)

Pelin lopullinen tavoite vaihtuu: pitsa ei ole enää päämäärä vaan yksi vaihtoehtoisista lopuista ("luovutit"). Uusi tavoite: **löydä Kimmo**, kaveri joka katosi viime yönä. Vihjeet kerätään kyläläisiltä, ja pelaaja näkee ne muistikirjasta (näppäin J, kosketuksella nappi).

## Tarina (totuus)

Viime yönä sinä ja Kimmo olitte Europubissa. Kimmo voitti Erkon tikassa, ja Viina-Aaro haastoi hänet varastamaan Pokkarin lapsuuden nallen (Nalle-Pekka). Kimmo onnistui, juoksi Pokkarin edeltä Harjumajalle ja pakkasi nallen Reijon paketiksi ("kierrätä tätä kylällä"). Sitten sauna, jossa sinä sammuit ja heräsit muurahaiskekoon. Kimmo lähti pyyhe päällä, vei Taiston soutuveneen ja museon täytetyn hauen ja nukahti veneeseen laiturille. Pokkari etsii häntä yhä.

## Vihjeet (`GTK.clues`, `js/clues.js`)

Pääpolku (9) ja sivuvihjeet (3). Vihje on aina yksi kyläläisen lause, ja muistikirja näyttää löytämättömistä pienen vihjeen siitä, mistä kannattaa kysyä.

| id | Kellonaika | Mistä | Edellytys |
| --- | --- | --- | --- |
| sauna | 02:00 | Reijo | puettu |
| pubi | 18:30 | Pesonen | pääsy pubiin |
| tikka | 21:00 | Erkko | heitä tikkaa kerran tai tarjoa shotti |
| haaste | 23:30 | Viina-Aaro | osta hänelle shotti |
| pokkari | 03:30 | Pokkari | nalle toimitettu (paketti 6) |
| kirkko | 05:00 | Kauko | sauna-vihje |
| nakit | 06:00 | Tuula | sauna-vihje, osta nakki |
| hayka | 06:30 | Håykkä | kaksi vihjettä |
| vene | 07:00 | Taisto | kaksi näistä: nakit, hayka, pokkari, kirkko |
| taulu (sivu) | 03:30 | Liitutaulu | Ijäksen tehtävä |
| ilpo (sivu) | 04:00 | Ilpo | sauna-vihje |
| poliisi (sivu) | – | Mauno | – |

Vihje "vene" paljastaa laiturin ja Kimmon. Kimmo nukkuu veneessä museon takana, ja loppu (`kimmo`) vaihtelee: nalle palautettu / ei, hauki palautettu / ei, pitsa tuotu / ei.

## Vaiheet

- [x] **Vaihe 9: perusta.** `js/clues.js` (vihjedata, `find`, `nextLead`), `js/journal.js` (muistikirja J + valintavalikko `g.openMenu`), HUD-rivi "VIHJEET n/12", uusi tavoite-nuoli (Tab vaihtaa tehtävä/Kimmo), alkuteksti, tallennus, testit.
- [x] **Vaihe 10: talous.** Pulloja ~24 kylälle, pantti K-marketissa (1 € / 2 pulloa), pubien tiski (olut 4 €, shotti 2 €, pitsa = luovutusloppu), Pokkarin sisäänpääsy, tasapainotus.
- [x] **Vaihe 11: vihjeet pelaajalle.** Kaikki 12 vihjettä hahmoihin, repliikit, sivuhahmojen reaktiot, vihjeiden portit.
- [ ] **Vaihe 12: loppu.** Laituri ja soutuvene, Kimmo, hauki pois museosta, Pokkari laiturilla, loppu `kimmo` ja sen variantit, saavutukset.
- [ ] **Vaihe 13: sivutarinat ja grafiikka.** Vähintään kolme sivutarinaa (esim. Hauki-murha, Sepin jakkara, Pirkon ja Matin kukat), grafiikan parannuksia (veden animaatio, savu, linnut, yötaivas, tuuli puissa).
- [ ] **Vaihe 14: viimeistely.** Testit, tasapainotus, fuzz, README/DESIGN/CHANGELOG, ruutukaappaukset.
