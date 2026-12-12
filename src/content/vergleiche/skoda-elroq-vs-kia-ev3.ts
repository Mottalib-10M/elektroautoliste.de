import { defineDe } from '../../lib/guide-types';
import type { Helpers } from '../../lib/guide-types';
import type { Modell } from '../../lib/engine/params';
import { winterKm } from '../../lib/vergleich';

const k = (h: Helpers, ms: Modell[]) => {
  const [el, ev] = ms;
  const ex = h.P.exemple.valeurs;
  const jahr = (m: Modell) => h.M.stromJahr(m.verbrauch!, ex.km, 'mild', ex.zuhause);
  // Aufpreis und Mehrreichweite der Langstrecken-Version gegenüber dem Einstieg.
  const plus = (m: Modell) => ({ eur: m.max_preis! - m.preis, km: m.max_wltp! - m.wltp });
  return { el, ev, ex, jahr, plus, pe: plus(el), pk: plus(ev) };
};

export default defineDe({
  id: 'skoda-elroq-vs-kia-ev3', kind: 'vergleich', modelle: ['skoda-elroq', 'kia-ev3'],
  related: ['skoda-elroq', 'kia-ev3', 'tesla-model-y-vs-skoda-elroq', 'skoda-elroq-vs-skoda-enyaq'],
  sources: ['kba', 'adacWinter', 'bdew', 'enbw'],
  de: {
    title: 'Elroq vs EV3 2026: Preis, Reichweite, Akku und Laden',
    description: 'Elroq vs EV3 2026: Skoda ab 37.890 €, Kia ab 36.190 €. Welcher große Akku sich mehr lohnt, Ladezeit, Kofferraum, Länge und Reichweite im Winter im Vergleich.',
    h1: 'Elroq vs EV3: zwei kompakte Elektro-SUV im Duell',
    intro: 'Ähnlicher Preis, ähnlicher Akku, sehr verschiedene Zulassungszahlen. Wo im Vergleich Elroq vs EV3 der eigentliche Unterschied liegt, zeigen die Versionen mit großem Akku.',
    nav: 'Elroq vs EV3',
    card: 'Skoda Elroq gegen Kia EV3: Einstiegspreis, Aufpreis für den großen Akku, Felgen und Reichweite, Platz und Ladestopp.',
    resume: (h, ms) => { const x = k(h, ms); return `Im Vergleich Elroq vs EV3 ist der Kia in der Basis ${x.ev.preis < x.el.preis ? `${h.eur(x.el.preis - x.ev.preis)} günstiger` : 'nicht günstiger'}: ${h.name(x.ev)} ab ${h.eur(x.ev.preis)} gegen ${h.name(x.el)} ab ${h.eur(x.el.preis)}. Beide haben in der Einstiegsversion rund ${h.num(x.el.akku!)} kWh Akku, der Elroq kommt nach WLTP auf ${h.num(x.el.wltp)} km, der EV3 auf ${h.num(x.ev.wltp)} km; angetrieben werden beim Skoda die Hinterräder, beim Kia die Vorderräder. Deutlich wird der Abstand erst beim großen Akku: Für ${h.eur(x.pk.eur)} Aufpreis fährt der ${x.ev.max_version} ${h.num(x.ev.max_wltp!)} km weit, beim Skoda kostet der ${x.el.max_version} ${h.eur(x.pe.eur)} mehr als der Einstieg und schafft ${h.num(x.el.max_wltp!)} km. <!--ex-->Bei ${h.num(x.ex.km)} km im Jahr mit ${h.num(x.ex.zuhause)} % Heimladen kostet der Strom für den Elroq etwa ${h.eur(x.jahr(x.el))} und für den EV3 etwa ${h.eur(x.jahr(x.ev))}.<!--/ex--> Auf der Straße ist der Skoda viel häufiger: ${h.num(x.el.kba)} Neuzulassungen von Januar bis ${h.M.KBA.bis_text.de}, Platz ${h.num(x.el.rang)} in unserer Liste, gegen ${h.num(x.ev.kba)} beim Kia auf Platz ${h.num(x.ev.rang)}.`; },
    faqs: (h, ms) => { const x = k(h, ms); return [
      { q: 'Lohnt sich beim Kia EV3 der große Akku mit 81,4 kWh?', a: `Das hängt von Ihren Strecken ab. Der Aufpreis gegenüber der Version mit ${h.num(x.ev.akku!, 1)} kWh beträgt ${h.eur(x.pk.eur)}, dafür steigt die WLTP-Reichweite um ${h.num(x.pk.km)} km auf ${h.num(x.ev.max_wltp!)} km. Jeder zusätzliche Kilometer kostet damit ${h.eur(x.pk.eur / x.pk.km, 2)}. Beim Elroq zahlt man für den Schritt zum ${x.el.max_version} ${h.eur(x.pe.eur / x.pe.km, 2)} je zusätzlichem Kilometer.` },
      { q: 'Verliert der Kia EV3 mit 19-Zoll-Felgen Reichweite?', a: `Ja, laut Kia spürbar. Mit dem kleinen Akku sinkt die WLTP-Reichweite von ${h.num(x.ev.wltp)} km auf 17-Zoll-Rädern auf ${h.num(414)} km mit 19 Zoll, mit dem großen Akku von ${h.num(x.ev.max_wltp!)} auf ${h.num(563)} km. Wer auf die Reichweite achtet, bleibt bei den kleineren Felgen. Unsere Tabelle nennt den Wert mit 17 Zoll.` },
      { q: 'Hat der Skoda Elroq Heckantrieb und der Kia EV3 Frontantrieb?', a: `In der Einstiegsversion ja. Der ${x.el.version} treibt laut Skoda die Hinterräder an und leistet ${h.num(x.el.kw!)} kW, der EV3 mit ${h.num(x.ev.kw!)} kW die Vorderräder. Allrad gibt es bei beiden nur gegen deutlichen Aufpreis: beim Elroq 85x ab ${h.eur(49190)}, beim EV3 mit ${h.num(81.4, 1)} kWh und ${h.num(195)} kW ab ${h.eur(47080)}.` },
    ]; },
    body: (h, ms) => { const x = k(h, ms); return `
<h2>Der große Akku entscheidet</h2>
<p>Wer nur auf die Basismodelle schaut, sieht zwei sehr ähnliche Autos. Der Unterschied liegt eine Stufe höher. Kia verlangt für die Batterie mit ${h.num(81.4, 1)} kWh ${h.eur(x.pk.eur)} mehr und gibt dafür ${h.num(x.pk.km)} km zusätzliche Normreichweite. Skoda nimmt für den Sprung vom Elroq 60 zum Elroq 85 ${h.eur(x.pe.eur)} mehr und legt ${h.num(x.pe.km)} km drauf. Am Ende steht der EV3 mit großem Akku bei ${h.eur(x.ev.max_preis!)} und ${h.num(x.ev.max_wltp!)} km, der Elroq 85 bei ${h.eur(x.el.max_preis!)} und ${h.num(x.el.max_wltp!)} km. ${x.ev.max_preis! < x.el.max_preis! && x.ev.max_wltp! > x.el.max_wltp! ? `Der Kia ist damit ${h.eur(x.el.max_preis! - x.ev.max_preis!)} günstiger und kommt trotzdem ${h.num(x.ev.max_wltp! - x.el.max_wltp!)} km weiter.` : ''}</p>
<p>Die Ausstattung unterscheidet sich: Der Elroq 85 ist eine Selection-Version, der EV3 bleibt in der Linie Air. Kias Preisliste für das Modelljahr 2027 trägt den Stand 1. Oktober 2026.</p>
<h2>Elroq vs EV3 im Alltag: Länge gegen Kofferraum</h2>
<p>Der EV3 ist mit ${h.num(x.ev.laenge! / 1000, 2)} m ${h.num((x.el.laenge! - x.ev.laenge!) / 10)} cm kürzer als der Elroq mit ${h.num(x.el.laenge! / 1000, 2)} m. Beim Kofferraum schrumpft der Abstand auf ${h.num(Math.abs(x.el.kofferraum! - x.ev.kofferraum!))} Liter: ${h.num(x.el.kofferraum!)} Liter beim Skoda, ${h.num(x.ev.kofferraum!)} Liter beim Kia. Für die Parklücke in der Innenstadt hat also der Kia einen Vorteil, ohne dass beim Einkauf viel Platz verloren geht. Beide haben ${h.num(x.el.sitze!)} Sitze. Mit umgeklappter Rückbank nennt Skoda für den Elroq ${h.num(1580)} Liter.</p>
<h2>Ladestopp und Wallbox</h2>
<p>An der Schnellladesäule liegen beide Einstiegsversionen nah beieinander: Der Elroq nimmt bis zu ${h.num(x.el.dc_kw!)} kW auf und braucht ${h.num(x.el.dc_min!)} Minuten von 10 auf 80 %, der EV3 lädt mit ${h.num(x.ev.dc_kw!)} kW in ${h.num(x.ev.dc_min!)} Minuten. Beim großen Akku nennt Skoda für den Elroq 85 bis ${h.num(165)} kW und ${h.num(29)} Minuten. Zu Hause laden beide mit ${h.num(x.el.ac_kw!)} kW, Kia bietet für den EV3 optional 22 kW an. Wer ohne eigene Wallbox mit dem Ladetarif von ${h.src('enbw', 'EnBW')} lädt, zahlt ${h.eur(h.P.preise.enbw_s_eur_kwh, 2)} je kWh; 100 km kosten dann beim Elroq rund ${h.eur(h.M.stromJe100(x.el.verbrauch!, h.P.preise.enbw_s_eur_kwh), 2)}, beim EV3 rund ${h.eur(h.M.stromJe100(x.ev.verbrauch!, h.P.preise.enbw_s_eur_kwh), 2)}.</p>
<h2>Reichweite im Winter und Felgengröße</h2>
<p>Bei Temperaturen um 0 °C rechnen wir für den Elroq 60 mit rund ${h.num(winterKm(x.el))} km und für den EV3 mit kleinem Akku mit rund ${h.num(winterKm(x.ev))} km. Beim Kia hängt die Reichweite zusätzlich an der Felge: Mit 19 Zoll statt 17 Zoll gibt Kia ${h.num(x.ev.wltp - 414)} km weniger an. Auch der Elroq hat eine Spanne, Skoda nennt für den Elroq 60 Essence ${h.num(444)} bis ${h.num(x.el.wltp)} km. Wer im Winter regelmäßig lange Strecken fährt, landet bei beiden Marken eher bei der großen Batterie.</p>
<h2>Was die Zulassungszahlen sagen</h2>
<p>Mit ${h.num(x.el.kba)} Neuzulassungen ${x.el.rang === 2 ? `wurde unter den Modellen unserer Liste nur das ${h.name(h.M.MODELLE[0])} häufiger zugelassen als der Elroq` : `steht der Elroq auf Platz ${h.num(x.el.rang)} unserer Liste`}, der EV3 kommt auf ${h.num(x.ev.kba)}. Die Zahl zeigt, was andere kaufen, nicht, welches Auto zu Ihren Strecken passt. Wie sich der Elroq gegen den Bestseller schlägt, zeigt der Vergleich ${h.a('tesla-model-y-vs-skoda-elroq', 'Model Y gegen Elroq')}; die größere Alternative aus demselben Haus steht unter ${h.a('skoda-elroq-vs-skoda-enyaq', 'Elroq gegen Enyaq')}. Was nach einer Förderung bleibt, rechnet der ${h.a('praemie-rechner', 'Prämienrechner')} aus.</p>`; },
  },
});
