/** Schreibhilfe für neue Vergleiche « A vs B », Marken und Listen : beide Modelle, fertige Zahlen und die Zusatzdaten
 *  aus dem ADAC-Autokatalog (src/data/adac-extra.json), die nicht in modelle.json stehen. */
import type { Helpers } from './guide-types';
import type { Modell } from './engine/params';
import { winterKm, frostKm, stromMild } from './vergleich';
import daten from '../data/adac-extra.json';
export interface Extra { null100: number | null; vmax: number | null; breite: number | null; hoehe: number | null; wendekreis: number | null; zuladung: number | null;
  anhaenger: number | null; dachlast: number | null; gewicht: number | null; kofferMax: number | null; frunk: number | null; city: number | null;
  /** [Jahre, km] ; 0 Jahre = laut ADAC keine Herstellergarantie. */ garantie: Array<number | null> | null; /** [Jahre, km, Restkapazität in %]. */ akkuGarantie: Array<number | null> | null;
  zelle: string | null; waermepumpe: string | null; v2l: string | null; url: string }
const EXTRA = daten.modelle as unknown as Record<string, Extra>;
export const extra = (m: Modell): Extra => { const x = EXTRA[m.id]; if (!x) throw new Error(`Keine Zusatzdaten : ${m.id}`); return x; };
const KA = 'keine Angabe';
/** « Serie », « Paket » oder ein Aufpreis (« 990 Euro »). */
const ausstattung = (v: string | null, h: Helpers) => (!v ? KA : v === 'Serie' ? 'serienmäßig' : v === 'Paket' ? 'im Paket gegen Aufpreis' : `Aufpreis ${h.eur(parseInt(v.replace(/\D/g, ''), 10))}`);
export const garantie = (m: Modell, h: Helpers) => { const g = extra(m).garantie; return !g ? KA : g[0] === 0 ? 'keine laut ADAC' : `${g[0]} Jahre${g[1] ? ` oder ${h.num(g[1])} km` : ''}`; };
export const akkuGarantie = (m: Modell, h: Helpers) => { const g = extra(m).akkuGarantie; return !g ? KA : `${g[0]} Jahre oder ${h.num(g[1]!)} km${g[2] ? `, mindestens ${g[2]} % Restkapazität` : ''}`; };
export function mehrDaten(h: Helpers, ms: Modell[]): string {
  const v = (f: (x: Extra) => number | null, einheit: string, d = 0) => ms.map((m) => { const w = f(extra(m)); return w === null ? KA : `${h.num(w, d)} ${einheit}`; });
  return h.table(['Weitere Daten laut ADAC', ...ms.map(h.name)], [
    ['Breite ohne Spiegel', ...v((x) => (x.breite === null ? null : x.breite / 1000), 'm', 2)],
    ['Wendekreis', ...v((x) => x.wendekreis, 'm', 1)],
    ['Beschleunigung 0–100 km/h', ...v((x) => x.null100, 's', 1)],
    ['Höchstgeschwindigkeit', ...v((x) => x.vmax, 'km/h')],
    ['Kofferraum mit umgeklappter Rückbank', ...v((x) => x.kofferMax, 'l')],
    ['Zuladung', ...v((x) => x.zuladung, 'kg')],
    ['Anhängelast gebremst', ...v((x) => x.anhaenger, 'kg')],
    ['Dachlast', ...v((x) => x.dachlast, 'kg')],
    ['Wärmepumpe', ...ms.map((m) => ausstattung(extra(m).waermepumpe, h))],
    ['Strom aus dem Auto abgeben (V2L)', ...ms.map((m) => ausstattung(extra(m).v2l, h))],
    ['Garantie auf das Auto', ...ms.map((m) => garantie(m, h))],
    ['Garantie auf den Akku', ...ms.map((m) => akkuGarantie(m, h))],
  ], `Zusatzdaten der Einstiegsversionen, gelesen am ${h.date(daten.gelesen)}: ${ms.map((m) => `${h.name(m)} ab ${h.eur(m.preis)}`).join(', ')}`);
}
export const duo = (h: Helpers, ms: Modell[]) => {
  const [a, b] = ms;
  return { a, b, xa: extra(a), xb: extra(b), A: h.name(a), B: h.name(b), e: h.eur, n: h.num,
    w: (m: Modell) => h.num(winterKm(m)), f: (m: Modell) => h.num(frostKm(m)), m: (mm: number | null) => h.num((mm ?? 0) / 1000, 2),
    s: (m: Modell) => h.eur(stromMild(m) ?? 0), dS: h.eur(Math.abs((stromMild(a) ?? 0) - (stromMild(b) ?? 0))),
    dP: h.eur(Math.abs(a.preis - b.preis)), dW: h.num(Math.abs(a.wltp - b.wltp)), dK: h.num(Math.abs((a.kofferraum ?? 0) - (b.kofferraum ?? 0))), dL: h.num(Math.abs((a.laenge ?? 0) - (b.laenge ?? 0)) / 10),
    je: (m: Modell) => h.eur(h.M.euroJeKm(m), 2), km: h.num(h.M.KM_STANDARD), bis: h.M.KBA.bis_text.de, g: (m: Modell) => garantie(m, h), ag: (m: Modell) => akkuGarantie(m, h), daten: mehrDaten(h, ms) };
};
