import { defineDe } from '../../lib/guide-types';
import type { Helpers } from '../../lib/guide-types';
import type { Modell } from '../../lib/engine/params';
import { winterKm, stromMild } from '../../lib/vergleich';

const s = (h: Helpers, ms: Modell[]) => {
  const [e, n] = ms; // e = Elroq, n = Enyaq
  const zwilling = e.akku === n.akku && e.dc_kw === n.dc_kw && e.dc_min === n.dc_min && e.kw === n.kw;
  const aufpreis = n.preis - e.preis;
  const mehrLiter = (n.kofferraum ?? 0) - (e.kofferraum ?? 0);
  const mehrCm = ((n.laenge ?? 0) - (e.laenge ?? 0)) / 10;
  const je100l = mehrLiter > 0 ? (aufpreis / mehrLiter) * 100 : null;
  const maxAuf = (n.max_preis ?? n.preis) - (e.max_preis ?? e.preis);
  return { e, n, zwilling, aufpreis, mehrLiter, mehrCm, je100l, maxAuf, bis: h.M.KBA.bis_text.de };
};

export default defineDe({
  id: 'skoda-elektroautos', kind: 'marke', modelle: ['skoda-elroq', 'skoda-enyaq'],
  related: ['skoda-elroq', 'skoda-enyaq', 'skoda-elroq-vs-skoda-enyaq', 'elektro-suv'],
  sources: ['kba', 'adacWinter', 'bdew'],
  de: {
    title: 'Skoda Elektroauto 2026: Elroq und Enyaq, Preis und Platz',
    description: 'Skoda Elektroauto 2026: Elroq ab 37.890 € und Enyaq ab 43.490 € mit gleichem Akku. Was der Aufpreis an Kofferraum bringt, Reichweite, Laden, Zulassungen.',
    h1: 'Skoda Elektroauto: Elroq oder Enyaq?',
    intro: 'Elroq oder Enyaq: Diese zwei werden als Skoda Elektroauto am häufigsten zugelassen, ein kürzeres und ein größeres SUV, technisch eng verwandt.',
    nav: 'Skoda', card: 'Elroq und Enyaq: gleiche Technik, unterschiedliche Größe. Preise, Kofferraum, Reichweite und Neuzulassungen.',
    resume: (h, ms) => { const x = s(h, ms); return `Ein Skoda Elektroauto gibt es 2026 ab ${h.eur(x.e.preis)}: Das ist der Listenpreis des ${x.e.version}. Der ${x.n.version} kostet ${h.eur(x.n.preis)}, also ${h.eur(x.aufpreis)} mehr. ${x.zwilling ? `Antrieb und Akku sind bei beiden identisch: ${h.num(x.e.akku ?? 0)} kWh nutzbar, ${h.num(x.e.kw ?? 0)} kW Leistung, Schnellladen mit bis zu ${h.num(x.e.dc_kw ?? 0)} kW in etwa ${h.num(x.e.dc_min ?? 0)} Minuten von 10 auf 80 %.` : `Antrieb und Akku unterscheiden sich in Details.`} Entsprechend nah liegen die WLTP-Reichweiten mit ${h.num(x.e.wltp)} km beim Elroq und ${h.num(x.n.wltp)} km beim Enyaq. Der Aufpreis bezahlt also vor allem Größe: Der Enyaq ist ${h.num(x.mehrCm)} cm länger und hat ${h.num(x.mehrLiter)} Liter mehr Kofferraum, insgesamt ${h.num(x.n.kofferraum ?? 0)} Liter. Bei den Neuzulassungen liegt der Elroq mit ${h.num(x.e.kba)} Autos von Januar bis ${x.bis} ${x.e.kba > x.n.kba ? 'vor' : 'hinter'} dem Enyaq mit ${h.num(x.n.kba)}; zusammen kommt Skoda damit auf ${h.num(x.e.kba + x.n.kba)} neue Elektroautos der beiden Baureihen. Unten finden Sie, was der Mehrpreis je Liter Ladevolumen kostet und welche Vergleiche mit anderen Marken es gibt.`; },
    faqs: (h, ms) => { const x = s(h, ms); return [
      { q: 'Steckt im Skoda Elroq 60 dieselbe Technik wie im Enyaq 60?', a: x.zwilling ? `In der Einstiegsversion ja. Elroq 60 und Enyaq 60 nutzen beide ${h.num(x.e.akku ?? 0)} kWh, leisten ${h.num(x.e.kw ?? 0)} kW und laden mit bis zu ${h.num(x.e.dc_kw ?? 0)} kW. Auch die Ladezeit von 10 auf 80 % ist mit etwa ${h.num(x.e.dc_min ?? 0)} Minuten gleich. Unterschiede gibt es bei Länge, Kofferraum und Preis.` : `Nicht ganz: Der Elroq hat ${h.num(x.e.akku ?? 0)} kWh, der Enyaq ${h.num(x.n.akku ?? 0)} kWh nutzbar. Auch die Ladeleistung unterscheidet sich, die Werte stehen in der Tabelle oben auf dieser Seite.` },
      { q: 'Lohnt sich der Aufpreis für den Skoda Enyaq gegenüber dem Elroq?', a: `Das hängt vom Gepäck ab. Für ${h.eur(x.aufpreis)} mehr bekommen Sie ${h.num(x.mehrLiter)} Liter zusätzlichen Kofferraum und ${h.num(x.mehrCm)} cm mehr Länge, aber kaum mehr Reichweite: ${h.num(x.n.wltp)} statt ${h.num(x.e.wltp)} km nach WLTP. Wer selten voll beladen fährt, ist mit dem Elroq gut bedient und spart das Geld.` },
      { q: 'Welcher Skoda fährt mit dem 85er-Akku am weitesten?', a: `Der ${x.n.max_version} kommt nach WLTP auf ${h.num(x.n.max_wltp ?? 0)} km und kostet ${h.eur(x.n.max_preis ?? 0)}. Der ${x.e.max_version} schafft ${h.num(x.e.max_wltp ?? 0)} km für ${h.eur(x.e.max_preis ?? 0)}. Der Unterschied in der Reichweite ist also gering, beim Preis liegen ${h.eur(x.maxAuf)} dazwischen. Den Ausschlag gibt deshalb wieder der Platzbedarf.` },
    ]; },
    body: (h, ms) => { const x = s(h, ms); return `
<h2>Zwei Skoda-SUV auf derselben Technik</h2>
<p>Elroq und Enyaq teilen sich ${x.zwilling ? 'in der Version 60 den kompletten Antriebsstrang' : 'die Plattform'}. Für den Fahrer heißt das: gleiche Ladestopps, ähnliche Reichweite, gleiche Wallbox-Leistung von ${h.num(x.e.ac_kw ?? 0)} kW. Im Winter um 0 °C bleiben nach unserer Umrechnung beim Elroq rund ${h.num(winterKm(x.e))} km, beim Enyaq rund ${h.num(winterKm(x.n))} km. Wer zwischen beiden Modellen wählt, entscheidet also nicht über Technik, sondern über Format und Budget. Auch die Stromrechnung unterscheidet sich kaum: Der WLTP-Verbrauch liegt bei ${h.num(x.e.verbrauch ?? 0, 1)} kWh je 100 km für den Elroq und ${h.num(x.n.verbrauch ?? 0, 1)} kWh für den Enyaq. Auf ${h.num(h.M.KM_STANDARD)} km im Jahr, überwiegend zu Hause geladen, rechnen wir mit rund ${h.eur(stromMild(x.e) ?? 0)} beim Elroq und ${h.eur(stromMild(x.n) ?? 0)} beim Enyaq. Was ein Ladestopp unterwegs kostet, steht bei den ${h.a('elektroauto-laden-kosten', 'Ladekosten')}.</p>
<h2>Was ein Liter Kofferraum mehr kostet</h2>
<p>Der Elroq misst ${h.num((x.e.laenge ?? 0) / 1000, 2)} m und fasst ${h.num(x.e.kofferraum ?? 0)} Liter, der Enyaq ${h.num((x.n.laenge ?? 0) / 1000, 2)} m und ${h.num(x.n.kofferraum ?? 0)} Liter. ${x.je100l !== null ? `Teilt man den Aufpreis durch den Zugewinn an Ladevolumen, kosten 100 Liter zusätzlicher Kofferraum beim Enyaq rund ${h.eur(x.je100l)}.` : ''} Eine Familie mit Kinderwagen und Urlaubsgepäck nutzt diesen Raum; ein Paar, das vor allem pendelt, eher selten. Der Elroq ist dafür in der Stadt handlicher und passt mit seiner geringeren Länge leichter in eine Garage. Andere geräumige Modelle zeigt die Übersicht der ${h.a('elektro-suv', 'Elektro-SUV')}.</p>
<h2>Skoda Elektroauto mit großem Akku</h2>
<p>Wer mehr Reichweite will, greift zur Version 85. Beim Elroq kostet der ${x.e.max_version} ${h.eur(x.e.max_preis ?? 0)} und kommt auf ${h.num(x.e.max_wltp ?? 0)} km, also ${h.num((x.e.max_wltp ?? 0) - x.e.wltp)} km mehr als der Elroq 60 für ${h.eur((x.e.max_preis ?? 0) - x.e.preis)} Aufpreis. Beim Enyaq sind es ${h.num(x.n.max_wltp ?? 0)} km für ${h.eur(x.n.max_preis ?? 0)}. Laut Skoda lädt der größere Akku mit höherer Leistung, braucht von 10 auf 80 % aber etwas länger, weil mehr Energie nachfließt. ${(x.e.max_preis ?? 0) < x.n.preis ? `Bemerkenswert: Der Elroq 85 kostet weniger als der Enyaq 60 und fährt ${h.num((x.e.max_wltp ?? 0) - x.n.wltp)} km weiter.` : ''}</p>
<h2>Wie sich Skoda gegen andere Marken schlägt</h2>
<p>Von Januar bis ${x.bis} steht der Elroq auf Rang ${h.num(x.e.rang)} der Neuzulassungen, der Enyaq auf Rang ${h.num(x.n.rang)}. ${x.e.rang === h.m('tesla-model-y').rang + 1 ? 'Direkt vor dem Elroq liegt das Tesla Model Y' : 'Das Tesla Model Y ist der meistgenannte Konkurrent'}, dem wir ihn in ${h.a('tesla-model-y-vs-skoda-elroq', 'Model Y gegen Elroq')} gegenüberstellen. Der günstigere Kia EV3 tritt an in ${h.a('skoda-elroq-vs-kia-ev3', 'Elroq gegen EV3')}. Eine Nummer kleiner steht der Epiq, siehe ${h.a('skoda-elroq-vs-skoda-epiq', 'Elroq gegen Epiq')}. Aus China fordern ${h.a('leapmotor-b10-vs-skoda-elroq', 'Leapmotor B10')} und ${h.a('byd-atto-3-vs-skoda-elroq', 'BYD Atto 3')} den Elroq heraus. Den Enyaq messen wir in ${h.a('vergleich-model-y-enyaq-ix1', 'Model Y, Enyaq und iX1')} an zwei größeren Konkurrenten, und das Duell der beiden Skoda steht in ${h.a('skoda-elroq-vs-skoda-enyaq', 'Elroq gegen Enyaq')}.</p>`; },
  },
});
