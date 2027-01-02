# Kerimäki Noir: dialogit

Luotu skriptillä `tools/export-dialogue.js`. Jokainen osio näyttää, mitä pelaaja lukee eri tilanteissa.
Murre on tarkoituksellista (mie/sie, ku, ei oo). `[VALINTA]` = pelaajalle avautuu valikko, `▸` = vaihtoehto.

## Reijo (`reijo`)

**Ensimmäinen kohtaaminen**

```
Reijo: Ahaa! Vaatteet päällä. Nyt sie näytät melekeen ihmiseltä. Viime yönä siulla oli sylissä pelkkä hauki.
Reijo:   [VALINTA]
  ▸ Sinä: "Missä Rami on?"  (jää valikkoon)
    Reijo: En tiiä. Se oli siun mukana, ku menitte. En mie nähny, ku tulit takasin. Mie menin nukkumaan.
    Reijo: Omin jaloin sie varmaan tulit. Tai jonku kantamana.
  ▸ Sinä: "Mitä eilen oikein tapahtu?"  (jää valikkoon)
    Reijo: Sie kannoit haukea ku vauvaa. Rami kulki vieressä ja sano, että hauki tarttee happea.
    Reijo: Mie en kysyny mitään. Mie en kysy koskaan.
  ▸ Sinä: "Mikä tuo koliseva paketti on?"  (jää valikkoon)
    Reijo: En mie tiiä. Löysin sen portailta, ku tulin aamulla. Se kolisee. Älä availe.
  ▸ Sinä: "Mitä miun pitäis tehdä?"  (jatkaa eteenpäin)
    Reijo: Kysele kylällä. Yöllä työ menitte järvelle päin, sie, suntio ja hauki.
    Reijo: Ja vie samalla tää paketti Ilpolle koululle. Se tietää nää kylän kierrätyskuviot paremmin ku mie.
    Reijo: Mopo on Kerimäentien varressa. Ota kahvia, jos meinaat pysyä pystyssä.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Reijo: Rami meni järvelle päin. Mene perään. Miulla on pihaa haravoitavana.
```

**Kun kaikki vihjeet on löydetty**

```
Reijo: Paketti Ilpolle, koululle. Kentän toiselle puolelle, tien yli. Mene jo.
```

**Alasti**

```
Reijo: Jaaha. Taas joku könyää alasti kaukalon laidalla.
Reijo: Mene takasin sisään ja laita jotain päälle. Ihan oikeesti.
```

**Jutustelu**

```
Reijo: Tää pukukoppi on vuodelta 1952. Yhtä vanha ku miun polvet, ja paremmassa kunnossa.
```

**Jutustelu**

```
Reijo: En mie kysy, miks sie heräsit alasti. Mie kysyn vaan, tarttetko saunaa.
```

**Jutustelu**

```
Reijo: Mie haravoin latuja kesälläki. Se on terapiaa. Ei vaan oo vielä nimeä sille.
```

**Jutustelu**

```
Reijo: Pokkarin karaoke... ei. Älä kysy. En mie tiiä mistään mitään.
```

**Jutustelu**

```
Reijo: Kahvi on loppu. Sie sait viimesen kupin. Tää on semmonen talo.
```

**Jutustelu**

```
Reijo: Hiihtäjät on oma kansansa. Ne ei koskaan kerro, kuinka kaukana kävi.
```

## Ilpo (`ilpo`)

**Ensimmäinen kohtaaminen**

```
Ilpo: Ai, paketti Reijolta. Kolisee kivasti.
Ilpo: Hmm. Ei tää miulle kuulu. Tää on Papin. Ne vaihtaa näitä keskenää ku kortteja.
Ilpo: Vie se Papille kirkolle. Älä kysy mitä siinä on. Mie kysyin kerran.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Ilpo: Älä sano rehtorille. Tää on siivousainetta. ...No ei oo. Viis ja puol pinnaa.
Ilpo: Ota lonkero. Miulla on varasto kattilahuoneessa.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Ilpo: En mie oo nähny siuta. Etkä sie oo nähny miuta. Kouluun ei mennä tänään.
```

**Jutustelu**

```
Ilpo: Mie oon pessy tän lattian 11 000 kertaa. Ei se oo puhas. Se on vaan märkä.
```

**Jutustelu**

```
Ilpo: Koulun aula haisee kahvilta ja vanhoilta kengiltä. Mie rakastan sitä.
```

**Jutustelu**

```
Ilpo: Lapset jättää purkkaa pulpetin alle. Mie oon pyytäny sinne kameraa. Ijäs sano, että purkka kyllä pysyy siinä ilmanki.
```

**Jutustelu**

```
Ilpo: Avaimia on 127. Mie tunnen jokaisen. Yksikään ei sovi mihinkään.
```

**Jutustelu**

```
Ilpo: Ijäs sano, että pitäis pitää lomaa. Mie sanoin, ettei miulla oo lomalla mitään tekemistä. Se ei vastannu.
```

**Jutustelu**

```
Ilpo: Joka aamu vuodesta 1994. Välillä mietin, oonko mie pitäny lattian puhtaana vai lattia miut järjissäni. Ei oo kumpikaan onnistunu.
```

**Jutustelu**

```
Ilpo: Ne luulee, etten mie tiiä. Mie tiiän kaiken. Mie tyhjennän roskikset.
```

## Pappi (`pappi`)

**Ensimmäinen kohtaaminen**

```
Pappi: Poikani. Mitä sinulla on siinä paketissa? ...Älä vastaa.
Pappi: Herra siunatkoon. Tämä ei ole minun. Tämä on Railin. Tai sitten Railin edesmenneen miehen.
Pappi: Vie se hänelle. Ja jos löydät samalla suntio Ramin, käske hänen tuoda sormukset. Hääväki alkaa jo hermostua.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Pappi: Poikani. Kaikki on valmista. Vain suntio Rami puuttuu. Ja vihkisormukset, mutta puhutaan siitä hiljaa. Hilla ei tiedä.
Pappi: Morsian seisoo jo pihalla, ja minulla on ainoastaan kirkkoherran rukous ja huono omatunto.
Pappi:   [VALINTA]
  ▸ Sinä: "Voiko täällä saaha anteeks?"  (jää valikkoon)
    Pappi: Jumala antaa anteeksi. Kerihovin Pokkari ei.
    Pappi: Hitto, ampiainen! Vittu! ...Unohda, että kuulit tuon.
  ▸ Sinä: "Mie etin Ramia."  (jatkaa eteenpäin)
    Pappi: Jumala sinua siunatkoon. Sinä olet bestman, eikö vain? Sinun pitäisi tietää, missä hän on.
    Pappi: Kysy kyläläisiltä. Jokainen on nähnyt jotain, eikä kukaan ole nähnyt mitään. Se on tämän kylän tapa.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Pappi: Minä olen harkinnut verhorenkaita. Ne ovat pyöreitä. Jumala katsoisi niitä pitkään.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Pappi: Hilla on jo pukeutunut. Hän kysyi, missä sulhanen on. Minä kysyin, missä suntio on. Kumpikaan ei tiennyt.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Pappi: Jos löydät Ramin, sano hänelle, että kaikki on anteeksi annettu. Sano se ennen kuin hän kuulee, mitä oikeasti tapahtui.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Pappi: Kolmetuhatta nelisataa istumapaikkaa. Viimeksi täällä oli väkeä yhtä paljon kuin sinulla on nyt järkeä päässä.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Pappi: Kirkko on auki. Ramilla on siihen kyllä 40 avainta, mutta ovi ei ole mennyt lukkoon vuosiin. Sormuksia meillä sen sijaan oli vain kaksi.
```

**Vihje: Sormuksia ei kuulu**

```
Sinä: Mitä Rami eilen sano?
Pappi: Rami lupasi tuoda sormukset alttarille kello kuusi. Hän ei tullut. Bestman oli kuulemma antanut ne hänelle säilöön. Millainen bestman tekee niin?
Sinä: ...Sanopa se.
Pappi: Hän jätti yöllä viestin. "Sormukset on tallessa. Niillä on nyt maailman paras vartija. Se ei puhu eikä nuku." Olen rukoillut sen puolesta, että hän tarkoitti Jumalaa.
Pappi: Jos sormuksia ei löydy, minä en tiedä, mitä teen. En ehkä mitään. Se on minun vahvuuteni.
Pappi: Sinä olit hänen kanssaan eilen. Hilla kertoi. Hän kertoi myös, kenet on valittu bestmaniksi. Se oli erehdys, mutta se on tehty.
```

**Jutustelu**

```
Pappi: Jumala näkee kaiken. Myös sen, että sinä olet taas kirkon edessä. Taas.
```

**Jutustelu**

```
Pappi: Kerimäen kirkko on maailman suurin puukirkko. Juuri nyt se on myös maailman suurin puukirkko, jossa ei vihitä ketään.
```

**Jutustelu**

```
Pappi: Minä julistan evankeliumia kolmelletuhannelle. Tuoleja siis. Ihmisiä tulee yleensä kuusi.
```

**Jutustelu**

```
Pappi: Ehtoollisviiniä on kuulemma vähemmän kuin eilen. Tutkin asiaa. Tutkin sitä huolellisesti. Joka ilta.
```

**Jutustelu**

```
Pappi: Anteeksi. Minä olin ajatuksissani. Siellä oli rauhallisempaa.
```

**Jutustelu**

```
Pappi: Synti on raskas taakka, mutta huonot kumisaappaat ovat raskaammat. ...Herran rauhaa.
```

**Jutustelu**

```
Pappi: Sunnuntaina on messu. Tule. Vaatteet päällä.
```

## Raili (`raili`)

**Ensimmäinen kohtaaminen**

```
Raili: Kuules nuori mies! Mikäs paketti se siinä on? Anna tänne.
Raili: ...Voi hyvänen aika. Ei tää oo miun. Tää on Matin. Se unohti tän tänne vuonna 1994.
Raili: Vie se Matille. Se istuu Wanhan Koiran terassilla. Tai sen alla.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Raili: Kuules nuori mies! Sie haiset samalta ku miun edesmennyt mies vuonna 1987.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Raili: Mauri-kissa sihisee taas stadionin katsomon takana. Lihava ja ilkeä, mutta ainoo, joka vielä kuuntelee.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Raili: Taas sie? Mene pesulle. Mie ootan tässä.
```

**Jutustelu**

```
Raili: Nuorena mie tanssin joka lauantai. Sitte se mies meni naimisiin miun siskon kans. Kumpikaan ei osannu tanssia.
```

**Jutustelu**

```
Raili: Mie katon ikkunasta joka päivä. Joskus siellä on joku. Yleensä Ilpo.
```

**Jutustelu**

```
Raili: Piirakoita on kaks tusinaa. Ei, älä ota. Ne on häihin. Jos tulee häät.
```

**Jutustelu**

```
Raili: Nuoret ei ossaa enää leipoa. Ne ostaa pakastepiirakoita ja ihmettelee, miks elämä on kylmä keskeltä.
```

**Jutustelu**

```
Raili: Miun mies sano aina, että myöhemmin. Nyt se on hautausmaalla, ja sen kaivonkansi on vieläki maalaamatta.
```

## Matti (`matti`)

**Ensimmäinen kohtaaminen**

```
Matti: Heeei! Paketti! Jaa jaa, mie avaan sen. Hic.
Matti: ...
Matti: Voi ei. Tää ei oo miun. Tää on Pokkarin vanha VHS-kasetti vuodelta -97.
Matti: Sillä oli yks ilta Kerihovin karaokessa. Tais olla vähän liikaa tunnetta pelissä. Jos tää pääsee kylälle, koko Kerimäki kuolee nauruun.
Matti: Vie se Pokkarille Kerihovin ovelle. Älä katso sitä silmiin. Ja älä missään nimessä sano, että mie näin tän.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Matti: Heeei! Tää on Wanha Koira. Kermakannu on sisällä. Mie oon ulkona. Se on parempi kaikille.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Matti: Mie oon odottanu Pirkkoa vuodesta 1994. Miulla on vaan se kolmen euron velka kermakannusta. Ehkä mie maksan sen tänään. MobilePayllä.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Matti: Zzz... mitä... ai sie. Onkos Pirkko kyselly?
```

**Jutustelu**

```
Matti: Mie oon istunu tällä terassilla kolkyt vuotta. Ihmiset kysyy reittiä. En mie tiiä sitä, mutta osotan aina johonki.
```

**Jutustelu**

```
Matti: Kerimäen karttaa ei oo. Se on kaikkien päässä. Siks kukaan ei löydä mitään.
```

**Jutustelu**

```
Matti: Pirkko on miun naapuri. Ei muuta. Ihan naapuri. Se tuo miulle piirakkaa. Joka päivä. Naapurina.
```

**Jutustelu**

```
Matti: Mie meinasin perustaa kalastuskerhon. Sitte muistin, etten mie kalasta.
```

**Jutustelu**

```
Matti: Joku kolahti. Se oli varmaan tuuli. Ei, se oli Pirkko. Tai tuuli.
```

**Jutustelu**

```
Matti: Älä kysy siitä paketista. En mie vastaa siitä, mitä muut laittaa paketteihin.
```

## Häykkä (`hayka`)

**Ensimmäinen kohtaaminen**

```
Häykkä: Hoh hoh! Häykkä täällä, poika! Mie oon polkenu kylältä kylälle joka päivä vuodesta -71.
Häykkä: Mie tiiän kaiken. Pappi maistaa kirkkoviinit etukäteen, Ilpo vie siivousainetta ja Pokkari itkee yksin kylppärissä.
Häykkä: Ota marjaviiniä. Ite tehty. Poliisi kyllä tietää, mutta se on miun veljenpoika.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Häykkä: Pirkko ja Matti. Siitä ei sanota mitään. Hoh hoh. Siitä sanotaan kaikki.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Häykkä: Ijäs ei oo se, mitä se luulee olevansa. Ei kukaan meistä. Hoh.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Häykkä: Jos näät norsun, se on viinan syytä. Jos näät vaaleanpunasen norsun, se on miun viinan syytä.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Häykkä: Hoh! Pyörä tarttee öljyä. Ja mie tarttisin lisää viiniä.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Häykkä: Älä aja traktorilla miun yli. Viimeksi se oli Sepi. Se istuu yhä siinä jakkaralla.
```

**Vihje: Vene sumussa**

```
Sinä: Näitkö sie viime yönä mitään outoa?
Häykkä: Hoh hoh! Mie näin, ku kaks miestä meni järvelle päin. Toisella oli pyyhe ja toisella täytetty hauki. Sitte sumussa meni soutuvene.
Häykkä: En mie pysähtyny. Reitti oli kesken. Mutta mie muistan. Mie muistan aina. Hoh.
```

**Liian selvänä (alle 0,5 ‰)**

```
Häykkä: Hoh hoh! Häykkä täällä, poika! Mie oon polkenu kylältä kylälle joka päivä vuodesta -71.
Häykkä: Mie tiiän kaiken. Pappi maistaa kirkkoviinit etukäteen, Ilpo vie siivousainetta ja Pokkari itkee yksin kylppärissä.
Häykkä: Ota marjaviiniä. Ite tehty. Poliisi kyllä tietää, mutta se on miun veljenpoika.
Sinä: Näitkö sie viime yönä mitään outoa?
Häykkä: Hoh! Sie oot noin selvä ja kyselet öisistä asioista. Poliisilta näytät. Ota yks ja tule sitte juttelemaan.
```

**Kultaisessa nousuhumalassa (0,8–1,5 ‰)**

```
Häykkä: Hoh hoh! Häykkä täällä, poika! Mie oon polkenu kylältä kylälle joka päivä vuodesta -71.
Häykkä: Mie tiiän kaiken. Pappi maistaa kirkkoviinit etukäteen, Ilpo vie siivousainetta ja Pokkari itkee yksin kylppärissä.
Häykkä: Ota marjaviiniä. Ite tehty. Poliisi kyllä tietää, mutta se on miun veljenpoika.
Sinä: Näitkö sie viime yönä mitään outoa?
Häykkä: Hoh hoh! Mie näin, ku kaks miestä meni järvelle päin. Toisella oli pyyhe ja toisella täytetty hauki. Sitte sumussa meni soutuvene.
Häykkä: En mie pysähtyny. Reitti oli kesken. Mutta mie muistan. Mie muistan aina. Hoh.
Häykkä: Hoh! Siulla on rohkeutta silmissä. No, kuule tää: aamulla vain toinen tuli takasin. Eikä sillä ollu kalaa. En oo kyselly.
```

**Jutustelu**

```
Häykkä: Mie oon ajanu tätä reittiä yli viiskyt vuotta. Pyörä on vaihettu kolme kertaa. Mie en.
```

**Jutustelu**

```
Häykkä: Hoh! Mie olin nuorena ihan niinku sie. Paitsi etten ollu. Mie olin kauniimpi.
```

**Jutustelu**

```
Häykkä: Marjaviini on miun salaisuus. Seittemän marjaa ja yks ainesosa, jota en kerro.
```

**Jutustelu**

```
Häykkä: Jari sano kerran, ettei pyörällä saa ajaa humalassa. Mie sanoin, etten oo kokeillu muuten.
```

**Jutustelu**

```
Häykkä: Hoh. Miun polvet ennustaa säätä. Aina väärin, mutta kovalla äänellä.
```

**Jutustelu**

```
Häykkä: Mie pysähyn vaan, jos on huhu. Tai viiniä.
```

## Kalle (`kalle`)

**Ensimmäinen kohtaaminen**

```
Kalle: Tervetuloa! Mie oon opas. Museo on auki, mutta hauki on sairaslomalla.
Kalle: Ahven kuoli viime viikolla. Se on täytetty, nii eroa ei juuri huomaa.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Kalle: Kato vaan rauhassa. Ne ei lähe mihinkään. Paitsi se hauki.
```

**Jutustelu**

```
Kalle: Opas näkee kaiken. Lähinnä sen, ettei tuu ketään.
```

**Jutustelu**

```
Kalle: Ahven on parempi ku hauki. Mutta sitä ei kysytä.
```

**Jutustelu**

```
Kalle: Mie kirjotin museon esitteen. Siinä on kaks sivua. Toinen on hauesta.
```

**Jutustelu**

```
Kalle: Viime viikolla oli kolme kävijää. Pappi, Rami ja yks eksyny pyöräilijä.
```

**Jutustelu**

```
Kalle: Akvaariossa on yks kala. Sen nimi on Pertti. Ei se Ijäksen Pertti. Toinen Pertti.
```

## Tuula (`tuula`)

