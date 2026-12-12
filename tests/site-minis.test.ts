/** Jeder Mini-Rechner der Seite, in beiden Sprachen : kein NaN, undefined oder Infinity, Grenzwerte, Englisch auf Englisch. */
import { describe, expect, it } from 'vitest';
import { getSpec, KINDS } from '../src/lib/mini-specs';
import * as M from '../src/lib/engine/ea';
import { P } from '../src/lib/engine/params';
import { urteil, zeilen } from '../src/lib/vergleich';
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
  it('Ergebnis = Motor (Kfz-Steuer im Kostenrechner)', () => { const v = P.exemple.valeurs; expect(cas('kosten', 'en').rows[1][1]).toBe(`€${M.kfzVerbrenner(v.ccm, v.co2, false)}`); });
  it('Prämie : Stufen, Kinder, Obergrenze', () => {
    expect(M.praemieBetrag(45000, 0)).toBe(P.praemie.bev[0][0]); expect(M.praemieBetrag(45001, 0)).toBe(P.praemie.bev[1][0]);
    expect(M.praemieBetrag(80000, 2)).toBe(P.praemie.bev[2][2]); expect(M.praemieBetrag(80001, 0)).toBe(0);
    expect(M.praemieBetrag(89000, 2)).toBe(P.praemie.bev[2][2]); expect(M.praemieBetrag(90001, 5)).toBe(0);
    expect(cas('praemie', 'de', { zve: 100000 }).reponse).toMatch(/^Keine Prämie/);
  });
  it('Strom im Jahr : Winter teurer als mild, Frost teurer als Winter', () => {
    const v = M.MODELLE.find((x) => x.verbrauch)!.verbrauch!;
    expect(M.stromJahr(v, 12000, 'kurz', 70)).toBeGreaterThan(M.stromJahr(v, 12000, 'winter', 70));
    expect(M.stromJahr(v, 12000, 'winter', 70)).toBeGreaterThan(M.stromJahr(v, 12000, 'mild', 70));
  });
  it('Vergleich : das Urteil widerspricht der Tabelle nie, jedes Paar, fehlende Werte ohne Urteil', () => {
    for (const a of M.MODELLE) for (const b of M.MODELLE) if (a.id < b.id) {
      const u = urteil([a, b]).join(' ');
      expect(u).not.toMatch(/NaN|undefined|null/);
      if (a.preis !== b.preis) expect(u).toContain(`Günstiger: ${M.name(a.preis < b.preis ? a : b)}`);
      if (a.wltp !== b.wltp) expect(u).toContain(`Weiter: ${M.name(a.wltp > b.wltp ? a : b)}`);
      if (!a.dc_min || !b.dc_min) expect(u).not.toContain('Schneller am Schnelllader');
      expect(zeilen([a, b]).every((z) => z.length === 3)).toBe(true);
    }
  });
  it('englische Seite : englische Formate', () => { expect(cas('wallbox', 'en').rows[0][1]).toMatch(/^€\d/); expect(cas('wallbox', 'de').rows[0][1]).toMatch(/\d\s€$/); });
});
