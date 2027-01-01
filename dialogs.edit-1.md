# Kerimäki Noir: dialogit

Luotu skriptillä `tools/export-dialogue.js`. Jokainen osio näyttää, mitä pelaaja lukee eri tilanteissa. Murre on tarkoituksellista (mie/sie, ku, ei oo). `[VALINTA]` = pelaajalle avautuu valikko, `▸` = vaihtoehto.

## Reijo (`reijo`)

**Ensimmäinen kohtaaminen**

```
Reijo: Ahaa! Vaatteet päällä. Nyt sie näytät melekeen ihmiseltä. Melekeen.
Reijo: Mie kannoin sut eilen yöllä Kimmon kämpälle nukkumaan. Sie olit nukahtanu muurahaispesään. Selkä on vieläki kipee.
Reijo: Reijo nojaa haravaan ja pitelee kolisevaa pakettia.  [VALINTA]
  ▸ Sinä: "Missä Kimmo on?"  (jää valikkoon)
    Reijo: Se oli täälä eilen saunassa sun kanssa. Pakkas jotain pakettiin ja lähti ennen aamua itään päin, pyyhe päällä.
    Reijo: Se sano: "kierrätä kylällä, älä kysy". Mie en kysyny. Mie en kysy koskaan.
  ▸ Sinä: "Mitä eilen oikein tapahtu?"  (jää valikkoon)
    Reijo: Sie menit saunan jälkeen haukkaamaan happea ja kaavuit pesään. Kimmo peitteli sut lehdillä ja lähti.
    Reijo: Sie et muista mitään, niinku et koskaan. Ihan normaalia.
  ▸ Sinä: "Mikä se paketti on?"  (jää valikkoon)
    Reijo: En mie tiiä. Se kolisee. Älä availe.
  ▸ Sinä: "Mitä mun pitäis tehdä?"  (jatkaa eteenpäin)
    Reijo: Tee mulle palvelus. Vie tää paketti Ilpolle koululle.
    Reijo: Ilpo maksaa kuljetuksesta ja ohjaa sua eteenpäin. Näin täälä asiat hoituu.
    Reijo: Mopo on tien vieressä. En mie oo nähny mitään. Ota kahvia.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Reijo: Kimmo meni itään. Mene perään. Mulla on pihaa haravoitavana ja yks mies, joka ei lähe mihinkään.
```

**Kun kaikki vihjeet on löydetty**

```
Reijo: Paketti Ilpolle, koululle. Pohjosta tietä pitkin. Mene jo.
```

**Alasti**

```
Reijo: Jaaha. Taas joku könyää alasti Harjumajan pihalla. Kolmas viikko putkeen.
Reijo: Älä kato mua noin. En mie oo ottanu sun vaatteita. Ne on varmaan Kimmon kämpällä.
Reijo: Mene takasin portaita ylös ja laita jotain päälle. Ihan oikeesti.
```

## Ilpo (`ilpo`)

**Ensimmäinen kohtaaminen**

```
Ilpo: Ilpo, koulun talkkari. Ai paketti Reijolta. Kolisee kivasti.
Ilpo: Hmm. Ei tää mulle kuulu. Tää on Papin. Ne vaihtaa näitä keskenää ku kortteja.
Ilpo: Tässä 2 euroa kuljetuksesta. Vie se Papille kirkolle. Älä kysy mitä siinä on. Mie kysyin kerran.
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
Pappi: Tässä 3 euroa. Pidä se kolehtina. Ja jos joku kysyy, et nähnyt minua.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Pappi: Poikani. Tämä on maailman suurin puukirkko. Kolmetuhatta nelisataa istumapaikkaa.
Pappi: Viimeksi täällä oli väkeä yhtä paljon kuin sinulla on järkeä.
Pappi: Pappi odottaa hurskaasti.  [VALINTA]
  ▸ Sinä: "Voiko täällä saada anteeksi?"  (jää valikkoon)
    Pappi: Jumala antaa anteeksi. Europubin Pokkari ei.
    Pappi: Hitto, ampiainen! Vittu! ...Unohda, että kuulit tuon.
  ▸ Sinä: "Onko täällä jotain tekemistä?"  (jatkaa eteenpäin)
    Pappi: Kirkon kellot eivät ole soineet viikkoon. Suntio Kauko nukkuu penkissä, eikä kukaan ole saanut häntä hereille.
    Pappi: Mene kirkkoon ja soita kellonnuoraa. Maksan 3 euroa. Ja jos Kauko herää, älä kerro hänelle, että minä käskin.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Pappi: Kellonnuora on kirkon sisällä, vasemmalla. Vedä. Voimalla.
```

**Tehtävä kello = 2**

```
Pappi: Kellot soivat! Koko kylä kuuli. Jopa Kauko heräsi. Hetkeksi.
Pappi: Tässä 3 euroa. Jumala kiittää, ja minä myös.
```

## Raili (`raili`)

**Ensimmäinen kohtaaminen**

