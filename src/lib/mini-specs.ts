/** Mini-Rechner (RECETTE §9.3) : eine Datei je Thema in lib/minis/<kind>.ts, hier automatisch geladen.
 *  Jede Datei exportiert default (lang) => MiniSpec und ruft den Motor (lib/engine), nie eine zweite Rechnung. */
import type { MiniSpec } from './mini-types';
type Factory = (l: 'de' | 'en') => MiniSpec;
const mods = import.meta.glob<{ default: Factory }>(['./minis/*.ts', '!./minis/_*.ts'], { eager: true });
export const MINIS: Record<string, Factory> = Object.fromEntries(Object.entries(mods).map(([f, m]) => [f.split('/').pop()!.replace(/\.ts$/, ''), m.default]));

/** Sujets décrits (tests/trame-2026-11-26c.test.ts : chaque spec part de params.exemple). */
export const KINDS = () => Object.keys(MINIS);

/** Une spec par sujet et langue, toujours le même objet (trame 2026-11-27, défauts 34, 37). */
const DEJA = new Map<string, MiniSpec>();
export function getSpec(kind: string, lang: string): MiniSpec {
  const f = MINIS[kind];
  if (!f) throw new Error(`Mini-Rechner unbekannt : ${kind} (maak src/lib/minis/${kind}.ts)`);
  const l = lang === 'en' ? 'en' : 'de';
  const k = `${kind}|${l}`;
  if (!DEJA.has(k)) DEJA.set(k, f(l));
  return DEJA.get(k)!;
}
