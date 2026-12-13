import { defineNurDe } from '../../lib/guide-types';
import type { Helpers } from '../../lib/guide-types';
const c = (h: Helpers) => {
  const X = h.P.exemple.valeurs, M = h.M, B = M.BEISPIEL_HAUSHALT;
  const r = M.vorteile({ zve: B.zve, kinder: B.kinder, jahre: X.jahre, ccm: X.ccm, co2: X.co2 });
  const y = M.modellById('tesla-model-y')!;
  const haus: Array<[string, number, number]> = [['Ohne Kinder, 40.000 €', 40000, 0], ['Ein Kind, 55.000 €', 55000, 1], ['Zwei Kinder, 85.000 €', 85000, 2], ['Ohne Kinder, 95.000 €', 95000, 0]];
  return { X, M, B, r, y, haus, f: (z: number, k: number) => M.vorteile({ zve: z, kinder: k, jahre: X.jahre, ccm: X.ccm, co2: X.co2 }) };
};
export default defineNurDe({
  id: 'elektroauto-vorteile', group: 'kosten', order: 3, mini: 'vorteile', related: ['elektroauto-kosten', 'elektroauto-dienstwagen', 'praemie-rechner', 'guenstige-elektroautos'],
  sources: ['bafaVoraussetzungen', 'kraftstg3d', 'finanztip', 'uba', 'emog3', 'emog8', 'bregEmog', 'fzv11', 'adacWallboxFoerderung', 'estg3'],
  de: {
    slug: 'elektroauto-vorteile', nav: 'Elektroauto Vorteile', menu: 'Alle Vorteile: Prämie, Steuer, Parken', card: 'Alle Vergünstigungen auf einen Blick: was gilt, was ausläuft, was es nicht mehr gibt, mit Summe für Ihren Haushalt.',
    title: 'Elektroauto Vorteile 2026: Förderung, Steuer und Parken',
    description: 'Elektroauto Vorteile 2026 auf einen Blick: Prämie, Kfz-Steuer, THG-Quote, Dienstwagen, Parken mit E-Kennzeichen, dazu was ausläuft und was Ihr Haushalt spart.',
    h1: 'Elektroauto Vorteile: was nach Förderung und Steuer bleibt',
    intro: 'Welche Elektroauto Vorteile gelten heute, welche laufen aus? Der Rechner zählt Prämie, Kfz-Steuer und THG-Quote für Ihren Haushalt zusammen.',
    resume: (h) => { const x = c(h); return `Die Elektroauto Vorteile kommen 2026 aus mehreren Töpfen. Der größte ist die Prämie des Bundes: ${h.eur(x.M.PRAEMIE.min)} bis ${h.eur(x.M.PRAEMIE.max)} für Haushalte unter der Einkommensgrenze, einmalig nach der Zulassung. Dazu zahlen reine Elektroautos bis zu ${h.num(h.P.kfz.befreiung_jahre)} Jahre keine Kfz-Steuer, längstens bis ${h.date(h.P.kfz.befreiung_ende_spaetestens)}. Über die THG-Quote kommen jedes Jahr einige Hundert Euro herein, der Betrag schwankt mit dem Markt. <!--ex-->Für einen Haushalt ohne Kinder mit ${h.eur(x.B.zve)} zu versteuerndem Einkommen ergibt das in ${h.num(x.X.jahre)} Jahren rund ${h.eur(x.r.summe)}: ${h.eur(x.r.praemie)} Prämie, ${h.eur(x.r.steuer)} gesparte Kfz-Steuer und geschätzt ${h.eur(x.r.thg)} THG-Erlös.<!--/ex--> Wer einen Dienstwagen fährt, spart statt der Prämie Lohnsteuer. Beim Parken entscheidet Ihre Stadt; das Gesetz dahinter endet nach heutigem Stand Ende 2026, eine Verlängerung ist beschlossen, aber noch nicht in Kraft. Für private Wallboxen gibt es keinen Zuschuss des Bundes. Diese Seite ist unabhängig und keine Behörde; über Anträge entscheiden die genannten Stellen.`; },
    faqs: (h) => { const x = c(h); return [
      { q: 'Darf ich mit dem E-Kennzeichen 2027 noch kostenlos parken?', a: `Das steht am 13. Dezember 2026 noch nicht fest. Das Elektromobilitätsgesetz tritt nach seinem § 8 Ende 2026 außer Kraft. Der Bundestag hat am ${h.date(h.P.emog.bundestag)} eine Verlängerung beschlossen, der Bundesrat muss laut Bundesregierung noch zustimmen. Auch danach gilt: Ob Parken frei ist, legt jede Stadt selbst fest. Schauen Sie auf das Schild und auf die Website Ihrer Kommune.` },
      { q: 'Kann ich Prämie, Steuerbefreiung und THG-Quote zusammen bekommen?', a: `Ja, es sind drei getrennte Wege. Die Prämie beantragen Sie einmal beim BAFA. Die Befreiung von der Kfz-Steuer läuft ohne eigenen Antrag über die Zulassung. Die THG-Quote verkaufen Sie jedes Jahr neu über einen Anbieter. Nur die Prämie hängt vom Einkommen ab, die beiden anderen bekommt jeder Halter eines reinen Elektroautos.` },
      { q: 'Gibt es 2026 eine Förderung für die private Wallbox?', a: `Vom Bund nicht. Der ADAC führt in seiner Übersicht vom November 2026 keinen laufenden Bundeszuschuss für private Haushalte auf. Einzelne Länder, Städte oder Stadtwerke fördern zeitweise, meist mit kleinem Budget. Fragen Sie dort nach, bevor Sie bestellen, denn viele Programme verlangen den Antrag vor dem Kauf. Was die Station kostet, zeigt unsere Seite zur Wallbox.` },
      { q: 'Welche Nachteile hat ein Elektroauto trotz aller Vorteile?', a: `Der Kaufpreis liegt oft höher, im Winter sinkt die Reichweite, nach unserer Rechnung um rund ${h.pct(x.M.abschlag('winter'))}, und das Laden unterwegs ist teurer als zu Hause. Wer keine eigene Steckdose hat, verliert einen großen Teil des Kostenvorteils. Beim Wiederverkauf weiß niemand sicher, wie sich die Preise entwickeln. Rechnen Sie deshalb mit Ihren eigenen Kilometern.` },
    ]; },
    body: (h) => { const x = c(h); return `
<h2>Alle Elektroauto Vorteile und ihr Stand</h2>
${h.table(['Vorteil', 'Wer gibt ihn', 'Stand im Dezember 2026', 'Betrag', 'Bis wann'], [
  [h.src('bafaVoraussetzungen', 'E-Auto-Prämie'), 'Bund (BAFA)', 'offen', `${h.eur(x.M.PRAEMIE.min)} bis ${h.eur(x.M.PRAEMIE.max)} je Haushalt`, `Richtlinie gilt bis ${h.date(h.P.praemie.richtlinie_gueltig_bis)}, solange Geld da ist`],
  [h.src('kraftstg3d', 'Keine Kfz-Steuer'), 'Bund (Zoll)', 'gilt', `${h.num(h.P.kfz.befreiung_jahre)} Jahre steuerfrei`, `Zulassung bis ${h.date(h.P.kfz.befreiung_zulassung_bis)}, Befreiung längstens bis ${h.date(h.P.kfz.befreiung_ende_spaetestens)}`],
  [h.src('uba', 'THG-Quote'), 'Anbieter am Markt', 'offen', `ab ${h.eur(h.P.thg.markt_ohne_bonus_ab_eur)} im Jahr (Herbst 2026)`, 'jedes Jahr neu, Betrag nicht garantiert'],
  ['Dienstwagen mit einem Viertel des Listenpreises', 'Finanzamt', 'gilt', `je nach Auto, siehe ${h.a('elektroauto-dienstwagen', 'Rechner')}`, 'Anschaffung bis Ende 2030'],
  [h.src('estg3', 'Steuerfreies Laden im Betrieb'), 'Arbeitgeber', 'gilt, wenn angeboten', 'Wert des Stroms', 'bis Ende 2030'],
  [h.src('emog3', 'Parken und Busspur mit E-Kennzeichen'), 'Stadt oder Gemeinde', 'je nach Ort, Gesetz läuft aus', 'freies oder billigeres Parken', `Ende 2026, Verlängerung bis ${h.date(h.P.emog.geplant_bis)} noch nicht in Kraft`],
  [h.src('adacWallboxFoerderung', 'Zuschuss für private Wallbox'), 'Bund', 'geschlossen', 'keiner', 'örtliche Programme erfragen'],
], 'Vergünstigungen für Elektroautos in Deutschland, gelesen am 11. bis 13. Dezember 2026')}
<h2>Was verschiedene Haushalte sparen</h2>
<p>Die Prämie macht den Unterschied. Alles andere ist für jeden Halter gleich. Wir rechnen mit ${h.num(x.X.jahre)} Jahren und vergleichen die Kfz-Steuer mit einem Benziner mit ${h.num(x.X.ccm)} cm³ und ${h.num(x.X.co2)} g CO₂ je Kilometer.</p>
${h.table(['Haushalt, zu versteuerndes Einkommen', 'Prämie', 'Kfz-Steuer gespart', 'THG-Quote geschätzt', 'Zusammen'], x.haus.map(([n, z, k]) => { const r = x.f(z, k); return [n, r.praemie ? h.eur(r.praemie) : 'keine', h.eur(r.steuer), h.eur(r.thg), h.eur(r.summe)]; }), `Rechenbeispiele über ${h.num(x.X.jahre)} Jahre`)}
<p>Am ${h.a('tesla-model-y', h.name(x.y))} gezeigt: Der Listenpreis beträgt ${h.eur(x.y.preis)}. Zieht man für den Beispielhaushalt die ${h.eur(x.r.summe)} ab, bleiben rechnerisch ${h.eur(x.y.preis - x.r.summe)}. Das ist kein Angebotspreis, denn Steuer und THG-Quote wirken erst über die Jahre. Ihren genauen Prämienbetrag zeigt der ${h.a('praemie-rechner', 'Prämienrechner')}.</p>
<h2>E-Kennzeichen: was es bringt und was sich ändern kann</h2>
<p>Das E am Ende des Kennzeichens bekommen Sie nach ${h.src('fzv11', '§ 11 der Zulassungsverordnung')} auf Antrag bei der Zulassung. Es ist die Eintrittskarte für örtliche Vorteile. ${h.src('emog3', '§ 3 des Elektromobilitätsgesetzes')} erlaubt den Kommunen vier Dinge: eigene Parkplätze, geringere oder keine Parkgebühren, die Freigabe von Busspuren und Ausnahmen von Zufahrtsverboten. Erlauben heißt nicht vorschreiben. In der einen Stadt parken Sie zwei Stunden frei, in der nächsten zahlen Sie wie alle.</p>
<p>Nach ${h.src('emog8', '§ 8')} gilt das Gesetz nur bis zum ${h.date(h.P.emog.befristet_bis)}. Die ${h.src('bregEmog', 'Bundesregierung')} schreibt, dass der Bundestag der Verlängerung am ${h.date(h.P.emog.bundestag)} zugestimmt hat und der Bundesrat noch folgen muss. Verlassen Sie sich im Januar also nicht auf alte Schilder und Listen, bis das neue Gesetz verkündet ist.</p>
<h2>Was nicht auf dieser Liste steht</h2>
<p>Rabatte der Hersteller sind keine Förderung, auch wenn sie so heißen. Citroën und Volkswagen werben zum Beispiel mit eigenen Prämien, die an Bedingungen und Fristen hängen. Lassen Sie sich solche Nachlässe getrennt ausweisen, damit Sie Angebote vergleichen können. Auch Zuschüsse einzelner Länder oder Stadtwerke führen wir nicht einzeln auf, weil sie oft nach Wochen ausgeschöpft sind. Was das Auto danach im Alltag kostet, rechnet ${h.a('elektroauto-kosten', 'Elektroauto Kosten im Jahr')}, die niedrigsten Preise stehen unter ${h.a('guenstige-elektroautos', 'günstige Elektroautos')}.</p>`; },
  },
});