```
Raili: Kuules nuori mies! Mikäs paketti se siinä on? Anna tänne.
Raili: ...Voi hyvänen aika. Ei tää oo mun. Tää on Matin. Se unohti tän tänne 1994.
Raili: Tässä 2 euroa. Vie se Matille. Se on Wanhan Koiran terassilla. Tai sen alla.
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
Matti: Voi vittu. Tää ei oo mun. Tää on Nalle-Pekka. Pokkarin Nalle-Pekka. Se nukkuu sen kanssa vieläkin.
Matti: Pokkari, se koulukiusaaja. Hukkas sen vuonna -97 ja oli sen jälkeen kuukauden ihan rikki. Koko koulu muistaa.
Matti: Tässä 2 euroa. Vie se Pokkarille Europubin ovelle. Mutta älä katso sitä silmiin. Ja älä naura. Tai naura, mutta vasta ku se on kääntäny selän.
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

**Tehtävä kana = 1**

```
Matti: Maija on tuolla keskellä kylää. Kävele rauhassa. Älä juokse. Älä laula.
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
Håykkä: Hoh! Pyörä tarttee öljyä. Ja mie tarttisin lisää viiniä.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Håykkä: Älä aja traktorilla mun yli. Viimeksi se oli Sepi. Se istuu yhä siinä jakkaralla.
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
Håykkä: Pirkko ja Matti. Siitä ei sanota mitään. Hoh hoh. Siitä sanotaan kaikki.
```

**Humalassa (1,8 ‰)**

```
Håykkä: Hoh, sie näytät kahtena. Ota vettä. Tai viinaa. Sama.
Håykkä: Älä aja traktorilla mun yli. Viimeksi se oli Sepi. Se istuu yhä siinä jakkaralla.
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
Tuula: Tuula. Nakkikioski. Nakki ja sinappi, 3 euroa. Ei ketsuppia. Ketsuppi on lapsille.
Tuula: Ensimmäinen on aina parasta. Toinen on kokemus. Kolmas on elämäntapa.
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

**Tehtävä paketti = 1**

```
Tuula: Ota. Syö. Älä kysy mistä liha on.
```

**Tehtävä murha = 1**

```
Tuula: Tuula. Nakkikioski. Nakki ja sinappi, 3 euroa. Ei ketsuppia. Ketsuppi on lapsille.
Tuula: Ensimmäinen on aina parasta. Toinen on kokemus. Kolmas on elämäntapa.
Tuula: "Taisto osti viime viikolla kolme nakkia ja pyys haarukkaa. Haarukkaa! Nakkien kanssa!"
Tuula: Todistajia: 1/2.
```

**Humalassa (1,8 ‰)**

```
Tuula: Tuula. Nakkikioski. Nakki ja sinappi, 3 euroa. Ei ketsuppia. Ketsuppi on lapsille.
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
Seppo: Seppo. Kävelen tätä tietä päivittäin. Ei syytä. Se on vain tie.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Seppo: Sie haiset kahvilta ja huonoilta päätöksiltä. Tervetuloa.
```

```
Seppo: Tie jatkuu. Mie en välttämättä.
```

```
Seppo: Ei mulla oo mitään uutta. Vanhaa on.
```

```
Seppo: Hm. Asfaltti on tänään kostea.
```

## Aune (`aune`)

**Ensimmäinen kohtaaminen**

```
Aune: Aune. Mie käyn kaupassa. Kauppa on kiinni. Mie käyn silti.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Aune: Ovi ei auennu tänäänkään. Ehkä huomenna.
```

```
Aune: Onneks en tarvinnu mitään. Paitsi maitoa.
```

```
Aune: Sirkka varmaan vitsailee taas. Pitää odottaa.
```

```
Aune: No? Ootko menossa sisään? Yritä sieki.
```

## Tapio (`tapio`)

**Ensimmäinen kohtaaminen**

```
Tapio: Tapio. Mie etsin kalaa. Se on kyllä museossa. Mutta mie etsin silti.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Tapio: Näkykö evää?
```

```
Tapio: Päivällä ne piilottelee. Ihan varmasti.
```

```
Tapio: Hauki ei voi olla kaukana. Ei tää oo mikään valtameri.
```

```
Tapio: Jos näet suomuja, ilmota.
```

## Opa (`opa`)

**Ensimmäinen kohtaaminen**

```
Opa: Opa. Mulla on Saab, vuosimallia 1991. Täysin ongelmaton. Älä vaan kato liian läheltä, se vaistoaa sen.
Opa: Joo, vähäsen mie oon velkaa kalasta. Mutta kala on jo syöty. Velka on... käsitteellinen.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Opa: Hyvää oli. Maksan sitte ku se kasvaa takasin.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Opa: Jos kuulet jonku kyselevän rahaa, en mie oo täälä.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Opa: Mun auto on ku lapsi, joka ei koskaan puhu takasin.
```

**Tehtävä opaHits = 1**

```
Opa: Mitä ihmettä?! Munaa! Mun autossa on MUNAA!
Opa: Kuka sen on tehny? Mie vartioin tästä lähtien. Tai oon vartioinu koko ajan. Mutta joku onnistu.
```

