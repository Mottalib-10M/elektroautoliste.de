import { defineDe } from '../../lib/guide-types';
import type { Helpers } from '../../lib/guide-types';
import type { Modell } from '../../lib/engine/params';
import { frostKm } from '../../lib/vergleich';

const s = (h: Helpers, [e, n]: Modell[]) => {
  const aufpreis = n.preis - e.preis;
  const mehrLiter = (n.kofferraum ?? 0) - (e.kofferraum ?? 0);
  const mehrCm = ((n.laenge ?? 0) - (e.laenge ?? 0)) / 10;
  const technikGleich = e.akku === n.akku && e.dc_kw === n.dc_kw && e.dc_min === n.dc_min && e.kw === n.kw;
  const groesser = mehrLiter >= 0 ? n : e, kleiner = groesser === n ? e : n;
  const ex = h.P.exemple.valeurs;
  const jahr = (m: Modell) => h.M.stromJahr(m.verbrauch ?? 0, ex.km, 'mild', ex.zuhause);
  return { e, n, aufpreis, mehrLiter, mehrCm, technikGleich, groesser, kleiner, ex, jahr };
};

export default defineDe({
  id: 'skoda-elroq-vs-skoda-enyaq', kind: 'vergleich', modelle: ['skoda-elroq', 'skoda-enyaq'],
  related: ['skoda-elroq', 'skoda-enyaq', 'tesla-model-y-vs-skoda-elroq', 'skoda-elroq-vs-kia-ev3'],
  sources: ['kba', 'adacWinter', 'bdew'],
  de: {
    title: 'Elroq vs Enyaq 2026: was der größere Skoda mehr bietet',
    description: 'Elroq vs Enyaq 2026: zwei Skoda-SUV mit gleicher Technik im Vergleich. Was der Aufpreis an Länge und Kofferraum bringt, Reichweite, 85er-Akku und Strom.',
    h1: 'Elroq vs Enyaq: zwei Skoda, ein Antrieb',
    intro: 'Skoda baut zwei Elektro-SUV auf derselben Technik. Beim Vergleich Elroq vs Enyaq geht es deshalb kaum um Akku oder Laden, sondern um Zentimeter, Liter und Euro.',
    nav: 'Elroq vs Enyaq',
    card: 'Skoda Elroq oder Enyaq: gleiche Technik, andere Größe. Was der Aufpreis an Platz bringt.',
    resume: (h, ms) => { const x = s(h, ms); return `Im Vergleich Elroq vs Enyaq zahlen Sie für den ${h.name(x.n)} als ${x.n.version} ${h.eur(x.n.preis)}, für den ${h.name(x.e)} als ${x.e.version} ${h.eur(x.e.preis)}. Der Aufpreis von ${h.eur(x.aufpreis)} kauft vor allem Größe: Der Enyaq ist ${h.num(Math.abs(x.mehrCm))} cm ${x.mehrCm >= 0 ? 'länger' : 'kürzer'} und fasst nach Skoda-Angabe ${h.num(x.n.kofferraum ?? 0)} statt ${h.num(x.e.kofferraum ?? 0)} Liter. ${x.technikGleich ? `Beim Antrieb gibt es in der Einstiegsversion keinen Unterschied: ${h.num(x.e.akku ?? 0)} kWh nutzbarer Akku, ${h.num(x.e.kw ?? 0)} kW Leistung, bis zu ${h.num(x.e.dc_kw ?? 0)} kW an der Schnellladesäule und ${h.num(x.e.dc_min ?? 0)} Minuten von 10 auf 80 %.` : `Auch beim Antrieb unterscheiden sich die Einstiegsversionen: ${h.num(x.e.akku ?? 0)} gegen ${h.num(x.n.akku ?? 0)} kWh Akku.`} Nach WLTP kommen beide fast gleich weit, ${h.num(x.e.wltp)} km der Elroq und ${h.num(x.n.wltp)} km der Enyaq. <!--ex-->Bei ${h.num(x.ex.km)} km im Jahr und ${h.num(x.ex.zuhause)} % Laden zu Hause liegen die Stromkosten bei rund ${h.eur(x.jahr(x.e))} für den Elroq und ${h.eur(x.jahr(x.n))} für den Enyaq.<!--/ex--> Wer den Platz nicht braucht, spart mit dem kleineren Modell also allein beim Kaufpreis, fast ohne bei Reichweite oder Ladezeit etwas aufzugeben.`; },
    faqs: (h, ms) => { const x = s(h, ms); return [
      { q: 'Wie viel größer ist der Skoda Enyaq als der Elroq?', a: `Der Enyaq misst ${h.num((x.n.laenge ?? 0) / 1000, 2)} m, der Elroq ${h.num((x.e.laenge ?? 0) / 1000, 2)} m, also ${h.num(Math.abs(x.mehrCm))} cm Unterschied. Im Kofferraum macht das bis zur Hutablage ${h.num(Math.abs(x.mehrLiter))} Liter aus: ${h.num(x.n.kofferraum ?? 0)} gegen ${h.num(x.e.kofferraum ?? 0)} Liter. Sitzplätze haben beide ${h.num(x.e.sitze ?? 0)}. Für eine kurze Garage oder einen engen Carport ist der Elroq deshalb die sicherere Wahl.` },
      { q: 'Haben Skoda Elroq und Enyaq denselben Akku?', a: x.technikGleich ? `In den Einstiegsversionen ja. Beide haben laut Skoda je ${h.num(x.e.akku ?? 0)} kWh nutzbare Kapazität, laden mit bis zu ${h.num(x.e.dc_kw ?? 0)} kW und brauchen etwa ${h.num(x.e.dc_min ?? 0)} Minuten von 10 auf 80 %. Auch die großen Versionen teilen sich laut Katalog Akku und Ladeleistung. Der Unterschied liegt in Karosserie und Preis.` : `Nicht in der Einstiegsversion: Der Elroq hat ${h.num(x.e.akku ?? 0)} kWh, der Enyaq ${h.num(x.n.akku ?? 0)} kWh nutzbar. An der Schnellladesäule nehmen sie bis zu ${h.num(x.e.dc_kw ?? 0)} und ${h.num(x.n.dc_kw ?? 0)} kW auf. Der Rest des Unterschieds liegt in Karosserie und Preis.` },
      { q: 'Lohnt sich der Enyaq 85 gegenüber dem Elroq 85?', a: `Der ${x.n.max_version} kostet ${h.eur(x.n.max_preis ?? 0)} und schafft ${h.num(x.n.max_wltp ?? 0)} km nach WLTP, der ${x.e.max_version} ${h.eur(x.e.max_preis ?? 0)} und ${h.num(x.e.max_wltp ?? 0)} km. Für ${h.eur((x.n.max_preis ?? 0) - (x.e.max_preis ?? 0))} mehr gibt es also ${h.num((x.n.max_wltp ?? 0) - (x.e.max_wltp ?? 0))} km zusätzliche Normreichweite und vor allem den größeren Kofferraum. Wer den Platz nicht braucht, fährt mit dem kleineren Skoda fast genauso weit.` },
    ]; },
    body: (h, ms) => { const x = s(h, ms); return `
<h2>Ein Baukasten, zwei Karosserien</h2>
<p>Elroq und Enyaq sind zwei Karosserien für sehr ähnliche Technik. ${x.technikGleich ? `In der Einstiegsversion stimmen Akku, Motorleistung, Ladeleistung und Ladezeit laut Datenblatt überein, nur der WLTP-Verbrauch weicht minimal ab: ${h.num(x.e.verbrauch ?? 0, 1)} kWh beim Elroq, ${h.num(x.n.verbrauch ?? 0, 1)} kWh beim Enyaq je 100 km.` : `Die Einstiegsversionen unterscheiden sich trotzdem im Antrieb, wie die Tabelle oben zeigt.`} Wer zwischen beiden schwankt, muss also nicht über Technik nachdenken, sondern über den eigenen Alltag: Wie lang ist der Stellplatz, was muss regelmäßig in den Kofferraum, und wie viel ist Ihnen das wert?</p>
<h2>Elroq vs Enyaq: der Preis je Liter Mehrplatz</h2>
<p>Teilt man den Aufpreis durch den zusätzlichen Kofferraum, kostet jeder Liter, den der ${h.name(x.groesser)} mehr bietet, rund ${h.eur(x.aufpreis / Math.max(1, Math.abs(x.mehrLiter)))}. Für ${h.num(Math.abs(x.mehrLiter))} Liter ist das viel Geld, wenn er nur in den Ferien gebraucht wird. Anders sieht es aus, wenn ein Hund mit Box, ein Kinderwagen und der Wocheneinkauf gleichzeitig mitfahren. Umgeklappt wächst der Abstand laut Skoda-Katalog weiter, denn auch dort liegt der Enyaq vorn.</p>
<p>Für Autos, die in der Stadt stehen, zählt die andere Richtung: ${h.num(Math.abs(x.mehrCm))} cm weniger Länge können über einen Längsparkplatz am Straßenrand entscheiden. Der ${h.name(x.kleiner)} ist hier im Vorteil.</p>
<h2>Gleich weit, auch bei Kälte</h2>
<p>Weil Akku und Verbrauch fast identisch sind, liegen auch die Alltagswerte eng zusammen. Auf kurzen Wegen bei strengem Frost rechnen wir nach ${h.src('adacWinter', 'ADAC-Winterdaten')} mit rund ${h.num(frostKm(x.e))} km für den Elroq und ${h.num(frostKm(x.n))} km für den Enyaq. Für Pendler mit ${h.num(x.ex.km)} km im Jahr macht der Unterschied beim Strom rund ${h.eur(Math.abs(x.jahr(x.n) - x.jahr(x.e)))} im Jahr aus. Die Reichweite ist damit kein Grund, das größere Modell zu nehmen. Entscheidend bleibt, ob der zusätzliche Raum im Alltag tatsächlich genutzt wird oder nur auf dem Papier steht.</p>
<h2>Mit dem großen Akku: ${x.e.max_version} und ${x.n.max_version}</h2>
<p>Wer oft lange Strecken fährt, landet bei beiden Modellen beim größeren Akku. Der ${x.e.max_version} kostet ${h.eur(x.e.max_preis ?? 0)}, ${h.eur((x.e.max_preis ?? 0) - x.e.preis)} mehr als der Einstieg, und schafft ${h.num(x.e.max_wltp ?? 0)} km. Der ${x.n.max_version} kommt auf ${h.num(x.n.max_wltp ?? 0)} km für ${h.eur(x.n.max_preis ?? 0)}. Ein Elroq 85 ist damit ${(x.e.max_preis ?? 0) < x.n.preis ? `sogar günstiger als der kleinste Enyaq mit ${h.eur(x.n.preis)}` : `teurer als der kleinste Enyaq mit ${h.eur(x.n.preis)}`}, fährt aber deutlich weiter. Diese Rechnung übersehen viele, die nur die Einstiegspreise vergleichen. Daneben gibt es das Enyaq Coupé mit flacherem Dach, das hier nicht berechnet ist.</p>
<h2>Was die Zulassungszahlen zeigen</h2>
<p>Von Januar bis ${h.M.KBA.bis_text.de} kamen ${h.num(x.e.kba)} Elroq und ${h.num(x.n.kba)} Enyaq neu auf die Straße, laut ${h.src('kba', 'Kraftfahrt-Bundesamt')}. Der kleinere Skoda liegt damit ${x.e.kba > x.n.kba ? `${h.num(x.e.kba - x.n.kba)} Autos vor` : `${h.num(x.n.kba - x.e.kba)} Autos hinter`} dem größeren. Wie sich der Elroq gegen einen anderen Hersteller schlägt, zeigt der ${h.a('skoda-elroq-vs-kia-ev3', 'Vergleich mit dem Kia EV3')}.</p>`; },
  },
});
