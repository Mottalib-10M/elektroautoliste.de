import { defineDe } from '../../lib/guide-types';
import type { Helpers } from '../../lib/guide-types';
import type { Modell } from '../../lib/engine/params';
import { winterKm, stromMild } from '../../lib/vergleich';

const l = (h: Helpers, ms: Modell[]) => {
  const [t, b] = ms; // t = T03, b = B10
  const alle = h.M.MODELLE;
  const mitAkku = alle.filter((m) => m.akku !== null);
  const kwhJe10k = (m: Modell) => ((m.akku ?? 0) / m.preis) * 10000;
  const akkuRang = [...mitAkku].sort((x, y) => kwhJe10k(y) - kwhJe10k(x)).findIndex((m) => m.id === b.id) + 1;
  const mitVerbrauch = alle.filter((m) => m.verbrauch !== null);
  const verbrauchRang = [...mitVerbrauch].sort((x, y) => (y.verbrauch as number) - (x.verbrauch as number)).findIndex((m) => m.id === b.id) + 1;
  const einzig = (m: Modell) => m.max_preis === m.preis && m.max_wltp === m.wltp;
  return { t, b, mitAkku, kwhJe10k, akkuRang, mitVerbrauch, verbrauchRang, einzig, bis: h.M.KBA.bis_text.de };
};