**Tehtävä opaHits = 1**

```
Opa: Joku on heittäny munia mun Saabiin! Kuka tekee tommosta?!
Opa: Mie epäilen kanaa. Tai naapuria. Tai kanan naapuria.
```

**Tehtävä opaHits = 3**

```
Opa: Mun auto on täynnä munaa! MUNAA! Kuka heittää munia autoon?!
Opa: Sie et varmaan oo nähny ketään? Joku pitkä tai lyhyt tai... joku? Kana?
```

**Tehtävä opaHits = 3**

```
Opa: Keltuaisesta on tullu ruostetta. Mun Saab tuoksuu ku aamiainen!
Opa: Kuka sen on tehny? Mie kysyn joka ikiseltä. Sie oot seuraava.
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
    Kosti: Hyvä. Tässä kuus munaa. Heitä niitä Opan autoon. Viis osumaa riittää.
    Kosti: Mutta heitä ku Opa ei nää. Se ramppaa pubin ja auton väliä.
    Kosti: Ku se on sisällä, auto on vapaa. Ku se on ulkona, se näkee kaiken. Ei se oo fiksu, mutta silmät sillä on.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Kosti: Viis osumaa. Muna lentää ku Opa ei näe. Munia: 6, osumia: 0/5.
```

**Tehtävä fishN = 1**

```
Kosti: Kalaa! Tuoretta! No, tuoretta ennen ku nostit sen. 1 kala, 0 euroa. Kaupat.
```

**Tehtävä fishN = 2**

```
Kosti: Kalaa! Tuoretta! No, tuoretta ennen ku nostit sen. 2 kalaa, 0 euroa. Kaupat.
```

**Tehtävä fishN = 3**

```
Kosti: Kalaa! Tuoretta! No, tuoretta ennen ku nostit sen. 3 kalaa, 0 euroa. Kaupat.
```

**Tehtävä opa = 1**

```
Kosti: Munat loppu? Tässä kolme lisää. Kaks euroa. Älä suutu, kuluja on.
```

**Tehtävä opa = 2**

```
Kosti: Kuulin jo. Koko kylä puhuu autosta, joka on ku omelettipannu.
Kosti: Tässä kaksitoista euroa. Rahaa en saanu, mutta hyvän mielen sain. Melekeen sama.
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
Tapani: Yöllä järvi on ihan eri paikka. Se kertoo asioita.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Tapani: Kolmekymmentä vuotta tässä. Saalis: yks saapas ja elämänviisaus.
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
Hilla: En mie tiiä, onko mulla kylmät jalat vai kylmät kengät.
```

**Tehtävä sormus = 3**

