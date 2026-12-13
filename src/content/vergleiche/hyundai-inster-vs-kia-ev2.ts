import { defineDe } from '../../lib/guide-types';
import { duo } from '../../lib/duo';
export default defineDe({
  id: 'hyundai-inster-vs-kia-ev2', kind: 'vergleich', modelle: ['hyundai-inster', 'kia-ev2'],
  related: ['hyundai-inster', 'kia-elektroautos', 'dacia-spring-vs-hyundai-inster', 'elektroauto-kleinwagen'], sources: ['kba', 'adacWinter', 'bdew'],
  de: {
    title: 'Hyundai Inster vs Kia EV2 2026: Preis, Sitze, Garantie',
    description: 'Hyundai Inster vs Kia EV2 2026: zwei Viersitzer aus Korea ab 24.650 €. Verschiebbare Rückbank, fünfter Sitz, größerer Akku und sieben Jahre Garantie verglichen.',
    h1: 'Hyundai Inster vs Kia EV2: welcher Koreaner passt?',
    intro: 'Der Vergleich Hyundai Inster vs Kia EV2 zeigt zwei Formate aus demselben Konzern mit fast gleichem Akku. Der eine passt in jede Lücke, der andere ist ein kleiner SUV.',
    nav: 'Inster vs EV2', card: 'Schmaler Stadtwagen gegen kleinen SUV, beide aus Korea und beide zuerst mit vier Sitzen.',
    resume: (h, ms) => { const d = duo(h, ms); return `Hyundai Inster vs Kia EV2: Beide Marken gehören zum selben Konzern, und beide Einstiegsversionen haben rund 42 kWh Akku, ${d.n(d.a.sitze!)} Sitze und Frontantrieb. Der Inster kostet ${d.e(d.a.preis)}, der EV2 ${d.e(d.b.preis)}. Bei der Reichweite liegt der leichtere Hyundai mit ${d.n(d.a.wltp)} km nach WLTP knapp vor dem Kia mit ${d.n(d.b.wltp)} km. Der EV2 ist ${d.dL} cm länger, kräftiger und bietet mit ${d.n(d.b.kofferraum!)} gegen ${d.n(d.a.kofferraum!)} Liter mehr Kofferraum. Wichtig ist die nächste Stufe: Der Inster mit ${d.n(d.a.max_wltp!)} km kostet nur ${d.e(d.a.max_preis!)}. Beim Kia kommt der fünfte Sitz erst mit der Ausstattung Air für 28.990 €, der große Akku mit ${d.n(d.b.max_wltp!)} km für ${d.e(d.b.max_preis!)}. Der Inster ist der clevere Stadtwagen für ein oder zwei Personen. Der EV2 passt besser, wenn er das Hauptauto werden soll und fünf Plätze gebraucht werden.`; },
    faqs: (h, ms) => { const d = duo(h, ms); return [
      { q: 'Hat der Kia EV2 fünf Sitze?', a: `Nicht in der billigsten Version. Der EV2 Light für ${d.e(d.b.preis)} ist ein Viersitzer mit fester Rückbank. Fünf Plätze gibt es laut Kia-Preisliste ab der Ausstattung Air für 28.990 €. Der Hyundai Inster ist in der hier gezeigten Version ebenfalls ein Viersitzer; wer zu fünft fährt, landet also beim Kia.` },
      { q: 'Ist der Hyundai Inster Select überhaupt lieferbar?', a: `Nur eingeschränkt. Hyundai führt ihn mit dem Zusatz, dass er bei teilnehmenden Händlern, auf Anfrage und solange der Vorrat reicht verkauft wird. Frei bestellbar ist laut Preisliste die Ausstattung Trend für 26.650 €. Damit kostet der Inster in der Praxis genauso viel wie der EV2 Light. Fragen Sie beim Händler nach einem Lagerwagen.` },
      { q: 'Wie groß ist der Kofferraum des Inster mit verschobener Rückbank?', a: `Ab der Ausstattung Trend lässt sich die Rückbank verschieben, der Kofferraum wächst dann je nach Stellung von 238 auf 351 Liter. In der Version Select sind es feste ${d.n(d.a.kofferraum!)} Liter. Der Kia EV2 Light hat ${d.n(d.b.kofferraum!)} Liter, und seine Lehne klappt geteilt um.` },
    ]; },
    body: (h, ms) => { const d = duo(h, ms); return `
<h2>Schmal oder breit: 19 cm, die man spürt</h2>
<p>Die Länge fällt zuerst auf, die Breite ist im Alltag wichtiger. Laut ADAC misst der ${h.a('hyundai-inster', 'Inster')} ${d.m(d.xa.breite)} m ohne Spiegel, der EV2 ${d.m(d.xb.breite)} m. In alten Parkhäusern und engen Wohnstraßen fährt der Hyundai wie ein Kleinstwagen. Im Kia sitzt man dafür nicht Schulter an Schulter. Erstaunlich: Trotz des kleineren Formats braucht der Inster mit ${d.n(d.xa.wendekreis!, 1)} Metern mehr Platz zum Wenden als der EV2 mit ${d.n(d.xb.wendekreis!, 1)} Metern.</p>
<h2>Laden: an starken Säulen fast gleich</h2>
<p>Von 10 auf 80 % nennt Hyundai ${d.n(d.a.dc_min!)} Minuten, Kia ${d.n(d.b.dc_min!)}. Beim Inster ist die Ladeleistung auf ${d.n(d.a.dc_kw!)} kW begrenzt, an einer Säule mit 100 kW rechnet Hyundai selbst mit etwa 39 Minuten, an einer mit 50 kW mit 55. Für den EV2 Light haben wir in der Preisliste keinen eindeutigen Höchstwert gefunden, der ADAC nennt 118 kW. Zu Hause laden beide mit ${d.n(d.a.ac_kw!)} kW.</p>
<h2>Sieben Jahre Kia, fünf Jahre Hyundai</h2>
<p>Hyundai gibt ${d.g(d.a)} auf das Auto, laut ADAC ohne Kilometergrenze, Kia ${d.g(d.b)}. Beim Akku ist es andersherum: ${d.ag(d.a)} bei Hyundai, ${d.ag(d.b)} bei Kia. Wer viel fährt, ist beim Hyundai also besser geschützt, wer das Auto lange und wenig bewegt, beim Kia. Einen Anhänger darf der EV2 Light nach Angabe von Kia nicht ziehen, und auch beim Inster ist laut ADAC keine Anhängelast eingetragen.</p>
${d.daten}
<h2>Kosten und weitere Vergleiche</h2>
<p>Der Inster verbraucht ${d.n(d.a.verbrauch!, 1)} kWh je 100 km, der EV2 ${d.n(d.b.verbrauch!, 1)} kWh; im Jahr sind das ${d.s(d.a)} und ${d.s(d.b)}. Bei 0 °C reicht der Akku rechnerisch für ${d.w(d.a)} und ${d.w(d.b)} km. Zugelassen wurden bis ${d.bis} ${d.n(d.a.kba)} Inster und ${d.n(d.b.kba)} EV2. Noch billiger als der Hyundai ist der Dacia, siehe ${h.a('dacia-spring-vs-hyundai-inster', 'Spring gegen Inster')}. Den größeren Bruder EV3 und alle anderen Modelle zeigt ${h.a('kia-elektroautos', 'Kia Elektroauto')}.</p>`; },
  },
});
