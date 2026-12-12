/** Kosten : E-Auto gegen Benziner im Jahr, mit Strom, Sprit, Kfz-Steuer und THG-Prämie. */
import type { MiniSpec } from '../mini-types';
import { displayDate } from '../format';
import { P } from '../engine/params';
import { modell, name, mixPreis, stromJe100, benzinJe100, kfzVerbrenner, PREIS } from '../engine/ea';
import { T, X, eur, num, km, fModell, fKm, fZuhause, fBenzin, fStrom, type L } from './_kit';
export default (l: L): MiniSpec => ({
  title: T(l, 'Elektroauto oder Benziner: was kostet es Sie im Jahr?', 'Electric or petrol: what does it cost you a year?'),
  cta: T(l, 'Wallbox: lohnt sie sich?', 'Wallbox: is it worth it?'),
  exemple: P.exemple.description[l],
  memeEnsuite: 'Que l’électrique coûte moins ou plus, l’étape suivante est la même : regarder le prix d’achat du modèle.',
  ensuite: { texte: T(l, 'Der größte Posten bleibt der Kaufpreis: Vergleichen Sie die Listenpreise der Modelle.', 'The largest item is still the purchase price: compare the models’ list prices.'), lien: T(l, ['Alle Modelle mit Preis', '/de/'], ['All models with prices', '/en/']) as [string, string] },
  inputs: [fModell(l), fKm(l), fBenzin(l), fZuhause(l),
    { id: 'ccm', label: T(l, 'Hubraum des Benziners', 'Engine size of the petrol car'), def: X.ccm, unit: 'cm³', max: 8000, avance: true, help: T(l, 'Fahrzeugschein, Feld P.1', 'Registration certificate, field P.1') },
    { id: 'co2', label: T(l, 'CO₂-Ausstoß des Benziners (WLTP)', 'CO₂ emissions of the petrol car (WLTP)'), def: X.co2, unit: 'g/km', max: 600, avance: true, help: T(l, 'Fahrzeugschein, Feld V.7', 'Registration certificate, field V.7') },
    fStrom(l)],
  run: (v) => {
    const m = modell(v.m);
    if (!m.verbrauch) return { head: ['', ''], rows: [], vide: true };
    const strom = (stromJe100(m.verbrauch, mixPreis(v.zuhause, v.strom / 100)) * v.km) / 100;
    const benzin = (benzinJe100(v.benzin) * v.km) / 100;
    const steuer = kfzVerbrenner(v.ccm, v.co2, false);
    const thg = P.thg.markt_ohne_bonus_ab_eur;
    const d = Math.round(benzin + steuer + thg - strom);
    const reponse = d === 0 ? T(l, 'Beide kosten im Jahr gleich viel', 'Both cost the same a year')
      : d > 0 ? T(l, `Elektro: ${eur(d, l)} weniger im Jahr`, `Electric: ${eur(d, l)} less a year`)
      : T(l, `Elektro: ${eur(-d, l)} mehr im Jahr`, `Electric: ${eur(-d, l)} more a year`);
    return { reponse,
      head: [T(l, `Strom im Jahr, ${name(m)}`, `Electricity a year, ${name(m)}`), eur(strom, l)],
      rows: [
        [T(l, `Benzin für dieselben ${km(v.km, l)}`, `Petrol for the same ${km(v.km, l)}`), eur(benzin, l)],
        [T(l, 'Kfz-Steuer des Benziners (E-Auto: 0 €)', 'Vehicle tax of the petrol car (electric: €0)'), eur(steuer, l)],
        [T(l, 'THG-Prämie, die das E-Auto bringt (mindestens)', 'GHG quota payout the electric car brings (at least)'), eur(thg, l)],
      ],
      alert: T(l, 'Nur laufende Kosten: Kaufpreis, Versicherung und Wartung sind nicht enthalten.', 'Running costs only: purchase price, insurance and servicing are not included.'),
      details: [
        [T(l, 'Mittlerer Strompreis bei Ihrem Lademix', 'Average electricity price at your charging mix'), `${eur(mixPreis(v.zuhause, v.strom / 100), l, 2)}/kWh`],
        [T(l, 'Benzin E10 je Liter', 'E10 petrol per litre'), eur(PREIS.benzin, l, 2)],
        [T(l, 'Kfz-Steuer: Hubraum und CO₂ über 95 g/km', 'Vehicle tax: engine size and CO₂ above 95 g/km'), `${num(v.ccm, l)} cm³ · ${num(v.co2, l)} g/km`],
      ],
      note: T(l, `Strom: ${P.preise.quelle_strom.de}. Benzin: ${P.preise.quelle_benzin.de}. THG-Prämie: Marktpreis ohne Bonus laut Finanztip, Stand ${displayDate(P.thg.markt_stand, 'de-DE')}. Elektroautos zahlen bis zu zehn Jahre keine Kfz-Steuer.`, `Electricity: ${P.preise.quelle_strom.en}. Petrol: ${P.preise.quelle_benzin.en}. GHG quota: market price without bonus according to Finanztip, as of ${displayDate(P.thg.markt_stand, 'en-GB')}. Electric cars pay no vehicle tax for up to ten years.`),
      sources: T(l, 'Kfz-Steuer des Benziners: § 9 Abs. 1 Nr. 2 KraftStG; Befreiung der Elektroautos: § 3d KraftStG.', 'Petrol car tax: section 9(1) no. 2 of the Vehicle Tax Act (KraftStG); exemption of electric cars: section 3d KraftStG.') };
  },
});
