/** Gebrauchtes Elektroauto : was bleibt von der Reichweite bei einem Akku mit X % Restkapazität (SoH) ? */
import type { MiniSpec } from '../mini-types';
import { formatPercent } from '../format';
import { P } from '../engine/params';
import { modell, name, alltagsReichweite, mitSoh, type Profil } from '../engine/ea';
import { T, X, km, num, fModell, MEME, type L } from './_kit';
const PROFILE: Profil[] = ['mild', 'winter', 'kurz'];
export default (l: L): MiniSpec => ({
  title: T(l, 'Gebrauchtes E-Auto: wie weit kommt es mit dem alten Akku?', 'Used electric car: how far does it go on the old battery?'),
  cta: T(l, 'Reichweite im Winter', 'Range in winter'),
  exemple: T(l, 'Beispiel: Akku mit 90 % Restkapazität, mildes Wetter', 'Example: battery at 90% health, mild weather'),
  memeEnsuite: MEME, lignesLibres: 'Distance en km, aucun montant.',
  ensuite: { texte: T(l, 'Lassen Sie sich vor dem Kauf ein Akku-Zertifikat mit dem SoH-Wert zeigen; ohne diesen Wert rechnen Sie mit einer Annahme.', 'Before you buy, ask for a battery certificate with the SoH figure; without it you are working with an assumption.') },
  inputs: [fModell(l),
    { id: 'soh', label: T(l, 'Restkapazität des Akkus (SoH)', 'Battery health (SoH)'), def: X.soh, unit: '%', max: 100, help: T(l, 'Steht im Akku-Zertifikat oder Prüfbericht.', 'Shown on the battery certificate or test report.') },
    { id: 'profil', label: T(l, 'Wie fahren Sie?', 'How do you drive?'), def: X.profil, options: [{ value: '1', label: T(l, 'Mild, gemischt', 'Mild, mixed') }, { value: '2', label: T(l, 'Winter, um 0 °C', 'Winter, around 0 °C') }, { value: '3', label: T(l, 'Kurzstrecke bei −7 °C', 'Short trips at −7 °C') }] }],
  run: (v) => {
    const m = modell(v.m), p = PROFILE[Math.round(v.profil) - 1] ?? 'mild';
    const neu = alltagsReichweite(m.wltp, p), alt = mitSoh(neu, v.soh);
    const unter = v.soh < P.akku.garantie_soh_pct;
    return { head: [T(l, `Reichweite mit diesem Akku, ${name(m)}`, `Range with this battery, ${name(m)}`), km(Math.round(alt / 5) * 5, l)],
      rows: [[T(l, 'Dasselbe Modell mit neuem Akku', 'The same model with a new battery'), km(Math.round(neu / 5) * 5, l)], [T(l, 'Verlust durch Alterung', 'Lost to ageing'), km(Math.round((neu - alt) / 5) * 5, l)]],
      alert: unter ? T(l, `Unter ${formatPercent(P.akku.garantie_soh_pct / 100, 0, l)} liegt der Akku unter der üblichen Garantiegrenze der Hersteller: Preis entsprechend verhandeln.`, `Below ${formatPercent(P.akku.garantie_soh_pct / 100, 0, l)} the battery is under the usual makers’ warranty threshold: negotiate the price accordingly.`) : undefined,
      note: T(l, `Neue Reichweite: WLTP der heutigen Einstiegsversion; ältere Baujahre können einen anderen Akku haben. Vergleich: Der ADAC maß beim VW ID.3 nach rund ${num(P.akku.id3_km, l)} km noch ${formatPercent(P.akku.id3_soh_pct / 100, 0, l)} SoH.`, `New range: WLTP of today’s entry version; older years may have a different battery. For comparison, ADAC measured ${formatPercent(P.akku.id3_soh_pct / 100, 0, l)} SoH on a VW ID.3 after about ${num(P.akku.id3_km, l)} km.`) };
  },
});
