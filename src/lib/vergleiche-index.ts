/** Alle geschriebenen Vergleiche (Paar- und Dreiervergleiche) : Modelle, Titel, Adresse. Für den Rechner « Eigener
 *  Vergleich » (Link auf die ausführliche Seite) und die Listen « Vergleiche mit diesem Modell ». */
import { DE_PAGES, PAGES } from './guides';
import { route } from '../i18n/routes';
export interface VergleichEintrag { id: string; modelle: string[]; titel: string; href: string }
export const VERGLEICHE: VergleichEintrag[] = [
  ...DE_PAGES.filter((p) => p.kind === 'vergleich').map((p) => ({ id: p.id, modelle: p.modelle, titel: p.de.nav, href: route(p.id, 'de') })),
  ...PAGES.filter((p) => p.group === 'vergleich' && p.liste).map((p) => ({ id: p.id, modelle: p.liste!, titel: p.de.nav, href: route(p.id, 'de') })),
];
export const paarKey = (ids: string[]) => [...ids].sort().join('|');
export const geschrieben = (): Record<string, [string, string]> => Object.fromEntries(VERGLEICHE.map((v) => [paarKey(v.modelle), [v.titel, v.href]]));
export const vergleicheMit = (id: string) => VERGLEICHE.filter((v) => v.modelle.includes(id));
