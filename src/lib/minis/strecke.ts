/** Reichweite : welche Modelle schaffen Ihre längste regelmäßige Strecke ohne Ladestopp ? */
import type { MiniSpec } from '../mini-types';
import { MODELLE, alltagsReichweite, type Profil } from '../engine/ea';
import { T, X, km, MEME, type L } from './_kit';
import { anzahl, NOTE, seite, links, vier } from './_liste';
const PROFILE: Profil[] = ['mild', 'winter', 'kurz'];
/** Nutzbar ohne Ladestopp : von 100 % bis 10 % Akku (Reserve). */
const NUTZBAR = 0.9;
export default (l: L): MiniSpec => ({
  title: T(l, 'Welche Elektroautos schaffen meine Strecke ohne Ladestopp?', 'Which electric cars cover my trip without a charging stop?'),
  cta: T(l, 'Ladekosten unterwegs', 'Charging costs on the road'),
  exemple: T(l, 'Beispiel: 250 km am Stück, mildes Wetter', 'Example: 250 km in one go, mild weather'),
  memeEnsuite: MEME, lignesLibres: 'Liste de modèles et distances, aucun montant.',
  ensuite: { texte: T(l, 'Fahren Sie die Strecke selten? Dann reicht oft ein kleinerer Akku mit einem Ladestopp von 20 bis 30 Minuten.', 'Do you drive it rarely? Then a smaller battery with one 20 to 30 minute charging stop is often enough.') },
  inputs: [{ id: 'strecke', label: T(l, 'Längste Strecke, die Sie regelmäßig fahren', 'Longest trip you drive regularly'), def: X.strecke, unit: 'km', max: 2000, remember: 'eal-strecke' },
    { id: 'profil', label: T(l, 'Bei welchem Wetter?', 'In what weather?'), def: X.profil, decisif: true, options: [{ value: '1', label: T(l, 'Mild, gemischt', 'Mild, mixed') }, { value: '2', label: T(l, 'Winter, um 0 °C', 'Winter, around 0 °C') }, { value: '3', label: T(l, 'Kurzstrecke bei −7 °C', 'Short trips at −7 °C') }] }],
  run: (v) => {
    const p = PROFILE[Math.round(v.profil) - 1] ?? 'mild';
    const r = (wltp: number) => alltagsReichweite(wltp, p) * NUTZBAR;
    const ok = MODELLE.filter((m) => r(m.wltp) >= v.strecke).sort((a, b) => a.preis - b.preis);
    const weit = [...MODELLE].sort((a, b) => b.wltp - a.wltp)[0];
    if (!ok.length) return { liens: links([weit], l), head: [T(l, 'Ohne Ladestopp', 'Without a stop'), anzahl(0, l)], rows: [[T(l, `Weiteste Reichweite: ${weit.marke} ${weit.name}`, `Longest range: ${weit.marke} ${weit.name}`), km(Math.round(r(weit.wltp) / 5) * 5, l)]], alert: T(l, 'Kein Modell der Liste schafft diese Strecke bei diesem Wetter ohne Ladestopp.', 'No model in the list covers this distance in this weather without a stop.') };
    return { head: [T(l, 'Ohne Ladestopp', 'Without a stop'), anzahl(ok.length, l)], reponse: T(l, `Günstigstes: ${ok[0].marke} ${ok[0].name}`, `Cheapest: ${ok[0].marke} ${ok[0].name}`),
      rows: ok.slice(0, 4).map((m) => [`${m.marke} ${m.name}`, T(l, `schafft ${km(Math.round(r(m.wltp) / 5) * 5, l)}`, `covers ${km(Math.round(r(m.wltp) / 5) * 5, l)}`)] as [string, string]), go: seite(ok[0], l), liens: links(ok.slice(0, 4), l),
      note: `${vier(ok.length, l)}${T(l, 'Gerechnet von 100 % bis 10 % Akku, mit dem Abschlag für das gewählte Wetter. ', 'Counted from 100% down to 10% battery, with the deduction for the chosen weather. ')}${NOTE(l)}` };
  },
});
