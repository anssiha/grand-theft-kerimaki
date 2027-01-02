'use strict';

// Dialogue. Each NPC id maps to a function (g, npc) -> { lines: [...], after?: fn }.
// `g` is the game state; npc.flags is per-NPC memory for "already talked" logic.

// How the shelf purchases in the shop go, in turn.
const SHELF_PAY = [
  'Heität taas MobilePayn. Puhelin ei piippaa. Sirkka huokaisee, mutta nyökkää.',
  'Heität MobilePayn kassalle ja otat ostoksen mukaan. Sirkka katsoo puhelintaan. Ei tullut. Hän ei sano mitään.',
  'Sirkka katsoo ensin puhelinta ja sitten sinua. Kumpikaan ei ole maksanut.',
];
// A later meeting with nothing new to tell. `small` is every line the character may say;
// GTK.banter.wrap serves one of them, together with the idle lines, without repeats.
const smallTalk = (small) => ({ lines: [GTK.util.pick(small)], small });

GTK.dialogue = {
  // The evening before: a short scene at the Kerihovi bar, played before the game proper.
  prologue: [
    { who: 'Pesonen', text: 'Tiski on auki. Niinku aina.' },
    { who: 'Pokkari', text: '(ovelta, ei kysytty) Sisällä saa olla, jos pysyy pystyssä.' },
    { who: 'Sinä', text: 'Rami, pie sie nää sormukset. Mie hukkaan ne kuitenki.' },
    { who: 'Rami', text: 'Sie oot bestman. Eikö ne oo niinku siun ainoo homma?' },
    { who: 'Sinä', text: 'Just siks.' },
    { who: 'Rami', text: 'No anna tänne. Suntion taskusta ei oo ikinä hukkunu mitään. Ei nää ikinä huku.' },
    { who: 'Rami', text: 'Huomenna on häät. Siks mie juon vaan tän yhen.' },
    {
      who: 'Rami',
      text: 'Kauheen hyvä ilta. Mitäs sie ajattelit?',
      opts: [
        { label: 'Yks vielä?', say: 'Yks vielä?', ask: true, lines: [
          { who: 'Rami', text: 'Yks on aina hyvä idea. Varsinki ennen häitä.' },
          { who: 'Pesonen', text: 'Mie kirjaan sen piikkiin.' },
        ] },
        { label: 'Mitäs jos käydään vielä kattomassa se museon hauki?', say: 'Mitäs jos käydään vielä kattomassa se museon hauki?', lines: [
          { who: 'Rami', text: '...Okei. Mutta vaan pikaisesti.' },
          { who: 'Pokkari', text: '(takaa) Älkää tehkö mitään tyhmää.' },
          { who: '', text: 'Jukeboksista soi Savonlinnan sumussa. Valot alkavat sumeta.' },
        ] },
      ],
    },
  ],

  // Scraps of the lost night, shown one by one on a black screen (js/night.js). `who` is the time,
  // `song` the track that plays (js/audio.js).
  night: [
    { who: '21.10', text: 'Vielä yhdet.', song: 'kaiho' },
    { who: '21.10', text: 'Rami laulaa mukana. Kukaan ei pyytänyt.', song: 'kaiho' },
    { who: '23.40', text: 'Vielä yhdet. Jossain muualla.', song: 'polkka' },
    { who: '23.40', text: 'Joku lyö vetoa. Joku sanoo: "Helppo nakki."', song: 'polkka' },
    { who: '02.15', text: 'Jokin painaa. Se on liukas. Et päästä irti.', song: 'hiipi' },
    { who: '02.15', text: '"Hys", sanoo joku. Sinä hihität.', song: 'hiipi' },
    { who: '04.40', text: 'Kylmä. Märkä. Joku nauraa. Ehkä sinä.', song: 'jarvi' },
    { who: '04.40', text: 'Sumua joka puolella. Jonkun piti hakea sinappia.', song: 'jarvi' },
    { who: '10.00', text: 'Hana tippuu.', song: 'hana' },
  ],

  intro: [
    'Ugh. Laatta on kylmää ja niskassa on lattiakaivon kuva. Olet alasti suihkun lattialla.',
    'Tämä on kaukalon pukukoppi. Täällä ei ole ketään muuta. Pöydällä lojuu tuore Puruvesi-lehti.',
    { who: 'Puruvesi', text: 'KRIISI KERIMÄELLÄ! Suntio Rami kateissa. Maailman suurin puukirkko on auki, mutta häitä ei kuulu!' },
    '...Ei helvetti. Mie oon bestman. Ja sormukset on Ramilla.',
    'Pitää ettiä Rami. Mutta ensin vaatteet: kengät, housut ja paita. Sitten ulos.',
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
    'Kuule, onkos täällä... semmonen... kuule.',
    'Hei! Sie oot kaks! Hei kaikki, tääl on kaks!',
    'En mie oo humalassa. Mie oon vaan vähän nopeempi ku lattia.',
    'Mitäs siulle kuuluu... ja miulle... vai siulle?',
    'Anna miulle yks... anna miulle mitä siulla on. Mie otan sen.',
  ],

  confusedReplies: [
    'Mitä? En ymmärtänyt sanaakaan. Okei, kerro uudestaan.',
    'Puhutko sie ny suomea? Ei haittaa. Mie kuuntelen.',
    'Hetki, hetki. Mie yritän ymmärtää.',
    'Joo joo. Sie tarkoitit jotain. Mie tiiän mitä. Ehkä.',
  ],

  confusedRepliesFormal: [
    'Anteeksi kuinka? En saanut selvää yhdestäkään sanasta.',
    'Puhutteko te suomea? Ei se mitään. Minä kuuntelen.',
  ],

  // Police arrest scene. info: { warning, promille, drunkDriving, hits }. Fines are paid "by MobilePay" and never arrive.
  arrest(g, info) {
    const L = [
      'Jari. Konstaapeli. Häykän veljenpoika. Älä kerro äidille, että mie tein tämän.',
      'Pysähdy. Puhalla.',
    ];
    const p = info.promille;
    L.push('Puhallus: ' + p.toFixed(2) + ' ‰. ' + (p > 1.5 ? 'Voi veljet. Voi veljet.' : (p > 0.5 ? 'Ei hyvä.' : 'Aika selvä. Epäilyttävää.')));
    if (info.drunkDriving) L.push('Ajoit ajoneuvolla humalassa. Se on laitonta ja tyhmää. Ajoneuvo takavarikoidaan.');
    if (info.hits > 0) L.push('Lisäksi ajoit ' + (info.hits > 1 ? info.hits + ' kyläläisen' : 'kyläläisen') + ' päälle. Ihmiset valittavat. Erityisesti ne ihmiset.');
    L.push('Sakko maksetaan MobilePayllä. Heitä.');
    L.push('...Ei tullu. Puhelimessa ei oo kenttää. Sillä ei oo koskaan ollu.');
    if (info.warning) L.push((p > 0.5 ? 'No, ku sie sentään kävelit' : 'No, ku sie oot näin selvä') + ': suullinen varoitus. Mene. Äläkä aja. Äläkä sano äidille.');
    else L.push('Yö putkaan. Ota se rauhallisesti. Se on kuin hotelli, mutta ilman hotellia.');
    return L;
  },

  // A shelf in Sairasen kauppa: take the item ("paid" by a MobilePay throw that never shows up).
  shelf(g, type, blurb) {
    return {
      lines: [blurb, SHELF_PAY[(g.flags.shelfN = (g.flags.shelfN || 0) + 1) % SHELF_PAY.length]],
      after() { g.give(type); },
    };
  },

  // Opens an order menu at a bar. items: [{ label, type }]; extras:
  // [{ label, note, run }] are other choices (e.g. ordering pizza).
  bar(g, who, items, extras) {
    extras = extras || [];
    const opts = items.map(i => ({ label: i.label }))
      .concat(extras.map(e => ({ label: e.label, note: e.note })))
      .concat([{ label: 'Ei mitään' }]);
    g.openMenu({
      title: 'Mitä tilaat?',
      options: opts,
      onPick(i) {
        if (i < 0 || i >= opts.length - 1) return;
        if (i < items.length) {
          const it = items[i];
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
      'Päässä jyskyttää. Promillet ovat poissa. MobilePay-heitto ei ole vieläkään tullut perille.',
    ];
  },

  // Lines shown before an NPC's own lines when the player is drunk enough.
  prelude(g, npc) {
    const p = g.promille;
    const out = [];
    if (p >= 1.0 && Math.random() < 0.65) {
      out.push({ who: 'Sinä', text: this.slur(GTK.util.pick(this.drunkOpeners), p) });
      if (p >= 2.0 && Math.random() < 0.7) out.push({ who: npc.name, text: GTK.util.pick(['pappi', 'ijas', 'helmi', 'taisto'].indexOf(npc.id) >= 0 ? this.confusedRepliesFormal : this.confusedReplies) });
    }
    return out;
  },

  // Shown over an NPC's head when a vehicle hits them.
  hitLines: [
    'AU, VITTU!',
    'Perkele!',
    'Mihinkä sie ajat!',
    'Miun polvi!',
    'Hei! HEI!',
    'Saatanan hullu!',
    'Mie soitan Jarille, työ saatte nähhä!',
  ],

  grannyHitLines: ['HOH! MIUN PYÖRÄ!', 'Katso eteesi, poika!', 'Mie kerron äitillesi!', 'Miun viini! Miun viini!', 'Tää on viimenen pisara, tää!'],

  // Shown as a toast when you crash.
  bumpLines: ['Bonk.', 'Aijai.', 'Se oli seinä.', 'Puu ei väistänyt.', 'Ei se ollut siinä äsken.'],

  npc: {
    reijo(g, npc) {
      if (!g.flags.dressed) {
        npc.flags.hint = true;
        return {
          lines: [
            'Jaaha. Taas joku könyää alasti kaukalon laidalla.',
            'Mene takasin sisään ja laita jotain päälle. Ihan oikeesti.',
          ],
        };
      }
      if (!npc.flags.met) {
        npc.flags.met = true;
        g.q.paketti = 1;
        return {
          lines: [
            'Ahaa! Vaatteet päällä. Nyt sie näytät melekeen ihmiseltä. Viime yönä siulla oli sylissä pelkkä hauki.',
            {
              text: '',
              opts: [
                { label: 'Missä Rami on?', ask: true, lines: ['En tiiä. Se oli siun mukana, ku menitte. En mie nähny, ku tulit takasin. Mie menin nukkumaan.', 'Omin jaloin sie varmaan tulit. Tai jonku kantamana.'] },
                { label: 'Mitä eilen oikein tapahtu?', ask: true, lines: ['Sie kannoit haukea ku vauvaa. Rami kulki vieressä ja sano, että hauki tarttee happea.', 'Mie en kysyny mitään. Mie en kysy koskaan.'] },
                { label: 'Mikä tuo koliseva paketti on?', ask: true, lines: ['En mie tiiä. Löysin sen portailta, ku tulin aamulla. Se kolisee. Älä availe.'] },
                { label: 'Mitä miun pitäis tehdä?', lines: ['Kysele kylällä. Yöllä työ menitte järvelle päin, sie, suntio ja hauki.', 'Ja vie samalla tää paketti Ilpolle koululle. Se tietää nää kylän kierrätyskuviot paremmin ku mie.', 'Mopo on Kerimäentien varressa. Ota kahvia, jos meinaat pysyä pystyssä.'] },
              ],
            },
          ],
          after() { g.give('kahvi'); GTK.clues.find(g, 'sauna', true); g.toast('Uusi tehtävä: Kiertävä paketti. Uusi vihje: Hauki tarvitsee happea [J]', 4); },
        };
      }
      if (g.q.paketti === 1) return { lines: ['Paketti Ilpolle, koululle. Kentän toiselle puolelle, tien yli. Mene jo.'] };
      return smallTalk(['Rami meni järvelle päin. Mene perään. Miulla on pihaa haravoitavana.']);
    },

    ilpo(g, npc) {
      if (g.q.paketti === 1) {
        g.q.paketti = 2;
        return {
          lines: [
            'Ai, paketti Reijolta. Kolisee kivasti.',
            'Hmm. Ei tää miulle kuulu. Tää on Papin. Ne vaihtaa näitä keskenää ku kortteja.',
            'Vie se Papille kirkolle. Älä kysy mitä siinä on. Mie kysyin kerran.',
          ],
          after() { g.toast('Paketti: Papille (kirkko).', 3); },
        };
      }
      if (!npc.flags.met) {
        npc.flags.met = true;
        return {
          lines: [
            'Älä sano rehtorille. Tää on siivousainetta. ...No ei oo. Viis ja puol pinnaa.',
            'Ota lonkero. Miulla on varasto kattilahuoneessa.',
          ],
          after() { g.give('lonkero'); },
        };
      }
      return smallTalk(['En mie oo nähny siuta. Etkä sie oo nähny miuta. Kouluun ei mennä tänään.']);
    },

    pappi(g, npc) {
      if (g.q.paketti === 2) {
        g.q.paketti = 3;
        return {
          lines: [
            'Poikani. Mitä sinulla on siinä paketissa? ...Älä vastaa.',
            'Herra siunatkoon. Tämä ei ole minun. Tämä on Railin. Tai sitten Railin edesmenneen miehen.',
            'Vie se hänelle. Ja jos löydät samalla suntio Ramin, käske hänen tuoda sormukset. Hääväki alkaa jo hermostua.',
          ],
          after() { g.toast('Paketti: Railille (stadion).', 3); },
        };
      }
      if (!npc.flags.met) {
        npc.flags.met = true;
        return {
          lines: [
            'Poikani. Kaikki on valmista. Vain suntio Rami puuttuu. Ja vihkisormukset, mutta puhutaan siitä hiljaa. Hilla ei tiedä.',
            'Morsian seisoo jo pihalla, ja minulla on ainoastaan kirkkoherran rukous ja huono omatunto.',
            {
              text: '',
              opts: [
                { label: 'Voiko täällä saaha anteeks?', ask: true, lines: ['Jumala antaa anteeksi. Kerihovin Pokkari ei.', 'Hitto, ampiainen! Vittu! ...Unohda, että kuulit tuon.'] },
                { label: 'Mie etin Ramia.', lines: ['Jumala sinua siunatkoon. Sinä olet bestman, eikö vain? Sinun pitäisi tietää, missä hän on.', 'Kysy kyläläisiltä. Jokainen on nähnyt jotain, eikä kukaan ole nähnyt mitään. Se on tämän kylän tapa.'] },
              ],
            },
          ],
        };
      }
      return smallTalk([
        'Kirkko on auki. Ramilla on siihen kyllä 40 avainta, mutta ovi ei ole mennyt lukkoon vuosiin. Sormuksia meillä sen sijaan oli vain kaksi.',
        'Minä olen harkinnut verhorenkaita. Ne ovat pyöreitä. Jumala katsoisi niitä pitkään.',
        'Kolmetuhatta nelisataa istumapaikkaa. Viimeksi täällä oli väkeä yhtä paljon kuin sinulla on nyt järkeä päässä.',
        'Hilla on jo pukeutunut. Hän kysyi, missä sulhanen on. Minä kysyin, missä suntio on. Kumpikaan ei tiennyt.',
        'Jos löydät Ramin, sano hänelle, että kaikki on anteeksi annettu. Sano se ennen kuin hän kuulee, mitä oikeasti tapahtui.',
      ]);
    },

    raili(g, npc) {
      const q = g.q;
      if (q.paketti === 3) {
        q.paketti = 4;
        return {
          lines: [
            'Kuules nuori mies! Mikäs paketti se siinä on? Anna tänne.',
            '...Voi hyvänen aika. Ei tää oo miun. Tää on Matin. Se unohti tän tänne vuonna 1994.',
            'Vie se Matille. Se istuu Wanhan Koiran terassilla. Tai sen alla.',
          ],
          after() { g.toast('Paketti: Matille (Wanha Koira).', 3); },
        };
      }
      if (q.kissa === 0 && !GTK.config.sideQuests) {
        if (npc.flags.met) return smallTalk(['Taas sie? Mene pesulle. Mie ootan tässä.', 'Mauri-kissa sihisee taas stadionin katsomon takana. Lihava ja ilkeä, mutta ainoo, joka vielä kuuntelee.']);
        npc.flags.met = true;
        return { lines: ['Kuules nuori mies! Sie haiset samalta ku miun edesmennyt mies vuonna 1987.'] };
      }
      if (q.kissa === 0) {
        q.kissa = 1;
        return {
          lines: [
            'Kuules nuori mies! Sie haiset samalta ku miun edesmennyt mies vuonna 1987.',
            'Mauri-kissa karkas. Lihava, ilkeä ja ainoa joka vielä kuuntelee.',
            'Se menee aina stadionin katsomon taakse. Hae se. Maksan ' + GTK.R.kissa + ' euroa. Äläkä kutsu sitä lihavaks, se tietää kyllä.',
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
            'Mauri sihisee siulle. Se on kiitos.',
            'Tässä ' + GTK.R.kissa + ' euroa. Ja kerro, jos näet Matin. Se on miulle velkaa kaks kiloa silakkaa.',
          ],
          after() { g.pay(GTK.R.kissa, 'Raili maksoi ' + GTK.R.kissa + ' €.'); },
        };
      }
      return smallTalk(['Ei miulla oo enempää! Mene pesulle!']);
    },

    matti(g, npc) {
      const q = g.q;
      if (q.paketti === 4) {
        q.paketti = 5;
        return {
          lines: [
            'Heeei! Paketti! Jaa jaa, mie avaan sen. Hic.',
            '...',
            'Voi ei. Tää ei oo miun. Tää on Pokkarin vanha VHS-kasetti vuodelta -97.',
            'Sillä oli yks ilta Kerihovin karaokessa. Tais olla vähän liikaa tunnetta pelissä. Jos tää pääsee kylälle, koko Kerimäki kuolee nauruun.',
            'Vie se Pokkarille Kerihovin ovelle. Älä katso sitä silmiin. Ja älä missään nimessä sano, että mie näin tän.',
          ],
          after() { g.toast('Kasetti: Pokkarille (Kerihovi).', 3); },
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
      if (q.kalja === 0 && !GTK.config.sideQuests) {
        if (npc.flags.met) return smallTalk(['Zzz... mitä... ai sie. Onkos Pirkko kyselly?', 'Mie oon odottanu Pirkkoa vuodesta 1994. Miulla on vaan se kolmen euron velka kermakannusta. Ehkä mie maksan sen tänään. MobilePayllä.']);
        npc.flags.met = true;
        return { lines: ['Heeei! Tää on Wanha Koira. Kermakannu on sisällä. Mie oon ulkona. Se on parempi kaikille.'] };
      }
      if (q.kalja === 0) {
        q.kalja = 1;
        q.kaljaBase = g.stats.drinks;
        return {
          lines: [
            'Heeei! Sie oot se pukukopin kaveri! Tää on Wanha Koira. Kermakannu on sisällä.',
            'Kuules, miulla on yks pyyntö. Juo miun kaa kaks olutta. En mie yksin juo. Tulee juopon olo.',
            {
              text: '',
              opts: [
                { label: 'Miks kukaan ei juo siun kaa?', ask: true, lines: ['No... Ei se oo miun vika. Mie vaan puhun ja puhun, ja sitte ne lähtee. Ja jättää lasit.'] },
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
              'Kaks?! Sie oot miun paras ystävä! Hic. Tai joku tuttu. Pirkko?',
              'Tässä ' + GTK.R.kalja + ' euroa. Ja jos näät Pirkon, sano ettei miuta oo.',
            ],
            after() { g.pay(GTK.R.kalja, 'Matti maksoi ' + GTK.R.kalja + ' €.'); },
          };
        }
        return { lines: ['Vielä ' + (2 - n) + ' olutta. Mie odotan. Mie oon hyvä siinä. Mie oon odottanu Pirkkoa vuodesta 1994.'] };
      }
      return smallTalk(['Zzz... mitä... ai sie. Onkos Pirkko kyselly?']);
    },

    hayka(g, npc) {
      if (!npc.flags.met) {
        npc.flags.met = true;
        return {
          lines: [
            'Hoh hoh! Häykkä täällä, poika! Mie oon polkenu kylältä kylälle joka päivä vuodesta -71.',
            'Mie tiiän kaiken. Pappi maistaa kirkkoviinit etukäteen, Ilpo vie siivousainetta ja Pokkari itkee yksin kylppärissä.',
            'Ota marjaviiniä. Ite tehty. Poliisi kyllä tietää, mutta se on miun veljenpoika.',
          ],
          after() { g.give('marjaviini'); },
        };
      }
      const gossip = [
        'Hoh! Pyörä tarttee öljyä. Ja mie tarttisin lisää viiniä.',
        'Pirkko ja Matti. Siitä ei sanota mitään. Hoh hoh. Siitä sanotaan kaikki.',
        'Älä aja traktorilla miun yli. Viimeksi se oli Sepi. Se istuu yhä siinä jakkaralla.',
        'Ijäs ei oo se, mitä se luulee olevansa. Ei kukaan meistä. Hoh.',
        'Jos näät norsun, se on viinan syytä. Jos näät vaaleanpunasen norsun, se on miun viinan syytä.',
      ];
      return smallTalk(g.promille > 1.5 ? gossip.concat('Hoh, mie nään siut kahtena. Kumpi teistä maksaa?') : gossip);
    },

    ijas(g, npc) {
      const q = g.q;
      if (q.rehtori === 0 && !GTK.config.sideQuests) {
        if (npc.flags.met) return smallTalk(['Koulu on yhä kiinni, ja sinä olet yhä täällä. Tämä ei voi jatkua.']);
        npc.flags.met = true;
        return { lines: ['Olen tämän koulun rehtori. Kalju, iso ja kiinnostunut kurinpidosta.', 'Koulu on tänään kiinni. Miksi olet täällä? Mene pois. Ja älä mene Ilpon varastoon.'] };
      }
      if (q.rehtori === 0) {
        q.rehtori = 1;
        const lines = [];
        if (g.promille > 1) lines.push('Haiset kossulta. Oletko oppilas? Et. Vanhempi? Et. Vierailija. Kamalaa.');
        lines.push(
          'Olen tämän koulun rehtori. Kalju, iso ja kiinnostunut kurinpidosta.',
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
      return smallTalk(['Koulu on yhä kiinni, ja sinä olet yhä täällä. Tämä ei voi jatkua.']);
    },

    // Pirkko runs the Wanha Koira bar: after her own lines she takes orders.
    pirkko(g, npc) {
      const res = GTK.dialogue.npc.pirkkoQuest(g, npc);
      const quest = res.after;
      res.after = () => {
        if (quest) quest();
        GTK.dialogue.bar(g, 'Pirkko', [
          { label: 'Olut', type: 'olut' },
          { label: 'Shotti', type: 'shotti' },
        ]);
      };
      return res;
    },

    pirkkoQuest(g, npc) {
      const q = g.q;
      if (q.velka === 0 && !GTK.config.sideQuests) {
        if (npc.flags.met) return smallTalk(['Mitäs siulle? Kermakannu ei oo listalla.']);
        npc.flags.met = true;
        return { lines: ['Tervetuloa Wanhaan Koiraan. Täällä on oltu vuodesta 1993.', 'Kermakannu on tuossa. Älä juo sitä. Tai juo, mutta älä sano että mie sanoin.'] };
      }
      if (q.velka === 0) {
        q.velka = 1;
        return {
          lines: [
            'Tervetuloa Wanhaan Koiraan. Täällä on oltu vuodesta 1993.',
            'Matti on miulle velkaa kolme euroa kermakannusta. Käy perimässä. Saat ' + GTK.R.velka + ' euroa provisiota.',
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
            'Tässä siun provisio: ' + GTK.R.velka + ' euroa. Ja jos näet sen, älä sano, että mie itkin.',
          ],
          after() { g.pay(GTK.R.velka, 'Pirkko maksoi ' + GTK.R.velka + ' €.'); },
        };
      }
      return smallTalk(['Mitäs siulle? Kermakannu ei oo listalla.']);
    },


    mauno(g, npc) {
      if (!npc.flags.met) {
        npc.flags.met = true;
        return {
          lines: [
            'Päivää. Mie oon poliisimestari. Tai ainoo poliisi, joka asemalla on. Jari on kentällä.',
            'Täällä ei tapahu mitään. Viimeks vuonna -97 ku Pokkari lauloi karaokessa.',
            'Jos ajat humalassa, Jari ottaa siut kiinni. Jos ajat tosi humalassa, Jari ei ota, mutta mie otan.',
          ],
        };
      }
      return smallTalk([
        'Täällä on rauhallista. Se on miun ansiota. Mie en tee mitään, ja se toimii.',
        'Kahvia? Ei oo. Jari joi sen.',
        'Jos Häykkä kysyy, en mie oo nähny mitään.',
        'Putka on tyhjä. Haluutko vuokrata?',
      ]);
    },

    helmi(g, npc) {
      if (!npc.flags.met) {
        npc.flags.met = true;
        return { lines: [
          'Terveyskeskus, päivää. Olen ollut täällä kolmekymmentä vuotta. Samassa vuorossa.',
          'Meille tullaan kolmella tavalla: jalan, ambulanssilla tai mopolla seinän läpi. Viimeinen on suosituin.',
          'Jos ajat liian lujaa ja osut johonkin, kukaan ei kysy sinulta mitään. Sinut vain tuodaan tänne. Lasku tulee perässä.',
        ] };
      }
      if (g.promille > 1) return { lines: ['Sinä haisit jo ennen kuin tulit ovesta. Istu. Ei, ei sinne, siinä on pyörätuolin paikka. Siinä on pyörätuoli.'] };
      return smallTalk([
        'Hyvää päivää. Onko tulossa ruumiinosa vai pelkkä sielu? Sieluille ei ole vastaanottoa.',
        'Lääkäri on lounaalla. Hän on ollut lounaalla vuodesta 2009. Hän syö hitaasti.',
        'Kaikki paikat on varattu. Paitsi sänky kolme. Se on varattu sinulle, koska tulet kuitenkin takaisin.',
        'Ei, pitsaa me ei anneta. Mutta jos kaadut kunnolla, saat kahvia. Se on melkein sama asia.',
      ]);
    },

    sirkka(g, npc) {
      const first = !npc.flags.met;
      npc.flags.met = true;
      const items = [
        { label: 'Olut', type: 'olut' },
        { label: 'Vesi', type: 'vesi' },
        { label: 'Kahvi', type: 'kahvi' },
        { label: 'Nakki', type: 'nakki' },
        { label: 'Madot (3 kpl)', type: 'mato' },
        { label: 'Puruvesi (päivän lehti)', type: 'lehti' },
      ];
      if (g.q.opa === 1) items.push({ label: 'Kananmunat (6 kpl)', type: 'munat' });
      const small = [
        'Päivää. Tai iltaa. Ostamaanko vai kattomaan, miten kallista kaikki on?',
        'Älä koske pakastealtaaseen. Siellä on Pokkarin salanen varasto.',
        g.rainLevel > 0.4 ? 'Sataa. Sateenvarjoja ei oo. Ei oo koskaan ollu.' : 'Lehti tuli tänä aamuna. Siinä on samat uutiset ku eilen.',
      ];
      const lines = first ? [
        'Päivää ja tervetuloa Sairasen kauppaan. Perustettu 1974. Tavaraa on, ja ku ei oo, tilataan ja odotetaan.',
        'Maksu MobilePayllä, heitä vaan. Ota hyllystä, mitä tarttet. Mie katon, ettet ota enempää.',
      ] : small.slice(0, 1);
      return { lines, small: first ? null : small, after() { GTK.dialogue.bar(g, 'Sirkka', items, []); } };
    },

    // The kiosk: a greeting, then the player orders, asks or leaves.
    tuula(g, npc) {
      const C = GTK.clues, f = npc.flags, pick = GTK.banter.bagPick;
      const first = !f.met, spec = GTK.dialogue.clueGivers.find((c) => c.clue === 'nakit');
      const story = C.can(g, 'nakit') && !C.has(g, 'nakit');
      let asked = false;
      f.met = true;
      const n = (f.sold || 0) + 1;
      const served = n === 1 ? 'Ole hyvä. Sinappi on loppu, ja ketsuppi on lapsille. Maksu MobilePayllä, heitä vaan.'
        : n === 5 ? 'Viides nakki. Sie oot miun parhaita asiakkaita. Ja miun huolestuttavin.'
        : pick(npc, 'nakki', ['Ilman sinappia. Ei oo miun syy.', 'Tuoretta ja kuumaa. No, kuumaa ainaki.', 'Ota. Syö. Älä kysy mistä liha on.'].concat(GTK.banter.idle.tuula));
      const rumour = C.knowsRami(g) ? 'Kuulemma se on saaressa. Hauen kans. Mie en kysyny enempää.'
        : pick(npc, 'rami', [
          'En oo. Mutta Häykkä polkee kylää ympäri yötä päivää. Kysy siltä, se näkee kaiken.',
          'Työ istuitte kuulemma illalla Kerihovissa. Pesonen muistaa, jos joku muistaa.',
          'Rannasta kuulu yöllä huutoa. Taisto asuu melkein museossa, kysy siltä.',
          'Sen mie vaan tiiän, ettei se oo käyny nakilla. Siitä mie huolestuin.',
        ]);
      const opts = [
        { label: 'Nakki, kiitos.', ask: true, lines: [served], after() { f.sold = n; g.give('nakki'); } },
        { label: 'Oisko olutta?', ask: true, lines: [pick(npc, 'olut', ['Ei miulla oo anniskelulupaa. Tää on siis nakkivettä. Kippis.', 'Nakkivettä. Just niin. Ota tuosta.'])], after() { g.give('olut'); } },
        story
          ? { label: 'Kävinkö mie täällä aamulla?', ask: true, lines: spec.lines.concat(GTK.mood.golden(g) ? spec.golden : []), after() { asked = true; } }
          : { label: 'Ootko kuullu mitään, mitä Ramille on tapahtunu?', ask: true, lines: [rumour] },
        { label: 'Ei muuta, kiitos.', lines: ['Moikka. Jos näät jossain sinappia, tuo tänne.'] },
      ];
      return {
        lines: [
          first ? 'Päivää! Mitä sais olla?' : pick(npc, 'tervehdys', ['No niin, mitäs tänään?', 'Päivää taas! Mitä sais olla?', 'Sie tulit takasin. Nälkä vai asiaa?']),
          { text: '', opts },
        ],
        after() { if (asked) C.find(g, 'nakit'); },
      };
    },

    lasse(g, npc) {
      if (!npc.flags.met) {
        npc.flags.met = true;
        return {
          lines: [
            'Terve! Mie johdan Kerimäen Hiihtoseuraa. Tuo urheilukenttä on talvella meijän latu.',
            'Viimeks hiihettiin 2007. Silloin satoi lunta kolme tuntia, ja mie pidin puheen.',
            'Jäsenmaksu on kakskymppiä. Siulle ilmanen, mutta älä huutele.',
          ],
        };
      }
      return smallTalk(['Hiihtäjä!', 'Taas sie. Hiihtoseura kiittää.']);
    },

    aaro(g, npc) {
      const C = GTK.clues;
      const story = [
        'Eilen illalla työ istuitte tossa, sie ja se suntio. Se näytti sormusrasiaa koko pubille.',
        'Mie löin vetoa, ettette saa sitä haukea pois museosta. Mie en koskaan häviä vetoja.',
        {
          text: '',
          opts: [
            { label: 'Mikä hauki?', ask: true, lines: ['Järvikalastusmuseon hauki. 1,3 metriä, täytetty vuonna 1983. Taisto rakastaa sitä enemmän ku ihmisiä.'] },
            { label: 'Ja sitten?', lines: [
              'Suntio sano "helppo nakki" ja löi sormusrasian pöytään panokseks. Vihkisormukset! Mie sanoin, että pie ne. Sitte työ lähitte.',
              'En mie tienny, että työ oikeesti tekisitte sen. Se on koko illan huolestuttavin asia.',
            ] },
          ],
        },
      ];
      const first = !npc.flags.met;
      npc.flags.met = true;
      const lines = first ? [
        'Istu. Mie oon Wanhan Koiran muisti. Se vaan pätkii välillä.',
        'Esimerkiks koira on nimeltää Rymy. Se on täytetty. Se oli täytetty jo ennen ku se kuoli. Pitkä tarina.',
        'En mie maksa koskaan mitään. Mie oon paikka, en asiakas.',
      ] : [];
      if (C.has(g, 'haaste')) return first ? { lines } : smallTalk(['Istu. Mie kerron siulle kaiken uuestaan.']);
      if (g.flags.aaroShot) {
        return { lines: ['No niin. Kurkku on kostea ja muisti toimii.'].concat(story), after() { C.find(g, 'haaste'); } };
      }
      lines.push({ who: 'Sinä', text: 'Muistatko eilisen? Mie olin täällä suntio Ramin kanssa.' });
      lines.push('Rami... joo, jotaki muistan. Muistaisin paremmin, jos miun kurkkua kostutettais. Ei oo pakko. Vaan tosi suositeltavaa.');
      return {
        lines,
        after() {
          g.openMenu({
            title: 'Viina-Aaro',
            options: [{ label: 'Tarjoa Aarolle shotti (Pesonen kirjaa piikkiin)' }, { label: 'Ei nyt' }],
            onPick(i) {
              if (i !== 0) return;
              g.flags.aaroShot = true;
              g.openDialog('Aaro', ['*kulaus* Aah. Kiitos. Nyt mie muistan.'].concat(story), () => C.find(g, 'haaste'));
            },
          });
        },
      };
    },

    // The finale. Rami sits by the campfire on Nuotiosaari, left there by the player; talking to him wakes the memory.
    rami(g, npc) {
      const lines = [
        { who: '', text: 'Vanhan nuotion ääressä istuu mies pyyhkeessä. Kainalossa on täytetty hauki, ja ympärillä lojuu nakinkääreitä. Sormusrasiaa ei näy.' },
        { who: 'Sinä', text: 'Rami!' },
        'SIE! Sie tulit takasin!',
        { who: 'Sinä', text: 'Mitä sie täällä teet? Koko kylä ettii siuta!' },
        {
          who: '', text: 'Rami nousee jäykästi. Huulet ovat sinisiä ja silmissä on tuomiopäivän kirkkaus.',
          opts: [
            { label: 'Miten sie edes tänne pääsit?', ask: true, lines: [
              'SIE souit miut tänne! Sie sanoit, että hauki tarvitsee happea ja että järvellä on parasta happea. Mie en osannu väittää vastaan.',
              'Taiston veneellä. Se on semmonen, joka ei sinänsä uppoo. Se vaan käyttäytyy ku vene, joka aikoo upota.',
            ] },
            { label: 'Miks siulla on museon hauki?', ask: true, lines: [
              'Se oli siun idea! Sie väitit, että hauki kuuluu järveen. Mie olin samaa mieltä. Se oli ainoo asia, mistä myö oltiin koko iltana samaa mieltä.',
              'Mie yritin työntää sen järveen. Hauki kellui. Mie en osaa selittää sitä. Se kattoo miuta vieläki.',
            ] },
            { label: 'Mikä siulla on hätänä?', lines: [
              'SIE jätit miut tänne! Sanoit, että lähet hakemaan sinappia ja soudit pois!',
              'Kuus tuntia. Mie oon ollu täällä kuus tuntia hauen kanssa. Ja se ei ees puhu takasin.',
              { who: 'Sinä', text: '...Sinappia.' },
              'Joo. Sinappia. Mie en kysyny, miks. Mie en oo koskaan kysyny siulta mitään, ja tässä ollaan.',
              { who: 'Sinä', text: 'Rami. Sormukset. Missä sormukset on?' },
              'Tallessa. Sie et luottanu itteesi, nii annoit ne miulle. Mie en luottanu itteeni, nii annoin ne hauelle.',
              { who: '', text: 'Rami kallistaa haukea. Kita on auki. Syvällä kurkussa kiiltää jotain.' },
              'Työnnä käsi sinne. Ei se pure. Se on täytetty. ...Mie pidän kiinni, varmuuden vuoks.',
              { who: '', text: 'Työnnät kätesi haukeen kyynärpäätä myöten ja mietit hetken elämääsi. Sitten kädessä on kaksi sormusta ja vähän sahanpurua.' },
              'No niin. Häät on pelastettu. Nyt hauki. Mitä myö tehhään sille?',
            ] },
          ],
        },
      ];
      return { lines, after() { GTK.finale.chooseAndWin(g); } };
    },

    opa(g, npc) {
      const q = g.q, hit = q.opaHits > 0;
      if (npc.flags.caught) { npc.flags.caught = false; return { lines: ['SIE! Sie heitit miun autoon munan! Mie näin sen! Mie näin kanan kasvot!', 'Mene pois. Tai mie soitan Jarille.'] }; }
      if (hit) {
        npc.flags.met = true;
        const n = q.opaHits;
        const pool = n >= 5 ? [
          ['MIUN SAAB! MIUN SAAB ON KUIN OMELETTIPANNU! KUKA SEN ON TEHNY?!', 'Sie! Sie näit varmaan jotain! Kuka se oli?! Mie vannon, mie löydän sen! Mie tunnistan sen kanan jäljistä!'],
          ['Viis munaa! VIIS! Joku on suunnitellu tän! Joku VIISAS! Tai tyhmä, mutta sitkeä!', 'Kuka? KUKA?! Sano nyt! ...Ei, älä sano. Mie en kestä tietää.'],
        ] : n >= 3 ? [
          ['Miun auto on täynnä munaa! MUNAA! Kuka heittää munia autoon?!', 'Sie et varmaan oo nähny ketään? Joku pitkä tai lyhyt tai... joku? Kana?'],
          ['Keltuaisesta on tullu ruostetta. Miun Saab tuoksuu ku aamiainen!', 'Kuka sen on tehny? Mie kysyn joka ikiseltä. Sie oot seuraava.'],
        ] : [
          ['Mitä ihmettä?! Munaa! Koko kylki on keltaisena!', 'Keltuainen syövyttää pellin! Kuka tekee tämmöstä vuoden -91 Saabille?'],
          ['Joku on heittäny munia miun Saabiin! Kuka tekee tommosta?!', 'Mie epäilen kanaa. Tai naapuria. Tai kanan naapuria.'],
          ['Miun Saabin katolla on muna! Ei se sinne ite kiivenny!', 'Mie soitin Jarille. Jari kysy, onko se paistettu vai keitetty.'],
        ];
        return { lines: GTK.util.pick(pool) };
      }
      if (!npc.flags.met) { npc.flags.met = true; return { lines: ['Näitkö tuon Saabin? Vuosimallia 1991. Täysin ongelmaton. Älä vaan kato liian läheltä, se vaistoaa sen.', 'Joo, vähäsen mie oon velkaa kalasta. Mutta kala on jo syöty. Velka on... käsitteellinen.'] }; }
      return smallTalk(['Miun auto on ku lapsi, joka ei koskaan puhu takasin.', 'Hyvää oli. Maksan sitte ku se kasvaa takasin.', 'Jos kuulet jonku kyselevän rahaa, en mie oo täällä.']);
    },

    kosti(g, npc) {
      const q = g.q, S = GTK.sidequests;
      if (q.opa === 0) {
        q.opa = 1; npc.flags.met = true; q.eggs = 6;
        return { lines: [
          'Tuoretta kalaa! Myyn kaikille ja kaikesta. Mutta yks mies on miulle velkaa 140 euroa, eikä maksa.',
          {
            text: '',
            opts: [
              { label: 'Kuka se on?', ask: true, lines: ['Opa. Sillä on Saab Kerihovin pihassa. Vuosimallia 1991 ja ylpeä siitä.'] },
              { label: 'Mitä sie aiot tehdä?', ask: true, lines: ['Rahaa mie en saa, nii otan ainaki hyvityksen. Munilla.'] },
              { label: 'Mie voin hoitaa sen.', lines: ['Hyvä. Tässä on kuus munaa. Heitä niitä Opan Saabiin, ku se ei nää. Ku se on pubin sisällä, auto on vapaa.', 'Viis osumaa riittää, ja sitte sie saat miulta tervapurkin. Sillä paikkaa vaikka veneen.'] },
            ],
          },
        ], after() { g.toast('Uusi tehtävä: Opan Saab. Munia: 6', 3.5); } };
      }
      if (q.opa === 1) {
        if ((q.eggs || 0) === 0 && q.opaHits < 5) {
          return { lines: ['Munat loppu? Tässä kolme lisää. Älä suutu, kuluja on. Ne on miulle kirjoilla.'], after() { q.eggs = 3; g.toast('Munia: 3', 2.5); } };
        }
        return { lines: ['Viis osumaa. Heitä, ku Opa ei nää. Munia: ' + (q.eggs || 0) + ', osumia: ' + q.opaHits + '/5.'] };
      }
      if (q.opa === 2) return { lines: [
        'Kuulin jo. Koko kylä puhuu autosta, joka on ku omelettipannu.',
        'Tässä tervapurkki. Rahaa en saanu, mutta hyvän mielen sain. Melekeen sama.',
      ], after() { q.opa = 3; g.give('terva'); g.toast('Terva saatu! Vene tarvitsee vielä airot ja tulpan.', 3.5); } };
      return smallTalk(['Opa on nyt varovaisempi. Kala on silti maksamatta.']);
    },

    // ---- Night life ----
    tapani(g, npc) {
      g.flags.nightFolk = g.flags.nightFolk || {}; g.flags.nightFolk.tapani = true;
      if (!npc.flags.met) { npc.flags.met = true; return { lines: ['Hss. Hiljaa. Mie kalastan vaan yöllä, ku päivällä kalat on nähny miut.', 'Vinkki ilmaseks: yöllä kuha ja hauki liikkuu, ja joskus tulee kultaruutana. Siitä ei hyödy mitään, mutta se on kaunis.', 'Älä heitä liian lujaa. Kalat säikkyy ihmisen sydämenlyöntejä.'] }; }
      return smallTalk(['Hss. Koho liikku. Ei, se oli tuuli.', 'Päivällä mie nukun. Kalat ei.', 'Yöllä järvi on ihan eri paikka. Se kertoo asioita.', 'Kolmekymmentä vuotta tässä. Saalis: yks saapas ja elämänviisaus.']);
    },
    raija(g, npc) {
      g.flags.nightFolk = g.flags.nightFolk || {}; g.flags.nightFolk.raija = true;
      if (!npc.flags.met) { npc.flags.met = true; return { lines: ['Iltaa. Mie lenkkeilen vaan yöllä. Päivällä on liikaa väkeä ja liikaa tervehtimistä.', 'Näin viime yönä kaks miestä kävelevän rantaan päin. Toisella oli pikkunen rasia, toisella iso kala. Mie sanoin "hyvää yötä". Ne sano "hys". Siinä kaikki.'] }; }
      return smallTalk(['Kuu on tänään liian iso. Se kattoo miuta.', 'Yöllä kylä on hiljaa. Silloin se ei valehtele.', 'Mie kierrän kylän kolme kertaa. Kerran mie oon tullu ittee vastaan.', 'Älä sano naapureille, että mie kävelen. Ne luulee miuta kuolleeks.']);
    },
    unikalle(g, npc) {
      g.flags.nightFolk = g.flags.nightFolk || {}; g.flags.nightFolk.unikalle = true;
      if (!npc.flags.met) { npc.flags.met = true; return { lines: ['Zzz... mmh? Joo, nukun. Tää penkki oli miun jo ennen ku kauppaa ees rakennettiin.', 'Ota tää. En mie muista ostaneeni. Taitaa olla olut. Tai sitte se on miun jalka.'], after() { g.give('olut'); } }; }
      return smallTalk(['Zzz... ei... mie en... zzz...', 'Tuu... maanantaina... zzz...', '*kääntyy kyljelleen* Hiljaa. Mie unohdan jotain tärkeää.']);
    },
    hilla(g, npc) {
      if (!npc.flags.met) { npc.flags.met = true; return { lines: [
        'Miun häät on tänään, Rami on kateissa ja sie tuut tänne noin. Ja sie oot bestman.',
        { text: 'No, ainaki sormukset on siulla tallessa. Eikö niin?', opts: [
          { label: 'Tunnusta: ne on Ramilla', say: 'Ne on... Ramilla.', after() { g.flags.ringsTold = true; }, lines: ['Ramilla. Joka on kateissa.', 'En mie suutu. Mie lasken kymmeneen. Mie oon nyt seittemässä. Sie voisit lähtä.'] },
          { label: 'Valehtele: tietysti on', say: 'On. Tietysti. Tosi tallessa.', after() { g.flags.ringsLie = true; }, lines: ['Hyvä. Mummo sano, ettei siuhun voi luottaa. Mie sanoin, että voi.', 'Miks sie hikoilet?'] },
        ] },
        'Mene ettimään Rami. Mie seison tässä, koska tää mekko ei taivu istumaan.',
      ] }; }
      if (g.flags.ringsLie && !npc.flags.asked) { npc.flags.asked = true; return { lines: ['Voinko mie nähä ne sormukset? Vaan nopeesti?', { who: 'Sinä', text: 'Se tuo huonoa onnea.' }, 'Ai niinku huonompaa ku tää?'] }; }
      return smallTalk(['En mie tiiä, onko miulla kylmät jalat vai kylmät kengät.', 'Maailman suurin puukirkko, ja mie seison pihalla.', 'Väittävät että häät on elämän onnellisin päivä. Propagandaa.', 'Mummo kysy, voijaanko vihkiä Nakkikioskilla. Mie harkitsin. Mie harkitsin sitä tosissaan.', 'Löysitkö Ramin? Et. No mitä sie sitte tässä seisot?']);
    },

    uolevi(g, npc) {
      if (npc.flags.met) return smallTalk(['Vesi on märkää. Muuta mie en lupaa.']);
      npc.flags.met = true;
      return { lines: ['Terve! Mie oon Kirkkorannan uimamestari. Ainoo uimari, ainoo mestari.'] };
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
      return smallTalk(['En mie antanu siulle mitään kalaa, jos joku kysyy.']);
    },

    haat(g, npc) {
      if (!npc.flags.met) {
        npc.flags.met = true;
        const lines = {
          morsian: ['Onnea... ei tartte. Tänään on miun päivä. Ole kiltisti.', 'Älä oksenna miun mekkoon. Se on vuokrattu.'],
          sulhanen: ['Mie oon sulhanen. Tai olin. Hetken. En mie muista kenen kans.', 'Hyvä että tulit. Meiltä loppu juotavat.'],
        };
        return { lines: lines[npc.id] || ['Hääjuhla! Mukaan vaan. En mie tunne ketään.', 'Ota kakkua. Tai älä, kaikki on jo maistanu sitä sormella.'] };
      }
      return smallTalk(['Eläköön!', 'Onnea ja iloa!', 'Missä se kuohuviini on?']);
    },

    // Bus driver at the stop and the gym man by the stadium: small talk here, their clue in clueGivers.
    malinen(g, npc) { return GTK.dialogue.npc.ambient(g, npc); },
    kauppinen(g, npc) { return GTK.dialogue.npc.ambient(g, npc); },

    // Ridge and Brooke, always together at the same table. They talk over each other.
    pari(g, npc) {
      const R = (text) => ({ who: 'Ridge', text }), B = (text) => ({ who: 'Brooke', text });
      const pair = g.npcs.filter((n) => n.talk === 'pari');
      if (!pair.some((n) => n.flags.met)) {
        pair.forEach((n) => { n.flags.met = true; });
        return { lines: [
          R('Mie ja Brooke, myö ollaan oltu yhessä kakskymmentä vuotta, ja...'),
          B('Yheksäntoista. Yks vuos oltiin erossa.'),
          R('Se oli viikonloppu, Brooke.'),
          B('Se TUNTU vuodelta, Ridge.'),
        ] };
      }
      const scenes = [
        [B('Ridge. Meijän pitää puhua.'), R('Tiiän. Mie oon aina tienny.'), B('Maito on loppu.'), R('...Kuinka kauan sie oot tienny?'), B('Aamusta asti.')],
        [R('Mie näin siut eilen, Brooke. Sen toisen kanssa.'), B('Se oli pesukoneen korjaaja, Ridge.'), R('Ja korjasko se?'), B('Ei. Siinä se tragedia onkin.')],
        [B('Kerro sille, Ridge. Kerro se suntiosta.'), R('Se istu tuossa eilen ja...'), B('...heilutti sormusrasiaa ja...'), R('...mie olin kertomassa, Brooke.'), B('Sie kerrot aina liian hitaasti.')],
        [R('Kato miuta silmiin ja sano, ettet syöny sitä viimestä lihapiirakkaa.'), B('Mie en voi, Ridge.'), R('Et voi kattoa vai et voi sanoa?'), B('Miulla on suu täynnä.')],
        [R('Brooke, mie oon ollu tässä baarissa koko ikäni.'), B('Mie tiiän, Ridge. Ja sie oot yhä yhtä komee ku vuonna -94.'), R('Mutta ne kaks miestä eilen illalla... se pitempi pisti sormusrasian taskuun ja sano, ettei mikään voi mennä pieleen.'), B('Mie kuulin saman. Sydäntä särki. Pesonen, yks lisää.')],
        [B('Kuka tuo on?'), R('Se on se bestman.'), B('Onko se siun veli?'), R('Kaikki ei oo miun veljiä, Brooke.'), B('Niin sie sanoit viimeksiki.')],
      ];
      // The couple share one bag, so no scene is replayed before the others have been seen.
      return { lines: scenes[GTK.banter.bagPick(pair[0], 'pari', scenes.map((_, k) => k))] };
    },

    ambient(g, npc) {
      if (!npc.flags.met) {
        npc.flags.met = true;
        return { lines: npc.intro || ['Päivää.'] };
      }
      return smallTalk((npc.chat || []).concat(npc.barks || []));
    },

    taisto(g, npc) {
      if (g.q.vene >= 1 && npc.flags.met) return { lines: GTK.boat ? GTK.boat.reminder(g) : ['Vene on laiturin päässä.'] };
      if (!npc.flags.met) {
        npc.flags.met = true;
        return {
          lines: [
            'Tervetuloa Järvikalastusmuseoon. Meillä on 31 kalalajia, joista neljä on elossa. Kolme ehkä.',
            'Ylpeytemme on hauki. 1,3 metriä, pyydetty 1983. Se ei ole juuri nyt paikalla. Se on... huollossa. Älkäämme puhuko siitä.',
            'Älä koske akvaarioon. Siellä asuu yksi kala. Se tietää asioita.',
          ],
        };
      }
      return smallTalk(['Jos kuulet kalan puhuvan, lopeta juominen. Tai kysy siltä, missä hauki on.']);
    },

    kalle(g, npc) {
      if (npc.flags.met) return smallTalk(['Kato vaan rauhassa. Ne ei lähe mihinkään. Paitsi se hauki.']);
      npc.flags.met = true;
      return {
        lines: [
          'Tervetuloa! Mie oon opas. Museo on auki, mutta hauki on sairaslomalla.',
          'Ahven kuoli viime viikolla. Se on täytetty, nii eroa ei juuri huomaa.',
        ],
      };
    },

    // Bouncer. Talking to him, or trying the pub door, runs this. When he is
    // satisfied he sets g.flags.pubPass and the door opens.
    pokkari(g, npc) {
      // Plot twist: the circling package is a VHS tape of Pokkari's 1997 karaoke night. He trades the oars for it.
      if (g.q.paketti === 5) {
        g.q.paketti = 6;
        return {
          lines: [
            'Mitä siulla on tuossa? ...',
            '...Ei. Ei voi olla. Vuoden -97 karaokekasetti.',
            'Sano, ettet sie oo kattonu tätä. Sano, ettet.',
            { who: '', text: 'Pokkari niistää nenänsä hihaan.' },
            {
              text: '',
              opts: [
                { label: 'En tietenkään. Mistä se ees kertoo?', ask: true, lines: ['...Mie vedin Dingon Autiotalon. Kyynel silmässä. Kaks kertaa putkeen.', 'Koko kylä oli paikalla. Siitä lähtien mie oon ollu portsari. Kukaan ei uskalla naurahtaa portsarille.'] },
                { label: 'Mitä mie saan tästä?', lines: [
                  'Kuuntele. Tää ei koskaan tapahtunu. Mie otin siulta aamulla nää airot talteen, ettei kukaan souda kännissä järvelle.',
                  'Ota airot. Vie ne pois ja unoha koko kasetti. Ja kiitos.',
                ] },
              ],
            },
          ],
          after() {
            g.give('airot');
            g.flags.pubPass = true;
            g.flags.knowsSecret = true;
            GTK.clues.find(g, 'pokkari');
            g.toast('Airot saatu! Vene tarvitsee vielä tulpan ja tervan.', 3.5);
          },
        };
      }
      // Looking for the oars without the tape: a nudge back to the package.
      if (g.flags.pubPass && g.q.vene === 1 && !g.q.veneAirot && !npc.flags.oarHint) {
        npc.flags.oarHint = true;
        return { lines: [{ who: 'Sinä', text: 'Ootko nähny airoja?' }, 'Airot? Ne on miulla tallessa, ettet soutas taas ittees naapurikuntaan. Tuo ensin se paketti perille, nii katotaan.'] };
      }
      if (g.flags.pubPass) {
        return smallTalk([g.flags.knowsSecret
          ? 'Sisään vaan. Ja jos sanot sanaakaan Autiotalosta, mie... mie lopetan portsarina.'
          : 'Sisään vaan. Ja älä välitä siitä, mitä tapahtu kolmannella luokalla. Se oli kehittävää.']);
      }
      if (g.promille > GTK.config.refuseAbovePromille) {
        return {
          lines: [
            'Ei. Sie et pysy edes pystyssä. Mie näen siut kahtena, ja molemmat näyttää yhtä surkeilta.',
            'Kävele kortteli ympäri, juo vettä ja tule takasin. Tai soita taksi.',
          ],
        };
      }
      return {
        lines: [
          'Seis. Muistatko miut? Mie muistan siut. Kolmas luokka, välitunti, se liukumäki.',
          'Olit eilen täällä Ramin kanssa. Lähitte huutaen jotain hauesta.',
          'Sisään vaan. Pesonen on tiskillä. Ja jos näet jotain epäilyttävää, älä tuo sitä tänne.',
        ],
        after() { g.flags.pubPass = true; g.toast('Pokkari päästi sinut sisään.', 3); },
      };
    },

    // ---- Inside Kerihovi ----
    pesonen(g, npc) {
      const D = GTK.dialogue, C = GTK.config;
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
          lines: ['Enempää mie en siulle anna. Tässä vettä. Ilmasta. Älä sano muille.'],
          after() { if (!f.waterGiven) { f.waterGiven = true; g.give('vesi'); } },
        };
      }
      const first = !npc.flags.met;
      npc.flags.met = true;
      const small = ['Mitäs sais olla?', 'Pesonen palvelee. Tai ainaki seisoo tässä.', 'Tiski on auki. Se on ainoo asia kylällä, joka on.'];
      const lines = first
        ? ['Tervetuloa Kerihoviin. Olutta, shotteja ja pitsaa. Ei kysymyksiä, paitsi jos kysyt Sepistä.']
        : small.slice(0, 1);
      const order = () => {
        g.openDialog('Pesonen', [
          'Pitsa ja iso olut. Maksu MobilePayllä.',
          { who: 'Sinä', text: 'Entä Rami?' },
          'Kyllä se Rami jostaki löytyy. Pitsa meni uuniin, noin ' + C.pizzaWaitSec + ' sekuntia.',
        ], () => {
          f.orderedAt = g.clock;
          g.toast('Pitsa tilattu.', 3);
        });
      };
      return {
        lines, small: first ? null : small,
        after() {
          D.bar(g, 'Pesonen',
            [{ label: 'Olut', type: 'olut' }, { label: 'Shotti', type: 'shotti' }],
            [{ label: 'Pitsa ja olut (lopeta etsintä)', run: order }]);
        },
      };
    },

    sepi(g, npc) {
      if (!npc.flags.met) {
        npc.flags.met = true;
        return {
          lines: [
            'Hic. Terve. Mie en oo juonu ku... kaks tuntia. Eikun kaks päivää. Ihan sama.',
            'Mie istun tässä, ku jakkara on miun. Tai Pesosen. Ei se oo tarkistanu.',
            'Ota tuoppi. Löysin sen jostaki. En muista mistä, mutta se oli täysi.',
          ],
          after() { g.give('olut'); },
        };
      }
      return smallTalk(['Mie lähen kohta kotiin. Tai jään tähän. Kumpi on lyhyempi matka?']);
    },

    erkko(g, npc) {
      if (!npc.flags.met) {
        npc.flags.met = true;
        return {
          lines: [
            'Mie oon iso mies. Mahun hädin tuskin tähän pubiin.',
            'Biljardissa mie oon lyömätön. Kerran hävisin, mutta se oli pöydän vika.',
            'Tässä, vedä tää kossu, nii mie kerron salaisuuden.',
            'Salaisuus: Sepi ei oikeesti oo pieni. Muut vaan seisoo liian kaukana.',
          ],
          after() { g.give('kossu'); },
        };
      }
      return smallTalk(['Mie pelaan yksin, ku ei kukaan voita miuta. Eikä uskalla yrittääkään.']);
    },
  },

  // Interactable objects in interiors. id matches `props` in world.js.
  // Return { lines, after? } just like NPC dialogue.
  props: {
    // ---- The changing room ----
    wc(g) {
      return { lines: g.flags.wcSeen
        ? ['Vessa. Vetäisit, mutta et uskalla katsoa.']
        : ['Vessanpytyn takana on tyhjä pizzalaatikko, ja laatikossa lukee "Rami + minä, ei kerrota Pokkarille". Muuta siinä ei lue.'],
        after() { g.flags.wcSeen = true; } };
    },
    peili(g) {
      const dressed = g.flags.dressed;
      return { lines: dressed
        ? ['Peilistä tuijottaa takaisin jotain, mikä muistuttaa etäisesti sinua. Hampaissa on nakin kääre.']
        : ['Peilissä on alaston mies, jonka poskessa on laatan kuvio ja otsassa teksti "RAMI" tussilla. Ei, tämä on peilikuva. Se on "IMAR". Joku on kirjoittanut sen väärinpäin.'] };
    },
    poyta(g) {
      return { lines: ['Pöydällä on tyhjä pizzalaatikko, yksi olut ja lappu omalla käsialallasi: "BESTMAN: ÄLÄ UNOHDA MITÄÄN." Alla on eri kynällä: "RAMI. SORMUKSET."', 'Lappu on kuin muistilista, jota kirjoittaja ei itse uskonut.'] };
    },
    sanky(g) {
      const f = g.flags;
      if (!f.dressed) return { lines: ['Ensiapulaveri. Peitto on lattialla, tyyny on pesualtaassa. Laverilla ei ole ketään, mutta peiton alla on yksi märkä pyyhe.', 'Märkä pyyhe. Kuka lähtee pyyhe mukanaan mihinkään?'] };
      return GTK.dialogue.sleepSpot(g, 'Pukukopin laveri',
        ['Ensiapulaveri. Peitto on lattialla ja peiton alla on märkä pyyhe. Heität pyyhkeen pois. Laveri näyttää yllättävän houkuttelevalta.', 'Voisitko ottaa vähän päiväunia?']);
    },
    patja(g) {
      return GTK.dialogue.sleepSpot(g, 'Katsomon alla',
        ['Katsomon alla on vanha jumppapatja ja kasa lippuja. Täällä on hiljaista ja varjoisaa. Yläpuolelta kuuluu kenkien töminää, mutta ei kukaan tule tänne.', 'Voisit käydä pitkäkseen hetkeksi.']);
    },
    jaakaappi(g) {
      if (g.flags.handle) return { lines: ['Jääkaapissa on enää kaksi ketsuppipulloa ja yksi sinappi. Ei sen enempää hyvää.'] };
      return { lines: [
        'Avaat pukukopin jääkaapin. Sisällä on ketsuppia, kolme kananmunaa, sipulinpuolikas ja... ovenkahva.',
        'Ovenkahva. Jääkaapissa. Voirasian vieressä. Mitä helvettiä täällä on tapahtunut?',
        'Myös yksi olut kaapin ovessa. Otat sen. Se on aamu, ja olet itsekin vain ihminen.',
      ], after() { g.flags.handle = true; g.give('olut'); g.toast('Ovenkahva! Ulko-ovi aukeaa nyt.', 3.5); } };
    },
    kaappi(g) {
      const f = g.flags;
      const open = () => ({ lines: [
        'Kaapin sisällä on Ramin salainen kansio. Kannessa lukee: "HÄÄT: EI PANIIKKIA."',
        'Sivu 1: "Tärkeintä: sormukset pysyvät bestmanilla. Jos hän antaa ne minulle, EI TASKUUN. Taskussa on reikä."',
        'Sivu 2: "Jos minua ei löydy, olen varmaan kalassa. Ei kukaan katoa oikeasti. Se vain näyttää siltä muiden silmissä."',
        'Sivu 3 (tussilla alareunassa): "Jos kaikki menee pieleen: älä juo enempää. Tee lista. Muista sinappi."',
        'Sinappi? Jokin liikahtaa muistissa ja menee takaisin nukkumaan.',
      ], after() { f.kaappi = true; g.toast('Kansio: "Muista sinappi."', 4); } });
      if (f.kaappi) return { lines: ['Kaappi on tyhjä, paitsi pölyä ja yksi väsynyt hämähäkki. Kansio on mukanasi.'] };
      if (GTK.blackout && GTK.blackout.active(g)) return Object.assign(open(), { lines: ['Sähkökatko! Kaapin elektroninen lukko ei saa virtaa, ja ovi lipsahtaa auki kuin ei olisi koskaan ollut kiinni.'].concat(open().lines) });
      return { lines: [
        'Ramin kaappi. Muissa on munalukko, Ramilla elektroninen numerolukko ja nelinumeroinen koodi.',
        'Ovessa on tarra Ramin käsialalla: "Koodi = se vuosi, jolloin lempikauppani perustettiin. Älä unohda."',
        'Mikä se kauppa oli, ja mikä vuosi?',
      ], after() {
        const years = ['1952', '1974', '1998', '2004'];
        g.openMenu({ title: 'KOODI', options: years.map((y) => ({ label: y })).concat([{ label: 'Peruuta' }]), onPick(i) {
          if (i < 0 || i >= years.length) return;
          if (years[i] === '1974') { g.state = 'play'; g.openDialog('Kaappi', open().lines, open().after); }
          else g.toast('Piip. Väärä koodi. Lukko hymyilee ylimielisesti.', 3);
        } });
      } };
    },
    penkki(g) {
      if (g.promille > 1) return { lines: ['Menet penkille makaamaan. Tanko on tuolla ylhäällä. Molemmat tangot.', 'Kauppinen ottaa sinut pois penkiltä yhdellä kädellä ja laskee sarjan tehdyksi.'] };
      return { lines: ['Sata kiloa. Otat otteen, hengität ja työnnät.', 'Tanko ei liiku. Otsasuoni liikkuu. Päätät, että tämä oli lämmittely.'] };
    },
    kori(g) {
      const hit = Math.random() < (g.promille > 1 ? 0.15 : 0.35);
      return { lines: hit ? ['Heität pallon selkä koriin päin.', 'Se menee sisään. Kukaan ei nähnyt. Tietenkään.']
        : ['Heität. Pallo käy renkaassa, puolapuissa ja omassa otsassasi, tässä järjestyksessä.'] };
    },
    pajatso() {
      return { lines: ['Pajatso. Lapussa lukee: "Vain markkoja." Sen alla toisella käsialalla: "Eikä nappeja, Aaro."'] };
    },

    ovi(g) {
      const f = g.flags;
      if (!f.dressed) return { lines: ['Alasti ulos? Ei. Naapuri soittaa taas poliisille. Etsi ensin vaatteet.'] };
      if (!f.handle) return { lines: ['Ulko-ovessa on reikä, jossa kahvan pitäisi olla. Katso jääkaapista tai lavuaarista.'] };
      return { lines: ['Kahva on paikoillaan. Ovi aukeaa. Maailma odottaa ulkona, ja sen mukana Rami. Ehkä.'] };
    },

    jukebox(g) {
      const A = GTK.audio, say = {
        sumu: 'Haikea tango. Pokkari laulaa ovelta mukana. Väärin.',
        kaiho: 'Humppa. Kaikki osaavat sen, mutta kukaan ei myönnä sitä.',
        muta: 'Se soi aina kuusi kertaa putkeen. Kukaan ei tiedä, miksi.',
        ananas: 'Pesonen katsoo muualle.',
        polkka: 'Kukaan ei ehdi tanssia sitä loppuun.',
      };
      const on = A.TRACKS[A.playing()];
      return { lines: [on ? 'Jukeboksi soittaa: "' + on.name + '". Joku on maksanut tästä markan. Toivottavasti se oli vitsi.'
        : 'Jukeboksi. Maksu MobilePayllä. Tämäkään ei tarkista.'], after() {
        g.openMenu({
          title: 'Mitä soitetaan?',
          options: A.JUKEBOX.map((id) => ({ label: A.TRACKS[id].name, note: A.playing() === id ? 'soi nyt' : undefined })).concat([{ label: 'Ei mitään' }]),
          onPick(i) {
            const id = A.JUKEBOX[i]; if (!id) return;
            A.play(id);
            g.openDialog('Sinä', ['Jukeboksi soittaa: "' + A.TRACKS[id].name + '". ' + say[id]]);
          },
        });
      } };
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
            'Ulkona joku alkaa itkeä ilosta. Liian aikaisin.',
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
          'Se kuiskaa jotain. Jotain Pokkarista. Ja karaokesta.',
        ],
        after() { g.spawnVision('kala'); },
      };
    },

    hauki(g) {
      if (GTK.clues.has(g, 'vene')) {
        return { lines: ['Hauen jalusta on tyhjä. Kyltin alla on pyyhkeestä revitty lappu: "Lainassa. R."'] };
      }
      return { lines: ['Jalusta. Kyltissä lukee: "KERIMÄEN YLPEYS. Hauki, 1,3 m, 1983." Haukea ei ole.', 'Kyltin viereen on teipattu lappu siistillä käsialalla: "Huollossa. T." Jalustalla on pyyhkeen nukkaa.'] };
    },

    hylly_olut(g) { return GTK.dialogue.shelf(g, 'olut', 'Olut. Hylly on puoliksi tyhjä. Joku kävi aiemmin. Se olit sinä, ehkä.'); },
    hylly_vesi(g) { return GTK.dialogue.shelf(g, 'vesi', 'Vesi. Kerimäellä sitä tulee myös hanasta, mutta tämä on pullossa. Se on hienompaa.'); },
    hylly_kahvi(g) { return GTK.dialogue.shelf(g, 'kahvi', 'Kahvi. Pannukahvia termoksessa. Sirkka keitti sen viime viikolla.'); },
    hylly_lonkero(g) { return GTK.dialogue.shelf(g, 'lonkero', 'Lonkero. Maistuu limsalta, mutta potkii kuin muuli. Tiedät sen jo.'); },
    hylly_lehti(g) { return GTK.dialogue.shelf(g, 'lehti', 'Lehtiteline. Puruvesi on ainoa lehti, jota kylällä painetaan. Se on myös ainoa, jota luetaan.'); },
    hylly_mato(g) { return GTK.dialogue.shelf(g, 'mato', 'Matopurkki: "Elävää syöttiä. Kohtuullisen elävää."'); },
    hylly_nakki(g) { return GTK.dialogue.shelf(g, 'nakki', 'Kuumatiski. Nakkeja on aina. Se on kylän vakaa perusta.'); },
    hylly_kossu(g) { return GTK.dialogue.shelf(g, 'kossu', 'Kossu. Pullo on pienempi kuin se tuntuu. Sen vaikutus on isompi.'); },
    vaaka(g) {
      return { lines: [
        'Vaaka. Astut päälle. Se näyttää: "ERROR". Astut pois. Se näyttää: "Kiitos".',
        { who: 'Helmi', text: 'Älä välitä siitä. Se on aina ollut tuollainen. Samoin kuin lääkäri.' },
      ] };
    },
    ilmoitustaulu() {
      return { lines: [
        'Etsintäkuulutettu: suntio Rami. Viimeksi nähty Kerihovissa bestmanin seurassa.',
        'Palkkio: häät alkavat ja hääväki on tyytyväinen. Alla Maunon käsialalla: "Ei virallinen."',
      ] };
    },

    tikat(g) {
      return {
        lines: [
          { who: 'Erkko', text: 'Tikkaa? Panoksena on siun ylpeys. Jos saat yli 60, mie tarjoan yhen oluen. Yli 100, kaks.' },
          'Kolme tikkaa. Tähtäin heiluu sitä enemmän, mitä enemmän olet juonut. Heitä painamalla E.',
        ],
        after() { GTK.darts.start(g); },
      };
    },

    sauna(g) {
      const lines = [
        'Pukukopin sauna. Kiuas on valmiiksi lämmin. Se on aina lämmin. Reijo lämmittää sitä myös kesällä, periaatteesta.',
        { who: 'Reijo', text: 'Käy vaan. Mie istun jo täällä. Ei, älä katso. Löylyä!' },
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

  },
};

// Clue givers. Each entry adds a few lines to an NPC's normal conversation
// and records the clue once the dialogue closes. `when(g, npc)` may hold the
// clue back (the clue's own prerequisites are checked by GTK.clues.can).
// The first line is the player's question, so that it is clear who asks and who answers. An entry with
// `asked` is an option in the character's own conversation (Tuula).
// `hint` is said once when the clue is blocked, to nudge the player.
GTK.dialogue.clueGivers = [
  { npc: 'pesonen', clue: 'pubi', lines: [
    { who: 'Sinä', text: 'Pesonen, muistatko eilisen? Mie ja Rami?' },
    'Rami? Suntio? Joo. Istuitte tossa kahestaan. Sie annoit sille sormusrasian, ettet ite hukkais sitä. Rami vanno, ettei ne ikinä huku.',
    'Lasku hoidettiin "MobilePay-heittona". Mie en oo vielä nähny sitä heittoa. Mutta mie luotan teihin. Vähän.',
    'Sitte sie ehotit, että käytäis kattomassa museon hauen kokoa. Rami sano, että vaan pikasesti. Siitä se sitte lähti.',
  ], sober: ['Eilisestäkö? Mie en puhu piikeistä noin selvälle ihmiselle. Se on ku kertois vitsin tilintarkastajalle.', 'Ota ensin yks. Kysy sitte uuestaan.'],
  golden: ['No ku sie noin mukavasti kysyt: työ ette menny suoraan museolle. Ensin työ menitte Koiraan. Aaro oli siellä. Aaro on aina siellä.'] },
  { npc: 'erkko', clue: 'tikka', when: (g) => g.flags.dartsPlayed || GTK.mood.golden(g), lines: [
    { who: 'Sinä', text: 'Pelasiko Rami tässä eilen?' },
    'Okei. Siulla on tikanheittäjän katse. Nyt mie puhun.',
    'Rami oli tässä eilen. Se hävisi miulle kolme kertaa putkeen. Taulu oli vinossa, mutta se hävisi silti.',
    'Se sano, että kirkko ei häviä koskaan. Mie sanoin, että tää ei oo kirkko. Se ei vastannu. Hyvä, että tuli sanottua.',
  ], hint: ['Mie puhun vaan tikanheittäjille. Taulu on tuolla seinällä. Yritä edes.'] },
  { npc: 'pappi', clue: 'kirkko', lines: [
    { who: 'Sinä', text: 'Mitä Rami eilen sano?' },
    'Rami lupasi tuoda sormukset alttarille kello kuusi. Hän ei tullut. Bestman oli kuulemma antanut ne hänelle säilöön. Millainen bestman tekee niin?',
    { who: 'Sinä', text: '...Sanopa se.' },
    'Hän jätti yöllä viestin. "Sormukset on tallessa. Niillä on nyt maailman paras vartija. Se ei puhu eikä nuku." Olen rukoillut sen puolesta, että hän tarkoitti Jumalaa.',
    'Jos sormuksia ei löydy, minä en tiedä, mitä teen. En ehkä mitään. Se on minun vahvuuteni.',
    'Sinä olit hänen kanssaan eilen. Hilla kertoi. Hän kertoi myös, kenet on valittu bestmaniksi. Se oli erehdys, mutta se on tehty.',
  ], golden: ['Sinussa on tänään jotakin lohdullista. Se saattaa olla olut. Kerron siis senkin: Rami tuoksui eilen hauelta jo iltamessussa. Pidin sitä vertauskuvana.'] },
  { npc: 'tuula', clue: 'nakit', asked: true, lines: [
    'Kävit. Tulit yksin. Tilasit nakin ja kysyit sinappia.',
    'Sinappi oli loppu. Mie sanoin. Sie sanoit "käyn hakemassa" ja lähdit. Jätit nakin tiskille.',
    'Mie en oo nähny sinappia sen jälkeen. Enkä siuta.',
  ], golden: ['Ja kuule, ku sie oot noin hyvällä tuulella: siulla oli kengät märät ja airot olalla. Mie aattelin, että ei kuulu miulle.'] },
  { npc: 'kauppinen', clue: 'sali', lines: [
    { who: 'Sinä', text: 'Näitkö sie miuta viime yönä?' },
    'Näin. Mie tein yöpunttia. Tulitte museolta päin, sie ja suntio. Siulla oli se hauki sylissä.',
    'Selkä suorana, paino kantapäillä. Kova suoritus kantaa se museon hauki. Mie arvioin painoks ainaki kaks penkkitankoa.',
    'Suntio kanto pientä rasiaa. Kahella käellä. Hyvä ote, mutta olematon kuorma.',
  ], golden: ['Nyt ku sie oot noin rento, nii sanon suoraan: sie pitelit sitä haukea hellemmin ku mie oon koskaan pidelly ketään.'] },
  { npc: 'malinen', clue: 'bussi', lines: [
    { who: 'Sinä', text: 'Nousiko suntio Rami eilen yöbussiin?' },
    'Ei noussu. Yritti kyllä. Kello kolme, tällä pysäkillä. Suntio, sie ja täytetty hauki.',
    'Mie sanoin, että kala matkustaa ruumassa. Suntio sano, että hauki on lastenlipulla. Mie laitoin ovet kiinni.',
    'Kyytiin nousi yks mummo ja yks mäyräkoira. Ne osas käyttäytyä. Työ jäitte tähän ja lähitte rantaan päin.',
  ], golden: ['Siulla on nyt semmonen matkustajan naama, että kerron: sie vilkutit bussille. Koko matkan mutkaan asti. Mie vilkutin takasin.'] },
  { npc: 'hayka', clue: 'hayka', lines: [
    { who: 'Sinä', text: 'Näitkö sie viime yönä mitään outoa?' },
    'Hoh hoh! Mie näin, ku kaks miestä meni järvelle päin. Toisella oli pyyhe ja toisella täytetty hauki. Sitte sumussa meni soutuvene.',
    'En mie pysähtyny. Reitti oli kesken. Mutta mie muistan. Mie muistan aina. Hoh.',
  ], sober: ['Hoh! Sie oot noin selvä ja kyselet öisistä asioista. Poliisilta näytät. Ota yks ja tule sitte juttelemaan.'],
  golden: ['Hoh! Siulla on rohkeutta silmissä. No, kuule tää: aamulla vain toinen tuli takasin. Eikä sillä ollu kalaa. En oo kyselly.'] },
  { npc: 'taisto', clue: 'vene', lines: [
    { who: 'Sinä', text: 'Mihin se museon hauki joutu?' },
    'Voi herran jestas! Sinä tulit juuri oikeaan aikaan. Minulla on vihdoin joku, jolle kertoa.',
    'Aamulla huomasin, että museon hauki on poissa. Jalustalla oli pyyhkeestä revitty lappu: "Lainassa. R."',
    'Ja minun soutuveneeni oli poissa laiturilta. Sumun seasta näin, kun joku souti Nuotiosaarta kohti, hauki kainalossa. Se on se pieni saari lahdella, jossa on vanha kalastajien nuotiopaikka.',
    'Toinen veneeni on uponnut laiturin päähän jo kymmenen vuotta sitten. Sen saisi kuntoon, jos olisi airot, tulppa reikään ja terva saumoihin.',
    'Airot otti Pokkari talteen, Häykkä kertoi sen minulle. Tervaa kalakauppias Kosti lupaili, mutta hän ei anna sitä ennen kuin Opan Saab-riita on selvitetty. Ja tulppa on hukassa. Siitä myöhemmin.',
  ], hint: ['Siitä en puhu vielä. Kysele ensin kylällä ja tule sitten takaisin.'] },
  { npc: 'mauno', clue: 'poliisi', when: (g) => !GTK.schedule || !GTK.schedule.enabled.on || (g.min / 60) % 24 >= 20 || GTK.mood.golden(g), hint: ['Mie en puhu virka-aikaan. Käy illalla Wanhassa Koirassa, ku mie oon vapaalla.'], lines: [
    { who: 'Sinä', text: 'Onko Ramista kuulunu mitään?' },
    'Rami? Suntio? Ei oo ilmoitettu kadonneeks. Eikä oo tarvinnukkaan.',
    'Mie sanoin Jarille: jos Rami ilmestyy, ilmota. Jari sano: kuka Rami? Mie sanoin: just se.',
    'Mutta jos näet Pokkarin ensin, juokse. Se on poliisin neuvo.',
  ] },
];

(function () {
  const D = GTK.dialogue;
  D.clueGivers.forEach((spec) => {
    const orig = D.npc[spec.npc];
    if (!orig || spec.asked) return;
    const question = spec.lines[0];
    D.npc[spec.npc] = function (g, npc) {
      const res = orig.call(this, g, npc);
      const C = GTK.clues;
      if (C.has(g, spec.clue)) return res;
      // Small talk would only get in the way of the story, so it is left out.
      const before = res.small ? [] : res.lines;
      if (!C.can(g, spec.clue) || (spec.when && !spec.when(g, npc))) {
        const key = 'hint_' + spec.clue;
        if (spec.hint && !npc.flags[key]) {
          npc.flags[key] = true;
          return Object.assign({}, res, { lines: before.concat(question, spec.hint), small: null });
        }
        return res;
      }
      // Too sober: some villagers want you to have a drink first (they give in on the third try).
      if (spec.sober && GTK.mood.refuses(g, npc)) return Object.assign({}, res, { lines: before.concat(question, spec.sober), small: null });
      return {
        lines: before.concat(spec.lines, GTK.mood.golden(g) && spec.golden ? spec.golden : []),
        after() { if (res.after) res.after(); C.find(g, spec.clue); },
      };
    };
  });
})();

