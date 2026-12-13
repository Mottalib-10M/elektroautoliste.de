/** « Für wen welches Modell » der geschriebenen Vergleiche : ein Satz je Auto und Paar, von Hand geschrieben, Zahlen aus den
 *  Modelldaten. Reihenfolge = `modelle` des Vergleichs. Die automatische Regel (lib/vergleich.ts, fuerWen) bleibt nur für
 *  « Eigener Vergleich ». Test : tests/fuer-wen.test.ts (jeder Vergleich hat seine Sätze, keiner kommt zweimal vor). */
import type { Modell } from '../lib/engine/params';
import { winterKm } from '../lib/vergleich';
import { extra } from '../lib/duo';
import { formatMoney, formatNumber } from '../lib/format';
const e = (n: number) => formatMoney(n, 0, 'de'), n = (x: number, d = 0) => formatNumber(x, d, 'de');
const l = (m: Modell) => `${n(m.kofferraum!)} Liter`, meter = (m: Modell) => `${n(m.laenge! / 1000, 2)} m`, kg = (m: Modell) => `${n(extra(m).anhaenger!)} kg`;
export const FUER_WEN: Record<string, (a: Modell, b: Modell) => [string, string]> = {
  'bmw-ix3-vs-mercedes-glc': (a, b) => [
    `Die Wahl für Vielfahrer mit langen Autobahnetappen, die gleich zum iX3 50 greifen: ${n(a.max_wltp!)} km nach Norm bietet der GLC in keiner Version.`,
    `Richtig für Familien mit Hund oder Wohnwagen, denn hinten passen ${l(b)} hinein und am Haken sind ${kg(b)} erlaubt.`],
  'byd-atto-3-vs-skoda-elroq': (a, b) => [
    `Passt zu Fahrern, die gern zügig beschleunigen und einen Anhänger bis ${kg(a)} ziehen; die Wärmepumpe müssen sie nicht dazubestellen.`,
    `Empfehlenswert für alle, denen ${e(a.preis - b.preis)} Ersparnis mehr bedeuten als ein flotter Antritt, und die oft wenden: Der Wendekreis misst nur ${n(extra(b).wendekreis!, 1)} m.`],
  'byd-dolphin-surf-vs-mg4-urban': (a, b) => [
    `Ein Zweitwagen für den Stadtverkehr: ${meter(a)} kurz, schmal und mit ${n(winterKm(a))} km Winterreichweite gut für Einkauf und Schulweg.`,
    `Taugt als einziges Auto einer kleinen Familie: ${l(b)} Kofferraum, rund ${n(winterKm(b))} km bei Kälte und ${extra(b).garantie![0]} Jahre Garantie.`],
  'dacia-spring-vs-citroen-e-c3': (a, b) => [
    `Reicht Pendlern, die allein oder zu zweit fahren, abends an der eigenen Steckdose laden und so wenig wie möglich ausgeben möchten.`,
    `Gedacht für Haushalte mit drei Kindern oder häufigen Mitfahrern: fünf Plätze statt vier, dazu ${l(b)} Kofferraum.`],
  'dacia-spring-vs-hyundai-inster': (a, b) => [
    `Für Sparsame, die ${e(b.preis - a.preis)} lieber behalten und selten mehr als ${n(Math.floor(winterKm(a) / 50) * 50)} km am Stück fahren, auch im Winter.`,
    `Lohnt sich ohne eigene Wallbox: Der Schnellladeanschluss ist serienmäßig, und im Winter bleiben rund ${n(winterKm(b) - winterKm(a))} km mehr übrig.`],
  'dacia-spring-vs-leapmotor-t03': (a, b) => [
    `Passt zu Leuten mit Steckdose am Stellplatz, die öfter einen Großeinkauf machen: Nach VDA-Norm sind es ${n(245)} Liter Kofferraum, Leapmotor nennt für den T03 nur ${n(b.kofferraum!)}.`,
    `Die bessere Wahl für Mieter ohne Lademöglichkeit, weil er an der Schnellladesäule ohne Aufpreis Strom zieht und mit ${meter(b)} Länge fast überall einen Parkplatz findet.`],
  'dacia-spring-vs-renault-twingo': (a, b) => [
    `Für Käufer, die vor allem rechnen: Akku und Motorleistung sind gleich, auf der Rechnung stehen ${e(b.preis - a.preis)} weniger.`,
    `Den Aufpreis wert, wenn öfter jemand hinten mitfährt: Die Rückbank lässt sich verschieben, mal für die Beine, mal für die Taschen.`],
  'hyundai-inster-vs-kia-ev2': (a, b) => [
    `Zu Hause in alten Innenstädten: ${n((extra(b).breite! - extra(a).breite!) / 10)} cm schmaler als der Kia, und mit größerem Akku kommt er für ${e(a.max_preis!)} auf ${n(a.max_wltp!)} km.`,
    `Geeignet als Hauptauto, sobald Sie zur Ausstattung Air greifen: Dann gibt es den fünften Sitz, und ${l(b)} Kofferraum hat schon die Grundversion.`],
  'leapmotor-b10-vs-skoda-elroq': (a, b) => [
    `Für Leute mit Steckdose in der Garage, die ${e(b.preis - a.preis)} sparen und die Wärmepumpe ohne Aufpreis haben wollen; den höheren Verbrauch nehmen sie in Kauf.`,
    `Wer sein Auto später privat weiterverkauft oder ab und zu einen Anhänger bis ${kg(b)} zieht, nimmt besser den häufigen Skoda.`],
  'mercedes-glc-vs-audi-q6': (a, b) => [
    `Für Reisende, die ungern anhalten: Im Winter kommt er rechnerisch ${n(winterKm(a) - winterKm(b))} km weiter als der Audi, und ${l(a)} Gepäck fahren mit.`,
    `Genau richtig, wenn die Garage knapp ist und ${n(winterKm(b))} km im Winter genügen; er ist ${n((a.laenge! - b.laenge!) / 10)} cm kürzer und lädt unterwegs fast gleich schnell.`],
  'renault-5-vs-citroen-e-c3': (a, b) => [
    `Für Paare in der Stadt, die oft einparken und wenden: ${n((b.laenge! - a.laenge!) / 10)} cm kürzer, und an der Wallbox fließen serienmäßig ${n(a.ac_kw!)} kW.`,
    `Am besten mit dem größeren Akku für ${e(b.max_preis!)}: Dann schafft er ${n(b.max_wltp!)} km nach Norm und bleibt trotzdem ${e(a.preis - b.max_preis!)} unter dem Renault.`],
  'renault-5-vs-dacia-spring': (a, b) => [
    `Soll es das einzige Auto sein, spricht viel für ihn: fünf Sitze, Schnellladen ab Werk und auf Wunsch ${n(a.max_wltp!)} km Reichweite.`,
    `Genügt als Zweitwagen neben einem größeren Auto, das die Urlaubsfahrten übernimmt; der Preisabstand von ${e(a.preis - b.preis)} bezahlt viele Jahre Strom.`],
  'renault-5-vs-vw-id-polo': (a, b) => [
    `Sinnvoll für Pendler mit längerer Strecke, weil die Version mit ${n(a.max_wltp!)} km schon ${e(a.max_preis!)} kostet, beim VW dagegen ${e(b.max_preis!)}.`,
    `Überzeugt junge Familien mit Kinderwagen: ${l(b)} Kofferraum sind für einen Kleinwagen ungewöhnlich viel.`],
  'skoda-elroq-vs-kia-ev3': (a, b) => [
    `Für Fahrer, die Heckantrieb bevorzugen und mit ${n(winterKm(a))} km im Winter auskommen, also keinen größeren Akku bezahlen müssen.`,
    `Erste Wahl bei vielen Autobahnkilometern: Den großen Akku mit ${n(b.max_wltp!)} km gibt es für ${e(b.max_preis!)}, deutlich unter dem Elroq 85.`],
  'skoda-elroq-vs-skoda-enyaq': (a, b) => [
    `Reicht Familien mit einem Kind und normaler Garage; wer ${n((b.laenge! - a.laenge!) / 10)} cm weniger rangieren muss, vermisst den größeren Bruder selten.`,
    `Zahlt sich aus, wenn Kinderwagen, Hund und Koffer gleichzeitig mitmüssen, denn dafür sind die ${n(b.kofferraum! - a.kofferraum!)} Liter Unterschied da.`],
  'skoda-elroq-vs-skoda-epiq': (a, b) => [
    `Gebaut für Haushalte, die auch mit dem Auto in den Urlaub fahren: mehr Akku, Heckantrieb und ${n(a.dc_kw!)} kW an der Schnellladesäule.`,
    `Wer morgens ins Büro und samstags zum Baumarkt fährt, lädt hier genauso viel ein und spart ${e(a.preis - b.preis)}.`],
  'tesla-model-3-vs-mercedes-cla': (a, b) => [
    `Für Rechner mit viel Gepäck: ${n(a.kofferraum! - b.kofferraum!)} Liter mehr Kofferraum und über ${e(Math.floor((b.preis - a.preis) / 1000) * 1000)} weniger Kaufpreis.`,
    `Etwas für Dienstwagenfahrer, bei denen Marke und Innenraum zählen und die als CLA 250+ mit ${n(b.max_wltp!)} km selten laden wollen.`],
  'tesla-model-3-vs-vw-id7': (a, b) => [
    `Für Selbstzahler, die sparsam weit kommen möchten: ${n(a.verbrauch!, 1)} kWh je 100 km schafft in unserer Liste kein anderes Auto.`,
    `Für Fahrer, denen eine große Reiselimousine mit ${meter(b)} Länge den Aufpreis von ${e(b.preis - a.preis)} wert ist, etwa als Firmenwagen.`],
  'tesla-model-y-vs-byd-sealion-7': (a, b) => [
    `Familien, die oft verreisen oder einen Anhänger bis ${kg(a)} ziehen, bekommen hier mehr Platz für deutlich weniger Geld.`,
    `Interessant für Langzeitbesitzer, denen die Garantie von ${extra(b).garantie![0]} Jahren wichtiger ist als der Verbrauch, und die keinen Tesla fahren möchten.`],
  'tesla-model-y-vs-skoda-elroq': (a, b) => [
    `Für große Familien: ${l(a)} hinten, ein weiteres Fach vorn und gegen Aufpreis sogar sieben Sitze, die es beim Elroq nicht gibt.`,
    `Besser in der engen Wohnstraße: ${n((a.laenge! - b.laenge!) / 10)} cm kürzer, ein viel kleinerer Wendekreis und ${e(a.preis - b.preis)} weniger Kaufpreis.`],
  'tesla-model-y-vs-tesla-model-3': (a, b) => [
    `Wählen Sie ihn, wenn Kinderwagen oder sperrige Dinge mitmüssen: Der Kofferraum fasst ${n(a.kofferraum! - b.kofferraum!)} Liter mehr.`,
    `Die Limousine lohnt sich, wenn Sie meist zu zweit fahren und viele Kilometer sammeln; sie kostet ${e(a.preis - b.preis)} weniger und braucht am wenigsten Strom.`],
  'tesla-model-y-vs-xpeng-g6': (a, b) => [
    `Für den Alltag mit Kindern und für Leute, die zu Hause laden: Dort zählt der niedrige Verbrauch mehr als die Minuten an der Säule.`,
    `Für Vertreter und Vielreisende an gut ausgebauten Strecken, die nach ${n(b.dc_min!)} Minuten Ladepause weiterwollen.`],
  'vw-id-polo-vs-cupra-raval': (a, b) => [
    `Für Einsteiger, denen die einfache Ausstattung genügt: Akku und Kofferraum sind dieselben wie im ${e(b.preis - a.preis)} teureren Cupra.`,
    `Für Käufer, die ohnehin den großen Akku nehmen: Dann kostet er nur ${e(b.max_preis! - a.max_preis!)} mehr als der VW und hat ${extra(b).garantie![0]} statt ${extra(a).garantie![0]} Jahre Garantie.`],
  'vw-id3-vs-cupra-born': (a, b) => [
    `Für Pendler mit Wallbox, denen ${n(winterKm(a))} km im Winter reichen; beim Kauf bleiben ${e(b.preis - a.preis)} in der Tasche.`,
    `Für Fahrer ohne festen Ladeplatz, die mit ${n(b.akku!)} kWh seltener an die Säule müssen und fünf Jahre Garantie schätzen.`],
  'vw-id3-vs-renault-5': (a, b) => [
    `Der Vernünftige für regelmäßige Fahrten über Land: ${n(a.wltp - b.wltp)} km mehr Reichweite und zügigeres Laden unterwegs.`,
    `Der Passende für Großstädter mit Laternenparkplatz, weil ${n((a.laenge! - b.laenge!) / 10)} cm weniger Länge jeden Tag helfen.`],
};
