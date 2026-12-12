/** Prämie-Rechner (eigene Seite) : Betrag nach Haushaltseinkommen und Kindern, Preis nach Prämie für ein Modell. */
import type { MiniSpec } from '../mini-types';
import { P } from '../engine/params';
import { modell, name, praemieBetrag, obergrenze, kinderGezaehlt, nachPraemie, auswahl, BEISPIEL_HAUSHALT } from '../engine/ea';
import { T, eur, fModell, type L } from './_kit';
const G = P.praemie.grenzen;
export default (l: L): MiniSpec => ({
  title: T(l, 'Wie viel Prämie bekommt Ihr Haushalt, und was kostet das Auto dann?', 'How much grant does your household get, and what does the car cost then?'),
  cta: T(l, 'Günstige Elektroautos', 'Cheap electric cars'),
  exemple: (v) => T(l, `Beispiel: Haushalt ohne Kinder, ${eur(BEISPIEL_HAUSHALT.zve, l)} zu versteuerndes Einkommen, ${name(modell(v.m))}`, `Example: household without children, ${eur(BEISPIEL_HAUSHALT.zve, l)} taxable income, ${name(modell(v.m))}`),
  memeEnsuite: 'Quelle que soit la réponse, la prime se demande au BAFA après l’immatriculation : la même étape vaut pour toutes les réponses ; sans prime, la réponse propre (`out.ensuite`) renvoie aux modèles les moins chers.',
  ensuite: { texte: T(l, `Die Prämie beantragen Sie nach der Zulassung beim BAFA, spätestens ${P.praemie.antragsfrist_monate} Monate danach; das Auto muss ${P.praemie.haltedauer_monate} Monate auf Sie zugelassen bleiben.`, `You apply to BAFA after registration, at the latest ${P.praemie.antragsfrist_monate} months later; the car must stay registered to you for ${P.praemie.haltedauer_monate} months.`) },
  inputs: [
    { id: 'zve', label: T(l, 'Zu versteuerndes Einkommen des Haushalts', 'Household taxable income'), def: BEISPIEL_HAUSHALT.zve, unit: '€', max: 1000000, remember: 'eal-zve',
      help: T(l, 'Steht im Steuerbescheid. Für Paare: beide zusammen, jeweils der Durchschnitt der letzten zwei Bescheide.', 'Shown on the tax assessment. Couples: both together, each the average of the last two assessments.') },
    { id: 'kinder', label: T(l, 'Kinder im Haushalt', 'Children in the household'), def: BEISPIEL_HAUSHALT.kinder, decisif: true, options: [{ value: '0', label: T(l, 'Keine', 'None') }, { value: '1', label: '1' }, { value: '2', label: T(l, '2 oder mehr', '2 or more') }] },
    fModell(l)],
  run: (v) => {
    const m = modell(v.m), k = kinderGezaehlt(v.kinder), b = praemieBetrag(v.zve, k), grenze = obergrenze(k);
    const stufe = v.zve <= G[0] ? T(l, `bis ${eur(G[0], l)}`, `up to ${eur(G[0], l)}`) : v.zve <= G[1] ? T(l, `${eur(G[0] + 1, l)} bis ${eur(G[1], l)}`, `${eur(G[0] + 1, l)} to ${eur(G[1], l)}`) : T(l, `${eur(G[1] + 1, l)} bis ${eur(grenze, l)}`, `${eur(G[1] + 1, l)} to ${eur(grenze, l)}`);
    if (b === 0) {
      const billig = auswahl()[0];
      return { reponse: T(l, `Keine Prämie: Einkommen über ${eur(grenze, l)}`, `No grant: income above ${eur(grenze, l)}`), head: [T(l, `Preis ${name(m)}`, `Price ${name(m)}`), eur(m.preis, l)],
        rows: [[T(l, 'Sie zahlen den Listenpreis', 'You pay the list price'), eur(m.preis, l)]],
        details: [[T(l, 'Obergrenze für Ihren Haushalt', 'Limit for your household'), eur(grenze, l)], [T(l, 'Ihr Einkommen darüber', 'Your income above it'), eur(v.zve - grenze, l)]],
        sources: T(l, 'Förderrichtlinie vom 19. Mai 2026; Obergrenze 80.000 € plus 5.000 € je Kind, höchstens zwei Kinder.', 'Funding guideline of 19 May 2026; limit €80,000 plus €5,000 per child, at most two children.'),
        ensuite: { texte: T(l, `Ohne Prämie zählt der Listenpreis: am günstigsten ist der ${name(billig)} ab ${eur(billig.preis, l)}.`, `Without the grant the list price counts: the cheapest is the ${name(billig)} from ${eur(billig.preis, l)}.`), lien: T(l, ['Günstige Elektroautos', '/de/guenstige-elektroautos/'], ['Cheap electric cars', '/en/cheap-electric-cars/']) as [string, string] } };
    }
    return { reponse: T(l, `Ihre Prämie: ${eur(b, l)}`, `Your grant: ${eur(b, l)}`), head: [T(l, `Preis ${name(m)} nach Prämie`, `${name(m)} price after the grant`), eur(nachPraemie(m.preis, b), l)],
      rows: [[T(l, `${name(m)} nach Prämie`, `${name(m)} after the grant`), eur(nachPraemie(m.preis, b), l)], [T(l, 'Listenpreis ab', 'List price from'), eur(m.preis, l)], [T(l, 'Prämie vom BAFA', 'Grant from BAFA'), eur(b, l)]],
      details: [[T(l, 'Ihre Einkommensstufe', 'Your income band'), stufe], [T(l, 'Gezählte Kinder', 'Children counted'), String(k)], [T(l, 'Obergrenze für Ihren Haushalt', 'Limit for your household'), eur(grenze, l)]],
      sources: T(l, 'Förderrichtlinie vom 19. Mai 2026: Stufen bis 45.000, 60.000 und 80.000 € zu versteuerndes Einkommen, je Kind mehr, höchstens zwei Kinder.', 'Funding guideline of 19 May 2026: bands up to €45,000, €60,000 and €80,000 taxable income, more per child, at most two children.') };
  },
});
