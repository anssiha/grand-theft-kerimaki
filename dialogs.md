# Kerimäki Noir: dialogit

Luotu skriptillä `tools/export-dialogue.js`. Jokainen osio näyttää, mitä pelaaja lukee eri tilanteissa.
Murre on tarkoituksellista (mie/sie, ku, ei oo). `[VALINTA]` = pelaajalle avautuu valikko, `▸` = vaihtoehto.

## Reijo (`reijo`)

**Ensimmäinen kohtaaminen**

```
Reijo: Ahaa! Vaatteet päällä. Nyt sie näytät melekeen ihmiseltä. Melekeen.
Reijo: Mie näin sut eilen yöllä kävelemässä ohi. Sie kannoit täytettyä haukea ja sen suntion kans. Menitte alas järvelle päin.
Reijo: Reijo nojaa haravaan ja pitelee kolisevaa pakettia.  [VALINTA]
  ▸ Sinä: "Missä Rami on?"  (jää valikkoon)
    Reijo: En tiiä. Se oli sun mukana, kun menitte. Mie en nähny, kun tulit takasin. Mie menin nukkumaan.
    Reijo: Sie tulit varmaan omin jaloin. Tai jonkun kantamana. Mie en kysy koskaan.
  ▸ Sinä: "Mitä eilen oikein tapahtu?"  (jää valikkoon)
    Reijo: Sie ja se suntio kannoitte haukea kuin vauvaa. Rami sano, että hauki tarvitsee happea.
    Reijo: Mie en kysyny mitään. Mie en kysy koskaan. Ihan normaalia.
  ▸ Sinä: "Mikä se paketti on?"  (jää valikkoon)
    Reijo: En mie tiiä. Se kolisee. Se tuli eilen postissa, eikä kukaan oo sitä tilannu. Älä availe.
  ▸ Sinä: "Mitä mun pitäis tehdä?"  (jatkaa eteenpäin)
    Reijo: Tee mulle palvelus. Vie tää paketti Ilpolle koululle.
    Reijo: Ilpo ohjaa sua eteenpäin. Näin täälä asiat hoituu.
    Reijo: Mopo on tien vieressä. En mie oo nähny mitään. Ota kahvia.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Reijo: Rami meni järvelle päin. Mene perään. Mulla on pihaa haravoitavana ja yks mies, joka ei lähe mihinkään.
```

**Kun kaikki vihjeet on löydetty**

```
Reijo: Paketti Ilpolle, koululle. Pohjosta tietä pitkin. Mene jo.
```

**Alasti**

```
Reijo: Jaaha. Taas joku könyää alasti Harjumajan pihalla. Kolmas viikko putkeen.
Reijo: Älä kato mua noin. En mie oo ottanu sun vaatteita. Ne on varmaan kämpällä.
Reijo: Mene takasin portaita ylös ja laita jotain päälle. Ihan oikeesti.
```

## Ilpo (`ilpo`)

**Ensimmäinen kohtaaminen**

```
Ilpo: Ilpo, koulun talkkari. Ai paketti Reijolta. Kolisee kivasti.
Ilpo: Hmm. Ei tää mulle kuulu. Tää on Papin. Ne vaihtaa näitä keskenää ku kortteja.
Ilpo: Vie se Papille kirkolle. Älä kysy mitä siinä on. Mie kysyin kerran.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Ilpo: Pst. Ilpo, koulun talkkari. Älä sano rehtorille. Tää on siivousainetta.
Ilpo: ...No ei oo. Viis ja puol pinnaa.
Ilpo: Ota lonkero. Mulla on varasto kattilahuoneessa.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Ilpo: En mie oo nähny sua. Etkä sie oo nähny mua. Kouluun ei menä tänään.
```

## Pappi (`pappi`)

**Ensimmäinen kohtaaminen**

```
Pappi: Poikani. Mitä sinulla on siinä paketissa? ...Älä vastaa.
Pappi: Herra siunatkoon. Tämä ei ole minun. Tämä on Railin. Tai sitten Railin edesmenneen miehen.
Pappi: Vie se Railille. Ja jos joku kysyy, et nähnyt minua.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Pappi: Poikani. Tämä on maailman suurin puukirkko, ja sen ovet ovat lukossa. Suntio Rami on kadonnut avaimineen.
Pappi: Häät alkavat kohta. Morsian on jo matkalla, ja minulla on ainoastaan kirkkoherran rukous ja huono omatunto.
Pappi: Pappi katsoo sinua hädissään ja hurskaasti.  [VALINTA]
  ▸ Sinä: "Voiko täällä saada anteeksi?"  (jää valikkoon)
    Pappi: Jumala antaa anteeksi. Europubin Pokkari ei.
    Pappi: Hitto, ampiainen! Vittu! ...Unohda, että kuulit tuon.
  ▸ Sinä: "Mie etsin Ramin."  (jatkaa eteenpäin)
    Pappi: Jumala teitä siunatkoon. Sinä olet bestman, eikö vain? Sinun pitäisi tietää, missä hän on.
    Pappi: Kysy kyläläisiltä. Jokainen on nähnyt jotain. Ei kukaan ole nähnyt mitään. Se on tämän kylän tapa.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Pappi: Ovet ovat yhä lukossa. Minä olen harkinnut ikkunaa. Jumala ei hyväksyisi ikkunaa.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Pappi: Jos löydät Ramin, sano hänelle, että kaikki on anteeksi annettu. Sano se ennen kuin hän kuulee, mitä oikeasti tapahtui.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Pappi: Hilla on jo pukeutunut. Hän kysyi, missä sulhanen on. Minä kysyin, missä suntio on. Kumpikaan ei tiennyt.
```

## Raili (`raili`)

**Ensimmäinen kohtaaminen**

```
Raili: Kuules nuori mies! Mikäs paketti se siinä on? Anna tänne.
Raili: ...Voi hyvänen aika. Ei tää oo mun. Tää on Matin. Se unohti tän tänne 1994.
Raili: Vie se Matille. Se on Wanhan Koiran terassilla. Tai sen alla.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Raili: Kuules nuori mies! Sie haiset samalta ku mun edesmennyt mies vuonna 1987.
Raili: Mauri-kissa karkas. Lihava, ilkeä ja ainoa joka vielä kuuntelee.
Raili: Se menee aina stadionin katsomon taakse. Hae se. Maksan 4 euroa. Äläkä kutsu sitä lihavaks, se tietää kyllä.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Raili: Mauri on stadionin pohjoispuolella. Se sihisee. Älä ota henkilökohtaisesti.
```

**Tehtävä kissa = 2**

```
Raili: Mauri! Voi sie pieni vastenmielinen otus! Missä sie oot ollu?!
Raili: Mauri sihisee sulle. Se on kiitos.
Raili: Tässä 4 euroa. Ja kerro, jos näet Matin. Se on mulle velkaa kaks kiloa silakkaa.
```

**Tehtävä kissa = 2**

```
Raili: Ei mulla oo enempää! Mene pesulle!
```

## Matti (`matti`)

**Ensimmäinen kohtaaminen**

```
Matti: Heeei! Paketti! Jaa jaa, mie avaan sen. Hic.
Matti: ...
Matti: Voi vittu. Tää ei oo mun. Tää on VHS-kasetti. Siinä lukee tussilla: "POKKARI 1997. KARAOKE. ÄLÄ KATSO."
Matti: Pokkari, se koulukiusaaja. Se hukkas sen kasetin vuonna -97 ja oli sen jälkeen kuukauden ihan rikki. Koko koulu muistaa.
Matti: Vie se Pokkarille Europubin ovelle. Mutta älä katso sitä kasettia. Äläkä Pokkaria silmiin. Ja älä naura. Tai naura, mutta vasta ku se on kääntäny selän.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Matti: Mitä?! Pirkko?! Hic. Mie en oo... ai. Se kolmen euron juttu.
Matti: Tässä. *kourallinen kolikoita, nöyhtää ja yksi hammas* Sano sille, että mie rakastan sitä. Tai ei. Ei, älä sano.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Matti: Heeei! Sie oot se Harjumajan kaveri! Tää on Wanha Koira. Kermakannu on sisällä.
Matti: Kuules, mulla on yks pyyntö. Juo mun kaa kaks olutta. En mie yksin juo. Tulee juopon olo.
Matti: Matti katsoo sinua toiveikkaana. Hic.  [VALINTA]
  ▸ Sinä: "Miks kukaan ei juo sun kaa?"  (jää valikkoon)
    Matti: No... Ei se oo mun vika. Mie vaan puhun ja puhun, ja sitte ne lähtee. Ja jättää lasit.
  ▸ Sinä: "Paljonko maksat?"  (jatkaa eteenpäin)
    Matti: Mie maksan 3 euroa. Halvempaa seuraa ei oo kukaan koskaan saanu.
    Matti: Olutta on tuolla ja tuolla ja ainaki yks puun alla. Hic.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Matti: Vielä 2 olutta. Mie odotan. Mie oon hyvä siinä. Mie oon odottanu Pirkkoa vuodesta 1994.
```

**Tehtävä kalja = 2**

```
Matti: Hic. Kuule. Mie tykkään Pirkosta. Mie oon tykänny siitä jo kolme vuotta. En mie oo sanonu. Mulla on vaan se kolmen euron velka.
Matti: Kukkia. Kukkia pitäis viedä. En mie uskalla. Etkö sie vois? Niitä kasvaa tuolla kylällä, mutta älä mene hautausmaalle. Tai mene. Ne on ilmasia.
Matti: Vie ne Pirkolle ja sano, että ne on "tuntemattomalta ihailijalta". Älä sano Matti. Älä missään nimessä sano Matti.
```

**Tehtävä kalja = 2**

```
Matti: Hic. Ne kukat. Pirkolle. Tuntemattomalta. Hic. Älä unohda.
```

**Tehtävä pokkari = 1**

```
Matti: Mitä? Kirje? Pokkarilta? Hic. Se on... voi herran jestas.
Matti: "Hei Matti. Kolmannella luokalla mie työnsin sut vessaan ja jäin vahtimaan. En tiiä miks. Pyydän anteeks. Pokkari."
Matti: Se on kaunein asia, minkä mie oon ikinä lukenu. Se on myös ainoo. Sano sille, että mie annoin anteeks jo vuonna 1998. Ja että kahvit ois kivat.
```

**Tehtävä pokkari = 1**

```
Matti: Mitä? Kirje? Pokkarilta? Hic. Se on... voi herran jestas.
Matti: "Hei Matti. Kolmannella luokalla mie työnsin sut vessaan ja jäin vahtimaan. En tiiä miks. Pyydän anteeks. Pokkari."
Matti: Se on kaunein asia, minkä mie oon ikinä lukenu. Se on myös ainoo. Sano sille, että mie annoin anteeks jo vuonna 1998. Ja että kahvit ois kivat.
```

**Tehtävä kana = 1**

```
Matti: Maija on tuolla keskellä kylää. Kävele rauhassa. Älä juokse. Älä laula.
```

**Tehtävä kana = 1**

```
Matti: Maija on tuolla keskellä kylää. Kävele rauhassa. Älä juokse. Älä laula.
```

**Tehtävä kana = 2**

```
Matti: MAIJA! Voi sinua, sie pieni lentävä rouva. Hic. Sie oot kunnon kaveri.
Matti: Tässä kuus euroa. Ja tää siipi. Ei, se on sulka. Pidä sitä onnenkaluna.
```

**Tehtävä kana = 2**

```
Matti: MAIJA! Voi sinua, sie pieni lentävä rouva. Hic. Sie oot kunnon kaveri.
Matti: Tässä kuus euroa. Ja tää siipi. Ei, se on sulka. Pidä sitä onnenkaluna.
```

**Tehtävä kukat = 3**

```
Sinä: Pirkko sanoi, että se tietää kyllä, että ne oli sulta.
Matti: Hä?! Mistä?! Mie en... ai. Taisin kirjoittaa nimen kortin kulmaan. En muista.
Matti: Se tulee kuulemma katsomaan. Mie ilmotan itteni kuolleeks. Tai en. Tässä viis euroa. Joo, ota.
```

## Håykkä (`hayka`)

**Ensimmäinen kohtaaminen**

