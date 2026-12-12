/** Ladekosten : was kosten 100 km und eine Ladung zu Hause, an AC- und an DC-Säulen ? */
import type { MiniSpec } from '../mini-types';
import { P } from '../engine/params';
import { modell, name, alltagsVerbrauch, ladung1080, PREIS } from '../engine/ea';
import { T, X, eur, fModell, fStrom, MEME, type L } from './_kit';
export default (l: L): MiniSpec => ({
  title: T(l, 'Was kostet das Laden je 100 km?', 'What does charging cost per 100 km?'),
  cta: T(l, 'Wallbox: Kosten und Ersparnis', 'Wallbox: cost and savings'),
  exemple: T(l, 'Beispiel: meistzugelassenes Modell, BDEW-Durchschnittspreis zu Hause', 'Example: most registered model, BDEW average home price'),
  memeEnsuite: MEME,
  ensuite: { texte: T(l, 'Laden Sie oft unterwegs? Ein Tarif mit App kostet meist weniger als der Ad-hoc-Preis an der Säule.', 'Do you often charge on the road? A tariff with an app usually costs less than paying ad hoc at the charger.') },
  inputs: [fModell(l), { ...fStrom(l), avance: false },
    { id: 'dc', label: T(l, 'Preis an der Schnellladesäule', 'Price at the fast charger'), def: Math.round(PREIS.dc * 100), unit: 'ct/kWh', max: 200, avance: true, help: T(l, 'Ad-hoc-Preis ohne Vertrag; mit App oft günstiger.', 'Pay-as-you-go price without contract; often cheaper with an app.') }],
  run: (v) => {
    const m = modell(v.m);
    if (!m.verbrauch) return { head: ['', ''], rows: [], vide: true };
    const c = alltagsVerbrauch(m.verbrauch, 'mild');
    const rows: Array<[string, string]> = [[T(l, 'An der AC-Säule (Ad-hoc)', 'At an AC charger (ad hoc)'), eur((c * PREIS.ac), l, 2)], [T(l, 'An der Schnellladesäule (DC)', 'At a fast charger (DC)'), eur((c * v.dc) / 100, l, 2)]];
    if (m.akku) rows.push([T(l, 'Ladung 10 → 80 % zu Hause / an DC', 'Charge 10 → 80% at home / at DC'), `${eur(ladung1080(m.akku, v.strom / 100), l)} / ${eur(ladung1080(m.akku, v.dc / 100), l)}`]);
    return { head: [T(l, `100 km zu Hause geladen, ${name(m)}`, `100 km charged at home, ${name(m)}`), eur((c * v.strom) / 100, l, 2)], rows,
      note: T(l, `Verbrauch: WLTP-Wert der Einstiegsversion. Zu Hause: ${P.preise.quelle_strom.de}. Unterwegs: ${P.preise.quelle_laden.de}. Ladeverluste sind im WLTP-Verbrauch enthalten.`, `Consumption: WLTP figure of the entry version. Home: ${P.preise.quelle_strom.en}. On the road: ${P.preise.quelle_laden.en}. Charging losses are included in the WLTP consumption.`) };
  },
});
