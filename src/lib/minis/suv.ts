/** Elektro-SUV : welche SUV haben mindestens so viel Kofferraum, im Budget ? */
import type { MiniSpec } from '../mini-types';
import type { Modell } from '../engine/params';
import { auswahl } from '../engine/ea';
import { T, X, num, fBudget, MEME, type L } from './_kit';
import { zeile, anzahl, keins, NOTE, seite, links, vier } from './_liste';
export default (l: L): MiniSpec => ({
  title: T(l, 'Welcher Elektro-SUV hat genug Kofferraum?', 'Which electric SUV has enough boot space?'),
  cta: T(l, 'Reichweite im Winter', 'Range in winter'),
  exemple: T(l, 'Beispiel: mindestens 400 Liter, Budget 35.000 €', 'Example: at least 400 litres, budget €35,000'),
  memeEnsuite: MEME, lignesLibres: 'Liste de modèles : coffre et prix du modèle, pas un montant payé.',
  ensuite: { texte: T(l, 'Herstellerangaben zum Kofferraum sind nicht immer gleich gemessen: nehmen Sie zur Probefahrt Ihren Kinderwagen oder Koffer mit.', 'Makers do not all measure boot space the same way: take your pram or suitcase to the test drive.') },
  inputs: [{ id: 'kofferraum', label: T(l, 'Kofferraum mindestens', 'Boot space at least'), def: X.kofferraum, unit: 'l', max: 2000, remember: 'eal-kofferraum' }, fBudget(l)],
  run: (v) => {
    const liste = auswahl({ budget: v.budget, minKofferraum: v.kofferraum, segment: 'suv' });
    if (!liste.length) {
      const gross = auswahl({ minKofferraum: v.kofferraum, segment: 'suv' })[0];
      const imBudget = auswahl({ budget: v.budget, segment: 'suv' }).sort((a, b) => (b.kofferraum ?? 0) - (a.kofferraum ?? 0))[0];
      const rows: Array<[string, string]> = [];
      if (gross) rows.push([T(l, `Günstigster mit ${num(v.kofferraum, l)} l: ${gross.marke} ${gross.name}`, `Cheapest with ${num(v.kofferraum, l)} l: ${gross.marke} ${gross.name}`), zeile(gross, l)[1]]);
      if (imBudget) rows.push([T(l, `Größter Kofferraum im Budget: ${imBudget.marke} ${imBudget.name} (${num(imBudget.kofferraum ?? 0, l)} l)`, `Biggest boot within budget: ${imBudget.marke} ${imBudget.name} (${num(imBudget.kofferraum ?? 0, l)} l)`), zeile(imBudget, l)[1]]);
      return { head: [T(l, 'Passende SUV', 'Matching SUVs'), anzahl(0, l)], rows, alert: keins(l), liens: links([gross, imBudget].filter((m): m is Modell => !!m), l), go: gross ? seite(gross, l) : imBudget ? seite(imBudget, l) : undefined, note: NOTE(l) };
    }
    return { head: [T(l, 'Passende SUV', 'Matching SUVs'), anzahl(liste.length, l)], reponse: T(l, `Günstigster: ${zeile(liste[0], l)[0]}`, `Cheapest: ${zeile(liste[0], l)[0]}`),
      rows: liste.slice(0, 4).map((m) => [`${m.marke} ${m.name} (${num(m.kofferraum ?? 0, l)} l)`, zeile(m, l)[1]] as [string, string]), go: seite(liste[0], l), liens: links(liste.slice(0, 4), l),
      note: `${vier(liste.length, l)}${T(l, 'Kofferraum: Herstellerangabe bei aufrechter Rückbank. ', 'Boot: maker’s figure with the rear seats up. ')}${NOTE(l)}` };
  },
});