**Ensimmäinen kohtaaminen**

```
Tuula: Päivää! Mitä sais olla?
Tuula:   [VALINTA]
  ▸ Sinä: "Nakki, kiitos."  (jää valikkoon)
    Tuula: Ole hyvä. Sinappi on loppu, ja ketsuppi on lapsille. Maksu MobilePayllä, heitä vaan.
  ▸ Sinä: "Oisko olutta?"  (jää valikkoon)
    Tuula: Nakkivettä. Just niin. Ota tuosta.
  ▸ Sinä: "Ootko kuullu mitään, mitä Ramille on tapahtunu?"  (jää valikkoon)
    Tuula: Rannasta kuulu yöllä huutoa. Taisto asuu melkein museossa, kysy siltä.
  ▸ Sinä: "Ei muuta, kiitos."  (jatkaa eteenpäin)
    Tuula: Moikka. Jos näät jossain sinappia, tuo tänne.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Tuula: Sie tulit takasin. Nälkä vai asiaa?
Tuula:   [VALINTA]
  ▸ Sinä: "Nakki, kiitos."  (jää valikkoon)
    Tuula: Ole hyvä. Sinappi on loppu, ja ketsuppi on lapsille. Maksu MobilePayllä, heitä vaan.
  ▸ Sinä: "Oisko olutta?"  (jää valikkoon)
    Tuula: Ei miulla oo anniskelulupaa. Tää on siis nakkivettä. Kippis.
  ▸ Sinä: "Ootko kuullu mitään, mitä Ramille on tapahtunu?"  (jää valikkoon)
    Tuula: Kuulemma se on saaressa. Hauen kans. Mie en kysyny enempää.
  ▸ Sinä: "Ei muuta, kiitos."  (jatkaa eteenpäin)
    Tuula: Moikka. Jos näät jossain sinappia, tuo tänne.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Tuula: Päivää taas! Mitä sais olla?
Tuula:   [VALINTA]
  ▸ Sinä: "Nakki, kiitos."  (jää valikkoon)
    Tuula: Ole hyvä. Sinappi on loppu, ja ketsuppi on lapsille. Maksu MobilePayllä, heitä vaan.
  ▸ Sinä: "Oisko olutta?"  (jää valikkoon)
    Tuula: Ei miulla oo anniskelulupaa. Tää on siis nakkivettä. Kippis.
  ▸ Sinä: "Ootko kuullu mitään, mitä Ramille on tapahtunu?"  (jää valikkoon)
    Tuula: Kuulemma se on saaressa. Hauen kans. Mie en kysyny enempää.
  ▸ Sinä: "Ei muuta, kiitos."  (jatkaa eteenpäin)
    Tuula: Moikka. Jos näät jossain sinappia, tuo tänne.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Tuula: No niin, mitäs tänään?
Tuula:   [VALINTA]
  ▸ Sinä: "Nakki, kiitos."  (jää valikkoon)
    Tuula: Ole hyvä. Sinappi on loppu, ja ketsuppi on lapsille. Maksu MobilePayllä, heitä vaan.
  ▸ Sinä: "Oisko olutta?"  (jää valikkoon)
    Tuula: Nakkivettä. Just niin. Ota tuosta.
  ▸ Sinä: "Ootko kuullu mitään, mitä Ramille on tapahtunu?"  (jää valikkoon)
    Tuula: Kuulemma se on saaressa. Hauen kans. Mie en kysyny enempää.
  ▸ Sinä: "Ei muuta, kiitos."  (jatkaa eteenpäin)
    Tuula: Moikka. Jos näät jossain sinappia, tuo tänne.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Tuula: Päivää taas! Mitä sais olla?
Tuula:   [VALINTA]
  ▸ Sinä: "Nakki, kiitos."  (jää valikkoon)
    Tuula: Ole hyvä. Sinappi on loppu, ja ketsuppi on lapsille. Maksu MobilePayllä, heitä vaan.
  ▸ Sinä: "Oisko olutta?"  (jää valikkoon)
    Tuula: Nakkivettä. Just niin. Ota tuosta.
  ▸ Sinä: "Ootko kuullu mitään, mitä Ramille on tapahtunu?"  (jää valikkoon)
    Tuula: Kuulemma se on saaressa. Hauen kans. Mie en kysyny enempää.
  ▸ Sinä: "Ei muuta, kiitos."  (jatkaa eteenpäin)
    Tuula: Moikka. Jos näät jossain sinappia, tuo tänne.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Tuula: Sie tulit takasin. Nälkä vai asiaa?
Tuula:   [VALINTA]
  ▸ Sinä: "Nakki, kiitos."  (jää valikkoon)
    Tuula: Ole hyvä. Sinappi on loppu, ja ketsuppi on lapsille. Maksu MobilePayllä, heitä vaan.
  ▸ Sinä: "Oisko olutta?"  (jää valikkoon)
    Tuula: Nakkivettä. Just niin. Ota tuosta.
  ▸ Sinä: "Ootko kuullu mitään, mitä Ramille on tapahtunu?"  (jää valikkoon)
    Tuula: Kuulemma se on saaressa. Hauen kans. Mie en kysyny enempää.
  ▸ Sinä: "Ei muuta, kiitos."  (jatkaa eteenpäin)
    Tuula: Moikka. Jos näät jossain sinappia, tuo tänne.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Tuula: No niin, mitäs tänään?
Tuula:   [VALINTA]
  ▸ Sinä: "Nakki, kiitos."  (jää valikkoon)
    Tuula: Ole hyvä. Sinappi on loppu, ja ketsuppi on lapsille. Maksu MobilePayllä, heitä vaan.
  ▸ Sinä: "Oisko olutta?"  (jää valikkoon)
    Tuula: Ei miulla oo anniskelulupaa. Tää on siis nakkivettä. Kippis.
  ▸ Sinä: "Ootko kuullu mitään, mitä Ramille on tapahtunu?"  (jää valikkoon)
    Tuula: Kuulemma se on saaressa. Hauen kans. Mie en kysyny enempää.
  ▸ Sinä: "Ei muuta, kiitos."  (jatkaa eteenpäin)
    Tuula: Moikka. Jos näät jossain sinappia, tuo tänne.
```

**Vihje: Sinappi loppu**

```
Tuula: Sie tulit takasin. Nälkä vai asiaa?
Tuula:   [VALINTA]
  ▸ Sinä: "Nakki, kiitos."  (jää valikkoon)
    Tuula: Ole hyvä. Sinappi on loppu, ja ketsuppi on lapsille. Maksu MobilePayllä, heitä vaan.
  ▸ Sinä: "Oisko olutta?"  (jää valikkoon)
    Tuula: Ei miulla oo anniskelulupaa. Tää on siis nakkivettä. Kippis.
  ▸ Sinä: "Kävinkö mie täällä aamulla?"  (jää valikkoon)
    Tuula: Kävit. Tulit yksin. Tilasit nakin ja kysyit sinappia.
    Tuula: Sinappi oli loppu. Mie sanoin. Sie sanoit "käyn hakemassa" ja lähdit. Jätit nakin tiskille.
    Tuula: Mie en oo nähny sinappia sen jälkeen. Enkä siuta.
  ▸ Sinä: "Ei muuta, kiitos."  (jatkaa eteenpäin)
    Tuula: Moikka. Jos näät jossain sinappia, tuo tänne.
```

**Kun kaikki vihjeet on löydetty**

```
Tuula: Päivää! Mitä sais olla?
Tuula:   [VALINTA]
  ▸ Sinä: "Nakki, kiitos."  (jää valikkoon)
    Tuula: Ole hyvä. Sinappi on loppu, ja ketsuppi on lapsille. Maksu MobilePayllä, heitä vaan.
  ▸ Sinä: "Oisko olutta?"  (jää valikkoon)
    Tuula: Ei miulla oo anniskelulupaa. Tää on siis nakkivettä. Kippis.
  ▸ Sinä: "Ootko kuullu mitään, mitä Ramille on tapahtunu?"  (jää valikkoon)
    Tuula: Kuulemma se on saaressa. Hauen kans. Mie en kysyny enempää.
  ▸ Sinä: "Ei muuta, kiitos."  (jatkaa eteenpäin)
    Tuula: Moikka. Jos näät jossain sinappia, tuo tänne.
```

**Tehtävä paketti = 1**

```
Tuula: Päivää! Mitä sais olla?
Tuula:   [VALINTA]
  ▸ Sinä: "Nakki, kiitos."  (jää valikkoon)
    Tuula: Ole hyvä. Sinappi on loppu, ja ketsuppi on lapsille. Maksu MobilePayllä, heitä vaan.
  ▸ Sinä: "Oisko olutta?"  (jää valikkoon)
    Tuula: Ei miulla oo anniskelulupaa. Tää on siis nakkivettä. Kippis.
  ▸ Sinä: "Ootko kuullu mitään, mitä Ramille on tapahtunu?"  (jää valikkoon)
    Tuula: Työ istuitte kuulemma illalla Kerihovissa. Pesonen muistaa, jos joku muistaa.
  ▸ Sinä: "Ei muuta, kiitos."  (jatkaa eteenpäin)
    Tuula: Moikka. Jos näät jossain sinappia, tuo tänne.
```

**Tehtävä paketti = 1**

```
Tuula: No niin, mitäs tänään?
Tuula:   [VALINTA]
  ▸ Sinä: "Nakki, kiitos."  (jää valikkoon)
    Tuula: Ole hyvä. Sinappi on loppu, ja ketsuppi on lapsille. Maksu MobilePayllä, heitä vaan.
  ▸ Sinä: "Oisko olutta?"  (jää valikkoon)
    Tuula: Nakkivettä. Just niin. Ota tuosta.
  ▸ Sinä: "Ootko kuullu mitään, mitä Ramille on tapahtunu?"  (jää valikkoon)
    Tuula: Rannasta kuulu yöllä huutoa. Taisto asuu melkein museossa, kysy siltä.
  ▸ Sinä: "Ei muuta, kiitos."  (jatkaa eteenpäin)
    Tuula: Moikka. Jos näät jossain sinappia, tuo tänne.
```

**Tehtävä paketti = 1**

```
Tuula: Sie tulit takasin. Nälkä vai asiaa?
Tuula:   [VALINTA]
  ▸ Sinä: "Nakki, kiitos."  (jää valikkoon)
    Tuula: Ole hyvä. Sinappi on loppu, ja ketsuppi on lapsille. Maksu MobilePayllä, heitä vaan.
  ▸ Sinä: "Oisko olutta?"  (jää valikkoon)
    Tuula: Nakkivettä. Just niin. Ota tuosta.
  ▸ Sinä: "Ootko kuullu mitään, mitä Ramille on tapahtunu?"  (jää valikkoon)
    Tuula: En oo. Mutta Häykkä polkee kylää ympäri yötä päivää. Kysy siltä, se näkee kaiken.
  ▸ Sinä: "Ei muuta, kiitos."  (jatkaa eteenpäin)
    Tuula: Moikka. Jos näät jossain sinappia, tuo tänne.
```

**Tehtävä paketti = 1**

```
Tuula: Päivää taas! Mitä sais olla?
Tuula:   [VALINTA]
  ▸ Sinä: "Nakki, kiitos."  (jää valikkoon)
    Tuula: Ole hyvä. Sinappi on loppu, ja ketsuppi on lapsille. Maksu MobilePayllä, heitä vaan.
  ▸ Sinä: "Oisko olutta?"  (jää valikkoon)
    Tuula: Ei miulla oo anniskelulupaa. Tää on siis nakkivettä. Kippis.
  ▸ Sinä: "Ootko kuullu mitään, mitä Ramille on tapahtunu?"  (jää valikkoon)
    Tuula: Sen mie vaan tiiän, ettei se oo käyny nakilla. Siitä mie huolestuin.
  ▸ Sinä: "Ei muuta, kiitos."  (jatkaa eteenpäin)
    Tuula: Moikka. Jos näät jossain sinappia, tuo tänne.
```

**Tehtävä paketti = 1**

```
Tuula: No niin, mitäs tänään?
Tuula:   [VALINTA]
  ▸ Sinä: "Nakki, kiitos."  (jää valikkoon)
    Tuula: Ole hyvä. Sinappi on loppu, ja ketsuppi on lapsille. Maksu MobilePayllä, heitä vaan.
  ▸ Sinä: "Oisko olutta?"  (jää valikkoon)
    Tuula: Ei miulla oo anniskelulupaa. Tää on siis nakkivettä. Kippis.
  ▸ Sinä: "Ootko kuullu mitään, mitä Ramille on tapahtunu?"  (jää valikkoon)
    Tuula: Sen mie vaan tiiän, ettei se oo käyny nakilla. Siitä mie huolestuin.
  ▸ Sinä: "Ei muuta, kiitos."  (jatkaa eteenpäin)
    Tuula: Moikka. Jos näät jossain sinappia, tuo tänne.
```

**Tehtävä paketti = 1**

```
Tuula: Päivää taas! Mitä sais olla?
Tuula:   [VALINTA]
  ▸ Sinä: "Nakki, kiitos."  (jää valikkoon)
    Tuula: Ole hyvä. Sinappi on loppu, ja ketsuppi on lapsille. Maksu MobilePayllä, heitä vaan.
  ▸ Sinä: "Oisko olutta?"  (jää valikkoon)
    Tuula: Nakkivettä. Just niin. Ota tuosta.
  ▸ Sinä: "Ootko kuullu mitään, mitä Ramille on tapahtunu?"  (jää valikkoon)
    Tuula: Työ istuitte kuulemma illalla Kerihovissa. Pesonen muistaa, jos joku muistaa.
  ▸ Sinä: "Ei muuta, kiitos."  (jatkaa eteenpäin)
    Tuula: Moikka. Jos näät jossain sinappia, tuo tänne.
```

**Tehtävä paketti = 1**

```
Tuula: Sie tulit takasin. Nälkä vai asiaa?
Tuula:   [VALINTA]
  ▸ Sinä: "Nakki, kiitos."  (jää valikkoon)
    Tuula: Ole hyvä. Sinappi on loppu, ja ketsuppi on lapsille. Maksu MobilePayllä, heitä vaan.
  ▸ Sinä: "Oisko olutta?"  (jää valikkoon)
    Tuula: Nakkivettä. Just niin. Ota tuosta.
  ▸ Sinä: "Ootko kuullu mitään, mitä Ramille on tapahtunu?"  (jää valikkoon)
    Tuula: Rannasta kuulu yöllä huutoa. Taisto asuu melkein museossa, kysy siltä.
  ▸ Sinä: "Ei muuta, kiitos."  (jatkaa eteenpäin)
    Tuula: Moikka. Jos näät jossain sinappia, tuo tänne.
```

**Tehtävä paketti = 2**

```
Tuula: Päivää! Mitä sais olla?
Tuula:   [VALINTA]
  ▸ Sinä: "Nakki, kiitos."  (jää valikkoon)
    Tuula: Ole hyvä. Sinappi on loppu, ja ketsuppi on lapsille. Maksu MobilePayllä, heitä vaan.
  ▸ Sinä: "Oisko olutta?"  (jää valikkoon)
    Tuula: Nakkivettä. Just niin. Ota tuosta.
  ▸ Sinä: "Ootko kuullu mitään, mitä Ramille on tapahtunu?"  (jää valikkoon)
    Tuula: Sen mie vaan tiiän, ettei se oo käyny nakilla. Siitä mie huolestuin.
  ▸ Sinä: "Ei muuta, kiitos."  (jatkaa eteenpäin)
    Tuula: Moikka. Jos näät jossain sinappia, tuo tänne.
```

**Tehtävä paketti = 2**

```
Tuula: Sie tulit takasin. Nälkä vai asiaa?
Tuula:   [VALINTA]
  ▸ Sinä: "Nakki, kiitos."  (jää valikkoon)
    Tuula: Ole hyvä. Sinappi on loppu, ja ketsuppi on lapsille. Maksu MobilePayllä, heitä vaan.
  ▸ Sinä: "Oisko olutta?"  (jää valikkoon)
    Tuula: Ei miulla oo anniskelulupaa. Tää on siis nakkivettä. Kippis.
  ▸ Sinä: "Ootko kuullu mitään, mitä Ramille on tapahtunu?"  (jää valikkoon)
    Tuula: En oo. Mutta Häykkä polkee kylää ympäri yötä päivää. Kysy siltä, se näkee kaiken.
  ▸ Sinä: "Ei muuta, kiitos."  (jatkaa eteenpäin)
    Tuula: Moikka. Jos näät jossain sinappia, tuo tänne.
```

**Tehtävä paketti = 2**

```
Tuula: Päivää taas! Mitä sais olla?
Tuula:   [VALINTA]
  ▸ Sinä: "Nakki, kiitos."  (jää valikkoon)
    Tuula: Ole hyvä. Sinappi on loppu, ja ketsuppi on lapsille. Maksu MobilePayllä, heitä vaan.
  ▸ Sinä: "Oisko olutta?"  (jää valikkoon)
    Tuula: Ei miulla oo anniskelulupaa. Tää on siis nakkivettä. Kippis.
  ▸ Sinä: "Ootko kuullu mitään, mitä Ramille on tapahtunu?"  (jää valikkoon)
    Tuula: Rannasta kuulu yöllä huutoa. Taisto asuu melkein museossa, kysy siltä.
  ▸ Sinä: "Ei muuta, kiitos."  (jatkaa eteenpäin)
    Tuula: Moikka. Jos näät jossain sinappia, tuo tänne.
```

**Tehtävä paketti = 2**

```
Tuula: No niin, mitäs tänään?
Tuula:   [VALINTA]
  ▸ Sinä: "Nakki, kiitos."  (jää valikkoon)
    Tuula: Ole hyvä. Sinappi on loppu, ja ketsuppi on lapsille. Maksu MobilePayllä, heitä vaan.
  ▸ Sinä: "Oisko olutta?"  (jää valikkoon)
    Tuula: Nakkivettä. Just niin. Ota tuosta.
  ▸ Sinä: "Ootko kuullu mitään, mitä Ramille on tapahtunu?"  (jää valikkoon)
    Tuula: Työ istuitte kuulemma illalla Kerihovissa. Pesonen muistaa, jos joku muistaa.
  ▸ Sinä: "Ei muuta, kiitos."  (jatkaa eteenpäin)
    Tuula: Moikka. Jos näät jossain sinappia, tuo tänne.
```

**Tehtävä paketti = 3**