```
Hilla: Väittävät että häät on elämän onnellisin päivä. Propagandaa.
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
Uolevi: Ne on joessa. Jouhenjoessa, kylän eteläpuolella. Mene vaan. Haiset hetken. Se on hinta.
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

## Kimmo (`kimmo`)

**Ensimmäinen kohtaaminen**

```
Sinä: Vanhan nuotion ääressä nukkuu mies pyyhkeessä. Kainalossa on täytetty hauki, ympärillä lojuu nakinkääreitä.
Sinä: Kimmo.
Sinä: KIMMO.
Kimmo: Mmh... hauki... ei... mitä? Kuka? Paljonko kello on?
Kimmo: Sie! Sie oot elossa! Mie luulin, että sie kuolit saunassa!
Kimmo: Kimmo hieroo silmiään ja hymyilee liikaa.  [VALINTA]
  ▸ Sinä: "Sie jätit mut muurahaispesään."  (jää valikkoon)
    Kimmo: Itte sie lähit! Sanoit hakevas happea ja kaavuit pesään. Mie peittelin lehdillä — jos ei se oo ystävyyttä, nii ei mikään.
    Kimmo: Reijo kai sut sieltä nosti sitte? Hyvä mies. Selkä sillä tosin on kipee.
  ▸ Sinä: "Miks sulla on museon hauki?"  (jää valikkoon)
    Kimmo: Sie sanoit eilen, että hauki kuuluu järveen. Mie olin samaa mieltä. Se oli ainoo asia, mistä myö oltiin koko iltana samaa mieltä.
    Kimmo: Mie soudin tänne Nuotiosaareen, tein vanhaan nuotiopaikkaan tulen ja yritin työntää haukea järveen. Mutta hauki kellui. Sitte mie nukahin. Se kattoo mua vieläki.
  ▸ Sinä: "Miten sie edes tänne pääsit?"  (jää valikkoon)
    Kimmo: Taiston toisella veneellä. Se on semmonen, joka ei sinänsä uppoo. Se vaan käyttäytyy ku vene, joka aikoo upota.
    Kimmo: Mie jätin sen rantaan. Se on... joo, se ajelehti tuonne. Sie tulit varmaan jollain muulla.
  ▸ Sinä: "No niin. Mitä sie nyt aiot?"  (jatkaa eteenpäin)
    Kimmo: Ja se nalle... Eiks se oo vielä menny Pokkarille? Voi ei. Se oli ainoo osa suunnitelmasta, minkä mie tiesin menevän pieleen.
    Kimmo: Ei mulla mitää suunnitelmaa ollu. Mie vaan yritin voittaa vedon.
    Kimmo: Hei, vielä yks juttu. Anteeksi, mutta... mikä sun nimi oli? Mie kysyin kolme kertaa eilen, ja sie sanoit joka kerta eri.
    Sinä: ...
    Kimmo: Okei. Hauki ensin. Mitä myö tehhään sille?
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Sinä: Vanhan nuotion ääressä nukkuu mies pyyhkeessä. Kainalossa on täytetty hauki, ympärillä lojuu nakinkääreitä.
Sinä: Kimmo.
Sinä: KIMMO.
Kimmo: Mmh... hauki... ei... mitä? Kuka? Paljonko kello on?
Kimmo: Sie! Sie oot elossa! Mie luulin, että sie kuolit saunassa!
Kimmo: Kimmo hieroo silmiään ja hymyilee liikaa.  [VALINTA]
  ▸ Sinä: "Sie jätit mut muurahaispesään."  (jää valikkoon)
    Kimmo: Itte sie lähit! Sanoit hakevas happea ja kaavuit pesään. Mie peittelin lehdillä — jos ei se oo ystävyyttä, nii ei mikään.
    Kimmo: Reijo kai sut sieltä nosti sitte? Hyvä mies. Selkä sillä tosin on kipee.
  ▸ Sinä: "Miks sulla on museon hauki?"  (jää valikkoon)
    Kimmo: Sie sanoit eilen, että hauki kuuluu järveen. Mie olin samaa mieltä. Se oli ainoo asia, mistä myö oltiin koko iltana samaa mieltä.
    Kimmo: Mie soudin tänne Nuotiosaareen, tein vanhaan nuotiopaikkaan tulen ja yritin työntää haukea järveen. Mutta hauki kellui. Sitte mie nukahin. Se kattoo mua vieläki.
  ▸ Sinä: "Miten sie edes tänne pääsit?"  (jää valikkoon)
    Kimmo: Taiston toisella veneellä. Se on semmonen, joka ei sinänsä uppoo. Se vaan käyttäytyy ku vene, joka aikoo upota.
    Kimmo: Mie jätin sen rantaan. Se on... joo, se ajelehti tuonne. Sie tulit varmaan jollain muulla.
  ▸ Sinä: "No niin. Mitä sie nyt aiot?"  (jatkaa eteenpäin)
    Kimmo: Ja se nalle! Pokkari sai sen, eiks? En mie oo kuullu mitään kauheeta. Se on hyvä merkki. Tai sitte se kuuluu vasta kohta.
    Kimmo: Ei mulla mitää suunnitelmaa ollu. Mie vaan yritin voittaa vedon.
    Kimmo: Hei, vielä yks juttu. Anteeksi, mutta... mikä sun nimi oli? Mie kysyin kolme kertaa eilen, ja sie sanoit joka kerta eri.
    Sinä: ...
    Kimmo: Okei. Hauki ensin. Mitä myö tehhään sille?
```

## Pokkari (`pokkari`)

**Ensimmäinen kohtaaminen**

```
Pokkari: Mitä sulla on tuossa? ...
Pokkari: ...
Pokkari: NALLE-PEKKA. Mistä sie...! Kuka on nähnyt tän?! Sie oot nähnyt tän?!
Pokkari: Pokkari nyyhkii. Iso mies, pieni nalle. Molemmat näyttää yllättävän lempeiltä.
Pokkari: Kimmo. Se oli Kimmo. Se vei Nalle-Pekan viime yönä ja juoksi järvelle päin, pyyhe päällä. Mie tapan sen.
Pokkari: Jos löydät sen ennen mua, sano että Pokkari haluaa vain jutella. Tai älä sano.
Pokkari: Pokkari niistää nenänsä hihaan.  [VALINTA]
  ▸ Sinä: "Onko sulla muita pehmoleluja?"  (jää valikkoon)
    Pokkari: EI. ...Yks pupu. Mutta se on eri asia. Se on ihan eri asia.
  ▸ Sinä: "Mitä mie saan tästä?"  (jatkaa eteenpäin)
    Pokkari: Okei. Kuuntele. Tää ei koskaan tapahtunu. Tässä 5 euroa. Ja ovet on sulle aina auki.
    Pokkari: Ja jos Matti kertoo jollekin... Ei. Matti ei kerro. Mie käyn Matin luona. Pelkästään juttelemassa.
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
Pokkari: Narikkamaksu 2 €. Ei, sulla ei oo takkia. Ei se haittaa. Sie oot kasvanu. Vähän.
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
Sinä: Pesonen, muistatko eilisen? Mie ja Kimmo?
Pesonen: Kimmo? Pitkä, virnuilee liikaa, ei maksa? Kaks pitsaa ja yheksän kaljaa piikissä. Lupas maksaa myöhemmin.
Pesonen: Sitte se sano hoitavansa Pokkarin asian. Pokkari seisoi oven vieressä ja kuuli kaiken. Siitä asiasta ei oo sen jälkeen puhuttu.
```

**Kun kaikki vihjeet on löydetty**

```
Pesonen: Pesonen. Europub. Olutta, shotteja ja pitsaa. Ei kysymyksiä, paitsi jos kysyt Sepistä.
```

```
Pesonen: Pesonen palvelee. Tai ainaki seisoo tässä.
```

```
Pesonen: Tiski on auki. Niinku aina.
```

```
Pesonen: Mitä saisi olla?
```

**Tehtävä tynnyri = 1**

```
Pesonen: Tynnyrejä 0/3. Ne on tuolla kylällä. Äläkä pysähdy välillä juomaan. Ei sie eikä tynnyrit.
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

