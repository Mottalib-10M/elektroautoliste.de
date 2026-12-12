/** Register der Seiten : jede Datei in src/content/seiten ist eine Ratgeberseite, jede in src/content/modelle eine Modellseite. */
import type { PageDef, ModelDef, Group, DeSeiteDef } from './guide-types';
const mods = import.meta.glob<{ default: PageDef }>('../content/seiten/*.ts', { eager: true });
const mmods = import.meta.glob<{ default: ModelDef }>('../content/modelle/*.ts', { eager: true });
const pruefe = <T extends { id: string }>(file: string, g: T) => { const base = file.split('/').pop()!.replace(/\.ts$/, ''); if (g.id !== base) throw new Error(`${file}: id « ${g.id} » ≠ Dateiname`); return g; };
export const PAGES: PageDef[] = Object.entries(mods).map(([f, m]) => pruefe(f, m.default)).sort((a, b) => a.order - b.order || a.id.localeCompare(b.id));
export const MODEL_PAGES: ModelDef[] = Object.entries(mmods).map(([f, m]) => pruefe(f, m.default));
const dmods = import.meta.glob<{ default: DeSeiteDef }>(['../content/vergleiche/*.ts', '../content/marken/*.ts', '../content/listen/*.ts'], { eager: true });
export const DE_PAGES: DeSeiteDef[] = Object.entries(dmods).map(([f, m]) => pruefe(f, m.default));
export const dePageById = (id: string) => DE_PAGES.find((p) => p.id === id);
export const GROUPS: Group[] = ['waehlen', 'kosten', 'laden', 'vergleich'];
export const pageById = (id: string) => PAGES.find((p) => p.id === id);
export const modelPageById = (id: string) => MODEL_PAGES.find((p) => p.id === id);