```
Tuula: Päivää! Mitä sais olla?
Tuula:   [VALINTA]
  ▸ Sinä: "Nakki, kiitos."  (jää valikkoon)
    Tuula: Ole hyvä. Sinappi on loppu, ja ketsuppi on lapsille. Maksu MobilePayllä, heitä vaan.
  ▸ Sinä: "Oisko olutta?"  (jää valikkoon)
    Tuula: Ei miulla oo anniskelulupaa. Tää on siis nakkivettä. Kippis.
  ▸ Sinä: "Ootko kuullu mitään, mitä Ramille on tapahtunu?"  (jää valikkoon)
    Tuula: Rannasta kuulu yöllä huutoa. Taisto asuu melkein museossa, kysy siltä.
  ▸ Sinä: "Ei muuta, kiitos."  (jatkaa eteenpäin)
    Tuula: Moikka. Jos näät jossain sinappia, tuo tänne.
```

**Tehtävä paketti = 3**

```
Tuula: Sie tulit takasin. Nälkä vai asiaa?
Tuula:   [VALINTA]
  ▸ Sinä: "Nakki, kiitos."  (jää valikkoon)
    Tuula: Ole hyvä. Sinappi on loppu, ja ketsuppi on lapsille. Maksu MobilePayllä, heitä vaan.
  ▸ Sinä: "Oisko olutta?"  (jää valikkoon)
    Tuula: Nakkivettä. Just niin. Ota tuosta.
  ▸ Sinä: "Ootko kuullu mitään, mitä Ramille on tapahtunu?"  (jää valikkoon)
    Tuula: Työ istuitte kuulemma illalla Kerihovissa. Pesonen muistaa, jos joku muistaa.
  ▸ Sinä: "Ei muuta, kiitos."  (jatkaa eteenpäin)
    Tuula: Moikka. Jos näät jossain sinappia, tuo tänne.
```

**Tehtävä paketti = 3**

```
Tuula: No niin, mitäs tänään?
Tuula:   [VALINTA]
  ▸ Sinä: "Nakki, kiitos."  (jää valikkoon)
    Tuula: Ole hyvä. Sinappi on loppu, ja ketsuppi on lapsille. Maksu MobilePayllä, heitä vaan.
  ▸ Sinä: "Oisko olutta?"  (jää valikkoon)
    Tuula: Ei miulla oo anniskelulupaa. Tää on siis nakkivettä. Kippis.
  ▸ Sinä: "Ootko kuullu mitään, mitä Ramille on tapahtunu?"  (jää valikkoon)
    Tuula: En oo. Mutta Häykkä polkee kylää ympäri yötä päivää. Kysy siltä, se näkee kaiken.
  ▸ Sinä: "Ei muuta, kiitos."  (jatkaa eteenpäin)
    Tuula: Moikka. Jos näät jossain sinappia, tuo tänne.
```

**Tehtävä paketti = 3**

```
Tuula: Päivää taas! Mitä sais olla?
Tuula:   [VALINTA]
  ▸ Sinä: "Nakki, kiitos."  (jää valikkoon)
    Tuula: Ole hyvä. Sinappi on loppu, ja ketsuppi on lapsille. Maksu MobilePayllä, heitä vaan.
  ▸ Sinä: "Oisko olutta?"  (jää valikkoon)
    Tuula: Nakkivettä. Just niin. Ota tuosta.
  ▸ Sinä: "Ootko kuullu mitään, mitä Ramille on tapahtunu?"  (jää valikkoon)
    Tuula: Sen mie vaan tiiän, ettei se oo käyny nakilla. Siitä mie huolestuin.
  ▸ Sinä: "Ei muuta, kiitos."  (jatkaa eteenpäin)
    Tuula: Moikka. Jos näät jossain sinappia, tuo tänne.
```

**Tehtävä paketti = 3**

```
Tuula: Sie tulit takasin. Nälkä vai asiaa?
Tuula:   [VALINTA]
  ▸ Sinä: "Nakki, kiitos."  (jää valikkoon)
    Tuula: Ole hyvä. Sinappi on loppu, ja ketsuppi on lapsille. Maksu MobilePayllä, heitä vaan.
  ▸ Sinä: "Oisko olutta?"  (jää valikkoon)
    Tuula: Ei miulla oo anniskelulupaa. Tää on siis nakkivettä. Kippis.
  ▸ Sinä: "Ootko kuullu mitään, mitä Ramille on tapahtunu?"  (jää valikkoon)
    Tuula: Rannasta kuulu yöllä huutoa. Taisto asuu melkein museossa, kysy siltä.
  ▸ Sinä: "Ei muuta, kiitos."  (jatkaa eteenpäin)
    Tuula: Moikka. Jos näät jossain sinappia, tuo tänne.
```

**Tehtävä paketti = 3**

```
Tuula: Päivää taas! Mitä sais olla?
Tuula:   [VALINTA]
  ▸ Sinä: "Nakki, kiitos."  (jää valikkoon)
    Tuula: Ole hyvä. Sinappi on loppu, ja ketsuppi on lapsille. Maksu MobilePayllä, heitä vaan.
  ▸ Sinä: "Oisko olutta?"  (jää valikkoon)
    Tuula: Ei miulla oo anniskelulupaa. Tää on siis nakkivettä. Kippis.
  ▸ Sinä: "Ootko kuullu mitään, mitä Ramille on tapahtunu?"  (jää valikkoon)
    Tuula: En oo. Mutta Häykkä polkee kylää ympäri yötä päivää. Kysy siltä, se näkee kaiken.
  ▸ Sinä: "Ei muuta, kiitos."  (jatkaa eteenpäin)
    Tuula: Moikka. Jos näät jossain sinappia, tuo tänne.
```

**Tehtävä kaljaBase = 1**

```
Tuula: Päivää! Mitä sais olla?
Tuula:   [VALINTA]
  ▸ Sinä: "Nakki, kiitos."  (jää valikkoon)
    Tuula: Ole hyvä. Sinappi on loppu, ja ketsuppi on lapsille. Maksu MobilePayllä, heitä vaan.
  ▸ Sinä: "Oisko olutta?"  (jää valikkoon)
    Tuula: Nakkivettä. Just niin. Ota tuosta.
  ▸ Sinä: "Ootko kuullu mitään, mitä Ramille on tapahtunu?"  (jää valikkoon)
    Tuula: Työ istuitte kuulemma illalla Kerihovissa. Pesonen muistaa, jos joku muistaa.
  ▸ Sinä: "Ei muuta, kiitos."  (jatkaa eteenpäin)
    Tuula: Moikka. Jos näät jossain sinappia, tuo tänne.
```

**Tehtävä kaljaBase = 1**

```
Tuula: Sie tulit takasin. Nälkä vai asiaa?
Tuula:   [VALINTA]
  ▸ Sinä: "Nakki, kiitos."  (jää valikkoon)
    Tuula: Ole hyvä. Sinappi on loppu, ja ketsuppi on lapsille. Maksu MobilePayllä, heitä vaan.
  ▸ Sinä: "Oisko olutta?"  (jää valikkoon)
    Tuula: Ei miulla oo anniskelulupaa. Tää on siis nakkivettä. Kippis.
  ▸ Sinä: "Ootko kuullu mitään, mitä Ramille on tapahtunu?"  (jää valikkoon)
    Tuula: Sen mie vaan tiiän, ettei se oo käyny nakilla. Siitä mie huolestuin.
  ▸ Sinä: "Ei muuta, kiitos."  (jatkaa eteenpäin)
    Tuula: Moikka. Jos näät jossain sinappia, tuo tänne.
```

**Tehtävä kaljaBase = 1**

```
Tuula: No niin, mitäs tänään?
Tuula:   [VALINTA]
  ▸ Sinä: "Nakki, kiitos."  (jää valikkoon)
    Tuula: Ole hyvä. Sinappi on loppu, ja ketsuppi on lapsille. Maksu MobilePayllä, heitä vaan.
  ▸ Sinä: "Oisko olutta?"  (jää valikkoon)
    Tuula: Ei miulla oo anniskelulupaa. Tää on siis nakkivettä. Kippis.
  ▸ Sinä: "Ootko kuullu mitään, mitä Ramille on tapahtunu?"  (jää valikkoon)
    Tuula: Rannasta kuulu yöllä huutoa. Taisto asuu melkein museossa, kysy siltä.
  ▸ Sinä: "Ei muuta, kiitos."  (jatkaa eteenpäin)
    Tuula: Moikka. Jos näät jossain sinappia, tuo tänne.
```

**Tehtävä kaljaBase = 1**

```
Tuula: Päivää taas! Mitä sais olla?
Tuula:   [VALINTA]
  ▸ Sinä: "Nakki, kiitos."  (jää valikkoon)
    Tuula: Ole hyvä. Sinappi on loppu, ja ketsuppi on lapsille. Maksu MobilePayllä, heitä vaan.
  ▸ Sinä: "Oisko olutta?"  (jää valikkoon)
    Tuula: Nakkivettä. Just niin. Ota tuosta.
  ▸ Sinä: "Ootko kuullu mitään, mitä Ramille on tapahtunu?"  (jää valikkoon)
    Tuula: En oo. Mutta Häykkä polkee kylää ympäri yötä päivää. Kysy siltä, se näkee kaiken.
  ▸ Sinä: "Ei muuta, kiitos."  (jatkaa eteenpäin)
    Tuula: Moikka. Jos näät jossain sinappia, tuo tänne.
```

**Tehtävä kaljaBase = 1**

```
Tuula: No niin, mitäs tänään?
Tuula:   [VALINTA]
  ▸ Sinä: "Nakki, kiitos."  (jää valikkoon)
    Tuula: Ole hyvä. Sinappi on loppu, ja ketsuppi on lapsille. Maksu MobilePayllä, heitä vaan.
  ▸ Sinä: "Oisko olutta?"  (jää valikkoon)
    Tuula: Nakkivettä. Just niin. Ota tuosta.
  ▸ Sinä: "Ootko kuullu mitään, mitä Ramille on tapahtunu?"  (jää valikkoon)
    Tuula: En oo. Mutta Häykkä polkee kylää ympäri yötä päivää. Kysy siltä, se näkee kaiken.
  ▸ Sinä: "Ei muuta, kiitos."  (jatkaa eteenpäin)
    Tuula: Moikka. Jos näät jossain sinappia, tuo tänne.
```

**Tehtävä kaljaBase = 2**

```
Tuula: Päivää! Mitä sais olla?
Tuula:   [VALINTA]
  ▸ Sinä: "Nakki, kiitos."  (jää valikkoon)
    Tuula: Ole hyvä. Sinappi on loppu, ja ketsuppi on lapsille. Maksu MobilePayllä, heitä vaan.
  ▸ Sinä: "Oisko olutta?"  (jää valikkoon)
    Tuula: Nakkivettä. Just niin. Ota tuosta.
  ▸ Sinä: "Ootko kuullu mitään, mitä Ramille on tapahtunu?"  (jää valikkoon)
    Tuula: En oo. Mutta Häykkä polkee kylää ympäri yötä päivää. Kysy siltä, se näkee kaiken.
  ▸ Sinä: "Ei muuta, kiitos."  (jatkaa eteenpäin)
    Tuula: Moikka. Jos näät jossain sinappia, tuo tänne.
```

**Tehtävä kaljaBase = 2**

```
Tuula: Päivää taas! Mitä sais olla?
Tuula:   [VALINTA]
  ▸ Sinä: "Nakki, kiitos."  (jää valikkoon)
    Tuula: Ole hyvä. Sinappi on loppu, ja ketsuppi on lapsille. Maksu MobilePayllä, heitä vaan.
  ▸ Sinä: "Oisko olutta?"  (jää valikkoon)
    Tuula: Ei miulla oo anniskelulupaa. Tää on siis nakkivettä. Kippis.
  ▸ Sinä: "Ootko kuullu mitään, mitä Ramille on tapahtunu?"  (jää valikkoon)
    Tuula: Työ istuitte kuulemma illalla Kerihovissa. Pesonen muistaa, jos joku muistaa.
  ▸ Sinä: "Ei muuta, kiitos."  (jatkaa eteenpäin)
    Tuula: Moikka. Jos näät jossain sinappia, tuo tänne.
```

**Tehtävä kaljaBase = 2**

```
Tuula: No niin, mitäs tänään?
Tuula:   [VALINTA]
  ▸ Sinä: "Nakki, kiitos."  (jää valikkoon)
    Tuula: Ole hyvä. Sinappi on loppu, ja ketsuppi on lapsille. Maksu MobilePayllä, heitä vaan.
  ▸ Sinä: "Oisko olutta?"  (jää valikkoon)
    Tuula: Nakkivettä. Just niin. Ota tuosta.
  ▸ Sinä: "Ootko kuullu mitään, mitä Ramille on tapahtunu?"  (jää valikkoon)
    Tuula: Sen mie vaan tiiän, ettei se oo käyny nakilla. Siitä mie huolestuin.
  ▸ Sinä: "Ei muuta, kiitos."  (jatkaa eteenpäin)
    Tuula: Moikka. Jos näät jossain sinappia, tuo tänne.
```

**Tehtävä kaljaBase = 3**

```
Tuula: Sie tulit takasin. Nälkä vai asiaa?
Tuula:   [VALINTA]
  ▸ Sinä: "Nakki, kiitos."  (jää valikkoon)
    Tuula: Ole hyvä. Sinappi on loppu, ja ketsuppi on lapsille. Maksu MobilePayllä, heitä vaan.
  ▸ Sinä: "Oisko olutta?"  (jää valikkoon)
    Tuula: Nakkivettä. Just niin. Ota tuosta.
  ▸ Sinä: "Ootko kuullu mitään, mitä Ramille on tapahtunu?"  (jää valikkoon)
    Tuula: Sen mie vaan tiiän, ettei se oo käyny nakilla. Siitä mie huolestuin.
  ▸ Sinä: "Ei muuta, kiitos."  (jatkaa eteenpäin)
    Tuula: Moikka. Jos näät jossain sinappia, tuo tänne.
```

**Tehtävä kaljaBase = 3**

```
Tuula: Sie tulit takasin. Nälkä vai asiaa?
Tuula:   [VALINTA]
  ▸ Sinä: "Nakki, kiitos."  (jää valikkoon)
    Tuula: Ole hyvä. Sinappi on loppu, ja ketsuppi on lapsille. Maksu MobilePayllä, heitä vaan.
  ▸ Sinä: "Oisko olutta?"  (jää valikkoon)
    Tuula: Ei miulla oo anniskelulupaa. Tää on siis nakkivettä. Kippis.
  ▸ Sinä: "Ootko kuullu mitään, mitä Ramille on tapahtunu?"  (jää valikkoon)
    Tuula: Työ istuitte kuulemma illalla Kerihovissa. Pesonen muistaa, jos joku muistaa.
  ▸ Sinä: "Ei muuta, kiitos."  (jatkaa eteenpäin)
    Tuula: Moikka. Jos näät jossain sinappia, tuo tänne.
```

**Tehtävä fishN = 1**

```
Tuula: Päivää! Mitä sais olla?
Tuula:   [VALINTA]
  ▸ Sinä: "Nakki, kiitos."  (jää valikkoon)
    Tuula: Ole hyvä. Sinappi on loppu, ja ketsuppi on lapsille. Maksu MobilePayllä, heitä vaan.
  ▸ Sinä: "Oisko olutta?"  (jää valikkoon)
    Tuula: Ei miulla oo anniskelulupaa. Tää on siis nakkivettä. Kippis.
  ▸ Sinä: "Ootko kuullu mitään, mitä Ramille on tapahtunu?"  (jää valikkoon)
    Tuula: Sen mie vaan tiiän, ettei se oo käyny nakilla. Siitä mie huolestuin.
  ▸ Sinä: "Ei muuta, kiitos."  (jatkaa eteenpäin)
    Tuula: Moikka. Jos näät jossain sinappia, tuo tänne.
```

**Tehtävä fishN = 1**

```
Tuula: Päivää taas! Mitä sais olla?
Tuula:   [VALINTA]
  ▸ Sinä: "Nakki, kiitos."  (jää valikkoon)
    Tuula: Ole hyvä. Sinappi on loppu, ja ketsuppi on lapsille. Maksu MobilePayllä, heitä vaan.
  ▸ Sinä: "Oisko olutta?"  (jää valikkoon)
    Tuula: Nakkivettä. Just niin. Ota tuosta.
  ▸ Sinä: "Ootko kuullu mitään, mitä Ramille on tapahtunu?"  (jää valikkoon)
    Tuula: Rannasta kuulu yöllä huutoa. Taisto asuu melkein museossa, kysy siltä.
  ▸ Sinä: "Ei muuta, kiitos."  (jatkaa eteenpäin)
    Tuula: Moikka. Jos näät jossain sinappia, tuo tänne.
```

**Tehtävä calls = 1**

```
Tuula: Päivää! Mitä sais olla?
Tuula:   [VALINTA]
  ▸ Sinä: "Nakki, kiitos."  (jää valikkoon)
    Tuula: Ole hyvä. Sinappi on loppu, ja ketsuppi on lapsille. Maksu MobilePayllä, heitä vaan.
  ▸ Sinä: "Oisko olutta?"  (jää valikkoon)
    Tuula: Ei miulla oo anniskelulupaa. Tää on siis nakkivettä. Kippis.
  ▸ Sinä: "Ootko kuullu mitään, mitä Ramille on tapahtunu?"  (jää valikkoon)
    Tuula: En oo. Mutta Häykkä polkee kylää ympäri yötä päivää. Kysy siltä, se näkee kaiken.
  ▸ Sinä: "Ei muuta, kiitos."  (jatkaa eteenpäin)
    Tuula: Moikka. Jos näät jossain sinappia, tuo tänne.
```

**Tehtävä bait = 1**

```
Tuula: No niin, mitäs tänään?
Tuula:   [VALINTA]
  ▸ Sinä: "Nakki, kiitos."  (jää valikkoon)
    Tuula: Ole hyvä. Sinappi on loppu, ja ketsuppi on lapsille. Maksu MobilePayllä, heitä vaan.
  ▸ Sinä: "Oisko olutta?"  (jää valikkoon)
    Tuula: Ei miulla oo anniskelulupaa. Tää on siis nakkivettä. Kippis.
  ▸ Sinä: "Ootko kuullu mitään, mitä Ramille on tapahtunu?"  (jää valikkoon)
    Tuula: Työ istuitte kuulemma illalla Kerihovissa. Pesonen muistaa, jos joku muistaa.
  ▸ Sinä: "Ei muuta, kiitos."  (jatkaa eteenpäin)
    Tuula: Moikka. Jos näät jossain sinappia, tuo tänne.
```

