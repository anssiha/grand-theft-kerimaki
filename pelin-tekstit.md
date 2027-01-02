# Kerimäki Noir: pelin kaikki tekstit

Luotu skriptillä `tools/all-texts.js`. Osa 1 on dialogit tilanteittain, osa 2 kaikki muut tekstit.
`{…}` on kohta, johon peli lisää luvun tai nimen. Lopussa oleva `tiedosto:rivi` ei ole osa tekstiä: se kertoo, missä teksti on koodissa.

Kieli: kylän väki puhuu kevyttä itämurretta (mie, sie, ku, ei oo), mutta **Pappi, Ijäs, Helmi ja Taisto puhuvat kirjakieltä**. Kertojan tekstit ovat kirjakieltä.

# Osa 1: dialogit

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

# Osa 2: muut tekstit

## Aloitussivu

- Kerimäki Noir — `index.html:14`
- Käännä puhelin vaakaan, niin näet enemmän. — `index.html:18`
- KRAPULA — `index.html:24`
- PROMILLET 0.00 ‰ — `index.html:28`
- KLO 10:00 — `index.html:31`
- VIHJEET 0/12 [J] — `index.html:32`
- POLIISI — `index.html:33`
- 📻 Radio Kerimäki — `index.html:38`
- MUISTIKIRJA — `index.html:42`
- [J], [E] tai [Esc] sulje · ↑↓ selaa — `index.html:44`
- ↑↓ valitse · [E] ok · [J] tai [Esc] peruuta — `index.html:50`
- Tab: lopeta — `index.html:56`
- [E] jatka — `index.html:62`
- Pidä [E] pohjassa: ohita — `index.html:67`
- Uusi versio on saatavilla. Päivitä Myöhemmin — `index.html:70`
- KERIMÄKI / NOIR — `index.html:73`
- [E] Aloita — `index.html:75`
- [C] Jatka tallennuksesta — `index.html:76`
- [U] Uusi versio saatavilla: päivitä (peli jatkuu tallennuksesta) — `index.html:77`
- ⛶ Koko näyttö — `index.html:78`
- K-18: alkoholia, kirosanoja ja huonoa käytöstä. Prototyyppi. — `index.html:79`
- PITSA JA OLUT — `index.html:83`
- Perille päästiin. Jotenkin. — `index.html:84`
- [E] Uudestaan — `index.html:86`
- Prototyyppi. Jatkuu... — `index.html:87`

## Ilmoitukset, tavoitteet ja ovet

- Kultainen nousuhumala. Nyt uskaltaa kysyä mitä vaan. — `js/game.js:27`
- Maailma alkaa kallistua. — `js/game.js:28`
- Lattia liikkuu. Pokkari ei enää päästä sisään, ja Mauno tarkkailee. — `js/game.js:29`
- Nyt olisi hyvä istua. Tai nukkua. — `js/game.js:30`
- Vaatteet päällä! Nyt vain ovi. — `js/game.js:110`
- vaaleanpunainen norsu — `js/game.js:115`
- lentävä kala — `js/game.js:115`
- laulava nalle — `js/game.js:115`
- tanssiva nakki — `js/game.js:116`
- kävelevä kirkko — `js/game.js:116`
- pystyssä seisova hauki — `js/game.js:116`
- Rami pyyhkeessä — `js/game.js:116`
- taivaan silmät — `js/game.js:117`
- viulua soittava kana — `js/game.js:117`
- kuun muotoinen olut — `js/game.js:117`
- PITSA JA OLUT — `js/game.js:146`
- Perille päästiin. Jotenkin. — `js/game.js:146`
- Aika: {…}:{…} (kello {…}, päivä {…}) / Juotuja juomia: {…} / Suurin promille: {…} ‰ / Kolhittuja kyläläisiä: {…} / Kolhittuja seiniä: {…} — `js/game.js:153`
- Rami — `js/game.js:182`
- Sinä — `js/game.js:188`
- Mitä sanot? — `js/game.js:275`
- Suunta hukassa! — `js/game.js:363`
- : ylös/alas kaasu ja jarru, sivulle ohjaus. E poistuu. — `js/game.js:451`
- Ei ole tilaa nousta pois. — `js/game.js:465`
- Poistu: {…} — `js/game.js:527`
- Puhu: {…} — `js/game.js:534`
- Nouse: {…} — `js/game.js:538`
- Onki: kalasta — `js/game.js:541`
- Heitä muna autoon ({…}) — `js/game.js:546`
- Mene sisään: {…} — `js/game.js:550`
- Pokkari — `js/game.js:587`
- Pirkko — `js/game.js:587`
- Seis. Mikä tuo haju on? Onko se Jouhenjoki? — `js/game.js:588`
- Sie haiset joelta. Joelta, joka on haistanu jotain pahempaa. Käy Kirkkorannassa ja tule sitte takasin. — `js/game.js:588`
- Älä astu tänne tuolla hajulla. Pesonenkin sulkisi ovensa. — `js/game.js:589`
- Kirkkoranta on kylän uimaranta. Se on ilmainen. Haju ei ole. — `js/game.js:589`
- Kiinni. Pesonen sulki kello kaksi. Tule aamulla. — `js/game.js:593`
- Ei, älä väittele. Mie oon isompi ku siun väitteet. — `js/game.js:593`
- Puhelin oli oven vieressä. Otat sen mukaan. [P] — `js/game.js:602`
- Se ei ollut oikea — `js/game.js:633`
- . Tai oli. Ei ollut. — `js/game.js:633`
- Koskit: — `js/game.js:633`
- . Se sanoi "kiitos". — `js/game.js:633`
- Se oli — `js/game.js:633`
- . Se haihtui. Se oli vähän loukkaantunut. — `js/game.js:633`
- Sammut. — `js/game.js:659`
- KRÄSH! — `js/game.js:674`
- Vesi on yhä yhtä ruskeaa. Haisit jo valmiiksi. — `js/game.js:717`
- Vesi on ruskeaa ja siinä kelluu jotain. Nyt sinäkin haiset. — `js/game.js:717`
- Peseydyit Kirkkorannassa. Haju lähti, ja järvi muistaa. — `js/game.js:721`
- Virkistävä uinti. Krapula -10. — `js/game.js:724`
- Muistikuva — `js/game.js:746`
- (Muisto on sumea. Päiväkirjassa se on silti tallessa.) — `js/game.js:747`
- Alkoi sataa. Sade ei peitä hajua, mutta yrittää. — `js/game.js:757`
- Pitsa on valmis! Hae se tiskiltä. — `js/game.js:787`
- En mene ulos alasti. Naapuri soitti jo kerran poliisille. — `js/game.js:798`
- Ovi ei aukea: ovenkahva puuttuu. Kuka vie ovenkahvan? — `js/game.js:798`
- Nuoli: palvelus — `js/game.js:808`
- Nuoli: Rami — `js/game.js:808`
- (poissa, odota aamua) — `js/game.js:836`
- Vie paketti Ilpolle (koulu) — `js/game.js:838`
- Vie paketti Papille (kirkko) — `js/game.js:839`
- Vie paketti Railille (stadion) — `js/game.js:840`
- Vie paketti Matille (Wanha Koira) — `js/game.js:841`
- Vie kasetti Pokkarille (Kerihovi) — `js/game.js:842`
- Pyyhi liitutaulu koulussa — `js/game.js:846`
- Kerro Ijäkselle (koulu) — `js/game.js:847`
- Soita kirkonkelloa (kirkko) — `js/game.js:848`
- Kerro Papille (kirkko) — `js/game.js:849`
- Peri velka Matilta (Wanha Koira) — `js/game.js:850`
- Vie kolikot Pirkolle (Wanha Koira) — `js/game.js:851`
- Etsi Mauri-kissa stadionin pohjoispuolelta — `js/game.js:852`
- Vie Mauri Railille (stadion) — `js/game.js:853`
- Palaa Matin luo (Wanha Koira) — `js/game.js:856`
- Juo oluita Matin kanssa ({…}/2) — `js/game.js:857`
- Ovenkahva puuttuu. Missä se voi olla? — `js/game.js:866`
- Etsi vaatteet ({…}/3) — `js/game.js:872`
- [Tab] Rami — `js/game.js:875`
- [Tab] tehtävä — `js/game.js:875`
- Kysy kyläläisiltä Ramista — `js/game.js:882`
- Ulos: alareunan ovi — `js/game.js:887`
- Pyyhi liitutaulu — `js/game.js:889`
- Puhu Ijäkselle — `js/game.js:890`
- Vedä kellonnuorasta — `js/game.js:892`
- Puhu Pirkolle — `js/game.js:894`
- Hae pitsa Pesoselta — `js/game.js:897`
- Pitsa uunissa. Juo, pelaa, odota — `js/game.js:898`
- (poissa yöllä, odota aamua) — `js/game.js:929`
- ILPO JAHTAA — `js/game.js:952`
- POLIISI — `js/game.js:952`

## Vihjeet ja muistikuvat

- Kerihovi — `js/clues.js:20`
- Kerihovin ilta — `js/clues.js:20`
- Pesosen kirjanpidon mukaan istuit Kerihovissa suntio Ramin kanssa. Annoit vihkisormukset Ramille säilöön, ja Rami vannoi, etteivät ne ikinä huku. Lasku meni "MobilePay-heittona", jota kukaan ei ole vielä nähnyt. Sinä ehdotit, että käytäisiin katsomassa museon hauen kokoa. — `js/clues.js:21`
- Pesonen kirjaa kaiken ylös. Melkein kaiken. — `js/clues.js:22`
- Kysy Pesoselta (Kerihovi) — `js/clues.js:23`
- Tikkatappio — `js/clues.js:27`
- Rami hävisi Erkolle tikassa kolme kertaa putkeen ja sanoi, että kirkko ei häviä koskaan. Erkko väittää, että taulu oli vinossa. — `js/clues.js:28`
- Erkko muistaa tappionsa täsmälleen. — `js/clues.js:29`
- Kysy Erkolta (Kerihovi) — `js/clues.js:30`
- Wanha Koira — `js/clues.js:34`
- Hauen koko — `js/clues.js:34`
- Viina-Aaron mukaan lupasit Ramille näyttää museon hauen kokoa, ja Aaro löi vetoa, ettette saa sitä pois museosta. Rami sanoi "helppo nakki" ja löi vihkisormukset pöytään panokseksi. Aaro käski pitää ne. Lähditte yhdessä. — `js/clues.js:35`
- Joku Wanhassa Koirassa löi eilen vetoa. Se oli huono veto. — `js/clues.js:36`
- Kysy Viina-Aarolta (Wanha Koira) — `js/clues.js:37`
- Liikuntahalli — `js/clues.js:41`
- Kauppinen teki yöpunttia ja näki teidän tulevan museolta päin. Sinä kannoit hauen, selkä suorana. Rami kantoi vain pientä rasiaa. — `js/clues.js:42`
- Joku liikuntahallissa arvioi aina, kuka jaksaa kantaa ja mitä. — `js/clues.js:43`
- Kaukalo — `js/clues.js:46`
- Hauki tarvitsee happea — `js/clues.js:46`
- Reijon mukaan kävelitte kaukalon ohi kahdelta yöllä. Sinä kannoit täytettyä haukea kuin vauvaa, ja Rami sanoi, että "hauki tarvitsee happea". Menitte alas järvelle päin. — `js/clues.js:47`
- Reijo oli pihalla yöllä. Hän näkee kaiken, mitä ohi kulkee. — `js/clues.js:48`
- Kysy Reijolta (pukukoppi) — `js/clues.js:49`
- Bussipysäkki — `js/clues.js:53`
- Malinen ei päästänyt teitä yöbussiin. Rami yritti ostaa hauelle lastenlipun. Jäitte pysäkille ja lähditte rantaan päin. — `js/clues.js:54`
- Yöbussin kuljettaja muistaa, kuka nousi kyytiin. Ja ketä ei huolittu. — `js/clues.js:55`
- Ranta — `js/clues.js:58`
- Vene sumussa — `js/clues.js:58`
- Häykkä näki sumussa soutuveneen ja kaksi hahmoa. Toisella oli kainalossaan jotain pitkää ja kalamaista. Häykkä ei pysähtynyt, koska reitti oli kesken. — `js/clues.js:59`
- Häykkä kertoo vain sen, minkä hän on itse nähnyt reitillään. — `js/clues.js:60`
- Etsi Häykkä (hän polkee kylää ympäri) — `js/clues.js:61`
- Nakkikioski — `js/clues.js:65`
- Sinappi loppu — `js/clues.js:65`
- Tuula muistaa, että tulit aamulla yksin, ostit nakin ja kysyit sinappia. Sinappi oli loppu. Sanoit "käyn hakemassa" ja lähdit. Et ole palannut. — `js/clues.js:66`
- Tuula muistaa jokaisen, joka kysyy sinappia. Tai ketsuppia. Ketsuppia hän ei muista. — `js/clues.js:67`
- Kysy Tuulalta (nakkikioski) — `js/clues.js:68`
- Kerihovin ovi — `js/clues.js:73`
- Airot takavarikossa — `js/clues.js:73`
- Pokkari näki sinun kompuroivan rannalta aamulla yksin, airot olalla. Hän takavarikoi airot, ettei kukaan souda kännissä. Rami ei ollut mukana. Kukaan ei tiedä, missä hän on. — `js/clues.js:74`
- Pokkari tietää jotain airoista. Hänelle pitää ensin antaa jotain takaisin. — `js/clues.js:75`
- Kirkon portaat — `js/clues.js:78`
- Ramin piti tuoda vihkisormukset alttarille kello kuusi, mutta hän ei tullut. Papille hän oli jättänyt viestin: sormuksilla on "maailman paras vartija", joka ei puhu eikä nuku. Häävieraat alkavat kerääntyä. — `js/clues.js:79`
- Pappi on ollut kirkon portailla jo tunnin. Hän haluaisi puhua jollekulle. — `js/clues.js:80`
- Puhu Papille (kirkko) — `js/clues.js:81`
- Taiston vene — `js/clues.js:86`
- Taisto huomasi aamulla, että museon hauki ja hänen soutuveneensä olivat kadonneet. Sumussa joku souti Nuotiosaarta kohti. Saareen pääsee vain veneellä, ja Taiston vanha vene on uponnut laiturin päähän. — `js/clues.js:87`
- Taisto huomaa asioita vasta, kun joku tulee kysymään oikeaa asiaa. — `js/clues.js:88`
- Kysy Taistolta (Järvikalastusmuseo) — `js/clues.js:89`
- Poliisiasema — `js/clues.js:94`
- Mauno kertoo, ettei ketään suntiota ole ilmoitettu kadonneeksi. Hänen mielestään Rami on ihan hyvä siellä, missä on. — `js/clues.js:95`
- Poliisi ei ole huolissaan. Poliisi ei ole koskaan huolissaan. — `js/clues.js:96`
- Kerihovi, klo 19. Ojennat Ramille pienen rasian. Rami taputtaa taskuaan: "Ei nää ikinä huku." — `js/clues.js:118`
- Sinä sanot: "Otetaan vielä yhdet ja mennään katsomaan sitä hauen kokoa." Rami nyökkää. Se on päivän huonoin päätös. — `js/clues.js:118`
- Tikkataulu. Rami heittää silmät kiinni ja osuu seinään. Kolmesti. Erkko katsoo taulua kuin se olisi pettänyt hänet. — `js/clues.js:119`
- Rami: "Kirkko ei häviä koskaan." Erkko: "Tää ei oo kirkko." Rami ei vastaa. — `js/clues.js:119`
- Wanha Koira. Aaro kallistaa tuoppiaan: "Lyön vetoa, ettette saa sitä haukea pois museosta." — `js/clues.js:120`
- Rami nousee seisomaan, pyyhkii suunsa ja sanoo "helppo nakki". Sinä sanot "Rami, älä". Lause jää kesken. — `js/clues.js:120`
- Kaukalon laita, yö. Sinä kannat täytettyä haukea kuin vauvaa. Reijo haravoi pimeässä ja ihmettelee. — `js/clues.js:121`
- Rami: "Hauki tarvitsee happea." Sinä: "Järvi on tuolla." Rami: "Siis juuri." Kävelette alas rantaan. — `js/clues.js:121`
- Liikuntahallin kulma, yö. Kauppinen nostaa tankoa katulampun alla ja laskee ääneen. Sinä kävelet ohi hauki sylissä. — `js/clues.js:122`
- Kauppinen: "Hyvä linja!" Rami: "Se on suntion koulutus." Rami ei kanna mitään. — `js/clues.js:122`
- Pysäkki, kello kolme. Bussin ovi aukeaa. Rami: "Kaks aikuista ja yks hauki. Hauki on alle seitsemän." — `js/clues.js:123`
- Malinen sulkee oven. Sinä vilkutat bussille, kunnes se katoaa mutkaan. — `js/clues.js:123`
- Aamu. Pokkari seisoo Kerihovin ovella ja katsoo sinua. Sinulla on airot olalla. — `js/clues.js:124`
- Pokkari: "Ei kännissä soudeta." Hän ottaa airot. Sinä et vastusta. Et muista, miksi sinulla oli airot. — `js/clues.js:124`
- Kirkon portaat, kuusi. Pappi seisoo ovella ja tärisee. Alttarilla on tyhjä tyyny. — `js/clues.js:125`
- Pappi: "Suntiolla on sormukset." Sinä: "Millä suntiolla?" Pappi katsoo sinua pitkään. — `js/clues.js:125`
- Nakkikioski. Sinä tilaat nakin ja pyydät sinappia. Tuula kaivaa purkkia: se on tyhjä. — `js/clues.js:126`
- Sinä: "Mie käyn hakemassa." Tuula: "Mistä?" Sinä et tiedä. Kävelet pois ja jätät nakin tiskille. — `js/clues.js:126`
- Sumu. Häykkä ohittaa polkupyörällä rannan. Soutuvene liukuu järvelle kaksi hahmoa sisällä. — `js/clues.js:127`
- Toisella on kainalossa jotain kalamaista. Häykkä ei pysähdy. Reitti on aina kesken. — `js/clues.js:127`
- Laituri, aamuyö. Hauki makaa veneen pohjalla kuin kuningas. Rami istuu keulassa ja taputtaa sen leukaa: "Siellä ne on tallessa." — `js/clues.js:128`
- Sinä soudat. Sumu sulkeutuu. Rannalta kuuluu huuto "älä". Et muista, kuka huusi. — `js/clues.js:128`
- Poliisiasema, ikkunan takana. Mauno katsoo sinua ja kääntää kyltin "TAUKO". Sinä vilkutat. Hän ei vilkuta takaisin. — `js/clues.js:129`
- Mauno: "Kukaan ei oo kateissa." Sinä: "Rami on." Mauno: "Kuka Rami?" Sinä et osaa sanoa. — `js/clues.js:129`
- Uusi vihje: {…} [J] — `js/clues.js:139`
- Heitä tikkaa Kerihovissa (Erkko puhuu vain tikanheittäjille) — `js/clues.js:152`

