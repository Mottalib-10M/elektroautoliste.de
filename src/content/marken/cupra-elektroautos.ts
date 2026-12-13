import { defineDe } from '../../lib/guide-types';
import type { Helpers } from '../../lib/guide-types';
import type { Modell } from '../../lib/engine/params';
import { winterKm, frostKm } from '../../lib/vergleich';

const c = (h: Helpers, ms: Modell[]) => {
  const [t, b] = ms; // t = Tavascan (SUV), b = Born (Kompakt)
  const gleicherAkku = t.akku !== null && t.akku === b.akku;
  const mehr = t.preis - b.preis;
  const bornWeiter = b.wltp > t.wltp;
  return { t, b, gleicherAkku, mehr, bornWeiter, bis: h.M.KBA.bis_text.de };
};

export default defineDe({
  id: 'cupra-elektroautos', kind: 'marke', modelle: ['cupra-tavascan', 'cupra-born'],
  related: ['cupra-born', 'cupra-tavascan', 'vw-id3-vs-cupra-born', 'elektro-suv'],
  sources: ['kba', 'adacWinter', 'bdew'],
  de: {
    title: 'Cupra Elektroauto 2026: Born und Tavascan im Überblick',
    description: 'Cupra Elektroauto 2026: Born ab 39.990 € und Tavascan ab 49.900 €. Was das SUV mehr kostet, Reichweite, Akku, Laden, Kofferraum und Zulassungen im Vergleich.',
    h1: 'Cupra Elektroauto: Born oder Tavascan',
    intro: 'Welches Cupra Elektroauto passt? Hier stehen der kompakte Born und das SUV Tavascan im Vergleich, beide mit Heckantrieb in der Basis.',
    nav: 'Cupra', card: 'Born und Tavascan: Preisabstand, Reichweite, Kofferraum und Laden der beiden Elektroautos von Cupra.',
    resume: (h, ms) => { const x = c(h, ms); return `Zwischen Born und Tavascan ist der Born das günstigere Cupra Elektroauto: ${h.eur(x.b.preis)} kostet der ${x.b.version} laut Preisliste. Der Tavascan startet als ${x.t.version} bei ${h.eur(x.t.preis)} und liegt damit ${h.eur(x.mehr)} höher. ${x.gleicherAkku ? `Beide haben in der Basis ${h.num(x.b.akku ?? 0)} kWh nutzbaren Akku und ${h.num(x.b.kw ?? 0)} kW Leistung.` : ''} ${x.bornWeiter ? `Trotz des niedrigeren Preises fährt der Born nach WLTP weiter, ${h.num(x.b.wltp)} km gegen ${h.num(x.t.wltp)} km beim Tavascan, weil er mit ${h.num(x.b.verbrauch ?? 0, 1)} statt ${h.num(x.t.verbrauch ?? 0, 1)} kWh je 100 km auskommt.` : `Der Tavascan fährt nach WLTP ${h.num(x.t.wltp)} km, der Born ${h.num(x.b.wltp)} km.`} Was der Tavascan für das Geld bietet, ist Raum: ${h.num(x.t.kofferraum ?? 0)} Liter Kofferraum gegen ${h.num(x.b.kofferraum ?? 0)} Liter, bei ${h.num(((x.t.laenge ?? 0) - (x.b.laenge ?? 0)) / 10)} cm mehr Länge. In der Zulassungsstatistik des Kraftfahrt-Bundesamts liegen die beiden Modelle von Januar bis ${x.bis} ${Math.abs(x.t.kba - x.b.kba) < 0.05 * x.b.kba ? 'fast gleichauf' : 'deutlich auseinander'}, mit ${h.num(x.t.kba)} Tavascan und ${h.num(x.b.kba)} Born. Cupra kommt so auf ${h.num(x.t.kba + x.b.kba)} neue Elektroautos, verteilt auf einen Kompaktwagen und ein SUV, die sich in Größe und Preis klar voneinander absetzen.`; },
    faqs: (h, ms) => { const x = c(h, ms); return [
      { q: 'Warum fährt der Cupra Born weiter als der teurere Tavascan?', a: `Weil er weniger Strom braucht. ${x.gleicherAkku ? `Beide Einstiegsversionen haben ${h.num(x.b.akku ?? 0)} kWh nutzbar,` : 'Bei ähnlichem Akku'} der Born verbraucht nach WLTP aber ${h.num(x.b.verbrauch ?? 0, 1)} kWh je 100 km, der längere Tavascan ${h.num(x.t.verbrauch ?? 0, 1)} kWh. Daraus ergeben sich ${h.num(x.b.wltp)} km gegen ${h.num(x.t.wltp)} km Normreichweite. Bei gleich großem Akku entscheidet allein der Verbrauch über die Reichweite.` },
      { q: 'Wie schnell lädt der Cupra Tavascan in der Basisversion?', a: `Für die Einstiegsversion nennt Cupra in den von uns gelesenen Quellen etwa ${h.num(x.t.dc_min ?? 0)} Minuten von 10 auf 80 % an der Schnellladesäule. Die maximale Ladeleistung in Kilowatt ist dort nicht veröffentlicht. Zu Hause lädt der Tavascan mit bis zu ${h.num(x.t.ac_kw ?? 0)} kW, ein leerer Akku ist damit über Nacht wieder voll.` },
      { q: 'Wie viel kostet der Cupra Tavascan nach der E-Auto-Prämie?', a: `Mit dem Betrag unseres Beispielhaushalts von ${h.eur(h.M.BEISPIEL_PRAEMIE)} sinkt der Listenpreis von ${h.eur(x.t.preis)} rechnerisch auf ${h.eur(h.M.nachPraemie(x.t.preis, h.M.BEISPIEL_PRAEMIE))}. Beim Born wären es ${h.eur(h.M.nachPraemie(x.b.preis, h.M.BEISPIEL_PRAEMIE))}. Wie viel Ihr Haushalt tatsächlich bekommt, hängt von Einkommen und Kinderzahl ab und wird vom BAFA festgelegt.` },
    ]; },
    body: (h, ms) => { const x = c(h, ms); return `
<h2>Gleicher Akku, andere Aufgabe</h2>
<p>${x.gleicherAkku ? `Cupra setzt in beiden Einstiegsmodellen auf ${h.num(x.b.akku ?? 0)} kWh nutzbare Kapazität.` : ''} Der Tavascan ist in dieser Version neu: Laut Preisliste hat Cupra ihn mit Heckantrieb und Lithium-Eisenphosphat-Akku als günstigeren Einstieg eingeführt. Der Born ist ${h.num((x.b.laenge ?? 0) / 1000, 2)} m lang und damit ein Kompaktwagen, der Tavascan mit ${h.num((x.t.laenge ?? 0) / 1000, 2)} m ein SUV. Beide laden an der Wallbox mit ${h.num(x.b.ac_kw ?? 0)} kW.</p>
<h2>Cupra Elektroauto nach Kilometern bezahlt</h2>
<p>Teilt man den Listenpreis durch die WLTP-Reichweite, kostet jeder Kilometer beim Born ${h.eur(h.M.euroJeKm(x.b), 2)}, beim Tavascan ${h.eur(h.M.euroJeKm(x.t), 2)}. Im Winter um 0 °C rechnen wir mit etwa ${h.num(winterKm(x.b))} km für den Born und ${h.num(winterKm(x.t))} km für den Tavascan, auf kurzen Strecken bei Frost mit ${h.num(frostKm(x.b))} und ${h.num(frostKm(x.t))} km. Für Fahrer, die viel Autobahn fahren, ist der Born also die rechnerisch bessere Wahl. Der Tavascan lohnt sich, wenn regelmäßig vier Personen mit Gepäck mitfahren: ${h.num((x.t.kofferraum ?? 0) - (x.b.kofferraum ?? 0))} Liter mehr Kofferraum sind ein spürbarer Unterschied.</p>
<h2>Laden: was veröffentlicht ist und was fehlt</h2>
<p>Beim Born nennt Cupra bis zu ${h.num(x.b.dc_kw ?? 0)} kW an der Schnellladesäule und etwa ${h.num(x.b.dc_min ?? 0)} Minuten von 10 auf 80 %. Für den Tavascan in der neuen Basisversion steht nur die Ladezeit, ${h.num(x.t.dc_min ?? 0)} Minuten, aber keine Höchstleistung in Kilowatt. ${x.t.dc_min === x.b.dc_min ? 'Die Ladezeit von 10 auf 80 % ist damit bei beiden gleich. ' : ''}Die Leistungsangabe ergänzen wir, sobald Cupra sie veröffentlicht. Wie sich Ladepreise an öffentlichen Säulen unterscheiden, erklärt die Seite zu den ${h.a('elektroauto-laden-kosten', 'Ladekosten')}.</p>
<h2>Endurance und VZ: die langen Versionen</h2>
<p>Mit größerem Akku kommt der ${x.b.max_version} auf ${h.num(x.b.max_wltp ?? 0)} km und kostet ${h.eur(x.b.max_preis ?? 0)}. Der ${x.t.max_version} schafft ${h.num(x.t.max_wltp ?? 0)} km für ${h.eur(x.t.max_preis ?? 0)}. ${(x.b.max_wltp ?? 0) > (x.t.max_wltp ?? 0) ? `Auch hier fährt der Born weiter, diesmal ${h.num((x.b.max_wltp ?? 0) - (x.t.max_wltp ?? 0))} km.` : ''} Cupra hat den Born 2026 überarbeitet, mit neuer Front und neuem Cockpit-Display; der Born Endurance liegt laut Preisliste unter dem VZ und erreicht fast dieselbe Reichweite.</p>
<h2>Cupra und die Konzernverwandten</h2>
<p>${x.b.akku === h.m('skoda-elroq').akku && x.b.dc_kw === h.m('skoda-elroq').dc_kw ? `Der Born hat denselben ${h.num(x.b.akku ?? 0)}-kWh-Akku und dieselbe Ladeleistung wie der Skoda Elroq, der VW ID.3 Neo startet mit ${h.num(h.m('vw-id3').akku ?? 0)} kWh` : 'Born, Skoda Elroq und VW ID.3 Neo stammen aus demselben Konzern'}; was den Born vom VW trennt, zeigt ${h.a('vw-id3-vs-cupra-born', 'ID.3 gegen Born')}. Der kleinere Raval tritt in ${h.a('vw-id-polo-vs-cupra-raval', 'ID. Polo gegen Raval')} an. Für den Tavascan gibt es noch keinen direkten Vergleich auf dieser Seite. Wer ein ähnlich großes Elektroauto sucht, findet die Alternativen bei den ${h.a('elektro-suv', 'Elektro-SUV')}, sortiert nach Preis und Kofferraum.</p>`; },
  },
});
