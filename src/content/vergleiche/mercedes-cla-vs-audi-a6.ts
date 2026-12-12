import { defineDe } from '../../lib/guide-types';
import type { Helpers } from '../../lib/guide-types';
import type { Modell } from '../../lib/engine/params';
import { winterKm } from '../../lib/vergleich';

const v = (h: Helpers, ms: Modell[]) => {
  const [cla, a6] = ms;
  const ex = h.P.exemple.valeurs;
  const strom = (m: Modell, km: number) => h.M.stromJahr(m.verbrauch!, km, 'mild', ex.zuhause);
  const jeKm = (preis: number, km: number) => h.eur(preis / km, 2);
  return { cla, a6, ex, strom, jeKm, gap: a6.preis - cla.preis, laenger: a6.laenge! - cla.laenge! };
};

export default defineDe({
  id: 'mercedes-cla-vs-audi-a6', kind: 'vergleich', modelle: ['mercedes-cla', 'audi-a6'],
  related: ['mercedes-cla', 'audi-a6', 'tesla-model-3-vs-mercedes-cla', 'elektroauto-reichweite'],
  sources: ['kba', 'adacWinter', 'bdew', 'aral'],
  de: {
    title: 'CLA vs A6 e-tron 2026: Preis, Reichweite, Größe, Laden',
    description: 'CLA vs A6 e-tron 2026: Mercedes ab 49.420,70 €, Audi Sportback ab 62.800 €. Reichweite, Verbrauch, Länge, Kofferraum und was Audi zu Akku und Laden angibt.',
    h1: 'CLA vs A6 e-tron: Mittelklasse gegen obere Mittelklasse',
    intro: 'Zwei elektrische Limousinen mit großer Reichweite, aber aus verschiedenen Klassen. Im Vergleich CLA vs A6 e-tron zählt, wie viel Auto Sie wirklich brauchen.',
    nav: 'CLA vs A6 e-tron',
    card: 'Mercedes CLA gegen Audi A6 Sportback e-tron: Preisabstand, Reichweite, Größe und die Lücken im Audi-Datenblatt.',
    resume: (h, ms) => { const x = v(h, ms); return `Der Vergleich CLA vs A6 e-tron ist auch ein Vergleich zweier Fahrzeugklassen: Der ${h.name(x.cla)} kostet als ${x.cla.version} ab ${h.eur(x.cla.preis)}, der ${h.name(x.a6)} als ${x.a6.version} ab ${h.eur(x.a6.preis)}. Für ${h.eur(x.gap)} mehr bekommt man beim Audi ${h.num(x.laenger / 10)} cm mehr Länge und mit ${h.num(x.a6.wltp)} km nach WLTP ${x.a6.wltp > x.cla.wltp ? `${h.num(x.a6.wltp - x.cla.wltp)} km mehr Reichweite` : 'keine höhere Reichweite'} als beim Mercedes mit ${h.num(x.cla.wltp)} km. Sparsamer ist ${x.cla.verbrauch! < x.a6.verbrauch! ? `der kleinere CLA mit ${h.num(x.cla.verbrauch!, 1)} kWh je 100 km gegen ${h.num(x.a6.verbrauch!, 1)} kWh` : `der A6 mit ${h.num(x.a6.verbrauch!, 1)} kWh je 100 km gegen ${h.num(x.cla.verbrauch!, 1)} kWh`}. <!--ex-->Mit ${h.num(x.ex.km)} km pro Jahr, davon ${h.num(x.ex.zuhause)} % zu Hause geladen, macht das beim CLA rund ${h.eur(x.strom(x.cla, x.ex.km))} und beim A6 rund ${h.eur(x.strom(x.a6, x.ex.km))} Strom im Jahr.<!--/ex--> Für den A6 Sportback nennt Audi weder Akkugröße noch Ladeleistung eigens; die Tabelle zeigt an diesen Stellen deshalb „nicht veröffentlicht“, statt Werte des Avant zu übernehmen. Zugelassen wurden von Januar bis ${h.M.KBA.bis_text.de} ${h.num(x.cla.kba)} CLA und ${h.num(x.a6.kba)} A6 mit Elektroantrieb.`; },
    faqs: (h, ms) => { const x = v(h, ms); return [
      { q: 'Wie groß ist der Akku im Audi A6 Sportback e-tron?', a: `Für den Sportback mit ${h.num(x.a6.kw!)} kW gibt Audi auf der Modellseite keinen eigenen Wert an. Für den A6 Avant e-tron mit derselben Leistung nennt Audi ${h.num(83)} kWh brutto und ${h.num(75.8, 1)} kWh nutzbar, Laden mit bis zu ${h.num(225)} kW und etwa ${h.num(21)} Minuten von 10 auf 80 %. Wir übertragen diese Werte nicht auf den Sportback, bis Audi sie bestätigt.` },
      { q: 'Kommt der Mercedes CLA 250+ weiter als der Audi A6 e-tron performance?', a: `${x.cla.max_wltp! > x.a6.max_wltp! ? 'Nach WLTP ja, knapp' : 'Nach WLTP nicht'}: Der ${x.cla.max_version} schafft ${h.num(x.cla.max_wltp!)} km, der ${x.a6.max_version} ${h.num(x.a6.max_wltp!)} km. Beim Preis liegen beide weit auseinander, ${h.eur(x.cla.max_preis!)} gegen ${h.eur(x.a6.max_preis!)}. Je Kilometer Normreichweite zahlen Sie beim Mercedes ${x.jeKm(x.cla.max_preis!, x.cla.max_wltp!)}, beim Audi ${x.jeKm(x.a6.max_preis!, x.a6.max_wltp!)}. Wer die Topversion vor allem wegen der Reichweite kauft, bekommt sie beim Mercedes deutlich günstiger.` },
      { q: 'Passt in den Audi A6 Sportback e-tron mehr Gepäck als in den CLA?', a: `Im Heck ja: Audi nennt ${h.num(x.a6.kofferraum!)} Liter, Mercedes für den CLA ${h.num(x.cla.kofferraum!)} Liter. Vorne unter der Haube ist es umgekehrt, dort hat der CLA ${h.num(101)} Liter und der A6 ${h.num(27)} Liter. Zusammengezählt liegt ${x.a6.kofferraum! + 27 > x.cla.kofferraum! + 101 ? 'der Audi' : 'der Mercedes'} vorn. Mit umgeklappter Rückbank fasst der A6 bis ${h.num(1330)} Liter.` },
    ]; },
    body: (h, ms) => { const x = v(h, ms); return `
<h2>Was im Datenblatt des A6 Sportback fehlt</h2>
<p>Bei Audi sind die Angaben für Akku, Ladeleistung, Ladedauer, Wallbox-Leistung, Antriebsachse und Sitzplätze des Sportback mit ${h.num(x.a6.kw!)} kW nicht einzeln aufgeführt. Wir lassen diese Felder deshalb leer, statt sie zu schätzen. Audi beschreibt aber das Schwestermodell A6 Avant e-tron mit derselben Leistung: Heckantrieb, ${h.num(75.8, 1)} kWh nutzbar, Laden bis ${h.num(225)} kW, etwa ${h.num(21)} Minuten von 10 auf 80 % und ${h.num(11)} kW an der Wallbox. Der Avant kostet ab ${h.eur(64450)} und kommt auf ${h.num(523)} bis ${h.num(608)} km. Beim CLA ist das Bild vollständig: ${h.num(x.cla.akku!)} kWh, bis ${h.num(x.cla.dc_kw!)} kW und ${h.num(x.cla.dc_min!)} Minuten für den Ladestopp.</p>
<h2>CLA vs A6 e-tron: ${h.num(x.laenger / 10)} Zentimeter Unterschied</h2>
<p>Mit ${h.num(x.a6.laenge! / 1000, 2)} m spielt der A6 eine Klasse über dem CLA mit ${h.num(x.cla.laenge! / 1000, 2)} m. Das merkt man in einer engen Garage und bei der Parkplatzsuche in der Stadt. Den Unterschied bezahlt man: ${h.eur(x.gap)} Aufpreis beim Einstieg, gut ${h.pct((x.gap / x.cla.preis) * 100)} mehr als beim Mercedes. Rechnet man den Listenpreis auf die Normreichweite um, kostet ein Kilometer beim CLA ${x.jeKm(x.cla.preis, x.cla.wltp)} und beim A6 ${x.jeKm(x.a6.preis, x.a6.wltp)}.</p>
<h2>Die Versionen mit dem größten Akku</h2>
<p>${x.cla.max_wltp! > x.a6.max_wltp! ? 'Hier dreht sich die Rangfolge.' : 'Auch hier bleibt der Audi vorn.'} Der ${x.cla.max_version} kommt mit ${h.num(85)} kWh nutzbar auf ${h.num(x.cla.max_wltp!)} km, der ${x.a6.max_version} mit ${h.num(94.9, 1)} kWh auf ${h.num(x.a6.max_wltp!)} km. Der Mercedes ist damit ${h.eur(x.a6.max_preis! - x.cla.max_preis!)} günstiger und ${x.cla.max_wltp! >= x.a6.max_wltp! ? 'trotzdem nicht kürzer unterwegs' : 'nur wenig kürzer unterwegs'}. Beim Laden sind beide schnell: bis ${h.num(320)} kW und rund ${h.num(22)} Minuten beim CLA 250+, bis ${h.num(270)} kW und rund ${h.num(21)} Minuten beim A6 performance. Je Kilometer Normreichweite kostet die Topversion beim CLA ${x.jeKm(x.cla.max_preis!, x.cla.max_wltp!)}, beim A6 ${x.jeKm(x.a6.max_preis!, x.a6.max_wltp!)}.</p>
<h2>Strom im Alltag und unterwegs</h2>
<p>Der WLTP-Verbrauch liegt bei beiden niedrig. Pendeln Sie ${h.num(20000)} km im Jahr, kostet der Strom bei ${h.num(x.ex.zuhause)} % Laden zu Hause laut unserer Rechnung beim CLA rund ${h.eur(x.strom(x.cla, 20000))} und beim A6 rund ${h.eur(x.strom(x.a6, 20000))}. Laden Sie nur unterwegs an Schnellladern zum Ad-hoc-Preis von ${h.src('aral', 'Aral pulse')}, ${h.eur(h.P.preise.laden_dc_eur_kwh, 2)} je kWh, kosten 100 km nach WLTP beim CLA rund ${h.eur(h.M.stromJe100(x.cla.verbrauch!, h.P.preise.laden_dc_eur_kwh), 2)} und beim A6 rund ${h.eur(h.M.stromJe100(x.a6.verbrauch!, h.P.preise.laden_dc_eur_kwh), 2)}. Audi gibt Privatkunden den Tarif „Audi charging pro“ im ersten Jahr ohne Grundgebühr. Im Winter um 0 °C rechnen wir mit rund ${h.num(winterKm(x.cla))} km für den CLA und ${h.num(winterKm(x.a6))} km für den A6.</p>
<h2>Für wen welche Limousine</h2>
<p>Der CLA passt zu allen, die eine sparsame Limousine mit vollständig veröffentlichten Ladedaten suchen und im Alltag mit ${h.num(x.cla.kofferraum!)} Litern im Heck auskommen. Der A6 ist das Auto für Vielfahrer, die mehr Länge, ${h.num(x.a6.kofferraum!)} Liter im Heck und eine Anhängelast bis ${h.num(2100)} kg brauchen, der CLA zieht gebremst ${h.num(1500)} kg. Eine günstigere Limousine mit viel Reichweite zeigt der Vergleich ${h.a('tesla-model-3-vs-mercedes-cla', 'Model 3 gegen CLA')}.</p>`; },
  },
});
