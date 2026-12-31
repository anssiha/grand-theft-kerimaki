'use strict';

// Side stories. Each one is a short chain stored in g.q (saved with the rest
// of the quest state) and wraps the normal dialogue of the NPCs involved:
//   hammas  Sepi's lost gold tooth (find it outdoors, bring it back)
//   murha   Who bit the museum's pike? Collect two testimonies, confront Taisto
//   kukat   Matti wants to send flowers to Pirkko (and has no idea how)
GTK.sidequests = (function () {
  const D = GTK.dialogue, C = GTK.config;

  const WITNESSES = {
    tuula: 'Tuula: "Taisto osti viime viikolla kolme nakkia ja pyysi haarukkaa. Haarukkaa! Nakkien kanssa!"',
    mauno: 'Mauno: "Näin yöllä miehen pyjamassa kävelevän museolle. Silmät kiinni. Haarukka kädessä. Poliisi ei puutu unissakävelyyn."',
    aaro: 'Aaro: "Mä tiedän kaiken. Hauki oli täytetty vuonna 1987. Ja joku on purrut sitä. Hammasjäljet ovat suoraan Taiston leuasta."',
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
    if (q.hammas === 0 && npc.flags.met) {
      q.hammas = 1;
      return { lines: [
        'Hic. Hei, sä! Mä menetin hampaan. Kultahampaan. Se oli mun isoisän hammas. Ei se oikeasti ollut mun isoisän, mutta se tuntui siltä.',
        'Se lähti eilen lentoon, kun nauroin Erkon tikkaheitolle. Se lensi ulos ovesta ja kauas. Tai ehkä sisään. Mä en muista.',
        'Jos löydät sen kylältä, tuo se tänne. Maksan kuuden euron palkkion. Se on kaikki, mitä mulla on. Ja se on lainattu.',
      ], after() { g.toast('Uusi tehtävä: Sepin kultahammas', 3); } };
    }
    if (q.hammas === 1) return { lines: ['Hic. Se on jossain ulkona. Kultainen. Kiiltää. Kuin Pokkarin pää, mutta pienempi.'] };
    if (q.hammas === 2) {
      return { lines: [
        'Mun HAMMAS! Anna tänne! Kuule, tää ei ole mun... tää on jonkun muun... no mitä väliä. Tää on kultaa.',
        '*klik* Näytänkö nyt viisaammalta? En? Hic. Okei.',
        'Tässä kuusi euroa ja yksi vinkki: älä koskaan naura tikkojen aikana.',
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
        'Voi herran jestas. Sä tulit hyvään aikaan. Mulla on murhamysteeri.',
        'Akvaarion ahven Kalle löytyi aamulla kyljellään, ja hauen pyrstössä on hampaanjälkiä. Joku on purrut haukea. YÖLLÄ. Täällä.',
        'Kysele kylällä. Tuula, Mauno ja Viina-Aaro tietävät aina kaiken. Kaksi todistajaa riittää. Mä en nuku enää. Tai nukun, mutta pelokkaana.',
      ], after() { g.toast('Uusi tehtävä: Hauki-murha', 3); } };
    }
    if (q.murha === 1) {
      const n = witnessCount(g);
      if (n < 2) return { lines: ['Todistajia ' + n + '/2. Tuula, Mauno ja Aaro. Kysy heiltä, kuka purki haukea. Älä sano, että epäilet minua. Enhän mä ole edes epäilty.'] };
      q.murha = 2;
      return { lines: [
        { who: 'Sinä', text: 'Taisto. Tuula näki sut ostamassa haarukkaa. Mauno näki sut kävelemässä museolle pyjamassa. Hammasjäljet ovat sun leuasta.' },
        '...',
        'Mä en... ei. Mä en... joo. Joo, se olen mä. Mä olen unissakävelijä. Mä heräsin aamulla ja suussa oli kalaa.',
        'Mä luulin, että se oli unta. Eikä kalaa ole, hauen pyrstö on purtu pois. Mä en voi kertoa tätä kenellekään. En museon omistajalle.',
        'Tässä kahdeksan euroa. Älä kerro, kenelle sä tämän kerroit. Eikä sun tarvitse kertoa edes mulle.',
      ], after() { g.q.murha = 3; g.pay(8, 'Taisto maksoi 8 € hiljaisuudesta.'); } };
    }
    return null;
  });

  Object.keys(WITNESSES).forEach((id) => {
    wrap(id, (g, npc, orig) => {
      if (g.q.murha !== 1 || g.flags['sq_w_' + id]) return null;
      const res = orig.call(D.npc, g, npc);
      g.flags['sq_w_' + id] = true;
      return { lines: (res.lines || []).concat([WITNESSES[id], 'Todistajia: ' + witnessCount(g) + '/2.']), after: res.after };
    });
  });

  // ---- 3. Flowers for Pirkko ------------------------------------------------
  wrap('matti', (g, npc) => {
    const q = g.q;
    if (q.paketti === 4 || q.velka === 1 || q.kalja === 1) return null;   // the main chains go first
    if (q.kukat === 0 && q.kalja >= 2) {      // after the beer favour is done
      q.kukat = 1;
      return { lines: [
        'Hic. Kuule. Mä tykkään Pirkosta. Mä tykkään siitä jo kolme vuotta. Mä en ole kertonut. Mä olen ostanut vain 3 € velkaa.',
        'Kukkia. Kukkia pitäisi viedä. Mä en uskalla. Etkö sä voisi? Niitä kasvaa tuolla kylällä, mutta älä mene hautausmaalle. Tai mene. Ne on ilmaisia.',
        'Vie ne Pirkolle ja sano, että ne ovat "tuntemattomalta ihailijalta". Älä sano Matti. Älä missään nimessä sano Matti.',
      ], after() { g.toast('Uusi tehtävä: Kukkia Pirkolle', 3); } };
    }
    if (q.kukat === 1) return { lines: ['Hic. Ne kukat. Pirkolle. Tuntemattomalta. Hic. Älä unohda.'] };
    if (q.kukat === 3) {
      return { lines: [
        { who: 'Sinä', text: 'Pirkko sanoi, että hän tietää kyllä, että ne olivat sinulta.' },
        'Hä?! Mistä?! Mä en... ai. Mä taisin kirjoittaa nimen kortin kulmaan. En muista.',
        'Hän sanoi, että hän tulee katsomaan. Mä ilmoitan kuolleeksi. Tai en. Tässä viisi euroa. Joo, ota.',
      ], after() { g.q.kukat = 4; g.pay(5, 'Matti maksoi 5 € kukkien kuljetuksesta.'); } };
    }
    return null;
  });

  wrap('pirkko', (g) => {
    if (g.q.kukat !== 2) return null;
    return { lines: [
      'Kukkia?! Minulle? Tuntemattomalta ihailijalta? Ja... kortin kulmassa lukee "Matti". Ja piirretty sydän. Ja toinen sydän. Ja vähän tahraa.',
      'Sano Matille, että minä tiedän. Ja että hän on yhä 3 € velkaa. Mutta kyllä, kyllä minä tulen katsomaan, kun on rauhallisempaa.',
      'Kiitos. Ota tästä pullo. Ja varo hautausmaan kukkia, ne ovat Tauno-vainajan.',
    ], after() { g.q.kukat = 3; g.give('pullo'); } };
  });

  // ---- Journal and arrow ----------------------------------------------------
  function open(g) {
    const q = g.q, out = [];
    if (q.hammas === 1) out.push('Sepi: etsi hänen kultahampaansa kylältä.');
    if (q.hammas === 2) out.push('Sepi: vie kultahammas hänelle (Wanha Koira).');
    if (q.murha === 1) out.push('Taisto: selvitä, kuka puri haukea (todistajia ' + witnessCount(g) + '/2: Tuula, Mauno, Aaro).');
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
    if (q.murha === 1) return at('Kysele todistajia (Järvikalamuseo, Wanha Koira, poliisi)', door('kalamuseo'));
    if (q.kukat === 1) { const p = g.pickups.find((x) => x.type === 'kukat'); if (p && p.alive) return at('Poimi kukkia kylältä', p); }
    if (q.kukat === 2) return at('Vie kukat Pirkolle (Wanha Koira)', door('koira'));
    if (q.kukat === 3) return at('Kerro Matille (Wanha Koira)', npc('matti'));
    return null;
  }

  return { open, objective, witnessCount };
})();
