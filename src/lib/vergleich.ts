/** Vergleich von zwei oder drei Modellen : Tabelle, Urteil aus den Zahlen, « für wen ». Dieselbe Funktion für die
 *  geschriebenen Vergleiche (Build) und den Rechner « Eigener Vergleich » (Browser) : beide zeigen dasselbe.
 *  Fehlt ein Wert, steht « nicht veröffentlicht » ; ein Kriterium ohne Wert bei einem Modell wird nicht entschieden. */
import type { Modell } from './engine/params';
import { name, alltagsReichweite, stromJahr, nachPraemie, BEISPIEL_PRAEMIE, KM_STANDARD, ZUHAUSE_STANDARD } from './engine/ea';
import { formatMoney, formatNumber } from './format';

const eur = (n: number) => formatMoney(n, 0, 'de');
const num = (n: number, d = 0) => formatNumber(n, d, 'de');
const NV = 'nicht veröffentlicht';
const r5 = (x: number) => Math.round(x / 5) * 5;
export const winterKm = (m: Modell) => r5(alltagsReichweite(m.wltp, 'winter'));
export const frostKm = (m: Modell) => r5(alltagsReichweite(m.wltp, 'kurz'));
export const stromMild = (m: Modell) => (m.verbrauch ? stromJahr(m.verbrauch, KM_STANDARD, 'mild', ZUHAUSE_STANDARD) : null);

/** Zeilen der Tabelle : [Angabe, Wert je Modell]. */
export function zeilen(ms: Modell[]): Array<[string, ...string[]]> {
  const z = (l: string, f: (m: Modell) => string): [string, ...string[]] => [l, ...ms.map(f)];
  const dc = (m: Modell) => (typeof m.dc_kw === 'number' ? `${num(m.dc_kw)} kW` : m.dc_option_kw ? `nur gegen Aufpreis, ${num(m.dc_option_kw)} kW` : NV);
  return [
    z('Einstiegsversion', (m) => m.version),
    z('Listenpreis ab (UVP inkl. MwSt.)', (m) => eur(m.preis)),
    z(`Nach Prämie (Beispielhaushalt, ${eur(BEISPIEL_PRAEMIE)})`, (m) => eur(nachPraemie(m.preis, BEISPIEL_PRAEMIE))),
    z('Reichweite WLTP', (m) => `${num(m.wltp)} km`),
    z('Reichweite im Winter um 0 °C (gerechnet)', (m) => `${num(winterKm(m))} km`),
    z('Akku', (m) => (m.akku ? `${num(m.akku, m.akku % 1 ? 1 : 0)} kWh ${m.akku_art === 'brutto' ? 'brutto' : 'netto'}` : NV)),
    z('Verbrauch WLTP', (m) => (m.verbrauch ? `${num(m.verbrauch, 1)} kWh/100 km` : NV)),
    z('Schnellladen (DC) bis', dc),
    z('Schnellladen 10–80 %', (m) => (m.dc_min ? `${num(m.dc_min)} min` : NV)),
    z('Laden an der Wallbox (AC) bis', (m) => (m.ac_kw ? `${num(m.ac_kw, m.ac_kw % 1 ? 1 : 0)} kW` : NV)),
    z('Kofferraum', (m) => (m.kofferraum ? `${num(m.kofferraum)} l${VDA[m.id] ? ` ohne Abdeckung, ${num(VDA[m.id])} l nach VDA` : ''}` : NV)),
    z('Länge', (m) => (m.laenge ? `${num(m.laenge / 1000, 2)} m` : NV)),
    z('Sitzplätze', (m) => (m.sitze ? num(m.sitze) : NV)),
    z(`Strom im Jahr bei ${num(KM_STANDARD)} km, ${ZUHAUSE_STANDARD} % zu Hause geladen`, (m) => { const s = stromMild(m); return s === null ? NV : eur(s); }),
    z(`Strom im Jahr bei ${num(KM_STANDARD)} km, nur an öffentlichen Säulen`, (m) => (m.verbrauch ? eur(stromJahr(m.verbrauch, KM_STANDARD, 'mild', 0)) : NV)),
    z('Neuzulassungen 2026 (KBA)', (m) => (m.kba ? num(m.kba) : 'nicht einzeln erfasst')),
  ];
}

