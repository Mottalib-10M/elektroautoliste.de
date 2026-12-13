import { defineDe } from '../../lib/guide-types';
import type { Helpers } from '../../lib/guide-types';
import type { Modell } from '../../lib/engine/params';
import { winterKm, stromMild } from '../../lib/vergleich';
import { garantie, akkuGarantie } from '../../lib/duo';
const l = (h: Helpers, ms: Modell[]) => { const m = (id: string) => ms.find((x) => x.id === id)!; return { t: m('leapmotor-t03'), b: m('leapmotor-b10'), c: m('leapmotor-c10'), summe: ms.reduce((s, x) => s + x.kba, 0), bis: h.M.KBA.bis_text.de }; };
export default defineDe({
  id: 'leapmotor-elektroautos', kind: 'marke', modelle: ['leapmotor-t03', 'leapmotor-b10', 'leapmotor-c10'],
  related: ['leapmotor-t03', 'leapmotor-b10-vs-skoda-elroq', 'dacia-spring-vs-leapmotor-t03', 'chinesische-elektroautos'], sources: ['kba', 'adacWinter', 'bdew'],
  de: {
    title: 'Leapmotor Elektroauto 2026: T03, B10 und C10 mit Preis',
    description: 'Leapmotor Elektroauto 2026: T03 ab 18.900 €, B10 ab 33.400 € und C10 ab 39.100 €. Reichweite, Laden, Kofferraum, Garantie und für wen sich welches Modell lohnt.',
    h1: 'Leapmotor Elektroauto: T03, B10 oder C10?',
    intro: 'Leapmotor Elektroauto heißt in Deutschland: ein sehr billiger Kleinwagen und zwei SUV mit viel Ausstattung. Hier stehen Preise und Daten nebeneinander.',
    nav: 'Leapmotor', card: 'Kleinwagen ab 18.900 € und zwei SUV: was Leapmotor kann und wo gespart wird.',
    resume: (h, ms) => { const x = l(h, ms); return `Ein Leapmotor Elektroauto gibt es 2026 ab ${h.eur(x.t.preis)}. Dafür steht der T03 beim Händler, ein Stadtwagen mit ${h.num(x.t.wltp)} km Reichweite nach WLTP und Schnellladeanschluss ohne Aufpreis. Der B10 ist ein Familien-SUV für ${h.eur(x.b.preis)}, fährt ${h.num(x.b.wltp)} km und lädt in ${h.num(x.b.dc_min!)} Minuten von 10 auf 80 %. Der größere C10 beginnt bei ${h.eur(x.c.preis)}, bietet ${h.num(x.c.kofferraum!)} Liter Kofferraum, kommt in der Grundversion aber nur ${h.num(x.c.wltp)} km weit. Leapmotor stammt aus China und verkauft in Europa gemeinsam mit Stellantis, dem Konzern hinter Opel, Peugeot und Fiat. Von Januar bis ${x.bis} wurden ${h.num(x.summe)} Autos dieser drei Baureihen neu zugelassen, mehr als die Hälfte davon T03. Für uns ist der B10 das rundeste Modell. Beim T03 zahlt man wenig, sitzt aber eng, und beim C10 lohnt erst die Version mit dem größeren Akku. Preise und Daten gelten für die rein elektrischen Varianten.`; },
    faqs: (h, ms) => { const x = l(h, ms); return [
      { q: 'Gibt es Leapmotor B10 und C10 auch mit Benzinmotor?', a: `Ja, als Version mit Range Extender. Ein kleiner Verbrenner lädt dort den Akku nach, gefahren wird immer elektrisch. Den B10 in dieser Form bietet Leapmotor laut Preisliste zum selben Einstiegspreis wie den reinen Stromer an, ${h.eur(x.b.preis)}. Für die E-Auto-Prämie und die Kfz-Steuer gelten dann andere Regeln, lassen Sie sich das vorrechnen.` },
      { q: 'Lohnt sich der C10 gegenüber dem B10?', a: `Nur wenn Sie den Platz brauchen. Der C10 ist ${h.num((x.c.laenge! - x.b.laenge!) / 10)} cm länger und kostet ${h.eur(x.c.preis - x.b.preis)} mehr, fährt in der Grundversion aber ${h.num(x.b.wltp - x.c.wltp)} km kürzer. Erst als ${x.c.max_version} für ${h.eur(x.c.max_preis!)} kommt er auf ${h.num(x.c.max_wltp!)} km. Für vier Personen reicht der B10 meistens.` },
      { q: 'Welche Garantie hat ein Leapmotor?', a: `Für B10 und C10 nennt der ADAC ${garantie(x.b, h)}, für den T03 ${garantie(x.t, h)}. Auf die Batterie gibt der Hersteller bei allen drei ${akkuGarantie(x.b, h)}. Die zugesagte Kapazität von 80 % ist höher als bei den meisten Marken, die sich mit 70 % begnügen.` },
    ]; },
    body: (h, ms) => { const x = l(h, ms); return `
<h2>T03: das billigste Leapmotor Elektroauto</h2>
<p>Der ${h.a('leapmotor-t03', 'Leapmotor T03')} kommt in einer einzigen Version, das macht den Kauf einfach. Auf ${h.num(x.t.laenge! / 1000, 2)} m bringt er vier Türen unter, aber nur ${h.num(x.t.kofferraum!)} Liter Kofferraum. Im Winter bleiben rechnerisch ${h.num(winterKm(x.t))} km. Sein großer Trumpf ist das Laden: Wo der Dacia einen Aufpreis verlangt, ist der schnelle Anschluss hier dabei, siehe ${h.a('dacia-spring-vs-leapmotor-t03', 'Spring gegen T03')}. Bis zum ${h.date('2026-12-31')} gibt es laut Preisliste auch eine Leasingaktion; prüfen Sie die Rate mit dem ${h.a('elektroauto-leasing', 'Leasingrechner')}.</p>
<h2>B10: der Kern des Angebots</h2>
<p>Für ${h.eur(x.b.preis)} bekommen Sie ${h.num(x.b.kw!)} kW, Heckantrieb und einen Akku mit ${h.num(x.b.akku!, 1)} kWh. So viel Batterie gibt es in dieser Preislage sonst nicht. Der Haken ist der Verbrauch von ${h.num(x.b.verbrauch!, 1)} kWh je 100 km. Im Jahr rechnen wir mit ${h.eur(stromMild(x.b)!)} Strom bei ${h.num(h.M.KM_STANDARD)} km. Wie er sich gegen das meistgekaufte SUV von Skoda schlägt, lesen Sie in ${h.a('leapmotor-b10-vs-skoda-elroq', 'B10 gegen Elroq')}.</p>
<h2>C10: viel Auto, mäßige Technik</h2>
<p>${h.num(x.c.laenge! / 1000, 2)} m Länge, ${h.num(x.c.kofferraum!)} Liter Gepäck, ein großer Innenraum: Als Raumwunder überzeugt der C10. Mit ${h.num(x.c.verbrauch!, 1)} kWh ist er allerdings das durstigste der drei Autos, und am Schnelllader vergehen ${h.num(x.c.dc_min!)} Minuten. Wer vor allem zu Hause lädt und Platz sucht, kann damit leben.</p>
${h.table(['Modell', 'Listenpreis ab', 'WLTP', 'Winter um 0 °C', 'Kofferraum', 'Strom im Jahr'], ms.map((m) => [h.a(m.id, h.name(m)), h.eur(m.preis), `${h.num(m.wltp)} km`, `${h.num(winterKm(m))} km`, `${h.num(m.kofferraum!)} l`, h.eur(stromMild(m)!)]), `Leapmotor in Deutschland, Strom bei ${h.num(h.M.KM_STANDARD)} km im Jahr`)}
<h2>Was noch kommt und worauf Sie achten sollten</h2>
<p>Der ADAC führt inzwischen auch B05 und B03X, zwei kompakte Modelle, die gerade erst starten. Wir nehmen sie auf, sobald sie in größerer Zahl zugelassen sind. Beim Kauf lohnt eine Frage an den Händler: Wer übernimmt die Wartung, wenn der Standort schließt? Weil Leapmotor über das Netz von Stellantis verkauft wird, sollte es eine klare Antwort geben. Andere Marken aus China mit Preisen stehen unter ${h.a('chinesische-elektroautos', 'chinesische Elektroautos')}.</p>`; },
  },
});
