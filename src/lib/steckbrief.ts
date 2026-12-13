/** Steckbrief eines Modells : eine Zeile je Angabe, nur Werte mit Quelle (fehlende Werte : « nicht veröffentlicht »). */
import type { Modell } from './engine/params';
import { PRAEMIE, nachPraemie } from './engine/ea';
import { formatMoney, formatNumber } from './format';
import { P } from './engine/params';
export function steckbrief(m: Modell, lang: 'de' | 'en'): Array<[string, string]> {
  const de = lang === 'de';
  const eur = (n: number) => formatMoney(n, 0, lang), num = (n: number, d = 0) => formatNumber(n, d, lang);
  const fehlt = de ? 'nicht veröffentlicht' : 'not published';
  const v = <T,>(x: T | null, f: (y: T) => string) => (x === null || x === undefined ? fehlt : f(x));
  const rows: Array<[string, string]> = [
    [de ? 'Einstiegsversion' : 'Entry version', m.version],
    [de ? 'Listenpreis (UVP inkl. MwSt.)' : 'List price (incl. VAT)', eur(m.preis)],
    [de ? `Mit E-Auto-Prämie, falls der Haushalt förderfähig ist (zu versteuerndes Einkommen bis ${eur(P.praemie.obergrenze_basis)}, mit Kindern mehr)` : `With the EV grant, if the household qualifies (taxable income up to ${eur(P.praemie.obergrenze_basis)}, more with children)`, `${eur(nachPraemie(m.preis, PRAEMIE.max))} – ${eur(nachPraemie(m.preis, PRAEMIE.min))}`],
    [de ? 'Reichweite WLTP (Normwert des Herstellers)' : 'WLTP range (maker’s standard test figure)', `${num(m.wltp)} km`],
    [de ? 'Akku' : 'Battery', v(m.akku, (a) => `${num(a, a % 1 ? 1 : 0)} kWh${m.akku_art ? ` ${m.akku_art === 'netto' ? (de ? 'netto (nutzbar)' : 'net (usable)') : (de ? 'brutto' : 'gross')}` : ''}`)],
    [de ? 'Verbrauch WLTP' : 'WLTP consumption', v(m.verbrauch, (c) => `${num(c, 1)} kWh/100 km`)],
    [de ? 'Schnellladen (DC) bis' : 'Fast charging (DC) up to', m.dc_kw ? `${num(m.dc_kw)} kW` : m.dc_option_kw ? (de ? `nur als Option, ${num(m.dc_option_kw)} kW` : `optional extra only, ${num(m.dc_option_kw)} kW`) : (de ? 'nicht veröffentlicht' : 'not published')],
    [de ? 'Ladezeit DC 10–80 %' : 'DC charging time 10–80%', v(m.dc_min, (x) => `${num(x)} min`)],
    [de ? 'Laden AC (Wallbox) bis' : 'AC charging (wallbox) up to', v(m.ac_kw, (x) => `${num(x, x % 1 ? 1 : 0)} kW`)],
    [de ? 'Leistung' : 'Power', v(m.kw, (x) => `${num(x)} kW (${num(Math.round(x * 1.35962))} PS)`)],
    [de ? 'Länge' : 'Length', v(m.laenge, (x) => `${num(x)} mm`)],
    [de ? 'Kofferraum' : 'Boot', v(m.kofferraum, (x) => `${num(x)} l`)],
    [de ? 'Sitzplätze' : 'Seats', v(m.sitze, (x) => num(x))],
  ];
  if (m.max_version && m.max_wltp && m.max_wltp > m.wltp) rows.push([de ? 'Größte Reichweite' : 'Longest range', `${m.max_version}: ${num(m.max_wltp)} km${m.max_preis ? `, ${de ? 'ab' : 'from'} ${eur(m.max_preis)}` : ''}`]);
  rows.push([de ? 'Neuzulassungen 2026 (KBA)' : 'Registrations 2026 (KBA)', m.kba ? num(m.kba) : (de ? 'nicht einzeln erfasst' : 'not listed separately')]);
  return rows;
}
