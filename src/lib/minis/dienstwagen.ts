/** Dienstwagen : Steuer im Monat für die private Nutzung, elektrisch gegen Benziner (1-%-Methode). */
import type { MiniSpec } from '../mini-types';
import { P } from '../engine/params';
import { dienstwagen } from '../engine/ea';
import { T, X, eur, num, type L } from './_kit';
const D = P.dienstwagen;
export default (l: L): MiniSpec => ({
  title: T(l, 'Was kostet Sie der elektrische Dienstwagen im Monat an Steuer?', 'How much tax does the electric company car cost you a month?'),
  cta: T(l, 'Alle Elektroautos', 'All electric cars (German)'),
  exemple: T(l, `Beispiel: ${eur(X.blp, l)} Listenpreis, ${num(X.kmarbeit, l)} km zur Arbeit, ${num(X.steuersatz, l)} % Grenzsteuersatz`, `Example: ${eur(X.blp, l)} list price, ${num(X.kmarbeit, l)} km to work, ${num(X.steuersatz, l)}% marginal tax rate`),
  memeEnsuite: 'Betrag statt Urteil : für jede Antwort gilt derselbe Schritt, das Fahrtenbuch mit der Firma prüfen.',
  ensuite: { texte: T(l, 'Fahren Sie wenig privat? Dann kann ein Fahrtenbuch günstiger sein. Klären Sie das vor Jahresbeginn mit der Lohnbuchhaltung, gewechselt wird nicht mitten im Jahr.', 'Little private use? A logbook can be cheaper. Settle it with payroll before the year starts; you cannot switch mid-year.') },
  inputs: [{ id: 'blp', label: T(l, 'Bruttolistenpreis mit Extras', 'Gross list price with extras'), def: X.blp, unit: '€', max: 500000, help: T(l, 'Der Listenpreis am Tag der Erstzulassung, nicht der Preis mit Rabatt.', 'The list price on the day of first registration, not the discounted price.') },
    { id: 'kmarbeit', label: T(l, 'Entfernung zur Arbeit (einfacher Weg)', 'Distance to work (one way)'), def: X.kmarbeit, unit: 'km', max: 500 },
    { id: 'steuersatz', label: T(l, 'Ihr Grenzsteuersatz', 'Your marginal tax rate'), def: X.steuersatz, unit: '%', max: 50, help: T(l, 'Der Satz auf den letzten verdienten Euro, zwischen 14 und 45 %.', 'The rate on the last euro earned, between 14 and 45%.') }],
  run: (v) => {
    if (v.blp <= 0) return { head: ['', ''], rows: [], vide: true };
    const r = dienstwagen({ blp: v.blp, km: v.kmarbeit, steuersatzPct: v.steuersatz });
    return { head: [T(l, 'Steuer im Monat für das Elektroauto', 'Tax a month for the electric car'), eur(r.steuer, l)],
      rows: [[T(l, 'Beim Benziner mit gleichem Listenpreis', 'Petrol car with the same list price'), eur(r.steuerBenziner, l)], [T(l, 'Sie sparen im Monat', 'You save a month'), eur(r.steuerBenziner - r.steuer, l)]],
      details: [[T(l, `Angesetzter Anteil des Listenpreises`, 'Share of the list price counted'), `${num(r.anteil * 100, l)} %`], [T(l, 'Geldwerter Vorteil, private Fahrten', 'Benefit in kind, private trips'), eur(r.privat, l, 2)], [T(l, 'Geldwerter Vorteil, Arbeitsweg', 'Benefit in kind, commute'), eur(r.weg, l, 2)]],
      note: T(l, `Gilt für Autos, die nach dem 30. Juni 2025 angeschafft wurden. Bis ${eur(D.grenze_blp, l)} Listenpreis zählt ein Viertel, darüber die Hälfte. Sozialabgaben und ein eigener Zuschuss zum Auto sind nicht eingerechnet.`, `For cars acquired after 30 June 2025. Up to a list price of ${eur(D.grenze_blp, l)} a quarter counts, above that half. Social contributions and any payment of your own are not included.`),
      sources: T(l, '§ 6 Abs. 1 Nr. 4, § 8 Abs. 2 und § 52 EStG, gelesen am 13. Dezember 2026.', 'Sections 6(1) no. 4, 8(2) and 52 of the Income Tax Act, read on 13 December 2026.') };
  },
});
