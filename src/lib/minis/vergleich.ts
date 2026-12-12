/** Vergleich : zwei oder drei Modelle (von der Seite vorgegeben) nebeneinander, Preis, Reichweite und Strom im Jahr. */
import type { MiniSpec } from '../mini-types';
import { modell, name, alltagsReichweite, stromJe100, mixPreis } from '../engine/ea';
import { T, X, eur, km, fKm, fZuhause, fModell, type L } from './_kit';
export default (l: L): MiniSpec => ({
  title: T(l, 'Die Modelle im direkten Vergleich, für Ihre Kilometer', 'The models side by side, for your mileage'),
  cta: T(l, 'Alle Modelle mit Foto', 'All models with photos'),
  exemple: P_EX(l),
  memeEnsuite: 'Comparaison chiffrée sans verdict : l’étape suivante (ouvrir la fiche) vaut pour toute réponse.', lignesLibres: 'Une ligne par modèle : prix, autonomie, électricité par an.',
  ensuite: { texte: T(l, 'Öffnen Sie die Modellseite für Steckbrief, Foto und Quellen.', 'Open the model page for key data, photo and sources.') },
  inputs: [{ ...fModell(l), id: 'a', label: T(l, 'Modell 1', 'Model 1') }, { ...fModell(l), id: 'b', label: T(l, 'Modell 2', 'Model 2'), remember: undefined }, { ...fModell(l), id: 'c', label: T(l, 'Modell 3', 'Model 3'), remember: undefined }, fKm(l), fZuhause(l, true)],
  run: (v) => {
    const ms = [v.a, v.b, v.c].map((r) => modell(r)).filter((m, i, a) => a.findIndex((z) => z.id === m.id) === i);
    const preis = mixPreis(v.zuhause);
    const jahr = (m: (typeof ms)[number]) => (m.verbrauch ? (stromJe100(m.verbrauch, preis) * v.km) / 100 : NaN);
    const billig = [...ms].sort((a, b) => a.preis - b.preis)[0];
    return { head: [T(l, 'Günstigster Listenpreis', 'Lowest list price'), `${name(billig)}, ${eur(billig.preis, l)}`],
      rows: ms.map((m) => [name(m), `${eur(m.preis, l)} · ${km(m.wltp, l)} WLTP · ${T(l, 'Winter', 'winter')} ${km(Math.round(alltagsReichweite(m.wltp, 'winter') / 5) * 5, l)}${Number.isFinite(jahr(m)) ? ` · ${T(l, 'Strom', 'electricity')} ${eur(jahr(m), l)}/${T(l, 'Jahr', 'yr')}` : ''}`] as [string, string]),
      note: T(l, 'Preise: Einstiegsversion laut Preisliste oder Website des Herstellers (Tesla: ADAC), ohne Prämie. Winter: Abschlag für etwa 0 °C (ADAC).', 'Prices: entry version from the maker’s price list or website (Tesla: ADAC), without the grant. Winter: deduction for about 0 °C (ADAC).') };
  },
});
function P_EX(l: L) { return T(l, `Beispiel: ${X.km.toLocaleString('de-DE')} km im Jahr, 70 % zu Hause geladen`, `Example: ${X.km.toLocaleString('en')} km a year, 70% charged at home`); }
