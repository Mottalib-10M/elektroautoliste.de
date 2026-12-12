/** Gemeinsame Zeilen der Auswahl-Rechner : ein Modell je Zeile, « Preis ab · WLTP ». */
import type { Modell } from '../engine/params';
import { name, MODELLE } from '../engine/ea';
import { T, eur, num, type L } from './_kit';
export const zeile = (m: Modell, l: L): [string, string] => [name(m), `${eur(m.preis, l)} · ${num(m.wltp, l)} km WLTP`];
export const anzahl = (n: number, l: L) => (n === 0 ? T(l, `Keines der ${MODELLE.length} Modelle`, `None of the ${MODELLE.length} models`) : n === 1 ? T(l, `1 Modell von ${MODELLE.length}`, `1 model out of ${MODELLE.length}`) : T(l, `${num(n, l)} Modelle von ${MODELLE.length}`, `${num(n, l)} models out of ${MODELLE.length}`));
export const keins = (l: L) => T(l, 'Kein Modell der Liste erfüllt alle Bedingungen. Erhöhen Sie das Budget oder lockern Sie eine Bedingung.', 'No model in the list meets every condition. Raise the budget or relax one condition.');
export const NOTE = (l: L) => T(l, 'Preis: Listenpreis (UVP inkl. MwSt.) der günstigsten Version laut Hersteller (Tesla, Mercedes GLC: ADAC), ohne Rabatte und Prämie. Reichweite: WLTP-Wert dieser Version.', 'Price: list price (incl. VAT) of the cheapest version from the maker (Tesla, Mercedes GLC: ADAC), without discounts or grant. Range: WLTP figure of that version.');
/** Gezeigt werden höchstens vier : die Zahl im Kopf muss zu den Zeilen passen. */
export const vier = (n: number, l: L) => (n > 4 ? T(l, `Die vier günstigsten von ${num(n, l)} passenden Modellen. `, `The four cheapest of ${num(n, l)} matching models. `) : '');
/** Links zu allen genannten Modellen, jedes einmal. */
export const links = (ms: Modell[], l: L) => ({ titre: T(l, 'Steckbrief öffnen:', 'Open the key data:'), items: [...new Map(ms.map((m) => [m.id, m])).values()].map((m) => [name(m), `/${l}/${m.id}/`] as [string, string]) });
/** Seite eines Modells (für `go`) : gleicher Slug in beiden Sprachen. */
export const seite = (m: Modell, l: L): [string, string] => [T(l, `Zum ${name(m)}`, `See the ${name(m)}`), `/${l}/${m.id}/`];
