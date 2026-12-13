import { defineDe } from '../../lib/guide-types';
import { duo } from '../../lib/duo';
export default defineDe({
  id: 'skoda-elroq-vs-skoda-epiq', kind: 'vergleich', modelle: ['skoda-elroq', 'skoda-epiq'],
  related: ['skoda-elroq', 'skoda-elektroautos', 'skoda-elroq-vs-skoda-enyaq', 'elektro-suv'], sources: ['kba', 'adacWinter', 'bdew'],
  de: {
    title: 'Skoda Elroq vs Skoda Epiq 2026: reicht der kleine SUV?',
    description: 'Skoda Elroq vs Skoda Epiq 2026: fast 12.000 € Unterschied bei gleich großem Kofferraum. Reichweite, Schnellladen, Anhängelast und der Epiq 55 im Vergleich.',
    h1: 'Skoda Elroq vs Skoda Epiq: reicht der kleine?',
    intro: 'Im Vergleich Skoda Elroq vs Skoda Epiq kostet der kleine Bruder fast 12.000 € weniger und lädt genauso viel Gepäck ein. Für Stadt und Pendeln reicht er; für Autobahn und Anhänger nehmen Sie den Elroq.',
    nav: 'Elroq vs Epiq', card: 'Gleich viel Kofferraum, fast 12.000 € Abstand: Für wen der kleinere Skoda genügt.',
    resume: (h, ms) => { const d = duo(h, ms); return `Skoda Elroq vs Skoda Epiq ist vor allem eine Frage der Strecke. Der Epiq kostet ${d.e(d.b.preis)}, der Elroq ${d.e(d.a.preis)}, ein Abstand von ${d.dP}. Beim Gepäck gibt es dafür keinen Gegenwert: ${d.n(d.b.kofferraum!)} Liter im Epiq, ${d.n(d.a.kofferraum!)} im Elroq, obwohl der kleinere ${d.dL} cm kürzer ist. Der Unterschied liegt unter dem Blech. Der Elroq hat ${d.n(d.a.akku!)} statt ${d.n(d.b.akku!)} kWh, fährt ${d.n(d.a.wltp)} statt ${d.n(d.b.wltp)} km nach WLTP und nimmt am Schnelllader bis zu ${d.n(d.a.dc_kw!)} kW auf, der einfachste Epiq nur ${d.n(d.b.dc_kw!)} kW. Dazwischen steht der ${d.b.max_version}: ${d.n(d.b.max_wltp!)} km für ${d.e(d.b.max_preis!)}, also fast die Reichweite des Elroq 60 für ${d.e(d.a.preis - d.b.max_preis!)} weniger. Für Stadt, Pendeln und Wochenendausflüge reicht der Epiq. Der Elroq lohnt sich mit drei großen Personen hinten, Anhänger oder vielen Autobahnkilometern.`; },
    faqs: (h, ms) => { const d = duo(h, ms); return [
      { q: 'Hat der Skoda Epiq wirklich so viel Kofferraum wie der Elroq?', a: `Bei aufrechter Rückbank ja: ${d.n(d.b.kofferraum!)} gegen ${d.n(d.a.kofferraum!)} Liter. Klappen Sie die Lehnen um, zieht der Elroq mit ${d.n(d.xa.kofferMax!)} Litern davon, der Epiq kommt laut ADAC auf ${d.n(d.xb.kofferMax!)} Liter. Für Wocheneinkauf und Koffer sind beide gleich gut, für Fahrräder oder ein Regal ist der Elroq praktischer.` },
      { q: 'Reicht der Epiq 35 für Urlaubsfahrten oder besser der Epiq 55?', a: `Für lange Strecken besser der größere. Der Epiq 35 fährt ${d.n(d.b.wltp)} km nach WLTP, im Winter rechnerisch etwa ${d.w(d.b)} km, und lädt mit höchstens ${d.n(d.b.dc_kw!)} kW. Von 10 auf 80 % vergehen ${d.n(d.b.dc_min!)} Minuten, für vergleichsweise wenig neue Strecke. Der ${d.b.max_version} kostet ${d.e(d.b.max_preis! - d.b.preis)} mehr und kommt ${d.n(d.b.max_wltp! - d.b.wltp)} km weiter.` },
      { q: 'Wie schwer darf ein Anhänger am Epiq und am Elroq sein?', a: `Der ADAC nennt für den Elroq 60 eine gebremste Anhängelast von ${d.n(d.xa.anhaenger!)} kg, für den Epiq 35 ${d.n(d.xb.anhaenger!)} kg. Beides reicht für einen Fahrradträger auf der Kupplung oder einen kleinen Anhänger, für einen Wohnwagen ist keiner gedacht. Prüfen Sie vor dem Kauf die Werte der gewünschten Version.` },
    ]; },
    body: (h, ms) => { const d = duo(h, ms); return `
<h2>Womit der Elroq sein Geld verdient</h2>
<p>Der ${h.a('skoda-elroq', 'Skoda Elroq')} treibt die Hinterräder an und leistet ${d.n(d.a.kw!)} kW, der Epiq die Vorderräder mit ${d.n(d.b.kw!)} kW. Bis 100 km/h braucht der große ${d.n(d.xa.null100!, 1)} Sekunden, der kleine ${d.n(d.xb.null100!, 1)}. Überraschend ist der Wendekreis: Trotz der größeren Länge dreht der Elroq auf ${d.n(d.xa.wendekreis!, 1)} Metern, der Epiq braucht ${d.n(d.xb.wendekreis!, 1)} Meter. In der Tiefgarage fährt sich der größere Skoda also keineswegs unhandlicher, er braucht nur die längere Lücke.</p>
<h2>Laden: der eigentliche Abstand</h2>
<p>${d.n(d.a.dc_min!)} gegen ${d.n(d.b.dc_min!)} Minuten von 10 auf 80 % klingt harmlos. Entscheidend ist, wie viel dabei in den Akku kommt: 70 % von ${d.n(d.a.akku!)} kWh sind rund ${d.n(d.a.akku! * 0.7)} kWh, beim Epiq sind es ${d.n(d.b.akku! * 0.7)} kWh. Der Elroq holt sich also in kürzerer Zeit mehr als die anderthalbfache Energie. An der Wallbox laden beide mit ${d.n(d.a.ac_kw!)} kW; der Epiq ist dort wegen des kleineren Akkus früher voll.</p>
<h2>Was der Abstand im Monat heißt</h2>
<p>Viele unterschreiben einen Vertrag über drei Jahre statt zu kaufen. Nehmen wir an, ein Händler böte beide zum selben Verhältnis von Rate und Listenpreis an, 0,75 % im Monat. Dann läge der Epiq bei ${d.e(d.b.preis * 0.0075)}, der Elroq bei ${d.e(d.a.preis * 0.0075)}. Auf 36 Monate macht das ${d.e((d.a.preis - d.b.preis) * 0.0075 * 36)} Unterschied, genug für den Strom mehrerer Jahre. In der Praxis sind beliebte Modelle oft besser rabattiert als neue. Es kann deshalb passieren, dass ein Elroq vom Hof kaum mehr kostet als ein frisch bestellter Epiq. Lassen Sie sich beide Angebote am selben Tag rechnen und prüfen Sie sie mit dem ${h.a('elektroauto-leasing', 'Leasingrechner')}.</p>
<h2>Der Epiq 55 als Mittelweg</h2>
<p>Viele, die zwischen den beiden schwanken, suchen eigentlich diesen Wagen. Für ${d.e(d.b.max_preis!)} fährt er nach Norm ${d.n(d.b.max_wltp!)} km und liegt damit nur ${d.n(d.a.wltp - d.b.max_wltp!)} km hinter dem Elroq 60. Umgekehrt kostet der ${d.a.max_version} ${d.e(d.a.max_preis!)} und kommt auf ${d.n(d.a.max_wltp!)} km. Überlegen Sie zuerst, welche Strecke Sie brauchen, und erst danach, welches Format.</p>
${d.daten}
<h2>Verbrauch und Zulassungen</h2>
<p>Der Epiq ist mit ${d.n(d.b.verbrauch!, 1)} kWh je 100 km sparsamer als der Elroq mit ${d.n(d.a.verbrauch!, 1)} kWh; bei ${d.km} km sind das rund ${d.dS} im Jahr. Seit seinem Start 2026 wurden ${d.n(d.b.kba)} Epiq zugelassen, vom Elroq ${d.n(d.a.kba)}. Alle Modelle der Marke stehen unter ${h.a('skoda-elektroautos', 'Skoda Elektroauto')}. Nach oben grenzt den Elroq der ${h.a('skoda-elroq-vs-skoda-enyaq', 'Vergleich mit dem Enyaq')} ab.</p>`; },
  },
});