## Vene

- Uponnut soutuvene laiturin päässä. Vain keula pistää vedestä. Keulaan on kirjoitettu: "TAISTO. ÄLÄ KOSKE." — `js/boat.js:31`
- Airot, tulppa ja terva. Kaivat vanhan veneen vedestä, tulppaat reiän ja tervaat saumat. Vene on rumempi kuin koskaan, mutta se kelluu. — `js/boat.js:32`
- Nuotiosaari on lahden toisella puolella. Nuolet soutavat, E rantautuu. — `js/boat.js:32`
- Taiston vanha vene on uponnut laiturin päähän. Siihen tarvitaan airot, tulppa reikään ja terva saumoihin. — `js/boat.js:33`
- Mukana on: — `js/boat.js:33`
- ei mitään — `js/boat.js:33`
- . Puuttuu: — `js/boat.js:33`
- Vene kelluu! Hyvä, hyvä. Kunhan ei taas upota. Tuo hauki takaisin, kiitos. — `js/boat.js:39`
- Rantaudu laiturille — `js/boat.js:52`
- Rantaudu Nuotiosaareen — `js/boat.js:53`
- Nouse veneeseen — `js/boat.js:59`
- Tutki uponnutta venettä — `js/boat.js:60`
- Korjaa vene — `js/boat.js:60`
- Sinä — `js/boat.js:74`
- Vene on kunnossa! Nouse veneeseen [E] — `js/boat.js:74`
- Soutuvene: nuolet soutavat. E rantautuu, kun olet laiturin tai saaren vieressä. — `js/boat.js:80`
- Nuotiosaari. Savu nousee pystyyn. Jossain kuorsataan. — `js/boat.js:87`
- ({…}/3 osaa) — `js/boat.js:131`
- Airot: Pokkari luopuu niistä, kun kiertävä paketti on perillä{…} — `js/boat.js:136`
- Tulppa: selvitä Taistolta, kuka puri haukea{…} — `js/boat.js:138`
- Terva: auta Kostia Opan Saabin kanssa{…} — `js/boat.js:139`
- Korjaa vene laiturin päässä (Puruvedentien päässä) — `js/boat.js:140`
- Rami istuu nuotion ääressä. Mene puhumaan hänelle! — `js/boat.js:142`
- Souda Nuotiosaareen ja rantaudu [E] — `js/boat.js:143`
- Vene on saaressa. Palaa saareen. — `js/boat.js:144`
- Nouse veneeseen laiturin päässä ja souda Nuotiosaareen — `js/boat.js:145`

## Loppuratkaisu

- Hauki palasi museoon, ja Taisto itki ilosta. Se oli ensimmäinen kerta, kun museoon tuotiin jotain sisään. — `js/finale.js:21`
- Hauki sai vapautensa. Se kellui järvellä kuin kunniavieras, ja Taisto itki rannalla. Hauki ei uponnut. Se ei ole koskaan upponut. — `js/finale.js:22`
- Hauki jäi Ramille. Se on nyt sakastin nurkassa, ja Rami sanoo sen olevan hänen toiseksi paras ystävänsä. Ensimmäinen on avainnippu. — `js/finale.js:23`
- Rami löytyi Nuotiosaaresta: pyyhe päällä, nuotion ääressä, täytetty hauki kainalossa. Olit jättänyt hänet sinne, kun lähdit hakemaan sinappia. Vihkisormukset löytyivät hauen kurkusta. Souditte yhdessä takaisin. — `js/finale.js:28`
- Pokkari odotti laiturilla. Hän ei sanonut mitään, mutta silmät olivat kosteat. Kasetti oli yhä turvassa. — `js/finale.js:29`
- Sormukset olivat perillä ja kellot soivat. Hilla oli ehtinyt lähteä kotiin itkemään, joten häät pidettiin vasta seuraavana päivänä. Hän antoi anteeksi. Melkein. — `js/finale.js:31`
- Kellot soivat, ja häät alkoivat vain muutaman tunnin myöhässä. Sormukset tuoksuivat hauelta. Pappi kutsui sitä vertauskuvaksi. — `js/finale.js:32`
- Hilla sai kuulla valheestasi hääpuheessa. Sinä pidit sen puheen. — `js/finale.js:33`
- Hilla oli ehtinyt laskea kymmeneen neljäsataa kertaa. — `js/finale.js:34`
- Sepi hymyili kultahampaallaan rannalla — `js/finale.js:37`
- Matti ja Pirkko seisoivat käsi kädessä (melkein) — `js/finale.js:38`
- Uolevi oli uimahousuissa, jotka haisivat yhä — `js/finale.js:39`
- Opa seisoi autonsa vieressä, joka haisi kananmunalle — `js/finale.js:40`
- Rami kysyi, mitä hänen kansiostaan jäi mieleen. Sinä vastasit: "Sinappi." — `js/finale.js:41`
- Pokkari seisoi etunenässä kahvitermos kädessä, silmät kosteina — `js/finale.js:42`
- Taisto nukkui laiturilla, haarukka kädessä — `js/finale.js:43`
- Rannalle oli kerääntynyt koko kylä: — `js/finale.js:44`
- Rami kysyi vielä: "Mikä siun nimi oli?" — `js/finale.js:45`
- Vie hauki takaisin museoon — `js/finale.js:52`
- Vapauta hauki järveen, kuten lupasit — `js/finale.js:53`
- Anna Ramin pitää hauki — `js/finale.js:54`
- Mitä haukelle tehdään? — `js/finale.js:57`

## Lopputekstit ja saavutukset

- RAMI LÖYTYI — `js/extras.js:13`
- Rami löytyi Nuotiosaaresta. Hauki oli mukana. — `js/extras.js:13`
- PITSA JA OLUT — `js/extras.js:14`
- Pitsa oli hyvää. Ramia ja sormuksia ei löytynyt, ja pari vihittiin kahdella mutterilla. Morsian ei puhu sinulle enää. — `js/extras.js:14`
- PITSA, OLUT JA KARAOKE — `js/extras.js:15`
- Pokkari nyyhkii tiskin vieressä. Autiotalon karaokekasetti pyörii jukeboksissa. Kirkossa vihitään kahdella mutterilla, mutta kukaan ei kysy mitään. — `js/extras.js:15`
- VAKITUINEN ASUKAS — `js/extras.js:16`
- Mauno antoi sinulle avaimen. Putka on nyt koti. Televisiota ei saa käyttää, mutta sängyn saa. — `js/extras.js:16`
- LÄHES KALA — `js/extras.js:17`
- Heräsit rannalta, tai niin luulit. Taisto nosti sinut verkostaan ja kutsui sinua ahveneksi. Se tuntui kunnialta. — `js/extras.js:17`
- Jokiuimari — `js/extras.js:35`
- Ui Jouhenjoessa ja ala haista. — `js/extras.js:35`
- Puhdas omatunto — `js/extras.js:36`
- Peseydy Kirkkorannassa. — `js/extras.js:36`
- Jäniksen painajainen — `js/extras.js:37`
- Säikäytä 15 jänistä. — `js/extras.js:37`
- Valitettava tapaus — `js/extras.js:38`
- Aja jäniksen yli. — `js/extras.js:38`
- Nopea lähtijä — `js/extras.js:39`
- Pääse ulos pukukopista alle 90 sekunnissa. — `js/extras.js:39`
- Uimahousujen pelastaja — `js/extras.js:40`
- Pelasta Uolevin uimahousut joesta. — `js/extras.js:40`
- Ramin salaisuus — `js/extras.js:41`
- Avaa Ramin lukittu kaappi. — `js/extras.js:41`
- Pimeän kylän asukas — `js/extras.js:42`
- Selviä sähkökatkosta. — `js/extras.js:42`
- Pokkarin kaveri — `js/extras.js:43`
- Pokkari antaa sinulle ystävän piikin. — `js/extras.js:43`
- Kanankuiskaaja — `js/extras.js:44`
- Saa Maija-kana kiinni kävelemällä. — `js/extras.js:44`
- Tynnyrimies — `js/extras.js:45`
- Kanna Pesosen kolme tynnyriä. — `js/extras.js:45`
- Sormusten herra — `js/extras.js:46`
- Ongi Hillan sormus. — `js/extras.js:46`
- Yökukkuja — `js/extras.js:47`
- Puhu kaikille kolmelle yöhahmolle. — `js/extras.js:47`
- Kyläkolhija — `js/extras.js:48`
- Kolhi 5 kyläläistä. — `js/extras.js:48`
- Maailmanmatkaaja — `js/extras.js:49`
- Herää kolmesta eri paikasta. — `js/extras.js:49`
- Aamuvirkku — `js/extras.js:50`
- Sammu ennen kello yhtätoista. — `js/extras.js:50`
- Yö putkassa — `js/extras.js:51`
- Päädy poliisiasemalle yöksi. — `js/extras.js:51`
- Täysillä seinään — `js/extras.js:52`
- Päädy terveyskeskukseen ajettuasi liian lujaa. — `js/extras.js:52`
- Lattianpesijä — `js/extras.js:53`
- Pese koulun lattia Ilpon silmien alla. — `js/extras.js:53`
- Nakkifriikki — `js/extras.js:54`
- Osta 5 nakkia Tuulalta. — `js/extras.js:54`
- Postimies Pat — `js/extras.js:55`
- Vie paketti perille asti. — `js/extras.js:55`
- Autiotalon ystävä — `js/extras.js:56`
- Opi Pokkarin salaisuus. — `js/extras.js:56`
- Häykän uskottu — `js/extras.js:57`
- Kuule 4 eri juorua Häykältä. — `js/extras.js:57`
- Kellonsoittaja — `js/extras.js:58`
- Soita kirkonkellot. — `js/extras.js:58`
- Yöeläjä — `js/extras.js:59`
- Ole ulkona kello 01:00. — `js/extras.js:59`
- Toinen päivä — `js/extras.js:60`
- Elä yli ensimmäisen yön. — `js/extras.js:60`
- Poliisin tuttu — `js/extras.js:61`
- Saa sakko Jarilta. — `js/extras.js:61`
- Pikaruoka — `js/extras.js:62`
- Voita peli alle 8 minuutissa. — `js/extras.js:62`
- Selvin päin — `js/extras.js:63`
- Voita peli alle 0,3 promillella. — `js/extras.js:63`
- Täysillä perille — `js/extras.js:64`
- Voita peli yli 2 promillella. — `js/extras.js:64`
- Vaihtoehtoinen loppu — `js/extras.js:65`
- Näe jokin muu loppu kuin Ramin löytyminen. — `js/extras.js:65`
- Löysit Ramin — `js/extras.js:66`
- Löydä Rami Nuotiosaaresta. — `js/extras.js:66`
- Vapaa hauki — `js/extras.js:67`
- Vapauta hauki järveen. — `js/extras.js:67`
- Etsivä — `js/extras.js:68`
- Löydä kaikki vihjeet ennen Ramia. — `js/extras.js:68`
- Nopea etsivä — `js/extras.js:69`
- Löydä Rami alle 12 minuutissa. — `js/extras.js:69`
- ★ Saavutus: {…} — `js/extras.js:80`
- Saavutuksia: {…}/{…} — `js/extras.js:99`
- / Tällä kertaa: — `js/extras.js:99`

## Muistikirja ja ohjeet

