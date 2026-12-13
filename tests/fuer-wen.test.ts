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
