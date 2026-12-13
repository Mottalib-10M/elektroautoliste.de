import { defineDe } from '../../lib/guide-types';
import { duo } from '../../lib/duo';
export default defineDe({
  id: 'byd-atto-3-vs-skoda-elroq', kind: 'vergleich', modelle: ['byd-atto-3', 'skoda-elroq'],
  related: ['byd-elektroautos', 'skoda-elroq', 'leapmotor-b10-vs-skoda-elroq', 'elektro-suv'], sources: ['kba', 'adacWinter', 'bdew'],
  de: {
    title: 'BYD Atto 3 vs Skoda Elroq 2026: 7.100 € und 57 km mehr',
    description: 'BYD Atto 3 vs Skoda Elroq 2026: Der Atto 3 Evo ist stärker, lädt mit 800 Volt und zieht mehr, kostet aber 7.100 € extra. So schneidet der Elroq 85 daneben ab.',
    h1: 'BYD Atto 3 vs Skoda Elroq: stärker, teurer, besser?',
    intro: 'Im Duell BYD Atto 3 vs Skoda Elroq ist der BYD seit der Überarbeitung zum „Evo“ kein Sparangebot mehr. Er lohnt sich für Tempo und Anhänger; mehr Reichweite fürs Geld bietet Skoda.',
    nav: 'Atto 3 vs Elroq', card: 'Der neue Atto 3 Evo gegen den Elroq 60 und den Elroq 85: Leistung, Anhänger, Garantie.',
    resume: (h, ms) => { const d = duo(h, ms); return `BYD Atto 3 vs Skoda Elroq ist seit dem Modellwechsel 2026 ein neues Duell. Der Atto 3 Evo kostet ${d.e(d.a.preis)} und liegt damit ${d.dP} über dem Elroq 60 für ${d.e(d.b.preis)}. Er bietet dafür mehr: ${d.n(d.a.wltp)} statt ${d.n(d.b.wltp)} km nach WLTP, ${d.n(d.a.kw!)} statt ${d.n(d.b.kw!)} kW, ${d.n(d.a.kofferraum!)} statt ${d.n(d.b.kofferraum!)} Liter Kofferraum und eine höhere Anhängelast. Am Schnelllader nimmt er bis zu ${d.n(d.a.dc_kw!)} kW auf, braucht von 10 auf 80 % aber mit ${d.n(d.a.dc_min!)} Minuten fast so lange wie der Skoda mit ${d.n(d.b.dc_min!)}, weil er einen größeren Akku füllt. Der Haken heißt Elroq 85: Für ${d.e(d.b.max_preis!)} fährt er ${d.n(d.b.max_wltp!)} km weit und kostet nur ${d.e(d.b.max_preis! - d.a.preis)} mehr als der BYD. Wer Tempo, Anhänger und lange Garantie sucht, greift zum Atto 3. Wer vor allem Reichweite fürs Geld will, bleibt bei Skoda.`; },
    faqs: (h, ms) => { const d = duo(h, ms); return [
      { q: 'Was ist am BYD Atto 3 Evo neu?', a: `Der ADAC führt ihn seit Februar 2026 als überarbeitete Baureihe. Er hat nun ${d.n(d.a.akku!, 1)} kWh nutzbaren Akku, Heckantrieb mit ${d.n(d.a.kw!)} kW und eine 800-Volt-Technik, die bis zu ${d.n(d.a.dc_kw!)} kW Ladeleistung erlaubt. Ältere Tests des Atto 3 beschreiben also ein anderes Auto; achten Sie bei Gebrauchten und Lagerwagen auf das Baujahr.` },
      { q: 'Wie viel Anhängelast haben Atto 3 und Elroq?', a: `Gebremst sind es laut ADAC ${d.n(d.xa.anhaenger!)} kg beim Atto 3 Evo und ${d.n(d.xb.anhaenger!)} kg beim Elroq 60. Für einen leichten Wohnwagen kommt damit eher der BYD in Frage. Beim Dach ist es umgekehrt: ${d.n(d.xa.dachlast!)} kg erlaubt BYD, ${d.n(d.xb.dachlast!)} kg Skoda, wichtig für Dachbox und Fahrräder.` },
      { q: 'Ist der Skoda Elroq 85 besser als der BYD Atto 3 Evo?', a: `Bei der Reichweite ja: ${d.n(d.b.max_wltp!)} gegen ${d.n(d.a.wltp)} km nach WLTP, für ${d.e(d.b.max_preis! - d.a.preis)} Aufpreis. Skoda nennt für den 85er bis zu 165 kW Ladeleistung und 29 Minuten von 10 auf 80 %. Der BYD beschleunigt schneller und hat die Wärmepumpe serienmäßig. Beim Preis liegen beide so nah, dass die Probefahrt entscheidet.` },
    ]; },
    body: (h, ms) => { const d = duo(h, ms); return `
<h2>Zwei Autos mit verschiedenem Charakter</h2>
<p>In ${d.n(d.xa.null100!, 1)} Sekunden ist der BYD auf 100 km/h, der ${h.a('skoda-elroq', 'Elroq 60')} in ${d.n(d.xb.null100!, 1)}. Das ist kein kleiner Unterschied, sondern eine andere Klasse von Auto. Im Alltag zählt mehr, dass beide leise und geräumig sind und um ${d.m(d.a.laenge)} bis ${d.m(d.b.laenge)} m messen. Der Skoda dreht enger, ${d.n(d.xb.wendekreis!, 1)} statt ${d.n(d.xa.wendekreis!, 1)} Meter, und passt damit leichter in die enge Einfahrt.</p>
<h2>Wofür Sie beim BYD mehr bezahlen</h2>
<p>Drei Posten lassen sich benennen. Die Wärmepumpe ist Serie, bei Skoda kostet sie 1.110 €. Das Auto gibt Strom an Geräte ab. Und die Garantie läuft ${d.g(d.a)}, bei Skoda ${d.g(d.b)}. Auf den Akku gibt BYD sogar ${d.ag(d.a)}. Rechnet man das gegen den Aufpreis, bleibt immer noch ein guter Teil, den Sie für Leistung und den größeren Akku ausgeben.</p>
<h2>Dreikampf: Elroq 60, Atto 3 Evo, Elroq 85</h2>
<p>Zwischen den beiden Skoda passt der BYD preislich genau hinein, und so sollte man ihn auch betrachten. Wer ${h.eur(d.a.preis)} ausgeben kann, steht ${h.eur(d.b.max_preis! - d.a.preis)} vor dem Elroq 85. Wer sparen will, spart beim Elroq 60 gleich ${d.dP}. Je gefahrenem Normkilometer ist der große Skoda sogar der billigste der drei.</p>
${h.table(['Auto', 'Listenpreis ab', 'WLTP', 'Euro je km WLTP'], [[d.B + ' 60', d.e(d.b.preis), `${d.n(d.b.wltp)} km`, d.je(d.b)], [d.A, d.e(d.a.preis), `${d.n(d.a.wltp)} km`, d.je(d.a)], [d.B + ' 85', d.e(d.b.max_preis!), `${d.n(d.b.max_wltp!)} km`, d.e(d.b.max_preis! / d.b.max_wltp!, 2)]], 'Preis für Reichweite bei den drei Varianten')}
<p>Im Winter schrumpfen die Werte: rechnerisch ${d.w(d.a)} km im BYD, ${d.w(d.b)} km im kleinen Skoda. Sein Temperament bezahlt der Atto 3 mit ${d.n(d.a.verbrauch!, 1)} kWh je 100 km, jährlich rund ${d.dS} mehr als beim Elroq 60. Die hohe Ladeleistung hilft nur dort, wo die Säule sie hergibt. An einem älteren Lader mit 50 kW warten Sie mit jedem der drei gleich lange.</p>
${d.daten}
<h2>Unser Rat nach Budget</h2>
<p>Bis 38.000 € gibt es in diesem Duell nur den Elroq 60, und er genügt vielen. Um 45.000 € sollten Sie BYD und Elroq 85 hintereinander fahren, am besten am selben Nachmittag: einmal Stadt, einmal Landstraße, einmal rückwärts in die eigene Garage. Achten Sie beim BYD auf die Bedienung über den Bildschirm, beim Skoda auf die Sitze, beides verrät kein Datenblatt. Selten ist der Atto 3 in Deutschland noch, ${d.n(d.a.kba)} wurden bis ${d.bis} zugelassen. Billiger wird es innerhalb der Marke mit Dolphin und Dolphin Surf unter ${h.a('byd-elektroautos', 'BYD Elektroauto')}, außerhalb mit dem Leapmotor in ${h.a('leapmotor-b10-vs-skoda-elroq', 'B10 gegen Elroq')}.</p>`; },
  },
});