```
Håykkä: Hoh hoh! Håykkä täälä, poika! Mie oon polkenu kylältä kylälle joka päivä vuodesta -71.
Håykkä: Mie tiiän kaiken. Pappi maistaa kirkkoviinit etukäteen, Ilpo vie siivousainetta ja Pokkari itkee yksin kylppärissä.
Håykkä: Ota marjaviiniä. Ite tehty. Poliisi ei tiiä, ja jos tietää, se on mun veljenpoika.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Håykkä: Pirkko ja Matti. Siitä ei sanota mitään. Hoh hoh. Siitä sanotaan kaikki.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Håykkä: Ijäs ei oo se, mitä se luulee olevansa. Ei kukaan meistä. Hoh.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Håykkä: Jos näät norsun, se on viinan syytä. Jos näät vaaleanpunasen norsun, se on mun viinan syytä.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Håykkä: Hoh! Pyörä tarttee öljyä. Ja mie tarttisin lisää viiniä.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Håykkä: Älä aja traktorilla mun yli. Viimeksi se oli Sepi. Se istuu yhä siinä jakkaralla.
```

**Humalassa (1,8 ‰)**

```
Håykkä: Hoh, sie näytät kahtena. Ota vettä. Tai viinaa. Sama.
Håykkä: Jos näät norsun, se on viinan syytä. Jos näät vaaleanpunasen norsun, se on mun viinan syytä.
```

**Humalassa (1,8 ‰)**

```
Håykkä: Hoh, sie näytät kahtena. Ota vettä. Tai viinaa. Sama.
Håykkä: Hoh! Pyörä tarttee öljyä. Ja mie tarttisin lisää viiniä.
```

**Humalassa (1,8 ‰)**

```
Håykkä: Hoh, sie näytät kahtena. Ota vettä. Tai viinaa. Sama.
Håykkä: Ijäs ei oo se, mitä se luulee olevansa. Ei kukaan meistä. Hoh.
```

**Liian selvänä (alle 0,5 ‰)**

```
Håykkä: Hoh hoh! Håykkä täälä, poika! Mie oon polkenu kylältä kylälle joka päivä vuodesta -71.
Håykkä: Mie tiiän kaiken. Pappi maistaa kirkkoviinit etukäteen, Ilpo vie siivousainetta ja Pokkari itkee yksin kylppärissä.
Håykkä: Ota marjaviiniä. Ite tehty. Poliisi ei tiiä, ja jos tietää, se on mun veljenpoika.
Håykkä: Hoh! Sie oot noin selvä ja kyselet öisistä asioista. Poliisilta näytät. Ota yks ja tule sitte juttelemaan.
```

**Kultaisessa nousuhumalassa (0,8–1,5 ‰)**

```
Håykkä: Hoh hoh! Håykkä täälä, poika! Mie oon polkenu kylältä kylälle joka päivä vuodesta -71.
Håykkä: Mie tiiän kaiken. Pappi maistaa kirkkoviinit etukäteen, Ilpo vie siivousainetta ja Pokkari itkee yksin kylppärissä.
Håykkä: Ota marjaviiniä. Ite tehty. Poliisi ei tiiä, ja jos tietää, se on mun veljenpoika.
Håykkä: Hoh! Mie näin sen! Sumussa rannalla kulki soutuvene. Siinä oli kaksi miestä ja jotain pitkää ja kalamaista.
Håykkä: En mie pysähtyny. Reitti oli kesken. Mutta mie muistan. Mie muistan aina. Hoh.
Håykkä: Hoh! Sulla on rohkeutta silmissä. No, kuule tää: takasin tuli vaan yks. Eikä sillä ollu kalaa.
```

## Kalle (`kalle`)

**Ensimmäinen kohtaaminen**

```
Kalle: Järvikalamuseo on kiinni. Hauki on sairaslomalla.
Kalle: Ahven kuoli viime viikolla. Täytetty, joten se on nyt vähän eri tavalla kuollut.
```

## Tuula (`tuula`)

**Ensimmäinen kohtaaminen**

```
Tuula: Tuula. Nakkikioski. Nakki ja sinappi. Ei ketsuppia. Ketsuppi on lapsille. Maksu MobilePayllä, heitä vaan.
Tuula: Ensimmäinen on aina parasta. Toinen on kokemus. Kolmas on elämäntapa.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Tuula: Ota. Syö. Älä kysy mistä liha on.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Tuula: Nakki ja sinappi. Kuten aina.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Tuula: Viides nakki. Sie oot mun parhaita asiakkaita. Ja mun huolestuttavin.
```

**Kun kaikki vihjeet on löydetty**

```
Tuula: Tuoretta ja kuumaa. No, kuumaa ainaki.
```

**Tehtävä murha = 1**

```
Tuula: Tuula. Nakkikioski. Nakki ja sinappi. Ei ketsuppia. Ketsuppi on lapsille. Maksu MobilePayllä, heitä vaan.
Tuula: Ensimmäinen on aina parasta. Toinen on kokemus. Kolmas on elämäntapa.
Tuula: "Taisto osti viime viikolla kolme nakkia ja pyys haarukkaa. Haarukkaa! Nakkien kanssa!"
Tuula: Todistajia: 1/2.
```

**Humalassa (1,8 ‰)**

```
Tuula: Tuula. Nakkikioski. Nakki ja sinappi. Ei ketsuppia. Ketsuppi on lapsille. Maksu MobilePayllä, heitä vaan.
Tuula: Sie näytät siltä, että tarttet nakin. Tai kolme. Aloitetaan yhdestä.
```

## Lasse (`lasse`)

**Ensimmäinen kohtaaminen**

```
Lasse: Lasse. Kerimäen Hiihtoseuran puheenjohtaja. Seuran lahja kyläläisille on Harjumajan hiekkakenttä.
Lasse: Viimeks hiihettiin 2007. Silloin satoi lunta kolme tuntia, ja mie pidin puheen.
Lasse: Jäsenmaksu on kakskymppiä. Eiku ilimasta se on, mutta älä huutele.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Lasse: Taas sie. Hiihtoseura kiittää.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Lasse: Hiihtäjä!
```

## Seppo (`seppo`)

**Ensimmäinen kohtaaminen**

```
Seppo: Seppo. Lentopallo. Passari. Elämä on ku verkkopeli: kolme kosketusta, ja sitte on oltava jo toisella puolella.
Seppo: Sie näytät mieheltä, joka on syöttäny verkkoon.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Seppo: Sie elät nyt neljännellä kosketuksella. Tuomari ei oo vielä huomannu.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Seppo: Kierto, kierto! Kukaan ei saa jäähä takakentälle ikuisesti.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Seppo: Mitä nyt?
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Seppo: Niin?
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Seppo: No?
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Seppo: Verkko on aina samalla korkeudella. Myö ei olla.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Seppo: Ei pidä iskeä jokaista palloa. Joskus pitää vaan passata.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Seppo: Hyvä torjunta alkaa jaloista. Huono ilta kans.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Seppo: Hm.
```

## Malinen (`malinen`)

**Ensimmäinen kohtaaminen**

```
Malinen: Malinen. Mie ajan bussia. Nyt on tauko. Tauko on aikataulussa, bussi ei.
Sinä: Nousiko suntio Rami eilen yöbussiin?
Malinen: Ei noussu. Yritti kyllä. Kello kolme, tällä pysäkillä. Suntio, sie ja täytetty hauki.
Malinen: Mie sanoin, että kala matkustaa ruumassa. Suntio sano, että hauki on lastenlipulla. Mie laitoin ovet kiinni.
Malinen: Kyytiin nousi yks mummo ja yks mäyräkoira. Ne osas käyttäytyä. Te jäitte tähän ja lähitte rantaan päin.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Malinen: Savonlinnaan on puol tuntia. Takasin pitempi, ku ei haluttas.
Sinä: Nousiko suntio Rami eilen yöbussiin?
Malinen: Ei noussu. Yritti kyllä. Kello kolme, tällä pysäkillä. Suntio, sie ja täytetty hauki.
Malinen: Mie sanoin, että kala matkustaa ruumassa. Suntio sano, että hauki on lastenlipulla. Mie laitoin ovet kiinni.
Malinen: Kyytiin nousi yks mummo ja yks mäyräkoira. Ne osas käyttäytyä. Te jäitte tähän ja lähitte rantaan päin.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Malinen: Tasaraha, sanoin ennen. Nyt ne heittää MobilePayta. Ei tuu perille.
Sinä: Nousiko suntio Rami eilen yöbussiin?
Malinen: Ei noussu. Yritti kyllä. Kello kolme, tällä pysäkillä. Suntio, sie ja täytetty hauki.
Malinen: Mie sanoin, että kala matkustaa ruumassa. Suntio sano, että hauki on lastenlipulla. Mie laitoin ovet kiinni.
Malinen: Kyytiin nousi yks mummo ja yks mäyräkoira. Ne osas käyttäytyä. Te jäitte tähän ja lähitte rantaan päin.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Malinen: Seuraava bussi menee kolmelta. Yöllä. Tai sitte ei.
Sinä: Nousiko suntio Rami eilen yöbussiin?
Malinen: Ei noussu. Yritti kyllä. Kello kolme, tällä pysäkillä. Suntio, sie ja täytetty hauki.
Malinen: Mie sanoin, että kala matkustaa ruumassa. Suntio sano, että hauki on lastenlipulla. Mie laitoin ovet kiinni.
Malinen: Kyytiin nousi yks mummo ja yks mäyräkoira. Ne osas käyttäytyä. Te jäitte tähän ja lähitte rantaan päin.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Malinen: Eestä sisään, takaa ulos. Siinä on koko elämänohje.
Sinä: Nousiko suntio Rami eilen yöbussiin?
Malinen: Ei noussu. Yritti kyllä. Kello kolme, tällä pysäkillä. Suntio, sie ja täytetty hauki.
Malinen: Mie sanoin, että kala matkustaa ruumassa. Suntio sano, että hauki on lastenlipulla. Mie laitoin ovet kiinni.
Malinen: Kyytiin nousi yks mummo ja yks mäyräkoira. Ne osas käyttäytyä. Te jäitte tähän ja lähitte rantaan päin.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Malinen: No?
Sinä: Nousiko suntio Rami eilen yöbussiin?
Malinen: Ei noussu. Yritti kyllä. Kello kolme, tällä pysäkillä. Suntio, sie ja täytetty hauki.
Malinen: Mie sanoin, että kala matkustaa ruumassa. Suntio sano, että hauki on lastenlipulla. Mie laitoin ovet kiinni.
Malinen: Kyytiin nousi yks mummo ja yks mäyräkoira. Ne osas käyttäytyä. Te jäitte tähän ja lähitte rantaan päin.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Malinen: Hm.
Sinä: Nousiko suntio Rami eilen yöbussiin?
Malinen: Ei noussu. Yritti kyllä. Kello kolme, tällä pysäkillä. Suntio, sie ja täytetty hauki.
Malinen: Mie sanoin, että kala matkustaa ruumassa. Suntio sano, että hauki on lastenlipulla. Mie laitoin ovet kiinni.
Malinen: Kyytiin nousi yks mummo ja yks mäyräkoira. Ne osas käyttäytyä. Te jäitte tähän ja lähitte rantaan päin.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Malinen: Niin?
Sinä: Nousiko suntio Rami eilen yöbussiin?
Malinen: Ei noussu. Yritti kyllä. Kello kolme, tällä pysäkillä. Suntio, sie ja täytetty hauki.
Malinen: Mie sanoin, että kala matkustaa ruumassa. Suntio sano, että hauki on lastenlipulla. Mie laitoin ovet kiinni.
Malinen: Kyytiin nousi yks mummo ja yks mäyräkoira. Ne osas käyttäytyä. Te jäitte tähän ja lähitte rantaan päin.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Malinen: Mie en oo myöhässä. Mie oon aikataulun eellä seuraavaa vuoroa.
Sinä: Nousiko suntio Rami eilen yöbussiin?
Malinen: Ei noussu. Yritti kyllä. Kello kolme, tällä pysäkillä. Suntio, sie ja täytetty hauki.
Malinen: Mie sanoin, että kala matkustaa ruumassa. Suntio sano, että hauki on lastenlipulla. Mie laitoin ovet kiinni.
Malinen: Kyytiin nousi yks mummo ja yks mäyräkoira. Ne osas käyttäytyä. Te jäitte tähän ja lähitte rantaan päin.
```

**Kun kaikki vihjeet on löydetty**

```
Malinen: Malinen. Mie ajan bussia. Nyt on tauko. Tauko on aikataulussa, bussi ei.
```

**Kun kaikki vihjeet on löydetty**

```
Malinen: Tasaraha, sanoin ennen. Nyt ne heittää MobilePayta. Ei tuu perille.
```

**Kun kaikki vihjeet on löydetty**

