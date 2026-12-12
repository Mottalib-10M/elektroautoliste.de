import { defineDe } from '../../lib/guide-types';
import type { Helpers } from '../../lib/guide-types';
import type { Modell } from '../../lib/engine/params';
import { frostKm, stromMild } from '../../lib/vergleich';

const z = (h: Helpers, [s, t]: Modell[]) => {
  const gleicheTechnik = s.akku === t.akku && s.kw === t.kw && s.ac_kw === t.ac_kw && s.dc_option_kw === t.dc_option_kw;
  const preisDiff = t.preis - s.preis;
  const laengeCm = ((s.laenge ?? 0) - (t.laenge ?? 0)) / 10;
  const literDiff = (s.kofferraum ?? 0) - (t.kofferraum ?? 0);
  const ex = h.P.exemple.valeurs;
  const jahr = (m: Modell) => h.M.stromJahr(m.verbrauch ?? 0, ex.km, 'mild', ex.zuhause);
  return { s, t, gleicheTechnik, preisDiff, laengeCm, literDiff, ex, jahr };
};

export default defineDe({
  id: 'dacia-spring-vs-renault-twingo', kind: 'vergleich', modelle: ['dacia-spring', 'renault-twingo'],
  related: ['dacia-spring', 'renault-twingo', 'renault-5-vs-dacia-spring', 'elektroauto-kleinwagen'],
  sources: ['kba', 'adacWinter', 'bdew'],
  de: {
    title: 'Dacia Spring vs Twingo 2026: zwei Stadtautos, ein Akku',
    description: 'Dacia Spring vs Twingo 2026: gleiche Batterie und Leistung, anderer Preis. Kofferraum, Länge, widersprüchliche Reichweiten und Laden ohne Schnelllader im Blick.',
    h1: 'Dacia Spring vs Twingo: Zwillinge mit zwei Preisen',
    intro: 'Seit der neue Twingo da ist, gibt es zwei Kleinstwagen auf Renault-Technik mit derselben Batterie. Im Vergleich Dacia Spring vs Twingo zeigt sich, wofür der Aufpreis des Renault steht.',
    nav: 'Dacia Spring vs Twingo',
    card: 'Dacia Spring oder Renault Twingo: gleiche Batterie, anderer Preis, andere Maße.',
    resume: (h, ms) => { const x = z(h, ms); return `Im Vergleich Dacia Spring vs Twingo kostet der ${h.name(x.s)} als ${x.s.version} ${h.eur(x.s.preis)}, der ${h.name(x.t)} als ${x.t.version} ${h.eur(x.t.preis)}, also ${h.eur(Math.abs(x.preisDiff))} ${x.preisDiff >= 0 ? 'mehr' : 'weniger'}. ${x.gleicheTechnik ? `Technisch sind sich beide sehr nah: ${h.num(x.s.akku ?? 0, 1)} kWh nutzbarer Akku, ${h.num(x.s.kw ?? 0)} kW Leistung, ${h.num(x.s.ac_kw ?? 0, 1)} kW an der Wallbox und Gleichstromladen nur als Option mit bis zu ${h.num(x.s.dc_option_kw ?? 0)} kW.` : `Technisch unterscheiden sie sich bei Akku oder Ladeausstattung, wie die Tabelle zeigt.`} Nach WLTP nennt Dacia ${h.num(x.s.wltp)} km, Renault für den Twingo in den technischen Daten ${h.num(x.t.wltp)} km. ${x.s.sitze === x.t.sitze ? `Beide haben nur ${h.num(x.s.sitze ?? 0)} Sitzplätze, ein fünfter Mitfahrer passt in keinen der zwei.` : `Der Spring hat ${h.num(x.s.sitze ?? 0)}, der Twingo ${h.num(x.t.sitze ?? 0)} Sitzplätze.`} Der Spring ist ${h.num(Math.abs(x.laengeCm))} cm ${x.laengeCm >= 0 ? 'länger' : 'kürzer'} und nennt ${h.num(x.s.kofferraum ?? 0)} statt ${h.num(x.t.kofferraum ?? 0)} Liter Kofferraum. <!--ex-->Bei ${h.num(x.ex.km)} km im Jahr und ${h.num(x.ex.zuhause)} % Laden zu Hause kostet der Strom rund ${h.eur(x.jahr(x.s))} im Spring und ${h.eur(x.jahr(x.t))} im Twingo.<!--/ex--> Wer nur auf den Preis schaut, nimmt den ${h.name(x.preisDiff >= 0 ? x.s : x.t)}; wer Wert auf Form und Marke legt, zahlt für den anderen den Unterschied.`; },
    faqs: (h, ms) => { const x = z(h, ms); return [
      { q: 'Haben Dacia Spring und Renault Twingo denselben Akku?', a: x.gleicheTechnik ? `Nach den Datenblättern ja: Beide fahren mit ${h.num(x.s.akku ?? 0, 1)} kWh nutzbarer Kapazität und ${h.num(x.s.kw ?? 0)} kW Leistung. Auch das Laden ist gleich geregelt, mit ${h.num(x.s.ac_kw ?? 0, 1)} kW Wechselstrom serienmäßig und Gleichstrom bis ${h.num(x.s.dc_option_kw ?? 0)} kW nur gegen Aufpreis. Beim Twingo gibt es laut Renault nur diese eine Batterie.` : `Nicht ganz: Der Spring hat ${h.num(x.s.akku ?? 0, 1)} kWh, der Twingo ${h.num(x.t.akku ?? 0, 1)} kWh nutzbar. Die Einzelheiten zum Laden stehen in der Tabelle oben auf dieser Seite.` },
      { q: 'Ist der Kofferraum im Dacia Spring größer als im Twingo?', a: `Auf dem Papier ja: Dacia nennt ${h.num(x.s.kofferraum ?? 0)} Liter, Renault für den Twingo ${h.num(x.t.kofferraum ?? 0)} Liter. Die Zahlen sind aber unterschiedlich gemessen. Dacia misst ohne Kofferraumabdeckung, nach VDA-Norm ist es deutlich weniger. Renault gibt den VDA-Wert mit vorgeschobener Rückbank an, die sich verschieben lässt. Am Ende hilft nur ein Blick mit dem eigenen Gepäck im Autohaus.` },
      { q: 'Welche Reichweite hat der Renault Twingo E-Tech im Vergleich zum Spring?', a: `Renault nennt in den technischen Daten ${h.num(x.t.wltp)} km nach WLTP, auf der Modellseite und der Ladeseite aber etwas höhere Werte, der ADAC wieder andere. Wir übernehmen den Wert der technischen Daten. Der Spring kommt laut Dacia auf ${h.num(x.s.wltp)} km. Bei Kurzstrecken im Frost bleiben rechnerisch rund ${h.num(frostKm(x.t))} und ${h.num(frostKm(x.s))} km.` },
    ]; },
    body: (h, ms) => { const x = z(h, ms); return `
<h2>Gleicher Antrieb, zwei Marken</h2>
<p>Auf dem Datenblatt wirken die beiden wie Geschwister. ${x.gleicheTechnik ? 'Akku, Motorleistung und Ladetechnik stimmen laut Datenblatt überein.' : 'Bei Akku und Ladetechnik gibt es trotzdem Unterschiede.'} Der neue Spring steht laut Dacia auf der neuesten Plattform von Renault, der Twingo ist laut Renault ein neues Modell, das in diesem Jahr in zwei Ausstattungen bestellbar ist. Wer zwischen beiden wählt, entscheidet über Form, Maße und Ausstattung, nicht über die Technik.</p>
<h2>Dacia Spring vs Twingo: was die Literangaben verschweigen</h2>
<p>Beim Kofferraum liegt der Spring rechnerisch ${h.num(Math.abs(x.literDiff))} Liter ${x.literDiff >= 0 ? 'vorn' : 'hinten'}. Das sagt wenig, weil beide Hersteller unterschiedlich messen. Dacia nennt den Raum ohne Abdeckung und gibt nach VDA-Norm einen viel kleineren Wert an; Renault misst nach VDA, aber mit nach vorn geschobener Rückbank. Für den Wocheneinkauf reichen beide, für den Kinderwagen sollten Sie vorher probieren.</p>
<p>Die Länge ist eindeutiger. Der Twingo misst ${h.num((x.t.laenge ?? 0) / 1000, 2)} m, der Spring ${h.num((x.s.laenge ?? 0) / 1000, 2)} m. ${Math.abs(x.laengeCm) < 10 ? 'Beim Einparken macht dieser Unterschied kaum etwas aus.' : `${h.num(Math.abs(x.laengeCm))} cm können in einer engen Parklücke den Ausschlag geben.`}</p>
<h2>Welche Reichweite stimmt?</h2>
<p>Beim Twingo gibt es mehrere Zahlen. Die technischen Daten von Renault nennen ${h.num(x.t.wltp)} km, andere Seiten des Herstellers und der ADAC etwas mehr. Für die Ausstattung ${x.t.max_version} stehen ${h.num(x.t.max_wltp ?? 0)} km in unserer Liste. Beim Spring gibt Dacia auf den Versionsseiten ${h.num(x.s.wltp)} km an. Praktisch ist der Unterschied klein: Auf kurzen Wegen bei Frost bleiben nach den ${h.src('adacWinter', 'ADAC-Winterwerten')} rund ${h.num(frostKm(x.s))} km beim Spring und ${h.num(frostKm(x.t))} km beim Twingo.</p>
<h2>Laden ohne Schnelllader</h2>
<p>Ab Werk laden beide nur mit Wechselstrom und ${h.num(x.s.ac_kw ?? 0, 1)} kW. Eine Wallbox oder eine öffentliche Säule in der Nähe der Wohnung ist deshalb wichtiger als bei größeren Autos. Ein leerer Akku ist an der Wallbox rechnerisch nach gut ${h.num(Math.ceil((x.s.akku ?? 0) / (x.s.ac_kw ?? 1)))} Stunden wieder voll, wer abends ansteckt, fährt morgens mit vollem Akku los. Wer keine eigene Lademöglichkeit hat, sollte vor dem Kauf prüfen, wie oft die nächste Säule frei ist. Wer an der Autobahn nachladen will, braucht das optionale Paket mit Gleichstromladen bis ${h.num(x.s.dc_option_kw ?? 0)} kW. Bei den Stromkosten liegen beide gleichauf: Bei ${h.num(h.M.KM_STANDARD)} km im Jahr und mildem Wetter rechnen wir mit rund ${h.eur(stromMild(x.s) ?? 0)} für den Spring und ${h.eur(stromMild(x.t) ?? 0)} für den Twingo.</p>
<h2>Was der Twingo mehr kostet</h2>
<p>Zwischen den Einstiegsversionen liegen ${h.eur(Math.abs(x.preisDiff))}. Beide Hersteller werben mit einem Preis nach Abzug der staatlichen Prämie; wie hoch sie für Ihren Haushalt ausfällt, zeigt der ${h.a('praemie-rechner', 'Prämienrechner')}. Bei den Neuzulassungen liegt der Spring mit ${h.num(x.s.kba)} Autos vor dem Twingo mit ${h.num(x.t.kba)}. Wer etwas mehr Reichweite und Schnellladen ab Werk will, findet die nächste Stufe im ${h.a('renault-5-vs-dacia-spring', 'Vergleich Renault 5 vs Dacia Spring')} oder in der Übersicht ${h.a('elektroauto-kleinwagen', 'Elektro-Kleinwagen')}.</p>`; },
  },
});