- WASD / nuolet — `js/journal.js:21`
- liiku, ajoneuvossa kaasu ja ohjaus — `js/journal.js:21`
- Shift — `js/journal.js:22`
- E / väli — `js/journal.js:23`
- puhu, nouse ja poistu ajoneuvosta, jatka — `js/journal.js:23`
- muistikirja: vihjeet ja palvelukset — `js/journal.js:24`
- kartta käymistäsi paikoista — `js/journal.js:25`
- puhelin: soita, lehti, radio, taksi — `js/journal.js:26`
- Tab — `js/journal.js:27`
- vaihda ruudun nuolen kohde — `js/journal.js:27`
- Esc — `js/journal.js:28`
- valikko: tallenna, asetukset, ohjeet — `js/journal.js:28`
- äänet pois ja päälle — `js/journal.js:29`
- Peukalo ruudulla — `js/journal.js:32`
- Tatti ääriasentoon — `js/journal.js:33`
- puhu, nouse, poistu, jatka — `js/journal.js:34`
- avaa muut napit: — `js/journal.js:35`
- OHJEET — `js/journal.js:46`
- {…} Tavoite. Etsi suntio Rami, jolle annoit vihkisormukset. Ilman niitä ei ole häitä. Puhu kyläläisille ja tutki epäilyttävät paikat. Löydetyt vihjeet kertyvät muistikirjaan. Humala. Yli yhden promillen maailma alkaa kallistua. Selviät nukkumalla (pukukopin laveri tai katsomon alla). Taksin saa puhelimella. Tallennus. Peli tallentuu itsestään. Otsikkoruudusta voi jatkaa tallennuksesta. — `js/journal.js:47`
- Ilpolle (koulu) — `js/journal.js:56`
- Papille (kirkko) — `js/journal.js:56`
- Railille (stadion) — `js/journal.js:56`
- Matille (Wanha Koira) — `js/journal.js:56`
- Pokkarille (Kerihovi) — `js/journal.js:56`
- Kiertävä paketti: vie se — `js/journal.js:57`
- Taisto: korjaa vanha vene laiturin päässä ({…}/3: airot, tulppa, terva) ja souda Nuotiosaareen. — `js/journal.js:60`
- Souda veneellä Nuotiosaareen. Rami on siellä. — `js/journal.js:62`
- Ijäs: pyyhi liitutaulu koulussa. — `js/journal.js:63`
- Ijäs: kerro, että taulu on puhdas. — `js/journal.js:64`
- Pappi: soita kirkonkelloja. — `js/journal.js:65`
- Pappi: kerro, että kellot soivat. — `js/journal.js:66`
- Pirkko: peri 3 € Matilta. — `js/journal.js:67`
- Pirkko: vie Matin kolikot hänelle. — `js/journal.js:68`
- Raili: etsi Mauri-kissa stadionin pohjoispuolelta. — `js/journal.js:69`
- Raili: vie Mauri hänelle. — `js/journal.js:70`
- Matti: juo kaksi olutta hänen kanssaan ({…}/2). — `js/journal.js:71`
- Rami on Nuotiosaaressa. Hanki veneen osat (airot, tulppa, terva), korjaa Taiston vanha vene Puruvedentien laiturin päässä ja souda sinne. — `js/journal.js:81`
- Seuraava johtolanka: {…}. — `js/journal.js:82`
- Ei uusia johtolankoja juuri nyt. Puhu kyläläisille uudestaan, tee palveluksia ja kokeile uusia paikkoja. — `js/journal.js:83`
- Tavoite: löydä Rami ja vihkisormukset. Vihjeitä {…}/{…}. — `js/journal.js:84`
- Viime yö — `js/journal.js:86`
- Palvelukset — `js/journal.js:97`
- Ei avoimia palveluksia. Kysy kyläläisiltä, tarvitseeko joku apua. — `js/journal.js:98`
- MUISTIKIRJA — `js/journal.js:122`
- Napauta valintaa — `js/journal.js:152`
- Napauta valintaa · ✕ peruuta — `js/journal.js:152`
- ↑↓ valitse · [E] ok — `js/journal.js:153`
- ↑↓ valitse · [E] ok · [J] tai [Esc] peruuta — `js/journal.js:153`

## Kartta

- Kirkkoranta — `js/map.js:15`
- Jouhenjoki — `js/map.js:16`
- Kaukalo — `js/map.js:17`
- Beach volley — `js/map.js:18`
- Laituri — `js/map.js:19`
- Nuotiosaari — `js/map.js:20`
- Muurahaispesä — `js/map.js:21`
- KARTTA — `js/map.js:89`
- Paikkoja löydetty {…}/{…}. Punainen piste on sinä. Paikat ilmestyvät kartalle, kun käyt niissä. / Tiet ja ranta: © OpenStreetMap contributors (ODbL) — `js/map.js:89`

## Radio ja Puruvesi-lehti

- Terveysviranomaiset tiedottavat: Kerimäen keskustassa liikkuu haju. Lähde on selvitetty. Lähde liikkuu itse. — `js/news.js:17`
- Kirkkorannan uimamestari Uolevi kiittää: vesi on edelleen kirkasta. Hän ei kommentoi, miksi. — `js/news.js:18`
- Sää: sataa. Huomenna sataa myös, jos arvailu sallitaan. Kalat ovat tyytyväisiä, muut eivät. — `js/news.js:19`
- Sää: poutaa. Puruveden pinta on tyyni, mikä on kalojen mielestä tylsää. — `js/news.js:20`
- Kerihovi sulkeutuu kello kaksi. Pesonen muistuttaa: tämä ei ole ehdotus. — `js/news.js:21`
- Yöohjelmassa humppaa ja tuskaa. Soittopyyntöjä ei oteta, koska kukaan ei ole hereillä. — `js/news.js:22`
- Huomenta Kerimäki. Muista juoda vettä ja olla kertomatta kenellekään, mitä eilen tapahtui. — `js/news.js:23`
- Poliisi tiedottaa: Jari on liikkeellä ja hänellä on kiire. Kansalaisia kehotetaan olemaan kiinnostavia jossakin muualla. — `js/news.js:24`
- Terveyskeskus kertoo: mopolla on taas ajettu seinään. Helmi on ottanut asian henkilökohtaisesti. — `js/news.js:25`
- Poliisiaseman yö oli rauhallinen. Mauno nukkui pöydällä. Selli oli taas auki. — `js/news.js:26`
- Jänisyhdistys ilmaisee huolensa: viime aikoina kylällä on juostu heidän perässään. Syyllisestä ei ole tietoa. Tai on. — `js/news.js:27`
- Surusanoma jäniskunnalle. Kyläläiset muistavat vainajaa hiljaa. Saab ei ollut osallisena. Tai oli, mutta ei ollut syyllinen. — `js/news.js:28`
- Kalamarkkinat: Kosti ilmoittaa, että kalan hinta on noussut, koska joku onkii hänen reviirillään. — `js/news.js:29`
- Museossa kaikki hauet ovat tallella. Yksi ei, mutta se on eri asia. — `js/news.js:30`
- Jouhenjoesta on löydetty saapas. Löytötavaratoimisto on avoin keskiviikkoisin, ei muulloin. — `js/news.js:31`
- Kerihovin pihalla seisova Saab on saanut osansa omelettiaineksista. Poliisi etsii kanaa. Opa kiistää kaiken. — `js/news.js:32`
- Opan auto on pesty. Pesu kesti kolme tuntia ja vaati kaksi ämpäriä, ei sormea. Kalavelka on yhä maksamatta. — `js/news.js:33`
- Kadonnut: kultahammas, väriltään keltainen. Löytäjälle luvataan runsas palkkio, kuusi euroa, sekä Sepin ikuinen kiitollisuus. — `js/news.js:34`
- Kukkakauppa ilmoittaa, ettei kukkia ole myyty. Joku kuitenkin poimii niitä. Kimppu on matkalla, tiedot salaisia. — `js/news.js:35`
- Kirkkorannan uimamestari kertoo: uimahousut ovat joessa. Hän ei itse käy hakemassa, koska se on joki. — `js/news.js:36`
- Museossa tutkitaan hauen purentavammoja. Ahvenen kuolema on todettu luonnolliseksi. Hauen ei. — `js/news.js:37`
- Tilastokeskus: alkoholin kulutus Kerimäellä on tänään ennätyksellistä. Selitystä ei tarvita, ilmeisesti. — `js/news.js:38`
- Kysytty: missä on suntio Rami? Kyläläiset eivät tiedä, mutta kaikki ovat nähneet hänet. Se on tavallista. — `js/news.js:39`
- Nuotiosaaren suunnalta kuuluu huutoa, jossa on sana "sinappi". Kalamiehet ovat tehneet ilmoituksen. Selitys on saaressa. — `js/news.js:40`
- Teleoperaattori: matkapuhelinverkko kuuluu Kerimäellä hyvin kaikkialla paitsi saunassa. Reijo sanoo, että se on ominaisuus. — `js/news.js:41`
- Suntio on ilmoitettu kadonneeksi. Poliisi ei ole huolissaan. Ilmoituksen teki Pappi, kahdesti. — `js/news.js:42`
- Poliisi muistuttaa: alasti ei saa poistua pukukopista. Se on enemmän suositus kuin laki, mutta naapuri on soittanut. — `js/news.js:43`
- Kerimäki, maailman suurin puinen kirkko. Edelleen. Kukaan ei ole yrittänyt isompaa. — `js/news.js:44`
- Kuntaliitosta: päätöstä lykätään. Syy: kukaan ei muista, mistä oli kysymys. — `js/news.js:45`
- Seuraavaksi musiikkia: Kerimäen Kaiho, humppaversio. Ja sitten sama uudestaan, kun kukaan ei valittanut. — `js/news.js:46`
- Puruvesi-lehti kertoo, että tämän päivän lehti on jo myyty loppuun. Sitä ei painettu. — `js/news.js:47`
- KRIISI KERIMÄELLÄ! SUNTIO RAMI KATEISSA — `js/news.js:81`
- Maailman suurin puukirkko on auki, mutta häitä ei kuulu. Bestmania ei ole tavoitettu kommentoimaan. Morsian Hilla kertoo, ettei hän ole huolissaan. Kukaan ei usko häntä. — `js/news.js:81`
- RAMI LÖYTYY? SAARELTA KUULUU HUUTOA — `js/news.js:82`
- Silminnäkijät kertovat soutuveneestä, hauesta ja pyyhkeestä. Poliisi ei kommentoi, koska ei tiedä. — `js/news.js:82`
- SÄHKÖT KATKESIVAT: KYLÄ PIMEÄNÄ ILLAN AJAN — `js/news.js:83`
- Sähköyhtiö syyttää oravaa. Orava ei kommentoi. Pesonen sanoo, että olut oli joka tapauksessa lämmintä. — `js/news.js:83`
- MOPOLLA SEINÄÄN: "SE OLI SEINÄN VIKA" — `js/news.js:84`
- Terveyskeskus on tottunut. Helmi pyytää kuljettajia ottamaan huomioon, että seinät eivät väisty. — `js/news.js:84`
- PUTKA TÄYNNÄ: YKSI VIERAS — `js/news.js:85`
- Mauno kertoo, että yö oli rauhallinen. Vieras nukkui, Mauno nukkui. Selli oli taas auki, kuten aina. — `js/news.js:85`
- SURU-UUTISIA JÄNISKUNNALLE — `js/news.js:86`
- Kerimäen jänisyhdistys pitää vainajan muistoa hiljaa. Auto oli tuntematon — `js/news.js:86`
- , mutta ei Opan — `js/news.js:86`
- . Silminnäkijät puhuvat "hyvin nopeasta aamusta". — `js/news.js:86`
- MUNALLA MOLEMMILLE PUOLILLE: SAAB ON KUIN OMELETTI — `js/news.js:87`
- Opan Saab on saanut {…} osumaa. Poliisi etsii kanaa. Opa epäilee naapuria. Kosti ei kommentoi, mutta hymyilee. — `js/news.js:87`
- KYLÄLÄISIÄ KOLHITTU: — `js/news.js:88`
- YHDESSÄ PÄIVÄSSÄ — `js/news.js:88`
- Poliisi epäilee yksittäistä liikennöitsijää. Silminnäkijöiden mukaan syyllinen "haisi kahvilta ja huonoilta päätöksiltä". — `js/news.js:88`
- KESKUSTAAN LEVINNYT HAJU: LÄHDE LIIKKUU — `js/news.js:89`
- Jouhenjoen suunnalta tulee haju, joka liikkuu itsenäisesti. Kirkkoranta on ilmainen. Haju ei ole. — `js/news.js:89`
- KALASAALIS KASVAA: — `js/news.js:90`
- KALAA YHDESSÄ PÄIVÄSSÄ — `js/news.js:90`
- Kosti on ilahtunut. Kalat eivät. Kosti myy edelleen "hyvin tuoretta kalaa", mikä on hänen mukaansa totta. — `js/news.js:90`
- JÄNIKSET JUOKSEVAT: SYYTÄ EI TIEDETÄ — `js/news.js:91`
- Eläinsuojeluyhdistys kysyy: kuka juoksee metsässä ja huutaa? Vastaus on kylällä tiedossa. — `js/news.js:91`
- HAUKI-MURHA RATKAISTU: TEKIJÄ UNISSAKÄVELIJÄ — `js/news.js:92`
- Taisto kiistää kaiken, mutta nukkuu museon ovella haarukka kädessä. Hammasjäljet vastaavat. — `js/news.js:92`
- SEPIN KULTAHAMMAS LÖYTYI: "ELÄMÄ ON TAAS ELÄMÄÄ" — `js/news.js:93`
- Hammas löytyi kylältä. Palkkio maksettu: kuusi euroa. Sepi hymyilee, ja hymy kiiltää. — `js/news.js:93`
- KUKKIA PIRKOLLE: "TUNTEMATON IHAILIJA" — `js/news.js:94`
- Pirkko tietää, kuka. Matti ei tiedä, että Pirkko tietää. Kaikki muut tietävät molemmat. — `js/news.js:94`
- UOLEVIN UIMAHOUSUT LÖYTYIVÄT JOESTA — `js/news.js:95`
- Löytäjä on tuntematon, mutta haisee. Uimamestari ei tutki asiaa tämän pidemmälle. — `js/news.js:95`
- KULUTUSENNÄTYS: — `js/news.js:96`
- JUOMAA YHDESSÄ PÄIVÄSSÄ — `js/news.js:96`
- Pesonen ei kommentoi, koska kirjaa vain. Tilastokeskus pitää lukua "outona mutta uskottavana". — `js/news.js:96`
- KERIMÄKI HUMALASSA: KUKAAN EI MUISTA MITÄÄN — `js/news.js:97`
- Silminnäkijät eivät kerro mitään. Tai kertovat, mutta toistavat itseään. — `js/news.js:97`
- KYSELIJÄ KYLÄLLÄ: ETSITÄÄN RAMIA — `js/news.js:98`
- Kyläläiset kertovat nähneensä "pitkän, hymyilevän miehen pyyhkeessä". Poliisi ei ole nähnyt ketään, mutta on kuullut kaikesta. — `js/news.js:98`
- ALASTON MIES KÄVELI KYLÄLLÄ: "NAAPURI SOITTI" — `js/news.js:99`
- Naapurin mukaan mies kulki ulos pukukopista kengät jalassa mutta housut kädessä. Asia on käsitelty. — `js/news.js:99`
- SADE JATKUU KERIMÄELLÄ — `js/news.js:100`
- Viikon sääennuste: sadetta, sumua, kalan hajua. Sateenvarjoja saa Sairasen kaupasta, mutta niitä ei ole. — `js/news.js:100`
- RAUHALLINEN YÖ KERIMÄELLÄ: KALA NOUSI PINTAAN, EI KUKAAN MUU — `js/news.js:101`
- KUNTALIITOSKESKUSTELU JATKUU: PÄÄTÖSTÄ EI TEHTY — `js/news.js:101`
- KIRKKO SEISOO EDELLEEN: "SE ON ISO" — `js/news.js:101`
- UUTISTYHJIÖ: KIRJOITETTU YHDEN KALAN HISTORIA — `js/news.js:101`
- Toimitus pahoittelee, ettei tapahtunut mitään. Tämä on kylän suurin uutinen kuukauteen. — `js/news.js:101`
- MYYDÄÄN: Saab 1991, ongelmaton. Munat eivät kuulu kauppaan. Puh. Opa. — `js/news.js:105`
- LÖYTYNYT: kolmas saapas. Toinen sama. Kysy Jouhenjoelta. — `js/news.js:106`
- ETSITÄÄN: kukkia (ei hautausmaalta). Palkkio. Matti. — `js/news.js:107`
- OSTETAAN: sinappia. Mieluiten nyt. Kysy Tuulalta. — `js/news.js:108`
- VUOKRATAAN: uimapuku, käytetty kerran. Puh. Uolevi. Ei kysymyksiä. — `js/news.js:109`
- MYYDÄÄN: tikkataulu, hieman vinossa. Erkko ei halua puhua asiasta. — `js/news.js:110`
- HUOM: Kirkkoranta on ilmainen. Jouhenjoki ei ole uimapaikka. Sillä on mielipiteitä. — `js/news.js:111`
- Oinas: tänään kannattaa välttää tuttavia. Etenkin pitkiä ja hymyileviä. — `js/news.js:114`
- Kala: oma päivä. Ei tosin kenellekään, mutta se on silti sinun. — `js/news.js:115`
- Kaksoset: sinun pitäisi olla kahdessa paikassa. Olet kolmannessa. — `js/news.js:116`
- Neitsyt: älä avaa pakettia. Se kolisee. — `js/news.js:117`
- Skorpioni: jääkaappi tietää enemmän kuin sinä. — `js/news.js:118`
- Vaaka: tasapaino on tärkeää. Paitsi laiturilla. — `js/news.js:119`
- PURUVESI Kerimäen sanomalehti · päivä {…} · kello {…} · hinta: MobilePay-heitto — `js/news.js:127`
- Sää: — `js/news.js:130`
- sateista, jopa sadetta — `js/news.js:130`
- poutaa tai ei — `js/news.js:130`
- . Horoskooppi: — `js/news.js:130`
- Pikku-ilmoituksia: / — `js/news.js:131`
- PURUVESI — `js/news.js:145`

