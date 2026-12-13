/** Alle Vorteile eines Privathaushalts zusammen : Prämie, Kfz-Steuer, THG-Quote über die Haltedauer. */
import type { MiniSpec } from '../mini-types';
import { P } from '../engine/params';
import { vorteile, obergrenze, kinderGezaehlt, BEISPIEL_HAUSHALT } from '../engine/ea';
import { T, X, eur, num, type L } from './_kit';
export default (l: L): MiniSpec => ({
  title: T(l, 'Was bringen Förderung und Steuer zusammen?', 'What do the grant and tax breaks add up to?'),
  cta: T(l, 'Kosten im Jahr vergleichen', 'Compare running costs'),
  exemple: T(l, `Beispiel: Haushalt ohne Kinder, ${eur(BEISPIEL_HAUSHALT.zve, l)} zu versteuerndes Einkommen, ${num(X.jahre, l)} Jahre`, `Example: household without children, ${eur(BEISPIEL_HAUSHALT.zve, l)} taxable income, ${num(X.jahre, l)} years`),
  memeEnsuite: 'Summe statt Urteil ; ohne Prämie hat die Antwort ihren eigenen Schritt (`out.ensuite`).',
  ensuite: { texte: T(l, `Sie bezahlen das Auto zuerst selbst. Die Prämie beantragen Sie nach der Zulassung beim BAFA, dem Bundesamt für Wirtschaft und Ausfuhrkontrolle; sie wird nur gezahlt, solange Geld da ist. Die Kfz-Steuer entfällt ohne Antrag.`, 'You apply for the grant at BAFA after registration and sell the GHG quota through a broker every year. The vehicle tax exemption needs no application.') },
  inputs: [{ id: 'zve', label: T(l, 'Zu versteuerndes Einkommen des Haushalts', 'Household taxable income'), def: BEISPIEL_HAUSHALT.zve, unit: '€', max: 1000000, remember: 'eal-zve',
      help: T(l, 'Steht im Steuerbescheid. Für Paare: beide zusammen, jeweils der Durchschnitt der letzten zwei Bescheide.', 'Shown on the tax assessment. Couples: both together, each the average of the last two assessments.') },
    { id: 'kinder', label: T(l, 'Kinder im Haushalt', 'Children in the household'), def: BEISPIEL_HAUSHALT.kinder, decisif: true, options: [{ value: '0', label: T(l, 'Keine', 'None') }, { value: '1', label: '1' }, { value: '2', label: T(l, '2 oder mehr', '2 or more') }] },
    { id: 'jahre', label: T(l, 'So lange behalten Sie das Auto', 'How long you keep the car'), def: X.jahre, unit: T(l, 'Jahre', 'years'), max: 10 }],
  run: (v) => {
    if (v.jahre <= 0) return { head: ['', ''], rows: [], vide: true };
    const r = vorteile({ zve: v.zve, kinder: kinderGezaehlt(v.kinder), jahre: v.jahre, ccm: X.ccm, co2: X.co2 });
    return { head: [T(l, `Vorteil in ${num(v.jahre, l)} Jahren`, `Advantage over ${num(v.jahre, l)} years`), eur(r.summe, l)],
      rows: [[T(l, 'E-Auto-Prämie vom Staat, einmalig, nur für Neuwagen', 'EV grant from the state, once, new cars only'), eur(r.praemie, l)], [T(l, 'Gesparte Kfz-Steuer, bis zu 10 Jahre, längstens bis Ende 2035', 'Vehicle tax saved, up to 10 years, until the end of 2035 at the latest'), eur(r.steuer, l)], [T(l, 'THG-Quote, geschätzt: zahlt ein privater Anbieter, nicht der Staat', 'GHG quota, estimated: paid by a private broker, not the state'), eur(r.thg, l)]],
      ...(r.praemie === 0 ? { alert: T(l, `Keine Prämie: Ihr Einkommen liegt über ${eur(obergrenze(v.kinder), l)}.`, `No grant: your income is above ${eur(obergrenze(v.kinder), l)}.`), ensuite: { texte: T(l, 'Ohne Prämie bleiben Steuerbefreiung und THG-Quote. Vergleichen Sie zuerst die Listenpreise.', 'Without the grant, the tax exemption and the GHG quota remain. Compare list prices first.') } } : {}),
      note: T(l, `Garantiert ist nur die Steuerbefreiung. Das Prämienprogramm läuft bis Ende 2029 oder bis das Geld aufgebraucht ist. Die THG-Quote schwankt; wir rechnen mit ${eur(P.thg.markt_ohne_bonus_ab_eur, l)} im Jahr. Die Kfz-Steuer ist die eines Benziners mit ${num(X.ccm, l)} cm³ und ${num(X.co2, l)} g CO₂/km.`, `Vehicle tax: compared with a petrol car with ${num(X.ccm, l)} cc and ${num(X.co2, l)} g CO₂/km. GHG quota: ${eur(P.thg.markt_ohne_bonus_ab_eur, l)} a year as in autumn 2026; the amount varies and is not guaranteed.`) };
  },
});
