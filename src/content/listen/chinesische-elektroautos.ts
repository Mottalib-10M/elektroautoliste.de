import { defineDe } from '../../lib/guide-types';
import type { Helpers } from '../../lib/guide-types';
import type { Modell } from '../../lib/engine/params';
import { MODELLE } from '../../lib/engine/ea';
import { winterKm } from '../../lib/vergleich';
import { garantie } from '../../lib/duo';
/** Marken mit Sitz oder Eigentümer in China und Entwicklung dort ; Volvo, Polestar und Smart (Geely) stehen nur im Text. */
const MARKEN = ['BYD', 'MG', 'Leapmotor', 'XPeng'];
const c = (h: Helpers, ms: Modell[]) => {
  const billig = [...ms].sort((a, b) => a.preis - b.preis), weit = [...ms].sort((a, b) => b.wltp - a.wltp), flott = ms.filter((m) => m.dc_min).sort((a, b) => a.dc_min! - b.dc_min!);
  const alle = h.M.MODELLE.reduce((s, m) => s + m.kba, 0), summe = ms.reduce((s, m) => s + m.kba, 0);
  const jeMarke = MARKEN.map((mk) => { const x = ms.filter((m) => m.marke === mk); return { mk, x, kba: x.reduce((s, m) => s + m.kba, 0), ab: Math.min(...x.map((m) => m.preis)) }; }).sort((a, b) => b.kba - a.kba);
  return { billig, weit, flott, summe, anteil: (summe / alle) * 100, jeMarke, meist: [...ms].sort((a, b) => b.kba - a.kba), bis30: billig.filter((m) => m.preis <= 30000) };
};
const namen = (h: Helpers, xs: Modell[]) => xs.map((m) => h.a(m.id, h.name(m))).join(', ').replace(/, ([^,]*)$/, ' und $1');
export default defineDe({
  id: 'chinesische-elektroautos', kind: 'liste', sortiere: 'preis', modelle: MODELLE.filter((m) => MARKEN.includes(m.marke)).map((m) => m.id),
  related: ['byd-elektroautos', 'leapmotor-elektroautos', 'mg-elektroautos', 'leapmotor-b10-vs-skoda-elroq', 'tesla-model-y-vs-xpeng-g6'], sources: ['kba', 'adacWinter'],
  de: {
    title: 'Chinesische Elektroautos 2026: Marken, Modelle und Preise',
    description: 'Chinesische Elektroautos 2026 in Deutschland: alle Modelle von BYD, MG, Leapmotor und XPeng mit Listenpreis, Reichweite, Ladezeit, Garantie und Zulassungen.',
    h1: 'Chinesische Elektroautos in Deutschland: Marken und Preise',
    intro: 'Chinesische Elektroautos gibt es hier inzwischen vom Kleinwagen bis zum großen SUV. Die Liste zeigt jedes Modell mit deutschem Preis und belegten Daten.',
    nav: 'Chinesische Elektroautos', card: 'Alle Modelle von BYD, MG, Leapmotor und XPeng mit Preis, Reichweite und Garantie.',
    resume: (h, ms) => { const x = c(h, ms); return `Chinesische Elektroautos sind 2026 in Deutschland keine Randerscheinung mehr. ${h.num(ms.length)} der ${h.num(h.M.MODELLE.length)} Modelle unserer Liste kommen von BYD, MG, Leapmotor oder XPeng; zusammen stehen sie für ${h.num(x.summe)} Neuzulassungen von Januar bis ${h.M.KBA.bis_text.de}, rund ${h.pct(x.anteil)} aller Zulassungen in der Liste. Am häufigsten ist der ${h.name(x.meist[0])}. Am wenigsten kostet ebenfalls der ${h.name(x.billig[0])} mit ${h.eur(x.billig[0].preis)}, am weitesten fährt der ${h.name(x.weit[0])} mit ${h.num(x.weit[0].wltp)} km nach WLTP. Billig ist nur ein Teil der Geschichte: Manche SUV aus China kosten mehr als ein Tesla Model Y. Ihre Stärken liegen beim Schnellladen, bei der Serienausstattung und bei langen Garantien. Gegen sie sprechen oft ein höherer Verbrauch, ein dünneres Werkstattnetz und ein ungewisser Wiederverkaufswert. Wer klug auswählt, fährt günstig; wer nur auf den Namen schaut, zahlt manchmal drauf.`; },
    faqs: (h, ms) => { const x = c(h, ms); return [
      { q: 'Welche chinesischen Elektroautos kosten unter 30.000 Euro?', a: `In unserer Liste ${x.bis30.map((m) => `der ${h.name(m)} ab ${h.eur(m.preis)}`).join(', ').replace(/, ([^,]*)$/, ' und $1')}. Das sind Listenpreise ohne Prämie und ohne Rabatt. Alle drei haben den Schnellladeanschluss in der Grundversion dabei. Der nächste größere Wagen, der Leapmotor B10, beginnt bei ${h.eur(h.m('leapmotor-b10').preis)}.` },
      { q: 'Bekommen chinesische Elektroautos die E-Auto-Prämie?', a: `Die Förderrichtlinie vom Mai 2026 richtet sich nach Haushaltseinkommen, Kindern, Neuwagen und Antrieb. Eine Bedingung zum Herstellungsland haben wir in den Fördervoraussetzungen des BAFA nicht gefunden. Maßgeblich ist, dass genau Ihr Modell als förderfähig geführt wird; sehen Sie vor der Bestellung auf der Website des BAFA nach.` },
      { q: 'Welches chinesische Elektroauto lädt am schnellsten?', a: `Laut ADAC-Autokatalog der ${h.name(x.flott[0])}: ${h.num(x.flott[0].dc_min!)} Minuten von 10 auf 80 % bei bis zu ${h.num(x.flott[0].dc_kw!)} kW. Dicht dahinter liegen ${h.name(x.flott[1])} und ${h.name(x.flott[2])} mit je ${h.num(x.flott[1].dc_min!)} Minuten. Solche Zeiten schaffen Sie nur an sehr starken Säulen und mit warmem Akku.` },
    ]; },
    body: (h, ms) => { const x = c(h, ms); return `
<h2>Die vier Marken im Überblick</h2>
${h.table(['Marke', 'Modelle in der Liste', 'Preise ab', 'Garantie auf das Auto', 'Neuzulassungen 2026'], x.jeMarke.map((j) => [({ BYD: h.a('byd-elektroautos', 'BYD'), MG: h.a('mg-elektroautos', 'MG'), Leapmotor: h.a('leapmotor-elektroautos', 'Leapmotor') } as Record<string, string>)[j.mk] ?? j.mk, j.x.map((m) => m.name).join(', '), h.eur(j.ab), garantie(j.x[j.x.length - 1], h), h.num(j.kba)]), 'Marken aus China, Garantie eines Modells je Marke laut ADAC-Autokatalog')}
<p>BYD deckt die größte Spanne ab. Leapmotor ist klein, verkauft aber über das Netz von Stellantis. MG trägt einen englischen Namen und gehört zu SAIC. XPeng baut größere Autos mit 800-Volt-Technik und richtet sich an Käufer, die sonst zu Tesla gehen, siehe ${h.a('tesla-model-y-vs-xpeng-g6', 'Model Y gegen G6')}.</p>
<h2>Wo chinesische Elektroautos wirklich billiger sind</h2>
<p>Am unteren Ende ist der Vorteil deutlich. ${namen(h, x.bis30)} bieten für ihr Geld mehr Akku oder mehr Platz als die meisten Europäer. In der Mitte hält der Leapmotor B10 den Abstand, im direkten Duell kostet er ${h.eur(h.m('skoda-elroq').preis - h.m('leapmotor-b10').preis)} weniger als der Elroq, siehe ${h.a('leapmotor-b10-vs-skoda-elroq', 'B10 gegen Elroq')}. Oben verschwindet der Vorteil. Ein ${h.name(h.m('byd-sealion-7'))} kostet mit ${h.eur(h.m('byd-sealion-7').preis)} so viel wie gut ausgestattete Konkurrenten aus Europa.</p>
<h2>Verbrauch und Winter</h2>
<p>Der Median des WLTP-Verbrauchs liegt bei den chinesischen Modellen bei ${h.num(h.M.mediaan(ms.filter((m) => m.verbrauch).map((m) => m.verbrauch!)), 1)} kWh je 100 km, in der ganzen Liste bei ${h.num(h.M.mediaan(h.M.MODELLE.filter((m) => m.verbrauch).map((m) => m.verbrauch!)), 1)} kWh. Das klingt nach wenig, summiert sich aber über die Jahre. Im Winter um 0 °C kommt der ${h.name(x.weit[0])} rechnerisch noch rund ${h.num(winterKm(x.weit[0]))} km weit, der ${h.name(x.weit[x.weit.length - 1])} etwa ${h.num(winterKm(x.weit[x.weit.length - 1]))} km.</p>
<h2>Vier Fragen vor der Unterschrift</h2>
<p>Erstens: Wie weit ist der nächste Servicebetrieb entfernt, und wie lange dauert ein Termin? Zweitens: Was kostet die Versicherung? Seltene Autos werden manchmal höher eingestuft, holen Sie ein Angebot ein. Drittens: Gibt es Updates und Bedienung auf Deutsch? Viertens: Was passiert beim Verkauf? Weil niemand die Preise in drei Jahren kennt, ist ${h.a('elektroauto-leasing', 'Leasing')} für unbekannte Marken oft die ruhigere Lösung.</p>
<h2>Wer noch zu China gehört</h2>
<p>Volvo, Polestar und Smart gehören ganz oder teilweise zum Geely-Konzern, treten in Europa aber als eigene Marken auf; deshalb stehen sie nicht in dieser Liste. Umgekehrt lassen auch westliche Hersteller in China bauen. Marken mit sehr wenigen Zulassungen, zum Beispiel Zeekr oder Lynk & Co, führen wir noch nicht. Den kleinen BYD und den großen MG vergleicht ${h.a('byd-dolphin-surf-vs-mg4-urban', 'Dolphin Surf gegen MG4 Urban')}.</p>`; },
  },
});
