import { defineDe } from '../../lib/guide-types';
import type { Helpers } from '../../lib/guide-types';
import type { Modell } from '../../lib/engine/params';
import { winterKm } from '../../lib/vergleich';

const d = (h: Helpers, [y, e]: Modell[]) => {
  const ex = h.P.exemple.valeurs;
  const strom = (m: Modell, zuhause: number) => h.M.stromJahr(m.verbrauch ?? 0, ex.km, 'mild', zuhause);
  const billig = y.preis <= e.preis ? y : e, teuer = billig === y ? e : y;
  const koffer = (y.kofferraum ?? 0) >= (e.kofferraum ?? 0) ? [y, e] : [e, y];
  const weit = y.wltp >= e.wltp ? [y, e] : [e, y];
  const flink = (y.dc_min ?? 99) <= (e.dc_min ?? 99) ? [y, e] : [e, y];
  // Kilometer, die ein Ladestopp von 10 auf 80 % bei mildem Wetter zurückbringt
  const stopp = (m: Modell) => (m.akku && m.verbrauch ? (m.akku * 0.7 * 100) / m.verbrauch : 0);
  return { y, e, ex, strom, billig, teuer, koffer, weit, flink, stopp, diff: teuer.preis - billig.preis };
};

export default defineDe({
  id: 'tesla-model-y-vs-skoda-elroq', kind: 'vergleich', modelle: ['tesla-model-y', 'skoda-elroq'],
  related: ['tesla-model-y', 'skoda-elroq', 'skoda-elroq-vs-skoda-enyaq', 'elektro-suv'],
  sources: ['kba', 'adacWinter', 'adacLaden', 'bdew'],
  de: {
    title: 'Model Y vs Elroq 2026: Familien-SUV mit Preis und Platz',
    description: 'Model Y vs Elroq 2026: Tesla und Skoda als Familienauto, mit Listenpreis, Kofferraum, Länge, Ladestopps auf der Urlaubsfahrt und die Stromkosten im Jahr.',
    h1: 'Model Y vs Elroq: welches E-SUV passt zur Familie?',
    intro: 'Die zwei meistzugelassenen Elektroautos Deutschlands treffen sich hier: Im Duell Model Y vs Elroq geht es um Platz für Kinder und Gepäck, um Ladestopps in den Ferien und um den Preis.',
    nav: 'Model Y vs Elroq',
    card: 'Tesla Model Y oder Skoda Elroq als Familienauto: Kofferraum, Länge, Ladestopps und Preis.',
    resume: (h, ms) => { const x = d(h, ms); return `Im Vergleich Model Y vs Elroq kostet der ${h.name(x.billig)} als ${x.billig.version} ${h.eur(x.billig.preis)}, der ${h.name(x.teuer)} als ${x.teuer.version} ${h.eur(x.teuer.preis)}, also ${h.eur(x.diff)} mehr. Für Familien zählt zuerst der Platz: Der ${h.name(x.koffer[0])} nennt ${h.num(x.koffer[0].kofferraum ?? 0)} Liter Kofferraum, der ${h.name(x.koffer[1])} ${h.num(x.koffer[1].kofferraum ?? 0)} Liter. Nach WLTP kommt der ${h.name(x.weit[0])} mit ${h.num(x.weit[0].wltp)} km weiter als der ${h.name(x.weit[1])} mit ${h.num(x.weit[1].wltp)} km; im Winter um 0 °C bleiben rechnerisch rund ${h.num(winterKm(x.weit[0]))} und ${h.num(winterKm(x.weit[1]))} km. <!--ex-->Wer ${h.num(x.ex.km)} km im Jahr fährt und ${h.num(x.ex.zuhause)} % zu Hause lädt, zahlt für Strom im Model Y rund ${h.eur(x.strom(x.y, x.ex.zuhause))} und im Elroq rund ${h.eur(x.strom(x.e, x.ex.zuhause))} im Jahr.<!--/ex--> Am Schnelllader ist der ${h.name(x.flink[0])} mit ${h.num(x.flink[0].dc_min ?? 0)} Minuten von 10 auf 80 % der schnellere, der ${h.name(x.flink[1])} braucht ${h.num(x.flink[1].dc_min ?? 0)} Minuten. Bei den Neuzulassungen liegen beide fast gleichauf: ${h.num(x.y.kba)} Model Y gegen ${h.num(x.e.kba)} Elroq von Januar bis ${h.M.KBA.bis_text.de}.`; },
    faqs: (h, ms) => { const x = d(h, ms); return [
      { q: 'Passt in den Tesla Model Y mehr Gepäck als in den Skoda Elroq?', a: `Nach Herstellerangabe ja, und zwar deutlich: ${h.num(x.y.kofferraum ?? 0)} Liter beim Model Y gegen ${h.num(x.e.kofferraum ?? 0)} Liter beim Elroq. Skoda misst bis zur Hutablage, die Werte sind also nicht ganz gleich ermittelt. Der Tesla ist dafür ${h.num(((x.y.laenge ?? 0) - (x.e.laenge ?? 0)) / 10)} cm länger. Bringen Sie zur Probefahrt am besten Kinderwagen oder Koffer mit und laden Sie selbst ein.` },
      { q: 'Lädt der Tesla Model Y schneller als der Skoda Elroq?', a: `An der Schnellladesäule nimmt der ${h.name(x.y)} laut ADAC bis zu ${h.num(x.y.dc_kw ?? 0)} kW auf, der ${h.name(x.e)} laut Skoda bis zu ${h.num(x.e.dc_kw ?? 0)} kW. Von 10 auf 80 % brauchen sie ${h.num(x.y.dc_min ?? 0)} und ${h.num(x.e.dc_min ?? 0)} Minuten. Pro Stopp sind das ${h.num(Math.abs((x.y.dc_min ?? 0) - (x.e.dc_min ?? 0)))} Minuten Unterschied. An der Wallbox laden beide mit ${h.num(x.y.ac_kw ?? 0)} kW.` },
      { q: 'Was kosten Model Y und Elroq an Strom, wenn man nur öffentlich lädt?', a: `Ohne eigene Wallbox rechnen wir mit dem mittleren Preis an öffentlichen Säulen. Bei ${h.num(x.ex.km)} km im Jahr kommt das Model Y damit auf rund ${h.eur(x.strom(x.y, 0))}, der Elroq auf rund ${h.eur(x.strom(x.e, 0))}. Lädt die Familie dagegen ${h.num(x.ex.zuhause)} % zu Hause, sinkt der Betrag auf ${h.eur(x.strom(x.y, x.ex.zuhause))} und ${h.eur(x.strom(x.e, x.ex.zuhause))}. Zwischen den beiden Autos liegen dann noch ${h.eur(Math.abs(x.strom(x.y, x.ex.zuhause) - x.strom(x.e, x.ex.zuhause)))} im Jahr.` },
    ]; },
    body: (h, ms) => { const x = d(h, ms); return `
<h2>Model Y vs Elroq als Familienauto: der Platz hinten</h2>
<p>Mit zwei Kindersitzen auf der Rückbank wird der Kofferraum schnell zur Hauptfrage. Hier liegt der ${h.name(x.koffer[0])} mit ${h.num(x.koffer[0].kofferraum ?? 0)} Litern klar vorn, ${h.num((x.koffer[0].kofferraum ?? 0) - (x.koffer[1].kofferraum ?? 0))} Liter mehr als im ${h.name(x.koffer[1])}. Ganz fair ist der Literwert nicht: Skoda gibt für den Elroq den Raum bis zur Hutablage an, andere Hersteller zählen anders. Trotzdem ist der Abstand zu groß, um ihn nur mit Messverfahren zu erklären.</p>
<p>Der Preis für den Platz ist die Größe. Das Model Y misst ${h.num((x.y.laenge ?? 0) / 1000, 2)} m, der Elroq ${h.num((x.e.laenge ?? 0) / 1000, 2)} m. Wer in einer älteren Tiefgarage oder in einer engen Wohnstraße parkt, sollte die ${h.num(((x.y.laenge ?? 0) - (x.e.laenge ?? 0)) / 10)} cm Unterschied vorher am eigenen Stellplatz ausmessen.</p>
<h2>Sieben Sitze gibt es nur beim Tesla</h2>
<p>Laut ADAC ist das Model Y seit Anfang 2026 auch als Siebensitzer bestellbar, allerdings nur als Premium AWD und damit weit über dem Einstiegspreis von ${h.eur(x.y.preis)}. Der Elroq bleibt laut Datenblatt ein Fünfsitzer. Für Familien mit drei Kindern oder regelmäßigen Mitfahrern aus der Nachbarschaft ist das der einzige Punkt, der die Wahl ohne Rechnen entscheidet. Alle anderen fahren in beiden Autos mit ${h.num(x.y.sitze ?? 0)} Plätzen.</p>
<h2>Ferienfahrt: wie oft Sie anhalten müssen</h2>
<p>Für die Fahrt an die Ostsee oder nach Österreich zählt weniger die Prospektreichweite als der einzelne Ladestopp. Von 10 auf 80 % braucht der ${h.name(x.flink[0])} laut Herstellerangaben ${h.num(x.flink[0].dc_min ?? 0)} Minuten, der ${h.name(x.flink[1])} ${h.num(x.flink[1].dc_min ?? 0)} Minuten. In dieser Zeit holt das Model Y bei mildem Wetter Energie für rund ${h.num(x.stopp(x.y))} km zurück, der Elroq für rund ${h.num(x.stopp(x.e))} km. Bei Frost um 0 °C schrumpft das auf etwa ${h.num(h.M.alltagsReichweite(x.stopp(x.y), 'winter'))} und ${h.num(h.M.alltagsReichweite(x.stopp(x.e), 'winter'))} km.</p>
<p>Mit vollem Akku starten Sie im Winter mit rund ${h.num(winterKm(x.y))} km im Tesla und ${h.num(winterKm(x.e))} km im Skoda. Kinder, die eine Pause brauchen, geben den Takt ohnehin oft vor. Wie sich die Säulenpreise unterwegs unterscheiden, zeigt der ${h.src('adacLaden', 'ADAC-Vergleich der Ladetarife')}.</p>
<h2>Wenn die Basis nicht reicht: Premium AWD oder Elroq 85</h2>
<p>Beide Marken verkaufen größere Akkus. Der ${x.e.max_version} schafft ${h.num(x.e.max_wltp ?? 0)} km für ${h.eur(x.e.max_preis ?? 0)}, das ${x.y.max_version} ${h.num(x.y.max_wltp ?? 0)} km für ${h.eur(x.y.max_preis ?? 0)}. Damit ${(x.y.max_preis ?? 0) - x.y.preis > (x.e.max_preis ?? 0) - x.e.preis ? `wird der Sprung beim Tesla teurer: ${h.eur((x.y.max_preis ?? 0) - x.y.preis)} gegen ${h.eur((x.e.max_preis ?? 0) - x.e.preis)} beim Skoda` : `wird der Sprung beim Skoda teurer: ${h.eur((x.e.max_preis ?? 0) - x.e.preis)} gegen ${h.eur((x.y.max_preis ?? 0) - x.y.preis)} beim Tesla`}. Für Familien, die meist pendeln und nur zweimal im Jahr weit fahren, lohnt der Aufpreis selten. Die staatliche Förderung senkt jede dieser Varianten um denselben Betrag, ausrechnen lässt sie sich im ${h.a('praemie-rechner', 'Prämienrechner')}.</p>
<h2>Fast gleich oft gekauft</h2>
<p>Platz ${h.num(x.y.rang)} und Platz ${h.num(x.e.rang)} der Neuzulassungen trennen nur ${h.num(Math.abs(x.y.kba - x.e.kba))} Autos. Das spricht dafür, dass viele Käufer genau zwischen diesen beiden schwanken. Wer noch ein drittes SUV prüfen will, findet den ${h.a('tesla-model-y-vs-audi-q6', 'Vergleich mit dem Audi Q6')} und die ${h.a('elektro-suv', 'Übersicht aller Elektro-SUV')}.</p>`; },
  },
});
