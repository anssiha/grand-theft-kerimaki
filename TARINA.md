# Kerimäki Noir: tarina

Tämä on pelin käsikirjoituksen tiivistelmä. Se kuvaa sen, miten peli nyt toimii, ja sitä saa muokata vapaasti. Muutokset viedään peliin käsin (juoni, tehtävät) tai `tools/dialogs.js`-työkalulla (pelkät repliikit).

## Lähtötilanne

Kerimäki, pieni kylä järven rannalla. Pelaaja herää muurahaispesästä Harjumajan pihalla. Hänellä ei ole vaatteita, ei muistikuvia ja on kova krapula. Kimmo, hänen kaverinsa, on kadonnut edellisenä yönä. **Tavoite: löydä Kimmo.**

Sävy: K-18-komedia, kuivaa savolaista huumoria. Tunnelma on pikemmin noir kuin toimintapeli: kukaan ei valehtele, mutta kukaan ei kerro kaikkea. Murretta käytetään tarkoituksella (mie, sie, ku, ei oo).

## Juoni lyhyesti

1. **Vaatteet ja ovenkahva.** Pelaaja löytää kengät, housut ja paidan Harjumajasta. Ulko-ovesta puuttuu kahva, ja Kimmo on piilottanut sen jääkaappiin. Kimmon kämpällä on myös lukittu kaappi (nelinumeroinen koodi), jossa on Kimmon kansio ja päiväkirja.
2. **Yön kulku selviää vihjeistä.** Kylän asukkaat muistavat palasia edellisestä yöstä. Vihjeet kerätään päiväkirjaan aikajärjestykseen (alla).
3. **Pokkarin nalle.** Viina-Aaro haastoi Kimmon varastamaan Europubin ovimiehen Pokkarin lapsuuden nallen (Nalle-Pekka). Kimmo suostui ("helppo nakki"). Pokkari etsii häntä edelleen.
4. **Kimmo on Nuotiosaaressa.** Hän souti yöllä täytetty hauki kainalossa saareen järvelle. Saareen pääsee vain veneellä. Taiston vanha vene on uponnut, joten pelaaja kerää airot, tulpan ja tervan ja korjaa sen.
5. **Loppu.** Kimmo nukkuu nuotion ääressä pyyhe päällä. Pelaaja soutaa hänet takaisin ja päättää haukensa kohtalon: palautus museoon, vapautus järveen tai Kimmolle jättäminen. Lopputeksti koostuu siitä, mitä pelaaja on tehnyt (sivutarinat näkyvät rannalle kokoontuneessa kylässä). Viimeinen repliikki on Kimmolta: "Mikä sun nimi oli?"

## Yön aikajana (päävihjeet)

| Aika | Paikka | Tapahtuma | Kertoja |
|---|---|---|---|
| 18:30 | Europub | Kaksi pitsaa ja yhdeksän olutta, Kimmo maksaa "myöhemmin" | Pesonen |
| 21:00 | Europub | Kimmo voittaa Erkon tikassa kolme kertaa | Erkko |
| 23:30 | Wanha Koira | Viina-Aaro haastaa Kimmon varastamaan nallen | Viina-Aaro |
| 02:00 | Harjumaja | Sauna. Kimmo pakkaa jotain pakettiin ja lähtee itään. Pelaaja kaatuu muurahaispesään | Reijo |
| 03:30 | Europubin ovi | Pokkari huutaa, että Kimmo vei nallen ja juoksi kohti järveä | Pokkari |
| 05:00 | Kirkko | Kimmo kysyy Kaukolta, voiko kalat herättää kirkonkelloilla | Kauko |
| 06:00 | Nakkikioski | Kimmo ostaa kaksitoista nakkia ja kysyy voiko kalaa syöttää nakilla | Tuula |
| 06:30 | Pääkatu | Kimmo kävelee järvelle hauki kainalossa: "Mie löysin sen!" | Håykkä |
| 07:00 | Järvikalamuseo | Museon hauki ja Taiston soutuvene ovat kadonneet, joku souti Nuotiosaarta kohti | Taisto |

Sivuvihjeet (ei pakollisia): Kimmo piirsi Ijäksen karikatyyrin koulun taululle ("K"), Ilpo löysi Kimmon varastosta nukkumasta, Mauno: "Ei ole ilmoitettu kadonneeksi."

## Pääpaketti (pakettiketju)

Reijo antaa pelaajalle paketin, joka kolisee. Paketti kiertää kylällä: **Reijo → Ilpo (koulu) → Pappi (kirkko) → Raili → Matti (Wanha Koira) → Pokkari.** Jokainen pysähdys maksaa pienen palkkion ja tuo lisää vihjeitä. Käänne: paketti on Pokkarin nalle. Pokkari liikuttuu, jos nalle palaa hänelle, ja se vaikuttaa loppuun.

## Henkilöhahmot

**Harjumaja**
- **Reijo.** Harjumajan isäntä, haravoi pihaa. Kantoi pelaajan muurahaispesästä. Antaa paketin. Selkä on kipeä.

**Keskusta**
- **Ilpo.** Koulun talkkari ja jahtaaja. Vaihtaa paketteja Papin kanssa.
- **Pappi, Kauko.** Pappi on närkästynyt, Kauko nukkuu kirkossa ja näkee kaiken.
- **Raili.** Hänen kissansa Mauri karkaa usein stadionin taakse.
- **Tuula.** Nakkikioskin myyjä. Muistaa jokaisen, joka ostaa liikaa nakkeja.
- **Sirkka.** Kaupan myyjä.
- **Ijäs.** Koulun rehtori. Ei tiedä vielä karikatyyristä.
- **Mauno.** Kylän poliisi. Ei ole huolissaan kenestäkään. Håykän veljenpoika.
- **Helmi.** Terveyskeskuksessa.
- **Håykkä.** Pyöräilee ympäri kylää joka päivä vuodesta 1971. Kertoo vain sen, minkä näkee reitillään.

