/** Schreibhilfen (`Helpers`) für den Text jeder Seite : Links, Zahlen in der Sprache der Seite, Motor, Modelltabellen. */
import { route, hatSeite, type Locale } from '../i18n/routes';
import { P, type SourceKey } from './engine/params';
import * as M from './engine/index';
import type { Helpers } from './guide-types';
import { formatMoney, formatNumber, formatPercent, displayDate } from './format';
import { tableHtml } from './tableaux';
import { LANG_TAGS } from '../data/site-config';
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
export function helpers(lang: Locale): Helpers {
  const de = lang === 'de';
  const eur = (n: number, d = 0) => formatMoney(n, d, lang);
  const num = (n: number, d = 0) => formatNumber(n, d, lang);
  const table: Helpers['table'] = (headers, rows, caption) => `<div class="not-prose my-6">${tableHtml(headers, rows.map((r) => r.map((c) => (typeof c === 'number' ? num(c) : c))), { caption, html: true })}</div>`;
  const nameLink = (m: M.Modell) => `<a href="${M.modellHref(m)}">${esc(M.name(m))}</a>`;
  return {
    lang, P, M, eur, num, table, name: M.name,
    m: (id) => { const x = M.modellById(id); if (!x) throw new Error(`Modell unbekannt : ${id}`); return x; },
    a: (id, text) => (hatSeite(id) ? `<a href="${route(id, lang)}">${text}</a>` : M.modellById(id) ? `<a href="${M.modellHref(M.modellById(id)!)}">${text}</a>` : text),
    pct: (x, d = 0) => formatPercent(x / 100, d, lang),
    date: (iso) => displayDate(iso, LANG_TAGS[lang]),
    src: (key: SourceKey, text?: string) => `<a href="${P.sources[key].url}" target="_blank" rel="nofollow noopener noreferrer">${text ?? P.sources[key].label[lang]}</a>`,
    modelle: (liste, caption) => table(
      de ? ['Modell', 'Listenpreis ab', 'WLTP-Reichweite', 'Akku', 'Laden DC bis', 'Neuzulassungen 2026'] : ['Model', 'List price from', 'WLTP range', 'Battery', 'DC charging up to', 'Registrations 2026'],
      liste.map((m) => [nameLink(m), eur(m.preis), `${num(m.wltp)} km`, m.akku ? `${num(m.akku, m.akku % 1 ? 1 : 0)} kWh` : '–', m.dc_kw ? `${num(m.dc_kw)} kW` : m.dc_option_kw ? (de ? `Option, ${num(m.dc_option_kw)} kW` : `option, ${num(m.dc_option_kw)} kW`) : (de ? 'nicht veröffentlicht' : 'not published'), m.kba ? num(m.kba) : (de ? 'nicht einzeln erfasst' : 'not listed separately')]), caption),
    karten: (liste) => `<div class="not-prose my-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3" data-chrome>${liste.filter((m) => hatSeite(m.id)).map((m) => `<article class="group relative overflow-hidden rounded-xl border border-navy-200 bg-white hover:border-accent-500"><figure class="m-0"><img src="${m.foto.datei.replace('/modelle/', '/modelle/klein/')}" width="480" height="${Math.round((m.foto.hoehe * 480) / m.foto.breite)}" alt="${esc(m.foto.alt[lang])}" decoding="async" class="aspect-[3/2] w-full object-cover" /></figure><h3 class="m-0 px-3 pb-1 pt-2 text-base font-semibold text-navy-900"><a href="${route(m.id, lang)}" class="after:absolute after:inset-0 group-hover:text-accent-700">${esc(M.name(m))}</a></h3><p class="m-0 px-3 text-sm text-navy-700">${de ? 'ab' : 'from'} ${eur(m.preis)} · ${num(m.wltp)} km WLTP</p><p class="m-0 px-3 pb-3 pt-1 text-xs text-navy-600">${de ? 'Foto' : 'Photo'}: ${esc(m.foto.autor)}, ${esc(m.foto.lizenz)}</p></article>`).join('')}</div>`,
  };
}