**Tehtävä murha = 1**

```
Tuula: Päivää! Mitä sais olla?
Sinä: Tiiätkö sie, kuka on purru museon haukea?
Tuula: En, mutta Taisto osti viime viikolla kolme nakkia ja pyysi haarukkaa. Haarukkaa! Nakkien kanssa!
(kertoja): Todistajia: 1/2.
Tuula:   [VALINTA]
  ▸ Sinä: "Nakki, kiitos."  (jää valikkoon)
    Tuula: Ole hyvä. Sinappi on loppu, ja ketsuppi on lapsille. Maksu MobilePayllä, heitä vaan.
  ▸ Sinä: "Oisko olutta?"  (jää valikkoon)
    Tuula: Ei miulla oo anniskelulupaa. Tää on siis nakkivettä. Kippis.
  ▸ Sinä: "Ootko kuullu mitään, mitä Ramille on tapahtunu?"  (jää valikkoon)
    Tuula: Työ istuitte kuulemma illalla Kerihovissa. Pesonen muistaa, jos joku muistaa.
  ▸ Sinä: "Ei muuta, kiitos."  (jatkaa eteenpäin)
    Tuula: Moikka. Jos näät jossain sinappia, tuo tänne.
```

**Jutustelu**

```
Tuula: Nakki on nakki. Ja sinappi on sinappi. Paitsi nyt, ku se on loppu.
```

**Jutustelu**

```
Tuula: Mie oon myyny nakkeja 22 vuotta. En oo syöny yhtäkään. Mie vaan katon, ku muut syö.
```

**Jutustelu**

```
Tuula: Humalaiset tilaa aina kaks. Toinen on niille, toinen on lattialle.
```

**Jutustelu**

```
Tuula: Kioski aukee kuudelta. Ensimmäinen asiakas on aina Sepi. Ei se osta. Se vaan kattoo.
```

**Jutustelu**

```
Tuula: Joku kysy kerran vegenakkia. Mie suljin luukun ja mietin elämääni.
```

## Lasse (`lasse`)

**Ensimmäinen kohtaaminen**

```
Lasse: Terve! Mie johdan Kerimäen Hiihtoseuraa. Tuo urheilukenttä on talvella meijän latu.
Lasse: Viimeks hiihettiin 2007. Silloin satoi lunta kolme tuntia, ja mie pidin puheen.
Lasse: Jäsenmaksu on kakskymppiä. Siulle ilmanen, mutta älä huutele.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Lasse: Taas sie. Hiihtoseura kiittää.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Lasse: Hiihtäjä!
```

**Jutustelu**

```
Lasse: Hiihtoseuralla on 14 jäsentä. Niistä 11 on kuollu. Mutta kokouksissa on silti hyvä henki.
```

**Jutustelu**

```
Lasse: Latuja on 40 kilometriä. Niistä 38 on mutaa. Hiihtäjä näkee lumen, jota ei oo.
```

**Jutustelu**

```
Lasse: Mie oon puheenjohtaja, ku olin se ainoo, joka tuli kokoukseen.
```

**Jutustelu**

```
Lasse: Kerimäen urheilukenttä on maan paras hiihtostadion. Lunta ei oo, mutta pito on loistava.
```

**Jutustelu**

```
Lasse: Mie voitin kerran SM-hopeaa. Veteraanisarjassa. Myö oltiin kaks. Se toinen ei ees tienny kilpailevansa.
```

**Jutustelu**

```
Lasse: Hiihtäjä ei pysähy. Hiihtäjä vaan hidastaa, kunnes joku huomaa.
```

## Seppo (`seppo`)

**Ensimmäinen kohtaaminen**

```
Seppo: Terve! Elämä on ku erä lentopalloa: välillä menee verkkoon, välillä rajasta yli.
Seppo: Näin siun juoksevan eilen rantatiellä. Et kyllä näyttäny verryttelevän.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Seppo: Verkko on aina samalla korkeudella. Myö ei olla.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Seppo: Kierto, kierto! Kukaan ei saa jäähä takakentälle ikuisesti.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Seppo: Sie elät nyt neljännellä kosketuksella. Tuomari ei oo vielä huomannu.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Seppo: Hyvä torjunta alkaa jaloista. Huono ilta kans.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Seppo: Ei pidä iskeä jokaista palloa. Joskus pitää vaan passata.
```

## Malinen (`malinen`)

**Ensimmäinen kohtaaminen**

```
Malinen: Ajan tätä linjaa vuodesta -89. En ota kyytiin liian humalaisia enkä haukia.
Malinen: Nyt on tauko. Tauko on aikataulussa, bussi ei.
Sinä: Nousiko suntio Rami eilen yöbussiin?
Malinen: Ei noussu. Yritti kyllä. Kello kolme, tällä pysäkillä. Suntio, sie ja täytetty hauki.
Malinen: Mie sanoin, että kala matkustaa ruumassa. Suntio sano, että hauki on lastenlipulla. Mie laitoin ovet kiinni.
Malinen: Kyytiin nousi yks mummo ja yks mäyräkoira. Ne osas käyttäytyä. Työ jäitte tähän ja lähitte rantaan päin.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Malinen: Eestä sisään, takaa ulos. Siinä on koko elämänohje.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Malinen: Seuraava bussi menee kolmelta. Yöllä. Tai sitte ei.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Malinen: Tasaraha, sanoin ennen. Nyt ne heittää MobilePayta. Ei tuu perille.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Malinen: Mie en oo myöhässä. Mie oon aikataulun eellä seuraavaa vuoroa.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Malinen: Savonlinnaan on puol tuntia. Takasin pitempi, ku ei haluttas.
```

**Vihje: Hauki lastenlipulla**

```
Sinä: Nousiko suntio Rami eilen yöbussiin?
Malinen: Ei noussu. Yritti kyllä. Kello kolme, tällä pysäkillä. Suntio, sie ja täytetty hauki.
Malinen: Mie sanoin, että kala matkustaa ruumassa. Suntio sano, että hauki on lastenlipulla. Mie laitoin ovet kiinni.
Malinen: Kyytiin nousi yks mummo ja yks mäyräkoira. Ne osas käyttäytyä. Työ jäitte tähän ja lähitte rantaan päin.
```

**Kun kaikki vihjeet on löydetty**

```
Malinen: Ajan tätä linjaa vuodesta -89. En ota kyytiin liian humalaisia enkä haukia.
Malinen: Nyt on tauko. Tauko on aikataulussa, bussi ei.
```

**Kultaisessa nousuhumalassa (0,8–1,5 ‰)**

```
Malinen: Ajan tätä linjaa vuodesta -89. En ota kyytiin liian humalaisia enkä haukia.
Malinen: Nyt on tauko. Tauko on aikataulussa, bussi ei.
Sinä: Nousiko suntio Rami eilen yöbussiin?
Malinen: Ei noussu. Yritti kyllä. Kello kolme, tällä pysäkillä. Suntio, sie ja täytetty hauki.
Malinen: Mie sanoin, että kala matkustaa ruumassa. Suntio sano, että hauki on lastenlipulla. Mie laitoin ovet kiinni.
Malinen: Kyytiin nousi yks mummo ja yks mäyräkoira. Ne osas käyttäytyä. Työ jäitte tähän ja lähitte rantaan päin.
Malinen: Siulla on nyt semmonen matkustajan naama, että kerron: sie vilkutit bussille. Koko matkan mutkaan asti. Mie vilkutin takasin.
```

## Kauppinen (`kauppinen`)

**Ensimmäinen kohtaaminen**

```
Kauppinen: Moro. Proteiini ja lepo, muulla ei oo väliä.
Sinä: Näitkö sie miuta viime yönä?
Kauppinen: Näin. Mie tein yöpunttia. Tulitte museolta päin, sie ja suntio. Siulla oli se hauki sylissä.
Kauppinen: Selkä suorana, paino kantapäillä. Kova suoritus kantaa se museon hauki. Mie arvioin painoks ainaki kaks penkkitankoa.
Kauppinen: Suntio kanto pientä rasiaa. Kahella käellä. Hyvä ote, mutta olematon kuorma.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Kauppinen: Ootko saanu protskut? Nakki on protskua. Melkein.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Kauppinen: Sata grammaa rahkaa, sata grammaa rahkaa, ja sitte nukkumaan. Rahka sylissä.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Kauppinen: Tänään on jalkapäivä. Eilenki oli. Mie en pääse enää kotiin portaita.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Kauppinen: Pokkari nostaa enemmän. Älä sano sille, että mie sanoin.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Kauppinen: Lepo on osa treeniä. Sie oot siis treenannu kovaa.
```

**Vihje: Hyvä nostotekniikka**

```
Sinä: Näitkö sie miuta viime yönä?
Kauppinen: Näin. Mie tein yöpunttia. Tulitte museolta päin, sie ja suntio. Siulla oli se hauki sylissä.
Kauppinen: Selkä suorana, paino kantapäillä. Kova suoritus kantaa se museon hauki. Mie arvioin painoks ainaki kaks penkkitankoa.
Kauppinen: Suntio kanto pientä rasiaa. Kahella käellä. Hyvä ote, mutta olematon kuorma.
```

**Kun kaikki vihjeet on löydetty**

```
Kauppinen: Moro. Proteiini ja lepo, muulla ei oo väliä.
```

**Kultaisessa nousuhumalassa (0,8–1,5 ‰)**

```
Kauppinen: Moro. Proteiini ja lepo, muulla ei oo väliä.
Sinä: Näitkö sie miuta viime yönä?
Kauppinen: Näin. Mie tein yöpunttia. Tulitte museolta päin, sie ja suntio. Siulla oli se hauki sylissä.
Kauppinen: Selkä suorana, paino kantapäillä. Kova suoritus kantaa se museon hauki. Mie arvioin painoks ainaki kaks penkkitankoa.
Kauppinen: Suntio kanto pientä rasiaa. Kahella käellä. Hyvä ote, mutta olematon kuorma.
Kauppinen: Nyt ku sie oot noin rento, nii sanon suoraan: sie pitelit sitä haukea hellemmin ku mie oon koskaan pidelly ketään.
```

## Aune (`aune`)

**Ensimmäinen kohtaaminen**

```
Aune: Päivää. Mie käyn kaupassa. En mie mitään osta. Mie vaan käyn.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Aune: Mie kävin jo. Kohta mie käyn uuestaan.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Aune: Ootko menossa sisään? Tuo miulle maitoa.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Aune: Sirkka kysy, mitä sais olla. Mie sanoin, että mie vaan katon.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Aune: Onneks en tarvinnu mitään. Paitsi maitoa. Se unohtu.
```

## Tapio (`tapio`)

**Ensimmäinen kohtaaminen**

```
Tapio: Mie etin sitä museon haukea. Palkkiota ei oo luvattu, mutta mie elän toivossa.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Tapio: Päivällä ne piilottelee. Ihan varmasti.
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
Tapio: Hauki ei voi olla kaukana. Ei tää oo mikään valtameri.
```

## Opa (`opa`)

**Ensimmäinen kohtaaminen**

```
Opa: Näitkö tuon Saabin? Vuosimallia 1991. Täysin ongelmaton. Älä vaan kato liian läheltä, se vaistoaa sen.
Opa: Joo, vähäsen mie oon velkaa kalasta. Mutta kala on jo syöty. Velka on... käsitteellinen.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Opa: Hyvää oli. Maksan sitte ku se kasvaa takasin.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Opa: Miun auto on ku lapsi, joka ei koskaan puhu takasin.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Opa: Jos kuulet jonku kyselevän rahaa, en mie oo täällä.
```

**Tehtävä opaHits = 1**

```
Opa: Mitä ihmettä?! Munaa! Koko kylki on keltaisena!
Opa: Keltuainen syövyttää pellin! Kuka tekee tämmöstä vuoden -91 Saabille?
```

**Tehtävä opaHits = 1**

```
Opa: Mitä ihmettä?! Munaa! Koko kylki on keltaisena!
Opa: Keltuainen syövyttää pellin! Kuka tekee tämmöstä vuoden -91 Saabille?
```

**Tehtävä opaHits = 1**

```
Opa: Miun Saabin katolla on muna! Ei se sinne ite kiivenny!
Opa: Mie soitin Jarille. Jari kysy, onko se paistettu vai keitetty.
```

**Tehtävä opaHits = 1**

```
Opa: Joku on heittäny munia miun Saabiin! Kuka tekee tommosta?!
Opa: Mie epäilen kanaa. Tai naapuria. Tai kanan naapuria.
```

**Tehtävä opaHits = 3**

```
Opa: Miun auto on täynnä munaa! MUNAA! Kuka heittää munia autoon?!
Opa: Sie et varmaan oo nähny ketään? Joku pitkä tai lyhyt tai... joku? Kana?
```

**Tehtävä opaHits = 3**

```
Opa: Keltuaisesta on tullu ruostetta. Miun Saab tuoksuu ku aamiainen!
Opa: Kuka sen on tehny? Mie kysyn joka ikiseltä. Sie oot seuraava.
```

**Tehtävä opaHits = 3**

```
Opa: Miun auto on täynnä munaa! MUNAA! Kuka heittää munia autoon?!
Opa: Sie et varmaan oo nähny ketään? Joku pitkä tai lyhyt tai... joku? Kana?
```

**Jutustelu**

```
Opa: Saab on ku hyvä viini. Se paranee iän myötä. Tai ainaki ruostuu arvokkaasti.
```

**Jutustelu**

```
Opa: En mie oo velkaa kenellekään. Miulla on vaan... ajotusongelma.
```

**Jutustelu**

```
Opa: Kysykö joku miuta? Ei? Hyvä. Jatketaan samaan malliin.
```

**Jutustelu**

```
Opa: Miun auto on miun koti. Miun koti on miun auto. Ja kala on miun menneisyys.
```

**Jutustelu**

```
Opa: Auto on puhas. Auto on aina puhas. Älä kato sitä liian tarkkaan.
```

## Kosti (`kosti`)

**Ensimmäinen kohtaaminen**

```
Kosti: Tuoretta kalaa! Myyn kaikille ja kaikesta. Mutta yks mies on miulle velkaa 140 euroa, eikä maksa.
Kosti:   [VALINTA]
  ▸ Sinä: "Kuka se on?"  (jää valikkoon)
    Kosti: Opa. Sillä on Saab Kerihovin pihassa. Vuosimallia 1991 ja ylpeä siitä.
  ▸ Sinä: "Mitä sie aiot tehdä?"  (jää valikkoon)
    Kosti: Rahaa mie en saa, nii otan ainaki hyvityksen. Munilla.
  ▸ Sinä: "Mie voin hoitaa sen."  (jatkaa eteenpäin)
    Kosti: Hyvä. Tässä on kuus munaa. Heitä niitä Opan Saabiin, ku se ei nää. Ku se on pubin sisällä, auto on vapaa.
    Kosti: Viis osumaa riittää, ja sitte sie saat miulta tervapurkin. Sillä paikkaa vaikka veneen.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Kosti: Viis osumaa. Heitä, ku Opa ei nää. Munia: 6, osumia: 0/5.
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
Kosti: Munat loppu? Tässä kolme lisää. Älä suutu, kuluja on. Ne on miulle kirjoilla.
```

**Tehtävä opa = 1**

```
Kosti: Munat loppu? Tässä kolme lisää. Älä suutu, kuluja on. Ne on miulle kirjoilla.
```

**Tehtävä opa = 2**

```
Kosti: Kuulin jo. Koko kylä puhuu autosta, joka on ku omelettipannu.
Kosti: Tässä tervapurkki. Rahaa en saanu, mutta hyvän mielen sain. Melekeen sama.
```

**Tehtävä opa = 2**

```
Kosti: Kuulin jo. Koko kylä puhuu autosta, joka on ku omelettipannu.
Kosti: Tässä tervapurkki. Rahaa en saanu, mutta hyvän mielen sain. Melekeen sama.
```

**Tehtävä opa = 3**

```
Kosti: Opa on nyt varovaisempi. Kala on silti maksamatta.
```

**Tehtävä opa = 3**

```
Kosti: Opa on nyt varovaisempi. Kala on silti maksamatta.
```

**Tehtävä opaHits = 1**

```
Kosti: Viis osumaa. Heitä, ku Opa ei nää. Munia: 6, osumia: 1/5.
```

**Tehtävä opaHits = 2**

```
Kosti: Viis osumaa. Heitä, ku Opa ei nää. Munia: 6, osumia: 2/5.
```

**Tehtävä opaHits = 3**

```
Kosti: Viis osumaa. Heitä, ku Opa ei nää. Munia: 6, osumia: 3/5.
```

**Jutustelu**

```
Kosti: Tuoretta kalaa! Eilen vielä uiskenteli. Nyt uiskentelee vähän vähemmän.
```

**Jutustelu**

```
Kosti: Mie lähetin Opalle laskun. Se lähetti takasin joulukortin.
```

**Jutustelu**

```
Kosti: Muna on aseena aliarvostettu. Ja hyvää proteiinia, sanoo Kauppinen.
```

**Jutustelu**

```
Kosti: Kala ei valehtele. Opa kyllä.
```

## Tapani (`tapani`)

**Ensimmäinen kohtaaminen**

```
Tapani: Hss. Hiljaa. Mie kalastan vaan yöllä, ku päivällä kalat on nähny miut.
Tapani: Vinkki ilmaseks: yöllä kuha ja hauki liikkuu, ja joskus tulee kultaruutana. Siitä ei hyödy mitään, mutta se on kaunis.
Tapani: Älä heitä liian lujaa. Kalat säikkyy ihmisen sydämenlyöntejä.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Tapani: Päivällä mie nukun. Kalat ei.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Tapani: Yöllä järvi on ihan eri paikka. Se kertoo asioita.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Tapani: Kolmekymmentä vuotta tässä. Saalis: yks saapas ja elämänviisaus.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Tapani: Hss. Koho liikku. Ei, se oli tuuli.
```

**Ohi kulkiessa**

```
Tapani: Kuha puree yöllä.
```

**Ohi kulkiessa**

```
Tapani: Hss. Kalat kuulee.
```

**Ohi kulkiessa**

```
Tapani: Yöllä vesi on ihan eri vesi.
```

## Raija (`raija`)

**Ensimmäinen kohtaaminen**

