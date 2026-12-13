import { expect, it } from 'vitest';
import { fuerWen } from '../src/lib/vergleich';
import { modellById } from '../src/lib/engine/ea';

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