export default defineDe({
  id: 'leapmotor-elektroautos', kind: 'marke', modelle: ['leapmotor-t03', 'leapmotor-b10'],
  related: ['leapmotor-t03', 'leapmotor-b10', 'vergleich-spring-t03-ec3', 'guenstige-elektroautos'],
  sources: ['kba', 'adacWinter', 'bdew'],
  de: {
    title: 'Leapmotor Elektroauto 2026: T03 und B10, Preise und Akku',
    description: 'Leapmotor Elektroauto 2026: T03 ab 18.900 € und B10 ab 33.400 €, je eine Akkugröße. Reichweite, Laden, Verbrauch und Neuzulassungen der beiden Modelle.',
    h1: 'Leapmotor Elektroauto: T03 und B10',
    intro: 'Wer ein Leapmotor Elektroauto sucht, hat in Deutschland zwei Modelle mit jeweils nur einem Akku: den kleinen T03 und das SUV B10.',
    nav: 'Leapmotor', card: 'T03 und B10: zwei Modelle mit je einer Akkugröße. Preis, Reichweite, Laden und Verbrauch im Überblick.',
    resume: (h, ms) => { const x = l(h, ms); return `Ein Leapmotor Elektroauto kostet 2026 ab ${h.eur(x.t.preis)}: Das ist der Listenpreis des T03, den es ${x.einzig(x.t) ? 'nur in einer Version' : 'in mehreren Versionen'} mit ${h.num(x.t.akku ?? 0, 1)} kWh Akku gibt. Der B10 kostet ${h.eur(x.b.preis)}, ${h.eur(x.b.preis - x.t.preis)} mehr, und ist als Elektroauto ebenfalls nur mit einem Akku zu haben, ${h.num(x.b.akku ?? 0, 1)} kWh groß. Damit fährt der B10 nach WLTP ${h.num(x.b.wltp)} km, der T03 ${h.num(x.t.wltp)} km. Beim Laden trennen die beiden Welten: Der T03 nimmt an der Schnellladesäule höchstens ${h.num(x.t.dc_kw ?? 0)} kW auf, der B10 bis zu ${h.num(x.b.dc_kw ?? 0)} kW und ist laut Leapmotor in etwa ${h.num(x.b.dc_min ?? 0)} Minuten von 10 auf 80 % geladen. Der T03 kam von Januar bis ${x.bis} auf ${h.num(x.t.kba)} Neuzulassungen und steht damit auf Rang ${h.num(x.t.rang)} unserer Liste, der B10 mit ${h.num(x.b.kba)} auf Rang ${h.num(x.b.rang)}. Die Zahl der Sitzplätze ist für beide Modelle in unseren Quellen nicht veröffentlicht.`; },
    faqs: (h, ms) => { const x = l(h, ms); return [
      { q: 'Taugt der Leapmotor T03 mit seiner Schnellladeleistung für die Autobahn?', a: `Nur eingeschränkt. Leapmotor gibt für den T03 keine Ladezeit von 10 auf 80 % an, sondern nur eine ab einem höheren Startwert, bei höchstens ${h.num(x.t.dc_kw ?? 0)} kW. Das ist wenig im Vergleich zu größeren Modellen. Zu Hause lädt der T03 mit ${h.num(x.t.ac_kw ?? 0, 1)} kW Wechselstrom; der ${h.num(x.t.akku ?? 0, 1)}-kWh-Akku ist damit über Nacht voll.` },
      { q: 'Welche Reichweite hat der Leapmotor B10 im Winter?', a: `Nach WLTP schafft der B10 ${h.num(x.b.wltp)} km. Bei Temperaturen um 0 °C rechnen wir nach den Messungen des ADAC mit rund ${h.num(winterKm(x.b))} km. Weil Leapmotor nur einen Akku anbietet, gibt es keine Version mit mehr Reichweite; wer weiter fahren muss, plant einen Ladestopp mit bis zu ${h.num(x.b.dc_kw ?? 0)} kW ein.` },
      { q: 'Was kostet der Strom für den Leapmotor B10 und den T03 im Jahr?', a: `Bei ${h.num(h.M.KM_STANDARD)} km im Jahr, zu ${h.num(h.M.ZUHAUSE_STANDARD)} % zu Hause geladen und bei mildem Wetter, rechnen wir mit rund ${h.eur(stromMild(x.b) ?? 0)} für den B10 und ${h.eur(stromMild(x.t) ?? 0)} für den T03. Grundlage sind die WLTP-Verbräuche von ${h.num(x.b.verbrauch ?? 0, 1)} und ${h.num(x.t.verbrauch ?? 0, 1)} kWh je 100 km und die Strompreise des BDEW.` },
    ]; },
    body: (h, ms) => { const x = l(h, ms); return `
<h2>Ein Akku pro Modell</h2>
<p>Bei den meisten Marken der Liste wählt man zwischen einem kleinen und einem großen Akku. Leapmotor vereinfacht: ${x.einzig(x.t) ? 'Der T03 hat genau eine Version' : 'Der T03 hat wenige Versionen'}, und den B10 als reines Elektroauto gibt es in Deutschland nur noch mit dem ${h.num(x.b.akku ?? 0, 1)}-kWh-Akku, in zwei Ausstattungen. Der Preis in der Tabelle ist damit zugleich der Preis der Reichweite, die Sie bekommen. Eine längere Version, auf die man später ausweichen könnte, gibt es nicht. Das macht den Vergleich einfach: Beim T03 bestimmt fast allein die Ausstattung den Endpreis, beim B10 die Wahl zwischen zwei Designlinien. Wer mehr Reichweite will als der T03 bietet, muss gleich zum ${h.eur(x.b.preis - x.t.preis)} teureren SUV greifen oder zu einer anderen Marke wechseln.</p>
<h2>T03: der Kleinste unter den Leapmotor-Modellen</h2>
<p>Mit ${h.num((x.t.laenge ?? 0) / 1000, 2)} m ist der T03 ${[...h.M.MODELLE].filter((m) => m.laenge !== null).sort((p, q) => (p.laenge as number) - (q.laenge as number))[0].id === x.t.id ? 'der kürzeste Wagen der Liste' : 'einer der kürzesten Wagen der Liste'}, der Kofferraum fasst ${h.num(x.t.kofferraum ?? 0)} Liter. Je WLTP-Kilometer kostet er ${h.eur(h.M.euroJeKm(x.t), 2)}, der B10 ${h.eur(h.M.euroJeKm(x.b), 2)}. Im Winter um 0 °C bleiben rechnerisch rund ${h.num(winterKm(x.t))} km, für Stadt und Pendeln genug. Für Autobahnfahrten ist die geringe Gleichstrom-Ladeleistung von ${h.num(x.t.dc_kw ?? 0)} kW die größte Einschränkung. Wie er sich gegen die beiden anderen Billigmodelle der Liste schlägt, zeigt ${h.a('vergleich-spring-t03-ec3', 'Spring, T03 und ë-C3 im Vergleich')}.</p>
<h2>Leapmotor Elektroauto B10: viel Akku fürs Geld</h2>
<p>Rechnet man die Akkugröße auf den Preis um, liefert der B10 ${h.num(x.kwhJe10k(x.b), 1)} kWh je 10.000 € Listenpreis. Unter den ${h.num(x.mitAkku.length)} Modellen der Liste mit veröffentlichter Akkugröße steht er damit auf Platz ${h.num(x.akkuRang)}. Der große Akku gleicht einen hohen Verbrauch aus: Mit ${h.num(x.b.verbrauch ?? 0, 1)} kWh je 100 km nach WLTP hat der B10 ${x.verbrauchRang === 1 ? 'den höchsten Wert' : `den ${h.num(x.verbrauchRang)}.-höchsten Wert`} aller ${h.num(x.mitVerbrauch.length)} Modelle mit Verbrauchsangabe. Der Kofferraum fasst ${h.num(x.b.kofferraum ?? 0)} Liter bei ${h.num((x.b.laenge ?? 0) / 1000, 2)} m Länge.</p>
<h2>Für wen welcher Leapmotor</h2>
<p>Der T03 ist ein Zweitwagen oder ein Auto für die Stadt, in der man meist zu Hause oder beim Arbeitgeber lädt. Der B10 richtet sich an Käufer, die ein SUV mit großer Reichweite suchen, ${x.b.preis < h.m('vw-id3').preis ? 'für weniger Geld als einen VW ID.3 Neo,' : 'zu einem Preis nahe am VW ID.3 Neo,'} und den höheren Stromverbrauch in Kauf nehmen. Ein Modell zwischen beiden bietet Leapmotor in unserer Liste nicht an. Ähnlich teure Alternativen zum B10 stehen bei den ${h.a('elektro-suv', 'Elektro-SUV')}, Alternativen zum T03 bei den ${h.a('guenstige-elektroautos', 'günstigen Elektroautos')}.</p>`; },
  },
});