```
Raija: Iltaa. Mie lenkkeilen vaan yöllä. Päivällä on liikaa väkeä ja liikaa tervehtimistä.
Raija: Näin viime yönä kaks miestä kävelevän rantaan päin. Toisella oli pikkunen rasia, toisella iso kala. Mie sanoin "hyvää yötä". Ne sano "hys". Siinä kaikki.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Raija: Mie kierrän kylän kolme kertaa. Kerran mie oon tullu ittee vastaan.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Raija: Yöllä kylä on hiljaa. Silloin se ei valehtele.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Raija: Kuu on tänään liian iso. Se kattoo miuta.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Raija: Älä sano naapureille, että mie kävelen. Ne luulee miuta kuolleeks.
```

**Ohi kulkiessa**

```
Raija: Yölenkki on terveellistä.
```

**Ohi kulkiessa**

```
Raija: Hys. Mie oon lenkillä.
```

**Ohi kulkiessa**

```
Raija: Älä kato. En mie oo täällä.
```

## Uni-Kalle (`unikalle`)

**Ensimmäinen kohtaaminen**

```
Uni-Kalle: Zzz... mmh? Joo, nukun. Tää penkki oli miun jo ennen ku kauppaa ees rakennettiin.
Uni-Kalle: Ota tää. En mie muista ostaneeni. Taitaa olla olut. Tai sitte se on miun jalka.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Uni-Kalle: Tuu... maanantaina... zzz...
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Uni-Kalle: Zzz... ei... mie en... zzz...
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Uni-Kalle: *kääntyy kyljelleen* Hiljaa. Mie unohdan jotain tärkeää.
```

**Ohi kulkiessa**

```
Uni-Kalle: Zzz... yks vielä... zzz...
```

**Ohi kulkiessa**

```
Uni-Kalle: *kuorsaa penkillä*
```

**Ohi kulkiessa**

```
Uni-Kalle: Ei... mie en... zzz...
```

## Hilla (`hilla`)

**Ensimmäinen kohtaaminen**

```
Hilla: Miun häät on tänään, Rami on kateissa ja sie tuut tänne noin. Ja sie oot bestman.
Hilla: No, ainaki sormukset on siulla tallessa. Eikö niin?  [VALINTA]
  ▸ Sinä: "Tunnusta: ne on Ramilla"  (jatkaa eteenpäin)
    Hilla: Ramilla. Joka on kateissa.
    Hilla: En mie suutu. Mie lasken kymmeneen. Mie oon nyt seittemässä. Sie voisit lähtä.
  ▸ Sinä: "Valehtele: tietysti on"  (jatkaa eteenpäin)
    Hilla: Hyvä. Mummo sano, ettei siuhun voi luottaa. Mie sanoin, että voi.
    Hilla: Miks sie hikoilet?
Hilla: Mene ettimään Rami. Mie seison tässä, koska tää mekko ei taivu istumaan.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Hilla: Väittävät että häät on elämän onnellisin päivä. Propagandaa.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Hilla: Mummo kysy, voijaanko vihkiä Nakkikioskilla. Mie harkitsin. Mie harkitsin sitä tosissaan.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Hilla: En mie tiiä, onko miulla kylmät jalat vai kylmät kengät.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Hilla: Maailman suurin puukirkko, ja mie seison pihalla.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Hilla: Löysitkö Ramin? Et. No mitä sie sitte tässä seisot?
```

**Ohi kulkiessa**

```
Hilla: Näkykö Ramia?
```

**Ohi kulkiessa**

```
Hilla: Kaikki on hyvin. Kaikki on HYVIN.
```

**Ohi kulkiessa**

```
Hilla: En mie itke. Mie vaan katon tosi tarkasti.
```

## Uolevi (`uolevi`)

**Ensimmäinen kohtaaminen**

```
Uolevi: Terve! Mie oon Kirkkorannan uimamestari. Ainoo uimari, ainoo mestari.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Uolevi: Vesi on märkää. Muuta mie en lupaa.
```

**Jutustelu**

```
Uolevi: Uimakausi alko vuonna 1962 ja jatkuu edelleen.
```

**Jutustelu**

```
Uolevi: Vesi on 17 astetta. Se on lämmin. Se on melekeen kuuma. Älä kysy keneltäkään muulta.
```

**Jutustelu**

```
Uolevi: Mie oon pelastanu täällä yhen ihmisen. Se seiso pohjassa koko ajan.
```

**Jutustelu**

```
Uolevi: Kirkkorannassa on Kerimäen puhtainta vettä. Jouhenjoki on... mielipidekysymys.
```

**Jutustelu**

```
Uolevi: Ankat on miun työkavereita. Ne on laiskoja.
```

## Rami (`rami`)

**Ensimmäinen kohtaaminen**

```
(kertoja): Vanhan nuotion ääressä istuu mies pyyhkeessä. Kainalossa on täytetty hauki, ja ympärillä lojuu nakinkääreitä. Sormusrasiaa ei näy.
Sinä: Rami!
Rami: SIE! Sie tulit takasin!
Sinä: Mitä sie täällä teet? Koko kylä ettii siuta!
(kertoja): Rami nousee jäykästi. Huulet ovat sinisiä ja silmissä on tuomiopäivän kirkkaus.  [VALINTA]
  ▸ Sinä: "Miten sie edes tänne pääsit?"  (jää valikkoon)
    Rami: SIE souit miut tänne! Sie sanoit, että hauki tarvitsee happea ja että järvellä on parasta happea. Mie en osannu väittää vastaan.
    Rami: Taiston veneellä. Se on semmonen, joka ei sinänsä uppoo. Se vaan käyttäytyy ku vene, joka aikoo upota.
  ▸ Sinä: "Miks siulla on museon hauki?"  (jää valikkoon)
    Rami: Se oli siun idea! Sie väitit, että hauki kuuluu järveen. Mie olin samaa mieltä. Se oli ainoo asia, mistä myö oltiin koko iltana samaa mieltä.
    Rami: Mie yritin työntää sen järveen. Hauki kellui. Mie en osaa selittää sitä. Se kattoo miuta vieläki.
  ▸ Sinä: "Mikä siulla on hätänä?"  (jatkaa eteenpäin)
    Rami: SIE jätit miut tänne! Sanoit, että lähet hakemaan sinappia ja soudit pois!
    Rami: Kuus tuntia. Mie oon ollu täällä kuus tuntia hauen kanssa. Ja se ei ees puhu takasin.
    Sinä: ...Sinappia.
    Rami: Joo. Sinappia. Mie en kysyny, miks. Mie en oo koskaan kysyny siulta mitään, ja tässä ollaan.
    Sinä: Rami. Sormukset. Missä sormukset on?
    Rami: Tallessa. Sie et luottanu itteesi, nii annoit ne miulle. Mie en luottanu itteeni, nii annoin ne hauelle.
    (kertoja): Rami kallistaa haukea. Kita on auki. Syvällä kurkussa kiiltää jotain.
    Rami: Työnnä käsi sinne. Ei se pure. Se on täytetty. ...Mie pidän kiinni, varmuuden vuoks.
    (kertoja): Työnnät kätesi haukeen kyynärpäätä myöten ja mietit hetken elämääsi. Sitten kädessä on kaksi sormusta ja vähän sahanpurua.
    Rami: No niin. Häät on pelastettu. Nyt hauki. Mitä myö tehhään sille?
```

**Jutustelu**

```
Rami: Hauki tietää miusta nyt kaiken. Kaiken.
```

**Jutustelu**

```
Rami: En mie oo vihanen. Mie oon... kypsä. Se on eri asia.
```

**Jutustelu**

```
Rami: Hei, mikä siun nimi oli? Ei, älä sano vielä. Sano sitte, ku mie tunnen jalkani.
```

**Jutustelu**

```
Rami: Mie tiesin, että sie tuut. Tai että joku tulee. Tai että hauki alkaa puhua.
```

**Jutustelu**

```
Rami: Soutaminen on helppoa. Takasin tuleminen on näköjään vaikeeta. Sinappi on vaikeinta.
```

**Ohi kulkiessa**

```
Rami: Kuus tuntia...
```

**Ohi kulkiessa**

```
Rami: Sinappia...
```

**Ohi kulkiessa**

```
Rami: Nyt se hauki taas kattoo.
```

## Pokkari (`pokkari`)

**Ensimmäinen kohtaaminen**

```
Pokkari: Mitä siulla on tuossa? ...
Pokkari: ...Ei. Ei voi olla. Vuoden -97 karaokekasetti.
Pokkari: Sano, ettet sie oo kattonu tätä. Sano, ettet.
(kertoja): Pokkari niistää nenänsä hihaan.
Pokkari:   [VALINTA]
  ▸ Sinä: "En tietenkään. Mistä se ees kertoo?"  (jää valikkoon)
    Pokkari: ...Mie vedin Dingon Autiotalon. Kyynel silmässä. Kaks kertaa putkeen.
    Pokkari: Koko kylä oli paikalla. Siitä lähtien mie oon ollu portsari. Kukaan ei uskalla naurahtaa portsarille.
  ▸ Sinä: "Mitä mie saan tästä?"  (jatkaa eteenpäin)
    Pokkari: Kuuntele. Tää ei koskaan tapahtunu. Mie otin siulta aamulla nää airot talteen, ettei kukaan souda kännissä järvelle.
    Pokkari: Ota airot. Vie ne pois ja unoha koko kasetti. Ja kiitos.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Pokkari: Seis. Muistatko miut? Mie muistan siut. Kolmas luokka, välitunti, se liukumäki.
Pokkari: Olit eilen täällä Ramin kanssa. Lähitte huutaen jotain hauesta.
Pokkari: Sisään vaan. Pesonen on tiskillä. Ja jos näet jotain epäilyttävää, älä tuo sitä tänne.
```

**Jutustelu**

```
Pokkari: En mie oo kiusaaja. Mie oon... pienten ihmisten asiantuntija.
```

**Jutustelu**

```
Pokkari: Jos joku kysyy, en mie itkeny. Mie hikoilin silmistä.
```

**Jutustelu**

```
Pokkari: Pesonen on miun pomo. Pesonen pelkää miuta. Se on hyvä sopimus.
```

**Jutustelu**

```
Pokkari: Mie olin ennen kuuluisa. Yhen illan. Ei, älä kysy.
```

**Jutustelu**

```
Pokkari: Dingo ymmärsi miuta. Dingo ei koskaan kysyny tyhmiä.
```

**Jutustelu**

```
Pokkari: Mie seison ja katon. Ja jos joku nauraa, mie muistan sen.
```

## Pesonen (`pesonen`)

**Ensimmäinen kohtaaminen**

```
Pesonen: Tervetuloa Kerihoviin. Olutta, shotteja ja pitsaa. Ei kysymyksiä, paitsi jos kysyt Sepistä.
Sinä: Pesonen, muistatko eilisen? Mie ja Rami?
Pesonen: Rami? Suntio? Joo. Istuitte tossa kahestaan. Sie annoit sille sormusrasian, ettet ite hukkais sitä. Rami vanno, ettei ne ikinä huku.
Pesonen: Lasku hoidettiin "MobilePay-heittona". Mie en oo vielä nähny sitä heittoa. Mutta mie luotan teihin. Vähän.
Pesonen: Sitte sie ehotit, että käytäis kattomassa museon hauen kokoa. Rami sano, että vaan pikasesti. Siitä se sitte lähti.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Pesonen: Mitäs sais olla?
```

**Vihje: Kerihovin ilta**

```
Sinä: Pesonen, muistatko eilisen? Mie ja Rami?
Pesonen: Rami? Suntio? Joo. Istuitte tossa kahestaan. Sie annoit sille sormusrasian, ettet ite hukkais sitä. Rami vanno, ettei ne ikinä huku.
Pesonen: Lasku hoidettiin "MobilePay-heittona". Mie en oo vielä nähny sitä heittoa. Mutta mie luotan teihin. Vähän.
Pesonen: Sitte sie ehotit, että käytäis kattomassa museon hauen kokoa. Rami sano, että vaan pikasesti. Siitä se sitte lähti.
```

**Kun kaikki vihjeet on löydetty**

```
Pesonen: Tervetuloa Kerihoviin. Olutta, shotteja ja pitsaa. Ei kysymyksiä, paitsi jos kysyt Sepistä.
```

**Liian selvänä (alle 0,5 ‰)**

```
Pesonen: Tervetuloa Kerihoviin. Olutta, shotteja ja pitsaa. Ei kysymyksiä, paitsi jos kysyt Sepistä.
Sinä: Pesonen, muistatko eilisen? Mie ja Rami?
Pesonen: Eilisestäkö? Mie en puhu piikeistä noin selvälle ihmiselle. Se on ku kertois vitsin tilintarkastajalle.
Pesonen: Ota ensin yks. Kysy sitte uuestaan.
```

**Kultaisessa nousuhumalassa (0,8–1,5 ‰)**

```
Pesonen: Tervetuloa Kerihoviin. Olutta, shotteja ja pitsaa. Ei kysymyksiä, paitsi jos kysyt Sepistä.
Sinä: Pesonen, muistatko eilisen? Mie ja Rami?
Pesonen: Rami? Suntio? Joo. Istuitte tossa kahestaan. Sie annoit sille sormusrasian, ettet ite hukkais sitä. Rami vanno, ettei ne ikinä huku.
Pesonen: Lasku hoidettiin "MobilePay-heittona". Mie en oo vielä nähny sitä heittoa. Mutta mie luotan teihin. Vähän.
Pesonen: Sitte sie ehotit, että käytäis kattomassa museon hauen kokoa. Rami sano, että vaan pikasesti. Siitä se sitte lähti.
Pesonen: No ku sie noin mukavasti kysyt: työ ette menny suoraan museolle. Ensin työ menitte Koiraan. Aaro oli siellä. Aaro on aina siellä.
```

**Jutustelu**

```
Pesonen: Ei, älä kerro. Mie arvaan. ...Olut.
```

**Jutustelu**

```
Pesonen: Pitsa on hyvää. Ananas ei ollu miun idea. Ananas vaan tuli.
```

**Jutustelu**

```
Pesonen: Sepi ei oo asiakas. Sepi on kalustoa.
```

**Jutustelu**

```
Pesonen: Miulla on yks sääntö: ei laulua kymmenen jälkeen. Kukaan ei noudata sitä.
```

**Jutustelu**

```
Pesonen: Biljardipöytä on vinossa. En mie korjaa sitä. Se tuo luonnetta.
```

**Jutustelu**

```
Pesonen: Miulla on hanassa kolme olutta. Ne maistuu samalta, mutta mie väitän muuta.
```

## Sepi (`sepi`)

**Ensimmäinen kohtaaminen**

```
Sepi: Hic. Terve. Mie en oo juonu ku... kaks tuntia. Eikun kaks päivää. Ihan sama.
Sepi: Mie istun tässä, ku jakkara on miun. Tai Pesosen. Ei se oo tarkistanu.
Sepi: Ota tuoppi. Löysin sen jostaki. En muista mistä, mutta se oli täysi.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Sepi: Mie lähen kohta kotiin. Tai jään tähän. Kumpi on lyhyempi matka?
```

**Jutustelu**

```
Sepi: Mie oon ollu täällä aina. Kysy keneltä vaan. Älä kysy Pesoselta.
```

**Jutustelu**

```
Sepi: Miulla on vaimo. Se asuu Joensuussa. Eiku ex-vaimo. Joensuussa se silti asuu.
```

**Jutustelu**

```
Sepi: Jakkara on perintökalleus. Isä istu tässä. Ja sitte se kaatu tästä.
```

**Jutustelu**

```
Sepi: Hic. En mie oo humalassa. Mie oon vaan... hyvin rentoutunu.
```

**Jutustelu**

```
Sepi: Mie tunnen kaikki, ja kaikki tuntee miut. Siks tässä vieressä on aina tilaa.
```

**Jutustelu**

```
Sepi: Kerran mie voitin kilpailun. En muista mikä se oli. Enkä oo varma, voitinko.
```

## Erkko (`erkko`)

**Ensimmäinen kohtaaminen**

```
Erkko: Mie oon iso mies. Mahun hädin tuskin tähän pubiin.
Erkko: Biljardissa mie oon lyömätön. Kerran hävisin, mutta se oli pöydän vika.
Erkko: Tässä, vedä tää kossu, nii mie kerron salaisuuden.
Erkko: Salaisuus: Sepi ei oikeesti oo pieni. Muut vaan seisoo liian kaukana.
Sinä: Pelasiko Rami tässä eilen?
Erkko: Mie puhun vaan tikanheittäjille. Taulu on tuolla seinällä. Yritä edes.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Erkko: Mie pelaan yksin, ku ei kukaan voita miuta. Eikä uskalla yrittääkään.
```

**Vihje: Tikkatappio**

```
Sinä: Pelasiko Rami tässä eilen?
Erkko: Okei. Siulla on tikanheittäjän katse. Nyt mie puhun.
Erkko: Rami oli tässä eilen. Se hävisi miulle kolme kertaa putkeen. Taulu oli vinossa, mutta se hävisi silti.
Erkko: Se sano, että kirkko ei häviä koskaan. Mie sanoin, että tää ei oo kirkko. Se ei vastannu. Hyvä, että tuli sanottua.
```

**Kun kaikki vihjeet on löydetty**

```
Erkko: Mie oon iso mies. Mahun hädin tuskin tähän pubiin.
Erkko: Biljardissa mie oon lyömätön. Kerran hävisin, mutta se oli pöydän vika.
Erkko: Tässä, vedä tää kossu, nii mie kerron salaisuuden.
Erkko: Salaisuus: Sepi ei oikeesti oo pieni. Muut vaan seisoo liian kaukana.
```

**Kultaisessa nousuhumalassa (0,8–1,5 ‰)**

```
Erkko: Mie oon iso mies. Mahun hädin tuskin tähän pubiin.
Erkko: Biljardissa mie oon lyömätön. Kerran hävisin, mutta se oli pöydän vika.
Erkko: Tässä, vedä tää kossu, nii mie kerron salaisuuden.
Erkko: Salaisuus: Sepi ei oikeesti oo pieni. Muut vaan seisoo liian kaukana.
Sinä: Pelasiko Rami tässä eilen?
Erkko: Okei. Siulla on tikanheittäjän katse. Nyt mie puhun.
Erkko: Rami oli tässä eilen. Se hävisi miulle kolme kertaa putkeen. Taulu oli vinossa, mutta se hävisi silti.
Erkko: Se sano, että kirkko ei häviä koskaan. Mie sanoin, että tää ei oo kirkko. Se ei vastannu. Hyvä, että tuli sanottua.
```

**Jutustelu**

```
Erkko: Biljardi on matematiikkaa. Ja mie oon matemaatikko. Pallot vaan ei oo.
```

**Jutustelu**

