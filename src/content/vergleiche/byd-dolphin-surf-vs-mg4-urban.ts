import { defineDe } from '../../lib/guide-types';
import { duo } from '../../lib/duo';
export default defineDe({
  id: 'byd-dolphin-surf-vs-mg4-urban', kind: 'vergleich', modelle: ['byd-dolphin-surf', 'mg4-urban'],
  related: ['byd-elektroautos', 'mg-elektroautos', 'chinesische-elektroautos', 'elektroauto-unter-30000-euro'], sources: ['kba', 'adacWinter', 'bdew'],
  de: {
    title: 'BYD Dolphin Surf vs MG4 Urban 2026: 1.500 € Abstand',
    description: 'BYD Dolphin Surf vs MG4 Urban 2026: zwei chinesische Elektroautos unter 25.000 €. Warum der MG 105 km weiter fährt und für wen der kürzere BYD die Wahl bleibt.',
    h1: 'BYD Dolphin Surf vs MG4 Urban: welcher Chinese fürs kleine Geld?',
    intro: 'Im Duell BYD Dolphin Surf vs MG4 Urban bleiben beide unter 25.000 €. Als einziges Auto nehmen Sie den MG, er ist größer und fährt weiter. Der BYD passt als Stadtwagen.',
    nav: 'Dolphin Surf vs MG4 Urban', card: 'Zwei Autos aus China unter 25.000 €: Stadtwagen gegen Kompakten.',
    resume: (h, ms) => { const d = duo(h, ms); return `BYD Dolphin Surf vs MG4 Urban ist das Duell der günstigen Autos aus China. Der BYD kostet ${d.e(d.a.preis)}, der MG ${d.e(d.b.preis)}, nur ${d.dP} mehr. Dafür wächst fast alles: ${d.n(d.b.wltp)} statt ${d.n(d.a.wltp)} km Reichweite nach WLTP, ${d.n(d.b.akku!, 1)} statt ${d.n(d.a.akku!)} kWh Akku, ${d.n(d.b.kofferraum!)} statt ${d.n(d.a.kofferraum!)} Liter Kofferraum. Der MG4 Urban ist ${d.dL} cm länger und spielt eher in der Größe eines VW ID.3. Beim Laden von 10 auf 80 % liegen beide mit ${d.n(d.b.dc_min!)} und ${d.n(d.a.dc_min!)} Minuten gleichauf, beim Verbrauch ebenfalls. Rein nach Zahlen gibt es kaum einen Grund, die ${d.dP} zu sparen. Der Dolphin Surf bleibt trotzdem sinnvoll, wenn der Stellplatz kurz ist, das Auto fast nur in der Stadt fährt oder der BYD-Händler deutlich Rabatt gibt. Für das einzige Auto im Haushalt ist der MG die bessere Wahl.`; },
    faqs: (h, ms) => { const d = duo(h, ms); return [
      { q: 'Reichen 220 km Reichweite beim BYD Dolphin Surf Active?', a: `Für Stadt und kurze Pendelwege ja. Im Winter um 0 °C bleiben rechnerisch etwa ${d.w(d.a)} km, auf Kurzstrecke bei strengem Frost rund ${d.f(d.a)} km. Wer zu Hause lädt, kommt damit gut durch die Woche. Sonst ist der ${d.a.max_version} für ${d.e(d.a.max_preis!)} mit ${d.n(d.a.max_wltp!)} km die bessere Version, sie hat allerdings nur vier Sitze.` },
      { q: 'Ist der MG4 Urban dasselbe Auto wie der MG4?', a: `Nein. Trotz des ähnlichen Namens sind es zwei Baureihen. Der Urban hat Frontantrieb, ist länger und kostet ab ${d.e(d.b.preis)}. Der bekannte MG4 EV treibt die Hinterräder an, hat einen größeren Akku und beginnt laut ADAC bei ${d.e(h.m('mg4').preis)}. Lassen Sie sich im Angebot die genaue Bezeichnung und die Batteriegröße bestätigen.` },
      { q: 'Wer gibt mehr Garantie, BYD oder MG?', a: `Fast gleich viel, nur anders verteilt. MG gewährt laut ADAC ${d.g(d.b)} auf das Auto und ebenso lange auf den Akku. BYD gibt ${d.g(d.a)} auf das Auto und ${d.ag(d.a)} auf die Batterie. Wer viel fährt, hat beim Akku des BYD länger Ruhe, beim Rest des Autos beim MG.` },
    ]; },
    body: (h, ms) => { const d = duo(h, ms); return `
<h2>1.500 Euro, eine Fahrzeugklasse</h2>
<p>Parken Sie beide nebeneinander, sieht man den Unterschied sofort. Der Dolphin Surf ist mit ${d.m(d.a.laenge)} m ein echter Kleinwagen, der MG4 Urban mit ${d.m(d.b.laenge)} m ein Kompakter. Auf der Rückbank sitzen Erwachsene im MG deutlich bequemer, und der Kofferraum schluckt ${d.dK} Liter mehr. Auch die Zuladung passt dazu: ${d.n(d.xb.zuladung!)} kg dürfen in den MG, ${d.n(d.xa.zuladung!)} kg in den BYD. Vier Personen mit Gepäck bringen den kleinen BYD an seine Grenze.</p>
<h2>In der Stadt dreht sich das Argument um</h2>
<p>Dort zählen kurze Außenmaße. Der BYD ist ${d.n((d.xb.breite! - d.xa.breite!) / 10)} cm schmaler und wendet auf ${d.n(d.xa.wendekreis!, 1)} Metern, der MG auf ${d.n(d.xb.wendekreis!, 1)}. Für das Zweitauto, das Einkauf und Kindergarten abfährt, ist das angenehmer. Auf der Landstraße zieht der MG mit ${d.n(d.b.kw!)} statt ${d.n(d.a.kw!)} kW davon, ${d.n(d.xb.null100!, 1)} gegen ${d.n(d.xa.null100!, 1)} Sekunden bis 100 km/h.</p>
<h2>Mit großem Akku wieder nah beisammen</h2>
<p>Beide Marken verkaufen eine stärkere Version. Beim BYD heißt sie Boost und kostet ${d.e(d.a.max_preis!)} für ${d.n(d.a.max_wltp!)} km. MG verlangt ${d.e(d.b.max_preis!)} und kommt auf ${d.n(d.b.max_wltp!)} km. Auch hier liegen wieder genau ${d.e(d.b.max_preis! - d.a.max_preis!)} dazwischen, und wieder fährt der MG rund ${d.n(Math.round((d.b.max_wltp! - d.a.max_wltp!) / 10) * 10)} km weiter. Die Boost-Version des BYD hat laut ADAC außerdem nur vier Plätze.</p>
${d.daten}
<h2>Sind das gute Autos, weil sie billig sind?</h2>
<p>Der Preis kommt nicht aus dem Nichts: Beide nutzen günstige Akkus aus Lithium-Eisenphosphat und Modelle mit wenigen Varianten. Testergebnisse ersetzt unser Vergleich nicht, lesen Sie dazu Crashtests und Langzeitberichte. Was andere Marken aus China bieten, steht unter ${h.a('chinesische-elektroautos', 'chinesische Elektroautos')}. Wer europäisch kaufen möchte, findet zum gleichen Preis den ID. Polo im ${h.a('vw-id-polo-vs-cupra-raval', 'Vergleich mit dem Cupra Raval')} und weitere Wagen unter ${h.a('elektroauto-unter-30000-euro', '30.000 Euro')}.</p>`; },
  },
});
