import { defineDe } from '../../lib/guide-types';
import type { Helpers } from '../../lib/guide-types';
import type { Modell } from '../../lib/engine/params';
import { winterKm } from '../../lib/vergleich';
import { garantie, extra } from '../../lib/duo';
const g = (h: Helpers, ms: Modell[]) => {
  const m = (id: string) => ms.find((x) => x.id === id)!;
  return { urban: m('mg4-urban'), mg4: m('mg4'), s5: m('mg-s5'), s6: m('mg-s6'), summe: ms.reduce((s, x) => s + x.kba, 0), bis: h.M.KBA.bis_text.de };
};
export default defineDe({
  id: 'mg-elektroautos', kind: 'marke', modelle: ['mg4-urban', 'mg4', 'mg-s5', 'mg-s6'],
  related: ['chinesische-elektroautos', 'byd-dolphin-surf-vs-mg4-urban', 'elektroauto-unter-30000-euro', 'elektro-suv'], sources: ['kba', 'adacWinter'],
  de: {
    title: 'MG Elektroauto 2026: MG4, Urban, S5 und S6 mit Preisen',
    description: 'MG Elektroauto 2026: Was MG4 Urban, MG4 EV, S5 EV und S6 EV in Deutschland kosten, wie weit sie fahren und wo die sieben Jahre Garantie wirklich helfen können.',
    h1: 'MG Elektroauto: vier Modelle, ein Namenswirrwarr',
    intro: 'Beim MG Elektroauto ist der Name die erste Hürde: MG4 und MG4 Urban sind zwei verschiedene Autos. Hier stehen alle mit Preis und Reichweite.',
    nav: 'MG', card: 'MG4 Urban, MG4 EV, S5 EV und S6 EV: Unterschiede, Preise und Garantie.',
    resume: (h, ms) => { const x = g(h, ms); return `Das günstigste MG Elektroauto ist 2026 der MG4 Urban ab ${h.eur(x.urban.preis)}. Er bietet für diesen Preis viel Platz, ${h.num(x.urban.kofferraum!)} Liter Kofferraum und ${h.num(x.urban.wltp)} km Reichweite nach WLTP. Nicht verwechseln sollten Sie ihn mit dem MG4 EV, der mit größerem Akku und Heckantrieb erst bei ${h.eur(x.mg4.preis)} beginnt und ${h.num(x.mg4.wltp)} km weit fährt. Dazwischen liegt der SUV S5 EV für ${h.eur(x.s5.preis)}, oben der S6 EV für ${h.eur(x.s6.preis)} mit ${h.num(x.s6.kofferraum!)} Litern Kofferraum. Die Marke trägt einen britischen Namen, gehört aber zum chinesischen Konzern SAIC. Ihr stärkstes Argument neben dem Preis ist die Garantie: ${garantie(x.mg4, h)} laut ADAC, auf Auto und Batterie. Schwächer sind die Autos beim Laden zu Hause, denn die beiden SUV nehmen an der Wallbox nur 7 kW auf. Zusammen kamen die vier Modelle von Januar bis ${x.bis} auf ${h.num(x.summe)} Neuzulassungen.`; },
    faqs: (h, ms) => { const x = g(h, ms); return [
      { q: 'Was ist der Unterschied zwischen MG4 EV und MG4 Urban?', a: `Der Urban ist neuer, länger und billiger: ${h.num(x.urban.laenge! / 1000, 2)} m, Frontantrieb, ab ${h.eur(x.urban.preis)}. Der MG4 EV hat Heckantrieb, ${h.num(x.mg4.kw!)} kW und in der hier gelisteten Version ${h.num(x.mg4.akku!, 1)} kWh Akku. Wer viel Autobahn fährt, nimmt den MG4 EV, wer Platz zum kleinen Preis sucht, den Urban.` },
      { q: 'Ist MG eine chinesische oder eine englische Marke?', a: `Beides, je nach Blickwinkel. Gegründet wurde MG in England, seit den 2000er Jahren gehört die Marke chinesischen Eigentümern, heute dem Staatskonzern SAIC. Technik und Einkauf teilt sich MG mit dem Konzern. Für Sie als Käufer zählen Händlernetz, Garantie und Ersatzteile; fragen Sie danach beim nächsten MG-Betrieb.` },
      { q: 'Wie schnell lädt ein MG an der Wallbox?', a: `MG4 EV und MG4 Urban laden laut ADAC mit 11 kW, S5 EV und S6 EV nur mit ${h.num(x.s5.ac_kw!)} kW. Beim S6 EV mit ${h.num(x.s6.akku!, 1)} kWh dauert eine volle Ladung dadurch rechnerisch gut ${h.num(Math.floor(x.s6.akku! / x.s6.ac_kw!))} Stunden. Über Nacht geht das, für eine kurze Pause an der öffentlichen Säule ist es zu langsam.` },
    ]; },
    body: (h, ms) => { const x = g(h, ms); return `
<h2>MG4 Urban: der Preisbrecher</h2>
<p>${h.num(x.urban.laenge! / 1000, 2)} m Länge für ${h.eur(x.urban.preis)} gibt es sonst kaum. Im Winter bleiben von den ${h.num(x.urban.wltp)} km etwa ${h.num(winterKm(x.urban))}, für Pendler mit Steckdose reicht das. Für ${h.eur(x.urban.max_preis! - x.urban.preis)} mehr fährt der Urban mit größerem Akku ${h.num(x.urban.max_wltp!)} km weit; diese Version würden wir zuerst ansehen. Sein direkter Gegner ist der kleine BYD, siehe ${h.a('byd-dolphin-surf-vs-mg4-urban', 'Dolphin Surf gegen MG4 Urban')}. Weitere Autos in dieser Preislage stehen unter ${h.a('elektroauto-unter-30000-euro', '30.000 Euro')}.</p>
<h2>MG4 EV: teurer geworden</h2>
<p>Der MG4 war lange der Geheimtipp für wenig Geld. In der überarbeiteten Form führt ihn der ADAC erst ab ${h.eur(x.mg4.preis)}. Damit steht er in einer Preisklasse mit Cupra Born und Skoda Elroq und muss sich an ihnen messen. Für nur ${h.eur(x.mg4.max_preis! - x.mg4.preis)} Aufpreis gibt es die Version mit ${h.num(x.mg4.max_wltp!)} km. Wer sich für einen MG4 entscheidet, sollte sie nehmen.</p>
<h2>S5 EV und S6 EV: Platz für die Familie</h2>
<p>Der S5 EV ist ${h.num(x.s5.laenge! / 1000, 2)} m lang und fasst ${h.num(x.s5.kofferraum!)} Liter. Seine Grundversion fährt nur ${h.num(x.s5.wltp)} km, erst der Long Range für ${h.eur(x.s5.max_preis!)} kommt auf ${h.num(x.s5.max_wltp!)} km. Der S6 EV bietet dafür ${h.num(x.s6.kofferraum!)} Liter, einen zweiten Stauraum vorn mit ${h.num(extra(x.s6).frunk!)} Litern und ${h.num(extra(x.s6).anhaenger!)} kg Anhängelast. Am Schnelllader braucht er aber ${h.num(x.s6.dc_min!)} Minuten von 10 auf 80 %, viel für ein Auto dieser Klasse.</p>
${h.table(['Modell', 'Garantie auf das Auto', 'Anhängelast', 'Zuladung', 'Höchstgeschwindigkeit'], ms.map((m) => [h.name(m), garantie(m, h), `${h.num(extra(m).anhaenger!)} kg`, `${h.num(extra(m).zuladung!)} kg`, `${h.num(extra(m).vmax!)} km/h`]), 'MG laut ADAC-Autokatalog, Einstiegsversionen')}
<h2>Welches MG Elektroauto wir zuerst ansehen würden</h2>
<p>Nach Preis und Platz ist der MG4 Urban das Auto, das MG derzeit ausmacht. Die anderen drei haben in ihrer Klasse starke Gegner. Stellen Sie Ihren Favoriten im ${h.a('eigener-vergleich', 'eigenen Vergleich')} neben ein Auto, das Sie schon kennen. Alle Anbieter aus China finden Sie auf der Seite ${h.a('chinesische-elektroautos', 'chinesische Elektroautos')}, mehr Fahrzeuge dieser Bauart unter ${h.a('elektro-suv', 'Elektro-SUV')}.</p>`; },
  },
});
