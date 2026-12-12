/** Kleinwagen : welche Modelle sind höchstens so lang wie Ihr Stellplatz erlaubt ? */
import type { MiniSpec } from '../mini-types';
import { auswahl, MODELLE } from '../engine/ea';
import { T, X, num, fBudget, MEME, type L } from './_kit';
import { zeile, anzahl, keins, NOTE, seite } from './_liste';
export default (l: L): MiniSpec => ({
  title: T(l, 'Welche kleinen Elektroautos passen auf meinen Stellplatz?', 'Which small electric cars fit my parking space?'),
  cta: T(l, 'Günstige Elektroautos', 'Cheap electric cars'),
  exemple: T(l, 'Beispiel: höchstens 4,20 m lang, Budget 35.000 €', 'Example: at most 4.20 m long, budget €35,000'),
  memeEnsuite: MEME, lignesLibres: 'Liste de modèles : longueur et prix du modèle, pas un montant payé.',
  ensuite: { texte: T(l, 'Messen Sie Ihren Stellplatz oder Ihre Garage nach und lassen Sie vorn und hinten je 30 cm Luft.', 'Measure your space or garage and leave 30 cm at each end.') },
  inputs: [{ id: 'laenge', label: T(l, 'Höchstens so lang', 'At most this long'), def: X.laenge, unit: 'cm', max: 600, remember: 'eal-laenge' }, fBudget(l)],
  run: (v) => {
    const liste = auswahl({ budget: v.budget, maxLaenge: v.laenge * 10 });
    if (!liste.length) return { head: [T(l, 'Passende Modelle', 'Matching models'), anzahl(0, l)], rows: [], alert: keins(l) };
    return { head: [T(l, 'Passende Modelle', 'Matching models'), anzahl(liste.length, l)], reponse: T(l, `Günstigstes: ${zeile(liste[0], l)[0]}`, `Cheapest: ${zeile(liste[0], l)[0]}`),
      rows: liste.slice(0, 4).map((m) => [`${m.marke} ${m.name} (${num((m.laenge ?? 0) / 1000, l, 2)} m)`, zeile(m, l)[1]] as [string, string]), go: seite(liste[0], l),
      note: `${T(l, `Länge laut Hersteller; Modelle ohne veröffentlichte Länge fehlen. Geprüft: ${MODELLE.length} Modelle. `, `Length as published by the maker; models without a published length are left out. Checked: ${MODELLE.length} models. `)}${NOTE(l)}` };
  },
});