```
Malinen: Eestä sisään, takaa ulos. Siinä on koko elämänohje.
```

**Kun kaikki vihjeet on löydetty**

```
Malinen: Mie en oo myöhässä. Mie oon aikataulun eellä seuraavaa vuoroa.
```

**Kun kaikki vihjeet on löydetty**

```
Malinen: Hm.
```

**Tehtävä paketti = 1**

```
Malinen: Mitä nyt?
Sinä: Nousiko suntio Rami eilen yöbussiin?
Malinen: Ei noussu. Yritti kyllä. Kello kolme, tällä pysäkillä. Suntio, sie ja täytetty hauki.
Malinen: Mie sanoin, että kala matkustaa ruumassa. Suntio sano, että hauki on lastenlipulla. Mie laitoin ovet kiinni.
Malinen: Kyytiin nousi yks mummo ja yks mäyräkoira. Ne osas käyttäytyä. Te jäitte tähän ja lähitte rantaan päin.
```

**Kultaisessa nousuhumalassa (0,8–1,5 ‰)**

```
Malinen: Malinen. Mie ajan bussia. Nyt on tauko. Tauko on aikataulussa, bussi ei.
Sinä: Nousiko suntio Rami eilen yöbussiin?
Malinen: Ei noussu. Yritti kyllä. Kello kolme, tällä pysäkillä. Suntio, sie ja täytetty hauki.
Malinen: Mie sanoin, että kala matkustaa ruumassa. Suntio sano, että hauki on lastenlipulla. Mie laitoin ovet kiinni.
Malinen: Kyytiin nousi yks mummo ja yks mäyräkoira. Ne osas käyttäytyä. Te jäitte tähän ja lähitte rantaan päin.
Malinen: Sulla on nyt semmonen matkustajan naama, että kerron: sie vilkutit bussille. Koko matkan mutkaan asti. Mie vilkutin takasin.
```

## Kauppinen (`kauppinen`)

**Ensimmäinen kohtaaminen**

```
Kauppinen: Kauppinen. Penkistä nousee sataneljäkymmentä. Sie et kysyny, mutta näin sun silmistä, että mietit.
Sinä: Näitkö sie mua viime yönä?
Kauppinen: Näin. Mie tein yöpunttia. Tulitte museolta päin, sie ja suntio. Sulla oli se hauki sylissä.
Kauppinen: Selkä suorana, paino kantapäillä. Kaheksan kiloa haukea, eikä yhtään notkahusta. Mie melkein taputin.
Kauppinen: Suntio ei kantanu mitään. Paitsi avaimia. Ne on kans hyvä ote-treeni.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Kauppinen: No?
Sinä: Näitkö sie mua viime yönä?
Kauppinen: Näin. Mie tein yöpunttia. Tulitte museolta päin, sie ja suntio. Sulla oli se hauki sylissä.
Kauppinen: Selkä suorana, paino kantapäillä. Kaheksan kiloa haukea, eikä yhtään notkahusta. Mie melkein taputin.
Kauppinen: Suntio ei kantanu mitään. Paitsi avaimia. Ne on kans hyvä ote-treeni.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Kauppinen: Ootko saanu protskut? Nakki on protskua. Melkein.
Sinä: Näitkö sie mua viime yönä?
Kauppinen: Näin. Mie tein yöpunttia. Tulitte museolta päin, sie ja suntio. Sulla oli se hauki sylissä.
Kauppinen: Selkä suorana, paino kantapäillä. Kaheksan kiloa haukea, eikä yhtään notkahusta. Mie melkein taputin.
Kauppinen: Suntio ei kantanu mitään. Paitsi avaimia. Ne on kans hyvä ote-treeni.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Kauppinen: Tänään on jalkapäivä. Eilenki oli. Mie en pääse enää kotiin portaita.
Sinä: Näitkö sie mua viime yönä?
Kauppinen: Näin. Mie tein yöpunttia. Tulitte museolta päin, sie ja suntio. Sulla oli se hauki sylissä.
Kauppinen: Selkä suorana, paino kantapäillä. Kaheksan kiloa haukea, eikä yhtään notkahusta. Mie melkein taputin.
Kauppinen: Suntio ei kantanu mitään. Paitsi avaimia. Ne on kans hyvä ote-treeni.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Kauppinen: Pokkari nostaa enemmän. Älä sano sille, että mie sanoin.
Sinä: Näitkö sie mua viime yönä?
Kauppinen: Näin. Mie tein yöpunttia. Tulitte museolta päin, sie ja suntio. Sulla oli se hauki sylissä.
Kauppinen: Selkä suorana, paino kantapäillä. Kaheksan kiloa haukea, eikä yhtään notkahusta. Mie melkein taputin.
Kauppinen: Suntio ei kantanu mitään. Paitsi avaimia. Ne on kans hyvä ote-treeni.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Kauppinen: Lepo on osa treeniä. Sie oot siis treenannu kovaa.
Sinä: Näitkö sie mua viime yönä?
Kauppinen: Näin. Mie tein yöpunttia. Tulitte museolta päin, sie ja suntio. Sulla oli se hauki sylissä.
Kauppinen: Selkä suorana, paino kantapäillä. Kaheksan kiloa haukea, eikä yhtään notkahusta. Mie melkein taputin.
Kauppinen: Suntio ei kantanu mitään. Paitsi avaimia. Ne on kans hyvä ote-treeni.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Kauppinen: Niin?
Sinä: Näitkö sie mua viime yönä?
Kauppinen: Näin. Mie tein yöpunttia. Tulitte museolta päin, sie ja suntio. Sulla oli se hauki sylissä.
Kauppinen: Selkä suorana, paino kantapäillä. Kaheksan kiloa haukea, eikä yhtään notkahusta. Mie melkein taputin.
Kauppinen: Suntio ei kantanu mitään. Paitsi avaimia. Ne on kans hyvä ote-treeni.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Kauppinen: Mitä nyt?
Sinä: Näitkö sie mua viime yönä?
Kauppinen: Näin. Mie tein yöpunttia. Tulitte museolta päin, sie ja suntio. Sulla oli se hauki sylissä.
Kauppinen: Selkä suorana, paino kantapäillä. Kaheksan kiloa haukea, eikä yhtään notkahusta. Mie melkein taputin.
Kauppinen: Suntio ei kantanu mitään. Paitsi avaimia. Ne on kans hyvä ote-treeni.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Kauppinen: Hm.
Sinä: Näitkö sie mua viime yönä?
Kauppinen: Näin. Mie tein yöpunttia. Tulitte museolta päin, sie ja suntio. Sulla oli se hauki sylissä.
Kauppinen: Selkä suorana, paino kantapäillä. Kaheksan kiloa haukea, eikä yhtään notkahusta. Mie melkein taputin.
Kauppinen: Suntio ei kantanu mitään. Paitsi avaimia. Ne on kans hyvä ote-treeni.
```

**Kun kaikki vihjeet on löydetty**

```
Kauppinen: Kauppinen. Penkistä nousee sataneljäkymmentä. Sie et kysyny, mutta näin sun silmistä, että mietit.
```

**Kun kaikki vihjeet on löydetty**

```
Kauppinen: Sata grammaa rahkaa, sata grammaa rahkaa, ja sitte nukkumaan. Rahka sylissä.
```

**Kun kaikki vihjeet on löydetty**

```
Kauppinen: Pokkari nostaa enemmän. Älä sano sille, että mie sanoin.
```

**Kun kaikki vihjeet on löydetty**

```
Kauppinen: Tänään on jalkapäivä. Eilenki oli. Mie en pääse enää kotiin portaita.
```

**Kun kaikki vihjeet on löydetty**

```
Kauppinen: Mitä nyt?
```

**Tehtävä paketti = 1**

```
Kauppinen: Sata grammaa rahkaa, sata grammaa rahkaa, ja sitte nukkumaan. Rahka sylissä.
Sinä: Näitkö sie mua viime yönä?
Kauppinen: Näin. Mie tein yöpunttia. Tulitte museolta päin, sie ja suntio. Sulla oli se hauki sylissä.
Kauppinen: Selkä suorana, paino kantapäillä. Kaheksan kiloa haukea, eikä yhtään notkahusta. Mie melkein taputin.
Kauppinen: Suntio ei kantanu mitään. Paitsi avaimia. Ne on kans hyvä ote-treeni.
```

**Kultaisessa nousuhumalassa (0,8–1,5 ‰)**

```
Kauppinen: Kauppinen. Penkistä nousee sataneljäkymmentä. Sie et kysyny, mutta näin sun silmistä, että mietit.
Sinä: Näitkö sie mua viime yönä?
Kauppinen: Näin. Mie tein yöpunttia. Tulitte museolta päin, sie ja suntio. Sulla oli se hauki sylissä.
Kauppinen: Selkä suorana, paino kantapäillä. Kaheksan kiloa haukea, eikä yhtään notkahusta. Mie melkein taputin.
Kauppinen: Suntio ei kantanu mitään. Paitsi avaimia. Ne on kans hyvä ote-treeni.
Kauppinen: Nyt ku sie oot noin rento, nii sanon suoraan: sie pitelit sitä haukea hellemmin ku mie oon koskaan pidelly ketään.
```

## Aune (`aune`)

**Ensimmäinen kohtaaminen**

```
Aune: Aune. Mie käyn kaupassa. Kauppa on kiinni. Mie käyn silti.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Aune: Niin?
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Aune: Sirkka varmaan vitsailee taas. Pitää odottaa.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Aune: No? Ootko menossa sisään? Yritä sieki.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Aune: Ovi ei auennu tänäänkään. Ehkä huomenna.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Aune: Hm.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Aune: Mitä nyt?
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Aune: Onneks en tarvinnu mitään. Paitsi maitoa.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Aune: No?
```

## Tapio (`tapio`)

**Ensimmäinen kohtaaminen**

```
Tapio: Tapio. Mie etsin kalaa. Se on kyllä museossa. Mutta mie etsin silti.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Tapio: Jos näet suomuja, ilmota.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Tapio: Näkykö evää?
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Tapio: Hm.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Tapio: No?
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Tapio: Hauki ei voi olla kaukana. Ei tää oo mikään valtameri.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Tapio: Päivällä ne piilottelee. Ihan varmasti.
```

**Kun kaikki vihjeet on löydetty**

```
Tapio: Mitä nyt?
```

**Kun kaikki vihjeet on löydetty**

```
Tapio: Niin?
```

## Opa (`opa`)

**Ensimmäinen kohtaaminen**

```
Opa: Opa. Mulla on Saab, vuosimallia 1991. Täysin ongelmaton. Älä vaan kato liian läheltä, se vaistoaa sen.
Opa: Joo, vähäsen mie oon velkaa kalasta. Mutta kala on jo syöty. Velka on... käsitteellinen.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Opa: Jos kuulet jonku kyselevän rahaa, en mie oo täälä.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Opa: Hyvää oli. Maksan sitte ku se kasvaa takasin.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Opa: Mun auto on ku lapsi, joka ei koskaan puhu takasin.
```

**Tehtävä opaHits = 1**

```
Opa: Joku on heittäny munia mun Saabiin! Kuka tekee tommosta?!
Opa: Mie epäilen kanaa. Tai naapuria. Tai kanan naapuria.
```

**Tehtävä opaHits = 1**

```
Opa: Joku on heittäny munia mun Saabiin! Kuka tekee tommosta?!
Opa: Mie epäilen kanaa. Tai naapuria. Tai kanan naapuria.
```

**Tehtävä opaHits = 3**

```
Opa: Keltuaisesta on tullu ruostetta. Mun Saab tuoksuu ku aamiainen!
Opa: Kuka sen on tehny? Mie kysyn joka ikiseltä. Sie oot seuraava.
```

**Tehtävä opaHits = 3**

```
Opa: Keltuaisesta on tullu ruostetta. Mun Saab tuoksuu ku aamiainen!
Opa: Kuka sen on tehny? Mie kysyn joka ikiseltä. Sie oot seuraava.
```

**Tehtävä opaHits = 3**

```
Opa: Mun auto on täynnä munaa! MUNAA! Kuka heittää munia autoon?!
Opa: Sie et varmaan oo nähny ketään? Joku pitkä tai lyhyt tai... joku? Kana?
```

## Kosti (`kosti`)

**Ensimmäinen kohtaaminen**

