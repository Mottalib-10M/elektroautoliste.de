/** Kleine gemeinsame Werkzeuge der Mini-Rechner : Sprache, Formate, gemeinsame Felder (eine einzige Beispielperson). */
import { formatMoney, formatNumber, formatEcart } from '../format';
import { P } from '../engine/params';
import { MODELLE, name, modell, PREIS } from '../engine/ea';
import type { MiniInput } from '../mini-types';
export type L = 'de' | 'en';
export const T = <A,>(l: L, de: A, en: A) => (l === 'en' ? en : de);
export const X = P.exemple.valeurs;
export const eur = (x: number, l: L, d = 0) => formatMoney(x, d, l);
export const ecart = (x: number, l: L) => formatEcart(x, 0, true, l);
export const num = (x: number, l: L, d = 0) => formatNumber(x, d, l);
export const km = (x: number, l: L) => `${formatNumber(x, 0, l)} km`;
export const ct = (x: number, l: L) => `${formatNumber(x * 100, 1, l)} ct`;
// Gemeinsame Felder mehrerer Rechner : gleiche Kennung, gleiche Einheit, gleicher Merkschlüssel (Tests 26c und 27c).
export const fModell = (l: L): MiniInput => ({ id: 'm', label: T(l, 'Modell', 'Model'), def: X.m,
  options: MODELLE.map((m) => ({ value: String(m.rang), label: name(m) })).sort((a, b) => a.label.localeCompare(b.label, 'de')), remember: 'eal-modell' });
export const fKm = (l: L): MiniInput => ({ id: 'km', label: T(l, 'Kilometer im Jahr', 'Kilometres a year'), def: X.km, unit: 'km', max: 200000, remember: 'eal-km' });
export const fZuhause = (l: L, avance = false): MiniInput => ({ id: 'zuhause', label: T(l, 'Anteil, den Sie zu Hause laden', 'Share you charge at home'), def: X.zuhause, unit: '%', max: 100, remember: 'eal-zuhause', avance,
  help: T(l, 'Der Rest an öffentlichen Ladesäulen. Nur zu Hause? 100 eingeben. Keine eigene Steckdose oder Wallbox? 0 eingeben.', 'The rest at public chargers. Only at home? Enter 100. No socket or wallbox of your own? Enter 0.') });
export const fStrom = (l: L): MiniInput => ({ id: 'strom', label: T(l, 'Ihr Strompreis zu Hause', 'Your home electricity price'), def: Math.round(PREIS.zuhause * 1000) / 10, unit: 'ct/kWh', max: 200, decimals: 1, avance: true, remember: 'eal-strom',
  help: T(l, 'Steht auf Ihrer Stromrechnung als Arbeitspreis.', 'Shown on your electricity bill as the unit price (Arbeitspreis).') });
const PR = P.praemie, PRMIN = Math.min(...PR.bev.flat()), PRMAX = Math.max(...PR.bev.flat());
/** Wer die Prämie bekommt und ob sie ins Budget gehört : eine Zeile (Testeure, 2026-12-12). */
export const fBudget = (l: L): MiniInput => ({ id: 'budget', label: T(l, 'Ihr Budget (Listenpreis)', 'Your budget (list price)'), def: X.budget, unit: '€', max: 500000, remember: 'eal-budget',
  help: T(l, `Ohne Prämie eingeben, wir rechnen sie getrennt: ${eur(PRMIN, l)} bis ${eur(PRMAX, l)} für Haushalte bis ${eur(PR.obergrenze_basis, l)} zu versteuerndes Einkommen (je Kind ${eur(PR.obergrenze_je_kind, l)} mehr).`, `Enter it without the grant, we add it separately: ${eur(PRMIN, l)} to ${eur(PRMAX, l)} for households with taxable income up to ${eur(PR.obergrenze_basis, l)} (${eur(PR.obergrenze_je_kind, l)} more per child).`) });
export const fBenzin = (l: L): MiniInput => ({ id: 'benzin', label: T(l, 'Verbrauch des Benziners, mit dem Sie vergleichen', 'Consumption of the petrol car you compare with'), def: X.benzin, unit: 'l/100 km', max: 30, decimals: 1, remember: 'eal-benzin' });
export { MODELLE, name, modell };
export const MEME = 'Das Ergebnis ist ein Betrag, eine Strecke oder eine Liste, nie ein Urteil : derselbe nächste Schritt gilt für jede Antwort.';