## Puhelin

- Soitat Ramille. Puhelin soi kaukaa, veden päältä. — `js/phone.js:12`
- Joku vastaa: "Haloo? ...SIE? Tule hakemaan miut!" Taustalla loiskuu. — `js/phone.js:12`
- Tiedät, missä hän on. Laiturille, Puruvedentien päähän. Sieltä vene lähtee. — `js/phone.js:12`
- Vastaajan jälkeen muistat: {…}. — `js/phone.js:15`
- Muuta et muista. Puhu kyläläisille uudestaan. — `js/phone.js:15`
- Vastaaja: "Moi, tässä Rami, suntio. En ole tavoitettavissa. Jätä viesti. Tai tule kirkolle. Se on aina auki. Mie en." Piip. — `js/phone.js:17`
- Vastaaja: "Tässä Rami. Jos soitat, koska olen kadonnut: en oo. Olen vain ajoittain muualla." Taustalla loiskahdus. Piip. — `js/phone.js:18`
- Vastaaja: "Rami tässä. Älä soita Pokkarille. Se on neuvo. Ei käsky." Piip. — `js/phone.js:19`
- Puhelin soi pitkään. Joku vastaa, hengittää ja sulkee. Hengityksessä oli kalaa. — `js/phone.js:20`
- Taksi — `js/phone.js:28`
- Taksikeskus: "Missä sie oot?" Sie oot sisällä. "Tule ulos. Taksi ei aja pubin läpi." — `js/phone.js:28`
- Taksikeskus: "Taksi? Ootko sie selvä? Sie kuulostat selvältä. Kävele. Se on ilmasta." — `js/phone.js:29`
- Taksikeskus: "Taksi tulee." Se tulee neljässä minuutissa. Tai kolmessa. Sie et oo varma, ku katu liikkuu. — `js/phone.js:32`
- Taksi-Eero — `js/phone.js:33`
- Oho. Sie oot kunnossa. Tai sitte et. Minne? ...Ei, älä vastaa. Mie tiiän. Pukukopille. Niin ku eilenki. — `js/phone.js:33`
- Päivää. Sie näytät siltä, että tarttet sängyn. Mihinkä? — `js/phone.js:33`
- Pysy tuolla takapenkillä. Älä nojaa ikkunaan. Ikkuna ei oo siun ystävä. — `js/phone.js:34`
- Miulla on ämpäri takakontissa. Tiedät varmaan miks. — `js/phone.js:34`
- Kyyti maksetaan MobilePayllä. Heitä vaan. ...Ei tullu. Ei se mitään. — `js/phone.js:34`
- Matka on lyhyt ja pehmeä. Kerimäki ohittaa ikkunan kuin sumuinen kalakuva. — `js/phone.js:35`
- Taksi-Eero: "MobilePay-heitto riittää." Ei tullu. — `js/phone.js:39`
- Taksi-Eero kantaa sinut ovelle ja sanoo "hyvää yötä". Pukukoppi haisee samalta kuin ennenkin. Laveri odottaa. — `js/phone.js:42`
- Sinä — `js/phone.js:43`
- Sinulla ei ole puhelinta. Katso pukukopista. — `js/phone.js:48`
- Puhelin (akku 4 %) — `js/phone.js:50`
- Soita Ramille — `js/phone.js:51`
- Soita Maunolle (poliisi) — `js/phone.js:51`
- Soita Reijolle — `js/phone.js:51`
- Soita Pokkarille — `js/phone.js:51`
- huono idea — `js/phone.js:51`
- Lue Puruvesi — `js/phone.js:51`
- päivän lehti — `js/phone.js:51`
- Radio Kerimäki — `js/phone.js:51`
- kuuntele uutiset — `js/phone.js:51`
- Tilaa taksi — `js/phone.js:51`
- Sulje — `js/phone.js:51`
- Puhelin — `js/phone.js:53`
- Mauno: "Etsintäkuulutus on voimassa. Jari on jo liikkeellä. En mie kertonu siulle mitään." — `js/phone.js:54`
- Mauno: "Ei oo ilmotuksia. Jari on tauolla. Jari on aina tauolla." — `js/phone.js:54`
- Reijo: "Mie oon saunassa. Täällä ei oo kenttää. Soita sitte ku ei oo." Tut tut tut. — `js/phone.js:55`
- Radio Kerimäki: hiljaisuutta. Se on ohjelma. — `js/phone.js:60`
- Pokkari: "KUKA SIELLÄ." ... — `js/phone.js:62`
- Lopetat puhelun. Käsi tärisee. Pokkari soittaa takaisin. Et vastaa. — `js/phone.js:62`
- Pokkari tietää nyt numerosi. — `js/phone.js:62`

## Heräämiset sammumisen jälkeen

- Heräät kylmältä lattialta. Pulpetit. Liitutaulu. Haju. — `js/wake.js:18`
- Olet oksentanut Kerimäen koulun luokkahuoneen lattialle. Se on yllättävän paljon. Ja yllättävän vihreää. — `js/wake.js:19`
- Käytävältä kuuluu vesiämpärin kolinaa. Ilpo. Hän ei ole iloinen. — `js/wake.js:20`
- Heräät kirkon penkin alta. Katossa kaikuu jotain. Se on sinun kuorsauksesi. — `js/wake.js:27`
- Joku on peitellyt sinut virsikirjoilla. Se on ainoa ystävällinen teko koko aamuna. — `js/wake.js:28`
- Kolehtihaavissa on lappu, jossa on sinun nimesi. Käsiala on sinun. Summa on avoin. — `js/wake.js:29`
- Heräät rannalta. Aallot nuolevat kenkiäsi. Housusi ovat märät. Et halua selvittää, mistä. — `js/wake.js:36`
- Museolta päin kuuluu Taiston ääni: "Se on eloton! Ei, ei, se oli vain... hei, oletko elossa?" — `js/wake.js:37`
- Olet elossa. Märkä, mutta elossa. Vaatteet painavat, ja liikut hitaammin hetken. — `js/wake.js:38`
- Heräät stadionin maalissa. Sinulla on verkko päällä. Se sopii sinulle. — `js/wake.js:44`
- Raili seisoo kentän laidalla: "Kuules nuori mies! Maali on palloa varten eikä miestä!" — `js/wake.js:45`
- Painat verkon pois. Pelissä ei ollut tänään ketään. Kenttä oli vain sinun. — `js/wake.js:46`
- Heräät Kerihovin pöydän alta. Toinen jalkasi on jonkun jakkaralla. Jakkaran omistaja ei ole paikalla. — `js/wake.js:53`
- Pesonen pyyhkii lasia: "Huomenta. Pöydän alla nukkuminen on ilmasta. Ei se hinnastossa oo, mutta ei kukaan kysyny." — `js/wake.js:54`
- Sepi nukkuu tiskillä. Erkko katsoo biljardipalloa liian pitkään. Normaali päivä. — `js/wake.js:55`
- Piip. Piip. Piip. Katossa on loisteputki, ja se vilkkuu sinulle. Olet sängyssä. Sinulla on ranneke. — `js/wake.js:63`
- Helmi seisoo jalkopäässä ja lukee papereita: "Mopolla seinään. Ei murtumia, ei aivotärähdystä. Ihme." — `js/wake.js:64`
- Helmi: "Hoito maksetaan MobilePayllä. Heitin puolestasi. Ei tullut, mutta kirjasin sen palvelukseksi. Älä kerro lääkärille." — `js/wake.js:65`
- Helmi: "Verikoe näytti vähän muutakin kuin verta. Annoin tiputuksen. Nyt olet vähemmän... sinä." — `js/wake.js:67`
- Kello on vierähtänyt, mutta pää on selkeämpi. Helmi vilkaisee ovea: "Kävele ulos. Äläkä ota sitä mopoa." — `js/wake.js:68`
- Heräät metsästä. Jokin kutittaa. Kaikkialla. — `js/wake.js:78`
- Nukuit muurahaiskeossa. Muurahaiset ovat tuoneet ystäviä ja huonekaluja. Sinulla on vaatteet, mutta ne eivät pidä sitä esteenä. — `js/wake.js:79`
- Raavit niskaasi ja nouset. Keon asukkaat vilkuttavat. Sinä et vilkuta takaisin. — `js/wake.js:80`
- Heräät traktorin kuormalavalta. Lavalla on heinää, yksi kenkä ja kana. Kana katsoo sinua odottavasti. — `js/wake.js:98`
- Traktori on siirtynyt. Se ei ole siirtynyt itsestään. Tai on. Et muista, kumpi on pahempi vaihtoehto. — `js/wake.js:99`
- Kana ei ole sinun. Mutta se ei lähde mihinkään. — `js/wake.js:100`
- Heräät kaukalon jäähypenkiltä. Kaksi minuuttia on mennyt moneen kertaan. Joku on peitellyt sinut pelipaidalla. — `js/wake.js:107`
- Reijo nojaa laitaan: "Oletkos vihdoin hereillä? Sie nukuit kolme tuntia. Puhuit unissas Pokkarista. Se oli kiusallista." — `js/wake.js:108`
- Selkä on kunnossa, kerrankin. Krapulakin helpotti hieman. — `js/wake.js:109`
- Sinä — `js/wake.js:147`
- Krapula on takaisin. Promillet putosivat. Päässä soi jukeboksi. — `js/wake.js:150`

## Kellonajat ja häät

- Pesonen huutaa: "Viimeinen tilaus! Kiinni 30 minuutin päästä!" — `js/clock.js:47`
- Hääväki on kokoontunut kirkolle. Kaikki kyselevät suntiota. Kukaan ei kysy sormuksista. Vielä. — `js/clock.js:56`
- Hilla (viesti): "Mummo haluaa nähdä sormukset. Mie sanoin, että ne on siulla. Onhan ne?" — `js/clock.js:58`
- Hilla (viesti): "Löytykö Rami? Vieraat alkaa kysellä. Mummo kysyy, onko tää vitsi." — `js/clock.js:59`
- Hilla (viesti): "Kaksi tuntia. KAKSI. Kerro nyt edes, että sie elät." — `js/clock.js:60`
- Hilla lähtee kirkolta itkien ja hääpuku perässä. Häät siirtyvät. Sormukset pitää silti löytää. — `js/clock.js:61`
- Pesonen: "KIINNI! Ulos!" — `js/clock.js:77`
- Yö on pitkä, ja sinä olet väsynyt. — `js/clock.js:77`
- Uusi päivä. Kello on {…}. Pitsa meni Erkolle. — `js/clock.js:91`

## Tavarat

- Pullo — `js/items.js:7`
- Tyhjä pullo. Ei sillä enää mitään tee, mutta kauniisti kilisee. — `js/items.js:10`
- Olut — `js/items.js:14`
- Olut. Krapulan vastalääke, ainakin periaatteessa. — `js/items.js:17`
- Lonkero — `js/items.js:21`
- Kahvi — `js/items.js:28`
- Kahvia. Krapula -25. — `js/items.js:31`
- Nakki — `js/items.js:38`
- Nakki ja sinappia. Krapula -20, promillet laskevat vähän. — `js/items.js:41`
- Kala — `js/items.js:45`
- Raaka kala. Syöt sen. Miksi? Krapula +5, mutta olo on aika ylpeä. — `js/items.js:48`
- Vesi — `js/items.js:52`
- Vettä. Hämmästyttävän hyvää. Krapula -15. — `js/items.js:55`
- Uimahousut — `js/items.js:59`
- Uolevin uimahousut. Märät, ruskeat ja kiistattoman hajuiset. Vie ne Uoleville. — `js/items.js:62`
- Tynnyri — `js/items.js:66`
- Tynnyri! Selkä valittaa. Tynnyreitä on mukana {…}/3. — `js/items.js:69`
- Madot — `js/items.js:73`
- Kolme matoa purkissa. Ne ovat vähän elossa. Kalat tykkäävät. — `js/items.js:76`
- Puruvesi — `js/items.js:80`
- Puruvesi, päivän lehti. Uutiset ovat tuoreita, tai ainakin kirjoitettu tänään. — `js/items.js:83`
- Munat — `js/items.js:87`
- Kuusi kananmunaa. Sirkka vannoi, että ne kestävät koko matkan. Kuoret eivät välttämättä. — `js/items.js:90`
- Airot — `js/items.js:94`
- Taiston airot! Pokkari on pitänyt niistä hyvää huolta. Nyt puuttuu tulppa ja terva, jos ne eivät vielä ole mukana. — `js/items.js:97`
- Tulppa — `js/items.js:101`
- Tulppa. Isompi kuin viinipullon korkki, mutta samaa sukua. — `js/items.js:104`
- Terva — `js/items.js:108`
- Purkillinen tervaa. Haisee veneelle ja huonoille ideoille. — `js/items.js:111`
- Puhelin — `js/items.js:115`
- Puhelin! Akkua 4 %. Paina P soittaaksesi (ensimmäisenä tietysti Ramille). — `js/items.js:118`
- Onki — `js/items.js:122`
- Uolevin vanha onki. Mene veden ääreen ja paina E. — `js/items.js:125`
- Kultahammas — `js/items.js:129`
- Kultahammas! Se on vähän tahmainen. Vie se Sepille. — `js/items.js:132`
- Kukat — `js/items.js:136`
- Kukkia. Ne ovat vähän lytyssä, mutta tarkoitus on tärkein. Vie ne Pirkolle. — `js/items.js:139`
- Mauri — `js/items.js:143`
- Mauri-kissa nousee olkapäällesi ja sihisee. Vie se Railille. — `js/items.js:146`
- Kengät — `js/items.js:150`
- Kengät! Toinen on märkä, mutta ne ovat kengät. — `js/items.js:153`
- Housut — `js/items.js:157`
- Housut! Ne roikkuivat ulko-oven kahvanreiässä. Älä kysy miksi. — `js/items.js:160`
- Paita — `js/items.js:164`
- Paita! Nuhjuinen, mutta sinun. — `js/items.js:167`
- Mummon marjaviini — `js/items.js:171`
- Mummon marjaviini. Maistuu mansikalta ja kuulostaa vaaralta. — `js/items.js:174`
- Shotti — `js/items.js:178`
- Shotti. Kurkku palaa, silmät kostuvat. Hyvä. — `js/items.js:181`
- Kossupullo — `js/items.js:185`
- Kossua. Huono idea. Otat silti. — `js/items.js:188`