## Jorma (`jorma`)

**Ensimmäinen kohtaaminen**

```
Jorma: Jorma. Mie pelaan korttia itseäni vastaan. Voitan aina. Häviän aina. Tasapeli on epätodennäköinen.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Jorma: Hmm. Ässä.
```

```
Jorma: Kukaan ei huijaa, ku on yksin. Paitsi mie.
```

```
Jorma: Tää on sentään pelkkää urheilua.
```

```
Jorma: Pahus. Hävisin taas ittelleni.
```

## Marketta (`marketta`)

**Ensimmäinen kohtaaminen**

```
Marketta: Marketta. Käyn täällä joka päivä neljältä terapiassa. Pesonen ei vaan oo vielä hoksannu olevansa terapeutti.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Marketta: Mie en oo humalassa. Mie oon vaan ilmava.
```

```
Marketta: Pesonen, sie oot ihmisen paras ystävä.
```

```
Marketta: Tänään on ollu vaikee päivä. No ei oikeesti, mutta siltä tuntuu.
```

```
Marketta: Yksi pieni vielä.
```

## Reino (`reino`)

**Ensimmäinen kohtaaminen**

```
Reino: Reino. Mie tulin tänne hakemaan tupakkaa. Tää on pubi. Mie tuun aina väärään paikkaan. Se on mun erikoisala.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Reino: Tupakkaa en saanu. Sain kaljaa. Melekeen sama.
```

```
Reino: Kello on kohta jotain.
```

```
Reino: Hyvä biisi. Aina sama.
```

```
Reino: Oliks tää se kioski?
```

## Lea (`lea`)

**Ensimmäinen kohtaaminen**

```
Lea: Lea. Mie ootan Reinoa. Se istuu tuossa selän takana. Kolmatta vuotta mennään.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Lea: Älä kato mua. Kato taulua.
```

```
Lea: Pesonen, yks lisää, ja sano Reinolle että mie oon kiireinen.
```

```
Lea: Ihan sama, mie oon täällä.
```

```
Lea: Ei se vieläkään huomannu.
```

## Veijo (`veijo`)

**Ensimmäinen kohtaaminen**

```
Veijo: Veijo. Mie odotan biljardivuoroa. Erkko pelaa yksin. Se on pelannu samaa peliä kolme päivää. Mie odotan.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Veijo: Seuraava vuoro. Tai ylihuomenna.
```

```
Veijo: Erkko, sie et voi pelata mustalla ja valkosella.
```

```
Veijo: Mie oon ylpeä odottaja.
```

```
Veijo: Keppi on jo lämmin.
```

## Aino (`aino`)

**Ensimmäinen kohtaaminen**

```
Aino: Aino. Mie oon kyläkirjailija. Kirjoitan kirjaa kylän asukkaista. Sie oot luku seitsemän. "Se, joka ei muista." Hyvä nimi.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Aino: Älä liiku, mie luonnostelen sua.
```

```
Aino: Tää menee kirjaan.
```

```
Aino: Hmm. Hyvä repliikki. Kirjotan sen muistiin.
```

```
Aino: Luku kahdeksan alkaa olla valmis.
```

## Pirkko (`pirkko`)

**Ensimmäinen kohtaaminen**

