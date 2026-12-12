import { defineDe } from '../../lib/guide-types';
import type { Helpers } from '../../lib/guide-types';
import type { Modell } from '../../lib/engine/params';
import { winterKm } from '../../lib/vergleich';

// Model-Y-Versionen laut ADAC-Katalog (Hinweis in modelle.json, gelesen am 2026-12-12) : Name, Preis, WLTP.
const MODEL_Y_STUFEN: Array<[string, number, number]> = [
  ['Premium Hinterradantrieb', 50990, 603],
  ['Premium Allrad', 53990, 622],
  ['Premium Allrad mit 7 Sitzen', 55490, 600],
  ['Performance Allrad', 62990, 580],
];

const y = (h: Helpers, ms: Modell[]) => {
  const [my, q6] = ms;
  const ex = h.P.exemple.valeurs;
  const jahr = (m: Modell) => h.M.stromJahr(m.verbrauch!, ex.km, 'mild', ex.zuhause);
  const je100 = (m: Modell) => h.eur(h.M.stromJe100(m.verbrauch!, h.P.preise.strom_haushalt_eur_kwh), 2);
  const unterQ6 = MODEL_Y_STUFEN.filter(([, p]) => p < q6.preis);
  return { my, q6, ex, jahr, je100, gap: q6.preis - my.preis, unterQ6 };
};

