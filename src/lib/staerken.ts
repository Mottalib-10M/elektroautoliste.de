/** Stärken und Schwächen eines Modells, nur aus den Zahlen : Platz unter den Modellen der Liste (Einstiegsversionen).
 *  Oberstes Drittel = Stärke, unterstes Drittel = Schwäche ; ein fehlender Wert wird nicht bewertet. */
import type { Modell } from './engine/params';
import { MODELLE } from './engine/ea';
import { winterKm } from './vergleich';
import { formatMoney, formatNumber } from './format';

const eur = (n: number) => formatMoney(n, 0, 'de'), num = (n: number, d = 0) => formatNumber(n, d, 'de');
const K: Array<{ l: string; v: (m: Modell) => number | null; klein: boolean; f: (m: Modell) => string }> = [
  { l: 'Preis', v: (m) => m.preis, klein: true, f: (m) => `ab ${eur(m.preis)}` },
  { l: 'Reichweite', v: (m) => m.wltp, klein: false, f: (m) => `${num(m.wltp)} km nach WLTP, im Winter rund ${num(winterKm(m))} km` },
  { l: 'Schnellladen', v: (m) => m.dc_min ?? null, klein: true, f: (m) => `10 auf 80 % in ${num(m.dc_min!)} Minuten` },
  { l: 'Kofferraum', v: (m) => m.kofferraum ?? null, klein: false, f: (m) => `${num(m.kofferraum!)} Liter` },
  { l: 'Verbrauch', v: (m) => m.verbrauch ?? null, klein: true, f: (m) => `${num(m.verbrauch!, 1)} kWh je 100 km nach WLTP` },
];
export function staerken(m: Modell): Array<['Stärke' | 'Schwäche', string]> {
  const out: Array<['Stärke' | 'Schwäche', string]> = [];
  for (const k of K) {
    const w = k.v(m); if (w === null) continue;
    const alle = MODELLE.map(k.v).filter((x): x is number => x !== null);
    const platz = 1 + alle.filter((x) => (k.klein ? x < w : x > w)).length, n = alle.length;
    if (platz <= Math.ceil(n / 3)) out.push(['Stärke', `${k.l}: ${k.f(m)}, Platz ${platz} von ${n}`]);
    else if (platz > n - Math.ceil(n / 3)) out.push(['Schwäche', `${k.l}: ${k.f(m)}, Platz ${platz} von ${n}`]);
  }
  return out;
}