```
Erkko: Mie oon iso, ku mie oon syöny kaikki ne pitsat. Jokainen oli sen arvonen.
```

**Jutustelu**

```
Erkko: Myö ollaan Pokkarin kans ku kaks isoa koiraa, jotka ei uskalla haukkua toisiaan.
```

**Jutustelu**

```
Erkko: Sepi on miun paras kaveri. Se ei muista sitä. Mie muistan molempien puolesta.
```

**Jutustelu**

```
Erkko: Mie oon miettiny maailman kokoa. Se on pienempi ku luulin. Tai sitte mie istun lähellä.
```

## Jorma (`jorma`)

**Ensimmäinen kohtaaminen**

```
Jorma: Mie pelaan korttia itteeni vastaan. Voitan aina. Häviän aina. Tasapeli on epätodennäköinen.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Jorma: Sekotus on tärkein vaihe.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Jorma: Pahus. Hävisin taas ittelleni.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Jorma: Mie nään miun ilmeestä, että miulla on kuningas.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Jorma: Hmm. Ässä.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Jorma: Hiljaa. Vastustaja miettii.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Jorma: Tää on sentään pelkkää urheilua.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Jorma: Kukaan ei huijaa, ku on yksin. Paitsi mie.
```

## Marketta (`marketta`)

**Ensimmäinen kohtaaminen**

```
Marketta: Mie käyn täällä joka päivä neljältä terapiassa. Pesonen ei vaan oo vielä hoksannu olevansa terapeutti.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Marketta: Pesonen, sie oot ihmisen paras ystävä.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Marketta: Tänään on ollu vaikee päivä. No ei oikeesti, mutta siltä tuntuu.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Marketta: Yks pieni vielä.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Marketta: Pesonen nyökkää aina oikeessa kohassa. Siitä mie maksan.
```

## Ridge (`ridge`)

**Ensimmäinen kohtaaminen**

```
Ridge: Mie ja Brooke, myö ollaan oltu yhessä kakskymmentä vuotta, ja...
Brooke: Yheksäntoista. Yks vuos oltiin erossa.
Ridge: Se oli viikonloppu, Brooke.
Brooke: Se TUNTU vuodelta, Ridge.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Ridge: Brooke, mie oon ollu tässä baarissa koko ikäni.
Brooke: Mie tiiän, Ridge. Ja sie oot yhä yhtä komee ku vuonna -94.
Ridge: Mutta ne kaks miestä eilen illalla... se pitempi pisti sormusrasian taskuun ja sano, ettei mikään voi mennä pieleen.
Brooke: Mie kuulin saman. Sydäntä särki. Pesonen, yks lisää.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Ridge: Mie näin siut eilen, Brooke. Sen toisen kanssa.
Brooke: Se oli pesukoneen korjaaja, Ridge.
Ridge: Ja korjasko se?
Brooke: Ei. Siinä se tragedia onkin.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Brooke: Kuka tuo on?
Ridge: Se on se bestman.
Brooke: Onko se siun veli?
Ridge: Kaikki ei oo miun veljiä, Brooke.
Brooke: Niin sie sanoit viimeksiki.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Ridge: Kato miuta silmiin ja sano, ettet syöny sitä viimestä lihapiirakkaa.
Brooke: Mie en voi, Ridge.
Ridge: Et voi kattoa vai et voi sanoa?
Brooke: Miulla on suu täynnä.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Brooke: Kerro sille, Ridge. Kerro se suntiosta.
Ridge: Se istu tuossa eilen ja...
Brooke: ...heilutti sormusrasiaa ja...
Ridge: ...mie olin kertomassa, Brooke.
Brooke: Sie kerrot aina liian hitaasti.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Brooke: Ridge. Meijän pitää puhua.
Ridge: Tiiän. Mie oon aina tienny.
Brooke: Maito on loppu.
Ridge: ...Kuinka kauan sie oot tienny?
Brooke: Aamusta asti.
```

**Ohi kulkiessa**

```
Ridge: Brooke. Mie en voi jatkaa näin.
```

**Ohi kulkiessa**

```
Ridge: Kakskymmentä vuotta, Brooke.
```

**Ohi kulkiessa**

```
Ridge: Kenen tuoppi tää on, Brooke?
```

## Brooke (`brooke`)

**Ensimmäinen kohtaaminen**

```
Brooke: Ridge. Meijän pitää puhua.
Ridge: Tiiän. Mie oon aina tienny.
Brooke: Maito on loppu.
Ridge: ...Kuinka kauan sie oot tienny?
Brooke: Aamusta asti.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Ridge: Kato miuta silmiin ja sano, ettet syöny sitä viimestä lihapiirakkaa.
Brooke: Mie en voi, Ridge.
Ridge: Et voi kattoa vai et voi sanoa?
Brooke: Miulla on suu täynnä.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Brooke: Kuka tuo on?
Ridge: Se on se bestman.
Brooke: Onko se siun veli?
Ridge: Kaikki ei oo miun veljiä, Brooke.
Brooke: Niin sie sanoit viimeksiki.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Ridge: Mie näin siut eilen, Brooke. Sen toisen kanssa.
Brooke: Se oli pesukoneen korjaaja, Ridge.
Ridge: Ja korjasko se?
Brooke: Ei. Siinä se tragedia onkin.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Brooke: Kerro sille, Ridge. Kerro se suntiosta.
Ridge: Se istu tuossa eilen ja...
Brooke: ...heilutti sormusrasiaa ja...
Ridge: ...mie olin kertomassa, Brooke.
Brooke: Sie kerrot aina liian hitaasti.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Ridge: Brooke, mie oon ollu tässä baarissa koko ikäni.
Brooke: Mie tiiän, Ridge. Ja sie oot yhä yhtä komee ku vuonna -94.
Ridge: Mutta ne kaks miestä eilen illalla... se pitempi pisti sormusrasian taskuun ja sano, ettei mikään voi mennä pieleen.
Brooke: Mie kuulin saman. Sydäntä särki. Pesonen, yks lisää.
```

**Ohi kulkiessa**

```
Brooke: Ridge. Katso miuta, ku mie lähen vessaan.
```

**Ohi kulkiessa**

```
Brooke: Yheksäntoista, Ridge.
```

**Ohi kulkiessa**

```
Brooke: Se oli miun tuoppi, Ridge.
```

## Veijo (`veijo`)

**Ensimmäinen kohtaaminen**

```
Veijo: Mie ootan biljardivuoroa. Erkko pelaa yksin. Se on pelannu samaa peliä kolme päivää. Mie ootan.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Veijo: Keppi on jo lämmin.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Veijo: Mie oon ylpee oottaja.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Veijo: Seuraava vuoro. Tai ylihuomenna.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Veijo: Erkko, sie et voi pelata mustalla ja valkosella.
```

## Aino (`aino`)

**Ensimmäinen kohtaaminen**

```
Aino: Mie oon kyläkirjailija. Kirjotan kirjaa kylän asukkaista. Sie oot luku seitsemän. "Se, joka ei muista." Hyvä nimi.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Aino: Tää menee kirjaan.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Aino: Luku kaheksan alkaa olla valmis.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Aino: Älä liiku, mie luonnostelen siuta.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Aino: Hmm. Hyvä repliikki. Kirjotan sen muistiin.
```

## Pirkko (`pirkko`)

**Ensimmäinen kohtaaminen**

```
Pirkko: Tervetuloa Wanhaan Koiraan. Täällä on oltu vuodesta 1993.
Pirkko: Kermakannu on tuossa. Älä juo sitä. Tai juo, mutta älä sano että mie sanoin.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Pirkko: Mitäs siulle? Kermakannu ei oo listalla.
```

**Jutustelu**

```
Pirkko: Matti? Ei ku... naapuri. Mie vaan vien sille piirakkaa. Ei se oo mitään. Ihan naapuriapua.
```

**Jutustelu**

```
Pirkko: Kerimäellä kaikki tietää kaiken. Älä kerro tätä kenellekään.
```

**Jutustelu**

```
Pirkko: Mie luen paljon. Kirjastosta. En mie palauta niitä. Kukaan ei oo kysyny.
```

**Jutustelu**

```
Pirkko: Aaro on istunu tuossa niin kauan, että se on kiinteistöverossa.
```

**Jutustelu**

```
Pirkko: Jos Rymy haukkuu, sie oot juonu tarpeeks. Jos sie haukut takasin, mie soitan taksin.
```

**Jutustelu**

```
Pirkko: Ootko nähny miehiä, jotka ossaa ostaa kukkia? En miekään.
```

## Viina-Aaro (`aaro`)

**Ensimmäinen kohtaaminen**

```
Viina-Aaro: Istu. Mie oon Wanhan Koiran muisti. Se vaan pätkii välillä.
Viina-Aaro: Esimerkiks koira on nimeltää Rymy. Se on täytetty. Se oli täytetty jo ennen ku se kuoli. Pitkä tarina.
Viina-Aaro: En mie maksa koskaan mitään. Mie oon paikka, en asiakas.
Sinä: Muistatko eilisen? Mie olin täällä suntio Ramin kanssa.
Viina-Aaro: Rami... joo, jotaki muistan. Muistaisin paremmin, jos miun kurkkua kostutettais. Ei oo pakko. Vaan tosi suositeltavaa.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Viina-Aaro: Istu. Mie kerron siulle kaiken uuestaan.
```

**Vihje: Hauen koko**

```
Viina-Aaro: No niin. Kurkku on kostea ja muisti toimii.
Viina-Aaro: Eilen illalla työ istuitte tossa, sie ja se suntio. Se näytti sormusrasiaa koko pubille.
Viina-Aaro: Mie löin vetoa, ettette saa sitä haukea pois museosta. Mie en koskaan häviä vetoja.
Viina-Aaro:   [VALINTA]
  ▸ Sinä: "Mikä hauki?"  (jää valikkoon)
    Viina-Aaro: Järvikalastusmuseon hauki. 1,3 metriä, täytetty vuonna 1983. Taisto rakastaa sitä enemmän ku ihmisiä.
  ▸ Sinä: "Ja sitten?"  (jatkaa eteenpäin)
    Viina-Aaro: Suntio sano "helppo nakki" ja löi sormusrasian pöytään panokseks. Vihkisormukset! Mie sanoin, että pie ne. Sitte työ lähitte.
    Viina-Aaro: En mie tienny, että työ oikeesti tekisitte sen. Se on koko illan huolestuttavin asia.
```

**Kun kaikki vihjeet on löydetty**

```
Viina-Aaro: Istu. Mie oon Wanhan Koiran muisti. Se vaan pätkii välillä.
Viina-Aaro: Esimerkiks koira on nimeltää Rymy. Se on täytetty. Se oli täytetty jo ennen ku se kuoli. Pitkä tarina.
Viina-Aaro: En mie maksa koskaan mitään. Mie oon paikka, en asiakas.
```

**Tehtävä paketti = 1**

```
Sinä: Muistatko eilisen? Mie olin täällä suntio Ramin kanssa.
Viina-Aaro: Rami... joo, jotaki muistan. Muistaisin paremmin, jos miun kurkkua kostutettais. Ei oo pakko. Vaan tosi suositeltavaa.
```

**Tehtävä murha = 1**

```
Viina-Aaro: Istu. Mie oon Wanhan Koiran muisti. Se vaan pätkii välillä.
Viina-Aaro: Esimerkiks koira on nimeltää Rymy. Se on täytetty. Se oli täytetty jo ennen ku se kuoli. Pitkä tarina.
Viina-Aaro: En mie maksa koskaan mitään. Mie oon paikka, en asiakas.
Sinä: Muistatko eilisen? Mie olin täällä suntio Ramin kanssa.
Viina-Aaro: Rami... joo, jotaki muistan. Muistaisin paremmin, jos miun kurkkua kostutettais. Ei oo pakko. Vaan tosi suositeltavaa.
Sinä: Tiiätkö sie, kuka on purru museon haukea?
Viina-Aaro: Mie tiiän kaiken. Hauki täytettiin vuonna 1983. Ja ne hampaanjäljet on suoraan Taiston leuasta.
(kertoja): Todistajia: 2/2.
```

**Jutustelu**

```
Viina-Aaro: Kysy mitä vaan Wanhasta Koirasta. Ei, älä kysy. Mie kerron kuitenki.
```

**Jutustelu**

```
Viina-Aaro: Wanha Koira rakennettiin 1923. Tai 1932. Mie olin paikalla. Tai sitte luin siitä kyltistä.
```

**Jutustelu**

```
Viina-Aaro: Kermakannu tuli remontissa 1971. Sen suunnitteli arkkitehti, joka ei käyny täällä koskaan.
```

**Jutustelu**

```
Viina-Aaro: Koira on elävä. Tai täytetty. Mie en oo varma, eikä oo koirakaan.
```

**Jutustelu**

```
Viina-Aaro: Kellarissa on kuulemma aarre. Siellä on perunoita. Mutta ne on tosi vanhoja.
```

**Jutustelu**

```
Viina-Aaro: Mie oon käyny täällä joka päivä viistoista vuotta. Kotona luullaan, että mie oon töissä.
```

**Jutustelu**

```
Viina-Aaro: Pesonen on kilpailija. En mie sano siitä enempää. Sillä on jukeboksi.
```

## Toivo (`toivo`)

**Ensimmäinen kohtaaminen**

```
Toivo: Mie oon koiran vartija. Koira on täytetty. Se ei karkaa. Mutta mie vartioin silti, ihan varmuuden vuoksi.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Toivo: Kermakannu, kiitos. Ei, vitsi. Pieni kuppi.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Toivo: Kerran se haukku. Tai sitte se olin mie.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Toivo: Hyvä poika. Ei, ei sie. Koira.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Toivo: Paikka, Rymy. Hyvä.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Toivo: Rymy ei syö mitään. Siks se on nii pitkäikänen.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Toivo: Se on pysyny paikallaan koko päivän. Hyvä.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Toivo: Älä silitä vastakarvaan.
```

## Hilkka (`hilkka`)

**Ensimmäinen kohtaaminen**

```
Hilkka: Mie tulen tänne joka pyhä. En juomaan. Kuuntelemaan. Täällä kuulee kaiken ennen ku se on tapahtunu.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Hilkka: Hyvä juoru ei vanhene.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Hilkka: Hiljaa. Kuuntelen.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Hilkka: Se Pokkarin kasetti... no, ei mitään.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Hilkka: Kerro sitte ku jotain oikeesti tapahtuu.
```

## Osmo (`osmo`)

**Ensimmäinen kohtaaminen**

```
Osmo: Istun tässä ku tuolit on ilmasia. Kaljasta pitäis heittää MobilePay, nii mie vaan istun.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Osmo: Ei kukaan nouse ylös ilman syytä.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Osmo: Joku pyöräilee ulkona. Häiritsevää.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Osmo: Tää on paras kohta. Mie oon kokeillu muutki.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Osmo: Tää tuoli ei petä.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Osmo: Seisominen on nuorten hommaa.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Osmo: Istua on hienoa.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Osmo: Mie nousin viimeks tiistaina.
```

## Hillan mummo (`mummo`)

**Ensimmäinen kohtaaminen**

```
Hillan mummo: Päivää. Mie tulin kuudelta, että saan hyvän paikan. Kolmetuhatta paikkaa. Tää on hyvä.
Hillan mummo: Sie oot se bestman. Mie sanoin Hillalle, että ota joku muu.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Hillan mummo: Miulla on eväät. Häät voi mennä vaikka yöhön.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Hillan mummo: Mie istun tässä, kunnes joku vihitään.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Hillan mummo: Onko tää vitsi? Saa sanoa. Mie osaan nauraa.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Hillan mummo: Bestman on se, jolla on sormukset. Niin se on aina ollu. Niin se on nytki. Eikö?
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Hillan mummo: Mie ehotin Nakkikioskia. Siellä on katos.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Hillan mummo: Omissa häissä mie en myöhästyny.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Hillan mummo: Piirakkaa? En anna. Häihin.
```

## Ijäs (`ijas`)

**Ensimmäinen kohtaaminen**

```
Ijäs: Olen tämän koulun rehtori. Kalju, iso ja kiinnostunut kurinpidosta.
Ijäs: Koulu on tänään kiinni. Miksi olet täällä? Mene pois. Ja älä mene Ilpon varastoon.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Ijäs: Koulu on yhä kiinni, ja sinä olet yhä täällä. Tämä ei voi jatkua.
```

**Jutustelu**

```
Ijäs: Rehtori ei ole koskaan väärässä. Rehtori on joskus eri mieltä todellisuuden kanssa.
```

**Jutustelu**

```
Ijäs: Koulun menestys on mitattavissa. Mittari on rikki, mutta menestys on mitattavissa.
```

**Jutustelu**

```
Ijäs: Ilpo on tärkein työntekijämme. Älä kerro hänelle. Hän vaatisi uuden mopin.
```

**Jutustelu**

```
Ijäs: Minä olen johtanut tätä koulua 18 vuotta. Minulla on vain yksi hius. Sen nimi on Pertti.
```

**Jutustelu**

```
Ijäs: Pokkari oli ennen oppilaani. Nyt hän on... no. Hän on iso.
```

**Jutustelu**

```
Ijäs: Opetussuunnitelma on selvä. Matematiikka, suomi, ja kaikki muu on Ilpon asia.
```

## Taisto (`taisto`)

**Ensimmäinen kohtaaminen**

```
Taisto: Tervetuloa Järvikalastusmuseoon. Meillä on 31 kalalajia, joista neljä on elossa. Kolme ehkä.
Taisto: Ylpeytemme on hauki. 1,3 metriä, pyydetty 1983. Se ei ole juuri nyt paikalla. Se on... huollossa. Älkäämme puhuko siitä.
Taisto: Älä koske akvaarioon. Siellä asuu yksi kala. Se tietää asioita.
Sinä: Mihin se museon hauki joutu?
Taisto: Siitä en puhu vielä. Kysele ensin kylällä ja tule sitten takaisin.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Taisto: Minulla on ongelma. Hauen jalustalle jäi pala pyrstöä, ja siinä on hampaanjälkiä. Joku on purrut haukea yöllä, ennen kuin se vietiin.
Taisto: En voi lainata veneeni tulppaa ennen kuin tämä on selvitetty. Kysy kylällä Tuulalta, Maunolta ja Viina-Aarolta. Kaksi todistajaa riittää.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Taisto: Todistajia on 0/2. Kysy Tuulalta, Maunolta ja Aarolta, kuka puri haukea. Minua ei tarvitse epäillä.
```

**Vihje: Taiston vene**

