/** Jeder Mini-Rechner der Seite, in beiden Sprachen : kein NaN, undefined oder Infinity, Grenzwerte, Englisch auf Englisch. */
import { describe, expect, it } from 'vitest';
import { getSpec, KINDS } from '../src/lib/mini-specs';
import * as M from '../src/lib/engine/ea';
import { P } from '../src/lib/engine/params';
const texte = (o: ReturnType<ReturnType<typeof getSpec>['run']>) => JSON.stringify([o.head, o.rows, o.details, o.alert, o.note, o.reponse]);
const cas = (k: string, l: string, sur: Record<string, number> = {}) => { const s = getSpec(k, l); return s.run({ ...Object.fromEntries(s.inputs.map((i) => [i.id, i.choisir ? 1 : i.def])), ...sur }); };
describe('Mini-Rechner', () => {
  it('Beispiel und Extremwerte : nie NaN, undefined, Infinity', () => {
    for (const k of KINDS()) for (const l of ['de', 'en']) {
      const s = getSpec(k, l);
      for (const sur of [{}, ...s.inputs.filter((i) => !i.options).flatMap((i) => [{ [i.id]: 0 }, { [i.id]: i.max ?? 1e6 }])]) {
        const o = cas(k, l, sur);
        if (!o.vide) expect(texte(o), `${k} ${l} ${JSON.stringify(sur)}`).not.toMatch(/NaN|undefined|Infinity/);
      }
    }
  });
  it('jedes Modell : der Modellrechner rechnet', () => { for (const m of M.MODELLE) expect(texte(cas('modell', 'de', { m: m.rang }))).not.toMatch(/NaN|undefined/); });
  it('Ergebnis = Motor (Kfz-Steuer im Kostenrechner)', () => { const v = P.exemple.valeurs; expect(cas('kosten', 'en').rows[1][1]).toBe(`€${M.kfzVerbrenner(v.ccm, v.co2, false)}`); });
  it('Jahreskosten folgen dem gewählten Wetter (−7 °C ≠ mild)', () => {
    const m = M.MODELLE.find((x) => x.verbrauch)!;
    const jahr = (profil: number) => cas('modell', 'de', { m: m.rang, profil, km: 6000 }).rows.find((r) => r[0].startsWith('Strom im Jahr'))!;
    expect(jahr(3)[0]).toContain('−7 °C'); expect(jahr(1)[0]).toContain('mildem Wetter');
    const zahl = (s: string) => Number(s.replace(/[^\d]/g, ''));
    expect(zahl(jahr(3)[1])).toBeGreaterThan(zahl(jahr(2)[1])); expect(zahl(jahr(2)[1])).toBeGreaterThan(zahl(jahr(1)[1]));
  });
  it('Listen : Zahl passt zu den Zeilen, jedes genannte Modell verlinkt', () => {
    for (const k of ['liste', 'guenstig', 'klein', 'suv', 'strecke']) for (const sur of [{}, { budget: 32000, minwltp: 400 }, { budget: 1 }, { budget: 500000 }] as Record<string, number>[]) {
      const o = cas(k, 'de', sur);
      for (const m of M.MODELLE) if (JSON.stringify(o.rows).includes(m.name)) expect(o.liens?.items.some(([, h]) => h === `/de/${m.id}/`), `${k} ${m.id}`).toBe(true);
      const n = Number(/(\d+) Modelle von/.exec(o.head[1])?.[1] ?? 0);
      if (n > o.rows.length) expect(o.note ?? '', k).toMatch(/vier günstigsten/);
    }
    const p = cas('liste', 'de', { budget: 32000, minwltp: 400 }).rows.find((r) => r[0].startsWith('Mit voller'));
    if (p) expect(p[1].split(' · ').length).toBe(Number(/(\d+) Modelle/.exec(p[0])![1]));
  });
  it('englische Seite : englische Formate', () => { expect(cas('wallbox', 'en').rows[0][1]).toMatch(/^€\d/); expect(cas('wallbox', 'de').rows[0][1]).toMatch(/\d\s€$/); });
});