```
Pirkko: Pirkko. Wanhan Koiran emäntä. Täällä on oltu vuodesta 1993.
Pirkko: Matti on kolme euroa velkaa kermakannusta. Peri se pois, saat kolme euroa provikkaa. Kuka näitä laskee.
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

## Viina-Aaro (`aaro`)

**Ensimmäinen kohtaaminen**

```
Viina-Aaro: Aaro. Viina-Aaro. Kysy mitä vaan Wanhasta Koirasta. Mie tiiän kaiken.
Viina-Aaro: Esimerkiks koira on nimeltää Rymy. Se on täytetty. Se oli täytetty jo ennen ku se kuoli. Pitkä tarina.
Viina-Aaro: En mie maksa koskaan mitään. Mie oon paikka, en asiakas.
Sinä: Muistatko Kimmon? Pitkä, hymyilee liikaa. Oli täälä eilen illalla.
Viina-Aaro: Kimmo... joo, jotaki muistan. Muistaisin paremmin, jos mun kurkkua kostutettais. Ei oo pakko. Vaan tosi suositeltavaa.
```

**Kun kaikki vihjeet on löydetty**

```
Viina-Aaro: Istu. Mie kerron sulle kaiken uuestaan.
```

```
Viina-Aaro: Mitä sie tiiät Koirasta? Et mitään. Mie kerron.
```

**Tehtävä murha = 1**

```
Viina-Aaro: Aaro. Viina-Aaro. Kysy mitä vaan Wanhasta Koirasta. Mie tiiän kaiken.
Viina-Aaro: Esimerkiks koira on nimeltää Rymy. Se on täytetty. Se oli täytetty jo ennen ku se kuoli. Pitkä tarina.
Viina-Aaro: En mie maksa koskaan mitään. Mie oon paikka, en asiakas.
Sinä: Muistatko Kimmon? Pitkä, hymyilee liikaa. Oli täälä eilen illalla.
Viina-Aaro: Kimmo... joo, jotaki muistan. Muistaisin paremmin, jos mun kurkkua kostutettais. Ei oo pakko. Vaan tosi suositeltavaa.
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
Toivo: Kermakannu, kiitos. Ei, vitsi. Pieni kuppi.
```

```
Toivo: Rymy ei syö mitään. Siksi se on niin pitkäikäinen.
```

```
Toivo: Hyvä poika. Ei, ei sie. Koira.
```

```
Toivo: Se on pysyny paikallaan koko päivän. Hyvä.
```

## Hilkka (`hilkka`)

**Ensimmäinen kohtaaminen**

```
Hilkka: Hilkka. Mie tulen tänne joka pyhä. En juomaan. Kuuntelemaan. Täällä kuulee kaiken ennen ku se on tapahtunu.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Hilkka: Se Pokkarin nalle... no, ei mitään.
```

```
Hilkka: Hiljaa. Kuuntelen.
```

```
Hilkka: Hyvä juoru ei vanhene.
```

```
Hilkka: Kerro sitte ku jotain oikeesti tapahtuu.
```

## Osmo (`osmo`)

**Ensimmäinen kohtaaminen**

```
Osmo: Osmo. Istun tässä ku tuolit on ilmasia. Kalja maksaa, nii mie vaan istun.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Osmo: Ei kukaan nouse ylös ilman syytä.
```

```
Osmo: Joku pyöräilee ulkona. Häiritsevää.
```

```
Osmo: Istua on hienoa.
```

```
Osmo: Tää tuoli ei petä.
```

## Kauko (`kauko`)

**Ensimmäinen kohtaaminen**

```
Kauko: Kauko. Suntio. Zzz... hm? Mitä? Mie vaan lepuutin silmiä.
Kauko: Kolmetuhatta nelisataa istumapaikkaa, ja mie oon kokeillu kaikkia. Tää on pehmein. Kellot... joo. Ne soitetaan joskus, ku pappi huutaa.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Kauko: Zzz... aamen... zzz...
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

**Tehtävä murha = 1**

```
Sinä: Taisto. Tuula näki sinut ostamassa haarukkaa. Mauno näki sinut kävelemässä museolle pyjamassa. Hammasjäljet ovat sinun leuastasi.
Taisto: ...
Taisto: Minä en... ei. Minä en... joo. Joo, se olen minä. Minä olen unissakävelijä. Heräsin aamulla ja suussa oli kalaa.
Taisto: Luulin sitä uneksi, kunnes näin hauen pyrstön. En voi kertoa tätä edes museon omistajalle.
Taisto: Tässä kahdeksan euroa. Älä kerro kenellekään, että tiedät. Äläkä muistuta minua itseäni.
```

**Tehtävä murha = 1**

```
Taisto: Jos kuulet kalan puhuvan, sinun pitää lopettaa juominen. Tai ei. Pidetään vain hauskaa.
```

## Sirkka (`sirkka`)

**Ensimmäinen kohtaaminen**

```
Sirkka: Sirkka Sairanen. Sairasen kauppa, perustettu 1974. Tavaraa on, ja ku ei oo, tilataan. Tilataan ja sitte odotetaan.
Sirkka: Kassalle maksetaan, ei hyllylle. Ei tää oo mikään itsepalvelu. No, oli se vitsi. Hyvä vitsi.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Sirkka: Päivää. Tai iltaa. Ostamaanko vai katsomaan, miten kallista kaikki on?
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Sirkka: Pullot palautetaan tuonne koneeseen. Pantti on pantti. Se on periaatekysymys.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Sirkka: Älä koske pakastealtaaseen. Siellä on Pokkarin salainen varasto.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Sirkka: Lehti tuli tänä aamuna. Tai ei tullu. Se on aina sama lehti.
```

## Mauno (`mauno`)

**Ensimmäinen kohtaaminen**

