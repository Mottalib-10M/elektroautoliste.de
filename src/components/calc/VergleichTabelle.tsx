/** Tabelle, Urteil und « für wen » eines Vergleichs (2 oder 3 Modelle) : dieselbe Darstellung in den geschriebenen
 *  Vergleichen (statisch) und im Rechner « Eigener Vergleich ». Auf dem Telefon : Angabe über den Werten, eine Spalte je Modell. */
import type { Modell } from '../../lib/engine/params';
import { name, modellHref } from '../../lib/engine/ea';
import { zeilen, urteil, fuerWen, gewinner, winterKm } from '../../lib/vergleich';
import { formatMoney, formatNumber } from '../../lib/format';

export function Tabelle({ ms }: { ms: Modell[] }) {
  const cols = ms.length === 3 ? 'grid-cols-3' : 'grid-cols-2';
  return (
    <div data-chrome data-vergleich-tabelle className="rounded-xl border border-navy-200">
      <div className={`grid ${cols} gap-2 border-b-2 border-accent-700 bg-navy-50 px-3 py-2 text-sm font-bold text-navy-900`}>{ms.map((m) => <span key={m.id}>{name(m)}</span>)}</div>
      {zeilen(ms).map(([l, ...w]) => (
        <div key={l} className="border-b border-navy-100 px-3 py-2 last:border-b-0">
          <p className="text-xs font-medium text-navy-600">{l}</p>
          <div className={`grid ${cols} gap-2 text-sm tabular-nums text-navy-900`}>{w.map((x, i) => <span key={i} className={x === 'nicht veröffentlicht' ? 'italic text-navy-600' : ''}>{x}</span>)}</div>
        </div>
      ))}
    </div>
  );
}

export function Urteil({ ms }: { ms: Modell[] }) {
  return <ul data-urteil className="m-0 list-none space-y-1.5 p-0 text-sm text-navy-900">{urteil(ms).map((u) => { const [k, ...r] = u.split(': '); return <li key={u}><strong>{k}:</strong> {r.join(': ')}</li>; })}</ul>;
}

export function FuerWen({ ms }: { ms: Modell[] }) {
  return <ul className="m-0 list-none space-y-2 p-0 text-sm text-navy-900">{fuerWen(ms).map(([m, t]) => <li key={m.id}><a href={modellHref(m)} className="font-semibold text-accent-700 underline">{name(m)}</a>: {t.replace(`${name(m)} `, '')}</li>)}</ul>;
}

/** Kopf eines Vergleichs : die Fotos einander gegenüber, Name, Preis, Winterreichweite, Schnellladen. */
export function Duell({ ms, eager = false }: { ms: Modell[]; eager?: boolean }) {
  const fig = (m: Modell) => (
    <figure key={m.id}>
      <img src={m.foto.datei} width={m.foto.breite} height={m.foto.hoehe} alt={m.foto.alt.de} loading={eager ? 'eager' : 'lazy'} decoding="async" />
      <a href={modellHref(m)} className="duell-name">{name(m)}</a>
      <div className="duell-zahlen">
        <span><b>{formatMoney(m.preis, 0, 'de')}</b>Listenpreis ab</span>
        <span><b>{formatNumber(winterKm(m), 0, 'de')} km</b>im Winter</span>
        <span><b>{typeof m.dc_kw === 'number' ? `${formatNumber(m.dc_kw, 0, 'de')} kW` : m.dc_option_kw ? 'Option' : 'k. A.'}</b>Schnellladen</span>
      </div>
      <span className="mt-1 block text-xs text-navy-500">Foto: <a href={m.foto.quelle} target="_blank" rel="nofollow noopener" className="underline">{m.foto.autor}</a>, <a href={m.foto.lizenzUrl} target="_blank" rel="nofollow noopener" className="underline">{m.foto.lizenz}</a></span>
    </figure>
  );
  return ms.length === 2
    ? <div data-chrome className="duell">{fig(ms[0])}<div className="duell-vs" aria-hidden="true">vs</div>{fig(ms[1])}</div>
    : <div data-chrome className="duell drei">{ms.map(fig)}</div>;
}

/** Kurzes Urteil als Kacheln (wer vorn liegt und um wie viel). */
export function Gewinner({ ms }: { ms: Modell[] }) {
  return (
    <div className="eckdaten">
      <h2 className="mb-3 text-xl font-bold text-navy-900">Kurzes Urteil aus den Zahlen</h2>
      <div className="eckdaten-grid">{gewinner(ms).map((g) => <div key={g.titel}><div className="eckdaten-lbl">{g.titel}</div><div className="eckdaten-wert !text-lg">{g.m.name}</div><div className="text-xs text-navy-600">{g.detail}</div></div>)}</div>
    </div>
  );
}
