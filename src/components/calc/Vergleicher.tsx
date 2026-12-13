/** Rechner « Eigener Vergleich » : zwei oder drei Modelle wählen, gleiche Tabelle und gleiches Urteil wie die
 *  geschriebenen Vergleiche. Zustand in der Adresse (?a=…&b=…&c=…), damit der Link geteilt werden kann ; keine eigene
 *  Seite je Paar (canonical ohne Parameter). Gibt es zum Paar einen geschriebenen Vergleich, wird er verlinkt. */
import { useEffect, useState } from 'react';
import { MODELLE, modellById, name } from '../../lib/engine/ea';
import { Duell, Gewinner, Tabelle, Urteil, FuerWen } from './VergleichTabelle';

const OPTS = [...MODELLE].sort((a, b) => name(a).localeCompare(name(b), 'de'));
const key = (ids: string[]) => [...ids].sort().join('|');

export default function Vergleicher({ start, geschrieben }: { start: string[]; geschrieben: Record<string, [string, string]> }) {
  const [ids, setIds] = useState<string[]>(start);
  useEffect(() => {
    const q = new URLSearchParams(location.search);
    const v = ['a', 'b', 'c'].map((k) => q.get(k)).filter((x): x is string => !!x && !!modellById(x));
    const u = [...new Set(v)];
    if (u.length === 1) u.push(MODELLE.find((m) => m.id !== u[0])!.id);
    if (u.length >= 2) setIds(u.slice(0, 3));
  }, []);
  const setze = (i: number, id: string) => {
    const n = [...ids];
    if (id === '') n.splice(i, 1); else n[i] = id;
    const u = [...new Set(n)];
    setIds(u);
    const q = new URLSearchParams(); u.forEach((x, j) => q.set('abc'[j], x));
    history.replaceState(null, '', `${location.pathname}?${q.toString()}`);
  };
  const ms = ids.map((x) => modellById(x)!).filter(Boolean);
  const text = geschrieben[key(ids)];
  const feld = (i: number) => (
    <label key={i} className="block text-sm font-medium text-navy-900">
      {i === 2 ? 'Drittes Modell (freiwillig)' : `Modell ${i + 1}`}
      <select value={ids[i] ?? ''} onChange={(e) => setze(i, e.currentTarget.value)} className="champ-liste mt-1 block w-full rounded-lg border border-navy-300 bg-white px-3 py-2.5 text-base text-navy-900">
        {i === 2 && <option value="">Kein drittes Modell</option>}
        {OPTS.map((m) => <option key={m.id} value={m.id} disabled={ids.includes(m.id) && ids[i] !== m.id}>{name(m)}</option>)}
      </select>
    </label>
  );
  return (
    <div>
      <form className="grid gap-3 sm:grid-cols-3" onSubmit={(e) => e.preventDefault()} aria-label="Modelle wählen">{[0, 1, 2].map(feld)}</form>
      <div data-resultat aria-live="polite" className="mt-5">
        <Duell ms={ms} eager />
        {text && <p className="mt-4 rounded-lg bg-accent-50 p-3 text-sm font-medium text-navy-900">Zu diesem Vergleich gibt es eine ausführliche Seite: <a href={text[1]} className="text-accent-700 underline">{text[0]}</a></p>}
        <p className="mt-3 text-xs text-navy-600">Diese Auswahl steht in der Adresse der Seite: kopieren Sie sie, um den Vergleich zu teilen.</p>
      </div>
      <h2 className="mt-8 text-2xl font-bold text-navy-900">{ms.map(name).join(' und ')}: alle Angaben nebeneinander</h2>
      <div className="mt-3"><Tabelle ms={ms} /></div>
      <div className="mt-8"><Gewinner ms={ms} /></div>
      <h2 className="mt-8 text-2xl font-bold text-navy-900">Was die Zahlen sagen</h2>
      <div className="mt-2"><Urteil ms={ms} /></div>
      <h2 className="mt-8 text-2xl font-bold text-navy-900">Für wen welches Modell</h2>
      <div className="mt-2"><FuerWen ms={ms} /></div>
    </div>
  );
}