**Europub**
- **Pokkari.** Ovimies, entinen koulukiusaaja. Päästää sisään vain, jos olet tarpeeksi selvä. Hukkasi nallensa vuonna 1997 ja muistaa sen yhä.
- **Pesonen.** Baarimikko. Kirjaa kaiken ylös, melkein kaiken.
- **Sepi, Erkko.** Sepi on menettänyt kultahampaansa. Erkko pelaa biljardia yksin ja kärsii tikkatappiostaan.
- **Asiakkaat:** Jorma (pelaa korttia itseään vastaan), Marketta (käy "terapiassa"), Reino (tuli hakemaan tupakkaa), Lea (odottaa Reinoa), Veijo (odottaa biljardivuoroa), Aino (kyläkirjailija).

**Wanha Koira (ravintola)**
- **Viina-Aaro.** Tietää kaiken, ei maksa mitään. Antoi haasteen.
- **Pirkko.** Tarjoilija. Matti on velkaa kolme euroa kermakannusta.
- **Matti.** Pokkarin entinen uhri. Rakastaa Pirkkoa.
- **Toivo, Hilkka, Osmo.** Vakioasiakkaat. Toivo vartioi täytettyä koiraa Rymyä.

**Rantakylä**
- **Taisto.** Järvikalamuseon omistaja, 31 kalalajia. Hauki on hänen ylpeytensä.
- **Kosti.** Kalakauppias. Opa on hänelle velkaa.
- **Opa.** Saab, vuosimalli 1991. Ongelmaton, täydellinen, väärässä.
- **Tapani, Raija.** Kalastaja ja yökävelijä. Puhuvat usein yöstä ja järvestä.
- **Hilla.** Häävieras ja sormustehtävän antaja.
- **Uolevi.** Uimamestari. Hänen uimahousunsa ovat joessa.
- **Uni-Kalle.** Nukkuu penkillä kaupan vieressä.
- **Seppo, Aune, Tapio.** Kävelijät, jotka kiertävät rengastietä ja kommentoivat elämää.

**Kimmo.** Pitkä, virnuilee liikaa, ei maksa. Hän on seikkailun perimmäinen syy ja samalla pieni arvoitus: kuka oikeasti on se, joka ei muista?

## Sivutarinat

| Tehtävä | Antaja | Idea | Palkkio / vaikutus loppuun |
|---|---|---|---|
| **Sepin hammas** | Sepi | Etsi kultahammas ulkoa ja tuo takaisin | 6 €, Sepi hymyilee rannalla |
| **Kuka puri haukea?** | Taisto / todistajat | Kerää kaksi todistajaa (Tuula, Mauno, Aaro) ja kohtaa Taisto. Unissakävelijä | Taisto nukkuu laiturilla haarukka kädessä |
| **Kukat Pirkolle** | Matti | Matti haluaa lähettää kukkia eikä osaa | Matti ja Pirkko käsi kädessä (melkein) |
| **Matin velka** | Pirkko | Peri kolme euroa Matilta | provisio 3 € |
| **Mauri-kissa** | Raili | Hae karannut kissa stadionin takaa | 4 € |
| **Opan Saab** | Kosti / Opa | Heitä munia Opan autoon, kun Opa ei katso | 12 €, auto haisee munalle |
| **Kana Maija** | Matti | Hae karannut kana keskeltä kylää | 6 € |
| **Uolevin uimahousut** | Uolevi | Hae uimahousut joesta (haisee) ja pese ne lammessa | 5 €, mitali "Uimamestarin ystävä" |
| **Tynnyrit** | Pesonen | Hae kolme tynnyriä kylältä | raha |
| **Sormus** | Hilla | Onki sormus järvestä | 15 €, kutsu häihin |
| **Pokkarin kirje** | Pokkari | Vie anteeksipyyntökirje Matille. Pokkari ja Matti sopivat | Pokkari seisoo rannalla kahvitermos kädessä |
| **Kimmon kaappi** | — | Arvaa koodi (1974, Kimmon lempikaupan perustamisvuosi). Löytyy kansio ja päiväkirja | 25 €, Kimmo sanoo lopussa "No niin" |

## Muut pelin elementit (kuvaukseksi)

- **Humala ja krapula.** Promillet vaikuttavat kuvaan (sumea, huojuva, tuplakuva), ääneen ja dialogiin. Sammuminen heittää pelaajan satunnaiseen paikkaan (koulun luokka, kirkon penkki, ranta, Europubin vessa, putka, muurahaiskeko).
- **Poliisi.** Humalassa ajaminen tai päälleajo herättää Maunon huomion. Sakko tai yö putkassa.
- **Jouhenjoki ja Kirkkolampi.** Joessa kahlaaminen tuo hajun, ja järven uimaranta pesee sen pois.
- **Kalastus, darts, mopo, taksi, radio, uutiset, säätila ja ajankulku.** Rikastavat tekemistä.
- **Loppu.** Yksi päätös (hauki), mutta lopputeksti rakentuu tehdyistä sivutarinoista.

## Avoimet ideat

- Lähes kaikkea tekstiä voi hioa `dialogs.md`-tiedostossa.
- Sivutarinoita on karsittava tai yhdistettävä. Ehdotus: säilytetään pakettiketju, Pokkarin nalle, Taiston vene ja 2–3 hauskaa (Opan Saab), muut yhdistetään tai jätetään pois.
- Monihuoneiset sisätilat (esim. pubin vessa), salapoliisityö (esineiden tutkiminen, kuuntelu), mopon rooli ja poliisin lahjominen.
