import { makeRouter, type RouteDef } from './routes-core';
import { PAGES, MODEL_PAGES, DE_PAGES } from '../lib/guides';
export const LOCALES = ['de', 'en'] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = 'de';
const R = (id: string, de: string, en: string, noindex = false): RouteDef<Locale> => ({ id, paths: { de: `/de/${de}/`, en: `/en/${en}/` }, ...(noindex ? { noindex } : {}) });
/** Modellseiten, Vergleiche, Marken und neue Listen nur auf Deutsch (Umbau 2026-12-12, Grenze 100 Seiten). Kernseiten ; Ratgeber aus src/content/seiten, Modellseiten aus src/content/modelle (gleicher Slug in beiden Sprachen). */
const CORE: RouteDef<Locale>[] = [
  { id: 'home', paths: { de: '/de/', en: '/en/' } },
  R('method', 'methodik', 'method'),
  { id: 'eigener-vergleich', paths: { de: '/de/eigener-vergleich/' } },
  { id: 'alle-modelle', paths: { de: '/de/alle-modelle/' } },
  R('about', 'ueber-uns', 'about'),
  R('widget', 'widget', 'widget', true),
  R('contact', 'kontakt', 'contact', true),
  R('editorial', 'redaktionsgrundsaetze', 'editorial-policy', true),
  R('privacy', 'datenschutz', 'privacy', true),
  R('terms', 'impressum', 'legal-notice', true),
  R('cookies', 'cookies', 'cookies', true),
];
export const ROUTES: RouteDef<Locale>[] = [CORE[0], ...PAGES.map((p) => (p.nurDe ? { id: p.id, paths: { de: `/de/${p.de.slug}/` }, ...(p.noindex ? { noindex: true } : {}) } : R(p.id, p.de.slug, p.en.slug, p.noindex))), ...MODEL_PAGES.map((m) => ({ id: m.id, paths: { de: `/de/${m.id}/` } })), ...DE_PAGES.map((p) => ({ id: p.id, paths: { de: `/de/${p.id}/` } })), ...CORE.slice(1)];
export const { NOINDEX_PATHS, route, altPaths } = makeRouter(LOCALES, ROUTES);
export const hatSeite = (id: string) => ROUTES.some((r) => r.id === id);
