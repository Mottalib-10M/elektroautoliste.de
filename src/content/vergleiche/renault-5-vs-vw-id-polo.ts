import { defineDe } from '../../lib/guide-types';
import { duo } from '../../lib/duo';
export default defineDe({
  id: 'renault-5-vs-vw-id-polo', kind: 'vergleich', modelle: ['renault-5', 'vw-id-polo'],
  related: ['renault-5', 'vw-id-polo-vs-cupra-raval', 'renault-5-vs-citroen-e-c3', 'elektroauto-kleinwagen'], sources: ['kba', 'adacWinter', 'bdew'],
  de: {
    title: 'Renault 5 vs VW ID. Polo 2026: Preis, Akku, Kofferraum',
    description: 'Renault 5 vs VW ID. Polo 2026: zwei elektrische Kleinwagen um 25.000 €, mit Reichweite, Kofferraum, Ladezeit, Wärmepumpe und dem Preis der größeren Akkus.',
    h1: 'Renault 5 vs VW ID. Polo: das Duell der Kleinwagen',
    intro: 'Im Duell Renault 5 vs VW ID. Polo ist der VW neu, billiger und geräumiger. Der Renault kontert mit Ausstattung und dem günstigeren großen Akku.',
    nav: 'Renault 5 vs ID. Polo', card: 'Zwei elektrische Kleinwagen um 25.000 €: mehr Platz im VW, günstigerer großer Akku im Renault.',
    resume: (h, ms) => { const d = duo(h, ms); return `Im Vergleich Renault 5 vs VW ID. Polo kostet der VW in der Grundversion ${d.e(d.b.preis)} und damit ${d.dP} weniger als der Renault für ${d.e(d.a.preis)}. Bei der Reichweite sind sie praktisch gleich: ${d.n(d.b.wltp)} km nach WLTP im ID. Polo, ${d.n(d.a.wltp)} km im Renault 5. Der VW bietet mit ${d.n(d.b.kofferraum!)} Litern aber ${d.dK} Liter mehr Kofferraum und lädt mit bis zu ${d.n(d.b.dc_kw!)} kW, der Renault mit ${d.n(d.a.dc_kw!)} kW. Anders sieht es aus, wenn Sie den größeren Akku wollen. Renault verkauft ihn schon ab ${d.e(d.a.max_preis!)} mit ${d.n(d.a.max_wltp!)} km, VW erst ab ${d.e(d.b.max_preis!)} mit ${d.n(d.b.max_wltp!)} km. Der Aufpreis beträgt also ${d.e(d.a.max_preis! - d.a.preis)} gegen ${d.e(d.b.max_preis! - d.b.preis)}. Wer wenig ausgeben und viel einladen will, nimmt den ID. Polo; wer oft weiter fährt, bekommt beim Renault 5 mehr Reichweite fürs Geld.`; },
    faqs: (h, ms) => { const d = duo(h, ms); return [
      { q: 'Ist der VW ID. Polo größer als der Renault 5?', a: `Ja, um ${d.dL} cm. Der ID. Polo ist ${d.m(d.b.laenge)} m lang und laut ADAC ${d.m(d.xb.breite)} m breit, der Renault 5 ${d.m(d.a.laenge)} m lang und ${d.m(d.xa.breite)} m breit. Beide haben fünf Sitze. Der Renault wendet dafür enger: ${d.n(d.xa.wendekreis!, 1)} statt ${d.n(d.xb.wendekreis!, 1)} Meter Wendekreis, das hilft in engen Straßen.` },
      { q: 'Hat der Renault 5 eine Wärmepumpe, der ID. Polo nicht?', a: `Beim Renault 5 führt der ADAC sie als Serienausstattung, beim ID. Polo kostet sie 990 € Aufpreis. Eine Wärmepumpe senkt den Strombedarf der Heizung und hilft vor allem bei Kälte und längeren Fahrten. Wer sie beim VW mitbestellt, zahlt ${d.e(d.b.preis + 990)} und liegt damit nur noch ${d.e(d.a.preis - d.b.preis - 990)} unter dem Renault.` },
      { q: 'Welcher Kleinwagen hat den haltbareren Akku, Renault 5 oder ID. Polo?', a: `Das lässt sich nicht seriös vorhersagen. Bei der Garantie stehen beide gleich: ${d.ag(d.a)}. Die Zellen unterscheiden sich aber: Der VW nutzt in der Grundversion Lithium-Eisenphosphat, der Renault eine Mischung mit Nickel, Mangan und Cobalt. Die erste Sorte gilt als genügsamer beim vollen Laden, die zweite speichert mehr Strom bei gleichem Gewicht.` },
    ]; },
    body: (h, ms) => { const d = duo(h, ms); return `
<h2>Der Neue gegen den Bekannten</h2>
<p>Den ${h.a('renault-5', 'Renault 5')} gibt es seit 2025, er kam von Januar bis ${d.bis} auf ${d.n(d.a.kba)} Neuzulassungen. Der ID. Polo steht laut ADAC erst seit Herbst 2026 in der Preisliste und zählt bisher ${d.n(d.b.kba)}. Das heißt auch: Für den VW gibt es kaum Erfahrungen, kaum Vorführwagen und noch wenig Gebrauchte. Wer nicht warten will, findet den Renault leichter beim Händler.</p>
<h2>Warum der VW mehr Platz hat</h2>
<p>${d.n(d.b.kofferraum!)} Liter sind für einen Wagen dieser Länge viel, der Renault fasst ${d.n(d.a.kofferraum!)} Liter. Mit umgelegter Rückbank wird der Abstand kleiner: ${d.n(d.xb.kofferMax!)} gegen ${d.n(d.xa.kofferMax!)} Liter. Beide dürfen einen kleinen Anhänger mit ${d.n(d.xa.anhaenger!)} kg ziehen, genug für Grünschnitt oder Möbel. Der Renault ist dafür das flinkere Auto, ${d.n(d.xa.null100!, 1)} Sekunden bis 100 km/h gegen ${d.n(d.xb.null100!, 1)} Sekunden im VW.</p>
<h2>Großer Akku: hier dreht sich das Bild</h2>
<p>In der Basis gewinnt VW beim Preis, eine Stufe höher Renault. Für ${d.e(d.a.max_preis!)} fährt der Renault 5 ${d.n(d.a.max_wltp!)} km weit. Für ${d.e(d.b.max_preis!)} kommt der ID. Polo auf ${d.n(d.b.max_wltp!)} km, hat dann aber auch die bessere Ausstattungslinie Life. Je zusätzlichem Kilometer zahlen Sie beim Renault ${d.e((d.a.max_preis! - d.a.preis) / (d.a.max_wltp! - d.a.wltp), 2)}, beim VW ${d.e((d.b.max_preis! - d.b.preis) / (d.b.max_wltp! - d.b.wltp), 2)}. Für lange Strecken spricht die Rechnung also für den Franzosen.</p>
${d.daten}
<h2>Verbrauch, Winter und weitere Rivalen</h2>
<p>Der VW ist mit ${d.n(d.b.verbrauch!, 1)} kWh je 100 km etwas sparsamer als der Renault mit ${d.n(d.a.verbrauch!, 1)} kWh, im Jahr sind das rund ${d.dS}. Um 0 °C bleiben rechnerisch ${d.w(d.b)} und ${d.w(d.a)} km. Technisch fast baugleich mit dem ID. Polo ist der Cupra, siehe ${h.a('vw-id-polo-vs-cupra-raval', 'ID. Polo gegen Raval')}. Noch günstiger als beide ist der ${h.a('citroen-e-c3', 'Citroën ë-C3')}, weitere kurze Autos stehen unter ${h.a('elektroauto-kleinwagen', 'Elektro-Kleinwagen')}.</p>`; },
  },
});
