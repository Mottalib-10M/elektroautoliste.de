import { defineDe } from '../../lib/guide-types';
import type { Helpers } from '../../lib/guide-types';
import type { Modell } from '../../lib/engine/params';
import { winterKm, frostKm } from '../../lib/vergleich';

const s = (h: Helpers, ms: Modell[]) => {
  const [sp, ins] = ms;
  const ex = h.P.exemple.valeurs;
  const jahr = (m: Modell) => h.M.stromJahr(m.verbrauch!, ex.km, 'mild', ex.zuhause);
  // Volle Ladung an der Wallbox in Stunden, rein rechnerisch (Akku / AC-Leistung).
  const stunden = (m: Modell) => m.akku! / m.ac_kw!;
  const platz = (m: Modell) => [...h.M.MODELLE].sort((a, b) => a.preis - b.preis).findIndex((o) => o.id === m.id) + 1;
  return { sp, ins, ex, jahr, stunden, platz, gap: ins.preis - sp.preis };
};

export default defineDe({
  id: 'dacia-spring-vs-hyundai-inster', kind: 'vergleich', modelle: ['dacia-spring', 'hyundai-inster'],
  related: ['dacia-spring', 'hyundai-inster', 'renault-5-vs-dacia-spring', 'guenstige-elektroautos'],
  sources: ['kba', 'adacWinter', 'bdew', 'adacLaden'],
  de: {
    title: 'Dacia Spring vs Inster 2026: Preis, Reichweite, Laden',
    description: 'Dacia Spring vs Inster 2026: ab 17.900 € gegen 24.650 €. Was der Hyundai für den Aufpreis bietet, Schnellladen beim Dacia nur als Option, Kofferraum, Winter.',
    h1: 'Dacia Spring vs Inster: die günstigen Kleinen im Vergleich',
    intro: 'Zwei Viersitzer für die Stadt, zwischen denen ein spürbarer Preisabstand liegt. Im Vergleich Dacia Spring vs Inster geht es darum, ob der Aufpreis für mehr Reichweite und Ladetempo lohnt.',
    nav: 'Dacia Spring vs Inster',
    card: 'Dacia Spring gegen Hyundai Inster: Preisabstand, Schnellladen ab Werk oder als Option, Reichweite im Winter und Kofferraum.',
    resume: (h, ms) => { const x = s(h, ms); return `Im Vergleich Dacia Spring vs Inster ist der Dacia mit ${h.eur(x.sp.preis)} für den ${x.sp.version} das deutlich günstigere Auto; der ${h.name(x.ins)} kostet als ${x.ins.version} ${h.eur(x.ins.preis)}, also ${h.eur(x.gap)} mehr. Für diesen Aufpreis bekommt man beim Hyundai einen Akku mit ${h.num(x.ins.akku!)} statt ${h.num(x.sp.akku!, 1)} kWh, ${h.num(x.ins.wltp - x.sp.wltp)} km mehr WLTP-Reichweite (${h.num(x.ins.wltp)} gegen ${h.num(x.sp.wltp)} km) und Schnellladen ab Werk mit bis zu ${h.num(x.ins.dc_kw!)} kW. Der Spring lädt serienmäßig nur an der Wallbox mit ${h.num(x.sp.ac_kw!, 1)} kW, Gleichstrom mit ${h.num(x.sp.dc_option_kw!)} kW gibt es nur mit einem Zusatzpaket. Sparsamer ist ${x.sp.verbrauch! < x.ins.verbrauch! ? `der Dacia mit ${h.num(x.sp.verbrauch!, 1)} kWh je 100 km gegen ${h.num(x.ins.verbrauch!, 1)} kWh` : `der Hyundai`}. <!--ex-->Bei ${h.num(x.ex.km)} km im Jahr, ${h.num(x.ex.zuhause)} % davon zu Hause geladen, kostet der Strom für den Spring etwa ${h.eur(x.jahr(x.sp))} und für den Inster etwa ${h.eur(x.jahr(x.ins))}.<!--/ex--> Bei den Neuzulassungen von Januar bis ${h.M.KBA.bis_text.de} liegt ${x.ins.kba > x.sp.kba ? `der Inster mit ${h.num(x.ins.kba)} vor dem Spring mit ${h.num(x.sp.kba)}` : `der Spring mit ${h.num(x.sp.kba)} vor dem Inster mit ${h.num(x.ins.kba)}`}.`; },
    faqs: (h, ms) => { const x = s(h, ms); return [
      { q: 'Kann der Dacia Spring an der Schnellladesäule laden?', a: `Nur mit dem optionalen Power-Paket. Dann lädt der Spring laut Dacia mit bis zu ${h.num(x.sp.dc_option_kw!)} kW über CCS und braucht von 15 auf 80 % rund ${h.num(28)} Minuten; das Paket hebt auch die Wallbox-Leistung auf ${h.num(11)} kW. Ohne Paket lädt der Spring ausschließlich mit Wechselstrom und bis zu ${h.num(x.sp.ac_kw!, 1)} kW, an der Haushaltswallbox ist der leere Akku damit rechnerisch in gut ${h.num(Math.floor(x.sp.akku! / x.sp.ac_kw!))} Stunden voll.` },
      { q: 'Wer ist an der 50-kW-Säule schneller voll, Dacia Spring mit Power-Paket oder Hyundai Inster?', a: `Nach den Herstellerangaben der Spring, nur sind die Zeiten nicht ganz gleich gemessen. Dacia nennt rund ${h.num(28)} Minuten von 15 auf 80 %, Hyundai für den Inster mit ${h.num(x.ins.akku!)} kWh an einer 50-kW-Säule rund ${h.num(55)} Minuten von 10 auf 80 %. Erst an stärkeren Säulen holt der Inster auf: an 100 kW rund ${h.num(39)} Minuten, an 350 kW die ${h.num(x.ins.dc_min!)} Minuten aus der Tabelle.` },
      { q: 'Ist der Hyundai Inster Select wirklich für 24.650 Euro bestellbar?', a: `Hyundai nennt für den Select ${h.eur(x.ins.preis)}, mit dem Zusatz „nur bei teilnehmenden Hyundai Händlern, Preis auf Anfrage und nur solange der Vorrat reicht“. Die nächste frei bestellbare Stufe ist der Trend mit ${h.num(x.ins.akku!)} kWh für ${h.eur(26650)}. Damit wächst der Abstand zum Dacia Spring auf ${h.eur(26650 - x.sp.preis)}.` },
    ]; },
    body: (h, ms) => { const x = s(h, ms); return `
<h2>Dacia Spring vs Inster: was ${h.eur(x.gap)} mehr bringen</h2>
<p>Nach Listenpreis steht der Spring auf Platz ${h.num(x.platz(x.sp))} von ${h.num(h.M.MODELLE.length)} Modellen unserer Liste, der Inster auf Platz ${h.num(x.platz(x.ins))}. Der Aufpreis zeigt sich vor allem in drei Werten: mehr Leistung, ${h.num(x.ins.kw!)} statt ${h.num(x.sp.kw!)} kW, ein größerer Akku und Schnellladen ab Werk. Die Länge ist fast gleich, ${h.num(x.sp.laenge! / 1000, 2)} m beim Dacia und ${h.num(x.ins.laenge! / 1000, 2)} m beim Hyundai, beide haben ${h.num(x.sp.sitze!)} Sitze und Frontantrieb. Je Kilometer WLTP-Reichweite liegen die beiden nah beieinander: ${h.eur(h.M.euroJeKm(x.sp), 2)} beim Spring, ${h.eur(h.M.euroJeKm(x.ins), 2)} beim Inster. Dacia wirbt mit „ab ${h.eur(11900)}“ und zieht dabei die staatliche Förderung bereits ab, die tatsächlich vom Einkommen abhängt; Ihren Betrag zeigt der ${h.a('praemie-rechner', 'Prämienrechner')}.</p>
<h2>Schnellladen: Serie beim Hyundai, Option beim Dacia</h2>
<p>Hier liegt der größte praktische Unterschied. Ohne Zusatzpaket kann der Spring nicht an der Gleichstromsäule laden, auf einer längeren Fahrt bleibt dann nur die Wechselstromsäule. Mit ${h.num(x.sp.ac_kw!, 1)} kW dauert eine volle Ladung rein rechnerisch rund ${h.num(x.stunden(x.sp), 1)} Stunden, beim Inster mit ${h.num(x.ins.ac_kw!)} kW rund ${h.num(x.stunden(x.ins), 1)} Stunden. Interessant ist die 50-kW-Säule: Dort braucht der Spring mit Power-Paket von 15 auf 80 % rund ${h.num(28)} Minuten, der Inster von 10 auf 80 % laut Hyundai rund ${h.num(55)} Minuten. Erst an stärkeren Säulen spielt der Hyundai seine bis zu ${h.num(x.ins.dc_kw!)} kW aus.</p>
<h2>Reichweite im Winter und auf Kurzstrecken</h2>
<p>Im Alltag zählt weniger der Prospektwert als das, was bei Kälte bleibt. Um 0 °C rechnen wir beim Spring mit rund ${h.num(winterKm(x.sp))} km und beim Inster mit rund ${h.num(winterKm(x.ins))} km. Auf kurzen Wegen bei −7 °C sind es noch rund ${h.num(frostKm(x.sp))} und ${h.num(frostKm(x.ins))} km. Für Pendler mit kurzen Wegen reicht der Spring. Wer regelmäßig über Land fährt, ist mit dem größeren Akku des Inster entspannter unterwegs; mit ${h.num(49)} kWh und 15-Zoll-Felgen kommt der Hyundai für ${h.eur(x.ins.max_preis!)} sogar auf ${h.num(x.ins.max_wltp!)} km.</p>
<h2>Kofferraum: auf die Messweise achten</h2>
<p>Dacia nennt für den Spring ${h.num(x.sp.kofferraum!)} Liter, gemessen ohne Kofferraumabdeckung; nach VDA-Norm sind es ${h.num(245)} Liter, beim Journey ${h.num(325)} Liter ohne Abdeckung. Für den Inster Select gibt Hyundai ${h.num(x.ins.kofferraum!)} Liter an. Ab der Ausstattung Trend hat der Hyundai eine verschiebbare Rückbank, der Kofferraum reicht dann je nach Stellung von ${h.num(238)} bis ${h.num(351)} Liter. Wer oft Gepäck und Mitfahrer zugleich hat, sollte die Werte im Autohaus mit eigenen Taschen prüfen.</p>
<h2>Neue Generation und neue Ausstattungen</h2>
<p>Der Spring in dieser Liste ist die neue Generation, die Dacia als „Made in Europe“ und auf der neuesten Renault-Plattform bewirbt; der ADAC-Katalog führt die Versionen ab Dezember 2026. Hyundai hat in der Preisliste vom November 2026 die Ausstattung Lounge mit ${h.num(49)} kWh für ${h.eur(29850)} ergänzt. Weitere Autos dieser Preisklasse stehen unter ${h.a('guenstige-elektroautos', 'günstige Elektroautos')}, den Spring gegen den Renault 5 zeigt ${h.a('renault-5-vs-dacia-spring', 'Renault 5 gegen Spring')}.</p>`; },
  },
});
