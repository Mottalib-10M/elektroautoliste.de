/** Paramètres du site, typés (MASTERFACTORY §4) : params-2026.json (règles, prix, sources), modelle.json (modèles). */
import raw from '../../data/params-2026.json';
import modelle from '../../data/modelle.json';
export type SourceKey = keyof typeof raw.sources;
export type Params = typeof raw;
export const P = raw;
export type Segment = 'klein' | 'kompakt' | 'suv' | 'limousine' | 'van' | 'sport';
export interface Quelle { feld: string; url: string; titel: string; stand: string | null; gelesen: string; typ: string }
export interface Foto { datei: string; breite: number; hoehe: number; alt: { de: string; en: string }; autor: string; lizenz: string; lizenzUrl: string; quelle: string; jahr: string }
export interface Modell {
  id: string; marke: string; name: string; segment: Segment;
  /** Nur bei segment « limousine » : die gezeigte Version ist ein Kombi. */
  kombi?: boolean;
  /** true = eigene Modellseite ; sonst nur Karte im Katalog « Alle Modelle » und Eigener Vergleich. */
  seite?: boolean;
  /** 0 = das KBA weist das Modell nicht einzeln aus. Neuzulassungen Januar bis Monat `KBA.bis_monat` 2026 (KBA FZ10) ; Rang 1 = am meisten zugelassen. */
  kba: number; rang: number;
  version: string; preis: number; wltp: number; akku: number | null; akku_art: string | null; verbrauch: number | null;
  dc_kw: number | null;
  /** DC-Schnellladen nur gegen Aufpreis : Leistung der Option (dc_kw ist dann null). */
  dc_option_kw: number | null; dc_min: number | null; ac_kw: number | null; kw: number | null; antrieb: string | null;
  laenge: number | null; kofferraum: number | null; sitze: number | null;
  max_version: string | null; max_preis: number | null; max_wltp: number | null;
  quellen: Quelle[]; foto: Foto; hinweise: Array<{ text: string; url: string }>;
}
export const KBA = modelle as unknown as { quelle: string; bis_monat: number; bis_text: { de: string; en: string }; veroeffentlicht: string; preise_gelesen: string; modelle: Modell[] };
