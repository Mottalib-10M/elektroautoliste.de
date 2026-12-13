import { expect, it } from 'vitest';
import { fuerWen, gewinner } from '../src/lib/vergleich';
import { modellById } from '../src/lib/engine/ea';
import { VERGLEICHE } from '../src/lib/vergleiche-index';
import { FUER_WEN } from '../src/content/fuer-wen';

const rat = (a: string, b: string) => fuerWen([modellById(a)!, modellById(b)!]).map(([, t]) => t);

it('rät nicht zur Langstrecke bei kleinem Abstand oder kleiner Reichweite', () => {
  for (const b of ['renault-twingo', 'hyundai-inster', 'renault-5']) expect(rat('dacia-spring', b).join(' ')).not.toContain('lange Strecken');
});
it('rät weiter zur Langstrecke, wenn Abstand und Reichweite groß sind', () => {
  expect(rat('tesla-model-3', 'dacia-spring')[0]).toContain('lange Strecken');
});
it('Schnellladen ab Werk zählt, wenn das andere Modell Aufpreis verlangt ; ohne Angabe kein Rat', () => {
  expect(rat('dacia-spring', 'leapmotor-t03')[1]).toContain('zu Hause nicht laden');
  expect(rat('hyundai-inster', 'kia-ev2').join(' ')).not.toContain('zu Hause nicht laden');
});

it('geschriebene Vergleiche : ein eigener Satz je Auto, keiner doppelt, auch nicht mit anderen Zahlen', () => {
  const duelle = VERGLEICHE.filter((v) => v.id in FUER_WEN || v.modelle.length === 2);
  expect(Object.keys(FUER_WEN).sort()).toEqual(duelle.map((v) => v.id).sort());
  const saetze = duelle.flatMap((v) => FUER_WEN[v.id](modellById(v.modelle[0])!, modellById(v.modelle[1])!));
  for (const s of saetze) { expect(s.length).toBeGreaterThan(60); expect(s).not.toMatch(/NaN|undefined|null|-\d|Budget knapp|deutlich vorn/); }
  expect(new Set(saetze.map((s) => s.replace(/[\d.,]+/g, '#'))).size).toBe(saetze.length);
});

it('kein Sieger beim Kofferraum, wenn der Spring (ohne Abdeckung gemessen) dabei ist', () => {
  const titel = (b: string) => gewinner([modellById('dacia-spring')!, modellById(b)!]).map((g) => g.titel);
  for (const b of ['renault-twingo', 'hyundai-inster', 'renault-5']) expect(titel(b)).not.toContain('Mehr Kofferraum');
  expect(gewinner([modellById('renault-5')!, modellById('hyundai-inster')!]).map((g) => g.titel)).toContain('Mehr Kofferraum');
});
