import { defineDe } from '../../lib/guide-types';
import { duo } from '../../lib/duo';
export default defineDe({
  id: 'vw-id-polo-vs-cupra-raval', kind: 'vergleich', modelle: ['vw-id-polo', 'cupra-raval'],
  related: ['volkswagen-elektroautos', 'cupra-elektroautos', 'renault-5-vs-vw-id-polo', 'elektroauto-kleinwagen'], sources: ['kba', 'adacWinter', 'bdew'],
  de: {
    title: 'VW ID. Polo vs Cupra Raval 2026: Preis und Unterschied',
    description: 'VW ID. Polo vs Cupra Raval 2026: gleicher Akku, gleicher Kofferraum, aber 4.855 € Preisunterschied. Was der Cupra extra bietet und wann sie fast gleich kosten.',
    h1: 'VW ID. Polo vs Cupra Raval: derselbe Akku, zwei Preise',
    intro: 'Im Vergleich VW ID. Polo vs Cupra Raval sind Akku, Ladezeit und Kofferraum gleich. Billiger ist der VW; mit großem Akku kosten beide fast dasselbe.',
    nav: 'ID. Polo vs Raval', card: 'Gleicher Akku, gleicher Kofferraum: Wofür Cupra in der Basis 4.855 € mehr verlangt.',
    resume: (h, ms) => { const d = duo(h, ms); return `VW ID. Polo vs Cupra Raval ist der Vergleich zweier Autos mit derselben Technik. Beide haben in der Grundversion ${d.n(d.a.akku!)} kWh, laden mit bis zu ${d.n(d.a.dc_kw!)} kW in ${d.n(d.a.dc_min!)} Minuten von 10 auf 80 %, treiben die Vorderräder an und fassen ${d.n(d.a.kofferraum!)} Liter Gepäck. Auch die Reichweite unterscheidet sich mit ${d.n(d.a.wltp)} und ${d.n(d.b.wltp)} km kaum. Beim Preis liegen ${d.dP} dazwischen: ${d.e(d.a.preis)} für den ID. Polo Trend, ${d.e(d.b.preis)} für den Raval Plus. Cupra startet erst mit einer besseren Ausstattungslinie, ${d.n(d.b.kw!)} statt ${d.n(d.a.kw!)} kW und längerer Garantie. Mit großem Akku schmilzt der Abstand auf ${d.e(d.b.max_preis! - d.a.max_preis!)}. Daraus folgt eine einfache Regel: Wollen Sie den billigsten Wagen, nehmen Sie den VW. Wollen Sie ohnehin den großen Akku, entscheiden Form, Ausstattung und das Angebot des Händlers, denn technisch machen Sie mit keinem etwas falsch.`; },
    faqs: (h, ms) => { const d = duo(h, ms); return [
      { q: 'Warum ist der Cupra Raval teurer als der VW ID. Polo?', a: `Weil die günstigste Version eine andere ist. VW verkauft mit dem Trend eine einfache Ausstattung, Cupra beginnt beim Raval mit der Linie Plus und ${d.n(d.b.kw! - d.a.kw!)} kW mehr Leistung. Dazu gibt Cupra laut ADAC ${d.g(d.b)} Garantie, VW ${d.g(d.a)}. Mit dem Akku von 52 kWh kosten beide fast dasselbe.` },
      { q: 'Wie weit fahren ID. Polo und Raval mit dem 52-kWh-Akku?', a: `Der ${d.a.max_version} kommt laut ADAC auf ${d.n(d.a.max_wltp!)} km nach WLTP und kostet ${d.e(d.a.max_preis!)}, der ${d.b.max_version} auf ${d.n(d.b.max_wltp!)} km für ${d.e(d.b.max_preis!)}. Gegenüber der Grundversion zahlen Sie beim VW ${d.e(d.a.max_preis! - d.a.preis)} mehr, beim Cupra ${d.e(d.b.max_preis! - d.b.preis)}. Der Sprung lohnt sich also beim Cupra eher.` },
      { q: 'Gibt es den ID. Polo und den Raval mit Wärmepumpe?', a: `Beim ID. Polo führt der ADAC sie für 990 € Aufpreis. Für den Raval steht im Katalog keine Angabe, fragen Sie im Autohaus nach. Nötig ist sie für ein Stadtauto mit Garage selten. Wer im Winter regelmäßig längere Strecken fährt, spart damit Strom für die Heizung und gewinnt etwas Reichweite.` },
    ]; },
    body: (h, ms) => { const d = duo(h, ms); return `
<h2>Was wirklich gleich ist</h2>
<p>VW und Cupra gehören zum selben Konzern, und das merkt man den Datenblättern an. Länge ${d.m(d.a.laenge)} und ${d.m(d.b.laenge)} m, Wendekreis jeweils ${d.n(d.xa.wendekreis!, 1)} Meter, Anhängelast jeweils ${d.n(d.xa.anhaenger!)} kg, Verbrauch jeweils ${d.n(d.a.verbrauch!, 1)} kWh je 100 km. Für den Strom zahlen Sie bei ${d.km} km im Jahr also in beiden rund ${d.s(d.a)}. Auch im Winter kommen sie gleich weit, um 0 °C rechnerisch ${d.w(d.a)} und ${d.w(d.b)} km. Wer Ihnen hier große technische Unterschiede verkauft, erzählt Geschichten.</p>
<h2>Was den Cupra anders macht</h2>
<p>Er ist ${d.n((d.xa.breite! - d.xb.breite!) / 10)} cm schmaler und etwas flacher gezeichnet. Mit ${d.n(d.b.kw!)} kW braucht er ${d.n(d.xb.null100!, 1)} statt ${d.n(d.xa.null100!, 1)} Sekunden bis 100 km/h. Bei der Zuladung hat er ${d.n(d.xb.zuladung! - d.xa.zuladung!)} kg mehr Spielraum. Das sind Nuancen. Ins Gewicht fällt eher die Garantie: Drei zusätzliche Jahre sind beim Wiederverkauf nach drei oder vier Jahren ein Argument.</p>
<h2>So rechnen Sie Ihr Angebot</h2>
<p>Schreiben Sie auf, welche Extras Sie beim ID. Polo Trend dazubestellen würden, zum Beispiel Wärmepumpe, Rückfahrkamera oder bessere Sitze. Kommen dabei mehrere tausend Euro zusammen, ist der Raval plötzlich nicht mehr teurer. Brauchen Sie nichts davon, bleibt der VW der günstigere Wagen. Achten Sie außerdem auf die Lieferzeit: Beide stehen laut ADAC erst seit September 2026 in der Preisliste.</p>
${d.daten}
<h2>Stand der Zulassungen und Alternativen</h2>
<p>Überraschend führt der Cupra: ${d.n(d.b.kba)} Neuzulassungen bis ${d.bis}, beim ID. Polo sind es ${d.n(d.a.kba)}. Der wichtigste Gegner außerhalb des Konzerns ist der Renault, siehe ${h.a('renault-5-vs-vw-id-polo', 'Renault 5 gegen ID. Polo')}. Wer eine Klasse größer sucht, vergleicht ${h.a('vw-id3-vs-cupra-born', 'ID.3 und Born')}. Mehr Modelle der Marken zeigen ${h.a('cupra-elektroautos', 'Cupra Elektroauto')} und ${h.a('elektroauto-kleinwagen', 'Elektro-Kleinwagen')}.</p>`; },
  },
});