## Kalastus

- Vanha saapas. Se on tyylikäs, mutta ei kala. — `js/fishing.js:11`
- museon kala — `js/fishing.js:15`
- Museon kala. Sen jalassa on lappu: "Palautettava Taistolle." — `js/fishing.js:15`
- ruskea kala — `js/fishing.js:18`
- Pyöränrengas. Joku on menettänyt jotain isompaakin. — `js/fishing.js:18`
- Toinen saapas. Pari löytyy ehkä Ramilta. — `js/fishing.js:19`
- Hammas. Ei se ole kultaa. Mutta se on jonkun. — `js/fishing.js:19`
- Mato koukkuun ja siima veteen. Kala tulee pian. (Matoja {…}) — `js/fishing.js:48`
- Heitit uistimen. Odota, että koho vajoaa. Sitten E. — `js/fishing.js:48`
- Sormus! Se oli kalan suussa. Kala näytti anteeksipyytävältä. Vie sormus Hillalle. — `js/fishing.js:53`
- Kelasit siiman sisään. — `js/fishing.js:68`
- Liian aikaisin. Ei vielä. Siima sisään. — `js/fishing.js:72`
- PURI! Paina E nyt! — `js/fishing.js:73`
- Sait: {…}! — `js/fishing.js:80`
- Sait ruskean kalan. Se haisi. Nyt sinäkin haiset. — `js/fishing.js:85`
- Kala pääsi karkuun. Se nauroi. — `js/fishing.js:88`

## Tikka

- Tikka {…}/3 · pisteet {…} · [E] heitä — `js/darts.js:47`
- Tulos {…}. Erkko: "Se oli... ei. Ei se ollu tuuria. Tässä palkinto." — `js/darts.js:61`
- Tulos {…}. Erkko tuhahtaa ja kaataa kaljan. — `js/darts.js:62`
- Tulos {…}. Yksi tikka on seinässä. Yksi on Sepin hiuksissa. Sepi ei huomaa. — `js/darts.js:63`
- Erkko: "Mie oon jo tarjonnu tänään tarpeeks. Tule huomenna." — `js/darts.js:64`
- Erkko — `js/darts.js:68`
- NAPAKYMPPI! 50 — `js/darts.js:81`
- Ohi! — `js/darts.js:81`

## Poliisi ja takaa-ajo

- Jari — `js/chase.js:14`
- POLIISI! PYSÄHDY! — `js/chase.js:23`
- Ilpo — `js/chase.js:28`
- KUKA OKSENSI MIUN LATTIALLE?! — `js/chase.js:37`
- Poliisi huomasi sinut! Karkaa tai selvitä asia. — `js/chase.js:131`
- Poliisi kyllästyi odottamaan. — `js/chase.js:158`
- TÄÄLLÄ SE ON! — `js/chase.js:161`
- Poliisi menetti sinut. Hengitä. — `js/chase.js:192`
- Sinä — `js/chase.js:204`
- Lattia pesty. Ilpo kiittää. Ei kiitä, mutta ei huuda. — `js/chase.js:216`

## Satunnaiset tapahtumat

- Hirvi — `js/events.js:27`
- *Hirvi mulkoilee.* — `js/events.js:27`
- *Hirvi pureskelee.* — `js/events.js:27`
- *Hirvi puhaltaa.* — `js/events.js:27`
- Hirvi on tiellä. Se ei aio väistää. — `js/events.js:28`
- Kalamies — `js/events.js:36`
- Kalamies huutaa sinulle. — `js/events.js:37`
- Eläköön! — `js/events.js:47`
- Onnea! — `js/events.js:47`
- Hääpari! — `js/events.js:47`
- Missä se kuohuviini on? — `js/events.js:47`
- Morsian — `js/events.js:48`
- Sulhanen — `js/events.js:49`
- Kaaso — `js/events.js:50`
- Vieras Eino — `js/events.js:51`
- Hääkulkue kulkee Puruvedentietä! — `js/events.js:52`

## Eläimet

- Sait kanan kiinni! Se ei pitänyt siitä. Vie se Matille. — `js/critters.js:56`
- Jänis. Se oli ennen jänis. Anteeksi. — `js/critters.js:65`
- Jänis. Taas. Olet jänisten painajainen. — `js/critters.js:65`

## Sähkökatko

- Sähkökatko! Koko kylä pimeni. — `js/blackout.js:48`
- ...krrrh... sähköt katkesivat... tämä lähetys tulee paristoilla... krrrh... pysykää rauhallisina... — `js/blackout.js:49`
- Sähköt palasivat. Jääkaapit alkoivat hurista kuin mitään ei olisi tapahtunut. — `js/blackout.js:53`
- Sähkökatko. Kassa ei aukea, eikä miulla oo laskinta. Kynttilöitä ei oo. Tule sitte ku valot palaa. — `js/blackout.js:64`
- Nakkikeitin on kylmä. Sähkökatko. Nyt ei oo nakkeja, vaan filosofiaa. Tule myöhemmin. — `js/blackout.js:65`

## Humala

- Mauno tarkkailee sinua aseman ikkunasta. Kävele suoraan. Tai kävele muualle. — `js/mood.js:36`

## Kylän päivärytmi

- Mie oon vapaalla. Poliisi on aina vapaalla, ku on kaljaa. — `js/schedule.js:21`
- Älä sano Jarille. — `js/schedule.js:21`
- Yks pieni vielä, sitte takasin asemalle. — `js/schedule.js:21`
- Zzz... haarukka... zzz... — `js/schedule.js:22`
- *kävelee silmät kiinni* — `js/schedule.js:22`
- Hauki... ei... älä... zzz... — `js/schedule.js:22`

## Muut dialogitekstit