```
Taisto: Airot otti Pokkari talteen. Hän ei anna niitä ilman syytä.
Taisto: Tulppa... se liittyy hauen pyrstöön. Selvitä, kuka haukea on purrut.
Taisto: Tervan saa Kostilta, kalakauppiaalta. Opan Saab on osa sitä kauppaa.
Taisto: Sitten vain laiturin päähän korjaamaan. Puuttuu: airot, tulppa, terva.
Sinä: Mihin se museon hauki joutu?
Taisto: Voi herran jestas! Sinä tulit juuri oikeaan aikaan. Minulla on vihdoin joku, jolle kertoa.
Taisto: Aamulla huomasin, että museon hauki on poissa. Jalustalla oli pyyhkeestä revitty lappu: "Lainassa. R."
Taisto: Ja minun soutuveneeni oli poissa laiturilta. Sumun seasta näin, kun joku souti Nuotiosaarta kohti, hauki kainalossa. Se on se pieni saari lahdella, jossa on vanha kalastajien nuotiopaikka.
Taisto: Toinen veneeni on uponnut laiturin päähän jo kymmenen vuotta sitten. Sen saisi kuntoon, jos olisi airot, tulppa reikään ja terva saumoihin.
Taisto: Airot otti Pokkari talteen, Häykkä kertoi sen minulle. Tervaa kalakauppias Kosti lupaili, mutta hän ei anna sitä ennen kuin Opan Saab-riita on selvitetty. Ja tulppa on hukassa. Siitä myöhemmin.
```

**Kun kaikki vihjeet on löydetty**

```
Taisto: Tervetuloa Järvikalastusmuseoon. Meillä on 31 kalalajia, joista neljä on elossa. Kolme ehkä.
Taisto: Ylpeytemme on hauki. 1,3 metriä, pyydetty 1983. Se ei ole juuri nyt paikalla. Se on... huollossa. Älkäämme puhuko siitä.
Taisto: Älä koske akvaarioon. Siellä asuu yksi kala. Se tietää asioita.
```

**Tehtävä murha = 1**

```
Sinä: Taisto. Todistajat näkivät sinut pyjamassa ja haarukan kanssa. Hauen jäljet ovat sinun leuastasi.
Taisto: ...
Taisto: Minä olen unissakävelijä. Heräsin aamulla ja suussa oli kuivaa haukea. En voi kertoa tätä kenellekään.
Taisto: Tässä on veneen tulppa. Unohda, mitä sait selville. Ja jos löydät hauen ja sen miehen Nuotiosaaresta, tuo molemmat takaisin.
```

**Tehtävä murha = 1**

```
Taisto: Jos kuulet kalan puhuvan, lopeta juominen. Tai kysy siltä, missä hauki on.
```

**Liian selvänä (alle 0,5 ‰)**

```
Taisto: Tervetuloa Järvikalastusmuseoon. Meillä on 31 kalalajia, joista neljä on elossa. Kolme ehkä.
Taisto: Ylpeytemme on hauki. 1,3 metriä, pyydetty 1983. Se ei ole juuri nyt paikalla. Se on... huollossa. Älkäämme puhuko siitä.
Taisto: Älä koske akvaarioon. Siellä asuu yksi kala. Se tietää asioita.
Sinä: Mihin se museon hauki joutu?
Taisto: Voi herran jestas! Sinä tulit juuri oikeaan aikaan. Minulla on vihdoin joku, jolle kertoa.
Taisto: Aamulla huomasin, että museon hauki on poissa. Jalustalla oli pyyhkeestä revitty lappu: "Lainassa. R."
Taisto: Ja minun soutuveneeni oli poissa laiturilta. Sumun seasta näin, kun joku souti Nuotiosaarta kohti, hauki kainalossa. Se on se pieni saari lahdella, jossa on vanha kalastajien nuotiopaikka.
Taisto: Toinen veneeni on uponnut laiturin päähän jo kymmenen vuotta sitten. Sen saisi kuntoon, jos olisi airot, tulppa reikään ja terva saumoihin.
Taisto: Airot otti Pokkari talteen, Häykkä kertoi sen minulle. Tervaa kalakauppias Kosti lupaili, mutta hän ei anna sitä ennen kuin Opan Saab-riita on selvitetty. Ja tulppa on hukassa. Siitä myöhemmin.
```

**Jutustelu**

```
Taisto: Hauki on 1,3 metriä. Se on suurin koskaan pyydetty. Se oli myös ainoa.
```

**Jutustelu**

```
Taisto: Minä olen kalastaja. Olen kertonut siitä kaikille. Kukaan ei ole kysynyt.
```

**Jutustelu**

```
Taisto: Järvi on elämän lähde. Se on myös paikka, johon minä pudotan kaiken.
```

**Jutustelu**

```
Taisto: Vesi on joko matalalla tai korkealla. Se on minun filosofiani.
```

**Jutustelu**

```
Taisto: Nukun nykyään huonosti. Herään väsyneenä ja jalat märkinä. Se johtunee ilmastosta.
```

## Sirkka (`sirkka`)

**Ensimmäinen kohtaaminen**

```
Sirkka: Päivää ja tervetuloa Sairasen kauppaan. Perustettu 1974. Tavaraa on, ja ku ei oo, tilataan ja odotetaan.
Sirkka: Maksu MobilePayllä, heitä vaan. Ota hyllystä, mitä tarttet. Mie katon, ettet ota enempää.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Sirkka: Päivää. Tai iltaa. Ostamaanko vai kattomaan, miten kallista kaikki on?
```

**Jutustelu**

```
Sirkka: Sairasen kaupassa on kaikkea. Paitsi sitä, mitä sie haet.
```

**Jutustelu**

```
Sirkka: Vesi on hyllyssä, ja samaa vettä tulee hanasta. En mie neuvo. Mie vaan myyn.
```

**Jutustelu**

```
Sirkka: Mie oon ollu tässä kassalla 19 vuotta. Mie tunnen jokaisen kylän ostoskorin. Siun kori on surullinen.
```

**Jutustelu**

```
Sirkka: Pesonen ostaa joka aamu tupakkaa. Ei se polta. Se vaan ostaa.
```

**Jutustelu**

```
Sirkka: Ihmiset ostaa olutta ku leipää. Ja leipää ku se ois jotain erikoista.
```

**Jutustelu**

```
Sirkka: Tavaraa on, ja ku ei oo, nii ei sitä kukaan ossaa kaivatakaan. Paitsi sie. Sie ossaat kaivata kaikkea, mikä ei oo hyllyssä.
```

**Jutustelu**

```
Sirkka: Älä juo sitä tässä. Tai juo, mutta älä kato miuta silmiin.
```

## Mauno (`mauno`)

**Ensimmäinen kohtaaminen**

```
Mauno: Päivää. Mie oon poliisimestari. Tai ainoo poliisi, joka asemalla on. Jari on kentällä.
Mauno: Täällä ei tapahu mitään. Viimeks vuonna -97 ku Pokkari lauloi karaokessa.
Mauno: Jos ajat humalassa, Jari ottaa siut kiinni. Jos ajat tosi humalassa, Jari ei ota, mutta mie otan.
Sinä: Onko Ramista kuulunu mitään?
Mauno: Rami? Suntio? Ei oo ilmoitettu kadonneeks. Eikä oo tarvinnukkaan.
Mauno: Mie sanoin Jarille: jos Rami ilmestyy, ilmota. Jari sano: kuka Rami? Mie sanoin: just se.
Mauno: Mutta jos näet Pokkarin ensin, juokse. Se on poliisin neuvo.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Sinä: Tiiätkö sie, kuka on purru museon haukea?
Mauno: Näin yöllä miehen pyjamassa kävelemässä museolle. Silmät kiinni, haarukka kädessä. Poliisi ei puutu unissakävelyyn.
(kertoja): Todistajia: 1/2.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Mauno: Täällä on rauhallista. Se on miun ansiota. Mie en tee mitään, ja se toimii.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Mauno: Jos Häykkä kysyy, en mie oo nähny mitään.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Mauno: Putka on tyhjä. Haluutko vuokrata?
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Mauno: Kahvia? Ei oo. Jari joi sen.
```

**Vihje: Poliisi ei tiedä**

```
Sinä: Onko Ramista kuulunu mitään?
Mauno: Rami? Suntio? Ei oo ilmoitettu kadonneeks. Eikä oo tarvinnukkaan.
Mauno: Mie sanoin Jarille: jos Rami ilmestyy, ilmota. Jari sano: kuka Rami? Mie sanoin: just se.
Mauno: Mutta jos näet Pokkarin ensin, juokse. Se on poliisin neuvo.
```

**Kun kaikki vihjeet on löydetty**

```
Mauno: Päivää. Mie oon poliisimestari. Tai ainoo poliisi, joka asemalla on. Jari on kentällä.
Mauno: Täällä ei tapahu mitään. Viimeks vuonna -97 ku Pokkari lauloi karaokessa.
Mauno: Jos ajat humalassa, Jari ottaa siut kiinni. Jos ajat tosi humalassa, Jari ei ota, mutta mie otan.
Sinä: Tiiätkö sie, kuka on purru museon haukea?
Mauno: Näin yöllä miehen pyjamassa kävelemässä museolle. Silmät kiinni, haarukka kädessä. Poliisi ei puutu unissakävelyyn.
(kertoja): Todistajia: 1/2.
```

**Tehtävä paketti = 1**

```
Mauno: Päivää. Mie oon poliisimestari. Tai ainoo poliisi, joka asemalla on. Jari on kentällä.
Mauno: Täällä ei tapahu mitään. Viimeks vuonna -97 ku Pokkari lauloi karaokessa.
Mauno: Jos ajat humalassa, Jari ottaa siut kiinni. Jos ajat tosi humalassa, Jari ei ota, mutta mie otan.
Sinä: Onko Ramista kuulunu mitään?
Mauno: Rami? Suntio? Ei oo ilmoitettu kadonneeks. Eikä oo tarvinnukkaan.
Mauno: Mie sanoin Jarille: jos Rami ilmestyy, ilmota. Jari sano: kuka Rami? Mie sanoin: just se.
Mauno: Mutta jos näet Pokkarin ensin, juokse. Se on poliisin neuvo.
Sinä: Tiiätkö sie, kuka on purru museon haukea?
Mauno: Näin yöllä miehen pyjamassa kävelemässä museolle. Silmät kiinni, haarukka kädessä. Poliisi ei puutu unissakävelyyn.
(kertoja): Todistajia: 1/2.
```

**Jutustelu**

```
Mauno: Kerran joku ilmotti varastetun pyörän. Se oli pihassa. Lukossa. Ilmottajan avaimella.
```

**Jutustelu**

```
Mauno: Se karaokeilta -97... Se oli miun uran suurin tutkinta. Se ei edenny.
```

**Jutustelu**

```
Mauno: Jari on innokas. Niin mieki olin, ennen. Sitte tuli keskiviikko.
```

**Jutustelu**

```
Mauno: Kahvinkeitin on virkaiältään vanhempi ku Jari. Ja luotettavampi.
```

**Jutustelu**

```
Mauno: Putka on meijän ylpeys. Siellä on televisio, mutta sitä ei saa kattoa.
```

## Helmi (`helmi`)

**Ensimmäinen kohtaaminen**

