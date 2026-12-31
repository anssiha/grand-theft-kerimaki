'use strict';

// The phone (key P / 📱): voicemail from Kimmo that changes with how far the
// search has got, plus a couple of other numbers. It is picked up in the flat
// (or handed over at the door if you forget it).
GTK.phone = (function () {
  const C = GTK.clues;

  function kimmoLines(g) {
    const n = (g.q.calls = (g.q.calls || 0) + 1);
    if (C.knowsKimmo(g)) {
      return ['Soitat Kimmolle. Puhelin hälyttää kaukaa, veden päältä.', 'Joku vastaa: "Mmh... hauki... ei, mie en... zzz." Taustalla loiskuu ja joku kuorsaa.', 'Tiedät, missä hän on. Laiturille, museon taakse.'];
    }
    const lead = C.nextLead(g);
    const hint = lead ? 'Vastaajan jälkeen muistat: ' + lead.text + '.' : 'Muuta et muista. Puhu kyläläisille uudestaan.';
    const mails = [
      'Vastaaja: "Moi, tässä Kimmo. En ole tavoitettavissa. Tai olen, mutta en vastaa. Jätä viesti. Tai älä, mie en kuuntele niitä." Piip.',
      'Vastaaja: "Tässä Kimmo. Jos soitat, koska olen kadonnut: en oo. Olen vain ajoittain muualla." Taustalla loiskahdus. Piip.',
      'Vastaaja: "Kimmo tässä. Älä soita Pokkarille. Se on neuvo. Ei käsky." Piip.',
      'Puhelin soi pitkään. Joku vastaa, hengittää ja sulkee. Hengityksessä oli kalaa.',
    ];
    return [mails[Math.min(n - 1, mails.length - 1) % mails.length], hint];
  }

  function open(g) {
    if (!g.flags.phone) { g.toast('Sulla ei ole puhelinta. Katso kämpästä.', 2.5); return; }
    g.openMenu({
      title: 'Puhelin (akku 4 %)',
      options: [{ label: 'Soita Kimmolle' }, { label: 'Soita Maunolle (poliisi)' }, { label: 'Soita Reijolle' }, { label: 'Soita Pokkarille', note: 'huono idea' }, { label: 'Lue Puruvesi', note: 'päivän lehti' }, { label: 'Radio Kerimäki', note: 'kuuntele uutiset' }, { label: 'Sulje' }],
      onPick(i) {
        if (i === 0) g.openDialog('Puhelin', kimmoLines(g));
        else if (i === 1) g.openDialog('Puhelin', [g.heat > 0 ? 'Mauno: "Etsintäkuulutus on voimassa. Jari on jo liikkeellä. En mie kertonu sulle mitään."' : 'Mauno: "Ei oo ilmotuksia. Jari on tauolla. Jari on aina tauolla."']);
        else if (i === 2) g.openDialog('Puhelin', ['Reijo: "Mie oon saunassa. Täälä ei oo kenttää. Soita sitte ku ei oo." Tut tut tut.']);
        else if (i === 4) GTK.news.read(g);
        else if (i === 5) {
          const r = GTK.news.nextBulletin(g);
          g.radioMsg = r ? r.text : 'Radio Kerimäki: hiljaisuutta. Se on ohjelma.'; g.radioUntil = g.clock + 10; g.radioN = (g.radioN || 0) + 1; if (r) g.flags.radioSeen[r.id] = true;
        }
        else if (i === 3) g.openDialog('Puhelin', ['Pokkari: "KUKA SIELLÄ." ...', 'Lopetat puhelun. Käsi tärisee. Pokkari soittaa takaisin. Et vastaa.'], () => { g.toast('Pokkari tietää nyt numerosi.', 2.5); });
      },
    });
  }

  return { open, kimmoLines };
})();