- Pesonen — `js/dialogue.js:19`
- Pokkari — `js/dialogue.js:20`
- Sinä — `js/dialogue.js:21`
- Rami — `js/dialogue.js:22`
- Just siks. — `js/dialogue.js:23`
- Yks vielä? — `js/dialogue.js:30`
- Vielä yhdet. — `js/dialogue.js:46`
- Hana tippuu. — `js/dialogue.js:54`
- Puruvesi — `js/dialogue.js:60`
- Moi, mie halusin vain... jutella. Kaikkien kanssa. Oon ihan selevä. — `js/dialogue.js:79`
- Kuule, onkos täällä... semmonen... kuule. — `js/dialogue.js:80`
- Hei! Sie oot kaks! Hei kaikki, tääl on kaks! — `js/dialogue.js:81`
- En mie oo humalassa. Mie oon vaan vähän nopeempi ku lattia. — `js/dialogue.js:82`
- Mitäs siulle kuuluu... ja miulle... vai siulle? — `js/dialogue.js:83`
- Anna miulle yks... anna miulle mitä siulla on. Mie otan sen. — `js/dialogue.js:84`
- Mitä? En ymmärtänyt sanaakaan. Okei, kerro uudestaan. — `js/dialogue.js:88`
- Puhutko sie ny suomea? Ei haittaa. Mie kuuntelen. — `js/dialogue.js:89`
- Hetki, hetki. Mie yritän ymmärtää. — `js/dialogue.js:90`
- Joo joo. Sie tarkoitit jotain. Mie tiiän mitä. Ehkä. — `js/dialogue.js:91`
- Anteeksi kuinka? En saanut selvää yhdestäkään sanasta. — `js/dialogue.js:95`
- Puhutteko te suomea? Ei se mitään. Minä kuuntelen. — `js/dialogue.js:96`
- Jari. Konstaapeli. Häykän veljenpoika. Älä kerro äidille, että mie tein tämän. — `js/dialogue.js:102`
- Pysähdy. Puhalla. — `js/dialogue.js:103`
- Puhallus: {…} ‰. — `js/dialogue.js:106`
- Voi veljet. Voi veljet. — `js/dialogue.js:106`
- Ei hyvä. — `js/dialogue.js:106`
- Aika selvä. Epäilyttävää. — `js/dialogue.js:106`
- Ajoit ajoneuvolla humalassa. Se on laitonta ja tyhmää. Ajoneuvo takavarikoidaan. — `js/dialogue.js:107`
- Lisäksi ajoit — `js/dialogue.js:108`
- päälle. Ihmiset valittavat. Erityisesti ne ihmiset. — `js/dialogue.js:108`
- Sakko maksetaan MobilePayllä. Heitä. — `js/dialogue.js:109`
- ...Ei tullu. Puhelimessa ei oo kenttää. Sillä ei oo koskaan ollu. — `js/dialogue.js:110`
- No, ku sie sentään kävelit — `js/dialogue.js:111`
- No, ku sie oot näin selvä — `js/dialogue.js:111`
- : suullinen varoitus. Mene. Äläkä aja. Äläkä sano äidille. — `js/dialogue.js:111`
- Yö putkaan. Ota se rauhallisesti. Se on kuin hotelli, mutta ilman hotellia. — `js/dialogue.js:112`
- Ei mitään — `js/dialogue.js:130`
- Mitä tilaat? — `js/dialogue.js:132`
- Nukutaanko? — `js/dialogue.js:148`
- Nuku 2 tuntia — `js/dialogue.js:149`
- promillet -1, krapula -16 — `js/dialogue.js:149`
- Nuku 4 tuntia — `js/dialogue.js:150`
- promillet -2, krapula -32 — `js/dialogue.js:150`
- Nuku 8 tuntia — `js/dialogue.js:151`
- koko yö pois — `js/dialogue.js:151`
- Ei nyt — `js/dialogue.js:152`
- Nukuit {…} tuntia. Kello on {…}. Päässä ei enää jyskytä niin kovaa. — `js/dialogue.js:160`
- SINÄ! Kuka oksensi luokkahuoneeseen?! Ei, älä vastaa. Näen sen sinusta. — `js/dialogue.js:168`
- Tämä lattia on pesty tänä aamuna. Ja eilen. Ja se on pesty jokainen aamu 1994 asti. — `js/dialogue.js:169`
- Tässä ämpäri. Tässä moppi. Ota ne ja pese. Tämä ei ole ehdotus. — `js/dialogue.js:170`
- ...Hyvä. Ei, vielä nurkka. Ja se toinen nurkka. Ja se, joka on sinun takanasi. — `js/dialogue.js:171`
- Valmis. Mene. Ja älä koskaan palaa. Tai palaa, mutta selvänä. Se on pahempaa. — `js/dialogue.js:172`
- Heräät putkasta. Selkä on litteä kuin pannukakku. — `js/dialogue.js:178`
- Seinässä lukee "Pekka oli täällä". Alla: "Mie myös." Alla: "Mie ensin." — `js/dialogue.js:179`
- Selli on auki. Mauno unohti lukita. Hän nukkuu pöydällä. — `js/dialogue.js:180`
- Päässä jyskyttää. Promillet ovat poissa. MobilePay-heitto ei ole vieläkään tullut perille. — `js/dialogue.js:181`
- AU, VITTU! — `js/dialogue.js:198`
- Perkele! — `js/dialogue.js:199`
- Mihinkä sie ajat! — `js/dialogue.js:200`
- Miun polvi! — `js/dialogue.js:201`
- Hei! HEI! — `js/dialogue.js:202`
- Saatanan hullu! — `js/dialogue.js:203`
- Mie soitan Jarille, työ saatte nähhä! — `js/dialogue.js:204`
- HOH! MIUN PYÖRÄ! — `js/dialogue.js:207`
- Katso eteesi, poika! — `js/dialogue.js:207`
- Mie kerron äitillesi! — `js/dialogue.js:207`
- Miun viini! Miun viini! — `js/dialogue.js:207`
- Tää on viimenen pisara, tää! — `js/dialogue.js:207`
- Bonk. — `js/dialogue.js:210`
- Aijai. — `js/dialogue.js:210`
- Se oli seinä. — `js/dialogue.js:210`
- Puu ei väistänyt. — `js/dialogue.js:210`
- Ei se ollut siinä äsken. — `js/dialogue.js:210`
- Missä Rami on? — `js/dialogue.js:232`
- Uusi tehtävä: Kiertävä paketti. Uusi vihje: Hauki tarvitsee happea [J] — `js/dialogue.js:239`
- Paketti: Papille (kirkko). — `js/dialogue.js:255`
- Paketti: Railille (stadion). — `js/dialogue.js:280`
- Paketti: Matille (Wanha Koira). — `js/dialogue.js:318`
- Mauri-kissa karkas. Lihava, ilkeä ja ainoa joka vielä kuuntelee. — `js/dialogue.js:331`
- Se menee aina stadionin katsomon taakse. Hae se. Maksan {…} euroa. Äläkä kutsu sitä lihavaks, se tietää kyllä. — `js/dialogue.js:332`
- Uusi tehtävä: Mauri-kissa — `js/dialogue.js:334`
- Mauri on stadionin pohjoispuolella. Se sihisee. Älä ota henkilökohtaisesti. — `js/dialogue.js:337`
- Mauri! Voi sie pieni vastenmielinen otus! Missä sie oot ollu?! — `js/dialogue.js:342`
- Mauri sihisee siulle. Se on kiitos. — `js/dialogue.js:343`
- Tässä {…} euroa. Ja kerro, jos näet Matin. Se on miulle velkaa kaks kiloa silakkaa. — `js/dialogue.js:344`
- Raili maksoi {…} €. — `js/dialogue.js:346`
- Ei miulla oo enempää! Mene pesulle! — `js/dialogue.js:349`
- Kasetti: Pokkarille (Kerihovi). — `js/dialogue.js:364`
- Mitä?! Pirkko?! Hic. Mie en oo... ai. Se kolmen euron juttu. — `js/dialogue.js:371`
- Tässä. *kourallinen kolikoita, nöyhtää ja yksi hammas* Sano sille, että mie rakastan sitä. Tai ei. Ei, älä sano. — `js/dialogue.js:372`
- Sait Matilta kolikot. Vie ne Pirkolle. — `js/dialogue.js:374`
- Heeei! Sie oot se pukukopin kaveri! Tää on Wanha Koira. Kermakannu on sisällä. — `js/dialogue.js:387`
- Kuules, miulla on yks pyyntö. Juo miun kaa kaks olutta. En mie yksin juo. Tulee juopon olo. — `js/dialogue.js:388`
- Miks kukaan ei juo siun kaa? — `js/dialogue.js:392`
- No... Ei se oo miun vika. Mie vaan puhun ja puhun, ja sitte ne lähtee. Ja jättää lasit. — `js/dialogue.js:392`
- Paljonko maksat? — `js/dialogue.js:393`
- Mie maksan {…} euroa. Halvempaa seuraa ei oo kukaan koskaan saanu. — `js/dialogue.js:393`
- Olutta on tuolla ja tuolla ja ainaki yks puun alla. Hic. — `js/dialogue.js:393`
- Uusi tehtävä: Juo kaksi olutta (Matin kanssa) — `js/dialogue.js:397`
- Kaks?! Sie oot miun paras ystävä! Hic. Tai joku tuttu. Pirkko? — `js/dialogue.js:406`
- Tässä {…} euroa. Ja jos näät Pirkon, sano ettei miuta oo. — `js/dialogue.js:407`
- Matti maksoi {…} €. — `js/dialogue.js:409`
- Vielä {…} olutta. Mie odotan. Mie oon hyvä siinä. Mie oon odottanu Pirkkoa vuodesta 1994. — `js/dialogue.js:412`
- Hoh, mie nään siut kahtena. Kumpi teistä maksaa? — `js/dialogue.js:436`
- Haiset kossulta. Oletko oppilas? Et. Vanhempi? Et. Vierailija. Kamalaa. — `js/dialogue.js:449`
- Joku on piirtänyt taululle minusta kuvan. Se ei muistuta minua. Koko koulun mielestä se muistuttaa täsmälleen. — `js/dialogue.js:452`
- Pyyhi se pois. Maksan {…} euroa. Epäilen Pokkaria. Hän on yhä kolmannella luokalla, henkisesti. — `js/dialogue.js:453`
- Uusi tehtävä: Pyyhi taulu — `js/dialogue.js:455`
- Taulu. Pyyhi se. Nyt. Se on tuolla seinällä, ja siinä on minun pääni. — `js/dialogue.js:457`
- Taulu on puhdas. Ei jälkeäkään. Hyvä. — `js/dialogue.js:462`
- Tässä {…} euroa. Unohda koko juttu. Muuten saat jälki-istuntoa. Aikuisena. Se on mahdollista. — `js/dialogue.js:463`
- Ijäs maksoi {…} €. — `js/dialogue.js:465`
- Pirkko — `js/dialogue.js:477`
- Olut — `js/dialogue.js:478`
- Shotti — `js/dialogue.js:479`
- Matti on miulle velkaa kolme euroa kermakannusta. Käy perimässä. Saat {…} euroa provisiota. — `js/dialogue.js:497`
- Se on vähän enemmän ku velka, mutta kuka sitä laskee. — `js/dialogue.js:498`
- Uusi tehtävä: Peri velka Matilta — `js/dialogue.js:500`
- Matti on ulkona terassilla. Sano että Pirkko kysyi. Se tietää jo. — `js/dialogue.js:503`
- Kolikot... ja nöyhtää... ja hammas. Ihan Matti. — `js/dialogue.js:508`
- Tässä siun provisio: {…} euroa. Ja jos näet sen, älä sano, että mie itkin. — `js/dialogue.js:509`
- Pirkko maksoi {…} €. — `js/dialogue.js:511`
- Vesi — `js/dialogue.js:560`
- Kahvi — `js/dialogue.js:561`
- Nakki — `js/dialogue.js:562`
- Madot (3 kpl) — `js/dialogue.js:563`
- Puruvesi (päivän lehti) — `js/dialogue.js:564`
- Kananmunat (6 kpl) — `js/dialogue.js:566`
- Älä koske pakastealtaaseen. Siellä on Pokkarin salanen varasto. — `js/dialogue.js:569`
- Sataa. Sateenvarjoja ei oo. Ei oo koskaan ollu. — `js/dialogue.js:570`
- Lehti tuli tänä aamuna. Siinä on samat uutiset ku eilen. — `js/dialogue.js:570`
- Sirkka — `js/dialogue.js:576`
- Viides nakki. Sie oot miun parhaita asiakkaita. Ja miun huolestuttavin. — `js/dialogue.js:588`
- Ilman sinappia. Ei oo miun syy. — `js/dialogue.js:589`
- Tuoretta ja kuumaa. No, kuumaa ainaki. — `js/dialogue.js:589`
- Ota. Syö. Älä kysy mistä liha on. — `js/dialogue.js:589`
- Nakki, kiitos. — `js/dialogue.js:598`
- Oisko olutta? — `js/dialogue.js:599`
- Hiihtäjä! — `js/dialogue.js:625`
- Mikä hauki? — `js/dialogue.js:636`
- Ja sitten? — `js/dialogue.js:637`
- Viina-Aaro — `js/dialogue.js:661`
- Tarjoa Aarolle shotti (Pesonen kirjaa piikkiin) — `js/dialogue.js:662`
- Aaro — `js/dialogue.js:666`
- *kulaus* Aah. Kiitos. Nyt mie muistan. — `js/dialogue.js:666`
- Rami! — `js/dialogue.js:677`
- SIE! Sie heitit miun autoon munan! Mie näin sen! Mie näin kanan kasvot! — `js/dialogue.js:711`
- Mene pois. Tai mie soitan Jarille. — `js/dialogue.js:711`
- MIUN SAAB! MIUN SAAB ON KUIN OMELETTIPANNU! KUKA SEN ON TEHNY?! — `js/dialogue.js:716`
- Sie! Sie näit varmaan jotain! Kuka se oli?! Mie vannon, mie löydän sen! Mie tunnistan sen kanan jäljistä! — `js/dialogue.js:716`
- Viis munaa! VIIS! Joku on suunnitellu tän! Joku VIISAS! Tai tyhmä, mutta sitkeä! — `js/dialogue.js:717`
- Kuka? KUKA?! Sano nyt! ...Ei, älä sano. Mie en kestä tietää. — `js/dialogue.js:717`
- Kuka se on? — `js/dialogue.js:741`
- Uusi tehtävä: Opan Saab. Munia: 6 — `js/dialogue.js:746`
- Munia: 3 — `js/dialogue.js:750`
- Viis osumaa. Heitä, ku Opa ei nää. Munia: {…}, osumia: {…}/5. — `js/dialogue.js:752`
- Terva saatu! Vene tarvitsee vielä airot ja tulpan. — `js/dialogue.js:757`
- Ne on... Ramilla. — `js/dialogue.js:781`
- On. Tietysti. Tosi tallessa. — `js/dialogue.js:782`
- Voinko mie nähä ne sormukset? Vaan nopeesti? — `js/dialogue.js:786`
- Se tuo huonoa onnea. — `js/dialogue.js:786`
- Ai niinku huonompaa ku tää? — `js/dialogue.js:786`
- Hirvi seisoo keskellä tietä. Se katsoo sinua. Sinä katsot sitä. — `js/dialogue.js:799`
- Kumpikaan ei ole varma, kumpi on tulossa mihin. — `js/dialogue.js:799`
- Se haisee märältä villalta ja pelkäämättömyydeltä. — `js/dialogue.js:799`
- Hirvi ei vastaa. Se ei ole sellainen eläin. — `js/dialogue.js:801`
- Hei sie! Ostatko kalaa? Ei kun mie annan sen. En mie saa myyä. — `js/dialogue.js:809`
- Se on tuore. Tuoreempi ku muut. Mie sen pyydystin... ihan äsken. Ehkä eilen. — `js/dialogue.js:810`
- En mie antanu siulle mitään kalaa, jos joku kysyy. — `js/dialogue.js:815`
- Onnea... ei tartte. Tänään on miun päivä. Ole kiltisti. — `js/dialogue.js:822`
- Älä oksenna miun mekkoon. Se on vuokrattu. — `js/dialogue.js:822`
- Mie oon sulhanen. Tai olin. Hetken. En mie muista kenen kans. — `js/dialogue.js:823`
- Hyvä että tulit. Meiltä loppu juotavat. — `js/dialogue.js:823`
- Hääjuhla! Mukaan vaan. En mie tunne ketään. — `js/dialogue.js:825`
- Ota kakkua. Tai älä, kaikki on jo maistanu sitä sormella. — `js/dialogue.js:825`
- Eläköön! — `js/dialogue.js:827`
- Onnea ja iloa! — `js/dialogue.js:827`
- Missä se kuohuviini on? — `js/dialogue.js:827`
- Ridge — `js/dialogue.js:836`
- Brooke — `js/dialogue.js:836`
- Aamusta asti. — `js/dialogue.js:848`
- Kuka tuo on? — `js/dialogue.js:853`
- Päivää. — `js/dialogue.js:862`
- Vene on laiturin päässä. — `js/dialogue.js:868`
- Airot saatu! Vene tarvitsee vielä tulpan ja tervan. — `js/dialogue.js:921`
- Ootko nähny airoja? — `js/dialogue.js:928`
- Airot? Ne on miulla tallessa, ettet soutas taas ittees naapurikuntaan. Tuo ensin se paketti perille, nii katotaan. — `js/dialogue.js:928`
- Sisään vaan. Ja jos sanot sanaakaan Autiotalosta, mie... mie lopetan portsarina. — `js/dialogue.js:932`
- Sisään vaan. Ja älä välitä siitä, mitä tapahtu kolmannella luokalla. Se oli kehittävää. — `js/dialogue.js:933`
- Ei. Sie et pysy edes pystyssä. Mie näen siut kahtena, ja molemmat näyttää yhtä surkeilta. — `js/dialogue.js:938`
- Kävele kortteli ympäri, juo vettä ja tule takasin. Tai soita taksi. — `js/dialogue.js:939`
- Pokkari päästi sinut sisään. — `js/dialogue.js:949`
- Pitsa. Ananasta, ku muuta ei ollu. — `js/dialogue.js:960`
- Ja iso olut. Siinä on kaikki mitä tarviit. Ja mitä et. — `js/dialogue.js:961`
- Uunissa. Vielä noin {…} sekuntia. Istu alas. Äläkä koske jukeboksiin. — `js/dialogue.js:968`
- Enempää mie en siulle anna. Tässä vettä. Ilmasta. Älä sano muille. — `js/dialogue.js:972`
- Pesonen palvelee. Tai ainaki seisoo tässä. — `js/dialogue.js:978`
- Tiski on auki. Se on ainoo asia kylällä, joka on. — `js/dialogue.js:978`
- Pitsa ja iso olut. Maksu MobilePayllä. — `js/dialogue.js:984`
- Entä Rami? — `js/dialogue.js:985`
- Kyllä se Rami jostaki löytyy. Pitsa meni uuniin, noin {…} sekuntia. — `js/dialogue.js:986`
- Pitsa tilattu. — `js/dialogue.js:989`
- Pitsa ja olut (lopeta etsintä) — `js/dialogue.js:997`
- Vessa. Vetäisit, mutta et uskalla katsoa. — `js/dialogue.js:1040`
- Peilissä on alaston mies, jonka poskessa on laatan kuvio ja otsassa teksti "RAMI" tussilla. Ei, tämä on peilikuva. Se on "IMAR". Joku on kirjoittanut sen väärinpäin. — `js/dialogue.js:1048`
- Ensiapulaveri. Peitto on lattialla, tyyny on pesualtaassa. Laverilla ei ole ketään, mutta peiton alla on yksi märkä pyyhe. — `js/dialogue.js:1055`
- Märkä pyyhe. Kuka lähtee pyyhe mukanaan mihinkään? — `js/dialogue.js:1055`
- Ensiapulaveri. Peitto on lattialla ja peiton alla on märkä pyyhe. Heität pyyhkeen pois. Laveri näyttää yllättävän houkuttelevalta. — `js/dialogue.js:1057`
- Voisitko ottaa vähän päiväunia? — `js/dialogue.js:1057`
- Katsomon alla — `js/dialogue.js:1060`
- Katsomon alla on vanha jumppapatja ja kasa lippuja. Täällä on hiljaista ja varjoisaa. Yläpuolelta kuuluu kenkien töminää, mutta ei kukaan tule tänne. — `js/dialogue.js:1061`
- Voisit käydä pitkäkseen hetkeksi. — `js/dialogue.js:1061`
- Jääkaapissa on enää kaksi ketsuppipulloa ja yksi sinappi. Ei sen enempää hyvää. — `js/dialogue.js:1064`
- Ovenkahva! Ulko-ovi aukeaa nyt. — `js/dialogue.js:1069`
- Kaapin sisällä on Ramin salainen kansio. Kannessa lukee: "HÄÄT: EI PANIIKKIA." — `js/dialogue.js:1074`
- Sivu 1: "Tärkeintä: sormukset pysyvät bestmanilla. Jos hän antaa ne minulle, EI TASKUUN. Taskussa on reikä." — `js/dialogue.js:1075`
- Sivu 2: "Jos minua ei löydy, olen varmaan kalassa. Ei kukaan katoa oikeasti. Se vain näyttää siltä muiden silmissä." — `js/dialogue.js:1076`
- Sivu 3 (tussilla alareunassa): "Jos kaikki menee pieleen: älä juo enempää. Tee lista. Muista sinappi." — `js/dialogue.js:1077`
- Sinappi? Jokin liikahtaa muistissa ja menee takaisin nukkumaan. — `js/dialogue.js:1078`
- Kansio: "Muista sinappi." — `js/dialogue.js:1079`
- Kaappi on tyhjä, paitsi pölyä ja yksi väsynyt hämähäkki. Kansio on mukanasi. — `js/dialogue.js:1080`
- Sähkökatko! Kaapin elektroninen lukko ei saa virtaa, ja ovi lipsahtaa auki kuin ei olisi koskaan ollut kiinni. — `js/dialogue.js:1081`
- KOODI — `js/dialogue.js:1088`
- Peruuta — `js/dialogue.js:1088`
- Kaappi — `js/dialogue.js:1090`
- Piip. Väärä koodi. Lukko hymyilee ylimielisesti. — `js/dialogue.js:1091`
- Menet penkille makaamaan. Tanko on tuolla ylhäällä. Molemmat tangot. — `js/dialogue.js:1096`
- Kauppinen ottaa sinut pois penkiltä yhdellä kädellä ja laskee sarjan tehdyksi. — `js/dialogue.js:1096`
- Alasti ulos? Ei. Naapuri soittaa taas poliisille. Etsi ensin vaatteet. — `js/dialogue.js:1110`
- Kahva on paikoillaan. Ovi aukeaa. Maailma odottaa ulkona, ja sen mukana Rami. Ehkä. — `js/dialogue.js:1112`
- Haikea tango. Pokkari laulaa ovelta mukana. Väärin. — `js/dialogue.js:1117`
- Humppa. Kaikki osaavat sen, mutta kukaan ei myönnä sitä. — `js/dialogue.js:1118`
- Se soi aina kuusi kertaa putkeen. Kukaan ei tiedä, miksi. — `js/dialogue.js:1119`
- Pesonen katsoo muualle. — `js/dialogue.js:1120`
- Kukaan ei ehdi tanssia sitä loppuun. — `js/dialogue.js:1121`
- Jukeboksi soittaa: "{…}". Joku on maksanut tästä markan. Toivottavasti se oli vitsi. — `js/dialogue.js:1124`
- Mitä soitetaan? — `js/dialogue.js:1127`
- soi nyt — `js/dialogue.js:1128`
- Jukeboksi soittaa: " — `js/dialogue.js:1132`
- Tyhjä. Pirkko katsoo sinua. Tiedät kyllä, mitä teit. — `js/dialogue.js:1139`
- Krapula -15, promillet -0,2. — `js/dialogue.js:1149`
- Täytetty koira katsoo sinua. Sillä on parempi ilme kuin useimmilla asiakkailla. — `js/dialogue.js:1157`
- Vedät nuorasta. Kerimäen kirkonkellot soivat. Kolmetuhatta nelisataa istumapaikkaa värähtää. — `js/dialogue.js:1166`
- Ulkona joku alkaa itkeä ilosta. Liian aikaisin. — `js/dialogue.js:1167`
- Kellot soivat! Kerro Papille. — `js/dialogue.js:1169`
- Pyyhit taulun. Piirros katoaa. Jäljelle jää vain nolo olo ja liituhaju. — `js/dialogue.js:1178`
- Nurkassa oli pieni "K". Taiteilija oli signeerannut työnsä. Joku, jolla on tyyliä ja ehkä pyyhe. — `js/dialogue.js:1178`
- Taulu pyyhitty. Kerro Ijäkselle. Uusi vihje: Liitutaulun taiteilija [J] — `js/dialogue.js:1179`
- Taulu on puhdas. Siinä lukee vain "Pyyhitty". Täydellistä. — `js/dialogue.js:1182`
- Hauen jalusta on tyhjä. Kyltin alla on pyyhkeestä revitty lappu: "Lainassa. R." — `js/dialogue.js:1198`
- Helmi — `js/dialogue.js:1214`
- Erkko — `js/dialogue.js:1227`
- Reijo — `js/dialogue.js:1237`
- Sauna vei hajun. Reijo ei kommentoinut. Se oli ystävällistä. — `js/dialogue.js:1246`
- Sauna: krapula -40, promillet laskevat. Kello kului 45 min. — `js/dialogue.js:1250`
- ...Sanopa se. — `js/dialogue.js:1281`
- Sinussa on tänään jotakin lohdullista. Se saattaa olla olut. Kerron siis senkin: Rami tuoksui eilen hauelta jo iltamessussa. Pidin sitä vertauskuvana. — `js/dialogue.js:1285`
- Ja kuule, ku sie oot noin hyvällä tuulella: siulla oli kengät märät ja airot olalla. Mie aattelin, että ei kuulu miulle. — `js/dialogue.js:1290`
- Mie en puhu virka-aikaan. Käy illalla Wanhassa Koirassa, ku mie oon vapaalla. — `js/dialogue.js:1317`

