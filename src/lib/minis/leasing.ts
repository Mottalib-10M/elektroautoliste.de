/** Leasing : Leasingfaktor und Gesamtkosten eines Angebots. */
import type { MiniSpec } from '../mini-types';
import { leasing } from '../engine/ea';
import { T, X, eur, num, fKm, type L } from './_kit';
export default (l: L): MiniSpec => ({
  title: T(l, 'Ist das Leasingangebot gut? Faktor und Gesamtkosten', 'Is the lease offer good? Factor and total cost'),
  cta: T(l, 'Laufende Kosten im Jahr', 'Running costs a year'),
  exemple: T(l, 'Beispiel: 299 € im Monat, 36 Monate, Listenpreis 40.000 €', 'Example: €299 a month, 36 months, list price €40,000'),
  memeEnsuite: 'Que le facteur soit bon ou non, l’étape suivante est la même : comparer avec une autre offre.',
  ensuite: { texte: T(l, 'Lassen Sie sich Überführung, Zulassung und Mehrkilometer schriftlich nennen und rechnen Sie ein zweites Angebot nach.', 'Ask for delivery, registration and excess-mileage charges in writing, and check a second offer the same way.') },
  inputs: [{ id: 'rate', label: T(l, 'Monatsrate', 'Monthly payment'), def: X.rate, unit: '€', max: 10000 },
    { id: 'leasingpreis', label: T(l, 'Listenpreis des Autos (Bruttolistenpreis)', 'List price of the car (gross)'), def: X.leasingpreis, unit: '€', max: 500000 },
    { id: 'monate', label: T(l, 'Laufzeit', 'Term'), def: X.monate, unit: T(l, 'Monate', 'months'), max: 120 },
    { id: 'anzahlung', label: T(l, 'Sonderzahlung', 'Down payment'), def: X.anzahlung, unit: '€', max: 100000, avance: true },
    { id: 'ueberfuehrung', label: T(l, 'Überführung und Zulassung', 'Delivery and registration'), def: X.ueberfuehrung, unit: '€', max: 10000, avance: true, help: T(l, 'Steht meist klein unter dem Angebot.', 'Usually in small print under the offer.') },
    { ...fKm(l), avance: true }],
  run: (v) => {
    const r = leasing({ rate: v.rate, monate: v.monate, anzahlung: v.anzahlung, listenpreis: v.leasingpreis, ueberfuehrung: v.ueberfuehrung, kmJahr: v.km });
    if (!Number.isFinite(r.faktor) || v.monate <= 0) return { head: ['', ''], rows: [], vide: true };
    return { head: [T(l, 'Leasingfaktor', 'Leasing factor'), num(r.faktor, l, 2)],
      rows: [[T(l, `Gesamtkosten über ${num(v.monate, l)} Monate`, `Total over ${num(v.monate, l)} months`), eur(r.gesamt, l)], [T(l, 'Je Monat, alles eingerechnet', 'Per month, everything included'), eur(r.jeMonat, l)], ...(Number.isFinite(r.jeKm) ? [[T(l, 'Je gefahrenem Kilometer', 'Per kilometre driven'), eur(r.jeKm, l, 2)] as [string, string]] : [])],
      details: [[T(l, 'Faktor mit Sonderzahlung auf die Laufzeit verteilt', 'Factor with the down payment spread over the term'), num(r.effektiv, l, 2)]],
      note: T(l, 'Leasingfaktor = Monatsrate ÷ Bruttolistenpreis × 100. Je kleiner, desto günstiger; Versicherung, Strom und Mehrkilometer sind nicht enthalten.', 'Leasing factor = monthly payment ÷ gross list price × 100. The lower, the cheaper; insurance, electricity and excess mileage are not included.') };
  },
});
