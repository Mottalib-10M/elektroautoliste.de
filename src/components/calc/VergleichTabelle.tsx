/** Tabelle, Urteil und « für wen » eines Vergleichs (2 oder 3 Modelle) : dieselbe Darstellung in den geschriebenen
 *  Vergleichen (statisch) und im Rechner « Eigener Vergleich ». Symmetrisch : zwei Modelle links und rechts, die Angabe
 *  in der Mitte ; auf dem Telefon und bei drei Modellen steht die Angabe mittig über den Werten. */
import type { Modell } from '../../lib/engine/params';
import { name, modellHref } from '../../lib/engine/ea';
import { zeilen, urteil, fuerWen, gewinner, winterKm } from '../../lib/vergleich';
import { formatMoney, formatNumber } from '../../lib/format';

export function Tabelle({ ms }: { ms: Modell[] }) {
  return (
    <div data-vergleich-tabelle className={`vgl ${ms.length === 3 ? 'drei' : 'zwei'}`}>
      <div className="vgl-zeile vgl-kopf">{ms.map((m) => <span key={m.id}>{name(m)}</span>)}</div>
      {zeilen(ms).map(([l, ...w]) => (
        <div key={l} className="vgl-zeile">
          <p className="vgl-lbl">{l}</p>
          {w.map((x, i) => <span key={i} className={x === 'nicht veröffentlicht' ? 'italic !font-normal text-navy-600' : ''}>{x}</span>)}
        </div>
      ))}
    </div>
  );
}

export function Urteil({ ms }: { ms: Modell[] }) {
  return <ul data-urteil className="m-0 list-none space-y-1.5 p-0 text-sm text-navy-900">{urteil(ms).map((u) => { const [k, ...r] = u.split(': '); return <li key={u}><strong>{k}:</strong> {r.join(': ')}</li>; })}</ul>;
}

/** `texte` : von Hand geschriebene Sätze (geschriebene Vergleiche) ; ohne sie gilt die automatische Regel (« Eigener Vergleich »). */
export function FuerWen({ ms, texte }: { ms: Modell[]; texte?: string[] }) {
  const saetze: [Modell, string][] = texte ? ms.map((m, i) => [m, texte[i]]) : fuerWen(ms).map(([m, t]) => [m, t.replace(`${name(m)} `, '')]);
  return <ul className="m-0 list-none space-y-2 p-0 text-sm text-navy-900">{saetze.map(([m, t]) => <li key={m.id}><a href={modellHref(m)} className="font-semibold text-accent-700 underline">{name(m)}</a>: {t}</li>)}</ul>;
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
        <span><b>{typeof m.dc_kw === 'number' ? `${formatNumber(m.dc_kw, 0, 'de')} kW` : m.dc_option_kw ? 'Aufpreis' : 'k. A.'}</b>Schnellladen</span>
      </div>
      <span className="mt-1 block text-xs text-navy-500">Foto: <a href={m.foto.quelle} target="_blank" rel="nofollow noopener" className="underline">{m.foto.autor}</a>, <a href={m.foto.lizenzUrl} target="_blank" rel="nofollow noopener" className="underline">{m.foto.lizenz}</a></span>
    </figure>
  );
  return ms.length === 2
    ? <div className="duell">{fig(ms[0])}<div className="duell-vs" aria-hidden="true">vs</div>{fig(ms[1])}</div>
    : <div className="duell drei">{ms.map(fig)}</div>;
}

/** Kurzes Urteil als Kacheln (wer vorn liegt und um wie viel). */
export function Gewinner({ ms }: { ms: Modell[] }) {
  return (
    <div className="eckdaten">
      <h2 className="mb-3 text-xl font-bold text-navy-900">Kurzes Urteil aus den Zahlen</h2>
      <div className="eckdaten-grid eckdaten-mitte">{gewinner(ms).map((g) => <div key={g.titel}><div className="eckdaten-lbl">{g.titel}</div><div className="eckdaten-wert !text-lg">{g.m.name}</div><div className="text-xs text-navy-600">{g.detail}</div></div>)}</div>
    </div>
  );
}