## Muut reaktiot

- *Hirvi mulkaisee. Se ei näytä peloissaan olevalta.* — `js/banter.js:308`
- *Hirvi pureskelee jotain. Se on todennäköisesti Matin postilaatikko.* — `js/banter.js:309`
- *Hirvi puhaltaa nenästään. Se haisee metsältä ja kunnianhimolta.* — `js/banter.js:310`
- *Hirvi vilkaisee tietä ja sitten sinua. Se on vähän pettynyt molempiin.* — `js/banter.js:311`
- Ahven ei ota, hauki ei ota. Taisto ottaa, mutta vaan nokkaansa. — `js/banter.js:314`
- Mie oon kalastanu täällä nelkyt vuotta. Kalat on oppinu siitä enemmän ku mie. — `js/banter.js:315`
- Vene vuotaa. Mie en. Tai no, vähän. — `js/banter.js:316`
- Älä kerro Kostille, että mie annan kalaa ilmaseks. Sen mielestä se on rikos. — `js/banter.js:317`
- Onnea ja iloa! Ota kuohuviiniä. Ei, se loppu. Mutta onnea ja iloa! — `js/banter.js:320`
- Morsian on miun serkun tytär. Tai joku semmonen. Mie tulin vaan syömään. — `js/banter.js:321`
- Häät on ku hautajaiset, mutta ruoka on parempaa. — `js/banter.js:322`
- Missä se bändi on? Tuolla. Soittaa humppaa. Aina. — `js/banter.js:323`
- Päivää! — `js/banter.js:350`
- Moi. — `js/banter.js:350`
- Mitäs kuuluu? — `js/banter.js:350`
- Sie siinä. — `js/banter.js:351`
- Hei! Pukeudu! — `js/banter.js:354`
- Hei! Hidasta! — `js/banter.js:362`
- Miun polvi! — `js/banter.js:362`
- Juokse! — `js/banter.js:365`
- Kirkko käveli tänne. Se oli pahoillaan. — `js/banter.js:371`
- Sie oot kala. Mie oon myös kala. Kaikki ollaan kaloja. — `js/banter.js:372`
- Kuu on nakki. Kukaan ei uskonu miuta. — `js/banter.js:373`
- Hauki sano, että siulla on hieno nenä. — `js/banter.js:374`
- Maanantai on vuosi 1987 kolmen sekunnin ajan. — `js/banter.js:375`
- Pesonen on iso olut. Iso olut on Pesonen. — `js/banter.js:376`
- Taivas on lattialla. Katso alas! — `js/banter.js:377`
- Kaikki kellot soi taaksepäin. — `js/banter.js:378`
- Mikä siun nimi oli? Se on tiistai. — `js/banter.js:379`
- Mie nukun. Sie näet unta. Kumpi meistä on pubi? — `js/banter.js:380`
- Väritkö? Ne tuli takasin. Ne toi kaverit. — `js/banter.js:381`
- Jänikset pitää kokousta. Sie oot esityslistalla. — `js/banter.js:382`
- Miun varjo lähti kauppaan. Se ei oo palannu. — `js/banter.js:383`
- Kuuletko? Järvi laulaa. Se laulaa Kerimäen Kaiho, mutta takaperin. — `js/banter.js:384`
- Teillä ei ole vaatteita. Oletan, että tiedätte sen itsekin. — `js/banter.js:394`
- Katson nyt toisaalle. Päättäväisesti. — `js/banter.js:394`
- Teiltä puuttuu vielä jokin vaatekappale. En halua arvailla, mikä. — `js/banter.js:395`
- Te huojutte. Tai sitten minä huojun, mutta se olisi uutta. — `js/banter.js:396`
- Suosittelen vettä. Ja tuolia. Tässä järjestyksessä. — `js/banter.js:396`
- Vaikutatte reippaalta. Epäilyttävän reippaalta. — `js/banter.js:397`
- Näytätte siltä, että yö on ollut pitkä ja aamu vielä pidempi. — `js/banter.js:398`
- Kahvi auttaisi. Katumus auttaisi myös, mutta kahvi on nopeampaa. — `js/banter.js:398`
- Anteeksi, mutta te tuoksutte Jouhenjoelta. Kirkkoranta on aivan lähellä, ja se on ilmainen. — `js/banter.js:399`
- Näytätte siltä, että olette herännyt suihkun lattialta. Sen tunnistaa ryhdistä. — `js/banter.js:400`
- Ulkona sataa. Kerimäellä se ei ole sää vaan tapa. — `js/banter.js:401`
- Te valutte vettä lattialle. En kysy, mistä se on peräisin. — `js/banter.js:402`
- Poliisi kyseli teistä. Vastasin totuudenmukaisesti, etten ymmärrä teitä lainkaan. — `js/banter.js:403`
- Onko tuo ajoneuvo teidän? Se on pysäköity tavalla, jota en osaa kuvailla. — `js/banter.js:404`
- Kuulin, että ajoitte jonkun päälle. Sellaista ei pidä tehdä edes vahingossa. — `js/banter.js:407`
- Kuulin, että vietitte yön putkassa. Toivottavasti sänky oli edes tasainen. — `js/banter.js:408`
- Joku oli huonovointinen koulun lattialle. Ilpo on puhunut asiasta. Kovalla äänellä. — `js/banter.js:409`
- Joku oli nukahtanut kylälle aivan väärään paikkaan. Kuvaus muistutti teitä. — `js/banter.js:410`
- Kuulin, että ajoitte seinään. Seinä on kuulemma toipumassa. — `js/banter.js:411`
- Konstaapeli Jari kertoi sakostanne. Hän odottaa yhä maksua puhelimeensa. — `js/banter.js:412`
- Kirkonkellot soivat jälleen. Joku on vihdoin tehnyt jotakin hyödyllistä. — `js/banter.js:413`

## Tehtävät (vain hauen purija on pelissä käytössä, muut ovat pois päältä)

