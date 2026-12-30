# Grand Theft Kerimäki: suunnitelma

## Idea

Törkeähuumoriinen (K-18) ylhäältä kuvattu seikkailupeli Kerimäen paikoista. Sankari herää krapulassa Harjumajalla ja haluaa Europubiin pitsalle ja oluelle. Matkalla tapahtuu kaikenlaista, ja juominen vaikuttaa pelattavuuteen.

## Nykyinen prototyyppi

- Yksi ulkoalue: Harjumaja, koulu, kirkko, stadion, Wanha Koira, Europub, kalamuseo.
- Mittarit: krapula, promillet, raha.
- Humala: kuvan huojunta, tuplakuva, sumennus, ohjauksen harhailu, kompastelu, silmien sulkeutuminen.
- Krapula: tumma sykkivä reunavinjetti, vihertävä sävy, hitaampi liikkuminen.
- Ajoneuvot: mopo ja traktori. Humalassa ajoneuvo vetää sivuun. NPC:t lentävät, jos ajat päälle.
- Tavoite (nykyinen): kerää 20 € palveluksilla, pääse Pokkarin ohi (ei liian humalassa), tilaa pitsa ja olut Pesoselta, odota keittiötä, hae pitsa.
- Rahaa saa palveluksilla (pulloja on vain kaksi):
  - **Kiertävä paketti:** Reijo → Ilpo → Pappi → Raili → Matti → Pokkari. Jokainen maksaa kuljetuksesta ja ohjaa eteenpäin. Käänne: paketissa on Pokkarin lapsuuden Nalle-Pekka. Pokkari maksaa 5 € vaitiolorahaa ja päästää sisään.
  - **Mauri-kissa:** Raili maksaa 5 €, kun tuot karanneen kissan stadionin takaa.
  - **Kaksi olutta:** Matti maksaa 5 €, kun juot hänen puolestaan kaksi olutta.
- Alku: herääminen alasti muurahaiskeosta. Harjumaja on suljettu, kunnes löytyy kengät, housut ja paita (paita majalta).
- Lisää palveluksia: Ijäs (pyyhi taulu), Pappi (soita kellot), Pirkko (peri Matin velka).
- Humalassa puhe on epäselvää, yli 1,8 promillella näkee harhoja (norsu, lentävä kala, Nalle-Pekka) ja yli 2,9 promillella sammuu (taskut tyhjennetään, herätään lähistöltä).
- Humala vaikuttaa jo ulkona: ohjaus harhailee, hahmo kompastelee, ja yli 1,3 promillella ohjaus kääntyy hetkeksi päinvastaiseksi.
- Europubin sisätila: tiski, jakkarat, pöydät, biljardipöytä, jukeboksi, tikkataulu (tikanheitto-minipeli).

## Toteutetut lisäykset (vaiheet 1-7)

- **Poliisi (Jari)** jahtaa, kun ajat humalassa tai ajat ihmisten päälle. Karkaa etäisyydellä tai piiloutumalla sisälle. Kiinnijäänti: puhallus, sakko, ajoneuvo takavarikkoon, rahattomana yö putkassa. Yöllä poliisi on innokkaampi.
- **Sammuminen:** herää eri paikoista (koulu oksennettuna ja Ilpo jahtaa, kirkko, ranta, stadionin maali, pubi, muurahaiskeko, traktorin lava, Harjumaja). Sammuminen maksaa kaksi tuntia.
- **Äänet:** kaikki WebAudiolla syntetisoitu. Askeleet, moottorit, kellot, sireeni, hahmokohtaiset puheäänet, humppa/iskelmä/urut. Humala tukahduttaa ja kaikuttaa äänen. M mykistää.
- **Mobiili ja GitHub Pages:** kosketusohjaus, automaattitallennus ja Jatka-painike, PWA (offline), valmis Actions-työnkulku.
- **Dialogi:** reaktiot pelaajan tilaan (alasti, humalassa, märkä, etsintäkuulutettu, ajoneuvo vieressä), juorut tekemisistäsi (Håykkä tietää kaiken), 4-8 toistolinjaa hahmoa kohden, ohikulkijoiden huudot.
- **Uudet paikat ja hahmot:** K-market (Sirkka, hyllyt), nakkikioski (Tuula), poliisiasema (Mauno), Lasse (hiihtoseura), Viina-Aaro (Wanha Koira), Seppo, Aune ja Tapio kävelevät kylällä.
- **Vuorokausi:** peli alkaa klo 10, iltaisin pimenee, Europub sulkeutuu klo 02 ja yö päättyy uuteen aamuun (päivälaskuri).
- **Satunnaiset tapahtumat:** hirvi tiellä, kalamies, hääkulkue.
- **Muuta:** polkupyörä, sauna (selvittää), neljä loppua (pitsa, nalle, putka, järvi), 18 saavutusta.