```
Mauno: Mauno. Poliisimestari. Tai ainoa poliisi, joka asemalla on. Jari on kentällä.
Mauno: Täälä ei tapahu mitään. Viimeks vuonna -97 ku Pokkarin nalle katos.
Mauno: Jos ajat humalassa, Jari ottaa sut kiinni. Jos ajat tosi humalassa, Jari ei ota, mutta mie otan.
Mauno: Kimmo? Ei oo ilmoitettu kadonneeks. Eikä oo tarvinnukkaan.
Mauno: Mie sanoin Jarille: jos Kimmo ilmestyy, ilmota. Jari sano: kuka Kimmo? Mie sanoin: just se.
Mauno: Mutta jos näet Pokkarin ensin, juokse. Se on poliisin neuvo.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Mauno: Jos Håykkä kysyy, en mie oo nähny mitään.
```

```
Mauno: Putka on tyhjä. Haluutko vuokrata?
```

```
Mauno: Kahvia? Ei oo kahvia. Jari joi sen.
```

```
Mauno: Täälä on rauhallista. Se on mun työ, pitää täälä rauhallista.
```

**Tehtävä murha = 1**

```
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
Helmi: Lääkäri on lounaalla. Hän on ollut lounaalla vuodesta 2009. Hän syö hitaasti.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Helmi: Hyvää päivää. Onko tulossa ruumiinosa vai pelkkä sielu? Sieluille ei ole vastaanottoa.
```

**Myöhemmät kerrat (satunnaiset repliikit)**

```
Helmi: Ei, pitsaa me ei anneta. Mutta jos kaadut kunnolla, saat kahvia. Se on melkein sama asia.
```

**Humalassa (1,8 ‰)**

```
Helmi: Sinä haisit jo ennen kuin tulit ovesta. Istu. Ei, ei sinne, siinä on pyörätuolin paikka. Siinä on pyörätuoli.
```

## Esineet ja paikat (pelaaja puhuu itsekseen)

### wc

```
Sinä: Vessanpytyn takana on tyhjä pizzalaatikko, ja laatikossa lukee "Kimmo + minä, ei kerrota Pokkarille". Muuta siinä ei lue.
```

### peili

```
Sinä: Peilissä on joku, joka näyttää ihmiseltä. Melkein. Hampaissa on nakin kääre.
```

### poyta

```
Sinä: Pöydällä on tyhjä pizzalaatikko, yksi olut ja lappu: "Takaisin kohta. K." Lapun alareunassa on öljytahra ja ranskalainen piirros kalasta.
Sinä: Kohta voi tarkoittaa mitä tahansa. Se on Kimmon lempisana.
```

### sanky

```
Sinä: Kimmon sänky. Et ole väsynyt etkä humalassa. Ei nyt.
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
Sinä: Ovenkahva. Jääkaapissa. Voirasian vieressä. Kimmo on selvästi ajatellut jotain.
Sinä: Pidät sen kädessäsi hetken. Se on kylmä. Se on varmasti ainoa asia tässä kämpässä, joka on.
Sinä: Myös yksi olut kaapin ovessa. Otat sen. Se on aamu, ja olet itsekin vain ihminen.
```

### kaappi

```
Sinä: Kimmon lukittu kaappi. Elektroninen lukko, nelinumeroinen koodi.
Sinä: Ovessa on tarra Kimmon käsialalla: "Koodi = se vuosi, jolloin lempikauppani perustettiin. Älä unohda."
Sinä: Mikä se kauppa oli, ja mikä vuosi?
```

### ovi

```
Sinä: Ulko-ovessa on reikä, jossa kahvan pitäisi olla. Kuka vie ovenkahvan? Kimmo vie ovenkahvan.
Sinä: Katso keittiöstä. Tai jääkaapista. Tai mistä vain, minne kukaan järkevä ei ovenkahvaa laittaisi.
```

### jukebox

```
Sinä: Jukeboksi soittaa: "Puruveden pohjamutaa" kuusi kertaa putkeen.
```

```
Sinä: Jukeboksi soittaa: jotain, mikä kuulostaa ananaspitsalta.
```

```
Sinä: Jukeboksi soittaa: "Kerimäen Kaiho" (humppaversio).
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
Sinä: Se kuiskaa jotain. Jotain Pokkarista. Ja nallesta.
```

### hauki

```
Sinä: Täytetty hauki. 1,3 metriä. Silmät seuraavat sinua. Pidät kiinni lompakostasi.
```

### hylly_olut

```
Sinä: Olut. Hylly on puoliksi tyhjä. Joku kävi aiemmin. Se olit sinä, ehkä.
Sinä: Maksat 4 € kassalle ja otat sen mukaan.
```

### hylly_vesi

```
Sinä: Vesi. Kerimäellä sitä tulee myös hanasta, mutta tämä on pullossa. Se on hienompaa.
Sinä: Maksat 1 € kassalle ja otat sen mukaan.
```

### hylly_kahvi

```
Sinä: Kahvi. Pannukahvia termoksessa. Sirkka keitti sen viime viikolla.
Sinä: Maksat 2 € kassalle ja otat sen mukaan.
```

### hylly_lonkero