export default defineDe({
  id: 'tesla-model-y-vs-audi-q6', kind: 'vergleich', modelle: ['tesla-model-y', 'audi-q6'],
  related: ['tesla-model-y', 'audi-q6', 'tesla-model-y-vs-skoda-elroq', 'mercedes-glc-vs-audi-q6'],
  sources: ['kba', 'adacWinter', 'bdew', 'adacLaden'],
  de: {
    title: 'Model Y vs Q6 e-tron 2026: Preis, Platz, Reichweite, Laden',
    description: 'Model Y vs Q6 e-tron 2026: Tesla ab 39.990 €, Audi ab 63.500 €. Was der Audi für den Aufpreis bietet, welches Model Y gleich viel kostet, Kofferraum und Laden.',
    h1: 'Model Y vs Q6 e-tron: Bestseller gegen Premium-SUV',
    intro: 'Fast gleich lang, aber weit auseinander im Preis. Wir rechnen im Vergleich Model Y vs Q6 e-tron vor, was der Aufpreis bringt und welches Model Y Sie für dasselbe Geld bekämen.',
    nav: 'Model Y vs Q6 e-tron',
    card: 'Tesla Model Y gegen Audi Q6 e-tron: Preisabstand, Model-Y-Versionen zum Preis eines Q6, Kofferraum, Akku und Ladezeit.',
    resume: (h, ms) => { const x = y(h, ms); return `Im Vergleich Model Y vs Q6 e-tron kostet der Audi in der Basis ${h.eur(x.gap)} mehr: Das ${h.name(x.my)} beginnt als ${x.my.version} bei ${h.eur(x.my.preis)}, der ${h.name(x.q6)} als ${x.q6.version} bei ${h.eur(x.q6.preis)}. Bei der Länge trennen sie nur ${h.num(Math.abs(x.my.laenge! - x.q6.laenge!) / 10)} cm. Der Audi bietet für den Aufpreis den größeren Akku mit ${h.num(x.q6.akku!, 1)} statt ${h.num(x.my.akku!)} kWh nutzbar, ${x.q6.wltp > x.my.wltp ? `${h.num(x.q6.wltp - x.my.wltp)} km mehr WLTP-Reichweite` : 'aber keine höhere WLTP-Reichweite'} und einen Ladestopp von ${h.num(x.q6.dc_min!)} statt ${h.num(x.my.dc_min!)} Minuten. Das Tesla hat mit ${h.num(x.my.kofferraum!)} Litern ${x.my.kofferraum! > x.q6.kofferraum! ? 'deutlich mehr' : 'nicht mehr'} Kofferraum als der Audi mit ${h.num(x.q6.kofferraum!)} Litern und verbraucht nach WLTP weniger Strom. <!--ex-->Bei ${h.num(x.ex.km)} km im Jahr und ${h.num(x.ex.zuhause)} % Laden daheim sind das rund ${h.eur(x.jahr(x.my))} für das Model Y und ${h.eur(x.jahr(x.q6))} für den Q6.<!--/ex--> Das Model Y ist ${x.my.rang === 1 ? 'das meistzugelassene Elektroauto unserer Liste' : `auf Platz ${h.num(x.my.rang)} unserer Liste`}, mit ${h.num(x.my.kba)} Autos von Januar bis ${h.M.KBA.bis_text.de}, der Q6 mit ${h.num(x.q6.kba)}.`; },
    faqs: (h, ms) => { const x = y(h, ms); return [
      { q: 'Welches Tesla Model Y kostet so viel wie ein Audi Q6 e-tron?', a: `Zum Preis des Q6-Einstiegs von ${h.eur(x.q6.preis)} bekommen Sie bei Tesla laut ADAC-Katalog schon den ${MODEL_Y_STUFEN[3][0]} für ${h.eur(MODEL_Y_STUFEN[3][1])} mit ${h.num(MODEL_Y_STUFEN[3][2])} km WLTP. Mehr Reichweite bietet der Premium Allrad mit ${h.num(MODEL_Y_STUFEN[1][2])} km für ${h.eur(MODEL_Y_STUFEN[1][1])}. Beide liegen unter dem Preis des günstigsten Q6.` },
      { q: 'Hat das Tesla Model Y einen größeren Kofferraum als der Audi Q6 e-tron?', a: `Ja, laut den Herstellerangaben klar. Für das Model Y stehen ${h.num(x.my.kofferraum!)} Liter in den Daten, Audi für den Q6 ${h.num(x.q6.kofferraum!)} Liter im Heck und ${h.num(64)} Liter im vorderen Fach. Selbst zusammengerechnet fehlen dem Audi damit ${h.num(x.my.kofferraum! - x.q6.kofferraum! - 64)} Liter. Mit umgeklappter Rückbank gibt Audi für den Q6 ${h.num(1529)} Liter an.` },
      { q: 'Welchen Akku hat das Tesla Model Y in der Basisversion?', a: `Die Einstiegsversion des Model Y fährt laut ADAC mit einer Lithium-Eisenphosphat-Batterie, kurz LFP, mit ${h.num(64.5, 1)} kWh brutto und ${h.num(x.my.akku!)} kWh nutzbar, auf 400-Volt-Basis. Der Audi Q6 e-tron hat in der Basis ${h.num(83)} kWh brutto und ${h.num(x.q6.akku!, 1)} kWh nutzbar. Das Model Y lädt mit bis zu ${h.num(x.my.dc_kw!)} kW, der Q6 mit ${h.num(x.q6.dc_kw!)} kW.` },
    ]; },
    body: (h, ms) => { const x = y(h, ms); return `
<h2>Model Y vs Q6 e-tron: was ${h.eur(x.gap)} Aufpreis kaufen</h2>
<p>${h.pct(((x.q6.akku! - x.my.akku!) / x.my.akku!) * 100)} mehr nutzbarer Akku, ${h.num(x.q6.wltp - x.my.wltp)} km mehr Normreichweite und ${h.num(x.my.dc_min! - x.q6.dc_min!)} Minuten weniger an der Schnellladesäule: Das ist, was das Datenblatt des Audi für den Aufpreis zeigt. Der Q6 lädt mit bis zu ${h.num(x.q6.dc_kw!)} kW, das Model Y mit ${h.num(x.my.dc_kw!)} kW. Bei der Leistung liegt dagegen das Tesla vorn, ${h.num(x.my.kw!)} kW gegen ${h.num(x.q6.kw!)} kW, beide mit Hinterradantrieb. Je Kilometer WLTP-Reichweite zahlen Sie beim Model Y ${h.eur(h.M.euroJeKm(x.my), 2)}, beim Q6 ${h.eur(h.M.euroJeKm(x.q6), 2)}.</p>
<h2>Gleiches Geld, anderes Model Y</h2>
<p>Für Käufer, die ohnehin rund ${h.eur(x.q6.preis)} ausgeben wollen, ist der Vergleich der Einstiegsversionen schief. Tesla bietet unterhalb dieses Preises ${h.num(x.unterQ6.length)} weitere Model-Y-Versionen an: ${x.unterQ6.map(([n, p, km]) => `${n} für ${h.eur(p)} mit ${h.num(km)} km`).join(', ')}. Die Version mit der größten Reichweite, der Premium Allrad, kommt damit ${x.q6.wltp < MODEL_Y_STUFEN[1][2] ? `${h.num(MODEL_Y_STUFEN[1][2] - x.q6.wltp)} km weiter als der Q6-Einstieg und kostet ${h.eur(x.q6.preis - MODEL_Y_STUFEN[1][1])} weniger` : 'nicht weiter als der Q6-Einstieg'}. Audi verlangt für seine Version mit der größten Reichweite, den ${x.q6.max_version}, ${h.eur(x.q6.max_preis!)} bei ${h.num(x.q6.max_wltp!)} km. Den Siebensitzer führt der ADAC seit Februar 2026 als bestellbar.</p>
<h2>Platz im Heck und vorne</h2>
<p>Beim Kofferraum liegen die beiden weit auseinander: ${h.num(x.my.kofferraum!)} Liter im Model Y, ${h.num(x.q6.kofferraum!)} Liter im Q6. Audi ergänzt ein Fach unter der vorderen Haube mit ${h.num(64)} Litern. Wer regelmäßig mit Hund, Kinderwagen und Urlaubsgepäck fährt, hat im Tesla spürbar mehr Raum, obwohl das Auto mit ${h.num(x.my.laenge! / 1000, 2)} m kaum länger ist als der Audi mit ${h.num(x.q6.laenge! / 1000, 2)} m.</p>
<h2>Strom unterwegs und zu Hause</h2>
<p>Das Model Y braucht nach WLTP ${h.num(x.my.verbrauch!, 1)} kWh je 100 km, der Q6 ${h.num(x.q6.verbrauch!, 1)} kWh. Zum Haushaltsstrompreis nach ${h.src('bdew', 'BDEW')} kosten 100 km damit rund ${x.je100(x.my)} beim Tesla und ${x.je100(x.q6)} beim Audi. Der Ladestopp von 10 auf 80 % dauert beim Q6 ${h.num(x.q6.dc_min!)} und beim Model Y ${h.num(x.my.dc_min!)} Minuten, wobei der Audi in dieser Zeit mehr Energie nachlädt. Im Winter um 0 °C bleiben laut unserer Umrechnung rund ${h.num(winterKm(x.my))} km beim Model Y und ${h.num(winterKm(x.q6))} km beim Q6. Für Audi-Kunden gilt im ersten Jahr der Tarif „Audi charging pro“ ohne Grundgebühr; was öffentliches Laden sonst kostet, zeigt die ${h.src('adacLaden', 'ADAC-Übersicht der Ladetarife')}.</p>
<h2>Welches SUV zu wem passt</h2>
<p>Das Model Y ist das Auto für alle, die viel Platz und Reichweite zum niedrigsten Preis suchen. Der Q6 passt zu Käufern, die den größeren Akku und den kürzeren Ladestopp wollen und den Aufpreis dafür tragen. Ein Premium-SUV zum fast gleichen Preis wie den Q6 vergleichen wir unter ${h.a('mercedes-glc-vs-audi-q6', 'GLC gegen Q6 e-tron')}, das Model Y gegen den Skoda Elroq unter ${h.a('tesla-model-y-vs-skoda-elroq', 'Model Y gegen Elroq')}. Ob Ihr Haushalt eine Förderung bekommt, prüft der ${h.a('praemie-rechner', 'Prämienrechner')}.</p>`; },
  },
});
