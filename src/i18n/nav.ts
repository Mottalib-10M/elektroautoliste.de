import { route, type Locale } from './routes';
import { PAGES, MODEL_PAGES, DE_PAGES, pageById, dePageById } from '../lib/guides';
import { MODELLE, name, modellById } from '../lib/engine/ea';
export interface NavLink { href: string; label: string } export interface NavCategory { label: string; links: NavLink[] }
const CORE: Record<Locale, Record<string, string>> = {
  de: { 'alle-modelle': 'Alle Elektroautos', 'eigener-vergleich': 'Eigener Vergleich', home: 'Elektroauto Liste 2026', method: 'Methodik und Quellen', about: 'Über uns', widget: 'Rechner einbinden', contact: 'Kontakt', editorial: 'Redaktionsgrundsätze', privacy: 'Datenschutz', terms: 'Impressum', cookies: 'Cookies' },
  en: { 'alle-modelle': 'All electric cars (German)', 'eigener-vergleich': 'Your own comparison (German)', home: 'Electric car list 2026', method: 'Method and sources', about: 'About', widget: 'Embed the calculator', contact: 'Contact', editorial: 'Editorial policy', privacy: 'Privacy', terms: 'Legal notice', cookies: 'Cookies' },
};
export const label = (id: string, lang: Locale) => CORE[lang][id] ?? pageById(id)?.[lang].nav ?? dePageById(id)?.de.nav ?? (modellById(id) ? name(modellById(id)!) : id);
const link = (id: string, lang: Locale): NavLink => ({ href: route(id, lang), label: label(id, lang) });
/** Menü nach Situation des Lesers (Trame 2026-11-25) : höchstens 7 Einträge, je Rubrik höchstens 7 Links ; die Modelle über die Auswahl « Ihr Modell ». */
const SITUATIONEN: Record<Locale, Array<{ label: string; sub: string; group: string }>> = {
  de: [
    { label: 'Auto finden', sub: 'Welches Elektroauto passt zu mir?', group: 'waehlen' },
    { label: 'Vergleiche', sub: 'Zwei, drei Modelle nebeneinander', group: 'vergleich' },
    { label: 'Kosten', sub: 'Was kostet es im Monat und im Jahr?', group: 'kosten' },
    { label: 'Laden', sub: 'Zu Hause, Wallbox, Ladesäule', group: 'laden' },
  ],
  en: [
    { label: 'Find a car', sub: 'Which electric car suits me?', group: 'waehlen' },
    { label: 'Comparisons', sub: 'Two or three models side by side', group: 'vergleich' },
    { label: 'Costs', sub: 'What does it cost a month and a year?', group: 'kosten' },
    { label: 'Charging', sub: 'At home, wallbox, public chargers', group: 'laden' },
  ],
};
export const navCategories = (lang: Locale): Array<NavCategory & { sub: string }> => SITUATIONEN[lang].map((c) => ({ label: c.label, sub: c.sub,
  links: [...(c.group === 'waehlen' && lang === 'de' ? [link('alle-modelle', lang)] : []), ...PAGES.filter((p) => !(lang === 'de' && p.id === 'elektroauto-gebraucht') && p.group === c.group && !p.noindex && !(p.nurDe && lang === 'en')).map((p) => ({ href: route(p.id, lang), label: p[lang].menu })),
    ...(c.group === 'kosten' ? [link('praemie-rechner', lang)] : []),
    ...(lang === 'de' && c.group === 'waehlen' ? LISTEN.map((id) => link(id, lang)) : []),
    ...(lang === 'de' && c.group === 'vergleich' ? [link('eigener-vergleich', lang), ...BELIEBT.map((id) => link(id, lang))] : [])].slice(0, 7) }));
/** Listen im Menü (Platz für sieben Links je Rubrik ; Gebraucht und Familienauto stehen auf der Startseite). */
const LISTEN = ['elektroauto-unter-30000-euro', 'chinesische-elektroautos'];
/** Meistgesuchte Paare (Suchvolumen, dann KBA) : im Menü und auf der Startseite zuerst. */
export const BELIEBT = ['tesla-model-y-vs-skoda-elroq', 'dacia-spring-vs-leapmotor-t03', 'skoda-elroq-vs-skoda-epiq', 'renault-5-vs-vw-id-polo', 'vw-id3-vs-cupra-born'].filter((id) => DE_PAGES.some((p) => p.id === id));
export const navDirect = (_lang: Locale): NavLink[] => [];
/** Auswahl « Ihr Modell » im Menü : jede Modellseite, nach Marke sortiert. */
export const navChoix = (lang: Locale) => ({ label: lang === 'de' ? 'Ihr Modell' : 'Your model', choisir: lang === 'de' ? 'Modell wählen' : 'Choose a model',
  options: MODELLE.filter((m) => MODEL_PAGES.some((p) => p.id === m.id)).map((m) => ({ href: route(m.id, lang), label: name(m) })).sort((a, b) => a.label.localeCompare(b.label, 'de')) });
export const footerColumns = (lang: Locale): NavCategory[] => [...navCategories(lang),
  { label: lang === 'de' ? 'Modelle' : 'Models', links: navChoix(lang).options },
  ...(lang === 'de' ? [{ label: 'Marken', links: DE_PAGES.filter((p) => p.kind === 'marke').map((p) => link(p.id, lang)) }, { label: 'Alle Vergleiche', links: [link('eigener-vergleich', lang), ...DE_PAGES.filter((p) => p.kind === 'vergleich').map((p) => link(p.id, lang))] }] : []),
  { label: lang === 'de' ? 'Die Seite' : 'Site', links: ['home', 'method', 'about', 'contact', 'editorial', 'widget', 'terms', 'privacy', 'cookies'].map((i) => link(i, lang)) }];
export const popularLinks = (_lang: Locale): NavLink[] => [];