```
Sinä: Lonkero. Maistuu limsalta, mutta potkii kuin muuli. Tiedät sen jo.
Sinä: Hinta 5 €. Sulla on 4 €. Sirkka katsoo sua kassalta. Hän ei sano mitään. Se on pahinta.
```

### hylly_lehti

```
Sinä: Lehtiteline. Puruvesi on ainoa lehti, jota kylällä painetaan. Se on myös ainoa, jota luetaan.
Sinä: Maksat 1 € kassalle ja otat sen mukaan.
```

### hylly_mato

```
Sinä: Matopurkki: "Elävää syöttiä. Kohtuullisen elävää."
Sinä: Maksat 1 € kassalle ja otat sen mukaan.
```

### hylly_nakki

```
Sinä: Kuumatiski. Nakkeja on aina. Se on kylän vakaa perusta.
Sinä: Maksat 3 € kassalle ja otat sen mukaan.
```

### hylly_kossu

```
Sinä: Kossu. Pullo on pienempi kuin se tuntuu. Sen vaikutus on isompi.
Sinä: Hinta 8 €. Sulla on 4 €. Sirkka katsoo sua kassalta. Hän ei sano mitään. Se on pahinta.
```

### pullokone

```
Sinä: Pullonpalautusautomaatti. Näyttö: "Syötä pullo."
Sinä: Sulla ei ole yhtään tyhjää pulloa. Kone kuuluttaa: "Kiitos kerimäkeläisestä ympäristötyöstä." Se on vähän pilkallista.
```

### vaaka

```
Sinä: Vaaka. Astut päälle. Se näyttää: "ERROR". Astut pois. Se näyttää: "Kiitos".
Helmi: Älä välitä siitä. Se on aina ollut tuollainen. Samoin kuin lääkäri.
```

### ilmoitustaulu

```
Sinä: Etsintäkuulutettu: Nalle-Pekka. Epäillään: karkaamisesta ja lemmikiksi ryhtymisestä pyytämättä.
Sinä: Viimeksi nähty: Pokkarin sängyssä, 1997. Palkkio: ei mitään. Yhteystiedot: älä.
```

### tikat

```
Erkko: Tikkaa? Panoksena on sun ylpeys. Jos saat yli 70, mie maksan kaks euroa. Yli 120, neljä.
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

## Alkuteksti

```
Sinä: Ugh. Kylpyhuoneen lattia on kylmä ja poskessa on ruudun kuvio.
Sinä: Olet alasti. Vessanpytty on nähnyt sinut kaikkein huonoimmassa jamassa, mutta se ei kerro kenellekään.
Sinä: Eilisillasta on jäljellä yksi asia: Kimmo. Kimmo oli mukana. Kimmoa ei näy missään. Kämppä on hiljainen.
Sinä: Ensin vaatteet: kengät, housut ja paita. Sitten ulos.
Sinä: Päätä särkee, ja on yhtä aikaa hiki ja kylmä. Olisiko aika miettiä, mistä aloittaa?  [VALINTA]
  ▸ Sinä: "Mitä mun pitää tehdä?"  (jää valikkoon)
    Sinä: Etsi Kimmo. Puhu kyläläisille, joku näki jotain. Tutki kaikki, mikä näyttää epäilyttävältä.
    Sinä: Vihjeet kertyvät muistikirjaan [J], ja kylän kartan näet [K]:lla.
  ▸ Sinä: "Entä raha?"  (jää valikkoon)
    Sinä: Rahaa saa palveluksilla ja pulloilla. Taskusta löytyy 4 €, vaikka taskuja ei ole.
    Sinä: Humalassa kannattaa varoa: promillet pyörittävät päätä, ja kovasta kännistä selviää nukkumalla.
  ▸ Sinä: "Ei, nyt liikkeelle."  (jatkaa eteenpäin)
```

## Ohikulkijoiden huudot

**normal**

* Päivää!
* Moi.
* Kaunista päivää.
* Taas se sama kylä.
* Mitäs kuuluu?
* Ei kai taas sada.
* Onko kaikki hyvin?
* Jaa, sinäkö se olit?
* Sie siinä.
* Huomenta. Tai iltapäivää. Ihan sama.

**naked**

* Voi hyvänen aika!
* Hei! Pukeudu!
* Mie en näe mitään. Mie en näe!
* Onko tämä taidetta?
* Lapset, katsokaa toisaalle!
* Sulla on muurahaisia siellä.
* Ilmaa on, mutta ei sentään näin paljon.

**drunk**

* Menee jo hyvin.
* Hoh, kaksi! Ei, yksi.
* Älä kaadu. Tai kaadu, mutta toisaalle.
* Hei, humalainen! Moi!
* Se väittää olevansa selvä. Kaikki väittävät.
* Pitäisi soittaa jollekin.

**vehicle**

* Hei! Hidasta!
* Onko sulla ajokortti? Ei, älä vastaa.
* Mun polvi!
* Mopolla ei ajeta kävelytiellä!
* Soitan Jarille!

**wanted**

* Poliisi on perässä!
* Juokse!
* Mie en nähnyt mitään. En!
* Siellä tulee se Jari!