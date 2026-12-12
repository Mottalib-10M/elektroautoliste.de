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
  it('englische Seite : englische Formate', () => { expect(cas('wallbox', 'en').rows[0][1]).toMatch(/^€\d/); expect(cas('wallbox', 'de').rows[0][1]).toMatch(/\d\s€$/); });
});
