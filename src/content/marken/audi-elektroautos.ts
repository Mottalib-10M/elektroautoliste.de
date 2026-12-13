import { defineDe } from '../../lib/guide-types';
import type { Helpers } from '../../lib/guide-types';
import type { Modell } from '../../lib/engine/params';
import { winterKm, stromMild } from '../../lib/vergleich';

const au = (h: Helpers, ms: Modell[]) => {
  const [a6, q6] = ms;
  const diff = Math.abs(q6.preis - a6.preis);
  const billig = a6.preis <= q6.preis ? a6 : q6, teuer = billig === a6 ? q6 : a6;
  const fehlt = (m: Modell) => [m.akku === null ? 'Akkugröße' : '', m.dc_kw === null ? 'Schnellladeleistung' : '', m.ac_kw === null ? 'Ladeleistung an der Wallbox' : '', m.antrieb === null ? 'angetriebene Achse' : ''].filter(Boolean);
  return { a6, q6, diff, billig, teuer, fehlt, bis: h.M.KBA.bis_text.de };
};
const aufzaehlen = (xs: string[]) => (xs.length > 1 ? `${xs.slice(0, -1).join(', ')} und ${xs[xs.length - 1]}` : xs.join(''));

export default defineDe({
  id: 'audi-elektroautos', kind: 'marke', modelle: ['audi-a6', 'audi-q6'],
  related: ['audi-a6', 'audi-q6', 'mercedes-glc-vs-audi-q6', 'mercedes-cla-vs-audi-a6', 'elektroauto-reichweite'],
  sources: ['kba', 'adacWinter', 'bdew'],
  de: {
    title: 'Audi Elektroauto 2026: A6 e-tron und Q6 e-tron im Check',
    description: 'Audi Elektroauto 2026: A6 Sportback e-tron ab 62.800 € und Q6 e-tron ab 63.500 €. WLTP 636 und 546 km, Laden, Kofferraum und welche Form zu wem passt.',
    h1: 'Audi Elektroauto: A6 e-tron oder Q6 e-tron',
    intro: 'Das meistzugelassene Audi Elektroauto ist 2026 der A6 e-tron, gefolgt vom Q6 e-tron. Beide kosten fast gleich viel.',
    nav: 'Audi', card: 'A6 e-tron und Q6 e-tron: fast gleicher Preis, unterschiedliche Reichweite. Daten, Lücken und Vergleiche.',
    resume: (h, ms) => { const x = au(h, ms); return `Ein Audi Elektroauto der Baureihen A6 und Q6 kostet ab ${h.eur(x.billig.preis)}: So viel verlangt Audi für den ${x.billig.version}. Der ${x.teuer.version} liegt bei ${h.eur(x.teuer.preis)}, nur ${h.eur(x.diff)} höher. Bei so geringem Abstand entscheidet die Form, und sie wirkt sich deutlich auf die Reichweite aus: Die Limousine A6 kommt nach WLTP auf ${h.num(x.a6.wltp)} km, das SUV Q6 auf ${h.num(x.q6.wltp)} km, ein Unterschied von ${h.num(Math.abs(x.a6.wltp - x.q6.wltp))} km. Der Grund liegt im Verbrauch, ${h.num(x.a6.verbrauch ?? 0, 1)} gegen ${h.num(x.q6.verbrauch ?? 0, 1)} kWh je 100 km. Beim Kofferraum liegen die beiden nah beieinander: ${h.num(x.a6.kofferraum ?? 0)} Liter im A6, ${h.num(x.q6.kofferraum ?? 0)} Liter im Q6. Für den A6 Sportback sind in unseren Quellen mehrere Ladedaten nicht veröffentlicht, beim Q6 sind sie vollständig. Von Januar bis ${x.bis} registrierte das Kraftfahrt-Bundesamt ${h.num(x.a6.kba)} neue A6 e-tron und ${h.num(x.q6.kba)} neue Q6 e-tron.`; },
    faqs: (h, ms) => { const x = au(h, ms); return [
      { q: 'Warum fährt der Audi A6 e-tron weiter als der Q6 e-tron?', a: `Vor allem wegen des Verbrauchs. Die Limousine braucht nach WLTP ${h.num(x.a6.verbrauch ?? 0, 1)} kWh je 100 km, das SUV ${h.num(x.q6.verbrauch ?? 0, 1)} kWh. Daraus ergeben sich ${h.num(x.a6.wltp)} gegen ${h.num(x.q6.wltp)} km. Im Winter um 0 °C rechnen wir mit etwa ${h.num(winterKm(x.a6))} km beim A6 und ${h.num(winterKm(x.q6))} km beim Q6.` },
      { q: 'Warum fehlen beim Audi A6 Sportback e-tron Akku und Ladeleistung?', a: `Für die Einstiegsversion ${x.a6.version} ist die Akkugröße in den von uns ausgewerteten Quellen nicht veröffentlicht. Audi nennt Akkudaten für den A6 Avant, der aber eine eigene Version mit anderem Preis ist. Wir tragen deshalb keinen Wert ein. Belegt sind ${h.num(x.a6.kw ?? 0)} kW Leistung und ${h.num(x.a6.wltp)} km WLTP-Reichweite.` },
      { q: 'Wie schnell lädt der Audi Q6 e-tron?', a: `Der ${x.q6.version} lädt laut Audi mit bis zu ${h.num(x.q6.dc_kw ?? 0)} kW und ist in etwa ${h.num(x.q6.dc_min ?? 0)} Minuten von 10 auf 80 % geladen. Zu Hause sind es ${h.num(x.q6.ac_kw ?? 0)} kW, optional mehr. Im ersten Jahr verlangt Audi für den eigenen Ladetarif von Privatkunden keine Grundgebühr.` },
    ]; },
    body: (h, ms) => { const x = au(h, ms); return `
<h2>Ein Audi Elektroauto, zwei Formen zum gleichen Preis</h2>
<p>Selten liegen zwei Modelle einer Marke preislich so dicht beieinander. Zwischen dem A6 Sportback e-tron und dem Q6 e-tron liegen ${h.eur(x.diff)} Listenpreis. Der A6 ist mit ${h.num((x.a6.laenge ?? 0) / 1000, 2)} m die längere Limousine, der Q6 mit ${h.num((x.q6.laenge ?? 0) / 1000, 2)} m das kürzere SUV. Die Leistung der Einstiegsversion liegt bei ${h.num(x.a6.kw ?? 0)} kW im A6 und ${h.num(x.q6.kw ?? 0)} kW im Q6.</p>
<h2>Reichweite: die Limousine im Vorteil</h2>
<p>Je WLTP-Kilometer kostet der A6 ${h.eur(h.M.euroJeKm(x.a6), 2)}, der Q6 ${h.eur(h.M.euroJeKm(x.q6), 2)}. Auch im Unterhalt zeigt sich der Unterschied: Bei ${h.num(h.M.KM_STANDARD)} km im Jahr und überwiegendem Laden zu Hause rechnen wir mit rund ${h.eur(stromMild(x.a6) ?? 0)} Strom für den A6 und ${h.eur(stromMild(x.q6) ?? 0)} für den Q6. Wer vor allem Langstrecke fährt, ist mit dem A6 besser bedient. Mit größerem Akku erreicht der ${x.a6.max_version} ${h.num(x.a6.max_wltp ?? 0)} km für ${h.eur(x.a6.max_preis ?? 0)}, der ${x.q6.max_version} ${h.num(x.q6.max_wltp ?? 0)} km für ${h.eur(x.q6.max_preis ?? 0)}. Mehr zu Normwerten und echter Reichweite steht auf der Seite zur ${h.a('elektroauto-reichweite', 'Reichweite im Alltag')}.</p>
<h2>Was zum A6 e-tron nicht veröffentlicht ist</h2>
<p>${x.fehlt(x.a6).length ? `Für den ${x.a6.version} fehlen in unseren Quellen: ${aufzaehlen(x.fehlt(x.a6))}. ` : ''}Audi veröffentlicht diese Angaben ausführlich für den A6 Avant, also den Kombi, und für die Performance-Version, nicht aber für die günstigste Sportback-Ausführung. Wir übertragen die Werte nicht, weil Avant und Sportback unterschiedliche Versionen sind. In der Tabelle oben steht deshalb „nicht veröffentlicht“. Beim Q6 dagegen sind ${h.num(x.q6.akku ?? 0, 1)} kWh nutzbarer Akku, Heckantrieb und ${h.num(x.q6.sitze ?? 0)} Sitzplätze belegt.</p>
<h2>Q6 e-tron: Platz und Ladetempo</h2>
<p>Der Q6 hat ${h.num((x.q6.kofferraum ?? 0) - (x.a6.kofferraum ?? 0))} Liter mehr Kofferraum als der A6 und dazu laut Audi ein Fach unter der vorderen Haube. Er lädt an Schnellladesäulen mit bis zu ${h.num(x.q6.dc_kw ?? 0)} kW. Wer oft mit Familie und Gepäck reist und an Hochleistungssäulen lädt, findet im Q6 das passendere Audi Elektroauto. Der ADAC-Katalog nennt für dieselbe Version etwas niedrigere WLTP-Werte, vermutlich aus einer älteren Messung; wir verwenden den Konfigurator.</p>
<h2>Audi gegen Mercedes und Tesla</h2>
<p>Beide Audi haben in unserer Liste einen Gegner von Mercedes: den CLA in ${h.a('mercedes-cla-vs-audi-a6', 'CLA gegen A6 e-tron')} und den GLC in ${h.a('mercedes-glc-vs-audi-q6', 'GLC gegen Q6 e-tron')}. Der Q6 tritt außerdem gegen das ${h.eur(Math.abs(x.q6.preis - h.m('tesla-model-y').preis))} ${h.m('tesla-model-y').preis < x.q6.preis ? 'günstigere' : 'teurere'} Tesla Model Y an, in ${h.a('tesla-model-y-vs-audi-q6', 'Model Y gegen Q6 e-tron')}.</p>`; },
  },
});