/** Schnellladen : ab Werk dabei, oder in der Einstiegsversion nur gegen Aufpreis (ohne Angabe : keins von beidem). */
const dcSerie = (m: Modell) => typeof m.dc_kw === 'number', dcExtra = (m: Modell) => !dcSerie(m) && !!m.dc_option_kw;
/** Vom Hersteller ohne Abdeckung gemessen, daneben der VDA-Wert : nicht vergleichbar, daher kein Sieger beim Kofferraum. */
const VDA: Record<string, number> = { 'dacia-spring': 245 };
/** Modelle mit Schnellladen ab Werk, wenn jedes andere des Vergleichs dafür Aufpreis verlangt. */
const dcVorteil = (ms: Modell[]) => (ms.some(dcSerie) && ms.some(dcExtra) && ms.every((m) => dcSerie(m) || dcExtra(m)) ? ms.filter(dcSerie) : []);

type Krit = { id: 'preis' | 'reichweite' | 'laden' | 'platz' | 'verbrauch' | 'sitze'; wert: (m: Modell) => number | null; besser: 'klein' | 'gross' };
const KRIT: Krit[] = [
  { id: 'preis', wert: (m) => m.preis, besser: 'klein' },
  { id: 'reichweite', wert: (m) => m.wltp, besser: 'gross' },
  { id: 'laden', wert: (m) => m.dc_min ?? null, besser: 'klein' },
  { id: 'platz', wert: (m) => (VDA[m.id] ? null : m.kofferraum ?? null), besser: 'gross' },
  { id: 'verbrauch', wert: (m) => m.verbrauch ?? null, besser: 'klein' },
  { id: 'sitze', wert: (m) => m.sitze ?? null, besser: 'gross' },
];
/** Sieger eines Kriteriums : nur wenn jedes Modell einen Wert hat und einer allein vorn liegt. */
function sieger(ms: Modell[], k: Krit): { m: Modell; werte: number[] } | null {
  const w = ms.map(k.wert);
  if (w.some((x) => x === null)) return null;
  const v = w as number[];
  const best = k.besser === 'klein' ? Math.min(...v) : Math.max(...v);
  const i = v.filter((x) => x === best).length === 1 ? v.indexOf(best) : -1;
  return i < 0 ? null : { m: ms[i], werte: v };
}
const andere = (ms: Modell[], m: Modell) => ms.filter((x) => x.id !== m.id);
const kurz = (m: Modell) => name(m);

/** Urteil aus den Zahlen : eine Zeile je Kriterium, nur was die Tabelle zeigt. */
export function urteil(ms: Modell[]): string[] {
  const out: string[] = [];
  const s = (id: Krit['id']) => sieger(ms, KRIT.find((k) => k.id === id)!);
  const p = s('preis');
  if (p) out.push(`Günstiger: ${kurz(p.m)} ab ${eur(p.m.preis)}, ${andere(ms, p.m).map((o) => `${eur(o.preis - p.m.preis)} weniger als ${kurz(o)}`).join(', ')}.`);
  else out.push(`Preis: ${ms.map((m) => kurz(m)).join(' und ')} kosten gleich viel (${eur(ms[0].preis)}).`);
  const r = s('reichweite');
  if (r) out.push(`Weiter: ${kurz(r.m)} mit ${num(r.m.wltp)} km nach WLTP, ${andere(ms, r.m).map((o) => `${num(r.m.wltp - o.wltp)} km mehr als ${kurz(o)}`).join(', ')}; im Winter um 0 °C gerechnet rund ${num(winterKm(r.m))} km.`);
  const l = s('laden');
  if (l) out.push(`Schneller am Schnelllader: ${kurz(l.m)}, 10 auf 80 % in ${num(l.m.dc_min!)} Minuten (${andere(ms, l.m).map((o) => `${kurz(o)}: ${num(o.dc_min!)} Minuten`).join(', ')}).`);
  else {
    const serie = dcVorteil(ms), extra = ms.filter(dcExtra);
    if (serie.length) out.push(`Schnellladen: ${serie.map((m) => `${kurz(m)} ab Werk mit bis zu ${num(m.dc_kw!)} kW`).join(', ')}; ${extra.map((m) => `${kurz(m)} nur gegen Aufpreis mit bis zu ${num(m.dc_option_kw!)} kW`).join(', ')}.`);
    else if (ms.some((m) => !m.dc_min)) out.push('Schnellladen 10–80 %: nicht für jedes Modell veröffentlicht, daher kein Urteil.');
  }
  const k = s('platz');
  if (k) out.push(`Mehr Kofferraum: ${kurz(k.m)} mit ${num(k.m.kofferraum!)} l (${andere(ms, k.m).map((o) => `${kurz(o)}: ${num(o.kofferraum!)} l`).join(', ')}).`);
  const v = s('verbrauch');
  if (v) { const sv = stromMild(v.m)!; out.push(`Sparsamer: ${kurz(v.m)} mit ${num(v.m.verbrauch!, 1)} kWh/100 km nach WLTP, bei ${num(KM_STANDARD)} km im Jahr ${andere(ms, v.m).map((o) => `rund ${eur(stromMild(o)! - sv)} Strom weniger als ${kurz(o)}`).join(', ')}.`); }
  const si = s('sitze');
  if (si) out.push(`Mehr Sitzplätze: ${kurz(si.m)} mit ${num(si.m.sitze!)} (${andere(ms, si.m).map((o) => `${kurz(o)}: ${num(o.sitze!)}`).join(', ')}).`);
  return out;
}

