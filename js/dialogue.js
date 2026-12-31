'use strict';

// Dialogue. Each NPC id maps to a function (g, npc) -> { lines: [...], after?: fn }.
// `g` is the game state; npc.flags is per-NPC memory for "already talked" logic.
GTK.dialogue = {
  intro: [
    'Ugh. Kylpyhuoneen lattia on kylmä ja poskessa on ruudun kuvio.',
    'Olet alasti. Vessanpytty on nähnyt sinut huonoimmillasi, eikä se sano mitään.',
    'Eilisillasta ei ole jäljellä kuin yksi asia: Kimmo. Kimmo oli mukana. Kimmoa ei näy missään. Kämppä on hiljainen.',
    'Ensin vaatteet: kengät, housut ja paita. Sitten ulos. Etsi, kunnes löydät, ja tutki kaikki, mikä näyttää epäilyttävältä.',
    'Sitten kyläläisten luo. Joku näki jotain. Vihjeet kertyvät muistikirjaan [J]. Rahaa saa palveluksilla ja pulloilla, ja ' + GTK.config.startMoney + ' € löytyy taskusta, vaikka taskuja ei ole.',
  ],

  // Slurred speech for a drunk player. k grows with promille.
  slur(text, p) {
    const k = Math.min(1, Math.max(0, (p - 0.6) / 2.2));
    return text.split(' ').map(w => {
      if (Math.random() > k * 0.9 || w.length < 3) return w;
      const r = Math.random();
      if (r < 0.35) return w.replace(/[aeiouyäö]/, m => m + m + m);
      if (r < 0.6) return w + '-' + w.slice(0, 2) + '...';
      if (r < 0.8) return w.replace(/s/g, 'sh');
      return w + ' *hic*';
    }).join(' ');
  },

  drunkOpeners: [
    'Moi, mä halusin vain... jutella. Kaikkien kanssa. Oon ihan selvä.',
    'Kuule, onks täällä... sellanen... kuule.',
    'Hei! Sä oot kaks! Hei kaikki!',
    'Mä en ole humalassa. Mä olen vain vähän nopeampi kuin lattia.',
    'Mitäs sulle kuuluu... ja mulle... tai sulle?',
    'Anna mulle yks... anna mulle mitä sulla on. Mä otan sen.',
  ],

  confusedReplies: [
    'Mitä? En ymmärtänyt sanaakaan. Okei, kerro uudestaan.',
    'Puhutko sä suomea? Ei väliä. Kuuntelen.',
    'Nyt hiljaa ja kiltisti. Mä yritän ymmärtää.',
    'Joo joo. Sä tarkoitit jotain. Tiedän, mitä. Ehkä.',
  ],

  // Police arrest scene. info: { fine, paid, canPay, promille, drunkDriving, hits }
  arrest(g, info) {
    const L = [
      'Jari. Konstaapeli. Håykän veljenpoika. Älä kerro äidille, että minä tein tämän.',
      'Pysähdy. Puhalla.',
    ];
    const p = info.promille;
    L.push('Puhallus: ' + p.toFixed(2) + ' ‰. ' + (p > 1.5 ? 'Voi veljet. Voi veljet.' : (p > 0.5 ? 'Ei hyvä.' : 'Aika selvä. Epäilyttävää.')));
    if (info.drunkDriving) L.push('Ajoit ajoneuvolla humalassa. Se on laitonta ja tyhmää. Ajoneuvo takavarikoidaan.');
    if (info.hits > 0) L.push('Lisäksi ajoit ' + (info.hits > 1 ? info.hits + ' kyläläisen' : 'kyläläisen') + ' päälle. Ihmiset valittavat. Erityisesti ne ihmiset.');
    L.push('Sakko: ' + info.fine + ' €.');
    if (info.canPay) L.push('Maksettu. Kiitos. Mene. Äläkä aja. Äläkä sano äidille.');
    else L.push('Sulla on vain ' + info.paid + ' €. Se ei riitä. Yö putkaan. Ota se rauhallisesti. Se on kuin hotelli, mutta ilman hotellia.');
    return L;
  },

  // A shelf in Sairasen kauppa: pay and get the item.
  shelf(g, type, price, blurb) {
    if (g.money < price) return { lines: [blurb, 'Hinta ' + price + ' €. Sulla on ' + g.money + ' €. Sirkka katsoo sua kassalta. Hän ei sano mitään. Se on pahinta.'] };
    return {
      lines: [blurb, 'Maksat ' + price + ' € kassalle ja otat sen mukaan.'],
      after() { g.money -= price; g.give(type); },
    };
  },

  // Opens a buy menu at a bar. items: [{ label, price, type }]; extras:
  // [{ label, note, run }] are other choices (e.g. ordering pizza).
  bar(g, who, items, extras) {
    extras = extras || [];
    const opts = items.map(i => ({ label: i.label, note: i.price + ' €' }))
      .concat(extras.map(e => ({ label: e.label, note: e.note })))
      .concat([{ label: 'Ei mitään' }]);
    g.openMenu({
      title: who + ': mitä saisi olla?',
      options: opts,
      onPick(i) {
        if (i < 0 || i >= opts.length - 1) return;
        if (i < items.length) {
          const it = items[i];
          if (g.money < it.price) {
            g.openDialog(who, ['Se on ' + it.price + ' €. Sulla on ' + g.money + ' €. Matematiikka ei riitä.']);
            return;
          }
          g.money -= it.price;
          g.give(it.type);
        } else extras[i - items.length].run();
      },
    });
  },

  ilpoCatch(g) {
    return [
      'SINÄ! Kuka oksensi luokkahuoneeseen?! Ei, älä vastaa. Näen sen sinusta.',
      'Tämä lattia on pesty tänä aamuna. Ja eilen. Ja se on pesty jokainen aamu 1994 asti.',
      'Tässä ämpäri. Tässä moppi. Ota ne ja pese. Tämä ei ole ehdotus.',
      '...Hyvä. Ei, vielä nurkka. Ja se toinen nurkka. Ja se, joka on sinun takanasi.',
      'Valmis. Mene. Ja älä koskaan palaa. Tai palaa, mutta selvänä. Se on pahempaa.',
    ];
  },

  jailWake(g) {
    return [
      'Heräät putkasta. Selkä on litteä kuin pannukakku.',
      'Seinässä lukee "Pekka oli täällä". Alla: "Mä myös." Alla: "Mä ensin."',
      'Selli on auki. Mauno unohti lukita. Hän nukkuu pöydällä.',
      'Päässä jyskyttää. Promillet ovat poissa, ja rahaakin on vähemmän. Ainakin sakon verran.',
    ];
  },

  // Lines shown before an NPC's own lines when the player is drunk enough.
  prelude(g, npc) {
    const p = g.promille;
    const out = [];
    if (p >= 1.0 && Math.random() < 0.65) {
      out.push({ who: 'Sinä', text: this.slur(GTK.util.pick(this.drunkOpeners), p) });
      if (p >= 2.0 && Math.random() < 0.7) out.push({ who: npc.name, text: GTK.util.pick(this.confusedReplies) });
    }
    return out;
  },

  // Shown over an NPC's head when a vehicle hits them.
  hitLines: [
    'AU, VITTU!',
    'Perkele!',
    'Mihin sä ajat!',
    'Mun polvi!',
    'Hei! HEI!',
    'Saatanan juntti!',
    'Mä soitan Kimmolle!',
  ],

  grannyHitLines: ['HOH! MUN PYÖRÄ!', 'Katso eteesi, poika!', 'Mä kerron äidillesi!', 'Mun viini! Mun viini!', 'Tämä on viimeinen pisara, tämä!'],

  // Shown as a toast when you crash.
  bumpLines: ['Bonk.', 'Aijai.', 'Se oli seinä.', 'Puu ei väistänyt.', 'Ei se ollut siinä äsken.'],

  npc: {
    reijo(g, npc) {
      if (!g.flags.dressed) {
        npc.flags.hint = true;
        return {
          lines: [
            'Jaaha. Taas joku vaeltaa alasti Harjumajan pihalla. Kolmas viikko putkeen.',
            'Älä katso mua noin. En mä ole ottanut sun vaatteita. Ne ovat varmaan Kimmon kämpällä.',
            'Mene takaisin portaita ylös ja pue päällesi jotain. Ihan oikeasti.',
          ],
        };
      }
      if (!npc.flags.met) {
        npc.flags.met = true;
        g.q.paketti = 1;
        return {
          lines: [
            'Ahaa! Vaatteet päällä. Nyt näytät melkein ihmiseltä. Melkein.',
            'Kimmoa sä varmaan etsit. Se oli täällä eilen yöllä, saunassa, sun kanssa. Sä et muista, koska sä et muista mitään.',
            'Kimmo pakkasi tän paketin ja lähti ennen aamua pyyhe päällä itään. Sanoi: "kierrätä kylällä, älä kysy". Mä en kysynyt. Mä en kysy koskaan.',
            'Sä menit haukkaamaan happea ja kaaduit muurahaiskekoon. Mä en jaksanut nostaa. Selkä.',
            'Tee mulle palvelus. Vie tää paketti Ilpolle koululle. Älä avaa. Se kolisee, mutta älä välitä siitä.',
            'Ilpo maksaa kuljetuksesta. Sitten se ohjaa sua eteenpäin. Näin ne asiat täällä toimii.',
            'Mopo on tuossa tien vieressä. En ole nähnyt mitään. Tässä kahvia.',
          ],
          after() { g.give('kahvi'); GTK.clues.find(g, 'sauna', true); g.toast('Uusi tehtävä: Kiertävä paketti. Uusi vihje: Saunayö [J]', 4); },
        };
      }
      if (g.q.paketti === 1) return { lines: ['Paketti Ilpolle. Koululle. Pohjoiseen tietä pitkin. Mene jo.'] };
      return { lines: ['Kimmo meni itään. Mene perään. Mulla on latuja hoidettavana, ja yksi mies, joka ei lähde.'] };
    },

    ilpo(g, npc) {
      if (g.q.paketti === 1) {
        g.q.paketti = 2;
        return {
          lines: [
            'Ilpo, koulun talkkari. Ai paketti Reijolta. Kolisee kivasti.',
            'Hmm. Ei tää mulle kuulu. Tää on Pappin. Ne vaihtaa näitä keskenään kuin kortteja.',
            'Tässä ' + GTK.R.ilpo + ' euroa kuljetuksesta. Vie se Pappille kirkolle. Älä kysy mitä siinä on. Mä kysyin kerran.',
          ],
          after() { g.pay(GTK.R.ilpo, 'Ilpo maksoi ' + GTK.R.ilpo + ' €. Paketti: Pappille.'); },
        };
      }
      if (!npc.flags.met) {
        npc.flags.met = true;
        return {
          lines: [
            'Pst. Ilpo, koulun talkkari. Älä kerro rehtorille. Tää on siivousainetta.',
            '...No ei ole. Mutta se on 5,5 prosenttia.',
            'Ota lonkero. Mulla on varasto lämmityskattilan takana.',
          ],
          after() { g.give('lonkero'); },
        };
      }
      return { lines: ['Mä en oo nähnyt sua. Sä et oo nähnyt mua. Kouluun ei mennä tänään.'] };
    },

    pappi(g, npc) {
      if (g.q.paketti === 2) {
        g.q.paketti = 3;
        return {
          lines: [
            'Poikani. Mitä sinulla on siinä paketissa? ...Älä vastaa.',
            'Herra siunatkoon. Tämä ei ole minun. Tämä on Railin. Tai sitten Railin edesmenneen miehen.',
            'Tässä ' + GTK.R.pappi + ' euroa. Pidä se kolehtina. Ja jos joku kysyy, et nähnyt minua.',
          ],
          after() { g.pay(GTK.R.pappi, 'Pappi maksoi ' + GTK.R.pappi + ' €. Paketti: Railille.'); },
        };
      }
      const offer = [
        'Kirkon kellot eivät ole soineet viikkoon. Suntio Kauko nukkuu penkissä, eikä kukaan ole saanut häntä hereille.',
        'Mene kirkkoon ja soita kellonnuoraa. Maksan ' + GTK.R.kello + ' euroa. Ja jos Kauko herää, älä kerro hänelle, että minä käskin.',
      ];
      if (g.q.kello === 2) {
        g.q.kello = 3;
        return {
          lines: ['Kellot soivat! Koko kylä kuuli. Jopa Kauko heräsi. Hetkeksi.', 'Tässä ' + GTK.R.kello + ' euroa. Jumala kiittää, ja minä myös.'],
          after() { g.pay(GTK.R.kello, 'Pappi maksoi ' + GTK.R.kello + ' €.'); },
        };
      }
      if (g.q.kello === 1) return { lines: ['Kellonnuora on kirkon sisällä, vasemmalla. Vedä. Voimalla.'] };
      if (!npc.flags.met) {
        npc.flags.met = true;
        g.q.kello = 1;
        return {
          lines: [
            'Poikani. Tämä on maailman suurin puukirkko. Kolmetuhatta nelisataa istumapaikkaa.',
            'Viimeksi täällä oli väkeä yhtä paljon kuin sinulla on järkeä.',
            'Jumala antaa anteeksi. Europubin Pokkari ei. Hän ei anna anteeksi mitään.',
            'Hitto, ampiainen! Vittu! ...Unohda, että kuulit tuon.',
          ].concat(offer),
          after() { g.toast('Uusi tehtävä: Soita kirkonkelloja', 3); },
        };
      }
      if (g.q.kello === 0) {
        g.q.kello = 1;
        return { lines: offer, after() { g.toast('Uusi tehtävä: Soita kirkonkelloja', 3); } };
      }
      return { lines: ['Mene rauhassa. Äläkä aja mopolla hautausmaan läpi. Siitä on jo puhuttu.'] };
    },

    raili(g, npc) {
      const q = g.q;
      if (q.paketti === 3) {
        q.paketti = 4;
        return {
          lines: [
            'Kuule nuori mies! Mikäs paketti se siinä on? Anna tänne.',
            '...Voi hyvänen aika. Tämä ei ole minun. Tämä on Matin. Se unohti tämän tänne 1994.',
            'Tässä ' + GTK.R.raili + ' euroa. Mene viemään se Matille. Se on Wanhan Koiran terassilla. Tai sen alla.',
          ],
          after() { g.pay(GTK.R.raili, 'Raili maksoi ' + GTK.R.raili + ' €. Paketti: Matille.'); },
        };
      }
      if (q.kissa === 0) {
        q.kissa = 1;
        return {
          lines: [
            'Kuule nuori mies! Haiset samalta kuin edesmennyt mieheni vuonna 1987.',
            'Mauri-kissa karkasi. Se on lihava, ilkeä ja ainoa, joka vielä kuuntelee mua.',
            'Se menee aina stadionin katsomon taakse. Hae se. Maksan ' + GTK.R.kissa + ' euroa. Ja älä kutsu sitä lihavaksi, se tietää.',
          ],
          after() { g.toast('Uusi tehtävä: Mauri-kissa', 3); },
        };
      }
      if (q.kissa === 1) return { lines: ['Mauri on stadionin pohjoispuolella. Se sihisee. Älä ota henkilökohtaisesti.'] };
      if (q.kissa === 2) {
        q.kissa = 3;
        return {
          lines: [
            'Mauri! Voi sinä pieni vastenmielinen otus! Missä sä olet ollut?!',
            'Mauri sihisee sinulle. Se on kiitos.',
            'Tässä ' + GTK.R.kissa + ' euroa. Ja kerro, jos näet Matin. Se on mulle velkaa kaksi kiloa silakkaa.',
          ],
          after() { g.pay(GTK.R.kissa, 'Raili maksoi ' + GTK.R.kissa + ' €.'); },
        };
      }
      return { lines: ['Ei mulla ole enempää! Mene pesulle!'] };
    },

    matti(g, npc) {
      const q = g.q;
      if (q.paketti === 4) {
        q.paketti = 5;
        return {
          lines: [
            'Heeei! Paketti! Jaa jaa, mä avaan sen. Hic.',
            '...',
            'Voi vittu. Tää ei ole mun. Tää on Nalle-Pekka. Pokkarin Nalle-Pekka. Se nukkuu sen kanssa vieläkin.',
            'Pokkari, se iso koulukiusaaja. Se hukkasi sen vuonna -97, ja sillä oli sen jälkeen hirveä kuukausi, jonka koko koulu muistaa.',
            'Tässä ' + GTK.R.matti + ' euroa. Vie se Pokkarille Europubin ovelle. Mutta älä katso sitä silmiin. Ja älä naura. Tai naura, mutta vasta kun se on kääntänyt selän.',
          ],
          after() { g.pay(GTK.R.matti, 'Matti maksoi ' + GTK.R.matti + ' €. Nalle-Pekka: Pokkarille.'); },
        };
      }
      if (q.velka === 1) {
        q.velka = 2;
        return {
          lines: [
            'Mitä?! Pirkko?! Hic. Mä en oo... ai. Se kolmen euron juttu.',
            'Tässä. *kourallinen kolikoita, nöyhtää ja yksi hammas* Sano sille, että mä rakastan sitä. Tai ei. Ei, älä sano.',
          ],
          after() { g.toast('Sait Matilta kolikot. Vie ne Pirkolle.', 3); },
        };
      }
      if (q.kalja === 0) {
        q.kalja = 1;
        q.kaljaBase = g.stats.drinks;
        return {
          lines: [
            'Heeei! Sä oot se Harjumajan kaveri! Tää on Wanha Koira. Kermakannu on sisällä.',
            'Kuule, mulla on yksi pyyntö. Juo mun kanssa kaksi olutta. Mä en juo yksin. Siitä tulee sellainen olo, että olen juoppo.',
            'Mä maksan ' + GTK.R.kalja + ' euroa. Se on halvin hinta, jolla kukaan on koskaan saanut mut tuntemaan itseni vähemmän yksinäiseksi.',
            'Oluita on tuolla ja tuolla ja ainakin yksi puun alla. Hic.',
          ],
          after() { g.toast('Uusi tehtävä: Juo kaksi olutta (Matin kanssa)', 3.5); },
        };
      }
      if (q.kalja === 1) {
        const n = g.stats.drinks - q.kaljaBase;
        if (n >= 2) {
          q.kalja = 2;
          return {
            lines: [
              'Kaksi?! Sä oot mun paras ystävä! Hic. Tai joku tuttu. Pirkko?',
              'Tässä ' + GTK.R.kalja + ' euroa. Ja jos näät Pirkon, sano ettei mua ole.',
            ],
            after() { g.pay(GTK.R.kalja, 'Matti maksoi ' + GTK.R.kalja + ' €.'); },
          };
        }
        return { lines: ['Vielä ' + (2 - n) + ' olutta. Mä odotan. Mä olen hyvä siinä. Mä olen odottanut Pirkkoa vuodesta 1994.'] };
      }
      return { lines: ['Zzz... mitä... ai sä. Onks Pirkko kysellyt?'] };
    },

    hayka(g, npc) {
      if (!npc.flags.met) {
        npc.flags.met = true;
        return {
          lines: [
            'Hoh hoh! Håykkä täällä, poika! Pyöräilen kylältä kylälle. Joka ikinen päivä. Vuodesta 1971.',
            'Mä tiedän kaiken. Pappi maistaa kirkkoviinit etukäteen, Ilpo vie siivousainetta, ja Pokkari itkee yksin kylpyhuoneessa.',
            'Ota marjaviiniä. Itse tehty. Poliisi ei tiedä, ja jos tietää, se on mun veljenpoika.',
          ],
          after() { g.give('marjaviini'); },
        };
      }
      const gossip = [
        'Hoh! Pyörä tarvitsee öljyä. Ja mä tarvitsen lisää viiniä.',
        'Pirkko ja Matti. Siitä ei sanota mitään. Hoh hoh. Siitä sanotaan kaikki.',
        'Älä aja traktorilla mun yli. Viimeksi se oli Sepi. Hän istuu yhä siinä jakkarassa.',
        'Ijäs ei ole se, joka hän luulee olevansa. Ei kukaan meistä. Hoh.',
        'Jos näet norsun, se on viinan syytä. Jos näet vaaleanpunaisen norsun, se on mun viinan syytä.',
      ];
      const lines = [GTK.util.pick(gossip)];
      if (g.promille > 1.5) lines.unshift('Hoh, sä näytät kahtena. Ota vettä. Tai viinaa. Sama.');
      return { lines };
    },

    ijas(g, npc) {
      const q = g.q;
      if (q.rehtori === 0) {
        q.rehtori = 1;
        const lines = [];
        if (g.promille > 1) lines.push('Haiset kossulta. Oletko oppilas? Ei. Vanhempi? Ei. Vierailija. Kamalaa.');
        lines.push(
          'Ijäs. Rehtori. Kalju, iso ja kiinnostunut kurinpidosta.',
          'Joku on piirtänyt taululle minusta kuvan. Se ei muistuta minua. Koko koulun mielestä se muistuttaa minua täsmälleen.',
          'Pyyhi se pois. Maksan ' + GTK.R.rehtori + ' euroa. Epäilen Pokkaria. Hän on yhä kolmannella luokalla, henkisesti.'
        );
        return { lines, after() { g.toast('Uusi tehtävä: Pyyhi taulu', 3); } };
      }
      if (q.rehtori === 1) return { lines: ['Taulu. Pyyhi se. Nyt. Se on tuolla seinällä, ja siinä on minun pääni.'] };
      if (q.rehtori === 2) {
        q.rehtori = 3;
        return {
          lines: [
            'Taulu on puhdas. Ei jälkeäkään. Hyvä.',
            'Tässä ' + GTK.R.rehtori + ' euroa. Unohda koko juttu. Muuten saat jälki-istuntoa. Aikuisena. Se on mahdollista.',
          ],
          after() { g.pay(GTK.R.rehtori, 'Ijäs maksoi ' + GTK.R.rehtori + ' €.'); },
        };
      }
      return { lines: ['Koulu on tänään kiinni. Miksi sinä täällä olet? Mene pois. Ja älä mene Ilpon varastoon.'] };
    },

    // Pirkko runs the Wanha Koira bar: after her own lines she takes orders.
    pirkko(g, npc) {
      const res = GTK.dialogue.npc.pirkkoQuest(g, npc);
      const quest = res.after;
      res.after = () => {
        if (quest) quest();
        GTK.dialogue.bar(g, 'Pirkko', [
          { label: 'Olut', price: GTK.config.beerPrice, type: 'olut' },
          { label: 'Shotti', price: GTK.config.shotPrice, type: 'shotti' },
        ]);
      };
      return res;
    },

    pirkkoQuest(g, npc) {
      const q = g.q;
      if (q.velka === 0) {
        q.velka = 1;
        return {
          lines: [
            'Pirkko. Wanhan Koiran emäntä. Täällä on oltu vuodesta 1993.',
            'Matti on mulle velkaa 3 euroa kermakannusta. Käy perimässä. Saat ' + GTK.R.velka + ' euroa provisiota.',
            'Se on vähän enemmän kuin velka, mutta kuka laskee.',
          ],
          after() { g.toast('Uusi tehtävä: Peri velka Matilta', 3); },
        };
      }
      if (q.velka === 1) return { lines: ['Matti on ulkona terassilla. Sano että Pirkko kysyi. Se tietää jo.'] };
      if (q.velka === 2) {
        q.velka = 3;
        return {
          lines: [
            'Kolikot... ja nöyhtää... ja hammas. Ihan Matti.',
            'Tässä sun provisio: ' + GTK.R.velka + ' euroa. Ja jos näet sen, älä sano, että mä itkin.',
          ],
          after() { g.pay(GTK.R.velka, 'Pirkko maksoi ' + GTK.R.velka + ' €.'); },
        };
      }
      return { lines: ['Kermakannu on tuossa. Älä juo sitä. Tai juo, mutta älä kerro, että mä sanoin.'] };
    },

    kauko(g, npc) {
      if (!npc.flags.met) {
        npc.flags.met = true;
        return {
          lines: [
            'Kauko. Suntio. Zzz... hm? Mitä? Nukuin vain silmiä lepuuttaen.',
            'Kolmetuhatta nelisataa istumapaikkaa, ja mä oon kokeillut kaikkia. Tää on pehmein. Kellot... joo. Ne soitetaan joskus, kun Pappi huutaa.',
          ],
        };
      }
      return { lines: ['Zzz... aamen... zzz...'] };
    },

    mauno(g, npc) {
      if (!npc.flags.met) {
        npc.flags.met = true;
        return {
          lines: [
            'Mauno. Poliisimestari. Tai ainoa poliisi, joka on tällä asemalla. Jari on kentällä.',
            'Täällä ei tapahdu mitään. Viimeksi tapahtui, kun Pokkarin nalle katosi. Se oli vuonna 1997.',
            'Jos ajat humalassa, Jari ottaa sut kiinni. Jos ajat tosi humalassa, Jari ei ota, mutta mä otan.',
          ],
        };
      }
      return { lines: [GTK.util.pick([
        'Täällä on rauhallista. Se on mun työ: pitää täällä rauhallista.',
        'Kahvia? Ei, ei ole kahvia. Jari joi sen.',
        'Jos Håykkä kysyy, en ole nähnyt mitään.',
        'Putka on tyhjä. Haluatko vuokrata?',
      ])] };
    },

    helmi(g, npc) {
      if (!npc.flags.met) {
        npc.flags.met = true;
        return { lines: [
          'Helmi. Terveyskeskuksen sairaanhoitaja. Kolmekymmentä vuotta samalla vuorolla.',
          'Meille tullaan kolmella tavalla: jalan, ambulanssilla tai mopolla seinän läpi. Viimeinen on suosituin.',
          'Jos ajat liian kovaa ja osut johonkin, kukaan ei kysy sinulta mitään. Sinut vain tuodaan tänne. Laskutus tulee perässä.',
        ] };
      }
      if (g.promille > 1) return { lines: ['Sä haisit jo ennen kuin tulit ovesta. Istu. Ei, ei sinne, siinä on pyörätuolin paikka. Siinä on pyörätuoli.'] };
      return { lines: [GTK.util.pick([
        'Hyvää päivää. Onko tulossa ruumiinosa vai pelkkä sielu? Sieluille ei ole vastaanottoa.',
        'Lääkäri on lounaalla. Hän on ollut lounaalla vuodesta 2009. Hän syö hitaasti.',
        'Kaikki paikat on varattu. Paitsi sänky kolme. Se on varattu sulle, koska tulet kuitenkin takaisin.',
        'Ei, ei me anneta pitsaa. Mutta jos kaadut kunnolla, saat kahvia. Se on sama asia.',
      ])] };
    },

    sirkka(g, npc) {
      const first = !npc.flags.met;
      npc.flags.met = true;
      const items = [
        { label: 'Olut', price: GTK.config.beerPrice, type: 'olut' },
        { label: 'Vesi', price: 1, type: 'vesi' },
        { label: 'Kahvi', price: 2, type: 'kahvi' },
        { label: 'Nakki', price: GTK.config.nakkiPrice, type: 'nakki' },
        { label: 'Madot (3 kpl)', price: 1, type: 'mato' },
        { label: 'Puruvesi (päivän lehti)', price: 1, type: 'lehti' },
      ];
      if (g.q.opa === 1) items.push({ label: 'Munat (3 kpl)', price: 2, type: 'munat' });
      const lines = first ? [
        'Sirkka Sairanen. Sairasen kauppa, perustettu 1974. Tavaraa on, ja kun ei ole, tilataan. Tilataan, ja sitten odotetaan.',
        'Maksa mulle suoraan. Ei hyllylle. Ei, tämä ei ole itsepalvelu. Se oli vitsi. Se oli hyvä vitsi.',
      ] : [GTK.util.pick([
        'Hyvää päivää. Tai iltaa. Ostamaan vai katsomaan, miten kallista kaikki on?',
        'Pullot palautetaan tuolla koneeseen. Pantti on pantti. Se on periaatekysymys.',
        'Älä koske jäätelöaltaaseen. Siellä on Pokkarin salainen varasto.',
        g.rainLevel > 0.4 ? 'Sataa. Sateenvarjoja ei ole. Ei ole koskaan ollut. Se on kylän suurin puute.' : 'Lehti tuli tänä aamuna. Tai ei tullut. Se on aina sama lehti.',
      ])];
      return { lines, after() { GTK.dialogue.bar(g, 'Sirkka', items, []); } };
    },

    tuula(g, npc) {
      const price = GTK.config.nakkiPrice;
      const sell = () => { g.money -= price; g.give('nakki'); };
      if (!npc.flags.met) {
        npc.flags.met = true;
        return {
          lines: [
            'Tuula. Nakkikioski. Nakki ja sinappi, ' + price + ' euroa. Ei ketsuppia. Ketsuppi on lapsille.',
            g.promille > 0.8 ? 'Sä näytät siltä, että tarvitset nakin. Tai kolme. Aloitetaan yhdestä.' : 'Ensimmäinen on aina parasta. Toinen on kokemus. Kolmas on elämäntapa.',
          ],
          after() { if (g.money >= price) sell(); else g.toast('Nakki maksaa ' + price + ' €.', 2.5); },
        };
      }
      if (g.money < price) return { lines: ['Nakki ' + price + ' euroa. Sulla ei ole. En anna velaksi. Sepille annoin kerran.'] };
      npc.flags.sold = (npc.flags.sold || 0) + 1;
      const lines = npc.flags.sold >= 5
        ? ['Viides nakki. Sä olet mun parhaita asiakkaita. Ja mun huolestuttavin.']
        : [GTK.util.pick(['Nakki ja sinappi. Kuten aina.', 'Tuoretta ja kuumaa. Ei, ei se ole tuore. Se on kuuma.', 'Ota. Syö. Älä kysy lihan alkuperästä.'])];
      return { lines, after: sell };
    },

    lasse(g, npc) {
      if (!npc.flags.met) {
        npc.flags.met = true;
        return {
          lines: [
            'Lasse. Kerimäen Hiihtoseuran puheenjohtaja. Seuran lahja kyläläisille on Harjumajan hiekkakenttä.',
            'Viimeksi hiihdettiin 2007. Silloin satoi lunta kolme tuntia, ja mä pidin puheen.',
            'Jos haluat liittyä seuraan, jäsenmaksu on 20 euroa. Ei, kaikki on ilmaista. Mutta älä kerro muille.',
          ],
        };
      }
      return { lines: [GTK.util.pick(['Hiihtäjä!', 'Taas sä. Hiihtoseura kiittää.'])] };
    },

    aaro(g, npc) {
      const C = GTK.clues, price = GTK.config.shotPrice;
      const story = [
        'Kimmo! Joo. Se tuli tänne eilen yhdentoista maissa ja oli jo valmiiksi onnellinen.',
        'Mä sanoin vitsillä: "Mä lyön vetoa, ettet uskalla varastaa Pokkarin nallea." Se ei kysynyt, mikä nalle. Se tiesi.',
        'Kimmo sanoi "helppo nakki" ja lähti. Sä lähdit perässä. Sä ehdit juoda vielä tuopin seisaaltaan, mikä oli vaikuttavaa.',
        'Mä en tiennyt, että se oikeasti tekisi sen. Se on koko illan huolestuttavin asia.',
      ];
      const first = !npc.flags.met;
      npc.flags.met = true;
      const lines = first ? [
        'Aaro. Viina-Aaro. Kysy mitä vain Wanhasta Koirasta. Mä tiedän kaiken.',
        'Esimerkiksi: koira on nimeltään Rymy. Se on täytetty. Se oli täytetty ennen kuolemaa. Pitkä tarina.',
        'Mä en maksa koskaan mitään. Mä olen paikka, ei asiakas.',
      ] : [GTK.util.pick(['Mitä tiedät Koirasta? Ei mitään. Mä kerron.', 'Istu. Mä kerron sulle kaiken uudestaan.'])];
      if (C.has(g, 'haaste')) return { lines };
      if (g.flags.aaroShot) {
        return { lines: ['No niin. Kurkku on kostea, muisti toimii.'].concat(story), after() { C.find(g, 'haaste'); } };
      }
      lines.push({ who: 'Sinä', text: 'Muistatko Kimmon? Pitkä, hymyilee liikaa. Eilen illalla.' });
      lines.push('Kimmo... joo, jotain kohtaa muistan. Muistaisin paremmin, jos mun kurkkua kostutettaisiin. Ei pakko. Vain tosi suositeltavaa.');
      return {
        lines,
        after() {
          g.openMenu({
            title: 'Viina-Aaro',
            options: [{ label: 'Tarjoa Aarolle shotti', note: price + ' €' }, { label: 'Ei nyt' }],
            onPick(i) {
              if (i !== 0) return;
              if (g.money < price) { g.toast('Shotti maksaa ' + price + ' €. Sulla on ' + g.money + ' €.', 3); return; }
              g.money -= price;
              g.flags.aaroShot = true;
              g.openDialog('Aaro', ['*kulaus* Aah. Kiitos. Nyt mä muistan.'].concat(story), () => C.find(g, 'haaste'));
            },
          });
        },
      };
    },

    // The finale. Kimmo sleeps in the boat; talking to him wakes him up.
    kimmo(g, npc) {
      const C = GTK.clues;
      const nalle = g.q.paketti === 6;
      const lines = [
        { who: 'Sinä', text: 'Veneessä nukkuu mies pyyhkeessä. Kainalossa on täytetty hauki, ympärillä kelluu nakinkääreitä.' },
        { who: 'Sinä', text: 'Kimmo.' },
        { who: 'Sinä', text: 'KIMMO.' },
        'Mmh... hauki... ei... mitä? Kuka? Mitä kello on?',
        'Sä! Sä olet elossa! Mä luulin, että sä kuolit saunassa!',
        { who: 'Sinä', text: 'Sä jätit mut muurahaiskekoon.' },
        'Sä lähdit itse! Sanoit "haen happea" ja kaaduit. Mä peittelin sut lehdillä. Se oli kaikkein suurin ystävyydenosoitus, minkä olen koskaan tehnyt.',
        { who: 'Sinä', text: 'Miksi sulla on museon hauki?' },
        'Sä sanoit eilen, että hauki kuuluu järveen. Mä olin samaa mieltä. Se oli ainoa asia, mistä me oltiin koko illan samaa mieltä.',
        'Mä soudin keskelle järveä, mutta hauki kellui. Mä yritin työntää sen pohjaan, ja sitten mä nukahdin. Se on edelleen tässä. Se katsoo mua.',
        nalle
          ? 'Ja se nalle! Pokkari sai sen, eikö? Mä en kuullut mitään kauheaa. Se on hyvä merkki. Tai sitten se kuuluu vasta kohta.'
          : 'Ja se nalle... Reijo ei ole antanut sitä Pokkarille vielä? Voi ei. Se on ainoa osa suunnitelmasta, jonka mä tiesin menevän pieleen.',
        'Eikä sitä mun suunnitelmaa oikeasti ollut. Mä vain halusin voittaa jonkun vedon.',
        'Hei, vielä yksi juttu. Anteeksi, mutta... mikä sun nimi oli? Mä kysyin kolme kertaa eilen, ja sä sanoit joka kerta eri.',
        { who: 'Sinä', text: '...' },
        'Okei. Hauki ensin. Mitä me tehdään sille?',
      ];
      return { lines, after() { GTK.finale.chooseAndWin(g); } };
    },

    opa(g, npc) {
      const q = g.q, hit = q.opaHits > 0;
      if (npc.flags.caught) { npc.flags.caught = false; return { lines: ['SÄ! Sä heitit mun autoon munan! Mä näin sen! Mä näin kanan kasvot!', 'Kolme euroa vahingonkorvausta. Pesu maksaa ainakin sen.'], after() { const f = Math.min(3, g.money); g.money -= f; g.toast('-' + f + ' € vahingonkorvausta', 3); } }; }
      if (!npc.flags.met) { npc.flags.met = true; return { lines: ['Opa. Mulla on Saab, vuosimallia 1991. Se on täysin ongelmaton ja täydellinen. Älä katso sitä liian läheltä, se tuntee sen.', 'Joo, mä olen vähän velkaa kalasta. Mutta kala on jo syöty. Velka on... käsitteellinen.'] }; }
      if (hit) return { lines: [GTK.util.pick(['Joku on heittänyt munia mun Saabiin. Mä en tiedä kuka. Mä epäilen kanaa.', 'Auto on ihan kuin kokkeli. Kokkeli tuntuu pahalta.', 'Mä vartioin autoa nyt. Mä olen koko ajan siellä. Melkein.'])] };
      return { lines: [GTK.util.pick(['Mun auto on kuin lapsi. Joka ei koskaan puhu takaisin.', 'Kala oli hyvää. Maksan kun kala on kasvanut takaisin.', 'Jos kuulet jonkun kysyvän rahaa, en ole täällä.'])] };
    },

    kosti(g, npc) {
      const q = g.q, S = GTK.sidequests;
      if (q.opa === 0) {
        q.opa = 1; npc.flags.met = true; q.eggs = 6;
        return { lines: [
          'Kosti. Kalakauppias. Myyn kalaa kaikille ja kaikesta. Mutta yksi mies on velkaa mulle 140 euroa, eikä maksa.',
          'Opa. Sillä on Saab Europubin pihassa. Mä en saa rahaa, joten otan ainakin hyvityksen. Munilla.',
          'Tässä kuusi munaa. Heitä niitä Opan autoon. Viisi osumaa riittää. Mutta tee se, kun Opa ei ole näkemässä!',
          'Opa käy vuoroin pubissa ja vuoroin autonsa luona. Kun hän on sisällä, auto on vapaa. Kun hän on ulkona, hän näkee kaiken. Hän ei ole fiksu, mutta hänellä on silmät.',
        ], after() { g.toast('Uusi tehtävä: Opan Saab. Munia: 6', 3.5); } };
      }
      if (q.opa === 1) {
        if ((q.eggs || 0) === 0 && q.opaHits < 5) {
          if (g.money >= 2) return { lines: ['Munat loppu? Tässä kolme lisää. Kaksi euroa. Älä suutu, kuluja on.'], after() { g.money -= 2; q.eggs = 3; g.toast('-2 €. Munia: 3', 2.5); } };
          return { lines: ['Munat on loppu, mutta uudet maksavat 2 €. Tule takaisin rahan kanssa.'] };
        }
        return { lines: ['Viisi osumaa. Muna lentää, kun Opa ei näe. Munia: ' + (q.eggs || 0) + ', osumia: ' + q.opaHits + '/5.'] };
      }
      if (q.opa === 2) return { lines: [
        'Kuulin jo. Koko kylä puhuu autosta, joka on kuin omelettipannu.',
        'Tässä kaksitoista euroa. En saanut rahaa Opalta, mutta sain tyydytystä. Se on melkein sama.',
      ], after() { q.opa = 3; g.pay(12, 'Kosti maksoi 12 €.'); } };
      return { lines: ['Opa on nyt kiltimpi. Tai vain varovaisempi. Kala on silti maksamatta.'] };
    },

    // ---- Night life ----
    tapani(g, npc) {
      g.flags.nightFolk = g.flags.nightFolk || {}; g.flags.nightFolk.tapani = true;
      if (!npc.flags.met) { npc.flags.met = true; return { lines: ['Hss. Hiljaa. Tapani. Yökalastaja. Mä kalastan vain yöllä, koska päivällä kalat ovat nähneet minut.', 'Vinkki ilmaiseksi: yöllä kuha ja hauki ovat liikkeellä, ja joskus tulee kultaruutana. Siitä saa kahdeksan euroa Kostilta.', 'Älä heitä liian lujaa. Kalat säikähtävät ihmisen sydämenlyönneistä.'] }; }
      return { lines: [GTK.util.pick(['Hss. Koho liikkui. Ei, se oli tuuli.', 'Yöllä vesi on ihan eri vesi. Se kertoo asioita.', 'Mä olen kalastanut tässä kolmekymmentä vuotta. Saalis: yksi saapas ja filosofia.'])] };
    },
    raija(g, npc) {
      g.flags.nightFolk = g.flags.nightFolk || {}; g.flags.nightFolk.raija = true;
      if (!npc.flags.met) { npc.flags.met = true; return { lines: ['Raija. Yölenkkeilijä. Päivällä on liikaa ihmisiä ja liikaa tervehtimistä.', 'Näin eilen yöllä pitkän miehen kävelevän pyyhkeessä itään päin. Hän hyräili. Mä sanoin "hyvää yötä". Hän sanoi "kala". Siinä kaikki.'] }; }
      return { lines: [GTK.util.pick(['Kuu on tänään liian iso. Se katsoo mua.', 'Yöllä kylä on hiljainen. Se on ainoa aika, jolloin se puhuu totta.', 'Älä kerro naapureille, että kävelen. Ne luulevat mua kuolleeksi.'])] };
    },
    unikalle(g, npc) {
      g.flags.nightFolk = g.flags.nightFolk || {}; g.flags.nightFolk.unikalle = true;
      if (!npc.flags.met) { npc.flags.met = true; return { lines: ['Zzz... mmh? Mitä? Joo, mä nukun. Penkki on mun. Se oli mun jo ennen kauppaa.', 'Ota tää. Mä en muista ostaneeni. Se on olut, luulen. Tai sitten se on mun jalka.'], after() { g.give('olut'); } }; }
      return { lines: [GTK.util.pick(['Zzz... ei... mä en... zzz...', '*kääntyy kyljelleen* Hiljaa. Mä unohdan jotain tärkeää.'])] };
    },
    hilla(g, npc) {
      if (!npc.flags.met) { npc.flags.met = true; return { lines: ['Hilla. Morsian. Minun pitäisi mennä naimisiin kirkossa tänään. Ei tänään, mutta pian. Tulevaisuudessa.'] }; }
      return { lines: [GTK.util.pick(['Mä en tiedä, onko mulla kylmät jalat vai kylmät kengät.', 'Kirkko on iso. Se on hyvä. Isompi on parempi.', 'Joku on sanonut, että häät ovat kaikista päivistä onnellisin. Mä oon sanonut, että se on propagandaa.'])] };
    },

    uolevi(g, npc) {
      return { lines: [npc.flags.met ? 'Uimakausi on aina. Vesi on märkää. Se on kaikki, mitä mä tiedän.' : (npc.flags.met = true, 'Uolevi. Kirkkolammen uimamestari. Ainoa uimari, ainoa mestari.')] };
    },

    hirvi(g, npc) {
      if (!npc.flags.met) {
        npc.flags.met = true;
        return { lines: ['Hirvi seisoo keskellä tietä. Se katsoo sinua. Sinä katsot sitä.', 'Kumpikaan ei ole varma, kumpi on tulossa mihin.', 'Se haisee märältä villalta ja pelkäämättömyydeltä.'] };
      }
      return { lines: ['Hirvi ei vastaa. Se ei ole sellainen eläin.'] };
    },

    kalamies(g, npc) {
      if (!npc.flags.met) {
        npc.flags.met = true;
        return {
          lines: [
            'Hei sä! Ostatko kalaa? Ei, mä annan sen. Mä en saa myydä.',
            'Se on tuore. Tuoreempi kuin muut. Mä pyydystin sen... ihan äsken. Ehkä eilen.',
          ],
          after() { g.give('kala'); },
        };
      }
      return { lines: ['Mä en antanut sulle sitä kalaa. Mä en nähnyt sua. Poliisi ei kysy.'] };
    },

    haat(g, npc) {
      if (!npc.flags.met) {
        npc.flags.met = true;
        const lines = {
          morsian: ['Onnea... ei, ei tarvitse. Tänään on mun päivä. Ole kiltisti.', 'Älä oksenna mun mekkoon. Se on vuokrattu.'],
          sulhanen: ['Mä olen sulhanen. Tai olin. Hetken. Mä en muista, minkä kanssa.', 'Hyvä juttu, että tulit. Meiltä loppui juotavat.'],
        };
        return { lines: lines[npc.id] || ['Hääjuhla! Mukaan vaan. Mä en tunne ketään.', 'Ota kakkua. Tai älä, kaikki ovat jo maistaneet sitä sormella.'] };
      }
      return { lines: [GTK.util.pick(['Eläköön!', 'Onnea ja iloa!', 'Missä se kuohuviini on?'])] };
    },

    ambient(g, npc) {
      if (!npc.flags.met) {
        npc.flags.met = true;
        return { lines: npc.intro || ['Päivää.'] };
      }
      const extra = ['Niin?', 'No?', 'Mitä nyt?', 'Hm.', 'Onko Kimmo kysellyt susta? Ei? No, hyvä.', 'Haiset kahvilta ja huonoilta päätöksiltä. Tervetuloa.', 'Ei mulla ole mitään uutta. Vanhaa on.'];
      const own = npc.barks && npc.barks.length ? npc.barks : [];
      return { lines: [GTK.util.pick(own.concat(own, extra))] };
    },

    taisto(g, npc) {
      if (!npc.flags.met) {
        npc.flags.met = true;
        return {
          lines: [
            'Tervetuloa Järvikalamuseoon. Meillä on 31 kalalajia, joista neljä on elossa. Kolme ehkä.',
            'Tuo hauki on 1,3 metriä pitkä. Pyydetty 1983. Se ei ole kuollut, se vain lepää. Hyvin pitkään.',
            'Älä koske akvaarioon. Siellä asuu yksi kala. Se tietää asioita.',
          ],
        };
      }
      return { lines: ['Jos kuulet kalan puhuvan, sinun pitää lopettaa juominen. Tai ei. Pidetään vain hauskaa.'] };
    },

    kalle(g, npc) {
      return {
        lines: [
          'Järvikalamuseo on kiinni. Hauki on sairaslomalla.',
          'Ahven kuoli viime viikolla. Täytetty, joten se on nyt vähän eri tavalla kuollut.',
        ],
      };
    },

    // Bouncer. Talking to him, or trying the pub door, runs this. When he is
    // satisfied he sets g.flags.pubPass and the door opens.
    pokkari(g, npc) {
      const price = GTK.config.pubEntry;
      // Plot twist: the circling package is Pokkari's childhood teddy bear.
      if (g.q.paketti === 5) {
        g.q.paketti = 6;
        return {
          lines: [
            'Mitä sulla on siinä? ...',
            '...',
            'NALLE-PEKKA. Mistä sä...! Kuka on nähnyt tän?! Sä oot nähnyt tän?!',
            'Pokkari nyyhkii. Iso mies, pieni nalle. Kumpikin näyttää yllättävän lempeältä.',
            'Kimmo. Se oli Kimmo. Se vei Nalle-Pekan viime yönä ja juoksi järven suuntaan, pyyhe päällä. Mä tapan sen.',
            'Jos löydät sen ennen mua, sano että Pokkari haluaa vain jutella. Tai älä sano.',
            'Okei. Kuuntele. Tää ei koskaan tapahtunut. Tässä ' + GTK.R.pokkari + ' euroa. Ja ovet ovat sulle aina auki. Ja jos Matti kertoo jollekin...',
            'Ei. Matti ei kerro. Mä käyn Matin luona. Pelkästään juttelemassa.',
          ],
          after() {
            g.pay(GTK.R.pokkari, 'Pokkari maksoi ' + GTK.R.pokkari + ' € vaitiolorahaa.');
            g.flags.pubPass = true;
            g.flags.knowsSecret = true;
            GTK.clues.find(g, 'pokkari');
          },
        };
      }
      if (g.flags.pubPass) {
        return { lines: [g.flags.knowsSecret
          ? 'Sisään vaan. Ja jos sanot sanaakaan Pekasta, mä... mä lopetan portsarina.'
          : 'Sisään vaan. Ja älä välitä siitä, mitä tapahtui kolmannella luokalla. Se oli kehittävää.'] };
      }
      if (g.promille > GTK.config.refuseAbovePromille) {
        return {
          lines: [
            'Ei. Sä et pysy edes pystyssä. Mä näen sut kahtena, ja molemmat näyttää yhtä surkeilta.',
            'Kävele kortteli ympäri, juo vettä, tule takaisin.',
          ],
        };
      }
      if (g.money < price) {
        return {
          lines: [
            'Pokkari. Iso. Koulukiusaaja. Ammatiltani nykyään portsari.',
            'Sisäänpääsy maksaa ' + price + ' €. Narikkamaksu. Ei, sulla ei ole takkia. Narikka on silti pakollinen.',
            'Sulla on ' + g.money + ' €. Kerää pulloja tai tee palveluksia kyläläisille. Tai anna mulle välipalarahat. Vitsi. Tai ei.',
          ],
        };
      }
      return {
        lines: [
          'Pokkari. Muistatko mut? Mä muistan sut. Kolmas luokka, välitunti, se liukumäki.',
          'Narikkamaksu ' + price + ' €. Ei, sulla ei ole takkia. Ei se ole ongelma. Sä olet kasvanut. Vähän.',
          'Sisään vaan. Pesonen on tiskillä.',
        ],
        after() { g.money -= price; g.flags.pubPass = true; g.toast('Pokkari päästi sinut sisään. -' + price + ' €'); },
      };
    },

    // ---- Inside Europub ----
    pesonen(g, npc) {
      const D = GTK.dialogue, price = GTK.config.pizzaPrice, C = GTK.config;
      const f = g.flags;
      if (f.pizzaReady) {
        return {
          lines: [
            'Pitsa. Ananasta, koska muuta ei ollut.',
            'Ja iso olut. Siinä on kaikki, mitä tarvitset. Ja mitä et.',
          ],
          after() { g.win(); },
        };
      }
      if (f.orderedAt != null) {
        const left = Math.max(1, Math.ceil(C.pizzaWaitSec - (g.clock - f.orderedAt)));
        return { lines: ['Uunissa. Vielä noin ' + left + ' sekuntia. Istu alas. Älä koske jukeboksiin.'] };
      }
      if (g.promille > 2.2) {
        return {
          lines: ['Mä en anna sulle enempää. Tässä vettä. Ilmaista. Älä kerro muille.'],
          after() { if (!f.waterGiven) { f.waterGiven = true; g.give('vesi'); } },
        };
      }
      const first = !npc.flags.met;
      npc.flags.met = true;
      const lines = first
        ? ['Pesonen. Europub. Olutta, shotteja ja pitsaa. Ei kysymyksiä, paitsi jos kysyt Sepistä.']
        : [GTK.util.pick(['No niin?', 'Mitä saisi olla?', 'Pesonen palvelee. Tai ainakin seisoo tässä.', 'Tiski on auki. Se on aina auki. Se on sen luonne.'])];
      const order = () => {
        g.openDialog('Pesonen', [
          'Pitsa ja iso olut, ' + price + ' euroa.',
          { who: 'Sinä', text: 'Entä Kimmo?' },
          'Kimmo? Ketä Kimmo? Kukaan ei ole kysynyt. Uuniin meni, noin ' + C.pizzaWaitSec + ' sekuntia.',
        ], () => {
          if (g.money < price) { g.toast('Pitsaan puuttuu ' + (price - g.money) + ' €.', 3); return; }
          g.money -= price;
          f.orderedAt = g.clock;
          g.toast('Pitsa tilattu. -' + price + ' €', 3);
        });
      };
      return {
        lines,
        after() {
          D.bar(g, 'Pesonen',
            [{ label: 'Olut', price: C.beerPrice, type: 'olut' }, { label: 'Shotti', price: C.shotPrice, type: 'shotti' }],
            [{ label: 'Pitsa ja olut (lopeta etsintä)', note: price + ' €', run: order }]);
        },
      };
    },

    sepi(g, npc) {
      if (!npc.flags.met) {
        npc.flags.met = true;
        return {
          lines: [
            'Hic. Sepi. Mä en oo juonu kuin... kaks tuntia. Eikun kaksi päivää. Ihan sama.',
            'Mä istun tässä, koska jakkara on mun. Tai Pesosen. Se ei oo tarkistanut.',
            'Ota tuoppi. Mä löysin sen jostain. En muista mistä, mutta se oli täysi.',
          ],
          after() { g.give('olut'); },
        };
      }
      return { lines: ['Mä lähden kotiin kohta. Tai en lähde. Kumpi on lyhyempi matka?'] };
    },

    erkko(g, npc) {
      if (!npc.flags.met) {
        npc.flags.met = true;
        return {
          lines: [
            'Erkko. Iso mies. Mahtuu hädin tuskin tähän pubiin.',
            'Biljardissa mä oon lyömätön. Kerran hävisin, mutta se oli pöydän vika.',
            'Tässä, vedä tää kossu, niin kerron salaisuuden.',
            'Salaisuus: Sepi ei oikeasti ole pieni. Muut vaan seisoo liian kaukana.',
          ],
          after() { g.give('kossu'); },
        };
      }
      return { lines: ['Mä pelaan yksin, koska kukaan ei voita mua. Eikä uskalla yrittää.'] };
    },
  },

  // Interactable objects in interiors. id matches `props` in world.js.
  // Return { lines, after? } just like NPC dialogue.
  props: {
    // ---- Kimmon kämppä (the starting flat) ----
    wc(g) {
      return { lines: g.flags.wcSeen
        ? ['Vessa. Vetäisit, mutta et uskalla katsoa.']
        : ['Vessanpytyn takana on tyhjä pizzalaatikko, ja laatikossa luki "Kimmo + minä, ei kerrota Pokkarille". Ei sano mitään muuta.'],
        after() { g.flags.wcSeen = true; } };
    },
    peili(g) {
      const dressed = g.flags.dressed;
      return { lines: dressed
        ? ['Peilissä on joku, joka näyttää ihmiseltä. Melkein. Hampaissa on nakin kääre.']
        : ['Peilissä on alaston mies, jonka poskessa on laatan kuvio ja otsassa teksti "KIMMO" tussilla. Ei, tämä on peilikuva. Se on "OMMIK". Joku on kirjoittanut sen väärinpäin.'] };
    },
    poyta(g) {
      return { lines: ['Pöydällä on tyhjä pizzalaatikko, yksi olut ja lappu: "Takaisin kohta. K." Lapun alareunassa on öljytahra ja ranskalainen piirros kalasta.', 'Kohta voi tarkoittaa mitä tahansa. Se on Kimmon lempisana.'] };
    },
    sanky(g) {
      return { lines: ['Kimmon sänky. Peitto on lattialla, tyyny on pesualtaassa. Sängyssä ei ole ketään, mutta peiton alla on yksi märkä pyyhe.', 'Märkä pyyhe. Kuka lähtee pyyhe mukanaan mihinkään?'] };
    },
    jaakaappi(g) {
      if (g.flags.handle) return { lines: ['Jääkaapissa on enää kaksi ketsuppipulloa ja yksi sinappi. Ei sen enempää hyvää.'] };
      return { lines: [
        'Avaat jääkaapin. Sisällä on ketsuppia, kolme kananmunaa, sipulinpuolikas ja... ovenkahva.',
        'Ovenkahva. Jääkaapissa. Voin-rasian vieressä. Kimmo on selvästi ajatellut jotain.',
        'Pidät sen kädessäsi hetken. Se on kylmä. Se on varmasti ainoa asia tässä kämpässä, joka on.',
        'Myös yksi olut kaapin ovessa. Otat sen. Se on aamu, ja olet itsekin vain ihminen.',
      ], after() { g.flags.handle = true; g.give('olut'); g.toast('Ovenkahva! Ulko-ovi aukeaa nyt.', 3.5); } };
    },
    kaappi(g) {
      const f = g.flags;
      const open = () => ({ lines: [
        'Kaapin sisällä on Kimmon salainen kansio. Kannessa lukee: "JOS MÄ KADUN: EI PANIIKKIA."',
        'Sivu 1: "Pesonen lupasi hankkia venelaiturin vuokrasopimuksen. Hauki ei lupaa mitään, mutta se oli silti paras tuttavuuteni."',
        'Sivu 2: "Jos katoan, olen kalassa. Ei kukaan katoa oikeasti. Se vain näyttää siltä muiden silmissä."',
        'Sivu 3 (tussilla alareunassa): "Etsi laiturilta soutuvene. Siellä on viimeinen vihje. Ja pyyhe."',
        'Kansion välissä on 25 euroa ja lappu: "Maksa Sepille takaisin." Sepi ei saa tietää tästä mitään.',
      ], after() { g.flags.kaappi = true; g.pay(25, 'Kimmon kaapista löytyi 25 €.'); g.toast('Kimmon päiväkirja: laiturin soutuvene on tärkeä.', 4); } });
      if (f.kaappi) return { lines: ['Kimmon kaappi on tyhjä, paitsi pölyä ja yksi väsynyt hämähäkki. Kansio on mukanasi.'] };
      if (GTK.blackout && GTK.blackout.active(g)) return Object.assign(open(), { lines: ['Sähkökatko! Kaapin elektroninen lukko ei saa virtaa, ja ovi lipsahtaa auki kuin ei olisi koskaan ollut kiinni.'].concat(open().lines) });
      return { lines: [
        'Kimmon lukittu kaappi. Elektroninen lukko, nelinumeroinen koodi.',
        'Ovessa on tarra Kimmon käsialalla: "Koodi = sen vuosi, kun lempikauppani perustettiin. Älä unohda."',
        'Mikä se kauppa oli, ja mikä vuosi?',
      ], after() {
        const years = ['1952', '1974', '1998', '2004'];
        g.openMenu({ title: 'KOODI', options: years.map((y) => ({ label: y })).concat([{ label: 'Peruuta' }]), onPick(i) {
          if (i < 0 || i >= years.length) return;
          if (years[i] === '1974') { g.state = 'play'; g.openDialog('Kimmon kaappi', open().lines, open().after); }
          else g.toast('Piip. Väärä koodi. Lukko hymyilee ylimielisesti.', 3);
        } });
      } };
    },
    ovi(g) {
      const f = g.flags;
      if (!f.dressed) return { lines: ['Alasti ulos? Ei. Naapuri soittaa taas poliisille. Etsi vaatteet.'] };
      if (!f.handle) return { lines: ['Ulko-ovessa on reikä, jossa kahvan pitäisi olla. Kuka vie ovenkahvan? Kimmo vie ovenkahvan.', 'Katso keittiöstä. Tai jääkaapista. Tai mistä tahansa, minne kukaan ei viisaana laittaisi ovenkahvaa.'] };
      return { lines: ['Kahva on paikoillaan. Ovi aukeaa. Maailma odottaa ulkona, ja sen mukana Kimmo. Ehkä.'] };
    },

    jukebox(g) {
      const songs = [
        'Jukeboksi soittaa: "Kerimäen Kaiho" (humppaversio).',
        'Jukeboksi soittaa: "Puruveden pohjamutaa" kuusi kertaa putkeen.',
        'Jukeboksi soittaa: jotain, mikä kuulostaa ananaspitsalta.',
        'Jukeboksi soittaa: "Savonlinnan sumussa". Pokkari laulaa mukana väärin.',
      ];
      return { lines: [GTK.util.pick(songs)] };
    },

    kermakannu(g) {
      if (g.flags.kermaJuotu) return { lines: ['Tyhjä. Pirkko katsoo sinua. Tiedät, mitä teit.'] };
      return {
        lines: [
          'Kermakannu. Sisällä jotain valkoista ja viileää.',
          'Maistat. Se on kermaa. Tai jotain kermaa muistuttavaa. Vatsa kiittää, silmät eivät.',
        ],
        after() {
          g.flags.kermaJuotu = true;
          g.hangover = Math.max(0, g.hangover - 15);
          g.promille = Math.max(0, g.promille - 0.2);
          g.toast('Krapula -15, promillet -0,2.');
        },
      };
    },

    dog() {
      return { lines: [GTK.util.pick([
        'Wanha koira. Täytetty vuonna 1987. Se oli pubin ensimmäinen asiakas.',
        'Täytetty koira katsoo sinua. Sillä on parempi ilme kuin useimmilla asiakkailla.',
        'Koiran kaulassa roikkuu kyltti: "ÄLÄ ANNA KALJAA". Joku on antanut. Sen kuonossa on vaahtoa.',
      ])] };
    },

    kello(g) {
      if (g.q.kello === 1) {
        return {
          lines: [
            'Vedät nuorasta. Kerimäen kirkonkellot soivat. Kolmetuhatta nelisataa istumapaikkaa värähtää.',
            'Kauko herää, huutaa ja nukahtaa uudelleen.',
          ],
          after() { g.q.kello = 2; g.toast('Kellot soivat! Kerro Papille.', 3); },
        };
      }
      return { lines: ['Et uskalla vetää nuorasta ilman lupaa. Pappi voisi kuulla. Tai Jumala.'] };
    },

    taulu(g) {
      if (g.q.rehtori === 1) {
        return {
          lines: ['Pyyhit taulun. Piirros katoaa. Jäljelle jää vain nolo olo ja liituhaju.', 'Nurkassa oli pieni "K". Taiteilija oli signeerannut työnsä. Joku, jolla on tyyliä ja ehkä pyyhe.'],
          after() { g.q.rehtori = 2; GTK.clues.find(g, 'taulu', true); g.toast('Taulu pyyhitty. Kerro Ijäkselle. Uusi vihje: Liitutaulun taiteilija [J]', 4); },
        };
      }
      if (g.q.rehtori >= 2) return { lines: ['Taulu on puhdas. Siinä lukee vain "Pyyhitty". Täydellistä.'] };
      return { lines: ['Taululla on piirros kaljusta, isosta miehestä. Alla lukee IJÄS. Joku ei ole pitänyt hänestä.'] };
    },

    akvaario(g) {
      return {
        lines: [
          'Katsot akvaarioon. Kala katsoo sinua. Se vilkuttaa. Se ei ole mahdollista.',
          'Se kuiskaa jotain. Jotain Pokkarista. Ja nallesta.',
        ],
        after() { g.spawnVision('kala'); },
      };
    },

    hauki(g) {
      if (GTK.clues.has(g, 'vene')) {
        return { lines: ['Hauen jalusta on tyhjä. Alla on pyyhkeestä revitty lappu: "Lainassa. K."'] };
      }
      return { lines: ['Täytetty hauki. 1,3 metriä. Silmät seuraavat sinua. Pidät kiinni lompakostasi.'] };
    },

    hylly_olut(g) { return GTK.dialogue.shelf(g, 'olut', 4, 'Olut. Hylly on puoliksi tyhjä. Joku kävi aiemmin. Se olit sinä, ehkä.'); },
    hylly_vesi(g) { return GTK.dialogue.shelf(g, 'vesi', 1, 'Vesi. Kerimäellä sitä tulee myös hanasta, mutta tämä on pullossa. Se on hienompaa.'); },
    hylly_kahvi(g) { return GTK.dialogue.shelf(g, 'kahvi', 2, 'Kahvi. Pannukahvia termoksessa. Sirkka keitti sen viime viikolla.'); },
    hylly_lonkero(g) { return GTK.dialogue.shelf(g, 'lonkero', 5, 'Lonkero. Maistuu limsalta, mutta potkii kuin muuli. Tiedät sen jo.'); },
    hylly_lehti(g) { return GTK.dialogue.shelf(g, 'lehti', 1, 'Lehtiteline. Puruvesi on ainoa lehti, jota kylällä painetaan. Se on myös ainoa, jota luetaan.'); },
    hylly_mato(g) { return GTK.dialogue.shelf(g, 'mato', 1, 'Matopurkki: "Elävää syöttiä. Kohtuullisen elävää."'); },
    hylly_nakki(g) { return GTK.dialogue.shelf(g, 'nakki', GTK.config.nakkiPrice, 'Kuumatiski. Nakkeja on aina. Se on kylän vakaa perusta.'); },
    hylly_kossu(g) { return GTK.dialogue.shelf(g, 'kossu', 8, 'Kossu. Pullo on pienempi kuin se tuntuu. Sen vaikutus on isompi.'); },
    pullokone(g) {
      const per = GTK.config.bottlesPerEuro, have = g.bottles || 0;
      if (have < per) {
        return { lines: [
          'Pullonpalautusautomaatti. Näyttö: "Syötä pullo."',
          have
            ? 'Sulla on ' + have + ' pullo. Pantti maksetaan kahdesta pullosta (1 €). Etsi lisää.'
            : 'Sulla ei ole yhtään tyhjää pulloa. Kone kuuluttaa: "Kiitos kerimäkeläisestä ympäristötyöstä." Se on vähän pilkallista.',
        ] };
      }
      const euros = Math.floor(have / per), n = euros * per;
      return {
        lines: ['Syötät koneeseen ' + n + ' pulloa. Kone rahisee ja kolisee.', 'Pantti: ' + euros + ' €. Kuitti tulee ulos, ja kone nielaisee sen takaisin.'],
        after() { g.bottles -= n; g.pay(euros, 'Pantti +' + euros + ' €'); },
      };
    },
    vaaka(g) {
      return { lines: [
        'Vaaka. Astut päälle. Se näyttää: "ERROR". Astut pois. Se näyttää: "Kiitos".',
        { who: 'Helmi', text: 'Älä kuule välitä siitä. Se on aina ollut tuollainen. Samoin kuin lääkäri.' },
      ] };
    },
    ilmoitustaulu() {
      return { lines: [
        'Etsintäkuulutettu: Nalle-Pekka. Epäillään: karkaamisesta ja lemmikiksi ryhtymisestä pyytämättä.',
        'Viimeksi nähty: Pokkarin sängyssä, 1997. Palkkio: ei mitään. Yhteystiedot: älä.',
      ] };
    },

    tikat(g) {
      return {
        lines: [
          { who: 'Erkko', text: 'Tikkaa? Panos on sun ylpeys. Jos saat yli 70, mä maksan kaksi euroa. Yli 120, neljä.' },
          'Kolme tikkaa. Tähtäin heiluu sitä enemmän, mitä enemmän olet juonut. Heitä painamalla E.',
        ],
        after() { GTK.darts.start(g); },
      };
    },

    sauna(g) {
      const lines = [
        'Harjumajan sauna. Kiuas on valmiiksi lämmin. Se on aina lämmin. Reijo lämmittää sitä myös kesällä, periaatteesta.',
        { who: 'Reijo', text: 'Käy vaan. Mä istun jo täällä. Ei, älä katso. Löylyä!' },
        'Istutte hiljaa. Reijo heittää vettä kiukaalle ja sanoo "tää on se oikea". Aikaa kuluu. Paljon aikaa.',
        { who: 'Reijo', text: 'Paras selvittäjä on sauna. Toiseksi paras on toinen sauna.' },
      ];
      return {
        lines,
        after() {
          g.hangover = Math.max(0, g.hangover - 40);
          g.promille = Math.max(0, g.promille - 0.5);
          if (g.smelly) { g.smelly = false; g.stats.washed = 1; g.toast('Sauna vei hajun. Reijo ei kommentoinut. Se oli ystävällistä.', 3.5); }
          g.min += 45;
          g.fade = 0.8;
          g.flags.sauna = (g.flags.sauna || 0) + 1;
          g.toast('Sauna: krapula -40, promillet laskevat. Kello kului 45 min.', 4);
        },
      };
    },

    sukset() {
      return { lines: ['Sukset. Tuoksuvat vahalta ja särkyneiltä haaveilta.'] };
    },
  },
};

