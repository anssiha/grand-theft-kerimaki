'use strict';

// Dialogue. Each NPC id maps to a function (g, npc) -> { lines: [...], after?: fn }.
// `g` is the game state; npc.flags is per-NPC memory for "already talked" logic.
GTK.dialogue = {
  intro: [
    'Ugh. Kylpyhuoneen lattia on kylmä ja poskessa on ruudun kuvio.',
    'Olet alasti. Vessanpytty on nähnyt sinut pahimmillasi, mutta se ei kerro kenellekään.',
    'Eilisillasta on jäljellä yksi asia: Kimmo. Kimmo oli mukana. Kimmoa ei näy missään. Kämppä on hiljainen.',
    'Ensin vaatteet: kengät, housut ja paita. Sitten ulos.',
    {
      text: 'Päätä särkee, ja on yhtä aikaa hiki ja kylmä. Olisiko aika miettiä, mistä aloittaa?',
      opts: [
        { label: 'Mitä mun pitää tehdä?', say: null, ask: true, lines: ['Etsi Kimmo. Puhu kyläläisille, joku näki jotain. Tutki kaikki, mikä näyttää epäilyttävältä.', 'Vihjeet kertyvät muistikirjaan [J], ja kylän kartan näet [K]:lla.'] },
        { label: 'Entä raha?', say: null, ask: true, lines: ['Rahaa saa palveluksilla ja pulloilla. Taskusta löytyy ' + GTK.config.startMoney + ' €, vaikka taskuja ei ole.', 'Humalassa kannattaa varoa: promillet pyörittävät päätä, ja kovasta kännistä saa nukkumalla pois.'] },
        { label: 'Ei, nyt liikkeelle.', say: null, lines: [] },
      ],
    },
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
    'Moi, mie halusin vain... jutella. Kaikkien kanssa. Oon ihan selevä.',
    'Kuule, onkos täälä... semmonen... kuule.',
    'Hei! Sie oot kaks! Hei kaikki, tääl on kaks!',
    'En mie oo humalassa. Mie oon vaan vähän nopeempi ku lattia.',
    'Mitäs sulle kuuluu... ja mulle... vai sulle?',
    'Anna mulle yks... anna mulle mitä sulla on. Mie otan sen.',
  ],

  confusedReplies: [
    'Mitä? En ymmärtänyt sanaakaan. Okei, kerro uudestaan.',
    'Puhutko sie ny suomea? Ei haittaa. Mie kuuntelen.',
    'Hetki, hetki. Mie yritän ymmärtää.',
    'Joo joo. Sie tarkoitit jotain. Mie tiiän mitä. Ehkä.',
  ],

  // Police arrest scene. info: { fine, paid, canPay, promille, drunkDriving, hits }
  arrest(g, info) {
    const L = [
      'Jari. Konstaapeli. Håykän veljenpoika. Älä kerro äidille, että mie tein tämän.',
      'Pysähdy. Puhalla.',
    ];
    const p = info.promille;
    L.push('Puhallus: ' + p.toFixed(2) + ' ‰. ' + (p > 1.5 ? 'Voi veljet. Voi veljet.' : (p > 0.5 ? 'Ei hyvä.' : 'Aika selvä. Epäilyttävää.')));
    if (info.drunkDriving) L.push('Ajoit ajoneuvolla humalassa. Se on laitonta ja tyhmää. Ajoneuvo takavarikoidaan.');
    if (info.hits > 0) L.push('Lisäksi ajoit ' + (info.hits > 1 ? info.hits + ' kyläläisen' : 'kyläläisen') + ' päälle. Ihmiset valittavat. Erityisesti ne ihmiset.');
    L.push('Sakko: ' + info.fine + ' €.');
    if (info.canPay) L.push('Maksettu. Kiitos. Mene. Äläkä aja. Äläkä sano äidille.');
    else L.push('Sulla on vaan ' + info.paid + ' €. Se ei riitä. Yö putkaan. Ota se rauhallisesti. Se on kuin hotelli, mutta ilman hotellia.');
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

  // A place to sleep it off. Not offered when sober and rested.
  sleepSpot(g, title, lines) {
    if (g.promille < 0.3 && g.hangover < 20) return { lines: [title + '. Et ole väsynyt etkä humalassa. Ei nyt.'] };
    return { lines, after() {
      g.openMenu({ title: 'Nukutaanko?', options: [
        { label: 'Nuku 2 tuntia', note: 'promillet -1, krapula -16' },
        { label: 'Nuku 4 tuntia', note: 'promillet -2, krapula -32' },
        { label: 'Nuku 8 tuntia', note: 'koko yö pois' },
        { label: 'Ei nyt' },
      ], onPick(i) {
        if (i < 0 || i > 2) return;
        const h = [2, 4, 8][i];
        g.min += h * 60;
        g.promille = Math.max(0, g.promille - h * 0.5);
        g.hangover = Math.max(0, g.hangover - h * 8);
        g.fade = 1.2;
        g.toast('Nukuit ' + h + ' tuntia. Kello on ' + GTK.clock.hhmm(g) + '. Päässä ei enää jyskytä niin kovaa.', 4);
        GTK.clock.update(g, 0);
      } });
    } };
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
      'Seinässä lukee "Pekka oli täällä". Alla: "Mie myös." Alla: "Mie ensin."',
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
    'Mihinkä sie ajat!',
    'Mun polvi!',
    'Hei! HEI!',
    'Saatanan hullu!',
    'Mie soitan Kimmolle, työ saatte nähhä!',
  ],

  grannyHitLines: ['HOH! MUN PYÖRÄ!', 'Katso eteesi, poika!', 'Mie kerron äitillesi!', 'Mun viini! Mun viini!', 'Tää on viimenen pisara, tää!'],

  // Shown as a toast when you crash.
  bumpLines: ['Bonk.', 'Aijai.', 'Se oli seinä.', 'Puu ei väistänyt.', 'Ei se ollut siinä äsken.'],

  npc: {
    reijo(g, npc) {
      if (!g.flags.dressed) {
        npc.flags.hint = true;
        return {
          lines: [
            'Jaaha. Taas joku könyää alasti Harjumajan pihalla. Kolmas viikko putkeen.',
            'Älä katso mua noin. En mie oo ottanu sun vaatteita. Ne on varmaan Kimmon kämpällä.',
            'Mene takasin portaita ylös ja laita jotain päälle. Ihan oikeesti.',
          ],
        };
      }
      if (!npc.flags.met) {
        npc.flags.met = true;
        g.q.paketti = 1;
        return {
          lines: [
            'Ahaa! Vaatteet päällä. Nyt sie näytät melekeen ihmiseltä. Melekeen.',
            'Mie kannoin sut eilen yöllä Kimmon kämpälle nukkumaan. Sie olit nukahtanu muurahaispesään. Selkä on vieläki kipee.',
            {
              text: 'Reijo nojaa haravaan ja pitelee kolisevaa pakettia.',
              opts: [
                { label: 'Missä Kimmo on?', ask: true, lines: ['Se oli täälä eilen saunassa sun kanssa. Pakkas jotain pakettiin ja lähti ennen aamua itään päin, pyyhe päällä.', 'Se sano: "kierrätä kylällä, älä kysy". Mie en kysyny. Mie en kysy koskaan.'] },
                { label: 'Mitä eilen oikein tapahtu?', ask: true, lines: ['Sie menit saunan jälkeen haukkaamaan happea ja kaavuit pesään. Kimmo peitteli sut lehdillä ja lähti.', 'Sie et muista mitään, ku sie et muista koskaan mitään. Se on ihan normaalia.'] },
                { label: 'Mikä se paketti on?', ask: true, lines: ['En mie tiiä. Se kolisee. Älä availe.'] },
                { label: 'Mitä mun pitäis tehdä?', lines: ['Tee mulle palvelus. Vie tää paketti Ilpolle koululle.', 'Ilpo maksaa kuljetuksesta ja ohjaa sua eteenpäin. Näin täälä asiat hoituu.', 'Mopo on tuossa tien vieressä. En mie oo nähny mitään. Tässä kahvia.'] },
              ],
            },
          ],
          after() { g.give('kahvi'); GTK.clues.find(g, 'sauna', true); g.toast('Uusi tehtävä: Kiertävä paketti. Uusi vihje: Saunayö [J]', 4); },
        };
      }
      if (g.q.paketti === 1) return { lines: ['Paketti Ilpolle, koululle. Pohjosee tietä pitkin. Mene jo.'] };
      return { lines: ['Kimmo meni itään. Mene perään. Mulla on pihaa haravoitavana ja yks mies, joka ei lähe.'] };
    },

    ilpo(g, npc) {
      if (g.q.paketti === 1) {
        g.q.paketti = 2;
        return {
          lines: [
            'Ilpo, koulun talkkari. Ai paketti Reijolta. Kolisee kivasti.',
            'Hmm. Ei tää mulle kuulu. Tää on Papin. Ne vaihtaa näitä keskenää ku kortteja.',
            'Tässä ' + GTK.R.ilpo + ' euroa kuljetuksesta. Vie se Papille kirkolle. Älä kysy mitä siinä on. Mie kysyin kerran.',
          ],
          after() { g.pay(GTK.R.ilpo, 'Ilpo maksoi ' + GTK.R.ilpo + ' €. Paketti: Pappille.'); },
        };
      }
      if (!npc.flags.met) {
        npc.flags.met = true;
        return {
          lines: [
            'Pst. Ilpo, koulun talkkari. Älä sano rehtorille. Tää on siivousainetta.',
            '...No ei oo. Mutta se on 5,5 prosenttia.',
            'Ota lonkero. Mulla on varasto kattilahuoneessa.',
          ],
          after() { g.give('lonkero'); },
        };
      }
      return { lines: ['En mie oo nähny sua. Etkä sie oo nähny mua. Kouluun ei menä tänää.'] };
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
            {
              text: 'Pappi odottaa hurskaasti.',
              opts: [
                { label: 'Voiko täällä saada anteeksi?', ask: true, lines: ['Jumala antaa anteeksi. Europubin Pokkari ei. Hän ei anna anteeksi mitään.', 'Hitto, ampiainen! Vittu! ...Unohda, että kuulit tuon.'] },
                { label: 'Onko täällä jotain tekemistä?', lines: offer },
              ],
            },
          ],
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
            'Kuules nuori mies! Mikäs paketti se siinä on? Anna tänne.',
            '...Voi hyvänen aika. Ei tää oo mun. Tää on Matin. Se unohti tän tänne 1994.',
            'Tässä ' + GTK.R.raili + ' euroa. Vie se Matille. Se on Wanhan Koiran terassilla. Tai sen alla.',
          ],
          after() { g.pay(GTK.R.raili, 'Raili maksoi ' + GTK.R.raili + ' €. Paketti: Matille.'); },
        };
      }
      if (q.kissa === 0) {
        q.kissa = 1;
        return {
          lines: [
            'Kuules nuori mies! Sie haiset samalta ku mun edesmennyt mies vuonna 1987.',
            'Mauri-kissa karkas. Se on lihava, ilkeä ja ainoa, joka vielä kuuntelee mua.',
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
            'Mauri! Voi sie pieni vastenmielinen otus! Missä sie oot ollu?!',
            'Mauri sihisee sulle. Se on kiitos.',
            'Tässä ' + GTK.R.kissa + ' euroa. Ja kerro, jos näet Matin. Se on mulle velkaa kaksi kiloa silakkaa.',
          ],
          after() { g.pay(GTK.R.kissa, 'Raili maksoi ' + GTK.R.kissa + ' €.'); },
        };
      }
      return { lines: ['Ei mulla oo enempää! Mene pesulle!'] };
    },

    matti(g, npc) {
      const q = g.q;
      if (q.paketti === 4) {
        q.paketti = 5;
        return {
          lines: [
            'Heeei! Paketti! Jaa jaa, mie avaan sen. Hic.',
            '...',
            'Voi vittu. Tää ei oo mun. Tää on Nalle-Pekka. Pokkarin Nalle-Pekka. Se nukkuu sen kanssa vieläkin.',
            'Pokkari, se iso koulukiusaaja. Se hukkas sen vuonna -97, ja sillä oli sen jälkeen hirveä kuukausi, minkä koko koulu muistaa.',
            'Tässä ' + GTK.R.matti + ' euroa. Vie se Pokkarille Europubin ovelle. Mutta älä katso sitä silmiin. Ja älä naura. Tai naura, mutta vasta ku se on kääntäny selän.',
          ],
          after() { g.pay(GTK.R.matti, 'Matti maksoi ' + GTK.R.matti + ' €. Nalle-Pekka: Pokkarille.'); },
        };
      }
      if (q.velka === 1) {
        q.velka = 2;
        return {
          lines: [
            'Mitä?! Pirkko?! Hic. Mie en oo... ai. Se kolmen euron juttu.',
            'Tässä. *kourallinen kolikoita, nöyhtää ja yksi hammas* Sano sille, että mie rakastan sitä. Tai ei. Ei, älä sano.',
          ],
          after() { g.toast('Sait Matilta kolikot. Vie ne Pirkolle.', 3); },
        };
      }
      if (q.kalja === 0) {
        q.kalja = 1;
        q.kaljaBase = g.stats.drinks;
        return {
          lines: [
            'Heeei! Sie oot se Harjumajan kaveri! Tää on Wanha Koira. Kermakannu on sisällä.',
            'Kuules, mulla on yks pyyntö. Juo mun kaa kaks olutta. En mie juo yksin. Siitä tulee semmonen olo, että on juoppo.',
            {
              text: 'Matti katsoo sinua toiveikkaana. Hic.',
              opts: [
                { label: 'Miks kukaan ei juo sun kaa?', ask: true, lines: ['No... Ei se oo mun vika. Mie vaan puhun ja puhun, ja sitte ne lähtee. Ja jättää lasit.'] },
                { label: 'Paljonko maksat?', lines: ['Mie maksan ' + GTK.R.kalja + ' euroa. Halvempaa seuraa ei oo kukaan koskaan saanu.', 'Olutta on tuolla ja tuolla ja ainaki yks puun alla. Hic.'] },
              ],
            },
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
              'Kaks?! Sie oot mun paras ystävä! Hic. Tai joku tuttu. Pirkko?',
              'Tässä ' + GTK.R.kalja + ' euroa. Ja jos näät Pirkon, sano ettei mua oo.',
            ],
            after() { g.pay(GTK.R.kalja, 'Matti maksoi ' + GTK.R.kalja + ' €.'); },
          };
        }
        return { lines: ['Vielä ' + (2 - n) + ' olutta. Mie odotan. Mie oon hyvä siinä. Mie oon odottanu Pirkkoa vuodesta 1994.'] };
      }
      return { lines: ['Zzz... mitä... ai sie. Onkos Pirkko kysellyt?'] };
    },

    hayka(g, npc) {
      if (!npc.flags.met) {
        npc.flags.met = true;
        return {
          lines: [
            'Hoh hoh! Håykkä täälä, poika! Mie pyöräilen kylältä kylälle. Joka ikinen päivä. Vuodesta 1971.',
            'Mie tiiän kaiken. Pappi maistaa kirkkoviinit etukäteen, Ilpo vie siivousainetta ja Pokkari itkee yksin kylppärissä.',
            'Ota marjaviiniä. Itte tehty. Poliisi ei tiiä, ja jos tietää, se on mun veljenpoika.',
          ],
          after() { g.give('marjaviini'); },
        };
      }
      const gossip = [
        'Hoh! Pyörä tarttee öljyä. Ja mie tarttisin lisää viiniä.',
        'Pirkko ja Matti. Siitä ei sanota mitään. Hoh hoh. Siitä sanotaan kaikki.',
        'Älä aja traktorilla mun yli. Viimeksi se oli Sepi. Se istuu yhä siinä jakkaralla.',
        'Ijäs ei oo se, mitä se luulee olevansa. Ei kukaan meistä. Hoh.',
        'Jos näet norsun, se on viinan syytä. Jos näet vaaleanpunasen norsun, se on mun viinan syytä.',
      ];
      const lines = [GTK.util.pick(gossip)];
      if (g.promille > 1.5) lines.unshift('Hoh, sie näytät kahtena. Ota vettä. Tai viinaa. Sama.');
      return { lines };
    },

    ijas(g, npc) {
      const q = g.q;
      if (q.rehtori === 0) {
        q.rehtori = 1;
        const lines = [];
        if (g.promille > 1) lines.push('Haiset kossulta. Oletko oppilas? Et. Vanhempi? Et. Vierailija. Kamalaa.');
        lines.push(
          'Ijäs. Rehtori. Kalju, iso ja kiinnostunut kurinpidosta.',
          'Joku on piirtänyt taululle minusta kuvan. Se ei muistuta minua. Koko koulun mielestä se muistuttaa täsmälleen.',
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
      return { lines: ['Koulu on tänään kiinni. Miksi olet täällä? Mene pois. Ja älä mene Ilpon varastoon.'] };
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
            'Matti on mulle velkaa kolme euroa kermakannusta. Käy perimässä. Saat ' + GTK.R.velka + ' euroa provisiota.',
            'Se on vähän enemmän ku velka, mutta kuka sitä laskee.',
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
            'Tässä sun provisio: ' + GTK.R.velka + ' euroa. Ja jos näet sen, älä sano, että mie itkin.',
          ],
          after() { g.pay(GTK.R.velka, 'Pirkko maksoi ' + GTK.R.velka + ' €.'); },
        };
      }
      return { lines: ['Kermakannu on tuossa. Älä juo sitä. Tai juo, mutta älä sano että mie sanoin.'] };
    },

    kauko(g, npc) {
      if (!npc.flags.met) {
        npc.flags.met = true;
        return {
          lines: [
            'Kauko. Suntio. Zzz... hm? Mitä? Mie vaan lepuutin silmiä.',
            'Kolmetuhatta nelisataa istumapaikkaa, ja mie oon kokeillu kaikkia. Tää on pehmein. Kellot... joo. Ne soitetaan joskus, ku pappi huutaa.',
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
            'Mauno. Poliisimestari. Tai ainoa poliisi, joka asemalla on. Jari on kentällä.',
            'Täälä ei tapahdu mitään. Viimeks tapahtu, ku Pokkarin nalle katos. Se oli vuonna 1997.',
            'Jos ajat humalassa, Jari ottaa sut kiinni. Jos ajat tosi humalassa, Jari ei ota, mutta mie otan.',
          ],
        };
      }
      return { lines: [GTK.util.pick([
        'Täälä on rauhallista. Se on mun työ, pitää täälä rauhallista.',
        'Kahvia? Ei oo kahvia. Jari joi sen.',
        'Jos Håykkä kysyy, en mie oo nähny mitään.',
        'Putka on tyhjä. Haluutko vuokrata?',
      ])] };
    },

    helmi(g, npc) {
      if (!npc.flags.met) {
        npc.flags.met = true;
        return { lines: [
          'Helmi. Terveyskeskuksen sairaanhoitaja. Kolmekymmentä vuotta samalla vuorolla.',
          'Meille tullaan kolmella tavalla: jalan, ambulanssilla tai mopolla seinän läpi. Viimeinen on suosituin.',
          'Jos ajat liian lujaa ja osut johonkin, kukaan ei kysy sinulta mitään. Sinut vain tuodaan tänne. Lasku tulee perässä.',
        ] };
      }
      if (g.promille > 1) return { lines: ['Sinä haisit jo ennen kuin tulit ovesta. Istu. Ei, ei sinne, siinä on pyörätuolin paikka. Siinä on pyörätuoli.'] };
      return { lines: [GTK.util.pick([
        'Hyvää päivää. Onko tulossa ruumiinosa vai pelkkä sielu? Sieluille ei ole vastaanottoa.',
        'Lääkäri on lounaalla. Hän on ollut lounaalla vuodesta 2009. Hän syö hitaasti.',
        'Kaikki paikat on varattu. Paitsi sänky kolme. Se on varattu sinulle, koska tulet kuitenkin takaisin.',
        'Ei, pitsaa me ei anneta. Mutta jos kaadut kunnolla, saat kahvia. Se on melkein sama asia.',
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
      if (g.q.vene === 1 && !g.q.veneTulppa) items.push({ label: 'Tulppa (veneeseen)', price: 2, type: 'tulppa' });
      if (g.q.vene === 1 && !g.q.veneTerva) items.push({ label: 'Terva (veneeseen)', price: 3, type: 'terva' });
      const lines = first ? [
        'Sirkka Sairanen. Sairasen kauppa, perustettu 1974. Tavaraa on, ja ku ei oo, tilataan. Tilataan ja sitte odotetaan.',
        'Maksa mulle suoraan, ei hyllylle. Ei tää oo itsepalvelu. Se oli vitsi. Hyvä vitsi.',
      ] : [GTK.util.pick([
        'Päivää. Tai iltaa. Ostamaanko vai katsomaan, miten kallista kaikki on?',
        'Pullot palautetaan tuonne koneeseen. Pantti on pantti. Se on periaatekysymys.',
        'Älä koske pakastealtaaseen. Siellä on Pokkarin salainen varasto.',
        g.rainLevel > 0.4 ? 'Sataa. Sateenvarjoja ei oo. Ei oo koskaan ollu. Se on kylän suurin puute.' : 'Lehti tuli tänä aamuna. Tai ei tullu. Se on aina sama lehti.',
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
            g.promille > 0.8 ? 'Sie näytät siltä, että tarttet nakin. Tai kolme. Aloitetaan yhdestä.' : 'Ensimmäinen on aina parasta. Toinen on kokemus. Kolmas on elämäntapa.',
          ],
          after() { if (g.money >= price) sell(); else g.toast('Nakki maksaa ' + price + ' €.', 2.5); },
        };
      }
      if (g.money < price) return { lines: ['Nakki ' + price + ' euroa. Sulla ei oo. En mie anna velaksi. Sepille annoin kerran.'] };
      npc.flags.sold = (npc.flags.sold || 0) + 1;
      const lines = npc.flags.sold >= 5
        ? ['Viides nakki. Sie oot mun parhaita asiakkaita. Ja mun huolestuttavin.']
        : [GTK.util.pick(['Nakki ja sinappi. Kuten aina.', 'Tuoretta ja kuumaa. No ei se oo tuore. Mutta kuuma se on.', 'Ota. Syö. Älä kysy mistä liha on.'])];
      return { lines, after: sell };
    },

    lasse(g, npc) {
      if (!npc.flags.met) {
        npc.flags.met = true;
        return {
          lines: [
            'Lasse. Kerimäen Hiihtoseuran puheenjohtaja. Seuran lahja kyläläisille on Harjumajan hiekkakenttä.',
            'Viimeks hiihettiin 2007. Silloin satoi lunta kolme tuntia, ja mie pidin puheen.',
            'Jos haluat liittyä seuraan, jäsenmaksu on 20 euroa. Ei kun ilmaista se on. Mutta älä sano muille.',
          ],
        };
      }
      return { lines: [GTK.util.pick(['Hiihtäjä!', 'Taas sie. Hiihtoseura kiittää.'])] };
    },

    aaro(g, npc) {
      const C = GTK.clues, price = GTK.config.shotPrice;
      const story = [
        'Kimmo! Joo. Se tuli tänne eilen yhentoista maissa ja oli jo valmiiks onnellinen.',
        'Mie sanoin vitsillä: "Lyön vetoa, ettet sie uskalla varastaa Pokkarin nallea." Se ei kysyny, mikä nalle. Se tiesi.',
        {
          text: 'Aaro pyörittää tyhjää lasia.',
          opts: [
            { label: 'Mikä nalle?', ask: true, lines: ['Nalle-Pekka. Pokkarin lapsuudenystävä. Siitä ei puhuta. Eikä nauraa.'] },
            { label: 'Ja sitten?', lines: [
              'Kimmo sano "helppo nakki" ja lähti. Sie lähit perässä. Sie ehit juua vielä tuopin seisaaltaan, mikä oli vaikuttavaa.',
              'En mie tienny, että se oikeesti tekis sen. Se on koko illan huolestuttavin asia.',
            ] },
          ],
        },
      ];
      const first = !npc.flags.met;
      npc.flags.met = true;
      const lines = first ? [
        'Aaro. Viina-Aaro. Kysy mitä vaan Wanhasta Koirasta. Mie tiiän kaiken.',
        'Esimerkiks koira on nimeltää Rymy. Se on täytetty. Se oli täytetty jo ennen ku se kuoli. Pitkä tarina.',
        'En mie maksa koskaan mitään. Mie oon paikka, en asiakas.',
      ] : [GTK.util.pick(['Mitä sie tiiät Koirasta? Et mitään. Mie kerron.', 'Istu. Mie kerron sulle kaiken uuestaan.'])];
      if (C.has(g, 'haaste')) return { lines };
      if (g.flags.aaroShot) {
        return { lines: ['No niin. Kurkku on kostea ja muisti toimii.'].concat(story), after() { C.find(g, 'haaste'); } };
      }
      lines.push({ who: 'Sinä', text: 'Muistatko Kimmon? Pitkä, hymyilee liikaa. Oli täälä eilen illalla.' });
      lines.push('Kimmo... joo, jotaki muistan. Muistaisin paremmin, jos mun kurkkua kostutettais. Ei pakko. Vaan tosi suositeltavaa.');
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
              g.openDialog('Aaro', ['*kulaus* Aah. Kiitos. Nyt mie muistan.'].concat(story), () => C.find(g, 'haaste'));
            },
          });
        },
      };
    },

    // The finale. Kimmo sleeps by the campfire on Nuotiosaari; talking to him wakes him up.
    kimmo(g, npc) {
      const nalle = g.q.paketti === 6;
      const lines = [
        { who: 'Sinä', text: 'Vanhan nuotion ääressä nukkuu mies pyyhkeessä. Kainalossa on täytetty hauki, ympärillä lojuu nakinkääreitä.' },
        { who: 'Sinä', text: 'Kimmo.' },
        { who: 'Sinä', text: 'KIMMO.' },
        'Mmh... hauki... ei... mitä? Kuka? Paljonko kello on?',
        'Sie! Sie oot elossa! Mie luulin, että sie kuolit saunassa!',
        {
          text: 'Kimmo hieroo silmiään ja hymyilee liikaa.',
          opts: [
            { label: 'Sie jätit mut muurahaispesään.', ask: true, lines: [
              'Sie lähit itte! Sanoit "haen happea" ja kaavuit. Mie peittelin sut lehdillä. Se oli suurin ystävyydenosoitus, minkä mie oon ikinä tehny.',
              'Reijo kai sut sieltä nosti sitte? Hyvä mies. Selkä sillä tosin on.',
            ] },
            { label: 'Miks sulla on museon hauki?', ask: true, lines: [
              'Sie sanoit eilen, että hauki kuuluu järveen. Mie olin samaa mieltä. Se oli ainoo asia, mistä myö oltiin koko iltana samaa mieltä.',
              'Mie soudin tänne Nuotiosaareen, tein vanhaan nuotiopaikkaan tulen ja yritin työntää haukea järveen. Mutta hauki kellui. Sitte mie nukahin. Se kattoo mua vieläki.',
            ] },
            { label: 'Miten sie edes tänne pääsit?', ask: true, lines: [
              'Taiston toisella veneellä. Se on semmonen, mikä ei sinänsä uppoo. Se vaan käyttäytyy ku vene joka on aikonu upota.',
              'Mie jätin sen rantaan. Se on... joo, se ajelehti tuonne. Sie tulit varmaan jollain muulla.',
            ] },
            { label: 'No niin. Mitä sie nyt aiot?', lines: [
              nalle
                ? 'Ja se nalle! Pokkari sai sen, eiks? En mie oo kuullu mitään kauheeta. Se on hyvä merkki. Tai sitte se kuuluu vasta kohta.'
                : 'Ja se nalle... Eiks se oo vielä menny Pokkarille? Voi ei. Se oli ainoo osa suunnitelmasta, minkä mie tiesin menevän pieleen.',
              'Eikä mulla ollu oikeesti mitää suunnitelmaa. Mie vaan halusin voittaa jonku vedon.',
              'Hei, vielä yks juttu. Anteeksi, mutta... mikä sun nimi oli? Mie kysyin kolme kertaa eilen, ja sie sanoit joka kerta eri.',
              { who: 'Sinä', text: '...' },
              'Okei. Hauki ensin. Mitä myö tehhään sille?',
            ] },
          ],
        },
      ];
      return { lines, after() { GTK.finale.chooseAndWin(g); } };
    },

    opa(g, npc) {
      const q = g.q, hit = q.opaHits > 0;
      if (npc.flags.caught) { npc.flags.caught = false; return { lines: ['SIE! Sie heitit mun autoon munan! Mie näin sen! Mie näin kanan kasvot!', 'Kolme euroa vahingonkorvausta. Pesu maksaa ainaki sen.'], after() { const f = Math.min(3, g.money); g.money -= f; g.toast('-' + f + ' € vahingonkorvausta', 3); } }; }
      if (hit) {
        npc.flags.met = true;
        const n = q.opaHits;
        const pool = n >= 5 ? [
          ['MUN SAAB! MUN SAAB ON KUIN OMELETTIPANNU! KUKA SEN ON TEHNY?!', 'Sie! Sie näit varmaan jotain! Kuka se oli?! Mie vannon, mie löydän sen! Mie tunnistan sen kanan jäljistä!'],
          ['Viis munaa! VIIS! Joku on suunnitellu tän! Joku VIISAS! Tai tyhmä, mutta sitkeä!', 'Kuka? KUKA?! Sano nyt! ...Ei, älä sano. Mie en kestä tietää.'],
        ] : n >= 3 ? [
          ['Mun auto on täynnä munaa! MUNAA! Kuka heittää munia autoon?!', 'Sie et varmaan oo nähny ketään? Joku pitkä tai lyhyt tai... joku? Kana?'],
          ['Munakeltasta on tullu ruostetta. Mun Saab tuoksuu ku aamiainen!', 'Kuka sen on tehny? Mie kysyn joka ikiseltä. Sie oot seuraava.'],
        ] : [
          ['Mitä ihmettä?! Munaa! Mun autossa on MUNAA!', 'Kuka sen on tehny? Mie vartioin tästä lähtien. Tai oon vartioinu koko ajan. Mutta joku onnistu.'],
          ['Joku on heittäny munia mun Saabiin! Kuka tekee tommosta?!', 'Mie epäilen kanaa. Tai naapuria. Tai kanan naapuria.'],
        ];
        return { lines: GTK.util.pick(pool) };
      }
      if (!npc.flags.met) { npc.flags.met = true; return { lines: ['Opa. Mulla on Saab, vuosimallia 1991. Se on täysin ongelmaton ja täydellinen. Älä katso sitä liian läheltä, se tuntee sen.', 'Joo, vähäsen mie oon velkaa kalasta. Mutta kala on jo syöty. Velka on... käsitteellinen.'] }; }
      return { lines: [GTK.util.pick(['Mun auto on ku lapsi. Mikä ei koskaan puhu takasin.', 'Kala oli hyvää. Maksan sitte ku kala on kasvanu takasin.', 'Jos kuulet jonku kyselevän rahaa, en mie oo täälä.'])] };
    },

    kosti(g, npc) {
      const q = g.q, S = GTK.sidequests;
      if (q.opa === 0) {
        q.opa = 1; npc.flags.met = true; q.eggs = 6;
        return { lines: [
          'Kosti. Kalakauppias. Myyn kalaa kaikille ja kaikesta. Mutta yks mies on velkaa mulle 140 euroa, eikä maksa.',
          {
            text: 'Kosti heiluttaa haukea kuin osoitinkeppiä.',
            opts: [
              { label: 'Kuka se on?', ask: true, lines: ['Opa. Sillä on Saab Europubin pihassa. Vuosimallia 1991 ja ylpeä siitä.'] },
              { label: 'Mitä sie aiot tehdä?', ask: true, lines: ['Rahaa mie en saa, ni otan ainaki hyvityksen. Munilla.'] },
              { label: 'Mie voin hoitaa sen.', lines: ['Hyvä. Tässä kuus munaa. Heitä niitä Opan autoon. Viis osumaa riittää.', 'Mutta tee se ku Opa ei oo näkemässä! Se käy vuoroin pubissa ja vuoroin auton luona.', 'Ku se on sisällä, auto on vapaa. Ku se on ulkona, se näkee kaiken. Ei se oo fiksu, mutta silmät sillä on.'] },
            ],
          },
        ], after() { g.toast('Uusi tehtävä: Opan Saab. Munia: 6', 3.5); } };
      }
      if (q.opa === 1) {
        if ((q.eggs || 0) === 0 && q.opaHits < 5) {
          if (g.money >= 2) return { lines: ['Munat loppu? Tässä kolme lisää. Kaks euroa. Älä suutu, kuluja on.'], after() { g.money -= 2; q.eggs = 3; g.toast('-2 €. Munia: 3', 2.5); } };
          return { lines: ['Munat on loppu, mutta uudet maksaa 2 €. Tule takasin ku on rahaa.'] };
        }
        return { lines: ['Viis osumaa. Muna lentää ku Opa ei näe. Munia: ' + (q.eggs || 0) + ', osumia: ' + q.opaHits + '/5.'] };
      }
      if (q.opa === 2) return { lines: [
        'Kuulin jo. Koko kylä puhuu autosta, joka on ku omelettipannu.',
        'Tässä kaksitoista euroa. Opalta en rahaa saanu, mutta tyydytyksen sain. Se on melekein sama.',
      ], after() { q.opa = 3; g.pay(12, 'Kosti maksoi 12 €.'); } };
      return { lines: ['Opa on nyt kiltimpi. Tai vaan varovaisempi. Kala on silti maksamatta.'] };
    },

    // ---- Night life ----
    tapani(g, npc) {
      g.flags.nightFolk = g.flags.nightFolk || {}; g.flags.nightFolk.tapani = true;
      if (!npc.flags.met) { npc.flags.met = true; return { lines: ['Hss. Hiljaa. Tapani. Yökalastaja. Mie kalastan vaan yöllä, ku päivällä kalat on nähny mut.', 'Vinkki ilmaseksi: yöllä kuha ja hauki liikkuu, ja joskus tulee kultaruutana. Siitä saa kahdeksan euroa Kostilta.', 'Älä heitä liian lujaa. Kalat säikkyy ihmisen sydämenlyöntejä.'] }; }
      return { lines: [GTK.util.pick(['Hss. Koho liikkui. Ei, se oli tuuli.', 'Yöllä vesi on ihan eri vesi. Se kertoo asioita.', 'Mie oon kalastanu tässä kolmekymmentä vuotta. Saalis: yks saapas ja filosofia.'])] };
    },
    raija(g, npc) {
      g.flags.nightFolk = g.flags.nightFolk || {}; g.flags.nightFolk.raija = true;
      if (!npc.flags.met) { npc.flags.met = true; return { lines: ['Raija. Yölenkkeilijä. Päivällä on liikaa väkeä ja liikaa tervehtimistä.', 'Näin eilen yöllä pitkän miehen kävelevän pyyhkeessä itään päin. Se hyräili. Mie sanoin "hyvää yötä". Se sano "kala". Siinä kaikki.'] }; }
      return { lines: [GTK.util.pick(['Kuu on tänään liian iso. Se kattoo mua.', 'Yöllä kylä on hiljainen. Se on ainoo aika, ku se puhuu totta.', 'Älä sano naapureille, että mie kävelen. Ne luulee mua kuolleeks.'])] };
    },
    unikalle(g, npc) {
      g.flags.nightFolk = g.flags.nightFolk || {}; g.flags.nightFolk.unikalle = true;
      if (!npc.flags.met) { npc.flags.met = true; return { lines: ['Zzz... mmh? Mitä? Joo, mie nukun. Penkki on mun. Se oli mun jo ennen kauppaa.', 'Ota tää. En mie muista ostaneeni. Se on olut, luulen. Tai sitte se on mun jalka.'], after() { g.give('olut'); } }; }
      return { lines: [GTK.util.pick(['Zzz... ei... mie en... zzz...', '*kääntyy kyljelleen* Hiljaa. Mie unohdan jotain tärkeää.'])] };
    },
    hilla(g, npc) {
      if (!npc.flags.met) { npc.flags.met = true; return { lines: ['Hilla. Morsian. Mun pitäis mennä naimisiin kirkossa. Ei tänään, mutta pian. Joskus.'] }; }
      return { lines: [GTK.util.pick(['En mie tiiä, onko mulla kylmät jalat vai kylmät kengät.', 'Kirkko on iso. Se on hyvä. Isompi on parempi.', 'Joku on sanonu, että häät on kaikista päivistä onnellisin. Mie oon sanonu, että se on propagandaa.'])] };
    },

    uolevi(g, npc) {
      return { lines: [npc.flags.met ? 'Uimakausi on aina. Vesi on märkää. Se on kaikki, mitä mie tiiän.' : (npc.flags.met = true, 'Uolevi. Kirkkolammen uimamestari. Ainoa uimari, ainoa mestari.')] };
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
            'Hei sie! Ostatko kalaa? Ei kun mie annan sen. En mie saa myyä.',
            'Se on tuore. Tuoreempi ku muut. Mie sen pyydystin... ihan äsken. Ehkä eilen.',
          ],
          after() { g.give('kala'); },
        };
      }
      return { lines: ['En mie antanu sulle sitä kalaa. En mie nähny sua. Poliisi ei kysy.'] };
    },

    haat(g, npc) {
      if (!npc.flags.met) {
        npc.flags.met = true;
        const lines = {
          morsian: ['Onnea... ei tartte. Tänään on mun päivä. Ole kiltisti.', 'Älä oksenna mun mekkoon. Se on vuokrattu.'],
          sulhanen: ['Mie oon sulhanen. Tai olin. Hetken. En mie muista kenen kans.', 'Hyvä että tulit. Meiltä loppu juotavat.'],
        };
        return { lines: lines[npc.id] || ['Hääjuhla! Mukaan vaan. En mie tunne ketään.', 'Ota kakkua. Tai älä, kaikki on jo maistanu sitä sormella.'] };
      }
      return { lines: [GTK.util.pick(['Eläköön!', 'Onnea ja iloa!', 'Missä se kuohuviini on?'])] };
    },

    ambient(g, npc) {
      if (!npc.flags.met) {
        npc.flags.met = true;
        return { lines: npc.intro || ['Päivää.'] };
      }
      const extra = ['Niin?', 'No?', 'Mitä nyt?', 'Hm.', 'Onkos Kimmo kysellyt susta? Ei? No, hyvä.', 'Sie haiset kahvilta ja huonoilta päätöksiltä. Tervetuloa.', 'Ei mulla oo mitään uutta. Vanhaa on.'];
      const own = npc.barks && npc.barks.length ? npc.barks : [];
      return { lines: [GTK.util.pick(own.concat(own, extra))] };
    },

    taisto(g, npc) {
      if (g.q.vene >= 1 && npc.flags.met) return { lines: GTK.boat ? GTK.boat.reminder(g) : ['Vene on laiturin päässä.'] };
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
            'Mitä sulla on tuossa? ...',
            '...',
            'NALLE-PEKKA. Mistä sie...! Kuka on nähnyt tän?! Sie oot nähnyt tän?!',
            'Pokkari nyyhkii. Iso mies, pieni nalle. Molemmat näyttää yllättävän lempeiltä.',
            'Kimmo. Se oli Kimmo. Se vei Nalle-Pekan viime yönä ja juoksi järvelle päin, pyyhe päällä. Mie tapan sen.',
            'Jos löydät sen ennen mua, sano että Pokkari haluaa vain jutella. Tai älä sano.',
            {
              text: 'Pokkari niistää nenänsä hihaan.',
              opts: [
                { label: 'Onko sulla muita pehmoleluja?', ask: true, lines: ['EI. ...Yks pupu. Mutta se on eri asia. Se on ihan eri asia.'] },
                { label: 'Mitä mie saan tästä?', lines: [
                  'Okei. Kuuntele. Tää ei koskaan tapahtunu. Tässä ' + GTK.R.pokkari + ' euroa. Ja ovet on sulle aina auki.',
                  'Ja jos Matti kertoo jollekin... Ei. Matti ei kerro. Mie käyn Matin luona. Pelkästää juttelemassa.',
                ] },
              ],
            },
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
          ? 'Sisään vaan. Ja jos sanot sanaakaan Pekasta, mie... mie lopetan portsarina.'
          : 'Sisään vaan. Ja älä välitä siitä, mitä tapahtu kolmannella luokalla. Se oli kehittävää.'] };
      }
      if (g.promille > GTK.config.refuseAbovePromille) {
        return {
          lines: [
            'Ei. Sie et pysy edes pystyssä. Mie näen sut kahtena, ja molemmat näyttää yhtä surkeilta.',
            'Kävele kortteli ympäri, juo vettä ja tule takasin. Tai soita taksi, jos on rahaa.',
          ],
        };
      }
      if (g.money < price) {
        return {
          lines: [
            'Pokkari. Iso. Koulukiusaaja. Ammatiltani nykyään portsari.',
            'Sisäänpääsy maksaa ' + price + ' €. Narikkamaksu. Ei, sulla ei oo takkia. Narikka on silti pakollinen.',
            'Sulla on ' + g.money + ' €. Kerää pulloja tai tee palveluksia kyläläisille. Tai anna mulle välipalarahat. Vitsi. Tai ei.',
          ],
        };
      }
      return {
        lines: [
          'Pokkari. Muistatko mut? Mie muistan sut. Kolmas luokka, välitunti, se liukumäki.',
          'Narikkamaksu ' + price + ' €. Ei, sulla ei oo takkia. Ei se haittaa. Sie oot kasvanu. Vähän.',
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
            'Pitsa. Ananasta, ku muuta ei ollu.',
            'Ja iso olut. Siinä on kaikki mitä tarviit. Ja mitä et.',
          ],
          after() { g.win(); },
        };
      }
      if (f.orderedAt != null) {
        const left = Math.max(1, Math.ceil(C.pizzaWaitSec - (g.clock - f.orderedAt)));
        return { lines: ['Uunissa. Vielä noin ' + left + ' sekuntia. Istu alas. Äläkä koske jukeboksiin.'] };
      }
      if (g.promille > 2.2) {
        return {
          lines: ['Enempää mie en sulle anna. Tässä vettä. Ilmasta. Älä sano muille.'],
          after() { if (!f.waterGiven) { f.waterGiven = true; g.give('vesi'); } },
        };
      }
      const first = !npc.flags.met;
      npc.flags.met = true;
      const lines = first
        ? ['Pesonen. Europub. Olutta, shotteja ja pitsaa. Ei kysymyksiä, paitsi jos kysyt Sepistä.']
        : [GTK.util.pick(['No niin?', 'Mitä saisi olla?', 'Pesonen palvelee. Tai ainaki seisoo tässä.', 'Tiski on auki. Se on aina auki. Sellanen se on.'])];
      const order = () => {
        g.openDialog('Pesonen', [
          'Pitsa ja iso olut, ' + price + ' euroa.',
          { who: 'Sinä', text: 'Entä Kimmo?' },
          'Kimmo? Ketä Kimmo? Ei kukaan oo kysyny. Uuniin meni, noin ' + C.pizzaWaitSec + ' sekuntia.',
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
            'Hic. Sepi. Mie en oo juonu ku... kaks tuntia. Eikun kaks päivää. Ihan sama.',
            'Mie istun tässä, ku jakkara on mun. Tai Pesosen. Ei se oo tarkistanu.',
            'Ota tuoppi. Löysin sen jostaki. En muista mistä, mutta se oli täysi.',
          ],
          after() { g.give('olut'); },
        };
      }
      return { lines: ['Mie lähen kotiin kohta. Tai en lähe. Kumpi on lyhyempi matka?'] };
    },

    erkko(g, npc) {
      if (!npc.flags.met) {
        npc.flags.met = true;
        return {
          lines: [
            'Erkko. Iso mies. Mahtuu hädin tuskin tähän pubiin.',
            'Biljardissa mie oon lyömätön. Kerran hävisin, mutta se oli pöydän vika.',
            'Tässä, vedä tää kossu, nii mie kerron salaisuuden.',
            'Salaisuus: Sepi ei oikeesti oo pieni. Muut vaan seisoo liian kaukana.',
          ],
          after() { g.give('kossu'); },
        };
      }
      return { lines: ['Mie pelaan yksin, ku ei kukaan voita mua. Eikä uskalla yrittääkään.'] };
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
      const f = g.flags;
      if (!f.dressed) return { lines: ['Kimmon sänky. Peitto on lattialla, tyyny on pesualtaassa. Sängyssä ei ole ketään, mutta peiton alla on yksi märkä pyyhe.', 'Märkä pyyhe. Kuka lähtee pyyhe mukanaan mihinkään?'] };
      return GTK.dialogue.sleepSpot(g, 'Kimmon sänky',
        ['Kimmon sänky. Peitto on lattialla ja peiton alla on märkä pyyhe. Heität pyyhkeen pois. Sänky näyttää yllättävän houkuttelevalta.', 'Voisitko ottaa vähän päiväunia?']);
    },
    punkka(g) {
      return GTK.dialogue.sleepSpot(g, 'Harjumajan punkka',
        ['Harjumajan punkka. Peitto haisee vahalta. Reijo ei sano mitään, mutta nostaa kulmakarvaa kohti kattoa: nuku vaan.']);
    },
    patja(g) {
      return GTK.dialogue.sleepSpot(g, 'Katsomon alla',
        ['Katsomon alla on vanha jumppapatja ja kasa lippuja. Täällä on hiljaista ja varjoisaa. Yläpuolelta kuuluu kenkien töminää, mutta ei kukaan tule tänne.', 'Voisit käydä pitkäkseen hetkeksi.']);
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
        'Kaapin sisällä on Kimmon salainen kansio. Kannessa lukee: "JOS KATOAN: EI PANIIKKIA."',
        'Sivu 1: "Pesonen lupasi järjestää laituripaikan. Hauki ei lupaa mitään, mutta se on silti paras tuttavuuteni."',
        'Sivu 2: "Jos katoan, olen kalassa. Ei kukaan katoa oikeasti. Se vain näyttää siltä muiden silmissä."',
        'Sivu 3 (tussilla alareunassa): "Jos katoan, mene Nuotiosaareen. Vene on laiturin päässä, Taisto tietää. Siellä on viimeinen vihje. Ja pyyhe."',
        'Kansion välissä on 25 euroa ja lappu: "Maksa Sepille takaisin." Sepi ei saa tietää tästä mitään.',
      ], after() { g.flags.kaappi = true; g.pay(25, 'Kimmon kaapista löytyi 25 €.'); g.toast('Kimmon päiväkirja: Nuotiosaari on tärkeä.', 4); } });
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
      if (!f.dressed) return { lines: ['Alasti ulos? Ei. Naapuri soittaa taas poliisille. Etsi ensin vaatteet.'] };
      if (!f.handle) return { lines: ['Ulko-ovessa on reikä, jossa kahvan pitäisi olla. Kuka vie ovenkahvan? Kimmo vie ovenkahvan.', 'Katso keittiöstä. Tai jääkaapista. Tai mistä vain, minne kukaan järkevä ei ovenkahvaa laittaisi.'] };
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
      if (g.flags.kermaJuotu) return { lines: ['Tyhjä. Pirkko katsoo sinua. Tiedät kyllä, mitä teit.'] };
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
        { who: 'Helmi', text: 'Älä välitä siitä. Se on aina ollut tuollainen. Samoin kuin lääkäri.' },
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
          { who: 'Erkko', text: 'Tikkaa? Panoksena on sun ylpeys. Jos saat yli 70, mie maksan kaks euroa. Yli 120, neljä.' },
          'Kolme tikkaa. Tähtäin heiluu sitä enemmän, mitä enemmän olet juonut. Heitä painamalla E.',
        ],
        after() { GTK.darts.start(g); },
      };
    },

    sauna(g) {
      const lines = [
        'Harjumajan sauna. Kiuas on valmiiksi lämmin. Se on aina lämmin. Reijo lämmittää sitä myös kesällä, periaatteesta.',
        { who: 'Reijo', text: 'Käy vaan. Mie istun jo täälä. Ei, älä katso. Löylyä!' },
        'Istutte hiljaa. Reijo heittää vettä kiukaalle ja sanoo "tää on se oikea". Aikaa kuluu. Paljon aikaa.',
        { who: 'Reijo', text: 'Paras selvittäjä on sauna. Toiseks paras on toinen sauna.' },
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
    { who: 'Sinä', text: 'Pesonen, muistatko eilisen? Mie ja Kimmo?' },
    'Kimmo? Pitkä, hymyilee liikaa, ei maksa? Joo. Kaks pitsaa ja yheksän olutta. Mulla on se kirjassa. Kimmo sano maksavansa myöhemmin.',
    'Sitte se sano hoitavansa Pokkarin asian. Pokkari seisoi oven vieressä ja kuuli kaiken. Siitä asiasta ei oo sen jälkeen puhuttu.',
  ] },
  { npc: 'erkko', clue: 'tikka', when: (g) => g.flags.dartsPlayed, lines: [
    'Sie heitit mun taulua. Okei. Nyt mie puhun.',
    'Kimmo oli tässä eilen. Se voitti mut kolme kertaa putkeen. Taulu oli vinossa, mutta se voitti silti.',
    'Sitte se sano lähtevänsä "hakemaan jotaki Pokkarilta". En mie kysyny mitä. Nyt mie kysyn: mitä?',
  ], hint: ['Mie puhun vaan tikanheittäjille. Taulu on tuolla seinällä. Yritä edes.'] },
  { npc: 'kauko', clue: 'kirkko', lines: [
    'Zzz... hm? Joo, joo. Joku istui tähän aamulla. Pyyhe päällä. Märkä tukka.',
    'Se kysyi, voiko kalat herättää kirkonkelloilla. Mie sanoin, että ei. Se sano, että kokeillaan silti.',
    'Sitte se lähti rannalle päin. Pyyhe liehui. Mie jatkoin nukkumista.',
  ] },
  { npc: 'tuula', clue: 'nakit', lines: [
    'Kimmo? Pitkä, pyyhe, hymyilee? Joo! Se osti kaksitoista nakkia kerralla. Kuudelta aamulla.',
    'Se kysyi, voiko kalaa syöttää nakilla. Mie sanoin, etten tiiä. Se sano, että selvitetään.',
    'Se lähti järvelle päin nakit kainalossa. Mie kirjasin sen tilastoihin: paras asiakas koskaan.',
  ] },
  { npc: 'ilpo', clue: 'ilpo', lines: [
    'Aijaa, Kimmo. Se pitkä? Se nukkui mun varastossa kaks tuntia, kunnes mie löysin sen. Se pyysi, etten sano kellekää.',
    'Mie lupasin. Nyt mie kerroin sulle. Mutta ei sie oo kukaan. Sie oot kaveri. Se on eri asia.',
    'Se sano lähtevänsä kirkolle. Se halusi "rukoilla kalojen puolesta".',
  ] },
  { npc: 'hayka', clue: 'hayka', lines: [
    'Hoh! Kimmo! Mie näin sen aamulla, ku polkasin museon ohi. Se käveli järvelle päin, pyyhe päällä ja kainalossa... täytetty hauki!',
    'Se huusi mulle: "Mie löysin sen!" En mie pysähtyny. Reitti oli kesken. Mutta mie muistan. Mie muistan aina. Hoh.',
  ] },
  { npc: 'taisto', clue: 'vene', lines: [
    'Voi herran jestas! Sinä tulit juuri oikeaan aikaan. Minulla on vihdoin joku, jolle kertoa.',
    'Aamulla huomasin, että museon hauki on poissa. Jalustalla oli pyyhkeestä revitty lappu: "Lainassa. K."',
    'Ja minun soutuveneeni oli poissa laiturilta. Sumun seasta näin, kun joku souti Nuotiosaarta kohti, hauki kainalossa. Se on se pieni saari lahdella, jossa on vanha kalastajien nuotiopaikka.',
    'Toinen veneeni on uponnut laiturin päähän jo kymmenen vuotta sitten. Sen saisi kuntoon, jos olisi airot, tulppa reikään ja terva saumoihin.',
    'Airot unohdin Kirkkolammen rannalle. Tulpan ja tervan saa Sirkalta. Ja tuo hauki takaisin, kiitos.',
  ], hint: ['Minä huomaan kyllä asiat. Tule takaisin, kun tiedät, mistä kysyä.'] },
  { npc: 'mauno', clue: 'poliisi', when: (g) => !GTK.schedule || !GTK.schedule.enabled.on || (g.min / 60) % 24 >= 20, hint: ['Mie en puhu virka-aikaan. Käy illalla Wanhassa Koirassa, ku mie oon vapaalla.'], lines: [
    'Kimmo? Ei oo ilmoitettu kadonneeks. Eikä oo tarvinnukkaan.',
    'Mie sanoin Jarille: jos Kimmo ilmestyy, ilmota. Jari sano: kuka Kimmo? Mie sanoin: juuri.',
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

