import { defineDe } from '../../lib/guide-types';
import { duo } from '../../lib/duo';
export default defineDe({
  id: 'renault-5-vs-citroen-e-c3', kind: 'vergleich', modelle: ['renault-5', 'citroen-e-c3'],
  related: ['renault-5', 'citroen-e-c3', 'renault-5-vs-vw-id-polo', 'dacia-spring-vs-citroen-e-c3'], sources: ['kba', 'adacWinter', 'bdew'],
  de: {
    title: 'Renault 5 vs Citroën ë-C3 2026: was der Aufpreis bringt',
    description: 'Renault 5 vs Citroën ë-C3 2026: über 6.000 € Abstand in der Basis, aber fast gleiche Reichweite mit größerem Citroën-Akku. Laden, Platz, Verbrauch, Garantie.',
    h1: 'Renault 5 vs Citroën ë-C3: Stil oder Sparpreis?',
    intro: 'Beim Vergleich Renault 5 vs Citroën ë-C3 führen die Grundpreise in die Irre. Entscheidend ist, welchen Akku des Citroën Sie gegen den Renault stellen.',
    nav: 'Renault 5 vs ë-C3', card: 'Warum der ë-C3 mit großem Akku der eigentliche Gegner des Renault 5 ist.',
    resume: (h, ms) => { const d = duo(h, ms); return `Renault 5 vs Citroën ë-C3 sieht zuerst nach einem klaren Preissieg aus: ${d.e(d.b.preis)} für den Citroën, ${d.e(d.a.preis)} für den Renault, ein Abstand von ${d.dP}. In dieser Version fährt der ë-C3 aber nur ${d.n(d.b.wltp)} km nach WLTP und hat kein Schnellladen ab Werk, der Renault schafft ${d.n(d.a.wltp)} km und lädt mit bis zu ${d.n(d.a.dc_kw!)} kW. Fair wird der Vergleich mit größerem Citroën-Akku. Für ${d.e(d.b.max_preis!)} fährt der ë-C3 ${d.n(d.b.max_wltp!)} km und kostet immer noch ${d.e(d.a.preis - d.b.max_preis!)} weniger als der einfachste Renault. Dazu kommt der Kofferraum: ${d.n(d.b.kofferraum!)} Liter im Citroën, ${d.n(d.a.kofferraum!)} im Renault. Der Renault 5 antwortet mit weniger Verbrauch, strafferem Antritt und einem stärkeren Lader für die Wallbox. Wer rechnet, landet beim ë-C3 mit großem Akku. Wer Freude an Form und Fahren sucht und wenig Gepäck hat, beim Renault.`; },
    faqs: (h, ms) => { const d = duo(h, ms); return [
      { q: 'Welcher ë-C3 fährt so weit wie ein Renault 5?', a: `Der ë-C3 You mit dem größeren Akku. Er kommt laut Preisliste auf bis zu ${d.n(d.b.max_wltp!)} km nach WLTP und kostet ${d.e(d.b.max_preis!)}. Der Renault 5 mit 40 kWh schafft ${d.n(d.a.wltp)} km für ${d.e(d.a.preis)}. Erst der Renault mit 52 kWh zieht davon: ${d.n(d.a.max_wltp!)} km, dann aber für ${d.e(d.a.max_preis!)}.` },
      { q: 'Lädt der Renault 5 an der Wallbox schneller als der Citroën ë-C3?', a: `Ja. Der Renault nimmt serienmäßig ${d.n(d.a.ac_kw!)} kW Wechselstrom auf, der ë-C3 ${d.n(d.b.ac_kw!, 1)} kW. Einen stärkeren Lader mit 11 kW bietet Citroën laut Preisliste für 400 € an, er lässt sich in der Basisversion aber nicht mit dem Gleichstromanschluss kombinieren. Für eine Nacht zu Hause reichen beide Werte.` },
      { q: 'Welcher ist im Stadtverkehr handlicher, Renault 5 oder ë-C3?', a: `Der Renault. Er ist ${d.m(d.a.laenge)} m lang, der Citroën ${d.m(d.b.laenge)} m, und sein Wendekreis ist laut ADAC mit ${d.n(d.xa.wendekreis!, 1)} Metern um gut einen halben Meter kleiner. Außerdem ist er ${d.n((d.xb.breite! - d.xa.breite!) / 10)} cm schmaler. Im Citroën sitzt man höher, was vielen beim Ein- und Aussteigen lieber ist.` },
    ]; },
    body: (h, ms) => { const d = duo(h, ms); return `
<h2>Drei Preise, die Sie kennen sollten</h2>
<p>Die Reihenfolge lautet: ${d.e(d.b.preis)} für den ${h.a('citroen-e-c3', 'ë-C3')} mit kleinem Akku, ${d.e(d.b.max_preis!)} für den ë-C3 mit großem Akku, ${d.e(d.a.preis)} für den ${h.a('renault-5', 'Renault 5')}. Der mittlere Wagen macht die Entscheidung schwer. Er fährt so weit wie der Renault, lädt an der Säule mit bis zu 100 kW und hat fünf Plätze. Bis zum ${h.date('2026-12-31')} gibt Citroën Privatkunden außerdem eine eigene Prämie von 3.000 €, die der Renault nicht hat.</p>
<h2>Was der Renault besser kann</h2>
<p>Er wirkt nicht nur moderner, er ist es auch an ein paar Stellen. ${d.n(d.xa.null100!, 1)} Sekunden bis 100 km/h gegen ${d.n(d.xb.null100!, 1)} Sekunden merkt man beim Auffahren auf die Landstraße. Die Wärmepumpe ist laut ADAC Serie. Und er braucht ${d.n(d.a.verbrauch!, 1)} statt ${d.n(d.b.verbrauch!, 1)} kWh je 100 km, bei ${d.km} km im Jahr rund ${d.dS} weniger Strom. Bis dieser Vorteil ${d.e(d.a.preis - d.b.max_preis!)} Mehrpreis hereinholt, vergehen allerdings viele Jahre.</p>
<h2>Was im Citroën besser passt</h2>
<p>Der ë-C3 ist höher gebaut und fasst ${d.dK} Liter mehr. Citroën misst das Volumen bis unters Dach, unter der Hutablage sind es nach eigener Angabe 310 Liter; auch dann liegt er nah am Renault. Auf der Autobahn ist er der langsamere: Bei ${d.n(d.xb.vmax!)} km/h regelt er ab, der Renault bei ${d.n(d.xa.vmax!)} km/h. Wer viel Langstrecke fährt, sollte das bei einer Probefahrt erleben, bevor er unterschreibt.</p>
${d.daten}
<h2>Kälte, Garantie und der nächste Schritt</h2>
<p>Im Winter um 0 °C rechnen wir mit ${d.w(d.a)} km für den Renault 5 und ${d.w(d.b)} km für den einfachsten ë-C3. Auf das Auto geben beide Marken laut ADAC ${d.g(d.a)} Garantie, weniger als die Hersteller aus Korea oder China. Vergleichen Sie den Renault auch mit dem neuen VW, siehe ${h.a('renault-5-vs-vw-id-polo', 'Renault 5 gegen ID. Polo')}. Noch billiger als der Citroën ist nur der Dacia, siehe ${h.a('dacia-spring-vs-citroen-e-c3', 'Spring gegen ë-C3')}.</p>`; },
  },
});
