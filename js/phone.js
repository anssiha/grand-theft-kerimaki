'use strict';

// The phone (key P / 📱): voicemail from Rami that changes with how far the
// search has got, plus a couple of other numbers. It is picked up in the flat
// (or handed over at the door if you forget it).
GTK.phone = (function () {
  const C = GTK.clues;

  function ramiLines(g) {
    const n = (g.q.calls = (g.q.calls || 0) + 1);
    if (C.knowsRami(g)) {
      return ['Soitat Ramille. Puhelin soi kaukaa, veden päältä.', 'Joku vastaa: "Haloo? ...SIE? Tule hakemaan miut!" Taustalla loiskuu.', 'Tiedät, missä hän on. Laiturille, Puruvedentien päähän. Sieltä vene lähtee.'];
    }
    const lead = C.nextLead(g);
    const hint = lead ? 'Vastaajan jälkeen muistat: ' + lead.text + '.' : 'Muuta et muista. Puhu kyläläisille uudestaan.';
    const mails = [
      'Vastaaja: "Moi, tässä Rami, suntio. En ole tavoitettavissa. Jätä viesti. Tai tule kirkolle. Se on aina auki. Mie en." Piip.',
      'Vastaaja: "Tässä Rami. Jos soitat, koska olen kadonnut: en oo. Olen vain ajoittain muualla." Taustalla loiskahdus. Piip.',
      'Vastaaja: "Rami tässä. Älä soita Pokkarille. Se on neuvo. Ei käsky." Piip.',
      'Puhelin soi pitkään. Joku vastaa, hengittää ja sulkee. Hengityksessä oli kalaa.',
    ];
    return [mails[Math.min(n - 1, mails.length - 1) % mails.length], hint];
  }

  // ---- Taxi: a ride home to bed when you are far gone ---------------------------
  const BED = { x: 190, y: 190 };
  function callTaxi(g) {
    if (g.scene !== 'out') { g.openDialog('Taksi', ['Taksikeskus: "Missä sie oot?" Sie oot sisällä. "Tule ulos. Taksi ei aja pubin läpi."']); return; }
    if (g.promille < 1.5) { g.openDialog('Taksi', ['Taksikeskus: "Taksi? Ootko sie selvä? Sie kuulostat selvältä. Kävele. Se on ilmasta."']); return; }
    const p = g.promille;
    const ride = [
      'Taksikeskus: "Taksi tulee." Se tulee neljässä minuutissa. Tai kolmessa. Sie et oo varma, ku katu liikkuu.',
      { who: 'Taksi-Eero', text: p > 2.5 ? 'Oho. Sie oot kunnossa. Tai sitte et. Minne? ...Ei, älä vastaa. Mie tiiän. Pukukopille. Niin ku eilenki.' : 'Päivää. Sie näytät siltä, että tarttet sängyn. Mihinkä?' },
      { who: 'Taksi-Eero', text: GTK.util.pick(['Pysy tuolla takapenkillä. Älä nojaa ikkunaan. Ikkuna ei oo siun ystävä.', 'Miulla on ämpäri takakontissa. Tiedät varmaan miks.', 'Kyyti maksetaan MobilePayllä. Heitä vaan. ...Ei tullu. Ei se mitään.']) },
      'Matka on lyhyt ja pehmeä. Kerimäki ohittaa ikkunan kuin sumuinen kalakuva.',
    ];
    g.openDialog('Taksi', ride, () => {
      g.min += 12;
      g.toast('Taksi-Eero: "MobilePay-heitto riittää." Ei tullu.', 3);
      g.changeScene('asunto', BED.x, BED.y);
      g.fade = 1;
      const s = GTK.dialogue.sleepSpot(g, 'Pukukopin laveri', ['Taksi-Eero kantaa sinut ovelle ja sanoo "hyvää yötä". Pukukoppi haisee samalta kuin ennenkin. Laveri odottaa.']);
      g.openDialog('Sinä', s.lines, s.after);
    });
  }

  function open(g) {
    if (!g.flags.phone) { g.toast('Sinulla ei ole puhelinta. Katso pukukopista.', 2.5); return; }
    g.openMenu({
      title: 'Puhelin (akku 4 %)',
      options: [{ label: 'Soita Ramille' }, { label: 'Soita Maunolle (poliisi)' }, { label: 'Soita Reijolle' }, { label: 'Soita Pokkarille', note: 'huono idea' }, { label: 'Lue Puruvesi', note: 'päivän lehti' }, { label: 'Radio Kerimäki', note: 'kuuntele uutiset' }, { label: 'Tilaa taksi', note: 'MobilePay' }, { label: 'Sulje' }],
      onPick(i) {
        if (i === 0) g.openDialog('Puhelin', ramiLines(g));
        else if (i === 1) g.openDialog('Puhelin', [g.heat > 0 ? 'Mauno: "Etsintäkuulutus on voimassa. Jari on jo liikkeellä. En mie kertonu siulle mitään."' : 'Mauno: "Ei oo ilmotuksia. Jari on tauolla. Jari on aina tauolla."']);
        else if (i === 2) g.openDialog('Puhelin', ['Reijo: "Mie oon saunassa. Täällä ei oo kenttää. Soita sitte ku ei oo." Tut tut tut.']);
        else if (i === 4) GTK.news.read(g);
        else if (i === 6) callTaxi(g);
        else if (i === 5) {
          const r = GTK.news.nextBulletin(g);
          g.radioMsg = r ? r.text : 'Radio Kerimäki: hiljaisuutta. Se on ohjelma.'; g.radioUntil = g.clock + 10; g.radioN = (g.radioN || 0) + 1; if (r) g.flags.radioSeen[r.id] = true;
        }
        else if (i === 3) g.openDialog('Puhelin', ['Pokkari: "KUKA SIELLÄ." ...', 'Lopetat puhelun. Käsi tärisee. Pokkari soittaa takaisin. Et vastaa.'], () => { g.toast('Pokkari tietää nyt numerosi.', 2.5); });
      },
    });
  }

  return { open, ramiLines };
})();