const PROFIL: Record<Krit['id'], string> = {
  preis: 'das Budget knapp ist',
  reichweite: 'oft lange Strecken anstehen',
  laden: 'Sie unterwegs oft am Schnelllader laden',
  platz: 'viel Gepäck mitfährt',
  verbrauch: 'niedrige Stromkosten zählen',
  sitze: 'regelmäßig mehr als drei Mitfahrer dabei sind',
};
/** Mindestabstand zum Zweitbesten, damit aus einer Zahl ein Rat wird (19 km mehr machen kein Langstreckenauto). */
const ABSTAND: Record<Krit['id'], number> = { preis: 0.03, reichweite: 0.15, laden: 0.1, platz: 0.1, verbrauch: 0.1, sitze: 0 };
const LANGSTRECKE_WINTER_KM = 300;
function rat(ms: Modell[], k: Krit, m: Modell): string | null {
  const s = sieger(ms, k);
  if (s?.m.id !== m.id) return null;
  const [erster, zweiter] = [...s.werte].sort((a, b) => (k.besser === 'klein' ? a - b : b - a));
  if (Math.abs(erster - zweiter) / Math.max(erster, zweiter) < ABSTAND[k.id]) return null;
  return k.id === 'reichweite' && winterKm(m) < LANGSTRECKE_WINTER_KM ? 'Sie seltener laden möchten' : PROFIL[k.id];
}
/** « Für wen welches Modell » : jedes Modell mit den Kriterien, bei denen es deutlich vorn liegt. */
export function fuerWen(ms: Modell[]): Array<[Modell, string]> {
  return ms.map((m) => {
    const ids = KRIT.map((k) => rat(ms, k, m)).filter((x): x is string => x !== null);
    if (dcVorteil(ms).includes(m)) ids.unshift('Sie zu Hause nicht laden können und auf Schnelllader angewiesen sind');
    return [m, ids.length
      ? `${kurz(m)} passt besser, wenn ${ids.length > 1 ? `${ids.slice(0, -1).join(', ')} und ${ids[ids.length - 1]}` : ids[0]}.`
      : `${kurz(m)} liegt bei keiner dieser Kennzahlen deutlich vorn; den Ausschlag geben dann Ausstattung, Probefahrt und Lieferzeit.`];
  });
}

const TITEL: Record<Krit['id'], string> = { preis: 'Günstiger', reichweite: 'Weiter', laden: 'Schneller geladen', platz: 'Mehr Kofferraum', verbrauch: 'Sparsamer', sitze: 'Mehr Sitze' };
/** Kurzes Urteil als Kacheln : je Kriterium das Modell vorn und der Abstand, nur wo jedes Modell einen Wert hat. */
export function gewinner(ms: Modell[]): Array<{ titel: string; m: Modell; detail: string }> {
  const out: Array<{ titel: string; m: Modell; detail: string }> = [];
  const dc = dcVorteil(ms);
  if (dc.length === 1) out.push({ titel: 'Schnellladen ab Werk', m: dc[0], detail: `bis ${num(dc[0].dc_kw!)} kW, sonst nur gegen Aufpreis` });
  for (const k of KRIT) {
    const s = sieger(ms, k); if (!s) continue;
    const zweit = [...s.werte].sort((a, b) => (k.besser === 'klein' ? a - b : b - a))[1];
    const w = k.wert(s.m)!;
    const detail = k.id === 'preis' ? `${eur(zweit - w)} weniger, ab ${eur(w)}`
      : k.id === 'reichweite' ? `${num(w)} km WLTP, ${num(w - zweit)} km mehr`
      : k.id === 'laden' ? `10–80 % in ${num(w)} statt ${num(zweit)} min`
      : k.id === 'platz' ? `${num(w)} statt ${num(zweit)} l`
      : k.id === 'verbrauch' ? `${num(w, 1)} statt ${num(zweit, 1)} kWh/100 km`
      : `${num(w)} statt ${num(zweit)}`;
    out.push({ titel: TITEL[k.id], m: s.m, detail });
  }
  return out;
}
