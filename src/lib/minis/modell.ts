/** Modellseite : Reichweite im Alltag und Stromkosten für genau dieses Modell (Modell von der Seite vorgegeben). */
import type { MiniSpec } from '../mini-types';
import { formatPercent } from '../format';
import { P } from '../engine/params';
import { modell, name, alltagsReichweite, alltagsVerbrauch, mixPreis, stromJe100, ladung1080, PREIS, abschlag, type Profil } from '../engine/ea';
import { T, X, eur, num, km, fModell, fKm, fZuhause, fStrom, MEME, type L } from './_kit';
const PROFILE: Profil[] = ['mild', 'winter', 'kurz'];
export default (l: L): MiniSpec => ({
  title: T(l, 'Wie weit komme ich, und was kostet der Strom?', 'How far will I get, and what does the electricity cost?'),
  cta: T(l, 'Ladekosten im Detail', 'Charging costs in detail'),
  exemple: (v) => T(l, `Beispiel für ${name(modell(v.m))}: 13.000 km im Jahr, 70 % zu Hause geladen`, `Example for the ${name(modell(v.m))}: 13,000 km a year, 70% charged at home`),
  memeEnsuite: MEME,
  ensuite: { texte: T(l, 'Vergleichen Sie mit einem Benziner: Strom, Sprit und Kfz-Steuer im Jahr.', 'Compare with a petrol car: electricity, fuel and vehicle tax a year.'), lien: T(l, ['Kosten E-Auto gegen Benziner', '/de/elektroauto-kosten/'], ['Costs: electric versus petrol', '/en/electric-car-running-costs/']) as [string, string] },
  inputs: [fModell(l),
    { id: 'profil', label: T(l, 'Wie fahren Sie?', 'How do you drive?'), def: X.profil, decisif: true, options: [{ value: '1', label: T(l, 'Mild, gemischt', 'Mild, mixed') }, { value: '2', label: T(l, 'Winter, um 0 °C', 'Winter, around 0 °C') }, { value: '3', label: T(l, 'Kurzstrecke bei −7 °C', 'Short trips at −7 °C') }] },
    fKm(l), fZuhause(l, true), fStrom(l)],
  run: (v) => {
    const m = modell(v.m), p = PROFILE[Math.round(v.profil) - 1] ?? 'mild';
    const r = alltagsReichweite(m.wltp, p);
    const preis = mixPreis(v.zuhause, v.strom / 100);
    const je100 = m.verbrauch ? alltagsVerbrauch(m.verbrauch, p) * preis : NaN;
    const rows: Array<[string, string]> = [];
    if (m.verbrauch) rows.push([T(l, 'Strom je 100 km bei Ihrem Lademix', 'Electricity per 100 km at your charging mix'), eur(je100, l, 2)], [T(l, `Strom im Jahr bei ${km(v.km, l)} (gemischt)`, `Electricity a year for ${km(v.km, l)} (mixed)`), eur((stromJe100(m.verbrauch, preis) * v.km) / 100, l)]);
    if (m.akku) rows.push([T(l, 'Eine Ladung von 10 auf 80 % zu Hause', 'One charge from 10 to 80% at home'), eur(ladung1080(m.akku, v.strom / 100), l)]);
    return {
      head: [T(l, `Reichweite im Alltag, ${name(m)}`, `Real-world range, ${name(m)}`), km(Math.round(r / 5) * 5, l)],
      rows,
      alert: m.verbrauch ? undefined : T(l, 'Der Hersteller nennt keinen WLTP-Verbrauch für diese Version: Stromkosten nicht berechnet.', 'The maker publishes no WLTP consumption for this version: electricity cost not calculated.'),
      details: [
        [T(l, 'WLTP-Reichweite der Einstiegsversion', 'WLTP range of the entry version'), km(m.wltp, l)],
        [T(l, 'Abschlag für dieses Fahrprofil', 'Deduction for this driving profile'), formatPercent(abschlag(p) / 100, 0, l)],
        [T(l, 'Mittlerer Strompreis bei Ihrem Lademix', 'Average electricity price at your charging mix'), `${eur(preis, l, 2)}/kWh`],
        [T(l, 'Öffentliches Laden AC / DC (Annahme)', 'Public charging AC / DC (assumption)'), `${eur(PREIS.ac, l, 2)} / ${eur(PREIS.dc, l, 2)}`],
      ],
      note: T(l, `Abschläge auf WLTP: ${P.reichweite.quelle.de}. Strompreis zu Hause: ${P.preise.quelle_strom.de}. Ladesäulen: ${P.preise.quelle_laden.de}.`, `Deductions from WLTP: ${P.reichweite.quelle.en}. Home electricity price: ${P.preise.quelle_strom.en}. Public chargers: ${P.preise.quelle_laden.en}.`),
    };
  },
});
