import { defineDe } from '../../lib/guide-types';
import type { Helpers } from '../../lib/guide-types';
import type { Modell } from '../../lib/engine/params';
import { winterKm } from '../../lib/vergleich';

const t = (h: Helpers, [y, l]: Modell[]) => {
  const ex = h.P.exemple.valeurs;
  const jahr = (m: Modell, km: number) => h.M.stromJahr(m.verbrauch ?? 0, km, 'mild', ex.zuhause);
  const sparsam = (y.verbrauch ?? 99) <= (l.verbrauch ?? 99) ? y : l, durstig = sparsam === y ? l : y;
  const guenstig = y.preis <= l.preis ? y : l, teuer = guenstig === y ? l : y;
  const weit = y.wltp >= l.wltp ? y : l, kurz = weit === y ? l : y;
  const gleicherAkku = y.akku === l.akku;
  const mehrVerbrauchPct = durstig.verbrauch && sparsam.verbrauch ? (durstig.verbrauch / sparsam.verbrauch - 1) * 100 : 0;
  return { y, l, ex, jahr, sparsam, durstig, guenstig, teuer, weit, kurz, gleicherAkku, mehrVerbrauchPct };
};

export default defineDe({
  id: 'tesla-model-y-vs-tesla-model-3', kind: 'vergleich', modelle: ['tesla-model-y', 'tesla-model-3'],
  related: ['tesla-model-y', 'tesla-model-3', 'tesla-model-3-vs-vw-id7', 'elektroauto-reichweite'],
  sources: ['kba', 'adacWinter', 'bdew', 'adacLaden'],
  de: {
    title: 'Model Y vs Model 3 2026: SUV oder Limousine von Tesla?',
    description: 'Model Y vs Model 3 2026: gleicher Akku, anderer Verbrauch. Preis, Reichweite im Winter, Stromkosten für Pendler, Kofferraum und Premium-Versionen im Vergleich.',
    h1: 'Model Y vs Model 3: der hohe oder der flache Tesla?',
    intro: 'Beide Teslas teilen sich Akku und Ladetechnik. Wer im Vergleich Model Y vs Model 3 entscheidet, wählt deshalb vor allem zwischen Sitzhöhe und Platz auf der einen und Effizienz auf der anderen Seite.',
    nav: 'Model Y vs Model 3',
    card: 'Tesla Model Y oder Model 3: gleicher Akku, aber anderer Verbrauch, Preis und Kofferraum.',
    resume: (h, ms) => { const x = t(h, ms); return `Im Vergleich Model Y vs Model 3 ist das ${h.name(x.guenstig)} mit ${h.eur(x.guenstig.preis)} der günstigere Tesla, das ${h.name(x.teuer)} kostet ${h.eur(x.teuer.preis - x.guenstig.preis)} mehr. ${x.gleicherAkku ? `Beide fahren in der Standard-Version mit ${h.num(x.y.akku ?? 0)} kWh nutzbarem Akku und laden mit bis zu ${h.num(x.y.dc_kw ?? 0)} kW,` : `Die Akkus unterscheiden sich mit ${h.num(x.y.akku ?? 0)} und ${h.num(x.l.akku ?? 0)} kWh,`} doch das ${h.name(x.sparsam)} braucht nach WLTP nur ${h.num(x.sparsam.verbrauch ?? 0, 1)} kWh je 100 km, das ${h.name(x.durstig)} ${h.num(x.durstig.verbrauch ?? 0, 1)} kWh. Daraus ergeben sich ${h.num(x.weit.wltp)} km Normreichweite für das ${h.name(x.weit)} und ${h.num(x.kurz.wltp)} km für das ${h.name(x.kurz)}. Im Gegenzug bietet das Model Y ${h.num(x.y.kofferraum ?? 0)} Liter Kofferraum, das Model 3 ${h.num(x.l.kofferraum ?? 0)} Liter. <!--ex-->Bei ${h.num(x.ex.km)} km im Jahr und ${h.num(x.ex.zuhause)} % Laden zu Hause kostet der Strom im Model 3 rund ${h.eur(x.jahr(x.l, x.ex.km))}, im Model Y rund ${h.eur(x.jahr(x.y, x.ex.km))}.<!--/ex--> Bei den Neuzulassungen liegt das Model Y mit ${h.num(x.y.kba)} Autos weit vor dem Model 3 mit ${h.num(x.l.kba)}.`; },
    faqs: (h, ms) => { const x = t(h, ms); return [
      { q: 'Ist das Tesla Model 3 sparsamer als das Model Y?', a: `${x.sparsam === x.l ? 'Ja' : 'Nein'}, nach WLTP braucht das ${h.name(x.sparsam)} ${h.num(x.sparsam.verbrauch ?? 0, 1)} kWh je 100 km, das ${h.name(x.durstig)} ${h.num(x.durstig.verbrauch ?? 0, 1)} kWh, rund ${h.num(x.mehrVerbrauchPct)} % mehr. Bei ${h.num(x.ex.km)} km im Jahr und überwiegend Laden zu Hause sind das etwa ${h.eur(Math.abs(x.jahr(x.y, x.ex.km) - x.jahr(x.l, x.ex.km)))} Unterschied bei den Stromkosten. Bei mehr Kilometern im Jahr wächst der Abstand im selben Verhältnis.` },
      { q: 'Haben Tesla Model 3 und Model Y den gleichen Akku?', a: x.gleicherAkku ? `In den Standard-Versionen ja: Beide haben laut ADAC ${h.num(x.y.akku ?? 0)} kWh nutzbar, laden an der Schnellladesäule mit bis zu ${h.num(x.y.dc_kw ?? 0)} kW und brauchen von 10 auf 80 % etwa ${h.num(x.y.dc_min ?? 0)} Minuten. Beim Model Y ist es laut ADAC ein LFP-Akku. Weil das Model 3 weniger verbraucht, holt es in derselben Ladezeit mehr Kilometer zurück.` : `Nein, das Model Y hat ${h.num(x.y.akku ?? 0)} kWh, das Model 3 ${h.num(x.l.akku ?? 0)} kWh nutzbar. Laden lassen sich beide mit bis zu ${h.num(x.y.dc_kw ?? 0)} und ${h.num(x.l.dc_kw ?? 0)} kW an der Schnellladesäule.` },
      { q: 'Welcher Tesla fährt in der Premium-Version am weitesten, Model 3 oder Model Y?', a: `Das ${x.l.max_version} schafft laut ADAC ${h.num(x.l.max_wltp ?? 0)} km nach WLTP und kostet ${h.eur(x.l.max_preis ?? 0)}. Das weiteste Model Y in unserer Liste ist das ${x.y.max_version} mit ${h.num(x.y.max_wltp ?? 0)} km für ${h.eur(x.y.max_preis ?? 0)}. Die Limousine kommt also ${h.num(Math.abs((x.l.max_wltp ?? 0) - (x.y.max_wltp ?? 0)))} km ${(x.l.max_wltp ?? 0) >= (x.y.max_wltp ?? 0) ? 'weiter' : 'weniger weit'} und ist dabei günstiger.` },
    ]; },
    body: (h, ms) => { const x = t(h, ms); return `
<h2>Dieselbe Batterie, verschiedene Kilometer</h2>
<p>Auf dem Papier ist der Unterschied zwischen den beiden Standard-Versionen klein: ${x.gleicherAkku ? `gleiche Akkugröße, gleiche Ladeleistung, beide mit Hinterradantrieb.` : `ähnliche Akkus und Hinterradantrieb.`} Der Abstand entsteht durch den Verbrauch: Das ${h.name(x.weit)} kommt mit einer Ladung ${h.num(x.weit.wltp - x.kurz.wltp)} km weiter, weil es je 100 km ${h.num((x.durstig.verbrauch ?? 0) - (x.sparsam.verbrauch ?? 0), 1)} kWh weniger braucht. Im Winter um 0 °C bleiben rechnerisch rund ${h.num(winterKm(x.l))} km beim Model 3 und ${h.num(winterKm(x.y))} km beim Model Y.</p>
<h2>Model Y vs Model 3 für Pendler und Vielfahrer</h2>
<p>Wer viel fährt, spürt den Verbrauch auf der Stromrechnung. Rechnen wir mit ${h.num(x.ex.zuhause)} % Laden zu Hause zum ${h.src('bdew', 'BDEW-Haushaltspreis')} und dem Rest an öffentlichen Säulen, ergibt sich folgendes Bild: Bei ${h.num(x.ex.km)} km im Jahr liegen die beiden ${h.eur(Math.abs(x.jahr(x.y, x.ex.km) - x.jahr(x.l, x.ex.km)))} auseinander, bei der doppelten Fahrleistung schon ${h.eur(Math.abs(x.jahr(x.y, 2 * x.ex.km) - x.jahr(x.l, 2 * x.ex.km)))}. ${x.sparsam === x.guenstig ? `Zum niedrigeren Kaufpreis kommt beim ${h.name(x.sparsam)} also eine laufende Ersparnis, die mit jedem Jahr wächst.` : `Über mehrere Jahre holt das ${h.name(x.sparsam)} so einen Teil seines höheren Kaufpreises wieder herein.`}</p>
<p>Auf der Autobahn hilft die Effizienz auch beim Laden. In ${h.num(x.l.dc_min ?? 0)} Minuten von 10 auf 80 % fließen bei beiden dieselben Kilowattstunden in den Akku, das Model 3 macht daraus bei mildem Wetter aber rund ${h.num(((x.l.akku ?? 0) * 0.7 * 100) / (x.l.verbrauch ?? 1))} km, das Model Y rund ${h.num(((x.y.akku ?? 0) * 0.7 * 100) / (x.y.verbrauch ?? 1))} km.</p>
<h2>Platz: wo das SUV seinen Aufpreis rechtfertigt</h2>
<p>Das Model Y ist ${h.num(((x.y.laenge ?? 0) - (x.l.laenge ?? 0)) / 10)} cm länger und bietet laut ADAC ${h.num((x.y.kofferraum ?? 0) - (x.l.kofferraum ?? 0))} Liter mehr Kofferraum. Für Familien mit Kinderwagen und für Hundebesitzer ist das der eigentliche Grund für das SUV. Laut ADAC gibt es das Model Y außerdem als Siebensitzer in der Premium-Ausstattung, eine Option, die das Model 3 nicht hat. Wer dagegen allein oder zu zweit pendelt, bezahlt beim Model Y für Raum, der meistens leer bleibt.</p>
<h2>Was sich bei den Preisen getan hat</h2>
<p>Laut ADAC hat Tesla den Grundpreis des Model 3 im Dezember des Vorjahres deutlich gesenkt, seitdem steht die Standard-Version bei ${h.eur(x.l.preis)}. Das Model Y beginnt bei ${h.eur(x.y.preis)}. Bei den Premium-Versionen kehrt sich das Bild nicht um: Das ${x.l.max_version} mit ${h.num(x.l.max_wltp ?? 0)} km kostet ${h.eur(x.l.max_preis ?? 0)}, das ${x.y.max_version} ${h.eur(x.y.max_preis ?? 0)}. Die staatliche Prämie gilt für beide gleich, Ihren Betrag zeigt der ${h.a('praemie-rechner', 'Prämienrechner')}.</p>
<h2>Welcher Tesla öfter gekauft wird</h2>
<p>Das Model Y stand bis ${h.M.KBA.bis_text.de} mit ${h.num(x.y.kba)} Neuzulassungen auf Platz ${h.num(x.y.rang)} der Elektroautos in Deutschland, das Model 3 kam auf ${h.num(x.l.kba)} und steht auf Platz ${h.num(x.l.rang)}. ${x.y.kba > x.l.kba && x.guenstig === x.l && x.weit === x.l ? 'Die Mehrheit greift also zum SUV, obwohl die Limousine günstiger ist und weiter fährt. Der Platz ist vielen Käufern offenbar mehr wert als Effizienz.' : 'Die Zahlen zeigen, wie verschieden die Prioritäten der Käufer sind.'} Wer die Limousine gegen einen anderen Hersteller stellen will, findet den ${h.a('tesla-model-3-vs-vw-id7', 'Vergleich Model 3 vs ID.7')}.</p>`; },
  },
});