- Hic. Kultahammas lähti. Isoisän vanha. No ei oikeesti, mutta siltä se tuntu. — `js/sidequests.js:35`
- Se lähti eilen lentoon, ku nauroin Erkon tikanheitolle. Se lensi ulos ovesta ja kauas. Tai ehkä sisään. En mie muista. — `js/sidequests.js:36`
- Jos löydät sen kylältä, tuo se tänne. Mie maksan kuuen euron palkkion. Se on kaikki mitä miulla on. Ja sekin on lainattu. — `js/sidequests.js:37`
- Uusi tehtävä: Sepin kultahammas — `js/sidequests.js:38`
- Hic. Se on jossain ulkona. Kultainen. Kiiltää. Ku Pokkarin pää, mutta pienempi. — `js/sidequests.js:40`
- Miun HAMMAS! Anna tänne! Kuule, ei tää oo miun... tää on jonku muun... no mitä väliä. Tää on kultaa. — `js/sidequests.js:43`
- *klik* Näytänkö nyt viisaammalta? En? Hic. Okei. — `js/sidequests.js:44`
- Tässä kuus euroa ja yks vinkki: älä koskaan naura tikanheiton aikana. — `js/sidequests.js:45`
- Sepi maksoi 6 € kultahampaasta. — `js/sidequests.js:46`
- Uusi tehtävä: Hauki-murha — `js/sidequests.js:60`
- Todistajia on {…}/2. Kysy Tuulalta, Maunolta ja Aarolta, kuka puri haukea. Minua ei tarvitse epäillä. — `js/sidequests.js:64`
- Sinä — `js/sidequests.js:67`
- Tulppa saatu! Vene tarvitsee vielä airot ja tervan. — `js/sidequests.js:71`
- Todistajia: {…}/2. — `js/sidequests.js:81`
- Hic. Kuule. Mie tykkään Pirkosta. Mie oon tykänny siitä jo kolme vuotta. En mie oo sanonu. Miulla on vaan se kolmen euron velka. — `js/sidequests.js:95`
- Kukkia. Kukkia pitäis viedä. En mie uskalla. Etkö sie vois? Niitä kasvaa tuolla kylällä, mutta älä mene hautausmaalle. Tai mene. Ne on ilmasia. — `js/sidequests.js:96`
- Vie ne Pirkolle ja sano, että ne on "tuntemattomalta ihailijalta". Älä sano Matti. Älä missään nimessä sano Matti. — `js/sidequests.js:97`
- Uusi tehtävä: Kukkia Pirkolle — `js/sidequests.js:98`
- Hic. Ne kukat. Pirkolle. Tuntemattomalta. Hic. Älä unohda. — `js/sidequests.js:100`
- Pirkko sanoi, että se tietää kyllä, että ne oli siulta. — `js/sidequests.js:103`
- Hä?! Mistä?! Mie en... ai. Taisin kirjoittaa nimen kortin kulmaan. En muista. — `js/sidequests.js:104`
- Se tulee kuulemma katsomaan. Mie ilmotan itteni kuolleeks. Tai en. Tässä viis euroa. Joo, ota. — `js/sidequests.js:105`
- Matti maksoi 5 € kukkien kuljetuksesta. — `js/sidequests.js:106`
- Kukkia? "Tuntemattomalta ihailijalta"? Kulmassa lukee Matti, kaks sydäntä ja vähän sinappia. — `js/sidequests.js:114`
- Sano Matille, että mie tiiän. Ja että se on yhä kolme euroa velkaa. Mutta kyllä mie tuun katsomaan, ku on rauhallisempaa. — `js/sidequests.js:115`
- Kiitos. Ota tästä pullo. Ja varo hautausmaan kukkia, ne on Tauno-vainajan. — `js/sidequests.js:116`
- Hei, sie. Mie oon Kirkkorannan uimamestari. Ja mie oon tässä pyyhkeessä, ku miun uimahousut karkas. — `js/sidequests.js:126`
- Ne lähti Jouhenjokeen. Kukaan ei uskalla perään, enkä varsinkaan mie. — `js/sidequests.js:127`
- Jos haet ne, mie maksan viis euroa. Ne on sinisiä. Vähän ruskeita ne on nyt. — `js/sidequests.js:128`
- Uusi tehtävä: Uolevin uimahousut — `js/sidequests.js:129`
- Ne on joessa. Jouhenjoessa, kylän laidalla. Mene vaan. Haiset hetken. Se on hinta. — `js/sidequests.js:131`
- Miun UIMAHOUSUT! Voi, ne on... aika ruskeet. Ja ne haisee. Mutta ne on MIUN. — `js/sidequests.js:134`
- Haiset sie itteki. Mene lampeen. Mie en katso. — `js/sidequests.js:135`
- Hyvä, että pesit itses. Mie pesen nämä. Joskus. — `js/sidequests.js:135`
- Tässä viitonen ja mitali: "Uimamestarin ystävä". Pahvista, mutta silti. — `js/sidequests.js:136`
- Uolevi maksoi 5 €. — `js/sidequests.js:137`
- Kalaa! Tuoretta! No, tuoretta ennen ku nostit sen. {…} — `js/sidequests.js:147`
- Munat loppuivat. Kosti antaa lisää. — `js/sidequests.js:173`
- Opa huomasi! "HEI!" Muna meni hukkaan. — `js/sidequests.js:180`
- Opa — `js/sidequests.js:182`
- Opa karkotti sinut autonsa luota. Muna meni hukkaan. — `js/sidequests.js:182`
- Viides osuma! Palaa Kostin luo. — `js/sidequests.js:187`
- Mätsähti! Osumia {…}/5, munia {…}. — `js/sidequests.js:187`
- Hei. Sie. Miulla on... asia. Se ei oo uhkaus. Se on pyyntö. — `js/sidequests.js:225`
- Kolmannella luokalla mie tein Matille yhen jutun. Ei sillon anteeks pyydelty. — `js/sidequests.js:226`
- Tässä kirje. Kirjotin kolme kertaa ku kaks ekaa meni märiks. Vie Matille. Älä lue. Tai lue, mutta pidä turpas kii. — `js/sidequests.js:227`
- Uusi tehtävä: Pokkarin kirje — `js/sidequests.js:228`
- Kirje Matille. Wanhassa Koirassa tai kadulla. Se on aina jossaki. Mene. — `js/sidequests.js:230`
- No? ...Mitä se sanoi? — `js/sidequests.js:233`
- Matti sanoi, että on antanu anteeks jo vuonna 1998. Mutta kiitti kirjeestä. Ja että kahvit ois kivat. — `js/sidequests.js:234`
- ...Kahvit. Joo. Mie tuon kahvit. Mie tuon ne niinku mie teen kaiken: liian isosti. — `js/sidequests.js:235`
- Tässä kymmenen euroa. Ja kuule, sie oot kaveri. Kaveri saa joka päivä yhen oluen miun piikkiin. — `js/sidequests.js:236`
- Pokkari maksoi 10 €. Pokkari on nyt kaverisi. — `js/sidequests.js:237`
- Kaveri! Tässä päivän olut. Se on miun piikkiin. Miun piikki on isompi ku siun. — `js/sidequests.js:240`
- Mitä? Kirje? Pokkarilta? Hic. Se on... voi herran jestas. — `js/sidequests.js:248`
- "Hei Matti. Kolmannella luokalla mie työnsin siut vessaan ja jäin vahtimaan ovea. ...Anteeks." — `js/sidequests.js:249`
- Se on kaunein asia, minkä mie oon ikinä lukenu. Se on myös ainoo. Sano sille, että mie annoin anteeks jo vuonna 1998. Ja että kahvit ois kivat. — `js/sidequests.js:250`
- Matti vastasi. Kerro Pokkarille. — `js/sidequests.js:251`
- Hei, sie, hic. Miulla on uus ongelma. Miun kana on karannu. Maija. Se on ollu miun kaa kolme vuotta. — `js/sidequests.js:256`
- Se pelkää juoksijoita. Ja Pokkaria. Ja miuta, ku mie oon humalassa. En mie tiiä miks, en mie oo tehny sille mitään. Muuta ku laulanu. — `js/sidequests.js:257`
- Kävele rauhallisesti sen luo. Älä juokse. Se on kylällä jossaki, siellä keskellä tien varrella. Tuo Maija miulle, mie maksan kuus euroa. — `js/sidequests.js:258`
- Uusi tehtävä: Maija-kana — `js/sidequests.js:259`
- Maija on tuolla keskellä kylää. Kävele rauhassa. Älä juokse. Älä laula. — `js/sidequests.js:261`
- MAIJA! Voi sinua, sie pieni lentävä rouva. Hic. Sie oot kunnon kaveri. — `js/sidequests.js:264`
- Tässä kuus euroa. Ja tää siipi. Ei, se on sulka. Pidä sitä onnenkaluna. — `js/sidequests.js:265`
- Matti maksoi 6 € kanasta. — `js/sidequests.js:266`
- Hei, sie. Miulla on kriisi. Kellari on tyhjä. Tynnyrit on kylällä, ku joku... ei kysytä. — `js/sidequests.js:278`
- Kolme tynnyriä. Yks rannassa beachkenttien alla, yks tässä talon vieressä ja yks terveyskeskuksen takana. Ne on raskaita, ni sie hidastut. — `js/sidequests.js:279`
- Tuo ne tänne, nii mie maksan kaksitoista euroa. Ei, älä availe niitä. Ei, älä nuuhki. — `js/sidequests.js:280`
- Uusi tehtävä: Pesosen tynnyrit (0/3) — `js/sidequests.js:281`
- Kolme tynnyriä! Ja kaikki täysiä. En kysy kuka täytti. Tässä kaksitoista euroa. — `js/sidequests.js:284`
- Kellari on taas täynnä. Elämä on taas elämää. Ota olut. Ei, se on maksullinen. Mutta ota silti. — `js/sidequests.js:284`
- Pesonen maksoi 12 € tynnyreistä. — `js/sidequests.js:284`
- Tynnyrejä {…}/3. Ne on tuolla kylällä. Äläkä pysähdy välillä juomaan. Ei sie eikä tynnyrit. — `js/sidequests.js:286`
- Voi sinua. Kuule, mie tarviin apua. Vihkisormus on kadonnu. Se putosi järveen, ku mie tein... no, ku mie katsoin kuvaa. — `js/sidequests.js:297`
- Laiturin liepeillä. Kala nielaisi sen. Mie tiiän, ku näin sen. Kala katto miuta. Se oli iloinen. — `js/sidequests.js:298`
- Jos sie onkit sen, mie maksan viistoista euroa. Ja sie saat tulla häihin. Ei saa juua boolimaljasta. — `js/sidequests.js:299`
- Uusi tehtävä: Hillan sormus (onki, järvi) — `js/sidequests.js:300`
- Sormus on järvessä. Kala nielaisi sen. Käytä onkea laiturilla tai rannalla. Yöllä kalat on aktiivisempia. — `js/sidequests.js:302`
- SORMUS! Se on... se on vähän märkä. Ja vähän kalanhajunen. Mie rakastan sitä ihan yhtä paljon. — `js/sidequests.js:305`
- Tässä viistoista euroa ja kutsu: häät on huomenna. Tai ylihuomenna. Joskus. — `js/sidequests.js:306`
- Hilla maksoi 15 € sormuksesta. — `js/sidequests.js:307`
- Sepi: etsi hänen kultahampaansa kylältä. — `js/sidequests.js:315`
- Sepi: vie kultahammas hänelle (Wanha Koira). — `js/sidequests.js:316`
- Taisto: selvitä, kuka puri haukea (todistajia {…}/2: Tuula, Mauno, Aaro). — `js/sidequests.js:317`
- Pokkari: vie kirje Matille. — `js/sidequests.js:318`
- Pokkari: kerro, mitä Matti vastasi. — `js/sidequests.js:319`
- Matti: tuo Maija-kana kylältä (kävele, älä juokse). — `js/sidequests.js:320`
- Matti: vie Maija hänelle. — `js/sidequests.js:321`
- Pesonen: tuo tynnyrit kylältä Kerihoviin ({…}/3). — `js/sidequests.js:322`
- Hilla: onki hänen sormuksensa järvestä. — `js/sidequests.js:323`
- Hilla: vie sormus hänelle (kirkon luona). — `js/sidequests.js:324`
- Kosti: heitä munia Opan autoon Kerihovin pihalla, kun Opa ei näe ({…}/5, munia {…}). — `js/sidequests.js:325`
- Kosti: kerro, että auton konepelti on nyt aamiainen. — `js/sidequests.js:326`
- Uolevi: etsi hänen uimahousunsa Jouhenjoesta. — `js/sidequests.js:327`
- Uolevi: vie uimahousut hänelle (Kirkkoranta). — `js/sidequests.js:328`
- Matti: tuo kukkia Pirkolle (Wanha Koira) tuntemattomalta ihailijalta. — `js/sidequests.js:329`
- Pirkko: vie kukat hänelle. — `js/sidequests.js:330`
- Matti: kerro, että Pirkko tiesi. — `js/sidequests.js:331`
- Etsi Sepin kultahammas kylältä — `js/sidequests.js:338`
- Vie kultahammas Sepille (Wanha Koira) — `js/sidequests.js:339`
- Kysele todistajia (Järvikalastusmuseo, Wanha Koira, poliisi) — `js/sidequests.js:340`
- Vie kirje Matille — `js/sidequests.js:341`
- Kerro Pokkarille (Kerihovi) — `js/sidequests.js:342`
- Etsi Maija-kana kylältä ja kävele sen luo — `js/sidequests.js:343`
- Vie Maija Matille — `js/sidequests.js:344`
- Vie tynnyrit Pesoselle (Kerihovi) — `js/sidequests.js:345`
- Hae tynnyrit kylältä ({…}/3) — `js/sidequests.js:345`
- Onki sormus järvestä (laituri tai ranta) — `js/sidequests.js:346`
- Vie sormus Hillalle (kirkko) — `js/sidequests.js:347`
- Heitä munia Opan autoon ({…}/5), kun hän on pubissa — `js/sidequests.js:348`
- Hae lisää munia Kostilta — `js/sidequests.js:348`
- Kerro Kostille (Kerihovin piha) — `js/sidequests.js:349`
- Etsi Uolevin uimahousut Jouhenjoesta — `js/sidequests.js:350`
- Vie uimahousut Uoleville (Kirkkoranta) — `js/sidequests.js:351`
- Poimi kukkia kylältä — `js/sidequests.js:352`
- Vie kukat Pirkolle (Wanha Koira) — `js/sidequests.js:353`
- Kerro Matille (Wanha Koira) — `js/sidequests.js:354`

## Paikkojen ja esineiden nimet

- koulun piha — `js/world.js:19`
- hallin piha — `js/world.js:20`
- terveyskeskuksen piha — `js/world.js:21`
- kentän polku — `js/world.js:22`
- Nuotiosaari — `js/world.js:44`
- Kirkkoranta — `js/world.js:55`
- Jouhenjoki — `js/world.js:56`
- Kirkkoranta (uimaranta) — `js/world.js:70`
- Jouhenjoki (ei uimaan) — `js/world.js:71`
- Pukukoppi — `js/world.js:77`
- Kerimäen koulu — `js/world.js:79`
- Stadion — `js/world.js:80`
- Wanha Koira & Kermakannu — `js/world.js:81`
- KERIHOVI — `js/world.js:82`
- Nakkikioski — `js/world.js:84`
- Poliisiasema — `js/world.js:85`
- Terveyskeskus — `js/world.js:86`
- Liikuntahalli — `js/world.js:87`
- Marino — `js/world.js:89`
- Reijo — `js/world.js:104`
- Ilpo — `js/world.js:105`
- Pappi — `js/world.js:106`
- Raili — `js/world.js:107`
- Matti — `js/world.js:108`
- Häykkä — `js/world.js:109`
- Kalle — `js/world.js:112`
- Tuula — `js/world.js:113`
- Lasse — `js/world.js:114`
- Seppo — `js/world.js:116`
- Malinen — `js/world.js:121`
- Kauppinen — `js/world.js:124`
- Aune — `js/world.js:127`
- Tapio — `js/world.js:129`
- Näkykö evää? — `js/world.js:129`
- Opa — `js/world.js:133`
- Kosti — `js/world.js:134`
- Tapani — `js/world.js:136`
- Raija — `js/world.js:137`
- Uni-Kalle — `js/world.js:138`
- Hilla — `js/world.js:139`
- Näkykö Ramia? — `js/world.js:139`
- Uolevi — `js/world.js:140`
- Mie oon Kirkkorannan uimamestari. Ainoa uimari, ainoa mestari. — `js/world.js:141`
- Rami — `js/world.js:142`
- Kuus tuntia... — `js/world.js:142`
- Sinappia... — `js/world.js:142`
- Pokkari — `js/world.js:143`
- Kerihovi — `js/world.js:198`
- Jukeboksi — `js/world.js:230`
- Tikkataulu (heitä tikkaa) — `js/world.js:231`
- Pesonen — `js/world.js:234`
- Sepi — `js/world.js:235`
- Erkko — `js/world.js:236`
- Jorma — `js/world.js:238`
- Hmm. Ässä. — `js/world.js:238`
- Marketta — `js/world.js:240`
- Ridge — `js/world.js:243`
- Brooke — `js/world.js:245`
- Veijo — `js/world.js:247`
- Aino — `js/world.js:249`
- Kermakannu — `js/world.js:276`
- Täytetty koira — `js/world.js:277`
- Pirkko — `js/world.js:280`
- Viina-Aaro — `js/world.js:281`
- Toivo — `js/world.js:282`
- Hilkka — `js/world.js:284`
- Osmo — `js/world.js:286`
- Kellonnuora — `js/world.js:309`
- Hillan mummo — `js/world.js:312`
- Liitutaulu — `js/world.js:337`
- Ijäs — `js/world.js:340`
- Akvaario — `js/world.js:358`
- Hauki — `js/world.js:359`
- Taisto — `js/world.js:362`
- Katsomon alla — `js/world.js:369`
- Jumppapatja — `js/world.js:377`
- Olut — `js/world.js:399`
- Vesi — `js/world.js:400`
- Kahvi — `js/world.js:401`
- Lonkero — `js/world.js:402`
- Kossu — `js/world.js:403`
- Puruvesi — `js/world.js:404`
- Madot — `js/world.js:405`
- Sirkka — `js/world.js:408`
- Ilmoitustaulu — `js/world.js:429`
- Mauno — `js/world.js:432`
- Jääkaappi — `js/world.js:469`
- Vessa — `js/world.js:470`
- Peili — `js/world.js:471`
- Pöytä — `js/world.js:472`
- Laveri — `js/world.js:473`
- Sauna — `js/world.js:474`
- Ulko-ovi — `js/world.js:475`
- Ramin kaappi — `js/world.js:476`
- Vaaka — `js/world.js:500`
- Helmi — `js/world.js:503`
- Penkkipunnerrus — `js/world.js:519`
- Koripallo — `js/world.js:520`
- Pajatso — `js/world.js:539`
- Irmeli — `js/world.js:542`
- Se on uunissa! — `js/world.js:545`

## Kyltit

- PITSA — `js/render.js:234`
- KERIHOVI — `js/render.js:600`
- + OLUT — `js/render.js:604`
- KERMAKANNU — `js/render.js:617`
- MATIKKA: 2+2 = ??? — `js/render.js:644`
- IJÄS — `js/render.js:649`
- JÄRVIKALASTUSMUSEO — `js/render.js:659`
- K-MARKET — `js/render.js:666`
- Päivän tarjous: olut. Aina. — `js/render.js:667`
- EI ULKOKENKIÄ — `js/render.js:678`
- MARINO — `js/render.js:685`
- ETSINTÄKUULUTETTU — `js/render.js:695`
- SUNTIO RAMI — `js/render.js:698`
- KERIMÄKI KERIMÄKI — `js/render.js:712`
- Pyyhitty. Ijäs ei tiedä. — `js/render.js:1485`

## Kappaleet

- Sinä — `js/audio.js:177`
- Häykkä — `js/audio.js:179`
- Kerimäen Kaiho — `js/audio.js:335`
- Puruveden pohjamutaa — `js/audio.js:341`
- Ananaspitsa — `js/audio.js:345`
- Wanhan Koiran valssi — `js/audio.js:349`
- Rymyn polkka — `js/audio.js:353`

## Ajoneuvot

- Mopo — `js/config.js:43`
- Häykän vuokrapyörä — `js/config.js:49`
- Traktori — `js/config.js:56`

## Tallennus ja valikko

- Peli jatkuu. — `js/save.js:67`
- VALIKKO — `js/save.js:75`
- Jatka peliä — `js/save.js:77`
- Tallenna nyt — `js/save.js:78`
- peli tallentuu myös itsestään — `js/save.js:78`
- ei vielä tallennusta — `js/save.js:78`
- Asetukset — `js/save.js:79`
- äänet ja näyttö — `js/save.js:79`
- Ohjeet — `js/save.js:80`
- näppäimet ja vinkit — `js/save.js:80`
- Aloita alusta — `js/save.js:81`
- poistaa tallennuksen — `js/save.js:81`
- Peli tallennettu. — `js/save.js:84`
- Tallennus ei onnistunut (selaimen tila estää). — `js/save.js:84`
- ALOITETAANKO ALUSTA? — `js/save.js:89`
- Ei, jatka peliä — `js/save.js:90`
- Kyllä, poista tallennus ja aloita alusta — `js/save.js:90`
- ei voi perua — `js/save.js:90`

## Asetukset

- Äänet — `js/settings.js:18`
- Äänenvoimakkuus — `js/settings.js:19`
- Koko näyttö — `js/settings.js:21`
- päälle tai pois — `js/settings.js:21`
- Takaisin — `js/settings.js:22`
- ASETUKSET — `js/settings.js:24`

## Kosketusohjaus

- Muistikirja — `js/touch.js:38`
- Puhelin — `js/touch.js:38`
- Kartta — `js/touch.js:38`
- Vaihda nuoli — `js/touch.js:38`
- Valikko — `js/touch.js:38`
- Sulje: napauta E tai ✕ — `js/touch.js:139`
- ✕ lopeta — `js/touch.js:140`
- Pidä sormea ruudulla: ohita — `js/touch.js:141`
- Napauta aloittaaksesi — `js/touch.js:142`
- Napauta uudestaan — `js/touch.js:143`

## Päivitys

- Päivitä, kun et ole dialogissa tai valikossa. — `js/update.js:30`
- SKIP_WAITING — `js/update.js:34`
