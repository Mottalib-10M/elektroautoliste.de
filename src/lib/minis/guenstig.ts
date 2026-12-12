/** Günstige Elektroautos : welche Modelle bleiben mit einer angenommenen Prämie unter dem Budget ? */
import type { MiniSpec } from '../mini-types';
import { auswahl, nachPraemie, PRAEMIE, MODELLE } from '../engine/ea';
import { T, X, eur, num, fBudget, MEME, type L } from './_kit';
import { anzahl, keins, NOTE, seite, links, vier } from './_liste';
import { P } from '../engine/params';
// Spanne ohne Kinder : erste Spalte der Tabelle (Einkommensstufen × Kinderzahl) der Richtlinie.
const OHNE = [Math.min(...P.praemie.bev.map((z) => z[0])), Math.max(...P.praemie.bev.map((z) => z[0]))];
const STUFEN = [0, ...Array.from(new Set(P.praemie.bev.flat())).sort((a, b) => a - b)];
export default (l: L): MiniSpec => ({
  title: T(l, 'Welche Elektroautos passen mit Prämie in mein Budget?', 'Which electric cars fit my budget with the grant?'),
  cta: T(l, 'Kleine Elektroautos', 'Small electric cars'),
  exemple: T(l, 'Beispiel: 35.000 € Budget, ohne Prämie gerechnet', 'Example: €35,000 budget, counted without the grant'),
  memeEnsuite: MEME, lignesLibres: 'Liste de modèles : prix avant et après la prime choisie, pas un montant payé.',
  ensuite: { texte: T(l, 'Ob und wie viel Prämie Ihr Haushalt bekommt, entscheidet das BAFA nach dem Einkommen: prüfen Sie es vor dem Kauf.', 'Whether and how much grant your household gets is decided by BAFA on income: check before you buy.') },
  inputs: [fBudget(l),
    { id: 'praemie', label: T(l, 'Prämie, mit der Sie rechnen', 'Grant you expect'), def: X.praemie, liste: true, options: STUFEN.map((s) => ({ value: String(s), label: s === 0 ? T(l, 'Keine Prämie', 'No grant') : eur(s, l) })), help: T(l, `Ohne Kinder ${eur(OHNE[0], l)} bis ${eur(OHNE[1], l)}, mit Kindern bis ${eur(PRAEMIE.max, l)}; je niedriger das zu versteuernde Haushaltseinkommen, desto mehr. Über ${eur(P.praemie.obergrenze_basis, l)} (mit Kindern mehr): keine Prämie. Unsicher? Wählen Sie ${eur(PRAEMIE.min, l)}, den Mindestbetrag.`, `Without children ${eur(OHNE[0], l)} to ${eur(OHNE[1], l)}, with children up to ${eur(PRAEMIE.max, l)}; the lower the household’s taxable income, the more. Above ${eur(P.praemie.obergrenze_basis, l)} (more with children): no grant. Not sure? Pick ${eur(PRAEMIE.min, l)}, the minimum.`) }],
  run: (v) => {
    const liste = auswahl({ budget: v.budget + v.praemie });
    if (!liste.length) {
      const b = auswahl()[0]; // günstigstes Modell der Liste : der nächste Ausweg (§17.2, nie leer)
      return { head: [T(l, 'Passende Modelle', 'Matching models'), anzahl(0, l)], rows: b ? [[T(l, `Günstigstes der Liste: ${b.marke} ${b.name}`, `Cheapest on the list: ${b.marke} ${b.name}`), `${eur(b.preis, l)} → ${T(l, 'mit Höchstprämie', 'with the top grant')} ${eur(nachPraemie(b.preis, PRAEMIE.max), l)}`]] : [], alert: keins(l), go: b ? seite(b, l) : undefined, note: NOTE(l), liens: b ? links([b], l) : undefined };
    }
    return { head: [T(l, 'Passende Modelle', 'Matching models'), anzahl(liste.length, l)],
      reponse: T(l, `Ab ${eur(nachPraemie(liste[0].preis, v.praemie), l)}: ${liste[0].marke} ${liste[0].name}`, `From ${eur(nachPraemie(liste[0].preis, v.praemie), l)}: ${liste[0].marke} ${liste[0].name}`),
      rows: liste.slice(0, 4).map((m) => [`${m.marke} ${m.name} · ${num(m.wltp, l)} km WLTP`, v.praemie > 0 ? `${eur(m.preis, l)} → ${eur(nachPraemie(m.preis, v.praemie), l)}` : eur(m.preis, l)] as [string, string]),
      go: seite(liste[0], l), liens: links(liste.slice(0, 4), l),
      note: `${vier(liste.length, l)}${T(l, `Geprüft: ${MODELLE.length} meistzugelassene Elektroautos. `, `Checked: the ${MODELLE.length} most registered electric cars. `)}${NOTE(l)}` };
  },
});