## Auki jääneet ideat

Varasto-ikkuna, soutuvene ja potkukelkka, biljardi Erkon kanssa, kalastusminipeli, toimiva pullonpalautus, alaston loppu, pesäpallo stadionilla, isompi kartta.

## Hahmot

| Hahmo | Rooli |
| --- | --- |
| Pokkari | Iso koulukiusaaja, nykyään Europubin portsari |
| Pesonen | Tarjoilija tiskillä. Pesonen on Pesonen |
| Sepi | Paikallinen juoppo, pieni turaparta, istuu jakkaralla |
| Erkko | Paikallinen juoppo, iso mies, pelaa biljardia |
| Ilpo | Koulun talkkari |
| Ijäs | Kalju iso mies, koulun rehtori. Maksaa taulun pyyhkimisestä |
| Håykkä | Mummeli, joka polkee polkupyörällä kylältä kylälle. Tarjoaa marjaviiniä |
| Pirkko | Wanhan Koiran emäntä. Perii Matin velkaa |
| Kauko, Taisto | Kirkon suntio (nukkuu) ja kalamuseon opas |
| Reijo, Pappi, Raili, Matti, Kalle | Sivuhahmot ulkona |

## Jatkokehitys (ehdotettu järjestys)

1. **Sisätilat:** Europub, Wanha Koira, kirkko, koulu, kalamuseo ja Harjumaja ovat tehty. Seuraavaksi stadionin katsomo, Ilpon varasto ja kellari.
2. ~~Poliisi~~ (tehty).
3. **Tehtävät:** sivutehtäviä NPC:iltä (esim. hae Pirkon kassi, tuo kalaa museolle). Tehtäväjärjestelmä dialogidatan päälle.
4. **Minipelit:** pesäpallo stadionilla, kalastus, pullonpalautus, tikanheitto pubissa.
5. ~~Ääni~~ ja ~~tallennus~~ (tehty).
7. **Maailma:** isompi kartta, Puruvesi-järvi (soutuvene), sää ja vuorokaudenaika.
8. ~~Kosketus~~ (tehty).

## Tekniset huomiot

- Ei build-vaihetta. Tiedostot ladataan script-tageilla globaalin `GTK`-nimiavaruuden alle, joten peli toimii suoraan `file://`-osoitteesta.
- Maailma on dataa (`js/world.js`). Jos kartta kasvaa liikaa, siirretään Tiled-kartoille ja ladataan JSON.
- Staattinen maailma paistetaan kerran offscreen-canvasiin. Liikkuvat asiat piirretään sen päälle y-järjestyksessä.
- Törmäys on akselikohtainen laatikkotesti, jota nopeuttaa 64 px:n ruudukkoindeksi (`gridFor` in `js/game.js`).
- Testit ajetaan Nodessa ilman selainta (`tests/all.sh`): tynkä-DOM, satunnaispeli (`tests/fuzz.js`) ja kuvakaappaukset headless-Chromella (`tests/screens.sh`).
- Jos taiteeseen halutaan oikeat spritet, korvataan `drawPerson`, `drawTree` jne. `drawImage`-kutsuilla. Pelilogiikkaan ei tarvitse koskea.