```
Kosti: Kosti. Kalakauppias. Myyn kalaa kaikille ja kaikesta. Mutta yks mies on velkaa mulle 140 euroa, eikä maksa.
Kosti: Kosti heiluttaa haukea kuin osoitinkeppiä.  [VALINTA]
  ▸ Sinä: "Kuka se on?"  (jää valikkoon)
    Kosti: Opa. Sillä on Saab Europubin pihassa. Vuosimallia 1991 ja ylpeä siitä.
  ▸ Sinä: "Mitä sie aiot tehdä?"  (jää valikkoon)
    Kosti: Rahaa mie en saa, ni otan ainaki hyvityksen. Munilla.
  ▸ Sinä: "Mie voin hoitaa sen."  (jatkaa eteenpäin)
    Kosti: Hyvä. Tässä kuus munaa. Heitä niitä Opan autoon. Viis osumaa riittää, ja sitte sie saat multa tervapurkin. Taisto tarvitsee sitä veneeseen.
    Kosti: Mutta heitä ku Opa ei nää. Se ramppaa pubin ja auton väliä.
    Kosti: Ku se on sisällä, auto on vapaa. Ku se on ulkona, se näkee kaiken. Ei se oo fiksu, mutta silmät sillä on.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Kosti: Viis osumaa. Muna lentää ku Opa ei näe. Munia: 6, osumia: 0/5.
```

**Tehtävä fishN = 1**

```
Kosti: Kalaa! Tuoretta! No, tuoretta ennen ku nostit sen. 1 kala. Kirjaan ne Opan velkoihin. Kaupat.
```

**Tehtävä fishN = 1**

```
Kosti: Kalaa! Tuoretta! No, tuoretta ennen ku nostit sen. 1 kala. Kirjaan ne Opan velkoihin. Kaupat.
```

**Tehtävä fishN = 2**

```
Kosti: Kalaa! Tuoretta! No, tuoretta ennen ku nostit sen. 2 kalaa. Kirjaan ne Opan velkoihin. Kaupat.
```

**Tehtävä fishN = 2**

```
Kosti: Kalaa! Tuoretta! No, tuoretta ennen ku nostit sen. 2 kalaa. Kirjaan ne Opan velkoihin. Kaupat.
```

**Tehtävä fishN = 3**

```
Kosti: Kalaa! Tuoretta! No, tuoretta ennen ku nostit sen. 3 kalaa. Kirjaan ne Opan velkoihin. Kaupat.
```

**Tehtävä fishN = 3**

```
Kosti: Kalaa! Tuoretta! No, tuoretta ennen ku nostit sen. 3 kalaa. Kirjaan ne Opan velkoihin. Kaupat.
```

**Tehtävä opa = 1**

```
Kosti: Munat loppu? Tässä kolme lisää. Älä suutu, kuluja on. Ne on mulle kirjoilla.
```

**Tehtävä opa = 1**

```
Kosti: Munat loppu? Tässä kolme lisää. Älä suutu, kuluja on. Ne on mulle kirjoilla.
```

**Tehtävä opa = 2**

```
Kosti: Kuulin jo. Koko kylä puhuu autosta, joka on ku omelettipannu.
Kosti: Tässä terva. Rahaa en saanu, mutta hyvän mielen sain. Melekeen sama.
```

**Tehtävä opa = 2**

```
Kosti: Kuulin jo. Koko kylä puhuu autosta, joka on ku omelettipannu.
Kosti: Tässä terva. Rahaa en saanu, mutta hyvän mielen sain. Melekeen sama.
```

**Tehtävä opa = 3**

```
Kosti: Opa on nyt kiltimpi. Tai vaan varovaisempi. Kala on silti maksamatta.
```

**Tehtävä opa = 3**

```
Kosti: Opa on nyt kiltimpi. Tai vaan varovaisempi. Kala on silti maksamatta.
```

**Tehtävä opaHits = 1**

```
Kosti: Viis osumaa. Muna lentää ku Opa ei näe. Munia: 6, osumia: 1/5.
```

**Tehtävä opaHits = 2**

```
Kosti: Viis osumaa. Muna lentää ku Opa ei näe. Munia: 6, osumia: 2/5.
```

**Tehtävä opaHits = 3**

```
Kosti: Viis osumaa. Muna lentää ku Opa ei näe. Munia: 6, osumia: 3/5.
```

## Tapani (`tapani`)

**Ensimmäinen kohtaaminen**

```
Tapani: Hss. Hiljaa. Tapani. Yökalastaja. Mie kalastan vaan yöllä, ku päivällä kalat on nähny mut.
Tapani: Vinkki ilmaseks: yöllä kuha ja hauki liikkuu, ja joskus tulee kultaruutana. Siitä saa kahdeksan euroa Kostilta.
Tapani: Älä heitä liian lujaa. Kalat säikkyy ihmisen sydämenlyöntejä.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Tapani: Kolmekymmentä vuotta tässä. Saalis: yks saapas ja elämänviisaus.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Tapani: Yöllä järvi on ihan eri paikka. Se kertoo asioita.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Tapani: Hss. Koho liikkui. Ei, se oli tuuli.
```

## Raija (`raija`)

**Ensimmäinen kohtaaminen**

```
Raija: Raija. Yölenkkeilijä. Päivällä on liikaa väkeä ja liikaa tervehtimistä.
Raija: Näin eilen yöllä pitkän miehen kävelevän pyyhkeessä itään päin. Se hyräili. Mie sanoin "hyvää yötä". Se sano "kala". Siinä kaikki.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Raija: Yöllä kylä on hiljaa. Silloin se ei valehtele.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Raija: Älä sano naapureille, että mie kävelen. Ne luulee mua kuolleeks.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Raija: Kuu on tänään liian iso. Se kattoo mua.
```

## Uni-Kalle (`unikalle`)

**Ensimmäinen kohtaaminen**

```
Uni-Kalle: Zzz... mmh? Joo, nukun. Tää penkki oli mun jo ennen ku kauppaa ees rakennettiin.
Uni-Kalle: Ota tää. En mie muista ostaneeni. Taitaa olla olut. Tai sitte se on mun jalka.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Uni-Kalle: Zzz... ei... mie en... zzz...
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Uni-Kalle: *kääntyy kyljelleen* Hiljaa. Mie unohdan jotain tärkeää.
```

## Hilla (`hilla`)

**Ensimmäinen kohtaaminen**

```
Hilla: Hilla. Morsian. Mun pitäis mennä naimisiin kirkossa. Ei tänään, mutta pian. Joskus.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Hilla: Voi sinua. Kuule, mie tarviin apua. Vihkisormus on kadonnu. Se putosi järveen, ku mie tein... no, ku mie katsoin kuvaa.
Hilla: Laiturin liepeillä. Kala nielaisi sen. Mie tiiän, ku näin sen. Kala katto mua. Se oli iloinen.
Hilla: Jos sie onkit sen, mie maksan viistoista euroa. Ja sie saat tulla häihin. Ei saa juua boolimaljasta.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Hilla: Sormus on järvessä. Kala nielaisi sen. Käytä onkea laiturilla tai rannalla. Yöllä kalat on aktiivisempia.
```

**Tehtävä sormus = 2**

```
Hilla: SORMUS! Se on... se on vähän märkä. Ja vähän kalanhajunen. Mie rakastan sitä ihan yhtä paljon.
Hilla: Tässä viistoista euroa ja kutsu: häät on huomenna. Tai ylihuomenna. Joskus.
```

**Tehtävä sormus = 3**

```
Hilla: Väittävät että häät on elämän onnellisin päivä. Propagandaa.
```

**Tehtävä sormus = 3**

```
Hilla: En mie tiiä, onko mulla kylmät jalat vai kylmät kengät.
```

**Tehtävä sormus = 3**

```
Hilla: Kirkko on iso. Se on hyvä. Isompi on parempi.
```

## Uolevi (`uolevi`)

**Ensimmäinen kohtaaminen**

```
Uolevi: Hei, sie. Mie oon Uolevi. Kirkkolammen uimamestari. Ja mie oon tässä pyyhkeessä, ku mun uimahousut karkas.
Uolevi: Ne lähti Jouhenjokeen. Kukaan ei uskalla perään, enkä varsinkaan mie.
Uolevi: Jos haet ne, mie maksan viis euroa. Ne on sinisiä. Vähän ruskeita ne on nyt.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Uolevi: Ne on joessa. Jouhenjoessa, kylän keskellä. Mene vaan. Haiset hetken. Se on hinta.
```

**Tehtävä uimahousut = 2**

```
Uolevi: Mun UIMAHOUSUT! Voi, ne on... aika ruskeet. Ja ne haisee. Mutta ne on MUN.
Uolevi: Hyvä, että pesit itses. Mie pesen nämä. Joskus.
Uolevi: Tässä viitonen ja mitali: "Uimamestarin ystävä". Pahvista, mutta silti.
```

**Tehtävä uimahousut = 2**

```
Uolevi: Mun UIMAHOUSUT! Voi, ne on... aika ruskeet. Ja ne haisee. Mutta ne on MUN.
Uolevi: Hyvä, että pesit itses. Mie pesen nämä. Joskus.
Uolevi: Tässä viitonen ja mitali: "Uimamestarin ystävä". Pahvista, mutta silti.
```

**Tehtävä uimahousut = 3**

```
Uolevi: Uolevi. Kirkkolammen uimamestari. Ainoa uimari, ainoa mestari.
```

**Tehtävä uimahousut = 3**

```
Uolevi: Uimakausi on aina. Vesi on märkää. Se on kaikki, mitä mie tiiän.
```

## Rami (`rami`)

**Ensimmäinen kohtaaminen**

```
Sinä: Vanhan nuotion ääressä istuu mies pyyhkeessä. Kaulassa roikkuu iso avainnippu, kainalossa täytetty hauki, ympärillä lojuu nakinkääreitä.
Sinä: Rami!
Rami: SIE! Sie tulit takasin!
Sinä: Mitä sie täällä teet? Koko kylä ettii sua!
Rami: Rami nousee jäykästi. Huulet ovat sinisiä ja silmissä on tuomiopäivän kirkkaus.  [VALINTA]
  ▸ Sinä: "Miten sie edes tänne pääsit?"  (jää valikkoon)
    Rami: SIE souit mut tänne! Sie sanoit, että hauki tarvitsee happea ja että järvellä on parasta happea. Mie en osannu väittää vastaan.
    Rami: Taiston toisella veneellä. Se on semmonen, joka ei sinänsä uppoo. Se vaan käyttäytyy ku vene, joka aikoo upota.
  ▸ Sinä: "Miks sulla on museon hauki?"  (jää valikkoon)
    Rami: Se oli sun idea! Sie väitit, että hauki kuuluu järveen. Mie olin samaa mieltä. Se oli ainoo asia, mistä myö oltiin koko iltana samaa mieltä.
    Rami: Mie yritin työntää sen järveen. Hauki kellui. Mie en osaa selittää sitä. Se kattoo mua vieläki.
  ▸ Sinä: "Mikä sulla on hätänä?"  (jatkaa eteenpäin)
    Rami: SIE jätit mut tänne! Sanoit, että lähet hakemaan sinappia ja soudit pois!
    Rami: Kuus tuntia. Mie oon ollu täällä kuus tuntia hauen kanssa. Ja se ei ees puhu takasin.
    Sinä: ...Sinappia.
    Rami: Joo. Sinappia. Mie en kysyny, miksi. Mie en oo koskaan kysyny sulta mitään, ja tässä ollaan.
    Rami: Hei, vielä yks juttu. Anteeksi, mutta... onko tänään häät? Mulla on avaimet. Kirkko on lukossa. Pappi on varmaan sekaisin.
    Rami: Okei. Hauki ensin. Mitä myö tehhään sille?
```

## Pokkari (`pokkari`)

**Ensimmäinen kohtaaminen**

```
Pokkari: Mitä sulla on tuossa? ...
Pokkari: ...
Pokkari: Ei. Ei voi olla. Vuoden -97 karaokekasetti.
Pokkari: Pokkari nyyhkii. Iso mies, pieni kasetti. Molemmat näyttää yllättävän lempeiltä.
Pokkari: Sano ettet sie oo kattonu tätä. Sano ettet.
Pokkari: Pokkari niistää nenänsä hihaan.  [VALINTA]
  ▸ Sinä: "En tietenkään. Mistä se ees kertoo?"  (jää valikkoon)
    Pokkari: ...Mie vedin Dingon Autiotalon. Kyynel silmässä. Kaks kertaa putkeen.
    Pokkari: Koko koulu oli paikalla. Siitä lähtien mie oon ollu portsari. Kukaan ei uskalla naurahtaa portsarille.
  ▸ Sinä: "Mitä mie saan tästä?"  (jatkaa eteenpäin)
    Pokkari: Okei. Kuuntele. Tää ei koskaan tapahtunu. Sie tulit tänä aamuna rannalta kännissä airot olalla. Mie otin ne talteen, ettei kukaan souda kännissä.
    Pokkari: Tässä. Vie pois ja unoha koko kasetti. Ja ovet on sulle aina auki.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Pokkari: Hei. Sie. Mulla on... asia. Se ei oo uhkaus. Se on pyyntö.
Pokkari: Kolmannella luokalla mie tein Matille yhen jutun. Ei sillon anteeks pyydelty.
Pokkari: Tässä kirje. Kirjotin kolme kertaa ku kaks ekaa meni märiks. Vie Matille. Älä lue. Tai lue, mutta pidä turpas kii.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Pokkari: Kirje Matille. Wanhassa Koirassa tai kadulla. Se on aina jossaki. Mene.
```

