# Oikean Kerimäen kartta

Työ tehdään haarassa `oikea-kartta`. Julkaistu peli (`main`) pysyy ennallaan, kunnes uusi kartta on valmis.

**Periaate:** kartta piirretään uusiksi oikean Kerimäen pohjalta. Tiet, ranta ja ilmansuunnat ovat oikeat, mutta
talot ovat isompia ja matkat lyhyempiä. Kylä on 90-luvulta, vaikka mukana on esimerkiksi MobilePay.

## Päätetyt paikat

| Pelissä | Oikeasti |
|---|---|
| Kirkko, terveyskeskus, koulu | omilla paikoillaan |
| Stadion | yleisurheilukenttä koulun ja terveyskeskuksen välissä, lähempänä koulua; vieressä jääkiekkokaukalo |
| Liikuntahalli (uusi) | koulun vieressä, Kauppisen paikka |
| Sairasen kauppa | K-Market |
| Marino (uusi) | samassa talossa kuin K-Market, eri puolella |
| Wanha Koira & Kermakannu | nykyisen Alkon talo |
| Kerihovi | vanha puurakennus, toinen pubi, ennen käytännössä kuppila |
| Poliisiasema | vanha kunnan virastotalo |
| Kalamuseo | Suomen järvikalastusmuseo, Puruvedentie 65 |
| Beach volley -kentät (uusi) | nykyisen kotiseutumuseon kohdalla; Sepon paikka (ehdotus) |
| Uimaranta, laituri | Kirkkoranta ja venesatama, kirkosta etelään |
| Aloitus | pukukoppi kaukalon vieressä: suihkut, WC ja Ramin kaappi, jossa on oma numerolukko |
| Harjumaja | jää pois, koska se on oikeasti kauempana |

## Auki

- Missä virastotalo tarkalleen on?
- Missä nakkikioski oli?
- Onko pelin Europub jatkossa Kerihovi, ja mitä Marinossa tapahtuu?
- Jouhenjoki: kylän keskellä ei ole jokea. Ehdotus: joki lounaiskulmaan, josta se laskee Jouhenlahteen.
- Reijo, sauna ja Harjumajan repliikit tarvitsevat uuden paikan. Ehdotus: Reijo hoitaa pukukoppia ja kenttää.

## Vaiheet

1. **Luonnos** (tehty): `luonnos.png`, tehdään komennolla `node kartta/luonnos.js`.
2. **Paikkojen hyväksyntä** (tehty, avoimet kohdat yllä): luonnosta korjataan, kunnes paikat ovat oikein. Siirrot ovat tiedostossa `siirrot.json`.
3. **Moottori** (tehty): vinot tiet ja mutkitteleva ranta, `js/geo.js`. Nykyinen kylä näyttää täsmälleen samalta kuin ennen.
4. **Maailma:** uusi tieverkko, järvi, talot ja puut. Kylässä voi kävellä ja ajaa.
5. **Väki ja tavarat:** hahmot, reitit, ajoneuvot, löydettävät tavarat, poliisin ja Häykän reitit, veneily ja saari.
6. **Aloitus:** pukukoppi kämpän tilalle, Ramin kaappi, Harjumaja pois.
7. **Uudet paikat:** kaukalo, liikuntahalli, Marino, beach volley -kentät.
8. **Tekstit ja testit:** suunnat ja paikannimet repliikeissä, vihjeissä ja uutisissa; koko peli läpi; vanhat tallennukset.

## Tiedostot

- `osm.json`: keskustan tiet, talot ja ranta metreinä kirkosta (x itään, y etelään). Haettu 2.1.2027.
- `pohja.js`: tiivistää kartan pelin kokoon ja valitsee peliin tulevat tiet.
- `luonnos.js`: piirtää kuvan `luonnos.svg`.
- `vie.js`: tekee pelin karttatiedoston `js/kerimaki.js`. Peli ei vielä lataa sitä (vaihe 4).

Karttadata: © OpenStreetMap contributors, lisenssi ODbL 1.0 (https://www.openstreetmap.org/copyright).
Maininta lisätään myös peliin, kun uusi kartta otetaan käyttöön.
