/** Startseite : welche Modelle passen zu Budget, Mindestreichweite und Karosserie ? */
import type { MiniSpec } from '../mini-types';
import { auswahl, PRAEMIE, nachPraemie } from '../engine/ea';
import type { Modell } from '../engine/params';
import type { Segment } from '../engine/params';
import { T, X, fBudget, num, eur, MEME, type L } from './_kit';
import { zeile, anzahl, keins, NOTE, seite } from './_liste';
const SEG: Array<Segment[] | undefined> = [undefined, ['klein'], ['kompakt', 'limousine'], ['suv']];
export default (l: L): MiniSpec => ({
  title: T(l, 'Welche Elektroautos passen zu Ihnen?', 'Which electric cars fit you?'),
  cta: T(l, 'Günstige Elektroautos mit Prämie', 'Cheap electric cars with the grant'),
  exemple: T(l, 'Beispiel: Budget 35.000 €, mindestens 350 km WLTP', 'Example: budget €35,000, at least 350 km WLTP'),
  memeEnsuite: MEME, lignesLibres: 'Liste de modèles : chaque ligne porte le prix et l’autonomie du modèle, pas un montant payé.',
  ensuite: { texte: T(l, 'Öffnen Sie das Modell, das Sie interessiert: Steckbrief, Foto und Reichweite im Alltag.', 'Open the model you like: key data, photo and real-world range.') },
  inputs: [fBudget(l),
    { id: 'minwltp', label: T(l, 'Mindestreichweite (WLTP)', 'Minimum range (WLTP)'), def: X.minwltp, unit: 'km', max: 1500, remember: 'eal-minwltp', help: T(l, 'WLTP = Prospektwert des Herstellers. Im Winter bleiben rund drei Viertel, auf kurzen Fahrten bei Frost gut die Hälfte.', 'WLTP = the maker’s brochure figure. In winter about three quarters remain, on short trips in frost just over half.') },
    { id: 'karosserie', label: T(l, 'Bauform', 'Body type'), def: X.karosserie, liste: true, options: [{ value: '0', label: T(l, 'Alle', 'All') }, { value: '1', label: T(l, 'Kleinwagen', 'Small car') }, { value: '2', label: T(l, 'Kompakt und Limousine', 'Hatchback and saloon') }, { value: '3', label: 'SUV' }] }],
  run: (v) => {
    const liste: Modell[] = auswahl({ budget: v.budget, minWltp: v.minwltp, segment: SEG[Math.round(v.karosserie)] });
    if (!liste.length) {
      // Nie ein leeres Ergebnis (§17.2) : die zwei nächsten Auswege zeigen, mehr Budget oder weniger Reichweite.
      const seg = SEG[Math.round(v.karosserie)];
      const mitReichweite = auswahl({ minWltp: v.minwltp, segment: seg })[0];
      const imBudget = auswahl({ budget: v.budget, segment: seg }).sort((a, b) => b.wltp - a.wltp)[0];
      const rows: Array<[string, string]> = [];
      if (mitReichweite) rows.push([T(l, `Günstigstes mit ${num(v.minwltp, l)} km: ${zeile(mitReichweite, l)[0]}`, `Cheapest with ${num(v.minwltp, l)} km: ${zeile(mitReichweite, l)[0]}`), zeile(mitReichweite, l)[1]]);
      if (imBudget) rows.push([T(l, `Weiteste Reichweite im Budget: ${zeile(imBudget, l)[0]}`, `Longest range within budget: ${zeile(imBudget, l)[0]}`), zeile(imBudget, l)[1]]);
      const mitPraemie = auswahl({ budget: v.budget + PRAEMIE.max, minWltp: v.minwltp, segment: seg });
      if (mitPraemie.length) rows.push([T(l, `Mit voller E-Auto-Prämie (${eur(PRAEMIE.max, l)}, falls Ihr Haushalt sie bekommt) im Budget: ${anzahl(mitPraemie.length, l)}, die günstigsten`, `With the full EV grant (${eur(PRAEMIE.max, l)}, if your household qualifies) within budget: ${anzahl(mitPraemie.length, l)}, cheapest first`), mitPraemie.slice(0, 3).map((m) => `${m.marke} ${m.name} ${eur(nachPraemie(m.preis, PRAEMIE.max), l)}`).join(' · ')]);
      return { head: [T(l, 'Passende Modelle zum Listenpreis', 'Matching models at list price'), anzahl(0, l)], rows, alert: keins(l),
        reponse: mitReichweite ? T(l, `Knapp daneben: ${mitReichweite.marke} ${mitReichweite.name} ab ${eur(mitReichweite.preis, l)}`, `Just outside: ${mitReichweite.marke} ${mitReichweite.name} from ${eur(mitReichweite.preis, l)}`) : undefined, go: mitReichweite ? seite(mitReichweite, l) : imBudget ? seite(imBudget, l) : undefined, note: NOTE(l) };
    }
    return { head: [T(l, 'Passende Modelle', 'Matching models'), anzahl(liste.length, l)], reponse: T(l, `Günstigstes passendes Modell: ${zeile(liste[0], l)[0]}`, `Cheapest match: ${zeile(liste[0], l)[0]}`),
      rows: liste.slice(0, 4).map((m) => zeile(m, l)), go: seite(liste[0], l),
      note: `${liste.length > 4 ? T(l, `Die vier günstigsten von ${num(liste.length, l)} passenden Modellen. `, `The four cheapest of ${num(liste.length, l)} matching models. `) : ''}${NOTE(l)}` };
  },
});