```
Helmi: Terveyskeskus, päivää. Olen ollut täällä kolmekymmentä vuotta. Samassa vuorossa.
Helmi: Meille tullaan kolmella tavalla: jalan, ambulanssilla tai mopolla seinän läpi. Viimeinen on suosituin.
Helmi: Jos ajat liian lujaa ja osut johonkin, kukaan ei kysy sinulta mitään. Sinut vain tuodaan tänne. Lasku tulee perässä.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Helmi: Ei, pitsaa me ei anneta. Mutta jos kaadut kunnolla, saat kahvia. Se on melkein sama asia.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Helmi: Kaikki paikat on varattu. Paitsi sänky kolme. Se on varattu sinulle, koska tulet kuitenkin takaisin.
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

**Jutustelu**

```
Helmi: Mopolla seinään. Kolme kertaa kuukaudessa. Se on tilasto, jota ei ole vielä uskallettu julkaista.
```

**Jutustelu**

```
Helmi: Pyörätuoli on tuossa. Se on ollut siinä niin kauan, että se näkyy rakennuspiirustuksissa.
```

**Jutustelu**

```
Helmi: Hoitajan työ on olla rauhallinen. Siksi en katso ikkunasta, kun mopo menee ohi.
```

**Jutustelu**

```
Helmi: Verenpaine, kuume, humala. Kaikki mitataan samalla laitteella. Se on aina oikeassa.
```

**Jutustelu**

```
Helmi: Jos tuntuu pahalta, tule käymään. Jos tuntuu hyvältä, mene pois. Näin tämä toimii.
```

## Irmeli (`irmeli`)

**Ensimmäinen kohtaaminen**

```
Irmeli: Tervetuloa Marinoon. Sirkan kauppa on seinän takana, mutta tunnelma on tällä puolella.
Irmeli: Ramia en oo nähny. Kysy Kerihovista, siellä ne aina alottaa.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Irmeli: Pöytä on vapaa. Kaikki on.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Irmeli: Ku Sirkka pudottaa purkin, niin meillä tärisee lasit.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Irmeli: Sinappi on loppu. Koko kylästä. Mie en kysy, miksi.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Irmeli: Sirkka! Hiljempaa!
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Irmeli: Se on uunissa!
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Irmeli: Kerihovissa on tikkataulu. Meillä on servetit.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Irmeli: Täällä ei tapella. Täällä ollaan hiljaa vihasia.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Irmeli: Kaupan puolella sie maksat kaljasta. Täällä sie maksat tuolista.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Irmeli: Päivän pitsa on sama ku eilen. Kirjaimellisesti.
```

## Esineet ja paikat (pelaaja puhuu itsekseen)

### wc

```
Sinä: Vessanpytyn takana on tyhjä pizzalaatikko, ja laatikossa lukee "Rami + minä, ei kerrota Pokkarille". Muuta siinä ei lue.
```

### peili

```
Sinä: Peilistä tuijottaa takaisin jotain, mikä muistuttaa etäisesti sinua. Hampaissa on nakin kääre.
```

### poyta

```
Sinä: Pöydällä on tyhjä pizzalaatikko, yksi olut ja lappu omalla käsialallasi: "BESTMAN: ÄLÄ UNOHDA MITÄÄN." Alla on eri kynällä: "RAMI. SORMUKSET."
Sinä: Lappu on kuin muistilista, jota kirjoittaja ei itse uskonut.
```

### sanky

```
Sinä: Pukukopin laveri. Et ole väsynyt etkä humalassa. Ei nyt.
```

### patja

```
Sinä: Katsomon alla. Et ole väsynyt etkä humalassa. Ei nyt.
```

### jaakaappi

```
Sinä: Avaat pukukopin jääkaapin. Sisällä on ketsuppia, kolme kananmunaa, sipulinpuolikas ja... ovenkahva.
Sinä: Ovenkahva. Jääkaapissa. Voirasian vieressä. Mitä helvettiä täällä on tapahtunut?
Sinä: Myös yksi olut kaapin ovessa. Otat sen. Se on aamu, ja olet itsekin vain ihminen.
```

### kaappi

```
Sinä: Ramin kaappi. Muissa on munalukko, Ramilla elektroninen numerolukko ja nelinumeroinen koodi.
Sinä: Ovessa on tarra Ramin käsialalla: "Koodi = se vuosi, jolloin lempikauppani perustettiin. Älä unohda."
Sinä: Mikä se kauppa oli, ja mikä vuosi?
```

### penkki

```
Sinä: Sata kiloa. Otat otteen, hengität ja työnnät.
Sinä: Tanko ei liiku. Otsasuoni liikkuu. Päätät, että tämä oli lämmittely.
```

### kori

```
Sinä: Heität pallon selkä koriin päin.
Sinä: Se menee sisään. Kukaan ei nähnyt. Tietenkään.
```

```
Sinä: Heität. Pallo käy renkaassa, puolapuissa ja omassa otsassasi, tässä järjestyksessä.
```

### pajatso

```
Sinä: Pajatso. Lapussa lukee: "Vain markkoja." Sen alla toisella käsialalla: "Eikä nappeja, Aaro."
```

### ovi

```
Sinä: Ulko-ovessa on reikä, jossa kahvan pitäisi olla. Katso jääkaapista tai lavuaarista.
```

### jukebox

```
Sinä: Jukeboksi. Maksu MobilePayllä. Tämäkään ei tarkista.
```

### kermakannu

```
Sinä: Kermakannu. Sisällä jotain valkoista ja viileää.
Sinä: Maistat. Se on kermaa. Tai jotain kermaa muistuttavaa. Vatsa kiittää, silmät eivät.
```

### dog

```
Sinä: Koiran kaulassa roikkuu kyltti: "ÄLÄ ANNA KALJAA". Joku on antanut. Sen kuonossa on vaahtoa.
```

```
Sinä: Wanha koira. Täytetty vuonna 1987. Se oli pubin ensimmäinen asiakas.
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
Sinä: Jalusta. Kyltissä lukee: "KERIMÄEN YLPEYS. Hauki, 1,3 m, 1983." Haukea ei ole.
Sinä: Kyltin viereen on teipattu lappu siistillä käsialalla: "Huollossa. T." Jalustalla on pyyhkeen nukkaa.
```

### hylly_olut

```
Sinä: Olut. Hylly on puoliksi tyhjä. Joku kävi aiemmin. Se olit sinä, ehkä.
Sinä: Heität MobilePayn kassalle ja otat ostoksen mukaan. Sirkka katsoo puhelintaan. Ei tullut. Hän ei sano mitään.
```

```
Sinä: Olut. Hylly on puoliksi tyhjä. Joku kävi aiemmin. Se olit sinä, ehkä.
Sinä: Sirkka katsoo ensin puhelinta ja sitten sinua. Kumpikaan ei ole maksanut.
```

```
Sinä: Olut. Hylly on puoliksi tyhjä. Joku kävi aiemmin. Se olit sinä, ehkä.
Sinä: Heität taas MobilePayn. Puhelin ei piippaa. Sirkka huokaisee, mutta nyökkää.
```

### hylly_vesi

```
Sinä: Vesi. Kerimäellä sitä tulee myös hanasta, mutta tämä on pullossa. Se on hienompaa.
Sinä: Heität MobilePayn kassalle ja otat ostoksen mukaan. Sirkka katsoo puhelintaan. Ei tullut. Hän ei sano mitään.
```

```
Sinä: Vesi. Kerimäellä sitä tulee myös hanasta, mutta tämä on pullossa. Se on hienompaa.
Sinä: Sirkka katsoo ensin puhelinta ja sitten sinua. Kumpikaan ei ole maksanut.
```

```
Sinä: Vesi. Kerimäellä sitä tulee myös hanasta, mutta tämä on pullossa. Se on hienompaa.
Sinä: Heität taas MobilePayn. Puhelin ei piippaa. Sirkka huokaisee, mutta nyökkää.
```

### hylly_kahvi

```
Sinä: Kahvi. Pannukahvia termoksessa. Sirkka keitti sen viime viikolla.
Sinä: Heität MobilePayn kassalle ja otat ostoksen mukaan. Sirkka katsoo puhelintaan. Ei tullut. Hän ei sano mitään.
```

```
Sinä: Kahvi. Pannukahvia termoksessa. Sirkka keitti sen viime viikolla.
Sinä: Sirkka katsoo ensin puhelinta ja sitten sinua. Kumpikaan ei ole maksanut.
```

```
Sinä: Kahvi. Pannukahvia termoksessa. Sirkka keitti sen viime viikolla.
Sinä: Heität taas MobilePayn. Puhelin ei piippaa. Sirkka huokaisee, mutta nyökkää.
```

### hylly_lonkero

```
Sinä: Lonkero. Maistuu limsalta, mutta potkii kuin muuli. Tiedät sen jo.
Sinä: Heität MobilePayn kassalle ja otat ostoksen mukaan. Sirkka katsoo puhelintaan. Ei tullut. Hän ei sano mitään.
```

```
Sinä: Lonkero. Maistuu limsalta, mutta potkii kuin muuli. Tiedät sen jo.
Sinä: Sirkka katsoo ensin puhelinta ja sitten sinua. Kumpikaan ei ole maksanut.
```

```
Sinä: Lonkero. Maistuu limsalta, mutta potkii kuin muuli. Tiedät sen jo.
Sinä: Heität taas MobilePayn. Puhelin ei piippaa. Sirkka huokaisee, mutta nyökkää.
```

### hylly_lehti

```
Sinä: Lehtiteline. Puruvesi on ainoa lehti, jota kylällä painetaan. Se on myös ainoa, jota luetaan.
Sinä: Heität MobilePayn kassalle ja otat ostoksen mukaan. Sirkka katsoo puhelintaan. Ei tullut. Hän ei sano mitään.
```

```
Sinä: Lehtiteline. Puruvesi on ainoa lehti, jota kylällä painetaan. Se on myös ainoa, jota luetaan.
Sinä: Sirkka katsoo ensin puhelinta ja sitten sinua. Kumpikaan ei ole maksanut.
```

```
Sinä: Lehtiteline. Puruvesi on ainoa lehti, jota kylällä painetaan. Se on myös ainoa, jota luetaan.
Sinä: Heität taas MobilePayn. Puhelin ei piippaa. Sirkka huokaisee, mutta nyökkää.
```

### hylly_mato

```
Sinä: Matopurkki: "Elävää syöttiä. Kohtuullisen elävää."
Sinä: Heität MobilePayn kassalle ja otat ostoksen mukaan. Sirkka katsoo puhelintaan. Ei tullut. Hän ei sano mitään.
```

```
Sinä: Matopurkki: "Elävää syöttiä. Kohtuullisen elävää."
Sinä: Sirkka katsoo ensin puhelinta ja sitten sinua. Kumpikaan ei ole maksanut.
```

```
Sinä: Matopurkki: "Elävää syöttiä. Kohtuullisen elävää."
Sinä: Heität taas MobilePayn. Puhelin ei piippaa. Sirkka huokaisee, mutta nyökkää.
```

### hylly_nakki

```
Sinä: Kuumatiski. Nakkeja on aina. Se on kylän vakaa perusta.
Sinä: Heität MobilePayn kassalle ja otat ostoksen mukaan. Sirkka katsoo puhelintaan. Ei tullut. Hän ei sano mitään.
```

```
Sinä: Kuumatiski. Nakkeja on aina. Se on kylän vakaa perusta.
Sinä: Sirkka katsoo ensin puhelinta ja sitten sinua. Kumpikaan ei ole maksanut.
```

```
Sinä: Kuumatiski. Nakkeja on aina. Se on kylän vakaa perusta.
Sinä: Heität taas MobilePayn. Puhelin ei piippaa. Sirkka huokaisee, mutta nyökkää.
```

### hylly_kossu

```
Sinä: Kossu. Pullo on pienempi kuin se tuntuu. Sen vaikutus on isompi.
Sinä: Heität MobilePayn kassalle ja otat ostoksen mukaan. Sirkka katsoo puhelintaan. Ei tullut. Hän ei sano mitään.
```

```
Sinä: Kossu. Pullo on pienempi kuin se tuntuu. Sen vaikutus on isompi.
Sinä: Sirkka katsoo ensin puhelinta ja sitten sinua. Kumpikaan ei ole maksanut.
```

```
Sinä: Kossu. Pullo on pienempi kuin se tuntuu. Sen vaikutus on isompi.
Sinä: Heität taas MobilePayn. Puhelin ei piippaa. Sirkka huokaisee, mutta nyökkää.
```

### vaaka

```
Sinä: Vaaka. Astut päälle. Se näyttää: "ERROR". Astut pois. Se näyttää: "Kiitos".
Helmi: Älä välitä siitä. Se on aina ollut tuollainen. Samoin kuin lääkäri.
```

### ilmoitustaulu

```
Sinä: Etsintäkuulutettu: suntio Rami. Viimeksi nähty Kerihovissa bestmanin seurassa.
Sinä: Palkkio: häät alkavat ja hääväki on tyytyväinen. Alla Maunon käsialalla: "Ei virallinen."
```

### tikat

```
Erkko: Tikkaa? Panoksena on siun ylpeys. Jos saat yli 60, mie tarjoan yhen oluen. Yli 100, kaks.
Sinä: Kolme tikkaa. Tähtäin heiluu sitä enemmän, mitä enemmän olet juonut. Heitä painamalla E.
```

### sauna

```
Sinä: Pukukopin sauna. Kiuas on valmiiksi lämmin. Se on aina lämmin. Reijo lämmittää sitä myös kesällä, periaatteesta.
Reijo: Käy vaan. Mie istun jo täällä. Ei, älä katso. Löylyä!
Sinä: Istutte hiljaa. Reijo heittää vettä kiukaalle ja sanoo "tää on se oikea". Aikaa kuluu. Paljon aikaa.
Reijo: Paras selvittäjä on sauna. Toiseks paras on toinen sauna.
```

## Prologi (Kerihovi)

```
Pesonen: Tiski on auki. Niinku aina.
Pokkari: (ovelta, ei kysytty) Sisällä saa olla, jos pysyy pystyssä.
Sinä: Rami, pie sie nää sormukset. Mie hukkaan ne kuitenki.
Rami: Sie oot bestman. Eikö ne oo niinku siun ainoo homma?
Sinä: Just siks.
Rami: No anna tänne. Suntion taskusta ei oo ikinä hukkunu mitään. Ei nää ikinä huku.
Rami: Huomenna on häät. Siks mie juon vaan tän yhen.
Rami: Kauheen hyvä ilta. Mitäs sie ajattelit?  [VALINTA]
  ▸ Sinä: "Yks vielä?"  (jää valikkoon)
    Rami: Yks on aina hyvä idea. Varsinki ennen häitä.
    Pesonen: Mie kirjaan sen piikkiin.
  ▸ Sinä: "Mitäs jos käydään vielä kattomassa se museon hauki?"  (jatkaa eteenpäin)
    Rami: ...Okei. Mutta vaan pikaisesti.
    Pokkari: (takaa) Älkää tehkö mitään tyhmää.
    (kertoja): Jukeboksista soi Savonlinnan sumussa. Valot alkavat sumeta.
```

## Yö (kellonaika ja muistikuva mustalla ruudulla)

```
21.10: Vielä yhdet.
21.10: Rami laulaa mukana. Kukaan ei pyytänyt.
23.40: Vielä yhdet. Jossain muualla.
23.40: Joku lyö vetoa. Joku sanoo: "Helppo nakki."
02.15: Jokin painaa. Se on liukas. Et päästä irti.
02.15: "Hys", sanoo joku. Sinä hihität.
04.40: Kylmä. Märkä. Joku nauraa. Ehkä sinä.
04.40: Sumua joka puolella. Jonkun piti hakea sinappia.
10.00: Hana tippuu.
```

## Alkuteksti

```
Sinä: Ugh. Laatta on kylmää ja niskassa on lattiakaivon kuva. Olet alasti suihkun lattialla.
Sinä: Tämä on kaukalon pukukoppi. Täällä ei ole ketään muuta. Pöydällä lojuu tuore Puruvesi-lehti.
Puruvesi: KRIISI KERIMÄELLÄ! Suntio Rami kateissa. Maailman suurin puukirkko on auki, mutta häitä ei kuulu!
Sinä: ...Ei helvetti. Mie oon bestman. Ja sormukset on Ramilla.
Sinä: Pitää ettiä Rami. Mutta ensin vaatteet: kengät, housut ja paita. Sitten ulos.
```

## Yhteiset reaktiot pelaajan tilaan

**naked**

```
Joku: Missä siun vaatteet on? Ei, älä kerro. En mie halua tietää.
```

**naked**

```
Joku: Sie oot alasti. Tiesitkö? Joku on varmaan jo sanonu.
```

**naked**

```
Joku: Mie katon nyt toisaalle. Kovasti.
```

**naked**

```
Joku: Siulla on hanan kuva niskassa. Nykyään se on kai muotia.
```

**half**

```
Joku: Siulta puuttuu vielä jotain päältä. Tai alta. Mie en laske.
```

**half**

```
Joku: Puoliks puettu. Se on vähän ku puoliks tyhjä lasi, mutta nolompi.
```

**drunk**

```
Joku: Sie heilut. Tai kylä heiluu. Ei sillä oo väliä, istu.
```

**drunk**

```
Joku: Sie haiset ku koko kyläkaupan alkoholiosasto.
```

**drunk**

```
Joku: En mie tunne siuta, mutta sie näytät siltä, että haluat halata. Ei.
```

**drunk**

```
Joku: Ota vettä. Tai istu. Tai molemmat. Mieluummin kauempana.
```

**tipsy**

```
Joku: Onko siulla jo se hymy? Se, mikä tulee kolmannesta tuopista.
```

**tipsy**

```
Joku: Päivää. Sie näytät reippaalta. Epäilyttävän reippaalta.
```

**hang**

```
Joku: Sie näytät siltä, että siut on pesty ja jätetty roikkumaan.
```

**hang**

```
Joku: Kahvia. Heti. Siun silmät on kaks pientä punasta sanaa: "auta".
```

**hang**

```
Joku: Krapula, vai? Mie tunnen sen. Kaikki tuntee.
```

**smell**

```
Joku: Voi taivas. Sie haiset Jouhenjoelta. Kirkkoranta on tuolla, ja se on ilmanen.
```

**smell**

```
Joku: Mikä tuo haju on? Älä vastaa. Mene lampeen.
```

**smell**

```
Joku: Mie tunnen siut kauvas. Valitettavasti nenälläki.
```

**smell**

```
Joku: Pysy tuulen alapuolella. Ihan oikeesti. Alapuolella.
```

**smell**

```
Joku: Sie oot uinu Jouhenjoessa. Se on ensimmäinen virhe. Toinen on tulla tänne.
```

**flat**

```
Joku: Sie näytät siltä, että heräsit suihkun lattialta. Sen tunnistaa kyllä ilmeestä.
```

**flat**

```
Joku: Sie näytät siltä, ettet muista edes omaa nimeäsi. Onneks sitä ei kukaan kysy.
```

**rain**

```
Joku: Sataa. Kerimäellä sataa aina. Se kuuluu kylän tunnelmaan. Ja vesivahinkoihin.
```

**rain**

```
Joku: Hyvä ilma kalalle. Huono kaikelle muulle.
```

**rain**

```
Joku: Sie oot märkä ja mie oon märkä. Ollaan nyt vaan märkiä yhessä.
```

**wet**

```
Joku: Sie loiskut. Missä sie oot uinu? Älä vastaa.
```

**wet**

```
Joku: Märät housut. Selitystä ei tartte, mutta mie haluan sen silti.
```

**wanted**

```
Joku: Poliisi etsii siuta. En mie oo nähny siuta. Ketään. Mitään.
```

**wanted**

```
Joku: Jari kysyi siusta. Sanoin, ettet oo täällä. Silti sie seisot siinä.
```

**parked**

```
Joku: Onko tuo siun menopeli tuolla? Älä aja sillä miun yli.
```

**parked**

```
Joku: Tuo menopeli seisoo ihan väärässä paikassa. Mutta kuka mie oon sanomaan.
```

**p-gate (pokkari)**

```
Joku: ...Muista, mitä lupasit. Ei sanaakaan Autiotalosta.
```

**p-gate (pokkari)**

```
Joku: Mie katon siuta ja mietin, kuka muu tietää. Älä vastaa.
```

**pe-drunk (pesonen)**

```
Joku: Enempää en anna. Voin tarjota vettä. Se on ku olut, mutta rehellistä.
```

**pe-drunk (pesonen)**

```
Joku: Sie seisot tuolla ku tuuliviiri. Pidä kiinni tiskistä.
```

**mauno-watch (mauno)**

```
Joku: Mie näin siut ikkunasta. Sie kävelit samaa katua molempiin suuntiin yhtä aikaa.
```

**mauno-watch (mauno)**

```
Joku: Mie en sano mitään. Mie vaan kirjaan. Kello, paikka ja kallistuskulma.
```

**i-puke (ilpo)**

```
Joku: Sie. Mie muistan siut. Siun lattia oli kaikista lattioista se vihrein.
```

**i-puke (ilpo)**

```
Joku: Älä astu sisään. Mie näen jo siun kengistä, minne ne siut vie.
```

**ij-naked (ijas)**

```
Joku: Koulussa ei ole koulupukua. Jokin puku olisi kuitenkin toivottava.
```

**k-cat (raili)**

```
Joku: MAURI! Onko tuo MAURI? Anna se heti tänne, mie oon ollu huolesta suunniltani.
```

## Juorut

**hit (hayka)**

```
Joku: Hoh! Kuulin, että ajoit jonku päälle. Kylällä kerrotaan, että se lensi aika kauas. Hyvä. Hoh.
```

**hit (pesonen)**

```
Joku: Joku kertoi, että ajelet ihmisten päälle. Sepi sano, että se oli mopo. Sepi sanoo ties mitä.
```

**hit (pokkari)**

```
Joku: Mie kuulin, että oot kolhinu kyläläisiä. Hyvä. Se säästää miun omaa vaivaa.
```

**hit**

```
Joku: Kuulin, että ajelit jonku päälle. Kylä puhuu. Älä tee sitä enää.
```

**jail (hayka)**

```
Joku: Hoh hoh! Miun veljenpoika kertoi, että sie olit putkassa. Ei se kertonu sitä miulle. Se kertoi sen kaikille.
```

**jail (mauno)**

```
Joku: Selli on siun nimellä varattu. Tai se oli jonku muun. En mie tarkista.
```

**jail**

```
Joku: Putkassako olit? Pekkakin oli siellä. Kaikki käy siellä joskus.
```

**mopped (hayka)**

```
Joku: Hoh! Sie oksensit koululle ja Ilpo pesetti sen siulla. Kylä nauroi. Mie nauroin eniten.
```

**mopped (ijas)**

```
Joku: Koulun lattialla on ollut jotakin vihreää. Kukaan ei tunnusta. Minä katson sinua.
```

**mopped**

```
Joku: Joku oksensi koulun lattiaan. Ilpo oli aivan raivona. Se huusi. Kuului pitkälle.
```

**puke (hayka)**

```
Joku: Sie oot sammunu jossain! Hoh. Ei haittaa. Kaikki on joskus.
```

**puke**

```
Joku: Joku sammui ja heräsi ihan väärässä paikassa. Se olit varmaan sie.
```

**crash (hayka)**

```
Joku: Hoh! Sie menit mopolla seinään ja päädyit Helmille. Mie tiesin sen jo ennen ku ambulanssi lähti. Hoh.
```

**crash (helmi)**

```
Joku: Sinä olet taas täällä. Sänky kolme on sinun. Siihen on tulossa nimikyltti.
```

**crash**

```
Joku: Kuulin, että ajoit täysillä seinään ja päädyit terveyskeskukseen. Kylällä sanotaan, että seinä voitti.
```

**fined (hayka)**

```
Joku: Hoh! Poliisi puhalluttaa taas. Miun veljenpoika laskee aina, kuinka monta on saanu kiinni. Sie olit numero kaks.
```

**fined**

```
Joku: Kuulin, että Jari pysäytti siut. Sakko heitettiin MobilePayllä. Jari oottaa sitä vieläki. Jari ottaa kaiken vakavasti.
```

**secret (hayka)**

```
Joku: Hoh! Mie tiiän, että sie tiiät Pokkarin karaokekasetista. Mie tiesin sen kauan ennen siuta. En mie oo koskaan sanonu mitään. Muuta ku nyt.
```

**kello (pappi)**

```
Joku: Kellot soivat taas. Kiitos, lapsi. Suntio Rami ei olisi sitä hyväksynyt.
```

**kello**

```
Joku: Kirkonkellot soi taas! Ensimmäistä kertaa viikkoon. Joku vihdoin teki jotain hyödyllistä.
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
- Jaa, siekö se olit?
- Sie siinä.
- Huomenta. Tai iltapäivää. Ihan sama.

**naked**

- Voi hyvänen aika!
- Hei! Pukeudu!
- En mie nää mitään. En nää!
- Onko tää taidetta?
- Lapset, kattokaa muualle!
- Onko siulla hanan kuva niskassa?
- Lämmin on, mutta ei sentään näin lämmin.

**drunk**

- Menee jo hyvin.
- Hoh, kaksi! Ei, yksi.
- Älä kaadu. Tai kaadu, mutta toisaalle.
- Hei, humalainen! Moi!
- Se väittää olevansa selvä. Kaikki väittää.
- Pitäis soittaa jollekin.

**vehicle**

- Hei! Hidasta!
- Onko siulla ajokortti? Ei, älä vastaa.
- Miun polvi!
- Mopolla ei ajeta kävelytiellä!
- Soitan Jarille!

**wanted**

- Poliisi on perässä!
- Juokse!
- En mie nähny mitään. En!
- Siellä tulee se Jari!
