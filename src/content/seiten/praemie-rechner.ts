import { definePage } from '../../lib/guide-types';
import type { Helpers } from '../../lib/guide-types';
/** Prämie-Rechner : noindex (stromerpraemie.de bedient die Suchanfrage), kurz und sachlich, Staffel nur aus params. */
const c = (h: Helpers) => {
  const M = h.M, R = h.P.praemie, G = R.grenzen, B = R.bev;
  const ks = B[0].map((_, k) => k);
  const schritt = B[0][1] - B[0][0];
  const fuenf = M.auswahl().slice(0, 5);
  return { M, R, G, B, ks, schritt, fuenf, bsp: M.BEISPIEL_HAUSHALT, bp: M.BEISPIEL_PRAEMIE, maxGrenze: M.obergrenze(R.max_kinder) };
};
const reihe = (h: Helpers, r: number[], und: string) => { const e = r.map((b) => h.eur(b)); return `${e.slice(0, -1).join(", ")} ${und} ${e[e.length - 1]}`; };
export default definePage({
  id: 'praemie-rechner', group: 'kosten', order: 3, mini: 'praemie', noindex: true,
  related: ['guenstige-elektroautos', 'elektroauto-kosten', 'elektroauto-leasing'], sources: ['richtlinie', 'bafaVoraussetzungen', 'bafaHoehe', 'kba'],
  de: {
    slug: 'praemie-rechner', nav: 'E-Auto-Prämie Rechner', menu: 'Wie viel Prämie bekommt mein Haushalt?', card: 'Prämie nach Einkommen und Kinderzahl, dazu der Preis Ihres Modells nach Abzug.',
    title: 'E-Auto-Prämie Rechner 2026: Betrag und Preis nach Abzug',
    description: 'E-Auto-Prämie Rechner 2026: Betrag nach zu versteuerndem Haushaltseinkommen und Kinderzahl, Obergrenze, Fristen und Listenpreis jedes Modells nach Abzug.',
    h1: 'E-Auto-Prämie Rechner: Ihr Betrag und der Preis danach',
    intro: 'Der E-Auto-Prämie Rechner nimmt Ihr zu versteuerndes Haushaltseinkommen und die Zahl Ihrer Kinder und zeigt den Förderbetrag sowie den Listenpreis des gewählten Modells nach Abzug.',
    resume: (h) => { const x = c(h); return `Der E-Auto-Prämie Rechner folgt der Staffel der ${h.src('richtlinie', `Förderrichtlinie vom ${h.date(x.R.richtlinie_datum)}`)}: Maßgeblich ist das zu versteuernde Einkommen des Haushalts. Bis ${h.eur(x.G[0])} gibt es ${reihe(h, x.B[0], 'und')}, je nachdem, ob kein, ein oder mehr Kinder im Haushalt leben. Bis ${h.eur(x.G[1])} sind es ${reihe(h, x.B[1], 'und')}, darüber bis zur Obergrenze ${reihe(h, x.B[2], 'und')}. Die Obergrenze liegt bei ${h.eur(x.R.obergrenze_basis)} und steigt um ${h.eur(x.R.obergrenze_je_kind)} je Kind, gezählt werden höchstens ${h.num(x.R.max_kinder)} Kinder, also bis ${h.eur(x.maxGrenze)}. Wer darüber liegt, bekommt nichts. Gefördert werden neue Elektroautos mit Erstzulassung ab dem ${h.date(x.R.erstzulassung_ab)}. Den Antrag stellen Sie erst nach der Zulassung, spätestens ${h.num(x.R.antragsfrist_monate)} Monate danach, und das Auto muss ${h.num(x.R.haltedauer_monate)} Monate auf Sie zugelassen bleiben. <!--ex-->Ein Haushalt ohne Kinder mit ${h.eur(x.bsp.zve)} zu versteuerndem Einkommen erhält ${h.eur(x.bp)}; der ${h.name(x.fuenf[0])} kostet damit rechnerisch ${h.eur(x.M.nachPraemie(x.fuenf[0].preis, x.bp))} statt ${h.eur(x.fuenf[0].preis)}.<!--/ex--> Über den Antrag entscheidet allein das BAFA.`; },
    faqs: (h) => { const x = c(h); const k = x.R.max_kinder; return [
      { q: `Wie viel E-Auto-Prämie bekommt eine Familie mit ${h.num(k)} Kindern?`, a: `Mit ${h.num(k)} oder mehr Kindern im Haushalt beträgt die Prämie ${h.eur(x.B[0][k])} bis ${h.eur(x.G[0])} zu versteuerndem Einkommen, ${h.eur(x.B[1][k])} bis ${h.eur(x.G[1])} und ${h.eur(x.B[2][k])} bis zur Obergrenze von ${h.eur(x.M.obergrenze(k))}. Weitere Kinder erhöhen weder den Betrag noch die Grenze. Gezählt werden nur minderjährige Kinder, die zum Haushalt gehören.` },
      { q: 'Gibt es die E-Auto-Prämie auch für Leasing oder einen Vorführwagen?', a: `Leasing ja: Nach den ${h.src('bafaVoraussetzungen', 'Fördervoraussetzungen des BAFA')} gilt die Förderung für Neuwagen, die gekauft oder geleast werden. Ein Vorführwagen, eine Tageszulassung oder eine Werkszulassung fällt dagegen heraus, weil das Auto schon einmal zugelassen war. Entscheidend ist die erste Zulassung ab dem ${h.date(x.R.erstzulassung_ab)}, in Deutschland und auf Sie als Halter.` },
      { q: 'Wann muss der Antrag auf die E-Auto-Prämie spätestens gestellt werden?', a: `Vor der Zulassung geht es nicht: Das BAFA nimmt den Antrag erst an, wenn das Auto auf Sie zugelassen ist. Danach haben Sie ${h.num(x.R.antragsfrist_monate)} Monate Zeit. Antragsteller muss der Halter sein, der in der Zulassungsbescheinigung steht, und zwar für die gesamte Haltedauer von ${h.num(x.R.haltedauer_monate)} Monaten.` },
    ]; },
    body: (h) => { const x = c(h); const kopf = x.ks.map((k) => k === 0 ? 'Ohne Kind' : k === x.R.max_kinder ? `${h.num(k)} und mehr Kinder` : `${h.num(k)} Kind`); return `
<h2>E-Auto-Prämie Rechner: die Staffel als Tabelle</h2>
<p>${h.num(x.B.length)} Einkommensstufen, ${h.num(x.ks.length)} Spalten für die Kinderzahl. Jedes Kind bringt ${h.eur(x.schritt)} mehr, jede niedrigere Stufe einen höheren Sockel. Die letzte Zeile zeigt, wo die Förderung für Ihren Haushalt endet. Die Beträge stammen aus der ${h.src('bafaHoehe', 'Übersicht der Förderhöhe des BAFA')}.</p>
${h.table(['Zu versteuerndes Einkommen', ...kopf], [
  [`bis ${h.eur(x.G[0])}`, ...x.B[0].map((b) => h.eur(b))],
  [`${h.eur(x.G[0] + 1)} bis ${h.eur(x.G[1])}`, ...x.B[1].map((b) => h.eur(b))],
  [`ab ${h.eur(x.G[1] + 1)} bis zur Obergrenze`, ...x.B[2].map((b) => h.eur(b))],
  ['Obergrenze des Haushalts', ...x.ks.map((k) => h.eur(x.M.obergrenze(k)))],
], 'E-Auto-Prämie für reine Elektroautos nach Einkommen und Kinderzahl')}
<p>Eine Familie mit einem Kind und einem Einkommen knapp über ${h.eur(x.R.obergrenze_basis)} bekommt also noch ${h.eur(x.B[2][1])}, ein kinderloser Haushalt mit demselben Einkommen nichts mehr.</p>
<h2>Was die günstigsten Modelle nach der Prämie kosten</h2>
<p>Für den Beispielhaushalt ohne Kinder mit ${h.eur(x.bsp.zve)} zu versteuerndem Einkommen beträgt die Prämie ${h.eur(x.bp)}. So sinken die Listenpreise der ${h.num(x.fuenf.length)} billigsten Modelle unter den meistzugelassenen Elektroautos laut ${h.src('kba', 'Kraftfahrt-Bundesamt')}; daneben steht der Preis mit dem Höchstbetrag von ${h.eur(x.M.PRAEMIE.max)}.</p>
${h.table(['Modell', 'Listenpreis', `Nach ${h.eur(x.bp)}`, `Nach ${h.eur(x.M.PRAEMIE.max)}`], x.fuenf.map((m) => [h.a(m.id, h.name(m)), h.eur(m.preis), h.eur(x.M.nachPraemie(m.preis, x.bp)), h.eur(x.M.nachPraemie(m.preis, x.M.PRAEMIE.max))]), 'Einstiegsversion, unverbindlicher Listenpreis, ohne Händlerrabatt')}
<p>Wer mehr Modelle nebeneinander sehen will, findet sie unter ${h.a('guenstige-elektroautos', 'günstige Elektroautos')}. Was das Auto danach im Jahr kostet, rechnet die Seite zu den ${h.a('elektroauto-kosten', 'Kosten eines Elektroautos')} vor.</p>
<h2>Welches Einkommen zählt</h2>
<p>Nicht das Bruttogehalt, sondern das zu versteuernde Einkommen aus dem Steuerbescheid. Es liegt meist deutlich unter dem Brutto, weil Abzüge und Freibeträge schon herausgerechnet sind. Bei Paaren im selben Haushalt zählen beide Einkommen zusammen. Kinder zählen, wenn sie minderjährig sind und zum Haushalt gehören, höchstens ${h.num(x.R.max_kinder)}. Antragsberechtigt sind Privatpersonen mit Hauptwohnsitz in Deutschland.</p>
<h2>Was dieser Rechner nicht prüft</h2>
<p>Der Rechner nimmt Ihre Angaben, wie Sie sie eintragen. Er prüft nicht, welche Steuerbescheide das BAFA im Einzelfall anfordert, wer genau zu Ihrem Haushalt zählt, ob das bestellte Auto schon einmal zugelassen war oder ob Sie Ihren Hauptwohnsitz in Deutschland haben. Händlerrabatte, Überführung und Zulassungskosten sind nicht eingerechnet. Ein Leasingvertrag verändert die Rechnung ebenfalls; dafür gibt es die Seite zum ${h.a('elektroauto-leasing', 'E-Auto-Leasing')}. Verbindlich ist allein der Bescheid des BAFA.</p>`; },
  },
  en: {
    slug: 'ev-grant-calculator', nav: 'EV grant calculator', menu: 'How much grant does my household get?', card: 'The grant by income and number of children, plus the price of your model after it.',
    title: 'EV grant calculator Germany 2026: amount and net price',
    description: 'EV grant calculator Germany 2026: the BAFA amount by taxable household income and children, the income ceiling, deadlines and each model’s price after it.',
    h1: 'EV grant calculator Germany: your amount and the price after it',
    intro: 'This EV grant calculator for Germany takes your household’s taxable income and number of children and returns the grant amount and the list price of the chosen model after it.',
    resume: (h) => { const x = c(h); return `The EV grant calculator for Germany applies the scale of the ${h.src('richtlinie', `funding guideline of ${h.date(x.R.richtlinie_datum)}`)}. The federal grant (E-Auto-Prämie, paid by the BAFA agency) depends on your household’s taxable income, the zu versteuerndes Einkommen on your tax assessment. Up to ${h.eur(x.G[0])} it pays ${reihe(h, x.B[0], 'or')} for no child, one child or more. Up to ${h.eur(x.G[1])} the amounts are ${reihe(h, x.B[1], 'and')}, and above that, up to the ceiling, ${reihe(h, x.B[2], 'and')}. The ceiling is ${h.eur(x.R.obergrenze_basis)}, plus ${h.eur(x.R.obergrenze_je_kind)} per child for at most ${h.num(x.R.max_kinder)} children, so ${h.eur(x.maxGrenze)} at most; above it you get nothing. Only new cars first registered on or after ${h.date(x.R.erstzulassung_ab)} qualify. You apply after registration, within ${h.num(x.R.antragsfrist_monate)} months, and the car must stay registered to you for ${h.num(x.R.haltedauer_monate)} months. <!--ex-->A household without children and ${h.eur(x.bsp.zve)} of taxable income receives ${h.eur(x.bp)}, which takes the ${h.name(x.fuenf[0])} from ${h.eur(x.fuenf[0].preis)} to ${h.eur(x.M.nachPraemie(x.fuenf[0].preis, x.bp))}.<!--/ex--> BAFA alone decides on each application.`; },
    faqs: (h) => { const x = c(h); const k = x.R.max_kinder; return [
      { q: `How much is the German EV grant for a family with ${h.num(k)} children?`, a: `With ${h.num(k)} or more children in the household, the grant is ${h.eur(x.B[0][k])} up to ${h.eur(x.G[0])} of taxable income, ${h.eur(x.B[1][k])} up to ${h.eur(x.G[1])}, and ${h.eur(x.B[2][k])} up to the household ceiling of ${h.eur(x.M.obergrenze(k))}. Further children raise neither the amount nor the ceiling. Only minors who belong to the household count.` },
      { q: 'Does the German EV grant cover leased cars and ex-demo cars?', a: `Leasing, yes: under ${h.src('bafaVoraussetzungen', 'BAFA’s eligibility rules')} the grant applies to new cars that are bought or leased. A demonstrator, a pre-registered car (Tageszulassung) or a factory registration does not qualify, because it has already been registered once. What counts is the first registration on or after ${h.date(x.R.erstzulassung_ab)}, in Germany and in your name as keeper.` },
      { q: 'What is the deadline to apply for the German EV grant?', a: `You cannot apply before registration: BAFA only accepts the application once the car is registered to you. From then on you have ${h.num(x.R.antragsfrist_monate)} months. The applicant must be the keeper named on the registration certificate, and must stay so for the full ${h.num(x.R.haltedauer_monate)} months.` },
    ]; },
    body: (h) => { const x = c(h); const kopf = x.ks.map((k) => k === 0 ? 'No child' : k === x.R.max_kinder ? `${h.num(k)} or more children` : `${h.num(k)} child`); return `
<h2>EV grant calculator Germany: the scale in one table</h2>
<p>${h.num(x.B.length)} income bands, ${h.num(x.ks.length)} columns for the number of children. Each child adds ${h.eur(x.schritt)}, and each lower band starts from a higher base. The last row shows where the grant stops for your household. The amounts come from ${h.src('bafaHoehe', 'BAFA’s overview of grant amounts')}.</p>
${h.table(['Taxable income', ...kopf], [
  [`up to ${h.eur(x.G[0])}`, ...x.B[0].map((b) => h.eur(b))],
  [`${h.eur(x.G[0] + 1)} to ${h.eur(x.G[1])}`, ...x.B[1].map((b) => h.eur(b))],
  [`${h.eur(x.G[1] + 1)} up to the ceiling`, ...x.B[2].map((b) => h.eur(b))],
  ['Household ceiling', ...x.ks.map((k) => h.eur(x.M.obergrenze(k)))],
], 'German EV grant for battery electric cars by income and number of children')}
<p>So a family with one child and an income just above ${h.eur(x.R.obergrenze_basis)} still gets ${h.eur(x.B[2][1])}, while a childless household on the same income gets nothing.</p>
<h2>The ${h.num(x.fuenf.length)} cheapest models after the grant</h2>
<p>For the example household without children and ${h.eur(x.bsp.zve)} of taxable income, the grant is ${h.eur(x.bp)}. Here is what that does to the ${h.num(x.fuenf.length)} lowest list prices among the most registered electric cars, as counted by the ${h.src('kba', 'Federal Motor Transport Authority (KBA)')}, next to the price with the top amount of ${h.eur(x.M.PRAEMIE.max)}.</p>
${h.table(['Model', 'List price', `After ${h.eur(x.bp)}`, `After ${h.eur(x.M.PRAEMIE.max)}`], x.fuenf.map((m) => [h.a(m.id, h.name(m)), h.eur(m.preis), h.eur(x.M.nachPraemie(m.preis, x.bp)), h.eur(x.M.nachPraemie(m.preis, x.M.PRAEMIE.max))]), 'Entry version, recommended list price, before dealer discounts')}
<p>More models side by side are on ${h.a('guenstige-elektroautos', 'cheap electric cars')}. What the car then costs per year is worked out on ${h.a('elektroauto-kosten', 'electric car running costs')}.</p>
<h2>Which income counts</h2>
<p>Not your gross salary but your taxable income (zu versteuerndes Einkommen) as stated on the tax assessment (Steuerbescheid) from the tax office. It is usually well below gross pay, because allowances and deductions have already been taken off. For a couple sharing a household, both incomes are added together. Children count if they are minors and live in the household, up to ${h.num(x.R.max_kinder)}. The grant is open to private individuals whose main residence is in Germany.</p>
<h2>What this calculator does not check</h2>
<p>The tool takes your figures as you enter them. It does not check which tax assessments BAFA will ask you for, who exactly counts as part of your household, whether the car you ordered has been registered before, or whether Germany is your main residence. Dealer discounts, delivery and registration fees are not included. A lease changes the sums too; see ${h.a('elektroauto-leasing', 'leasing an electric car')}. Only the BAFA decision is binding.</p>`; },
  },
});
