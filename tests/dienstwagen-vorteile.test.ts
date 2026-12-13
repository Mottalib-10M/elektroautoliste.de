/** Von Hand gerechnete Fälle : Dienstwagen (§§ 6, 8 EStG) und Summe der Vorteile. */
import { expect, it } from 'vitest';
import { dienstwagen, vorteile } from '../src/lib/engine/ea';
it('Dienstwagen 50.000 €, 20 km, 35 % : 125 € + 75 € = 200 €, Steuer 70 € ; Benziner 800 €, Steuer 280 €', () => {
  const r = dienstwagen({ blp: 50000, km: 20, steuersatzPct: 35 });
  expect([r.privat, r.weg, r.vorteil, r.steuer, r.steuerBenziner].map((x) => Math.round(x * 100) / 100)).toEqual([125, 75, 200, 70, 280]);
});
it('Grenze 100.000 € eingeschlossen, darüber die Hälfte', () => {
  expect(dienstwagen({ blp: 100000, km: 0, steuersatzPct: 0 }).vorteil).toBeCloseTo(250);
  expect(dienstwagen({ blp: 100001, km: 0, steuersatzPct: 0 }).anteil).toBe(0.5);
});
it('Vorteile : 60.000 € ohne Kinder, 5 Jahre, 1.500 cm³ und 130 g : 4.000 + 5 × 103 + 5 × 300 = 6.015 €', () => {
  expect(vorteile({ zve: 60000, kinder: 0, jahre: 5, ccm: 1500, co2: 130 })).toEqual({ praemie: 4000, steuer: 515, thg: 1500, summe: 6015 });
});