**Tehtävä pokkari = 1**

```
Pokkari: Pokkari. Muistatko mut? Mie muistan sut. Kolmas luokka, välitunti, se liukumäki.
Pokkari: Narikkamaksu MobilePayllä. Ei, sulla ei oo takkia. Ei se haittaa. Sie oot kasvanu. Vähän.
Pokkari: Sisään vaan. Pesonen on tiskillä.
```

**Tehtävä pokkari = 1**

```
Pokkari: Pokkari. Muistatko mut? Mie muistan sut. Kolmas luokka, välitunti, se liukumäki.
Pokkari: Narikkamaksu MobilePayllä. Ei, sulla ei oo takkia. Ei se haittaa. Sie oot kasvanu. Vähän.
Pokkari: Sisään vaan. Pesonen on tiskillä.
```

**Tehtävä pokkari = 2**

```
Pokkari: No? ...Mitä se sanoi?
Sinä: Matti sanoi, että on antanu anteeks jo vuonna 1998. Mutta kiitti kirjeestä. Ja että kahvit ois kivat.
Pokkari: ...Kahvit. Joo. Mie tuon kahvit. Mie tuon ne niinku mie teen kaiken: liian isosti.
Pokkari: Tässä kymmenen euroa. Ja kuule, sie oot kaveri. Kaveri saa joka päivä yhen oluen mun piikkiin.
```

**Tehtävä pokkari = 3**

```
Pokkari: Kaveri! Tässä päivän olut. Se on mun piikkiin. Mun piikki on isompi ku sun.
```

## Pesonen (`pesonen`)

**Ensimmäinen kohtaaminen**

```
Pesonen: Pesonen. Europub. Olutta, shotteja ja pitsaa. Ei kysymyksiä, paitsi jos kysyt Sepistä.
Sinä: Pesonen, muistatko eilisen? Mie ja Rami?
Pesonen: Rami? Suntio? Joo. Istuitte tossa kahestaan. Rami heilutti avaimia ja vannotti, etteivät ne ikinä huku.
Pesonen: Lasku hoidettiin "MobilePay-heittona". Mie en oo vielä nähny sitä heittoa. Mutta mie luotan teihin. Vähän.
Pesonen: Sitte sie ehdotit, että käytäis katsomassa museon hauen kokoa. Rami sano ettei hänellä ole mitään sitä vastaan. Se oli se huono hetki.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Pesonen: No niin?
Sinä: Pesonen, muistatko eilisen? Mie ja Rami?
Pesonen: Rami? Suntio? Joo. Istuitte tossa kahestaan. Rami heilutti avaimia ja vannotti, etteivät ne ikinä huku.
Pesonen: Lasku hoidettiin "MobilePay-heittona". Mie en oo vielä nähny sitä heittoa. Mutta mie luotan teihin. Vähän.
Pesonen: Sitte sie ehdotit, että käytäis katsomassa museon hauen kokoa. Rami sano ettei hänellä ole mitään sitä vastaan. Se oli se huono hetki.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Pesonen: Pesonen palvelee. Tai ainaki seisoo tässä.
Sinä: Pesonen, muistatko eilisen? Mie ja Rami?
Pesonen: Rami? Suntio? Joo. Istuitte tossa kahestaan. Rami heilutti avaimia ja vannotti, etteivät ne ikinä huku.
Pesonen: Lasku hoidettiin "MobilePay-heittona". Mie en oo vielä nähny sitä heittoa. Mutta mie luotan teihin. Vähän.
Pesonen: Sitte sie ehdotit, että käytäis katsomassa museon hauen kokoa. Rami sano ettei hänellä ole mitään sitä vastaan. Se oli se huono hetki.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Pesonen: Tiski on auki. Se on aina auki. Sellanen se on.
Sinä: Pesonen, muistatko eilisen? Mie ja Rami?
Pesonen: Rami? Suntio? Joo. Istuitte tossa kahestaan. Rami heilutti avaimia ja vannotti, etteivät ne ikinä huku.
Pesonen: Lasku hoidettiin "MobilePay-heittona". Mie en oo vielä nähny sitä heittoa. Mutta mie luotan teihin. Vähän.
Pesonen: Sitte sie ehdotit, että käytäis katsomassa museon hauen kokoa. Rami sano ettei hänellä ole mitään sitä vastaan. Se oli se huono hetki.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Pesonen: Mitä saisi olla?
Sinä: Pesonen, muistatko eilisen? Mie ja Rami?
Pesonen: Rami? Suntio? Joo. Istuitte tossa kahestaan. Rami heilutti avaimia ja vannotti, etteivät ne ikinä huku.
Pesonen: Lasku hoidettiin "MobilePay-heittona". Mie en oo vielä nähny sitä heittoa. Mutta mie luotan teihin. Vähän.
Pesonen: Sitte sie ehdotit, että käytäis katsomassa museon hauen kokoa. Rami sano ettei hänellä ole mitään sitä vastaan. Se oli se huono hetki.
```

**Kun kaikki vihjeet on löydetty**

```
Pesonen: Pesonen. Europub. Olutta, shotteja ja pitsaa. Ei kysymyksiä, paitsi jos kysyt Sepistä.
```

**Kun kaikki vihjeet on löydetty**

```
Pesonen: Pesonen palvelee. Tai ainaki seisoo tässä.
```

**Kun kaikki vihjeet on löydetty**

```
Pesonen: No niin?
```

**Kun kaikki vihjeet on löydetty**

```
Pesonen: Tiski on auki. Se on aina auki. Sellanen se on.
```

**Kun kaikki vihjeet on löydetty**

```
Pesonen: Mitä saisi olla?
```

**Tehtävä tynnyri = 1**

```
Pesonen: Tynnyrejä 0/3. Ne on tuolla kylällä. Äläkä pysähdy välillä juomaan. Ei sie eikä tynnyrit.
```

**Tehtävä tynnyri = 1**

```
Pesonen: Tynnyrejä 0/3. Ne on tuolla kylällä. Äläkä pysähdy välillä juomaan. Ei sie eikä tynnyrit.
```

**Liian selvänä (alle 0,5 ‰)**

```
Pesonen: Hei, sie. Mulla on kriisi. Kellari on tyhjä. Tynnyrit on kylällä, ku joku... ei kysytä.
Pesonen: Kolme tynnyriä. Yks etelässä, yks tuolla toisella puolella ja yks koulun suunnalla. Ne on raskaita, ni sie hidastut.
Pesonen: Tuo ne tänne, nii mie maksan kaksitoista euroa. Ei, älä availe niitä. Ei, älä nuuhki.
```

**Kultaisessa nousuhumalassa (0,8–1,5 ‰)**

```
Pesonen: Pesonen. Europub. Olutta, shotteja ja pitsaa. Ei kysymyksiä, paitsi jos kysyt Sepistä.
Sinä: Pesonen, muistatko eilisen? Mie ja Rami?
Pesonen: Rami? Suntio? Joo. Istuitte tossa kahestaan. Rami heilutti avaimia ja vannotti, etteivät ne ikinä huku.
Pesonen: Lasku hoidettiin "MobilePay-heittona". Mie en oo vielä nähny sitä heittoa. Mutta mie luotan teihin. Vähän.
Pesonen: Sitte sie ehdotit, että käytäis katsomassa museon hauen kokoa. Rami sano ettei hänellä ole mitään sitä vastaan. Se oli se huono hetki.
Pesonen: No ku sie noin mukavasti kysyt: te ette menny suoraan museolle. Työ menitte ensin Koiraan. Aaro oli siellä. Aaro on aina siellä.
```

## Sepi (`sepi`)

**Ensimmäinen kohtaaminen**

```
Sepi: Hic. Sepi. Mie en oo juonu ku... kaks tuntia. Eikun kaks päivää. Ihan sama.
Sepi: Mie istun tässä, ku jakkara on mun. Tai Pesosen. Ei se oo tarkistanu.
Sepi: Ota tuoppi. Löysin sen jostaki. En muista mistä, mutta se oli täysi.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Sepi: Hic. Kultahammas lähti. Isoisän vanha. No ei oikeesti, mutta siltä se tuntu.
Sepi: Se lähti eilen lentoon, ku nauroin Erkon tikanheitolle. Se lensi ulos ovesta ja kauas. Tai ehkä sisään. En mie muista.
Sepi: Jos löydät sen kylältä, tuo se tänne. Mie maksan kuuen euron palkkion. Se on kaikki mitä mulla on. Ja sekin on lainattu.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Sepi: Hic. Se on jossain ulkona. Kultainen. Kiiltää. Ku Pokkarin pää, mutta pienempi.
```

**Tehtävä hammas = 2**

```
Sepi: Mun HAMMAS! Anna tänne! Kuule, ei tää oo mun... tää on jonku muun... no mitä väliä. Tää on kultaa.
Sepi: *klik* Näytänkö nyt viisaammalta? En? Hic. Okei.
Sepi: Tässä kuus euroa ja yks vinkki: älä koskaan naura tikanheiton aikana.
```

**Tehtävä hammas = 2**

```
Sepi: Mun HAMMAS! Anna tänne! Kuule, ei tää oo mun... tää on jonku muun... no mitä väliä. Tää on kultaa.
Sepi: *klik* Näytänkö nyt viisaammalta? En? Hic. Okei.
Sepi: Tässä kuus euroa ja yks vinkki: älä koskaan naura tikanheiton aikana.
```

**Tehtävä hammas = 3**

```
Sepi: Mie lähen kotiin kohta. Tai en lähe. Kumpi on lyhyempi matka?
```

## Erkko (`erkko`)

**Ensimmäinen kohtaaminen**

```
Erkko: Erkko. Iso mies. Mahtuu hädin tuskin tähän pubiin.
Erkko: Biljardissa mie oon lyömätön. Kerran hävisin, mutta se oli pöydän vika.
Erkko: Tässä, vedä tää kossu, nii mie kerron salaisuuden.
Erkko: Salaisuus: Sepi ei oikeesti oo pieni. Muut vaan seisoo liian kaukana.
Erkko: Mie puhun vaan tikanheittäjille. Taulu on tuolla seinällä. Yritä edes.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Erkko: Mie pelaan yksin, ku ei kukaan voita mua. Eikä uskalla yrittääkään.
```

**Kun kaikki vihjeet on löydetty**

```
Erkko: Erkko. Iso mies. Mahtuu hädin tuskin tähän pubiin.
Erkko: Biljardissa mie oon lyömätön. Kerran hävisin, mutta se oli pöydän vika.
Erkko: Tässä, vedä tää kossu, nii mie kerron salaisuuden.
Erkko: Salaisuus: Sepi ei oikeesti oo pieni. Muut vaan seisoo liian kaukana.
```

**Kultaisessa nousuhumalassa (0,8–1,5 ‰)**

```
Erkko: Erkko. Iso mies. Mahtuu hädin tuskin tähän pubiin.
Erkko: Biljardissa mie oon lyömätön. Kerran hävisin, mutta se oli pöydän vika.
Erkko: Tässä, vedä tää kossu, nii mie kerron salaisuuden.
Erkko: Salaisuus: Sepi ei oikeesti oo pieni. Muut vaan seisoo liian kaukana.
Erkko: Okei. Sulla on tikanheittäjän katse. Nyt mie puhun.
Erkko: Rami oli tässä eilen. Se hävisi mulle kolme kertaa putkeen. Taulu oli vinossa, mutta se hävisi silti.
Erkko: Se sano, että kirkko ei häviä koskaan. Mie sanoin, että tää ei oo kirkko. Se ei vastannu. Hyvä, että tuli sanottua.
```

## Jorma (`jorma`)

**Ensimmäinen kohtaaminen**

