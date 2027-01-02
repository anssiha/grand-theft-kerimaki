'use strict';

// Side stories. Each one is a short chain stored in g.q (saved with the rest
// of the quest state) and wraps the normal dialogue of the NPCs involved:
//   hammas  Sepi's lost gold tooth (find it outdoors, bring it back)
//   murha   Who bit the museum's pike? Collect two testimonies, confront Taisto
//   kukat   Matti wants to send flowers to Pirkko (and has no idea how)
// All except `murha` (the pike bite) and Opa's Saab (`opa`, in dialogue.js) only start when
// GTK.config.sideQuests is true; `murha` gives the boat plug and `opa` the tar.
GTK.sidequests = (function () {
  const D = GTK.dialogue, C = GTK.config;

  const WITNESSES = {
    tuula: 'En, mutta Taisto osti viime viikolla kolme nakkia ja pyys haarukkaa. Haarukkaa! Nakkien kanssa!',
    mauno: 'Mie näin yöllä miehen kävelevän pyjamassa museolle. Silmät kiinni, haarukka kädessä. Poliisi ei puutu unissakävelyyn.',
    aaro: 'Hammasjäljet on suoraan Taiston leuasta. Mie tunnen kylän hampaat. Mie oon kattonu niitä tuopin läpi viistoista vuotta.',
  };
  const witnessCount = (g) => Object.keys(WITNESSES).filter((k) => g.flags['sq_w_' + k]).length;

  // Wraps D.npc[id]: `fn(g, npc, orig)` may return a result instead of the normal dialogue.
  function wrap(id, fn) {
    const orig = D.npc[id];
    D.npc[id] = function (g, npc) {
      const r = fn(g, npc, orig);
      return r || orig.call(this, g, npc);
    };
  }

  // ---- 1. Sepi's tooth ------------------------------------------------------
  wrap('sepi', (g, npc) => {
    const q = g.q;
    if (C.sideQuests && q.hammas === 0 && npc.flags.met) {
      q.hammas = 1;
      return { lines: [
        'Hic. Kultahammas lähti. Isoisän vanha. No ei oikeesti, mutta siltä se tuntu.',
        'Se lähti eilen lentoon, ku nauroin Erkon tikanheitolle. Se lensi ulos ovesta ja kauas. Tai ehkä sisään. En mie muista.',
        'Jos löydät sen kylältä, tuo se tänne. Mie maksan kuuen euron palkkion. Se on kaikki mitä mulla on. Ja sekin on lainattu.',
      ], after() { g.toast('Uusi tehtävä: Sepin kultahammas', 3); } };
    }
    if (q.hammas === 1) return { lines: ['Hic. Se on jossain ulkona. Kultainen. Kiiltää. Ku Pokkarin pää, mutta pienempi.'] };
    if (q.hammas === 2) {
      return { lines: [
        'Mun HAMMAS! Anna tänne! Kuule, ei tää oo mun... tää on jonku muun... no mitä väliä. Tää on kultaa.',
        '*klik* Näytänkö nyt viisaammalta? En? Hic. Okei.',
        'Tässä kuus euroa ja yks vinkki: älä koskaan naura tikanheiton aikana.',
      ], after() { g.q.hammas = 3; g.pay(6, 'Sepi maksoi 6 € kultahampaasta.'); } };
    }
    return null;
  });

  // ---- 2. The pike murder ---------------------------------------------------
  wrap('taisto', (g, npc) => {
    const q = g.q, cl = GTK.clues;
    const clueGiveable = cl.can(g, 'vene') && !cl.has(g, 'vene');
    if (q.murha === 0 && npc.flags.met && !clueGiveable) {
      q.murha = 1;
      return { lines: [
        'Hyvä, että tulit. Minulla on murhamysteeri.',
        'Akvaarion ahven löytyi aamulla kyljellään. Ja hauen jalustalle jäi pala pyrstöä, jossa on hampaanjälkiä. Joku on purrut haukea ennen kuin se vietiin. YÖLLÄ. Täällä.',
        'Kysele kylällä. Tuula, Mauno ja Viina-Aaro tietävät aina kaiken. Kaksi todistajaa riittää. En nuku enää. Tai nukun, mutta pelokkaana.',
      ], after() { g.toast('Uusi tehtävä: Hauki-murha', 3); } };
    }
    if (q.murha === 1) {
      const n = witnessCount(g);
      if (n < 2) return { lines: ['Todistajia on ' + n + '/2. Kysy Tuulalta, Maunolta ja Aarolta, kuka puri haukea. Minua ei tarvitse epäillä.'] };
      q.murha = 2;
      return { lines: [
        { who: 'Sinä', text: 'Taisto. Tuula näki sinut ostamassa haarukkaa. Mauno näki sinut kävelemässä museolle pyjamassa. Hammasjäljet ovat sinun leuastasi.' },
        '...',
        'Minä en... ei. Minä en... joo. Joo, se olen minä. Minä olen unissakävelijä. Heräsin aamulla ja suussa oli kalaa.',
        'Luulin sitä uneksi, kunnes näin sen palan. En voi kertoa tätä edes museon omistajalle.',
        'Tässä veneen tulppa. Se oli jo valmiina, mutta halusin antaa sen jollekulle, joka ei kerro. Älä kerro kenellekään, että tiedät. Äläkä muistuta minua itseäni.',
      ], after() { g.q.murha = 3; g.give('tulppa'); g.toast('Tulppa saatu! Vene tarvitsee vielä airot ja tervan.', 3.5); } };
    }
    return null;
  });

  Object.keys(WITNESSES).forEach((id) => {
    wrap(id, (g, npc, orig) => {
      if (g.q.murha !== 1 || g.flags['sq_w_' + id]) return null;
      const res = orig.call(D.npc, g, npc);
      g.flags['sq_w_' + id] = true;
      const said = [{ who: 'Sinä', text: 'Tiiätkö sie, kuka on purru museon haukea?' }, WITNESSES[id], { who: '', text: 'Todistajia: ' + witnessCount(g) + '/2.' }];
      const lines = (res.small ? [] : res.lines || []).slice(), menu = lines.findIndex((l) => l.opts);
      lines.splice(menu < 0 ? lines.length : menu, 0, ...said);      // before the order menu, if there is one
      return { lines, after: res.after };
    });
  });

  // ---- 3. Flowers for Pirkko ------------------------------------------------
  wrap('matti', (g, npc) => {
    const q = g.q;
    if (q.paketti === 4 || q.velka === 1 || q.kalja === 1) return null;   // the main chains go first
    if (C.sideQuests && q.kukat === 0 && q.kalja >= 2) {      // after the beer favour is done
      q.kukat = 1;
      return { lines: [
        'Hic. Kuule. Mie tykkään Pirkosta. Mie oon tykänny siitä jo kolme vuotta. En mie oo sanonu. Mulla on vaan se kolmen euron velka.',
        'Kukkia. Kukkia pitäis viedä. En mie uskalla. Etkö sie vois? Niitä kasvaa tuolla kylällä, mutta älä mene hautausmaalle. Tai mene. Ne on ilmasia.',
        'Vie ne Pirkolle ja sano, että ne on "tuntemattomalta ihailijalta". Älä sano Matti. Älä missään nimessä sano Matti.',
      ], after() { g.toast('Uusi tehtävä: Kukkia Pirkolle', 3); } };
    }
    if (q.kukat === 1) return { lines: ['Hic. Ne kukat. Pirkolle. Tuntemattomalta. Hic. Älä unohda.'] };
    if (q.kukat === 3) {
      return { lines: [
        { who: 'Sinä', text: 'Pirkko sanoi, että se tietää kyllä, että ne oli sulta.' },
        'Hä?! Mistä?! Mie en... ai. Taisin kirjoittaa nimen kortin kulmaan. En muista.',
        'Se tulee kuulemma katsomaan. Mie ilmotan itteni kuolleeks. Tai en. Tässä viis euroa. Joo, ota.',
      ], after() { g.q.kukat = 4; g.pay(5, 'Matti maksoi 5 € kukkien kuljetuksesta.'); } };
    }
    return null;
  });

  wrap('pirkko', (g) => {
    if (g.q.kukat !== 2) return null;
    return { lines: [
      'Kukkia? "Tuntemattomalta ihailijalta"? Kulmassa lukee Matti, kaks sydäntä ja vähän sinappia.',
      'Sano Matille, että mie tiiän. Ja että se on yhä kolme euroa velkaa. Mutta kyllä mie tuun katsomaan, ku on rauhallisempaa.',
      'Kiitos. Ota tästä pullo. Ja varo hautausmaan kukkia, ne on Tauno-vainajan.',
    ], after() { g.q.kukat = 3; g.give('pullo'); } };
  });

  // ---- 4. Uolevi's trunks ---------------------------------------------------
  wrap('uolevi', (g, npc) => {
    const q = g.q;
    if (C.sideQuests && q.uimahousut === 0) {
      npc.flags.met = true; q.uimahousut = 1;
      return { lines: [
        'Hei, sie. Mie oon Kirkkorannan uimamestari. Ja mie oon tässä pyyhkeessä, ku mun uimahousut karkas.',
        'Ne lähti Jouhenjokeen. Kukaan ei uskalla perään, enkä varsinkaan mie.',
        'Jos haet ne, mie maksan viis euroa. Ne on sinisiä. Vähän ruskeita ne on nyt.',
      ], after() { g.toast('Uusi tehtävä: Uolevin uimahousut', 3); } };
    }
    if (q.uimahousut === 1) return { lines: ['Ne on joessa. Jouhenjoessa, kylän laidalla. Mene vaan. Haiset hetken. Se on hinta.'] };
    if (q.uimahousut === 2) {
      return { lines: [
        'Mun UIMAHOUSUT! Voi, ne on... aika ruskeet. Ja ne haisee. Mutta ne on MUN.',
        g.smelly ? 'Haiset sie itteki. Mene lampeen. Mie en katso.' : 'Hyvä, että pesit itses. Mie pesen nämä. Joskus.',
        'Tässä viitonen ja mitali: "Uimamestarin ystävä". Pahvista, mutta silti.',
      ], after() { g.q.uimahousut = 3; g.pay(5, 'Uolevi maksoi 5 €.'); } };
    }
    return null;
  });

  // ---- Kosti buys fish ----
  wrap('kosti', (g) => {
    const q = g.q;
    if (!(q.fishN > 0)) return null;
    const n = q.fishN;
    return { lines: ['Kalaa! Tuoretta! No, tuoretta ennen ku nostit sen. ' + n + (n === 1 ? ' kala' : ' kalaa') + '. Kirjaan ne Opan velkoihin. Kaupat.'], after() { q.fishN = 0; q.fishVal = 0; } };
  });

  // ---- 5. Opa's car ----------------------------------------------------------
  const OPA_CYCLE = 40, OPA_OUT = 16;          // seconds: out at the car for 16 s, in the pub for 24 s
  const opaOutside = (g) => g.clock % OPA_CYCLE >= OPA_CYCLE - OPA_OUT;
  const fx = [];

  function update(g, dt) {
    const opa = g.npcs.find((n) => n.id === 'opa');
    if (opa) {
      const out = opaOutside(g), want = out ? 'out' : 'europub';
      if (opa.scene !== want) {
        opa.scene = want;
        if (out) { opa.x = 1002; opa.y = 706; opa.face = -1; } else { opa.x = 300; opa.y = 124; opa.face = 1; }
      }
    }
    for (let i = fx.length - 1; i >= 0; i--) {
      fx[i].t += dt;
      if (fx[i].t >= 0.4) { fx.splice(i, 1); }
    }
  }

  function throwEgg(g) {
    const q = g.q, car = GTK.world.car, pl = g.player;
    if (!(q.eggs > 0)) { g.toast('Munat loppuivat. Kosti antaa lisää.', 2.5); return; }
    q.eggs--;
    fx.push({ t: 0, x0: pl.x, y0: pl.y - 8, x1: car.x + 8 + Math.random() * (car.w - 16), y1: car.y + 6 + Math.random() * (car.h - 12) });
    const opa = g.npcs.find((n) => n.id === 'opa');
    if (opa && opa.scene === 'out') {
      // Opa is watching: caught red-handed
      opa.flags.caught = true;
      g.toast('Opa huomasi! "HEI!" Muna meni hukkaan.', 3);
      g.state = 'play';
      g.openDialog('Opa', D.npc.opa(g, opa).lines, () => { g.toast('Opa karkotti sinut autonsa luota. Muna meni hukkaan.', 3); });
      opa.flags.caught = false;
      return;
    }
    q.opaHits++;
    g.toast(q.opaHits >= 5 ? 'Viides osuma! Palaa Kostin luo.' : 'Mätsähti! Osumia ' + q.opaHits + '/5, munia ' + q.eggs + '.', 2.8);
    if (q.opaHits >= 5) q.opa = 2;
    else if (q.eggs === 0) g.toast('Munat loppuivat. Kosti antaa lisää.', 3.5);
  }

  function draw(ctx, g, vis) {
    const car = GTK.world.car;
    if (!vis(car.x + car.w / 2, car.y + car.h / 2, 60)) return;
    const x = car.x, y = car.y, w = car.w, h = car.h;
    ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.fillRect(x + 3, y + h - 2, w, 5);
    ctx.fillStyle = '#7a1e24'; ctx.fillRect(x, y + 6, w, h - 6);                    // body
    ctx.fillStyle = '#9a2a30'; ctx.fillRect(x + 2, y + 6, w - 4, 4);
    ctx.fillStyle = '#5a1418'; ctx.fillRect(x + 12, y, w - 26, 12);                 // cabin
    ctx.fillStyle = '#a8c8d8'; ctx.fillRect(x + 14, y + 2, w - 30, 8);
    ctx.fillStyle = '#6a8a9a'; ctx.fillRect(x + w / 2 - 2, y + 2, 2, 8);
    ctx.fillStyle = '#111'; ctx.fillRect(x + 6, y + h - 4, 9, 6); ctx.fillRect(x + w - 15, y + h - 4, 9, 6);
    ctx.fillStyle = '#f4e8a0'; ctx.fillRect(x + w - 3, y + 10, 3, 4);
    ctx.fillStyle = '#d83030'; ctx.fillRect(x, y + 10, 2, 4);
    ctx.fillStyle = '#f4f4e8'; ctx.fillRect(x + w / 2 - 6, y + h - 7, 12, 3);        // number plate
    const hits = g.q.opaHits || 0;
    for (let i = 0; i < hits; i++) {                                              // splats, same place every frame
      const sx = x + 6 + ((i * 29 + 7) % (w - 12)), sy = y + 4 + ((i * 17 + 3) % (h - 10));
      ctx.fillStyle = '#f2d84a'; ctx.fillRect(sx, sy, 5, 4); ctx.fillRect(sx - 1, sy + 1, 7, 2);
      ctx.fillStyle = 'rgba(255,255,240,0.9)'; ctx.fillRect(sx + 1, sy - 1, 3, 2); ctx.fillRect(sx + 2, sy + 4, 1, 3);
    }
    for (const e of fx) {                                                         // egg in flight
      const k = e.t / 0.4, ex = e.x0 + (e.x1 - e.x0) * k, ey = e.y0 + (e.y1 - e.y0) * k - Math.sin(k * Math.PI) * 14;
      ctx.fillStyle = '#fff6e0'; ctx.fillRect(Math.round(ex) - 1, Math.round(ey) - 1, 3, 3);
    }
  }

  // ---- 6. Pokkari's arc: letter, Matti, friendship -------------------------------
  wrap('pokkari', (g, npc) => {
    const q = g.q;
    if (!C.sideQuests || q.paketti < 6) return null;
    if (q.pokkari === 0) {
      q.pokkari = 1;
      return { lines: [
        'Hei. Sie. Mulla on... asia. Se ei oo uhkaus. Se on pyyntö.',
        'Kolmannella luokalla mie tein Matille yhen jutun. Ei sillon anteeks pyydelty.',
        'Tässä kirje. Kirjotin kolme kertaa ku kaks ekaa meni märiks. Vie Matille. Älä lue. Tai lue, mutta pidä turpas kii.',
      ], after() { g.toast('Uusi tehtävä: Pokkarin kirje', 3); } };
    }
    if (q.pokkari === 1) return { lines: ['Kirje Matille. Wanhassa Koirassa tai kadulla. Se on aina jossaki. Mene.'] };
    if (q.pokkari === 2) {
      return { lines: [
        'No? ...Mitä se sanoi?',
        { who: 'Sinä', text: 'Matti sanoi, että on antanu anteeks jo vuonna 1998. Mutta kiitti kirjeestä. Ja että kahvit ois kivat.' },
        '...Kahvit. Joo. Mie tuon kahvit. Mie tuon ne niinku mie teen kaiken: liian isosti.',
        'Tässä kymmenen euroa. Ja kuule, sie oot kaveri. Kaveri saa joka päivä yhen oluen mun piikkiin.',
      ], after() { g.q.pokkari = 3; g.pay(10, 'Pokkari maksoi 10 €. Pokkari on nyt kaverisi.'); } };
    }
    if (g.flags.pokkariBeerDay !== g.day) {
      return { lines: ['Kaveri! Tässä päivän olut. Se on mun piikkiin. Mun piikki on isompi ku sun.'], after() { g.flags.pokkariBeerDay = g.day; g.give('olut'); } };
    }
    return null;
  });
  wrap('matti', (g, npc) => {
    const q = g.q;
    if (q.pokkari === 1) {
      return { lines: [
        'Mitä? Kirje? Pokkarilta? Hic. Se on... voi herran jestas.',
        '"Hei Matti. Kolmannella luokalla mie työnsin sut vessaan ja jäin vahtimaan. En tiiä miks. Pyydän anteeks. Pokkari."',
        'Se on kaunein asia, minkä mie oon ikinä lukenu. Se on myös ainoo. Sano sille, että mie annoin anteeks jo vuonna 1998. Ja että kahvit ois kivat.',
      ], after() { g.q.pokkari = 2; g.toast('Matti vastasi. Kerro Pokkarille.', 3); } };
    }
    if (C.sideQuests && q.kukat >= 4 && q.kana === 0 && q.paketti !== 4 && q.velka !== 1 && q.kalja !== 1) {
      q.kana = 1;
      return { lines: [
        'Hei, sie, hic. Mulla on uus ongelma. Mun kana on karannu. Maija. Se on ollu mun kaa kolme vuotta.',
        'Se pelkää juoksijoita. Ja Pokkaria. Ja mua, ku mie oon humalassa. En mie tiiä miks, en mie oo tehny sille mitään. Muuta ku laulanu.',
        'Kävele rauhallisesti sen luo. Älä juokse. Se on kylällä jossaki, siellä keskellä tien varrella. Tuo Maija mulle, mie maksan kuus euroa.',
      ], after() { g.toast('Uusi tehtävä: Maija-kana', 3); } };
    }
    if (q.kana === 1) return { lines: ['Maija on tuolla keskellä kylää. Kävele rauhassa. Älä juokse. Älä laula.'] };
    if (q.kana === 2) {
      return { lines: [
        'MAIJA! Voi sinua, sie pieni lentävä rouva. Hic. Sie oot kunnon kaveri.',
        'Tässä kuus euroa. Ja tää siipi. Ei, se on sulka. Pidä sitä onnenkaluna.',
      ], after() { g.q.kana = 3; g.pay(6, 'Matti maksoi 6 € kanasta.'); } };
    }
    return null;
  });

  // ---- 7. Pesonen's barrels ---------------------------------------------------
  wrap('pesonen', (g, npc) => {
    const q = g.q, f = g.flags;
    if (f.pizzaReady || f.orderedAt != null) return null;
    if (C.sideQuests && q.tynnyri === 0 && q.paketti >= 6 && f.pubPass) {
      q.tynnyri = 1; q.tynnyriN = 0;
      return { lines: [
        'Hei, sie. Mulla on kriisi. Kellari on tyhjä. Tynnyrit on kylällä, ku joku... ei kysytä.',
        'Kolme tynnyriä. Yks rannassa beachkenttien alla, yks tässä talon vieressä ja yks terveyskeskuksen takana. Ne on raskaita, ni sie hidastut.',
        'Tuo ne tänne, nii mie maksan kaksitoista euroa. Ei, älä availe niitä. Ei, älä nuuhki.',
      ], after() { g.toast('Uusi tehtävä: Pesosen tynnyrit (0/3)', 3); } };
    }
    if (q.tynnyri === 1 && q.tynnyriN >= 3) {
      return { lines: ['Kolme tynnyriä! Ja kaikki täysiä. En kysy kuka täytti. Tässä kaksitoista euroa.', 'Kellari on taas täynnä. Elämä on taas elämää. Ota olut. Ei, se on maksullinen. Mutta ota silti.'], after() { g.q.tynnyri = 2; g.q.tynnyriN = 0; g.pay(12, 'Pesonen maksoi 12 € tynnyreistä.'); } };
    }
    if (q.tynnyri === 1) return { lines: ['Tynnyrejä ' + q.tynnyriN + '/3. Ne on tuolla kylällä. Äläkä pysähdy välillä juomaan. Ei sie eikä tynnyrit.'] };
    return null;
  });

  // ---- 8. Hilla's wedding ring ------------------------------------------------
  wrap('hilla', (g, npc) => {
    const q = g.q;
    if (!npc.flags.met) return null;                                   // first meeting stays as it is
    if (C.sideQuests && q.sormus === 0) {
      q.sormus = 1;
      return { lines: [
        'Voi sinua. Kuule, mie tarviin apua. Vihkisormus on kadonnu. Se putosi järveen, ku mie tein... no, ku mie katsoin kuvaa.',
        'Laiturin liepeillä. Kala nielaisi sen. Mie tiiän, ku näin sen. Kala katto mua. Se oli iloinen.',
        'Jos sie onkit sen, mie maksan viistoista euroa. Ja sie saat tulla häihin. Ei saa juua boolimaljasta.',
      ], after() { g.toast('Uusi tehtävä: Hillan sormus (onki, järvi)', 3.5); } };
    }
    if (q.sormus === 1) return { lines: ['Sormus on järvessä. Kala nielaisi sen. Käytä onkea laiturilla tai rannalla. Yöllä kalat on aktiivisempia.'] };
    if (q.sormus === 2) {
      return { lines: [
        'SORMUS! Se on... se on vähän märkä. Ja vähän kalanhajunen. Mie rakastan sitä ihan yhtä paljon.',
        'Tässä viistoista euroa ja kutsu: häät on huomenna. Tai ylihuomenna. Joskus.',
      ], after() { g.q.sormus = 3; g.pay(15, 'Hilla maksoi 15 € sormuksesta.'); } };
    }
    return null;
  });

  // ---- Journal and arrow ----------------------------------------------------
  function open(g) {
    const q = g.q, out = [];
    if (q.hammas === 1) out.push('Sepi: etsi hänen kultahampaansa kylältä.');
    if (q.hammas === 2) out.push('Sepi: vie kultahammas hänelle (Wanha Koira).');
    if (q.murha === 1) out.push('Taisto: selvitä, kuka puri haukea (todistajia ' + witnessCount(g) + '/2: Tuula, Mauno, Aaro).');
    if (q.pokkari === 1) out.push('Pokkari: vie kirje Matille.');
    if (q.pokkari === 2) out.push('Pokkari: kerro, mitä Matti vastasi.');
    if (q.kana === 1) out.push('Matti: tuo Maija-kana kylältä (kävele, älä juokse).');
    if (q.kana === 2) out.push('Matti: vie Maija hänelle.');
    if (q.tynnyri === 1) out.push('Pesonen: tuo tynnyrit kylältä Kerihoviin (' + q.tynnyriN + '/3).');
    if (q.sormus === 1) out.push('Hilla: onki hänen sormuksensa järvestä.');
    if (q.sormus === 2) out.push('Hilla: vie sormus hänelle (kirkon luona).');
    if (q.opa === 1) out.push('Kosti: heitä munia Opan autoon Kerihovin pihalla, kun Opa ei näe (' + q.opaHits + '/5, munia ' + (q.eggs || 0) + ').');
    if (q.opa === 2) out.push('Kosti: kerro, että auto on kokkelia.');
    if (q.uimahousut === 1) out.push('Uolevi: etsi hänen uimahousunsa Jouhenjoesta.');
    if (q.uimahousut === 2) out.push('Uolevi: vie uimahousut hänelle (Kirkkoranta).');
    if (q.kukat === 1) out.push('Matti: tuo kukkia Pirkolle (Wanha Koira) tuntemattomalta ihailijalta.');
    if (q.kukat === 2) out.push('Pirkko: vie kukat hänelle.');
    if (q.kukat === 3) out.push('Matti: kerro, että Pirkko tiesi.');
    return out;
  }

  // `at`, `npc` and `door` are the helpers of game.js questTarget.
  function objective(g, at, npc, door) {
    const q = g.q;
    if (q.hammas === 1) { const p = g.pickups.find((x) => x.type === 'hammas'); if (p && p.alive) return at('Etsi Sepin kultahammas kylältä', p); }
    if (q.hammas === 2) return at('Vie kultahammas Sepille (Wanha Koira)', door('koira'));
    if (q.murha === 1) return at('Kysele todistajia (Järvikalastusmuseo, Wanha Koira, poliisi)', door('kalamuseo'));
    if (q.pokkari === 1) return at('Vie kirje Matille', npc('matti'));
    if (q.pokkari === 2) return at('Kerro Pokkarille (Kerihovi)', npc('pokkari'));
    if (q.kana === 1) { const hen = g.critters && g.critters.find((c) => c.kind === 'kana'); if (hen) return at('Etsi Maija-kana kylältä ja kävele sen luo', hen); }
    if (q.kana === 2) return at('Vie Maija Matille', npc('matti'));
    if (q.tynnyri === 1) { if (q.tynnyriN >= 3) return at('Vie tynnyrit Pesoselle (Kerihovi)', door('europub')); const p = g.pickups.find((x) => x.type === 'tynnyri' && x.alive); if (p) return at('Hae tynnyrit kylältä (' + q.tynnyriN + '/3)', p); }
    if (q.sormus === 1) return at('Onki sormus järvestä (laituri tai ranta)', { x: GTK.world.pier.x + 40, y: GTK.world.pier.y + 12 });
    if (q.sormus === 2) return at('Vie sormus Hillalle (kirkko)', npc('hilla'));
    if (q.opa === 1) return (q.eggs || 0) > 0 ? at('Heitä munia Opan autoon (' + q.opaHits + '/5), kun hän on pubissa', { x: GTK.world.car.x + 30, y: GTK.world.car.y + 40 }) : at('Hae lisää munia Kostilta', npc('kosti'));
    if (q.opa === 2) return at('Kerro Kostille (Kerihovin piha)', npc('kosti'));
    if (q.uimahousut === 1) { const p = g.pickups.find((x) => x.type === 'uimahousut'); if (p && p.alive) return at('Etsi Uolevin uimahousut Jouhenjoesta', p); }
    if (q.uimahousut === 2) return at('Vie uimahousut Uolevelle (Kirkkoranta)', npc('uolevi'));
    if (q.kukat === 1) { const p = g.pickups.find((x) => x.type === 'kukat'); if (p && p.alive) return at('Poimi kukkia kylältä', p); }
    if (q.kukat === 2) return at('Vie kukat Pirkolle (Wanha Koira)', door('koira'));
    if (q.kukat === 3) return at('Kerro Matille (Wanha Koira)', npc('matti'));
    return null;
  }

  return { open, objective, witnessCount, update, draw, throwEgg, opaOutside };
})();