// Clue givers. Each entry adds a few lines to an NPC's normal conversation
// and records the clue once the dialogue closes. `when(g, npc)` may hold the
// clue back (the clue's own prerequisites are checked by GTK.clues.can).
// `hint` is said once when the clue is blocked, to nudge the player.
GTK.dialogue.clueGivers = [
  { npc: 'pesonen', clue: 'pubi', lines: [
    { who: 'Sinä', text: 'Pesonen, muistatko eilisen? Mä ja Kimmo?' },
    'Kimmo? Pitkä, hymyilee liikaa, ei maksa? Joo. Kaksi pitsaa ja yhdeksän olutta. Mulla on se kirjassa. Kimmo sanoi maksavansa myöhemmin.',
    'Sitten se sanoi hoitavansa Pokkarin asian. Pokkari seisoi oven vieressä ja kuuli kaiken. Siitä asiasta ei ole sen jälkeen puhuttu.',
  ] },
  { npc: 'erkko', clue: 'tikka', when: (g) => g.flags.dartsPlayed, lines: [
    'Sä heitit mun taulua. Okei. Nyt mä puhun.',
    'Kimmo oli tässä eilen. Se voitti mut kolme kertaa putkeen. Taulu oli vinossa, mutta se voitti silti.',
    'Sitten se sanoi lähtevänsä "hakemaan jotain Pokkarilta". Mä en kysynyt, mitä. Mä kysyn nyt: mitä?',
  ], hint: ['Mä puhun vain tikanheittäjille. Taulu on tuolla seinällä. Yritä edes.'] },
  { npc: 'kauko', clue: 'kirkko', lines: [
    'Zzz... hm? Joo, joo. Joku istui tähän aamulla. Pyyhe päällä. Märkä tukka.',
    'Se kysyi, voiko kalat herättää kirkonkelloilla. Mä sanoin, että ei. Se sanoi, että kokeillaan silti.',
    'Sitten se lähti rannalle päin. Pyyhe liehui. Mä jatkoin nukkumista.',
  ] },
  { npc: 'tuula', clue: 'nakit', lines: [
    'Kimmo? Pitkä, pyyhe, hymyilee? Joo! Se osti kaksitoista nakkia kerralla. Kuudelta aamulla.',
    'Se kysyi, voiko kalaa syöttää nakilla. Mä sanoin, etten tiedä. Se sanoi, että selvitetään.',
    'Se lähti järven suuntaan nakit kainalossa. Mä kirjasin sen tilastoihin: paras asiakas koskaan.',
  ] },
  { npc: 'ilpo', clue: 'ilpo', lines: [
    'Aijaa, Kimmo. Se pitkä? Se nukkui mun varastossa kaksi tuntia, kunnes mä löysin sen. Se pyysi, etten kerro kenellekään.',
    'Mä lupasin. Mä kerroin nyt sulle. Mutta sä et ole kukaan. Sä olet kaveri. Se on eri asia.',
    'Se sanoi lähtevänsä kirkolle. Se halusi "rukoilla kalojen puolesta".',
  ] },
  { npc: 'hayka', clue: 'hayka', lines: [
    'Hoh! Kimmo! Mä näin sen aamulla, kun polkaisin museon ohi. Se käveli järvelle päin, pyyhe päällä ja kainalossa... täytetty hauki!',
    'Se huusi mulle: "Mä löysin sen!" Mä en pysähtynyt. Reitti oli kesken. Mutta mä muistan. Mä muistan aina. Hoh.',
  ] },
  { npc: 'taisto', clue: 'vene', lines: [
    'Voi herran jestas! Sä tulit juuri oikeaan aikaan. Mulla on vihdoin joku, jolle kertoa.',
    'Aamulla huomasin, että museon hauki on poissa. Jalustalla oli pyyhkeestä revitty lappu: "Lainassa. K."',
    'Ja mun soutuvene oli poissa. Menin laiturille katsomaan, ja siellä se on. Veneessä nukkuu joku, hauki kainalossa. Se kuorsaa niin, että vesi väreilee.',
    'Mä en uskaltanut mennä lähelle. Laituri on museon takana rannalla. Jos haet jotain kadonnutta, katso sieltä. Ja tuo hauki takaisin, kiitos.',
  ], hint: ['Mä huomaan kyllä asiat. Tule takaisin, kun tiedät, mistä kysyä.'] },
  { npc: 'mauno', clue: 'poliisi', when: (g) => !GTK.schedule || !GTK.schedule.enabled.on || (g.min / 60) % 24 >= 20, hint: ['Mauno: "Mä en puhu virka-aikaan. Käy illalla Wanhassa Koirassa, kun olen vapaalla."'], lines: [
    'Kimmo? Ei ole ilmoitettu kadonneeksi. Eikä ole tarvinnutkaan.',
    'Mä sanoin Jarille: jos Kimmo ilmestyy, ilmoita. Jari sanoi: kuka Kimmo? Mä sanoin: juuri.',
    'Mutta jos näet Pokkarin ensin, juokse. Se on poliisin neuvo.',
  ] },
];

(function () {
  const D = GTK.dialogue;
  D.clueGivers.forEach((spec) => {
    const orig = D.npc[spec.npc];
    if (!orig) return;
    D.npc[spec.npc] = function (g, npc) {
      const res = orig.call(this, g, npc);
      const C = GTK.clues;
      if (C.has(g, spec.clue)) return res;
      if (!C.can(g, spec.clue) || (spec.when && !spec.when(g, npc))) {
        const key = 'hint_' + spec.clue;
        if (spec.hint && !npc.flags[key]) {
          npc.flags[key] = true;
          return Object.assign({}, res, { lines: res.lines.concat(spec.hint) });
        }
        return res;
      }
      return {
        lines: res.lines.concat(spec.lines),
        after() { if (res.after) res.after(); C.find(g, spec.clue); },
      };
    };
  });
})();

