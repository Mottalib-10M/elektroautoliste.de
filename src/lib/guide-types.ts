/** Une page = un fichier : src/content/seiten/<id>.ts (Ratgeber) ou src/content/modelle/<id>.ts (Modellseite).
 *  Beide Sprachen, Text, FAQ, Quellen, Rechner, Links. */
import type { SourceKey, Params, Modell } from './engine/params';
export type Lang = 'de' | 'en';
export type Group = 'waehlen' | 'kosten' | 'laden' | 'vergleich';
export interface FAQ { q: string; a: string }
export interface Helpers {
  lang: Lang;
  a: (id: string, text: string) => string;
  eur: (n: number, decimals?: number) => string;
  num: (n: number, decimals?: number) => string;
  pct: (x: number, decimals?: number) => string;
  date: (iso: string) => string;
  table: (headers: string[], rows: Array<Array<string | number>>, caption?: string) => string;
  /** Tabelle der Modelle (Name mit Link, Listenpreis ab, WLTP, Akku, DC-Laden, Neuzulassungen). */
  modelle: (liste: Modell[], caption: string) => string;
  /** Fotokarten der Modelle (Foto, Name, Preis ab, WLTP), mit Bildnachweis. */
  karten: (liste: Modell[]) => string;
  src: (key: SourceKey, text?: string) => string;
  name: (m: Modell) => string;
  m: (id: string) => Modell;
  P: Params;
  M: typeof import('./engine/index');
}
export interface PageText {
  slug: string; nav: string; menu: string; card: string;
  /** 50 à 60 caractères, terme-clé en tête, année (MASTERFACTORY §11). */
  title: string;
  /** 150 à 160 caractères. */
  description: string;
  h1: string;
  intro: string;
  /** Bloc citable : UN paragraphe d'au moins 120 mots (§21). */
  resume: (h: Helpers) => string;
  faqs: (h: Helpers) => FAQ[];
  body: (h: Helpers) => string;
}
export interface PageDef { id: string; group: Group; order: number;
  /** Rechner der Seite ; fehlt er, zeigt die Seite die Modelle in `liste` als sortierbare Liste (Umbau 2026-12-12). */
  mini?: string; liste?: string[]; sortiere?: 'preis' | 'wltp' | 'winter' | 'kofferraum';
  /** Seite nicht indexieren (Prämie-Rechner : gleiche Suchanfrage wie stromerpraemie.de, IV.8.4). */ /** Keine englische Fassung. */ nurDe?: boolean; noindex?: boolean; related: string[]; sources: SourceKey[];
  /** Valeurs données par la page à l'outil (comparatif : les modèles comparés). */
  defaults?: Record<string, number>; locked?: string[]; de: PageText; en: PageText }
export const definePage = (g: PageDef): PageDef => g;
/** Ratgeber nur auf Deutsch (Grenze 100 Seiten) : keine englische Adresse ; `en` zeigt auf denselben Text, damit Titel und Links nie fehlen. */
export const defineNurDe = (g: Omit<PageDef, 'en' | 'nurDe'>): PageDef => ({ ...g, nurDe: true, en: g.de });
/** Modellseite : Daten aus modelle.json, Text hier (eigener Text je Modell, §6). */
export interface ModelText { title: string; description: string; h1: string; intro: string;
  resume: (h: Helpers, m: Modell) => string; faqs: (h: Helpers, m: Modell) => FAQ[]; body: (h: Helpers, m: Modell) => string }
export interface ModelDef { id: string; related: string[]; sources: SourceKey[]; de: ModelText; en: ModelText }
export const defineModel = (g: ModelDef): ModelDef => g;
/** Seiten nur auf Deutsch (Umbau 2026-12-12) : Vergleich « A vs B », Marke, Liste nach Bedarf. Die Modelle der Seite
 *  stehen in `modelle` (Ids) ; der Text bekommt sie als Liste in derselben Reihenfolge. */
export type DeKind = 'vergleich' | 'marke' | 'liste';
export interface DeText { title: string; description: string; h1: string; intro: string;
  /** Bloc citable : UN paragraphe d'au moins 120 mots (§21). */
  resume: (h: Helpers, ms: Modell[]) => string; faqs: (h: Helpers, ms: Modell[]) => FAQ[]; body: (h: Helpers, ms: Modell[]) => string;
  /** Menü und Karten. */ nav: string; card: string }
export interface DeSeiteDef { id: string; kind: DeKind; modelle: string[]; related: string[]; sources: SourceKey[];
  /** Liste : Sortierung beim Öffnen. */ sortiere?: 'preis' | 'wltp' | 'winter' | 'kofferraum'; de: DeText }
export const defineDe = (g: DeSeiteDef): DeSeiteDef => g;
