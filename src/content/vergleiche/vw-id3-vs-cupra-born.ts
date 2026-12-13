import { defineDe } from '../../lib/guide-types';
import { duo } from '../../lib/duo';
export default defineDe({
  id: 'vw-id3-vs-cupra-born', kind: 'vergleich', modelle: ['vw-id3', 'cupra-born'],
  related: ['vw-id3', 'cupra-elektroautos', 'volkswagen-elektroautos', 'skoda-elroq'], sources: ['kba', 'adacWinter', 'bdew'],
  de: {
    title: 'VW ID.3 vs Cupra Born 2026: Unterschied und Aufpreis',
    description: 'VW ID.3 vs Cupra Born 2026: gleiche Plattform, anderer Akku. Warum der Born in der Basis mehr kostet, wie weit beide fahren und was die längere Garantie bringt.',
    h1: 'VW ID.3 vs Cupra Born: lohnt sich der Aufpreis?',
    intro: 'Das Duell VW ID.3 vs Cupra Born ist technisch eines unter Geschwistern. Fast 6.000 € Abstand in der Basis erklären sich durch Akku, Leistung und Garantie.',
    nav: 'ID.3 vs Born', card: 'Zwei Geschwister mit verschieden großem Akku: Wofür der Cupra mehr verlangt.',
    resume: (h, ms) => { const d = duo(h, ms); return `VW ID.3 vs Cupra Born ist ein Vergleich unter Geschwistern: gleiche Plattform, Heckantrieb, fast derselbe Kofferraum mit ${d.n(d.a.kofferraum!)} und ${d.n(d.b.kofferraum!)} Litern. Trotzdem kostet der Born in der Grundversion ${d.e(d.b.preis)} und der ID.3 Neo ${d.e(d.a.preis)}. Der Grund ist der Akku: Cupra beginnt bei ${d.n(d.b.akku!)} kWh, VW bei ${d.n(d.a.akku!)} kWh. Nach WLTP fährt der Born deshalb ${d.n(d.b.wltp)} km weit, der ID.3 ${d.n(d.a.wltp)} km. Je Kilometer Reichweite zahlen Sie am Ende fast gleich viel, ${d.je(d.a)} beim VW und ${d.je(d.b)} beim Cupra. Dazu kommt die längere Garantie: ${d.g(d.b)} bei Cupra, ${d.g(d.a)} bei VW. Wer möglichst wenig ausgeben will und meist kürzere Wege fährt, ist mit dem ID.3 gut bedient. Wer die zusätzlichen Kilometer ohnehin braucht, zahlt beim Born keinen Aufschlag für den Namen.`; },
    faqs: (h, ms) => { const d = duo(h, ms); return [
      { q: 'Was ist der Unterschied zwischen VW ID.3 und Cupra Born?', a: `Beide stehen auf derselben Plattform und laden ähnlich schnell. In der Grundversion hat der Born ${d.n(d.b.akku!)} statt ${d.n(d.a.akku!)} kWh und ${d.n(d.b.kw!)} statt ${d.n(d.a.kw!)} kW. Außen ist der Cupra ${d.dL} cm länger und sportlicher gezeichnet. VW hat den ID.3 Neo 2026 überarbeitet, mit Tasten statt Touchflächen; auch der Born bekam eine neue Front.` },
      { q: 'Welcher ist mit großem Akku günstiger, ID.3 oder Born?', a: `Fast kein Unterschied. Den ID.3 Neo Life mit 79 kWh führt VW für ${d.e(d.a.max_preis!)} mit ${d.n(d.a.max_wltp!)} km, den Born Endurance mit ebenfalls 79 kWh Cupra für 45.990 € mit bis zu 627 km. Der teurere Born VZ kostet ${d.e(d.b.max_preis!)}, bietet vor allem mehr Leistung und kommt auf ${d.n(d.b.max_wltp!)} km.` },
      { q: 'Gibt VW beim ID.3 eine eigene Prämie dazu?', a: `Volkswagen nennt auf der Modellseite eine ID. Kaufprämie von bis zu 4.000 € inklusive Mehrwertsteuer. Im Konfiguratorpreis von ${d.e(d.a.preis)} ist sie noch nicht abgezogen. Wie viel davon für Ihre Bestellung gilt, sagt der Händler. Fragen Sie bei Cupra nach einer vergleichbaren Aktion, sonst wächst der Abstand zwischen beiden weiter.` },
    ]; },
    body: (h, ms) => { const d = duo(h, ms); return `
<h2>Der Akku erklärt fast alles</h2>
<p>Stellen Sie die Grundversionen nebeneinander, vergleichen Sie zwei verschieden große Batterien. Der Born hat ${d.n(d.b.akku! - d.a.akku!)} kWh mehr und fährt ${d.dW} km weiter. Im Winter um 0 °C bleiben rechnerisch ${d.w(d.b)} km, beim ID.3 ${d.w(d.a)} km. Für den täglichen Weg zur Arbeit ist das gleichgültig, für die Fahrt zu den Großeltern unter Umständen eine Ladepause. Beim Verbrauch liegt der VW mit ${d.n(d.a.verbrauch!, 1)} kWh je 100 km knapp vor dem Cupra mit ${d.n(d.b.verbrauch!, 1)} kWh.</p>
<h2>Garantie: zwei Jahre gegen fünf</h2>
<p>Laut ADAC gibt Cupra ${d.g(d.b)}, in den ersten zwei Jahren ohne Begrenzung der Kilometer. VW bleibt bei ${d.g(d.a)}. Auf den Akku gilt bei beiden dasselbe: ${d.ag(d.a)}. Wer sein Auto lange behält, sollte beim VW den Preis einer Garantieverlängerung erfragen und zum Listenpreis addieren. Das verkleinert den Abstand, den der Prospekt zeigt.</p>
<h2>Fahren und Einladen</h2>
<p>Unterschiede sind hier klein. ${d.n(d.xa.null100!, 1)} und ${d.n(d.xb.null100!, 1)} Sekunden bis 100 km/h liegen dicht zusammen, ebenso ${d.n(d.xa.kofferMax!)} und ${d.n(d.xb.kofferMax!)} Liter mit umgeklappter Bank. Am Schnelllader kommen ${d.n(d.a.dc_kw!)} und ${d.n(d.b.dc_kw!)} kW an; der ID.3 ist in ${d.n(d.a.dc_min!)} Minuten bei 80 %, der Born in ${d.n(d.b.dc_min!)}. Eine Anhängelast führt der ADAC für keine der beiden Grundversionen auf. Am Ende entscheidet oft der Innenraum, und den sollten Sie ansehen, nicht lesen.</p>
${d.daten}
<h2>Wie gefragt beide sind</h2>
<p>Bis ${d.bis} wurden ${d.n(d.a.kba)} ID.3 und ${d.n(d.b.kba)} Born neu zugelassen. Der VW ist damit leichter als Vorführ- oder Lagerwagen zu finden, was beim Rabatt helfen kann. Sie suchen mehr Platz auf ähnlicher Technik? Dann sehen Sie sich den ${h.a('skoda-elroq', 'Skoda Elroq')} an. Eine Nummer kleiner ist das Paar ${h.a('vw-id-polo-vs-cupra-raval', 'ID. Polo und Cupra Raval')}, alle Volkswagen stehen unter ${h.a('volkswagen-elektroautos', 'VW Elektroauto')}.</p>`; },
  },
});
