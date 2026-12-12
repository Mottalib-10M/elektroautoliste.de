import { defineDe } from '../../lib/guide-types';
import type { Helpers } from '../../lib/guide-types';
import type { Modell } from '../../lib/engine/params';
import { winterKm } from '../../lib/vergleich';

const k = (h: Helpers, ms: Modell[]) => {
  const [g, s] = ms; // g = EV3, s = EV2
  const sprung = g.preis - s.preis;
  const sMax = s.max_preis ?? s.preis, gMax = g.max_preis ?? g.preis;
  const ueberlappt = sMax > g.preis * 0.9; // großer EV2 nahe am kleinen EV3
  return { g, s, sprung, sMax, gMax, ueberlappt, bis: h.M.KBA.bis_text.de, elroq: h.m('skoda-elroq') };
};

export default defineDe({
  id: 'kia-elektroautos', kind: 'marke', modelle: ['kia-ev3', 'kia-ev2'],
  related: ['kia-ev3', 'kia-ev2', 'skoda-elroq-vs-kia-ev3', 'elektro-suv', 'elektroauto-kleinwagen'],
  sources: ['kba', 'adacWinter', 'bafaVoraussetzungen'],
  de: {
    title: 'Kia Elektroauto 2026: EV2 und EV3, Preise und Reichweite',
    description: 'Kia Elektroauto 2026: EV2 ab 26.600 € und EV3 ab 36.190 €. Akku, Reichweite, Laden, Sitzplätze und Kofferraum der beiden kleinen Kia-SUV im Überblick.',
    h1: 'Kia Elektroauto: EV2 und EV3 im Überblick',
    intro: 'Das meistgekaufte Kia Elektroauto ist der EV3, dahinter folgt der kleinere EV2. Beide sind SUV mit Frontantrieb.',
    nav: 'Kia', card: 'EV2 und EV3: Preise, Akkus, Reichweite und die Sitzplatzfrage bei den beiden kleinen SUV von Kia.',
    resume: (h, ms) => { const x = k(h, ms); return `Ein Kia Elektroauto gibt es 2026 ab ${h.eur(x.s.preis)}: So viel kostet der EV2 als ${x.s.version}. Der EV3 beginnt als ${x.g.version} bei ${h.eur(x.g.preis)}, ${h.eur(x.sprung)} darüber. Dafür bekommen Sie ${h.num((x.g.akku ?? 0) - (x.s.akku ?? 0), 1)} kWh mehr Akku, ${h.num(x.g.wltp - x.s.wltp)} km mehr WLTP-Reichweite (${h.num(x.g.wltp)} statt ${h.num(x.s.wltp)} km) und ${h.num((x.g.kofferraum ?? 0) - (x.s.kofferraum ?? 0))} Liter mehr Kofferraum. Ein Punkt wird beim EV2 leicht übersehen: ${x.s.sitze === 4 ? 'Die günstige Einstiegsversion ist laut Kia ein Viersitzer' : 'Die Sitzzahl der Einstiegsversion sollten Sie gesondert prüfen'}${x.g.sitze === 5 ? ', der EV3 hat fünf Plätze' : ''}. Beim Kraftfahrt-Bundesamt stehen von Januar bis ${x.bis} ${h.num(x.g.kba)} neue EV3 und ${h.num(x.s.kba)} neue EV2, zusammen ${h.num(x.g.kba + x.s.kba)}. Beide Modelle laden an der Wallbox mit ${h.num(x.g.ac_kw ?? 0)} kW und brauchen an der Schnellladesäule von 10 auf 80 % etwa ${h.num(x.g.dc_min ?? 0)} Minuten. Wer zwischen beiden schwankt, sollte also vor allem auf Platzbedarf, Sitzzahl und die tägliche Strecke schauen.`; },
    faqs: (h, ms) => { const x = k(h, ms); return [
      { q: 'Hat der Kia EV2 Light nur vier Sitze?', a: x.s.sitze === 4 ? `Ja. Kia führt die Einstiegsversion ${x.s.version} als Viersitzer mit starrer, geteilt umklappbarer Rückbank. Fünf Plätze gibt es laut Preisliste erst ab der Ausstattung Air, die mehr kostet. Wer regelmäßig zu fünft fährt, sollte deshalb nicht mit dem Preis von ${h.eur(x.s.preis)} rechnen, sondern mit der nächsten Stufe.` : `Laut unseren Daten hat die Einstiegsversion ${x.s.version} ${x.s.sitze ? h.num(x.s.sitze) : 'eine nicht veröffentlichte Zahl an'} Sitzplätze. Prüfen Sie die Angabe in der aktuellen Preisliste von Kia, bevor Sie bestellen.` },
      { q: 'Wie weit kommt der Kia EV3 mit dem großen Akku?', a: `Der ${x.g.max_version} schafft nach WLTP ${h.num(x.g.max_wltp ?? 0)} km und kostet ${h.eur(x.gMax)}, ${h.eur(x.gMax - x.g.preis)} mehr als die Basis. Kia weist darauf hin, dass größere Felgen die Reichweite senken. Im Winter um 0 °C bleiben von der Basis mit ${h.num(x.g.wltp)} km rechnerisch rund ${h.num(winterKm(x.g))} km.` },
      { q: 'Kia EV2 mit großem Akku oder Kia EV3 Basis: was ist sinnvoller?', a: `Der ${x.s.max_version} kostet ${h.eur(x.sMax)} und fährt ${h.num(x.s.max_wltp ?? 0)} km. Der EV3 in der Basis kostet ${h.eur(x.g.preis)} und fährt ${h.num(x.g.wltp)} km. ${(x.s.max_wltp ?? 0) >= x.g.wltp ? 'Der große EV2 kommt also mindestens genauso weit, ist aber kürzer und hat weniger Kofferraum.' : 'Der EV3 kommt weiter und bietet mehr Kofferraum, kostet aber mehr.'} Entscheidend ist, wie viel Platz Sie brauchen.` },
    ]; },
    body: (h, ms) => { const x = k(h, ms); return `
<h2>Kia Elektroauto in zwei Größen</h2>
<p>Kia stellt in unserer Liste zwei SUV mit Frontantrieb, die sich vor allem in der Länge unterscheiden: Der EV2 misst ${h.num((x.s.laenge ?? 0) / 1000, 2)} m, der EV3 ${h.num((x.g.laenge ?? 0) / 1000, 2)} m. Der EV2 liegt damit auf dem Niveau eines Kleinwagens und passt in kurze Parklücken, der EV3 eher auf dem eines kompakten Familienautos. Die Leistung ist ähnlich, ${h.num(x.s.kw ?? 0)} kW beim EV2, ${h.num(x.g.kw ?? 0)} kW beim EV3.</p>
<h2>Was der Schritt zum EV3 bringt</h2>
<p>Für ${h.eur(x.sprung)} Aufpreis wächst nicht nur die Karosserie. Der EV3 hat in der Basis ${h.num(x.g.akku ?? 0, 1)} kWh Akku gegen ${h.num(x.s.akku ?? 0, 1)} kWh im EV2, und er braucht ${x.g.verbrauch !== null && x.s.verbrauch !== null ? (x.g.verbrauch < x.s.verbrauch ? `trotz seiner Größe weniger Strom: ${h.num(x.g.verbrauch, 1)} gegen ${h.num(x.s.verbrauch, 1)} kWh je 100 km` : `${h.num(x.g.verbrauch, 1)} gegen ${h.num(x.s.verbrauch, 1)} kWh je 100 km`) : 'ähnlich viel Strom'}. Je WLTP-Kilometer gerechnet kostet der EV2 ${h.eur(h.M.euroJeKm(x.s), 2)}, der EV3 ${h.eur(h.M.euroJeKm(x.g), 2)}. Im Winter schrumpft der Abstand nicht: rund ${h.num(winterKm(x.s))} km beim EV2, ${h.num(winterKm(x.g))} km beim EV3.</p>
<h2>Sitzplätze und Ladeleistung beim EV2</h2>
<p>${x.s.sitze === 4 ? `Der günstigste EV2 ist ein Viersitzer. Kia bietet den fünften Platz erst in der Ausstattung Air an, und die Einstiegsversion Light hat laut Fußnote der Preisliste auch keine Freigabe für eine Anhängelast.` : ''} Die maximale Ladeleistung in Kilowatt ist für den EV2 in den von uns gelesenen Quellen nicht veröffentlicht; Kia nennt aber eine Ladezeit von etwa ${h.num(x.s.dc_min ?? 0)} Minuten von 10 auf 80 %. Beim EV3 sind es bis zu ${h.num(x.g.dc_kw ?? 0)} kW und ${h.num(x.g.dc_min ?? 0)} Minuten. Beide Modelle können laut Kia optional mit 22 kW an Wechselstrom laden, falls zu Hause eine passende ${h.a('wallbox', 'Wallbox')} hängt.</p>
<h2>Die großen Akkus von Kia</h2>
<p>${x.ueberlappt ? `Die Preise beider Baureihen überlappen: Der ${x.s.max_version} kostet ${h.eur(x.sMax)}, nur ${h.eur(Math.abs(x.g.preis - x.sMax))} ${x.sMax < x.g.preis ? 'weniger' : 'mehr'} als der kleinste EV3.` : `Der ${x.s.max_version} kostet ${h.eur(x.sMax)}.`} Er kommt auf ${h.num(x.s.max_wltp ?? 0)} km. Der ${x.g.max_version} liegt bei ${h.eur(x.gMax)} und ${h.num(x.g.max_wltp ?? 0)} km. Laut Kia hängen Reichweite und Verbrauch beim EV3 von der Felgengröße ab; die genannten Werte gelten für die kleinen Räder.</p>
<h2>EV3 gegen Elroq und andere kleine SUV</h2>
<p>Der direkte Rivale des EV3 in unserer Liste ist der Skoda Elroq, der ${h.eur(Math.abs(x.elroq.preis - x.g.preis))} ${x.elroq.preis > x.g.preis ? 'mehr' : 'weniger'} kostet und ${h.num(x.elroq.wltp)} km nach WLTP fährt: Details in ${h.a('skoda-elroq-vs-kia-ev3', 'Elroq gegen EV3')}. Beide Kia stehen in der Übersicht der ${h.a('elektro-suv', 'Elektro-SUV')}. Wer mit noch weniger Platz auskommt, findet Renault 5 und Hyundai Inster bei den ${h.a('elektroauto-kleinwagen', 'Elektro-Kleinwagen')}.</p>`; },
  },
});