```
Jorma: Jorma. Mie pelaan korttia itseäni vastaan. Voitan aina. Häviän aina. Tasapeli on epätodennäköinen.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Jorma: Tämä on sentään pelkkää urheilua.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Jorma: No?
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Jorma: Hm.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Jorma: Kukaan ei huijaa, kun on yksin. Paitsi mie.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Jorma: Niin?
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Jorma: Hmm. Ässä.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Jorma: Mitä nyt?
```

## Marketta (`marketta`)

**Ensimmäinen kohtaaminen**

```
Marketta: Marketta. Käyn täällä joka päivä neljältä terapiassa. Pesonen ei vaan oo vielä hoksannu olevansa terapeutti.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Marketta: Hm.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Marketta: Yksi pieni vielä.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Marketta: Mie en oo humalassa. Mie oon vaan ilmava.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Marketta: Pesonen, sie oot ihmisen paras ystävä.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Marketta: No?
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Marketta: Mitä nyt?
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Marketta: Niin?
```

## Ridge (`ridge`)

**Ensimmäinen kohtaaminen**

```
Ridge: Ridge. Ja tässä on Brooke. Me ollaan oltu yhessä kakskymmentä vuotta, ja...
Brooke: Yheksäntoista. Yks vuos oltiin erossa.
Ridge: Se oli viikonloppu, Brooke.
Brooke: Se TUNTU vuodelta, Ridge.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Ridge: Mie näin sut eilen, Brooke. Sen toisen kanssa.
Brooke: Se oli pesukoneen korjaaja, Ridge.
Ridge: Ja korjasko se?
Brooke: Ei. Siinä se tragedia onkin.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Brooke: Kuka tuo on?
Ridge: Se on se bestman.
Brooke: Onko se sun veli?
Ridge: Kaikki ei oo mun veljiä, Brooke.
Brooke: Niin sie sanoit viimeksiki.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Ridge: Katso mua silmiin ja sano, ettet syöny sitä viimestä lihapiirakkaa.
Brooke: Mie en voi, Ridge.
Ridge: Et voi katsoa vai et voi sanoa?
Brooke: Mulla on suu täynnä.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Brooke: Ridge. Meijän pitää puhua.
Ridge: Tiiän. Mie oon aina tienny.
Brooke: Maito on loppu.
Ridge: ...Kuinka kauan sie oot tienny?
Brooke: Aamusta asti.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Brooke: Kerro sille, Ridge. Kerro se suntiosta.
Ridge: Se istu tuossa eilen ja...
Brooke: ...heilutti avaimia ja...
Ridge: ...mie olin kertomassa, Brooke.
Brooke: Sie kerrot aina liian hitaasti.
```

## Brooke (`brooke`)

**Ensimmäinen kohtaaminen**

```
Brooke: Kuka tuo on?
Ridge: Se on se bestman.
Brooke: Onko se sun veli?
Ridge: Kaikki ei oo mun veljiä, Brooke.
Brooke: Niin sie sanoit viimeksiki.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Brooke: Kerro sille, Ridge. Kerro se suntiosta.
Ridge: Se istu tuossa eilen ja...
Brooke: ...heilutti avaimia ja...
Ridge: ...mie olin kertomassa, Brooke.
Brooke: Sie kerrot aina liian hitaasti.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Ridge: Katso mua silmiin ja sano, ettet syöny sitä viimestä lihapiirakkaa.
Brooke: Mie en voi, Ridge.
Ridge: Et voi katsoa vai et voi sanoa?
Brooke: Mulla on suu täynnä.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Brooke: Ridge. Meijän pitää puhua.
Ridge: Tiiän. Mie oon aina tienny.
Brooke: Maito on loppu.
Ridge: ...Kuinka kauan sie oot tienny?
Brooke: Aamusta asti.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Ridge: Mie näin sut eilen, Brooke. Sen toisen kanssa.
Brooke: Se oli pesukoneen korjaaja, Ridge.
Ridge: Ja korjasko se?
Brooke: Ei. Siinä se tragedia onkin.
```

## Veijo (`veijo`)

**Ensimmäinen kohtaaminen**

```
Veijo: Veijo. Mie odotan biljardivuoroa. Erkko pelaa yksin. Se on pelannu samaa peliä kolme päivää. Mie odotan.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Veijo: Niin?
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Veijo: Erkko, sie et voi pelata mustalla ja valkoisella.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Veijo: Mie oon ylpeä odottaja.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Veijo: Mitä nyt?
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Veijo: No?
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Veijo: Hm.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Veijo: Seuraava vuoro. Tai ylihuomenna.
```

## Aino (`aino`)

**Ensimmäinen kohtaaminen**

```
Aino: Aino. Mie oon kyläkirjailija. Kirjoitan kirjaa kylän asukkaista. Sie oot luku seitsemän. "Se, joka ei muista." Hyvä nimi.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Aino: Hmm. Hyvä repliikki. Kirjoitan sen muistiin.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Aino: Hm.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Aino: Tämä menee kirjaan.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Aino: Mitä nyt?
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Aino: No?
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Aino: Älä liiku, mie luonnostelen sua.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Aino: Niin?
```

## Pirkko (`pirkko`)

**Ensimmäinen kohtaaminen**

```
Pirkko: Pirkko. Wanhan Koiran emäntä. Täällä on oltu vuodesta 1993.
Pirkko: Matti on mulle velkaa kolme euroa kermakannusta. Käy perimässä. Saat 3 euroa provisiota.
Pirkko: Se on vähän enemmän ku velka, mutta kuka sitä laskee.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Pirkko: Kolikot... ja nöyhtää... ja hammas. Ihan Matti.
Pirkko: Tässä sun provisio: 3 euroa. Ja jos näet sen, älä sano, että mie itkin.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Pirkko: Kermakannu on tuossa. Älä juo sitä. Tai juo, mutta älä sano että mie sanoin.
```

**Kun kaikki vihjeet on löydetty**

```
Pirkko: Matti on ulkona terassilla. Sano että Pirkko kysyi. Se tietää jo.
```

**Tehtävä kukat = 2**

```
Pirkko: Kukkia? "Tuntemattomalta ihailijalta"? Kulmassa lukee Matti, kaks sydäntä ja vähän sinappia.
Pirkko: Sano Matille, että mie tiiän. Ja että se on yhä kolme euroa velkaa. Mutta kyllä mie tuun katsomaan, ku on rauhallisempaa.
Pirkko: Kiitos. Ota tästä pullo. Ja varo hautausmaan kukkia, ne on Tauno-vainajan.
```

**Tehtävä kukat = 2**

```
Pirkko: Kukkia? "Tuntemattomalta ihailijalta"? Kulmassa lukee Matti, kaks sydäntä ja vähän sinappia.
Pirkko: Sano Matille, että mie tiiän. Ja että se on yhä kolme euroa velkaa. Mutta kyllä mie tuun katsomaan, ku on rauhallisempaa.
Pirkko: Kiitos. Ota tästä pullo. Ja varo hautausmaan kukkia, ne on Tauno-vainajan.
```

## Viina-Aaro (`aaro`)

**Ensimmäinen kohtaaminen**

```
Viina-Aaro: Aaro. Viina-Aaro. Kysy mitä vaan Wanhasta Koirasta. Mie tiiän kaiken.
Viina-Aaro: Esimerkiks koira on nimeltää Rymy. Se on täytetty. Se oli täytetty jo ennen ku se kuoli. Pitkä tarina.
Viina-Aaro: En mie maksa koskaan mitään. Mie oon paikka, en asiakas.
Sinä: Muistatko eilisen? Mie olin täälä suntio Ramin kanssa.
Viina-Aaro: Rami... joo, jotaki muistan. Muistaisin paremmin, jos mun kurkkua kostutettais. Ei oo pakko. Vaan tosi suositeltavaa.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Viina-Aaro: Mitä sie tiiät Koirasta? Et mitään. Mie kerron.
Sinä: Muistatko eilisen? Mie olin täälä suntio Ramin kanssa.
Viina-Aaro: Rami... joo, jotaki muistan. Muistaisin paremmin, jos mun kurkkua kostutettais. Ei oo pakko. Vaan tosi suositeltavaa.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Viina-Aaro: Istu. Mie kerron sulle kaiken uuestaan.
Sinä: Muistatko eilisen? Mie olin täälä suntio Ramin kanssa.
Viina-Aaro: Rami... joo, jotaki muistan. Muistaisin paremmin, jos mun kurkkua kostutettais. Ei oo pakko. Vaan tosi suositeltavaa.
```

**Kun kaikki vihjeet on löydetty**

```
Viina-Aaro: Aaro. Viina-Aaro. Kysy mitä vaan Wanhasta Koirasta. Mie tiiän kaiken.
Viina-Aaro: Esimerkiks koira on nimeltää Rymy. Se on täytetty. Se oli täytetty jo ennen ku se kuoli. Pitkä tarina.
Viina-Aaro: En mie maksa koskaan mitään. Mie oon paikka, en asiakas.
```

**Kun kaikki vihjeet on löydetty**

```
Viina-Aaro: Mitä sie tiiät Koirasta? Et mitään. Mie kerron.
```

**Kun kaikki vihjeet on löydetty**

```
Viina-Aaro: Istu. Mie kerron sulle kaiken uuestaan.
```

**Tehtävä murha = 1**

```
Viina-Aaro: Aaro. Viina-Aaro. Kysy mitä vaan Wanhasta Koirasta. Mie tiiän kaiken.
Viina-Aaro: Esimerkiks koira on nimeltää Rymy. Se on täytetty. Se oli täytetty jo ennen ku se kuoli. Pitkä tarina.
Viina-Aaro: En mie maksa koskaan mitään. Mie oon paikka, en asiakas.
Sinä: Muistatko eilisen? Mie olin täälä suntio Ramin kanssa.
Viina-Aaro: Rami... joo, jotaki muistan. Muistaisin paremmin, jos mun kurkkua kostutettais. Ei oo pakko. Vaan tosi suositeltavaa.
Viina-Aaro: "Mie tiiän kaiken. Hauki täytettiin vuonna 1987. Ja joku on purrut sitä. Hammasjäljet on suoraan Taiston leuasta."
Viina-Aaro: Todistajia: 2/2.
```

## Toivo (`toivo`)

**Ensimmäinen kohtaaminen**

```
Toivo: Toivo. Mie oon koiran vartija. Koira on täytetty. Se ei karkaa. Mutta mie vartioin silti, ihan varmuuden vuoksi.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Toivo: Niin?
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Toivo: Hm.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Toivo: Hyvä poika. Ei, ei sinä. Koira.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Toivo: Kermakannu, kiitos. Ei, vitsi. Pieni kuppi.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Toivo: Rymy ei syö mitään. Siksi se on niin pitkäikäinen.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Toivo: Mitä nyt?
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Toivo: No?
```

## Hilkka (`hilkka`)

**Ensimmäinen kohtaaminen**

```
Hilkka: Hilkka. Mie tulen tänne joka pyhä. En juomaan. Kuuntelemaan. Täällä kuulee kaiken ennen ku se on tapahtunu.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Hilkka: No?
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Hilkka: Hiljaa. Kuuntelen.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Hilkka: Se Pokkarin nalle... no, ei mitään.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Hilkka: Niin?
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Hilkka: Hm.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Hilkka: Mitä nyt?
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Hilkka: Hyvä juoru ei vanhene.
```

## Osmo (`osmo`)

**Ensimmäinen kohtaaminen**

```
Osmo: Osmo. Istun tässä ku tuolit on ilmasia. Kalja maksaa, nii mie vaan istun.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Osmo: Joku pyöräilee ulkona. Häiritsevää.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Osmo: Mitä nyt?
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Osmo: Hm.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Osmo: Ei kukaan nouse ylös ilman syytä.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Osmo: Niin?
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Osmo: Istua on hienoa.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Osmo: No?
```

## Ijäs (`ijas`)

**Ensimmäinen kohtaaminen**

```
Ijäs: Ijäs. Rehtori. Kalju, iso ja kiinnostunut kurinpidosta.
Ijäs: Joku on piirtänyt taululle minusta kuvan. Se ei muistuta minua. Koko koulun mielestä se muistuttaa täsmälleen.
Ijäs: Pyyhi se pois. Maksan 4 euroa. Epäilen Pokkaria. Hän on yhä kolmannella luokalla, henkisesti.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Ijäs: Taulu. Pyyhi se. Nyt. Se on tuolla seinällä, ja siinä on minun pääni.
```

**Tehtävä rehtori = 2**

