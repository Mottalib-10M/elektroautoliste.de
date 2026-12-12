/** Motor : Fälle aus dem Gesetz (§ 9 und § 3d KraftStG) und Grenzwerte. */
import { describe, expect, it } from 'vitest';
import * as M from './ea';
import { P } from './params';
describe('Kfz-Steuer', () => {
  it('Benziner 1.498 cm³, 130 g/km : 15 × 2 € + 20 × 2,00 € + 15 × 2,20 € = 103 € (§ 9 Abs. 1 Nr. 2)', () => expect(M.kfzVerbrenner(1498, 130, false)).toBe(103));
  it('unter 95 g/km nur Hubraum ; Diesel 9,50 € je 100 cm³', () => { expect(M.kfzVerbrenner(999, 90, false)).toBe(20); expect(M.kfzVerbrenner(1968, 95, true)).toBe(190); });
  it('über 195 g/km : 4 € je g', () => expect(M.kfzVerbrenner(2000, 205, false)).toBe(40 + 20 * 2 + 20 * 2.2 + 20 * 2.5 + 20 * 2.9 + 20 * 3.4 + 10 * 4));
  it('Befreiung § 3d : 10 Jahre, längstens bis 31.12.2035, nur Erstzulassung bis 31.12.2030', () => {
    expect(M.steuerfreiBis('2020-06-01')).toBe('2030-05-31');
    expect(M.steuerfreiBis('2026-03-15')).toBe(P.kfz.befreiung_ende_spaetestens);
    expect(M.steuerfreiBis('2031-01-01')).toBeNull();
  });
});
describe('Reichweite und Kosten', () => {
  it('mild = WLTP, Winter und Kurzstrecke kleiner', () => { expect(M.alltagsReichweite(400, 'mild')).toBe(400); expect(M.alltagsReichweite(400, 'winter')).toBeLessThan(400); expect(M.alltagsReichweite(400, 'kurz')).toBeLessThan(M.alltagsReichweite(400, 'winter')); });
  it('Mischpreis : 100 % zu Hause = Hauspreis, 0 % = Mittel aus AC und DC', () => { expect(M.mixPreis(100)).toBeCloseTo(P.preise.strom_haushalt_eur_kwh); expect(M.mixPreis(0)).toBeCloseTo((P.preise.laden_ac_eur_kwh + P.preise.laden_dc_eur_kwh) / 2); expect(M.mixPreis(150)).toBeCloseTo(M.mixPreis(100)); });
  it('Prämie : Spanne 3.000 bis 6.000 € für reine E-Autos', () => { expect(M.PRAEMIE).toEqual({ min: 3000, max: 6000 }); expect(M.nachPraemie(2000, 3000)).toBe(0); });
  it('Leasingfaktor 299 € / 40.000 € = 0,7475', () => { const r = M.leasing({ rate: 299, monate: 36, anzahlung: 0, listenpreis: 40000, ueberfuehrung: 990, kmJahr: 10000 }); expect(r.faktor).toBeCloseTo(0.7475); expect(r.gesamt).toBe(299 * 36 + 990); });
  it('Leasing ohne Listenpreis : kein Faktor', () => expect(Number.isNaN(M.leasing({ rate: 299, monate: 36, anzahlung: 0, listenpreis: 0, ueberfuehrung: 0, kmJahr: 0 }).faktor)).toBe(true));
  it('Wallbox ohne Laden zu Hause : nie bezahlt', () => expect(M.wallbox({ kosten: 1800, kmJahr: 13000, verbrauch: 15, zuhausePct: 0, zuhause: 0.373 }).jahre).toBe(Infinity));
});
describe('Modelle', () => {
  it('Rang 1 = meiste Neuzulassungen, jedes Modell mit Preis, WLTP und Foto', () => {
    expect(M.MODELLE[0].kba).toBe(Math.max(...M.MODELLE.map((m) => m.kba)));
    for (const m of M.MODELLE) { expect(m.preis).toBeGreaterThan(0); expect(m.wltp).toBeGreaterThan(0); expect(m.foto.datei).toMatch(/\.webp$/); }
  });
  it('Auswahl : Budget 0 → keine, ohne Bedingung → alle, nach Preis sortiert', () => { expect(M.auswahl({ budget: 0 })).toHaveLength(0); const a = M.auswahl(); expect(a).toHaveLength(M.MODELLE.length); expect(a[0].preis).toBeLessThanOrEqual(a[a.length - 1].preis); });
});
