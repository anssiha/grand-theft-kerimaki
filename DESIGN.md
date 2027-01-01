# Kerimäki Noir: suunnitelma

## Idea

Törkeähuumoriinen (K-18) ylhäältä kuvattu seikkailupeli Kerimäen paikoista. Sankari herää krapulassa Harjumajalla, eikä ystävä Kimmo ole missään. Peli päättyy, kun Kimmo löytyy. Matkalla tapahtuu kaikenlaista, ja juominen vaikuttaa pelattavuuteen.

## Nykyinen prototyyppi

- Yksi ulkoalue: Harjumaja, koulu, kirkko, stadion, Wanha Koira, Europub, kalamuseo.
- Mittarit: krapula, promillet, raha.
- Humala: kuvan huojunta, tuplakuva, sumennus, ohjauksen harhailu, kompastelu, silmien sulkeutuminen.
- Krapula: tumma sykkivä reunavinjetti, vihertävä sävy, hitaampi liikkuminen.
- Ajoneuvot: mopo ja traktori. Humalassa ajoneuvo vetää sivuun. NPC:t lentävät, jos ajat päälle.
- Tavoite: löydä Kimmo (ks. alla Kimmo-juoni). Pitsan tilaaminen Europubissa on edelleen mahdollista, mutta se on luovuttamisloppu.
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
- **Äänet:** kaikki WebAudiolla syntetisoitu. Askeleet, moottorit, kellot, sireeni, hahmokohtaiset puheäänet, humppa/iskelmä/urut. Humala tukahduttaa ja kaikuttaa äänen. M mykistää, ja asetukset ovat valikossa.
- **Mobiili ja GitHub Pages:** kosketusohjaus, automaattitallennus ja Jatka-painike, PWA (offline), valmis Actions-työnkulku.
- **Dialogi:** reaktiot pelaajan tilaan (alasti, humalassa, märkä, etsintäkuulutettu, ajoneuvo vieressä), juorut tekemisistäsi (Häykkä tietää kaiken), 4-8 toistolinjaa hahmoa kohden, ohikulkijoiden huudot.
- **Uudet paikat ja hahmot:** Sairasen kauppa (Sirkka, hyllyt), nakkikioski (Tuula), poliisiasema (Mauno), Lasse (hiihtoseura), Viina-Aaro (Wanha Koira), Seppo, Aune ja Tapio kävelevät kylällä.
- **Vuorokausi:** peli alkaa klo 10, iltaisin pimenee, Europub sulkeutuu klo 02 ja yö päättyy uuteen aamuun (päivälaskuri).
- **Satunnaiset tapahtumat:** hirvi tiellä, kalamies, hääkulkue.
- **Muuta:** polkupyörä, sauna (selvittää), viisi loppua (Kimmo, pitsa, nalle, putka, järvi), 29 saavutusta.

## Kimmo-juoni (vaiheet 9-14)

- **12 vihjettä** (`js/clues.js`): pubi, tikka, haaste, sauna, pokkari, taulu, ilpo, kirkko, nakit, hayka, vene, poliisi. Osa vihjeistä vaatii toisia (sauna avaa nakit, kirkon ja Ilpon; vene vaatii kaksi järvivihjettä). Vihjeet annetaan kyläläisten dialogissa (`GTK.dialogue.clueGivers`).
- **Päiväkirja (J):** tavoite, seuraava johtolanka, löydetyt vihjeet kokonaan ja löytämättömät vihjeen kera, avoimet palvelukset ja sivutarinat.
- **Talous:** 26 pulloa kylällä (2 pulloa = 1 € kaupassa), olut 4 €, shotti 2 €, Pokkarin ovimaksu 2 €.
- **Loppu:** Kimmo nukkuu soutuveneessä laiturin päässä museon takana, täytetty hauki kainalossa. Lopussa valitaan haukensa kohtalo (museoon, järveen, Kimmolle). Lopputeksti riippuu myös siitä, palautuiko Pokkarin nalle.
- **Sivutarinat:** Sepin kultahammas, hauki-murha (Taisto on unissakävelijä), Matin kukat Pirkolle.
- **Tunnelma:** järven kimallus, savu piipuista, linnut, tulikärpäset yöllä ja tuulessa huojuvat puut.
- **Aloitus:** herääminen Kimmon kämpän kylpyhuoneessa (lähikamera). Vaatteet etsitään kämpästä, ovenkahva löytyy jääkaapista.
- **Luonto:** Jouhenjoki (likainen, jättää hajun), Kirkkolampi (peseytyminen, ankat), jänikset, kukkaniityt, sade.
- **Päivärytmi:** kyläläisillä on työajat (kioski, koulu, kauppa, kirkko), Pirkko ja Tuula menevät yöksi kotiin, Mauno juo illalla Wanhassa Koirassa ja Taisto kävelee unissaan museon luona. **Muistikuvat:** jokaisesta vihjeestä näytetään lyhyt takauma.
- Terveyskeskus: kolarointi mopolla (nopeus 125+) vie tajuttomana terveyskeskukseen, ja laskun maksat itse.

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
| Häykkä | Mummeli, joka polkee polkupyörällä kylältä kylälle. Tarjoaa marjaviiniä |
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
