/** Elektro-SUV : welche SUV haben mindestens so viel Kofferraum, im Budget ? */
import type { MiniSpec } from '../mini-types';
import { auswahl } from '../engine/ea';
import { T, X, num, fBudget, MEME, type L } from './_kit';
import { zeile, anzahl, keins, NOTE, seite } from './_liste';
export default (l: L): MiniSpec => ({
  title: T(l, 'Welcher Elektro-SUV hat genug Kofferraum?', 'Which electric SUV has enough boot space?'),
  cta: T(l, 'Reichweite im Winter', 'Range in winter'),
  exemple: T(l, 'Beispiel: mindestens 400 Liter, Budget 35.000 €', 'Example: at least 400 litres, budget €35,000'),
  memeEnsuite: MEME, lignesLibres: 'Liste de modèles : coffre et prix du modèle, pas un montant payé.',
  ensuite: { texte: T(l, 'Herstellerangaben zum Kofferraum sind nicht immer gleich gemessen: nehmen Sie zur Probefahrt Ihren Kinderwagen oder Koffer mit.', 'Makers do not all measure boot space the same way: take your pram or suitcase to the test drive.') },
  inputs: [{ id: 'kofferraum', label: T(l, 'Kofferraum mindestens', 'Boot space at least'), def: X.kofferraum, unit: 'l', max: 2000, remember: 'eal-kofferraum' }, fBudget(l)],
  run: (v) => {
    const liste = auswahl({ budget: v.budget, minKofferraum: v.kofferraum, segment: 'suv' });
    if (!liste.length) return { head: [T(l, 'Passende SUV', 'Matching SUVs'), anzahl(0, l)], rows: [], alert: keins(l) };
    return { head: [T(l, 'Passende SUV', 'Matching SUVs'), anzahl(liste.length, l)], reponse: T(l, `Günstigster: ${zeile(liste[0], l)[0]}`, `Cheapest: ${zeile(liste[0], l)[0]}`),
      rows: liste.slice(0, 4).map((m) => [`${m.marke} ${m.name} (${num(m.kofferraum ?? 0, l)} l)`, zeile(m, l)[1]] as [string, string]), go: seite(liste[0], l),
      note: `${T(l, 'Kofferraum: Herstellerangabe bei aufrechter Rückbank. ', 'Boot: maker’s figure with the rear seats up. ')}${NOTE(l)}` };
  },
});
