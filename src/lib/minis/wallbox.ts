/** Wallbox : was spart sie gegenüber öffentlichem Laden, und nach wie vielen Jahren ist sie bezahlt ? */
import type { MiniSpec } from '../mini-types';
import { P } from '../engine/params';
import { modell, name, wallbox, mixPreis } from '../engine/ea';
import { T, X, eur, num, fModell, fKm, fZuhause, fStrom, type L } from './_kit';
export default (l: L): MiniSpec => ({
  title: T(l, 'Wallbox: wann hat sie sich bezahlt gemacht?', 'Wallbox: when has it paid for itself?'),
  cta: T(l, 'Ladekosten je 100 km', 'Charging cost per 100 km'),
  exemple: T(l, 'Beispiel: 1.800 € mit Installation, 12.000 km im Jahr, 70 % zu Hause', 'Example: €1,800 installed, 12,000 km a year, 70% at home'),
  memeEnsuite: 'Que la wallbox se rembourse vite ou lentement, l’étape suivante est la même : un devis d’électricien.',
  ensuite: { texte: T(l, 'Holen Sie ein Angebot eines Elektrikers ein und melden Sie die Wallbox vor der Inbetriebnahme beim Netzbetreiber an.', 'Get a quote from an electrician and notify the grid operator before you start using the wallbox.') },
  inputs: [{ id: 'wallbox', label: T(l, 'Wallbox mit Installation', 'Wallbox including installation'), def: X.wallbox, unit: '€', max: 20000 }, fModell(l), fKm(l), fZuhause(l), fStrom(l)],
  run: (v) => {
    const m = modell(v.m);
    if (!m.verbrauch) return { head: ['', ''], rows: [], vide: true };
    const w = wallbox({ kosten: v.wallbox, kmJahr: v.km, verbrauch: m.verbrauch, zuhausePct: v.zuhause, zuhause: v.strom / 100 });
    const jahre = Number.isFinite(w.jahre) ? num(w.jahre, l, 1) : '–';
    return { head: [T(l, 'Bezahlt nach', 'Paid off after'), Number.isFinite(w.jahre) ? T(l, `${jahre} Jahren`, `${jahre} years`) : T(l, 'nie', 'never')],
      rows: [[T(l, 'Ersparnis im Jahr gegenüber öffentlichem Laden', 'Saving a year against public charging'), eur(w.ersparnis, l)], [T(l, `Strom im Jahr, ${name(m)}`, `Electricity a year, ${name(m)}`), `${num(w.kwh, l)} kWh`]],
      alert: Number.isFinite(w.jahre) ? undefined : T(l, 'Ohne Laden zu Hause oder mit einem Hausstrompreis über dem öffentlichen Preis spart die Wallbox nichts.', 'Without home charging, or with a home price above public prices, the wallbox saves nothing.'),
      details: [[T(l, 'Öffentlich, Mittel aus AC und DC', 'Public, average of AC and DC'), `${eur(mixPreis(0), l, 2)}/kWh`], [T(l, 'Ihr Strompreis zu Hause', 'Your home electricity price'), `${eur(v.strom / 100, l, 2)}/kWh`]],
      note: T(l, `ADAC (18.11.2026): 11-kW-Wallbox im Einfamilienhaus mit Installation meist ${eur(P.wallbox.gesamt_11kw[0], l)} bis ${eur(P.wallbox.gesamt_11kw[1], l)}. ${P.preise.quelle_laden.de}.`, `ADAC (18 Nov 2026): an 11 kW wallbox in a detached house usually costs ${eur(P.wallbox.gesamt_11kw[0], l)} to ${eur(P.wallbox.gesamt_11kw[1], l)} installed. ${P.preise.quelle_laden.en}.`) };
  },
});
