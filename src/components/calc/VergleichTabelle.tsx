/** Tabelle, Urteil und « für wen » eines Vergleichs (2 oder 3 Modelle) : dieselbe Darstellung in den geschriebenen
 *  Vergleichen (statisch) und im Rechner « Eigener Vergleich ». Auf dem Telefon : Angabe über den Werten, eine Spalte je Modell. */
import type { Modell } from '../../lib/engine/params';
import { name } from '../../lib/engine/ea';
import { zeilen, urteil, fuerWen } from '../../lib/vergleich';

export function Fotos({ ms }: { ms: Modell[] }) {
  return (
    <div data-chrome className={`grid gap-3 ${ms.length === 3 ? 'grid-cols-3' : 'grid-cols-2'}`}>
      {ms.map((m) => (
        <figure key={m.id} className="m-0">
          <img src={m.foto.datei} width={m.foto.breite} height={m.foto.hoehe} alt={m.foto.alt.de} className="h-auto w-full rounded-lg border border-navy-200 object-cover" loading="lazy" />
          <figcaption className="mt-1 text-xs text-navy-600"><a href={`/de/${m.id}/`} className="font-semibold text-accent-700 underline">{name(m)}</a><br />Foto: <a href={m.foto.quelle} target="_blank" rel="nofollow noopener" className="underline">{m.foto.autor}</a>, <a href={m.foto.lizenzUrl} target="_blank" rel="nofollow noopener" className="underline">{m.foto.lizenz}</a></figcaption>
        </figure>
      ))}
    </div>
  );
}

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
  return <ul className="m-0 list-none space-y-2 p-0 text-sm text-navy-900">{fuerWen(ms).map(([m, t]) => <li key={m.id}><a href={`/de/${m.id}/`} className="font-semibold text-accent-700 underline">{name(m)}</a>: {t.replace(`${name(m)} `, '')}</li>)}</ul>;
}
