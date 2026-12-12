/** Quellenliste einer Seite : Name, Veröffentlichungsdatum (oder « ohne Datum ») und Lesedatum (MASTERFACTORY §17.9 Punkt 7). */
import { P, type SourceKey } from './engine/params';
import { displayDate } from './format';
import { LANG_TAGS } from '../data/site-config';
type Src = { url: string; label: Record<string, string>; published?: string; retrieved?: string };
export function bronnen(keys: SourceKey[], lang: 'de' | 'en', extra: Array<{ name: string; url: string }> = []) {
  const d = (iso: string) => displayDate(iso, LANG_TAGS[lang]);
  const de = lang === 'de';
  return [...keys.map((k) => { const s = P.sources[k] as Src; const pub = s.published ? (de ? `veröffentlicht am ${d(s.published)}` : `published ${d(s.published)}`) : (de ? 'ohne Veröffentlichungsdatum' : 'no publication date');
    return { name: `${s.label[lang]} (${pub}, ${de ? 'gelesen am' : 'read on'} ${d(s.retrieved ?? P.retrieved_at)})`, url: s.url }; }), ...extra];
}