```
Ijäs: Taulu on puhdas. Ei jälkeäkään. Hyvä.
Ijäs: Tässä 4 euroa. Unohda koko juttu. Muuten saat jälki-istuntoa. Aikuisena. Se on mahdollista.
```

**Tehtävä rehtori = 2**

```
Ijäs: Koulu on tänään kiinni. Miksi olet täällä? Mene pois. Ja älä mene Ilpon varastoon.
```

**Humalassa (1,8 ‰)**

```
Ijäs: Haiset kossulta. Oletko oppilas? Et. Vanhempi? Et. Vierailija. Kamalaa.
Ijäs: Ijäs. Rehtori. Kalju, iso ja kiinnostunut kurinpidosta.
Ijäs: Joku on piirtänyt taululle minusta kuvan. Se ei muistuta minua. Koko koulun mielestä se muistuttaa täsmälleen.
Ijäs: Pyyhi se pois. Maksan 4 euroa. Epäilen Pokkaria. Hän on yhä kolmannella luokalla, henkisesti.
```

## Taisto (`taisto`)

**Ensimmäinen kohtaaminen**

```
Taisto: Tervetuloa Järvikalamuseoon. Meillä on 31 kalalajia, joista neljä on elossa. Kolme ehkä.
Taisto: Tuo hauki on 1,3 metriä pitkä. Pyydetty 1983. Se ei ole kuollut, se vain lepää. Hyvin pitkään.
Taisto: Älä koske akvaarioon. Siellä asuu yksi kala. Se tietää asioita.
Taisto: Minä huomaan kyllä asiat. Tule takaisin, kun tiedät, mistä kysyä.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Taisto: Voi herran jestas. Tulit hyvään aikaan. Minulla on murhamysteeri.
Taisto: Akvaarion ahven Kalle löytyi aamulla kyljellään, ja hauen pyrstössä on hampaanjälkiä. Joku on purrut haukea. YÖLLÄ. Täällä.
Taisto: Kysele kylällä. Tuula, Mauno ja Viina-Aaro tietävät aina kaiken. Kaksi todistajaa riittää. En nuku enää. Tai nukun, mutta pelokkaana.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Taisto: Todistajia 0/2. Tuula, Mauno ja Aaro. Kysy heiltä, kuka puri haukea. Älä sano, että epäilet minua. Enhän minä ole edes epäilty.
```

**Kun kaikki vihjeet on löydetty**

```
Taisto: Tervetuloa Järvikalamuseoon. Meillä on 31 kalalajia, joista neljä on elossa. Kolme ehkä.
Taisto: Tuo hauki on 1,3 metriä pitkä. Pyydetty 1983. Se ei ole kuollut, se vain lepää. Hyvin pitkään.
Taisto: Älä koske akvaarioon. Siellä asuu yksi kala. Se tietää asioita.
```

**Tehtävä murha = 1**

```
Sinä: Taisto. Tuula näki sinut ostamassa haarukkaa. Mauno näki sinut kävelemässä museolle pyjamassa. Hammasjäljet ovat sinun leuastasi.
Taisto: ...
Taisto: Minä en... ei. Minä en... joo. Joo, se olen minä. Minä olen unissakävelijä. Heräsin aamulla ja suussa oli kalaa.
Taisto: Luulin sitä uneksi, kunnes näin hauen pyrstön. En voi kertoa tätä edes museon omistajalle.
Taisto: Tässä veneen tulppa. Se oli jo valmiina, mutta halusin antaa sen jollekulle, joka ei kerro. Älä kerro kenellekään, että tiedät. Äläkä muistuta minua itseäni.
```

**Tehtävä murha = 1**

```
Taisto: Jos kuulet kalan puhuvan, sinun pitää lopettaa juominen. Tai ei. Pidetään vain hauskaa.
```

**Liian selvänä (alle 0,5 ‰)**

```
Taisto: Tervetuloa Järvikalamuseoon. Meillä on 31 kalalajia, joista neljä on elossa. Kolme ehkä.
Taisto: Tuo hauki on 1,3 metriä pitkä. Pyydetty 1983. Se ei ole kuollut, se vain lepää. Hyvin pitkään.
Taisto: Älä koske akvaarioon. Siellä asuu yksi kala. Se tietää asioita.
Taisto: Voi herran jestas! Sinä tulit juuri oikeaan aikaan. Minulla on vihdoin joku, jolle kertoa.
Taisto: Aamulla huomasin, että museon hauki on poissa. Jalustalla oli pyyhkeestä revitty lappu: "Lainassa. R."
Taisto: Ja minun soutuveneeni oli poissa laiturilta. Sumun seasta näin, kun joku souti Nuotiosaarta kohti, hauki kainalossa. Se on se pieni saari lahdella, jossa on vanha kalastajien nuotiopaikka.
Taisto: Toinen veneeni on uponnut laiturin päähän jo kymmenen vuotta sitten. Sen saisi kuntoon, jos olisi airot, tulppa reikään ja terva saumoihin.
Taisto: Airot otti Pokkari talteen, Håykkä kertoi sen minulle. Tervaa kalakauppias Kosti lupaili, mutta hän ei anna sitä ennen kuin Opan Saab-riita on selvitetty. Ja tulppa on hukassa. Siitä myöhemmin.
```

## Sirkka (`sirkka`)

**Ensimmäinen kohtaaminen**

```
Sirkka: Sirkka Sairanen. Sairasen kauppa, perustettu 1974. Tavaraa on, ja ku ei oo, tilataan. Tilataan ja sitte odotetaan.
Sirkka: Maksa MobilePayllä, heitä vaan. Ei tää oo mikään itsepalvelu. No, oli se vitsi. Hyvä vitsi.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Sirkka: Älä koske pakastealtaaseen. Siellä on Pokkarin salainen varasto.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Sirkka: Päivää. Tai iltaa. Ostamaanko vai katsomaan, miten kallista kaikki on?
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Sirkka: Lehti tuli tänä aamuna. Tai ei tullu. Se on aina sama lehti.
```

## Mauno (`mauno`)

**Ensimmäinen kohtaaminen**

```
Mauno: Mauno. Poliisimestari. Tai ainoa poliisi, joka asemalla on. Jari on kentällä.
Mauno: Täälä ei tapahu mitään. Viimeks vuonna -97 ku Pokkari lauloi karaokessa.
Mauno: Jos ajat humalassa, Jari ottaa sut kiinni. Jos ajat tosi humalassa, Jari ei ota, mutta mie otan.
Mauno: Rami? Suntio? Ei oo ilmoitettu kadonneeks. Eikä oo tarvinnukkaan.
Mauno: Mie sanoin Jarille: jos Rami ilmestyy, ilmota. Jari sano: kuka Rami? Mie sanoin: just se.
Mauno: Mutta jos näet Pokkarin ensin, juokse. Se on poliisin neuvo.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Mauno: Jos Håykkä kysyy, en mie oo nähny mitään.
Mauno: Rami? Suntio? Ei oo ilmoitettu kadonneeks. Eikä oo tarvinnukkaan.
Mauno: Mie sanoin Jarille: jos Rami ilmestyy, ilmota. Jari sano: kuka Rami? Mie sanoin: just se.
Mauno: Mutta jos näet Pokkarin ensin, juokse. Se on poliisin neuvo.
Mauno: "Näin yöllä miehen pyjamassa kävelemässä museolle. Silmät kiinni, haarukka kädessä. Poliisi ei puutu unissakävelyyn."
Mauno: Todistajia: 1/2.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Mauno: Jos Håykkä kysyy, en mie oo nähny mitään.
Mauno: Rami? Suntio? Ei oo ilmoitettu kadonneeks. Eikä oo tarvinnukkaan.
Mauno: Mie sanoin Jarille: jos Rami ilmestyy, ilmota. Jari sano: kuka Rami? Mie sanoin: just se.
Mauno: Mutta jos näet Pokkarin ensin, juokse. Se on poliisin neuvo.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Mauno: Täälä on rauhallista. Se on mun työ, pitää täälä rauhallista.
Mauno: Rami? Suntio? Ei oo ilmoitettu kadonneeks. Eikä oo tarvinnukkaan.
Mauno: Mie sanoin Jarille: jos Rami ilmestyy, ilmota. Jari sano: kuka Rami? Mie sanoin: just se.
Mauno: Mutta jos näet Pokkarin ensin, juokse. Se on poliisin neuvo.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Mauno: Kahvia? Ei oo kahvia. Jari joi sen.
Mauno: Rami? Suntio? Ei oo ilmoitettu kadonneeks. Eikä oo tarvinnukkaan.
Mauno: Mie sanoin Jarille: jos Rami ilmestyy, ilmota. Jari sano: kuka Rami? Mie sanoin: just se.
Mauno: Mutta jos näet Pokkarin ensin, juokse. Se on poliisin neuvo.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Mauno: Putka on tyhjä. Haluutko vuokrata?
Mauno: Rami? Suntio? Ei oo ilmoitettu kadonneeks. Eikä oo tarvinnukkaan.
Mauno: Mie sanoin Jarille: jos Rami ilmestyy, ilmota. Jari sano: kuka Rami? Mie sanoin: just se.
Mauno: Mutta jos näet Pokkarin ensin, juokse. Se on poliisin neuvo.
```

**Kun kaikki vihjeet on löydetty**

```
Mauno: Mauno. Poliisimestari. Tai ainoa poliisi, joka asemalla on. Jari on kentällä.
Mauno: Täälä ei tapahu mitään. Viimeks vuonna -97 ku Pokkari lauloi karaokessa.
Mauno: Jos ajat humalassa, Jari ottaa sut kiinni. Jos ajat tosi humalassa, Jari ei ota, mutta mie otan.
Mauno: "Näin yöllä miehen pyjamassa kävelemässä museolle. Silmät kiinni, haarukka kädessä. Poliisi ei puutu unissakävelyyn."
Mauno: Todistajia: 1/2.
```

**Kun kaikki vihjeet on löydetty**

```
Mauno: Jos Håykkä kysyy, en mie oo nähny mitään.
```

**Kun kaikki vihjeet on löydetty**

```
Mauno: Kahvia? Ei oo kahvia. Jari joi sen.
```

**Kun kaikki vihjeet on löydetty**

```
Mauno: Täälä on rauhallista. Se on mun työ, pitää täälä rauhallista.
```

**Kun kaikki vihjeet on löydetty**

```
Mauno: Putka on tyhjä. Haluutko vuokrata?
```

**Tehtävä paketti = 1**

```
Mauno: Mauno. Poliisimestari. Tai ainoa poliisi, joka asemalla on. Jari on kentällä.
Mauno: Täälä ei tapahu mitään. Viimeks vuonna -97 ku Pokkari lauloi karaokessa.
Mauno: Jos ajat humalassa, Jari ottaa sut kiinni. Jos ajat tosi humalassa, Jari ei ota, mutta mie otan.
Mauno: Rami? Suntio? Ei oo ilmoitettu kadonneeks. Eikä oo tarvinnukkaan.
Mauno: Mie sanoin Jarille: jos Rami ilmestyy, ilmota. Jari sano: kuka Rami? Mie sanoin: just se.
Mauno: Mutta jos näet Pokkarin ensin, juokse. Se on poliisin neuvo.
Mauno: "Näin yöllä miehen pyjamassa kävelemässä museolle. Silmät kiinni, haarukka kädessä. Poliisi ei puutu unissakävelyyn."
Mauno: Todistajia: 1/2.
```

## Helmi (`helmi`)

**Ensimmäinen kohtaaminen**

```
Helmi: Helmi. Terveyskeskuksen sairaanhoitaja. Kolmekymmentä vuotta samalla vuorolla.
Helmi: Meille tullaan kolmella tavalla: jalan, ambulanssilla tai mopolla seinän läpi. Viimeinen on suosituin.
Helmi: Jos ajat liian lujaa ja osut johonkin, kukaan ei kysy sinulta mitään. Sinut vain tuodaan tänne. Lasku tulee perässä.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Helmi: Kaikki paikat on varattu. Paitsi sänky kolme. Se on varattu sinulle, koska tulet kuitenkin takaisin.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Helmi: Ei, pitsaa me ei anneta. Mutta jos kaadut kunnolla, saat kahvia. Se on melkein sama asia.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Helmi: Lääkäri on lounaalla. Hän on ollut lounaalla vuodesta 2009. Hän syö hitaasti.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Helmi: Hyvää päivää. Onko tulossa ruumiinosa vai pelkkä sielu? Sieluille ei ole vastaanottoa.
```

