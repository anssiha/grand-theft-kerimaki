# Grand Theft Kerimäki: suunnitelma

## Idea

Törkeähuumoriinen (K-18) ylhäältä kuvattu seikkailupeli Kerimäen paikoista. Sankari herää krapulassa Harjumajalla ja haluaa Europubiin pitsalle ja oluelle. Matkalla tapahtuu kaikenlaista, ja juominen vaikuttaa pelattavuuteen.

## Nykyinen prototyyppi

- Yksi ulkoalue: Harjumaja, koulu, kirkko, stadion, Wanha Koira, Europub, kalamuseo.
- Mittarit: krapula, promillet, raha.
- Humala: kuvan huojunta, tuplakuva, sumennus, ohjauksen harhailu, kompastelu, silmien sulkeutuminen.
- Krapula: tumma sykkivä reunavinjetti, vihertävä sävy, hitaampi liikkuminen.
- Ajoneuvot: mopo ja traktori. Humalassa ajoneuvo vetää sivuun. NPC:t lentävät, jos ajat päälle.
- Tavoite: kerää 12 € pulloilla, pääse Pokkarin ohi (ei liian humalassa), tilaa pitsa ja olut Pesoselta, odota keittiötä, hae pitsa.
- Rahaa saa palveluksilla (pulloja on vain kolme):
  - **Kiertävä paketti:** Reijo → Ilpo → Pappi → Raili → Matti → Pokkari. Jokainen maksaa kuljetuksesta ja ohjaa eteenpäin. Käänne: paketissa on Pokkarin lapsuuden Nalle-Pekka. Pokkari maksaa 10 € vaitiolorahaa ja päästää sisään.
  - **Mauri-kissa:** Raili maksaa 5 €, kun tuot karanneen kissan stadionin takaa.
  - **Kaksi olutta:** Matti maksaa 5 €, kun juot hänen puolestaan kaksi olutta.
- Alku: herääminen alasti muurahaiskeosta. Harjumaja on suljettu, kunnes löytyy kengät, housut ja paita (paita majalta).
- Lisää palveluksia: Ijäs (pyyhi taulu), Pappi (soita kellot), Pirkko (peri Matin velka).
- Humalassa puhe on epäselvää, yli 1,8 promillella näkee harhoja (norsu, lentävä kala, Nalle-Pekka) ja yli 2,9 promillella sammuu (taskut tyhjennetään, herätään lähistöltä).
- Humala vaikuttaa jo ulkona: ohjaus harhailee, hahmo kompastelee, ja yli 1,3 promillella ohjaus kääntyy hetkeksi päinvastaiseksi.
- Europubin sisätila: tiski, jakkarat, pöydät, biljardipöytä, jukeboksi, tikkataulu.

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
2. **Poliisi:** kyläpoliisi jahtaa, jos ajat humalassa. Pakeneminen, sakot.
3. **Tehtävät:** sivutehtäviä NPC:iltä (esim. hae Pirkon kassi, tuo kalaa museolle). Tehtäväjärjestelmä dialogidatan päälle.
4. **Minipelit:** pesäpallo stadionilla, kalastus, pullonpalautus, tikanheitto pubissa.
5. **Ääni:** moottorit, askeleet, musiikki (WebAudio), humalaan sidottu äänen vääristymä.
6. **Tallennus:** localStorage.
7. **Maailma:** isompi kartta, Puruvesi-järvi (soutuvene), sää ja vuorokaudenaika.
8. **Käsiohjaimet ja kosketus:** virtuaalinäppäimet mobiilille.

## Tekniset huomiot

- Ei build-vaihetta. Tiedostot ladataan script-tageilla globaalin `GTK`-nimiavaruuden alle, joten peli toimii suoraan `file://`-osoitteesta.
- Maailma on dataa (`js/world.js`). Jos kartta kasvaa liikaa, siirretään Tiled-kartoille ja ladataan JSON.
- Staattinen maailma paistetaan kerran offscreen-canvasiin. Liikkuvat asiat piirretään sen päälle y-järjestyksessä.
- Törmäys on akselikohtainen laatikkotesti. Riittää tähän kokoon. Jos esteitä tulee tuhansia, lisätään ruudukkoindeksi.
- Jos taiteeseen halutaan oikeat spritet, korvataan `drawPerson`, `drawTree` jne. `drawImage`-kutsuilla. Pelilogiikkaan ei tarvitse koskea.
