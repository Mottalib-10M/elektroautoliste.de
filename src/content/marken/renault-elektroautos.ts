import { defineDe } from '../../lib/guide-types';
import type { Helpers } from '../../lib/guide-types';
import type { Modell } from '../../lib/engine/params';
import { winterKm, stromMild } from '../../lib/vergleich';

const r = (h: Helpers, ms: Modell[]) => {
  const [f, t] = ms; // f = Renault 5, t = Twingo
  const abstand = f.preis - t.preis;
  const twingoDcSerie = typeof t.dc_kw === 'number';
  const fMax = f.max_preis ?? f.preis;
  return { f, t, abstand, twingoDcSerie, fMax, bis: h.M.KBA.bis_text.de, spring: h.m('dacia-spring'), mini: h.m('mini-cooper-e'), id3: h.m('vw-id3') };
};

export default defineDe({
  id: 'renault-elektroautos', kind: 'marke', modelle: ['renault-5', 'renault-twingo'],
  related: ['renault-5', 'renault-twingo', 'renault-5-vs-dacia-spring', 'elektroauto-kleinwagen', 'guenstige-elektroautos'],
  sources: ['kba', 'adacWinter', 'adacLaden'],
  de: {
    title: 'Renault Elektroauto 2026: Renault 5 und Twingo E-Tech',
    description: 'Renault Elektroauto 2026: Twingo E-Tech ab 19.990 € und Renault 5 ab 26.490 €. Reichweite, Laden, Sitzplätze und welcher kleine Renault zu Ihrem Alltag passt.',
    h1: 'Renault Elektroauto: Renault 5 oder Twingo',
    intro: 'Für ein kleines Renault Elektroauto kommen vor allem zwei Modelle infrage: der Renault 5 E-Tech und der neue Twingo E-Tech.',
    nav: 'Renault', card: 'Renault 5 und Twingo E-Tech: Preis, Reichweite, Laden und Sitzplätze der beiden Elektro-Kleinwagen von Renault.',
    resume: (h, ms) => { const x = r(h, ms); return `Das günstigste Renault Elektroauto ist 2026 der Twingo E-Tech: ${h.eur(x.t.preis)} Listenpreis für die Version ${x.t.version}. Der Renault 5 E-Tech beginnt als ${x.f.version} bei ${h.eur(x.f.preis)}, ${h.eur(x.abstand)} mehr. Der Aufpreis zahlt sich in mehreren Punkten aus: ${h.num((x.f.akku ?? 0) - (x.t.akku ?? 0), 1)} kWh mehr Akku, ${h.num(x.f.wltp)} statt ${h.num(x.t.wltp)} km nach WLTP, ${x.twingoDcSerie ? '' : 'Schnellladen ab Werk, das beim Twingo nur gegen Aufpreis zu haben ist, '}und ${x.f.sitze && x.t.sitze && x.f.sitze > x.t.sitze ? `${h.num(x.f.sitze)} statt ${h.num(x.t.sitze)} Sitzplätze` : 'etwas mehr Kofferraum'}. Der Twingo ist dafür ${h.num(((x.f.laenge ?? 0) - (x.t.laenge ?? 0)) / 10)} cm kürzer und braucht nach WLTP mit ${h.num(x.t.verbrauch ?? 0, 1)} kWh je 100 km ${(x.t.verbrauch ?? 0) < (x.f.verbrauch ?? 0) ? 'weniger' : 'nicht weniger'} Strom als der Renault 5 mit ${h.num(x.f.verbrauch ?? 0, 1)} kWh. Bei den Neuzulassungen liegt der Renault 5 von Januar bis ${x.bis} mit ${h.num(x.f.kba)} Autos ${x.f.kba > x.t.kba ? 'vor' : 'hinter'} dem Twingo mit ${h.num(x.t.kba)}, der erst 2026 auf den Markt kam. Beide gehören damit zu den meistzugelassenen Elektroautos des Jahres in Deutschland.`; },
    faqs: (h, ms) => { const x = r(h, ms); return [
      { q: 'Kann der Renault Twingo E-Tech an der Schnellladesäule laden?', a: x.twingoDcSerie ? `Ja, der Twingo lädt serienmäßig mit bis zu ${h.num(x.t.dc_kw ?? 0)} kW Gleichstrom. Zu Hause sind es ${h.num(x.t.ac_kw ?? 0, 1)} kW. Planen Sie auf langen Strecken trotzdem mehr Stopps ein als mit größeren Akkus.` : `Nur mit Aufpreis. Serienmäßig lädt der Twingo ausschließlich mit Wechselstrom und ${h.num(x.t.ac_kw ?? 0, 1)} kW. Schnellladen mit bis zu ${h.num(x.t.dc_option_kw ?? 0)} kW gibt es laut Ladetabelle von Renault als Option, zusammen mit schnellerem Laden an der Wallbox. Wer öfter Autobahn fährt, sollte die Option gleich mitbestellen.` },
      { q: 'Wie viele Sitzplätze haben Renault 5 und Twingo E-Tech?', a: `Der Renault 5 E-Tech ist ${x.f.sitze ? `für ${h.num(x.f.sitze)} Personen` : 'mit einer nicht veröffentlichten Zahl von Plätzen'} zugelassen, der Twingo E-Tech ${x.t.sitze ? `für ${h.num(x.t.sitze)}` : 'mit einer nicht veröffentlichten Zahl'}. Im Kofferraum liegen beide nah beieinander: ${h.num(x.f.kofferraum ?? 0)} Liter beim Renault 5, ${h.num(x.t.kofferraum ?? 0)} Liter beim Twingo, dessen Rückbank sich laut Renault verschieben lässt. Wer oft zu fünft unterwegs ist, kommt am Renault 5 nicht vorbei.` },
      { q: 'Wie weit fährt der Renault 5 mit dem größeren Akku?', a: `Als ${x.f.max_version} kommt der Renault 5 nach WLTP auf ${h.num(x.f.max_wltp ?? 0)} km und kostet ${h.eur(x.fMax)}, also ${h.eur(x.fMax - x.f.preis)} mehr als die Basis. Im Winter um 0 °C bleiben rechnerisch etwa ${h.num(winterKm({ ...x.f, wltp: x.f.max_wltp ?? x.f.wltp }))} km. Renault nennt auf anderen Seiten etwas höhere Höchstwerte; wir verwenden die Angabe der Versionsseite.` },
    ]; },
    body: (h, ms) => { const x = r(h, ms); return `
<h2>Welches Renault Elektroauto für welchen Alltag</h2>
<p>Beide Renault sind Kleinwagen mit Frontantrieb, aber mit unterschiedlicher Rolle. Der Twingo mit ${h.num((x.t.laenge ?? 0) / 1000, 2)} m und ${h.num(x.t.akku ?? 0, 1)} kWh Akku ist ein Stadtauto für Einkauf, Kita und Pendeln auf kurzen Wegen. Der Renault 5 mit ${h.num((x.f.laenge ?? 0) / 1000, 2)} m und ${h.num(x.f.akku ?? 0)} kWh reicht auch für den Wochenendausflug. Im Winter um 0 °C bleiben beim Twingo rechnerisch rund ${h.num(winterKm(x.t))} km, beim Renault 5 rund ${h.num(winterKm(x.f))} km.</p>
<h2>Der Twingo und seine Bedingungen</h2>
<p>Der niedrige Einstiegspreis hat Grenzen. ${x.twingoDcSerie ? '' : `Schnellladen mit Gleichstrom ist beim Twingo nicht serienmäßig, sondern nur mit einem Paket bis ${h.num(x.t.dc_option_kw ?? 0)} kW zu haben.`} An der Wallbox lädt er ab Werk mit ${h.num(x.t.ac_kw ?? 0, 1)} kW, der Renault 5 mit ${h.num(x.f.ac_kw ?? 0)} kW. ${x.t.sitze === 4 ? 'Außerdem ist der Twingo ein Viersitzer. ' : ''}Bei der Reichweite nennt Renault für den Twingo an verschiedenen Stellen leicht unterschiedliche Werte; wir verwenden die ${h.num(x.t.wltp)} km aus den technischen Daten der Version ${x.t.version}. Die teurere Ausstattung ${x.t.max_version} kostet ${h.eur(x.t.max_preis ?? 0)} und fährt ${h.num(x.t.max_wltp ?? 0)} km.</p>
<h2>Renault 5: was der Aufpreis bringt</h2>
<p>Der Renault 5 lädt serienmäßig an der Schnellladesäule mit bis zu ${h.num(x.f.dc_kw ?? 0)} kW. Eine Ladezeit von 10 auf 80 % gibt Renault nicht an, nur eine ab einem höheren Startwert; in unserer Tabelle steht das Feld deshalb als nicht veröffentlicht. Bei ${h.num(h.M.KM_STANDARD)} km im Jahr und überwiegendem Laden zu Hause kostet der Strom rund ${h.eur(stromMild(x.f) ?? 0)} beim Renault 5 und ${h.eur(stromMild(x.t) ?? 0)} beim Twingo. Renault hat außerdem eine schwächere Motorisierung 95 angekündigt, die noch nicht verkauft wird und eine neue, günstigere Einstiegsversion werden könnte.</p>
<h2>Werbepreise von Renault richtig lesen</h2>
<p>Renault wirbt beim Twingo mit einem „ab“-Preis, von dem die höchste staatliche Prämie bereits abgezogen ist; welcher Betrag Ihrem Haushalt wirklich zusteht, zeigt der ${h.a('praemie-rechner', 'Prämienrechner')}. Vergleichen Sie deshalb immer die Listenpreise, wie wir sie hier nennen.</p>
<h2>Renault gegen Dacia, VW und Mini</h2>
<p>Der Renault 5 hat in unserer Liste vier direkte Vergleiche. Gegen den ${h.eur(x.f.preis - x.spring.preis)} günstigeren Dacia Spring tritt er in ${h.a('renault-5-vs-dacia-spring', 'Renault 5 gegen Spring')} an, gegen den größeren VW in ${h.a('vw-id3-vs-renault-5', 'ID.3 Neo gegen Renault 5')} gegen den neuen Kleinwagen von VW in ${h.a('renault-5-vs-vw-id-polo', 'Renault 5 gegen ID. Polo')} und gegen den Citroën in ${h.a('renault-5-vs-citroen-e-c3', 'Renault 5 gegen ë-C3')}. Der Mini kostet ${h.eur(Math.abs(x.mini.preis - x.f.preis))} ${x.mini.preis > x.f.preis ? 'mehr' : 'weniger'}. Der Twingo trifft in ${h.a('dacia-spring-vs-renault-twingo', 'Spring gegen Twingo')} auf den Dacia, der ${h.eur(Math.abs(x.t.preis - x.spring.preis))} ${x.spring.preis < x.t.preis ? 'weniger' : 'mehr'} kostet. Weitere kleine Modelle stehen bei den ${h.a('elektroauto-kleinwagen', 'Elektro-Kleinwagen')}.</p>`; },
  },
});