**Humalassa (1,8 ‰)**

```
Helmi: Sinä haisit jo ennen kuin tulit ovesta. Istu. Ei, ei sinne, siinä on pyörätuolin paikka. Siinä on pyörätuoli.
```

## Esineet ja paikat (pelaaja puhuu itsekseen)

### wc

```
Sinä: Vessanpytyn takana on tyhjä pizzalaatikko, ja laatikossa lukee "Rami + minä, ei kerrota Pokkarille". Muuta siinä ei lue.
```

### peili

```
Sinä: Peilissä on joku, joka näyttää ihmiseltä. Melkein. Hampaissa on nakin kääre.
```

### poyta

```
Sinä: Pöydällä on tyhjä pizzalaatikko, yksi olut ja lappu omalla käsialallasi: "BESTMAN: ÄLÄ UNOHDA MITÄÄN." Alla on eri kynällä: "RAMI. AVAIMET."
Sinä: Lappu on kuin muistilista, jota kirjoittaja ei itse uskonut.
```

### sanky

```
Sinä: Oma sänky. Et ole väsynyt etkä humalassa. Ei nyt.
```

### punkka

```
Sinä: Harjumajan punkka. Et ole väsynyt etkä humalassa. Ei nyt.
```

### patja

```
Sinä: Katsomon alla. Et ole väsynyt etkä humalassa. Ei nyt.
```

### jaakaappi

```
Sinä: Avaat jääkaapin. Sisällä on ketsuppia, kolme kananmunaa, sipulinpuolikas ja... ovenkahva.
Sinä: Ovenkahva. Jääkaapissa. Voirasian vieressä. Joku on selvästi ajatellut jotain. Luultavasti sinä.
Sinä: Pidät sen kädessäsi hetken. Se on kylmä. Se on varmasti ainoa asia tässä kämpässä, joka on.
Sinä: Myös yksi olut kaapin ovessa. Otat sen. Se on aamu, ja olet itsekin vain ihminen.
```

### kaappi

```
Sinä: Oma lukittu kaappi. Elektroninen lukko, nelinumeroinen koodi.
Sinä: Ovessa on tarra omalla käsialallasi: "Koodi = se vuosi, jolloin lempikauppani perustettiin. Älä unohda."
Sinä: Mikä se kauppa oli, ja mikä vuosi?
```

### ovi

```
Sinä: Ulko-ovessa on reikä, jossa kahvan pitäisi olla. Kuka vie ovenkahvan? Joku, joka ei halunnut sinun lähtevän.
Sinä: Katso keittiöstä. Tai jääkaapista. Tai mistä vain, minne kukaan järkevä ei ovenkahvaa laittaisi.
```

### jukebox

```
Sinä: Jukeboksi soittaa: "Kerimäen Kaiho" (humppaversio).
```

```
Sinä: Jukeboksi soittaa: "Savonlinnan sumussa". Pokkari laulaa mukana väärin.
```

```
Sinä: Jukeboksi soittaa: jotain, mikä kuulostaa ananaspitsalta.
```

### kermakannu

```
Sinä: Kermakannu. Sisällä jotain valkoista ja viileää.
Sinä: Maistat. Se on kermaa. Tai jotain kermaa muistuttavaa. Vatsa kiittää, silmät eivät.
```

### dog

```
Sinä: Täytetty koira katsoo sinua. Sillä on parempi ilme kuin useimmilla asiakkailla.
```

```
Sinä: Wanha koira. Täytetty vuonna 1987. Se oli pubin ensimmäinen asiakas.
```

```
Sinä: Koiran kaulassa roikkuu kyltti: "ÄLÄ ANNA KALJAA". Joku on antanut. Sen kuonossa on vaahtoa.
```

### kello

```
Sinä: Et uskalla vetää nuorasta ilman lupaa. Pappi voisi kuulla. Tai Jumala.
```

### taulu

```
Sinä: Taululla on piirros kaljusta, isosta miehestä. Alla lukee IJÄS. Joku ei ole pitänyt hänestä.
```

### akvaario

```
Sinä: Katsot akvaarioon. Kala katsoo sinua. Se vilkuttaa. Se ei ole mahdollista.
Sinä: Se kuiskaa jotain. Jotain Pokkarista. Ja karaokesta.
```

### hauki

```
Sinä: Täytetty hauki. 1,3 metriä. Silmät seuraavat sinua. Pidät kiinni lompakostasi.
```

### hylly_olut

```
Sinä: Olut. Hylly on puoliksi tyhjä. Joku kävi aiemmin. Se olit sinä, ehkä.
Sinä: Heität MobilePayn kassalle ja otat sen mukaan. Sirkka katsoo puhelintaan. Ei tullu. Hän ei sano mitään.
```

### hylly_vesi

```
Sinä: Vesi. Kerimäellä sitä tulee myös hanasta, mutta tämä on pullossa. Se on hienompaa.
Sinä: Heität MobilePayn kassalle ja otat sen mukaan. Sirkka katsoo puhelintaan. Ei tullu. Hän ei sano mitään.
```

### hylly_kahvi

```
Sinä: Kahvi. Pannukahvia termoksessa. Sirkka keitti sen viime viikolla.
Sinä: Heität MobilePayn kassalle ja otat sen mukaan. Sirkka katsoo puhelintaan. Ei tullu. Hän ei sano mitään.
```

### hylly_lonkero

```
Sinä: Lonkero. Maistuu limsalta, mutta potkii kuin muuli. Tiedät sen jo.
Sinä: Heität MobilePayn kassalle ja otat sen mukaan. Sirkka katsoo puhelintaan. Ei tullu. Hän ei sano mitään.
```

### hylly_lehti

```
Sinä: Lehtiteline. Puruvesi on ainoa lehti, jota kylällä painetaan. Se on myös ainoa, jota luetaan.
Sinä: Heität MobilePayn kassalle ja otat sen mukaan. Sirkka katsoo puhelintaan. Ei tullu. Hän ei sano mitään.
```

### hylly_mato

```
Sinä: Matopurkki: "Elävää syöttiä. Kohtuullisen elävää."
Sinä: Heität MobilePayn kassalle ja otat sen mukaan. Sirkka katsoo puhelintaan. Ei tullu. Hän ei sano mitään.
```

### hylly_nakki

```
Sinä: Kuumatiski. Nakkeja on aina. Se on kylän vakaa perusta.
Sinä: Heität MobilePayn kassalle ja otat sen mukaan. Sirkka katsoo puhelintaan. Ei tullu. Hän ei sano mitään.
```

### hylly_kossu

```
Sinä: Kossu. Pullo on pienempi kuin se tuntuu. Sen vaikutus on isompi.
Sinä: Heität MobilePayn kassalle ja otat sen mukaan. Sirkka katsoo puhelintaan. Ei tullu. Hän ei sano mitään.
```

### vaaka

```
Sinä: Vaaka. Astut päälle. Se näyttää: "ERROR". Astut pois. Se näyttää: "Kiitos".
Helmi: Älä välitä siitä. Se on aina ollut tuollainen. Samoin kuin lääkäri.
```

### ilmoitustaulu

```
Sinä: Etsintäkuulutettu: karaokekasetti, 1997. Epäillään: kiertämisestä kylällä ja kenenkään halusta katsoa sitä.
Sinä: Viimeksi nähty: Reijon paketissa. Palkkio: Pokkarin ikuinen kiitollisuus. Yhteystiedot: älä.
```

### tikat

```
Erkko: Tikkaa? Panoksena on sun ylpeys. Jos saat yli 60, mie tarjoan yhen oluen. Yli 100, kaks.
Sinä: Kolme tikkaa. Tähtäin heiluu sitä enemmän, mitä enemmän olet juonut. Heitä painamalla E.
```

### sauna

```
Sinä: Harjumajan sauna. Kiuas on valmiiksi lämmin. Se on aina lämmin. Reijo lämmittää sitä myös kesällä, periaatteesta.
Reijo: Käy vaan. Mie istun jo täälä. Ei, älä katso. Löylyä!
Sinä: Istutte hiljaa. Reijo heittää vettä kiukaalle ja sanoo "tää on se oikea". Aikaa kuluu. Paljon aikaa.
Reijo: Paras selvittäjä on sauna. Toiseks paras on toinen sauna.
```

### sukset

```
Sinä: Sukset. Tuoksuvat vahalta ja särkyneiltä haaveilta.
```

## Prologi (Europub)

```
Pesonen: Tiski on auki. Niinku aina.
Pokkari: (ovelta, ei kysytty) Sisällä saa olla, jos pysyy pystyssä.
Rami: Kato nää avaimet. Maailman suurin puukirkko, ja kaikki on tässä ketjussa kaulassa. Ei nää ikinä huku.
Rami: Huomenna on häät, ja mie oon se mies, joka avaa ovet. Siksi mie juon vain tän yhen.
Rami: Kauheen hyvä ilta. Mitäs sie ajattelit?  [VALINTA]
  ▸ Sinä: "Yksi vielä?"  (jää valikkoon)
    Rami: Yksi on aina hyvä idea. Varsinki ku huomenna on häät.
    Pesonen: Mie kirjaan sen piikkiin.
  ▸ Sinä: "Mitäs jos käydään vielä kattomassa se museon hauki?"  (jatkaa eteenpäin)
    Rami: ...Okei. Mutta vaan pikaisesti.
    Pokkari: (takaa) Älkää tehkö mitään tyhmää.
    Rami: Jukeboksista soi Savonlinnan sumussa. Valot sumenevat. Sitten pimenee.
```

## Alkuteksti

```
Sinä: Ugh. Emali on kylmää ja niskassa on hanan kuva. Olet tyhjässä kylpyammeessa.
Sinä: Olet alasti. Vessan peilistä tuijottaa takaisin jotain, mikä muistuttaa etäisesti sinua.
Sinä: Kämppä on hiljainen. Pöydällä lojuu tuore Puruvesi-lehti.
Puruvesi: KRIISI KERIMÄELLÄ! Suntio Rami kateissa. Maailman suurimman puukirkon ovet säpissä ja hääväki odottaa!
Sinä: ...Ei helvetti. Mie oon bestman.
Sinä: Eilisillasta on jäljellä yksi asia: Rami oli mukana Europubissa. Avaimet olivat hänen kaulassaan.
Sinä: Ensin vaatteet: kengät, housut ja paita. Sitten ulos ja selvittämään, mitä eilen oikein tapahtui.
Sinä: Päätä särkee, ja on yhtä aikaa hiki ja kylmä. Olisiko aika miettiä, mistä aloittaa?  [VALINTA]
  ▸ Sinä: "Mitä mun pitää tehdä?"  (jää valikkoon)
    Sinä: Etsi Rami. Puhu kyläläisille, joku näki jotain. Tutki kaikki, mikä näyttää epäilyttävältä.
    Sinä: Vihjeet kertyvät muistikirjaan [J], ja kylän kartan näet [K]:lla.
  ▸ Sinä: "Onko tässä jotain varottavaa?"  (jää valikkoon)
    Sinä: Humalassa kannattaa varoa: promillet pyörittävät päätä, ja kovasta kännistä selviää nukkumalla.
  ▸ Sinä: "Ei, nyt liikkeelle."  (jatkaa eteenpäin)
```

## Ohikulkijoiden huudot

**normal**

- Päivää!
- Moi.
- Kaunista päivää.
- Taas se sama kylä.
- Mitäs kuuluu?
- Ei kai taas sada.
- Onko kaikki hyvin?
- Jaa, sinäkö se olit?
- Sie siinä.
- Huomenta. Tai iltapäivää. Ihan sama.

**naked**

- Voi hyvänen aika!
- Hei! Pukeudu!
- Mie en näe mitään. Mie en näe!
- Onko tämä taidetta?
- Lapset, katsokaa toisaalle!
- Sulla on muurahaisia siellä.
- Ilmaa on, mutta ei sentään näin paljon.

**drunk**

- Menee jo hyvin.
- Hoh, kaksi! Ei, yksi.
- Älä kaadu. Tai kaadu, mutta toisaalle.
- Hei, humalainen! Moi!
- Se väittää olevansa selvä. Kaikki väittävät.
- Pitäisi soittaa jollekin.

**vehicle**

- Hei! Hidasta!
- Onko sulla ajokortti? Ei, älä vastaa.
- Mun polvi!
- Mopolla ei ajeta kävelytiellä!
- Soitan Jarille!

**wanted**

- Poliisi on perässä!
- Juokse!
- Mie en nähnyt mitään. En!
- Siellä tulee se Jari!
