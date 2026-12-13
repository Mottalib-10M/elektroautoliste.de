import { defineDe } from '../../lib/guide-types';
import type { Helpers } from '../../lib/guide-types';
import type { Modell } from '../../lib/engine/params';
import { MODELLE } from '../../lib/engine/ea';
import { winterKm, stromMild } from '../../lib/vergleich';

const MIN_LITER = 450;
const f = (h: Helpers, ms: Modell[]) => {
  const M = h.M;
  const kof = (m: Modell) => m.kofferraum ?? 0;
  const gross = [...ms].sort((a, b) => kof(b) - kof(a));
  const billig = [...ms].sort((a, b) => a.preis - b.preis);
  const weit = [...ms].sort((a, b) => winterKm(b) - winterKm(a));
  const ohneSitz = ms.filter((m) => m.sitze === null), fuenf = ms.filter((m) => m.sitze === 5);
  const literJe1000 = (m: Modell) => kof(m) / (m.preis / 1000);
  const platzProEuro = [...ms].sort((a, b) => literJe1000(b) - literJe1000(a))[0];
  const mitDc = ms.filter((m) => m.dc_min !== null);
  const flott = [...mitDc].sort((a, b) => (a.dc_min as number) - (b.dc_min as number))[0];
  const suv = ms.filter((m) => m.segment === 'suv'), limo = ms.filter((m) => m.segment === 'limousine');
  const viersitzerRaus = M.MODELLE.filter((m) => kof(m) >= MIN_LITER && m.sitze === 4);
  return { M, gross, billig, weit, ohneSitz, fuenf, literJe1000, platzProEuro, mitDc, flott, suv, limo, viersitzerRaus, kof };
};
const namen = (h: Helpers, xs: Modell[]) => {
  const n = xs.map((m) => h.a(m.id, h.name(m)));
  return n.length > 1 ? `${n.slice(0, -1).join(', ')} und ${n[n.length - 1]}` : n.join('');
};

export default defineDe({
  id: 'familien-elektroauto', kind: 'liste', sortiere: 'kofferraum',
  modelle: MODELLE.filter((m) => (m.kofferraum ?? 0) >= MIN_LITER && m.sitze !== 4).map((m) => m.id),
  related: ['elektro-suv', 'tesla-model-y', 'skoda-elroq-vs-skoda-enyaq', 'vergleich-model-y-enyaq-ix1', 'elektroauto-reichweite'],
  sources: ['kba', 'adacWinter', 'adacLaden'],
  de: {
    title: 'Elektro-Familienauto 2026: Modelle mit viel Kofferraum',
    description: 'Elektro-Familienauto 2026: alle meistzugelassenen Modelle mit mindestens 450 Litern Kofferraum, sortiert nach Ladevolumen, mit Preis, Winterreichweite, Laden.',
    h1: 'Elektro-Familienauto: Modelle mit großem Kofferraum',
    intro: 'Ein Elektro-Familienauto muss Kinderwagen, Wocheneinkauf und Urlaubsgepäck schlucken. Diese Liste zeigt alle Modelle mit mindestens 450 Litern Kofferraum, die nicht auf vier Sitze beschränkt sind.',
    nav: 'Familienauto', card: 'Elektroautos mit mindestens 450 Litern Kofferraum: Preis, Platz, Winterreichweite und Ladezeit für Familien.',
    resume: (h, ms) => { const x = f(h, ms); const g = x.gross[0], b = x.billig[0]; return `Ein Elektro-Familienauto mit mindestens ${h.num(MIN_LITER)} Litern Kofferraum gibt es 2026 bei ${h.num(ms.length)} der ${h.num(x.M.MODELLE.length)} Elektroautos unserer Liste. Den größten Kofferraum hat der ${h.name(g)} mit ${h.num(x.kof(g))} Litern, ${h.num(x.kof(g) - x.kof(x.gross[1]))} Liter mehr als der Zweitplatzierte, der ${h.name(x.gross[1])}. Der günstigste Einstieg in diese Gruppe ist der ${h.name(b)} für ${h.eur(b.preis)} mit ${h.num(x.kof(b))} Litern; nach der Prämie eines Beispielhaushalts von ${h.eur(x.M.BEISPIEL_PRAEMIE)} wären es rechnerisch ${h.eur(x.M.nachPraemie(b.preis, x.M.BEISPIEL_PRAEMIE))}. Am meisten Kofferraum je ausgegebenem Euro bietet der ${h.name(x.platzProEuro)} mit ${h.num(x.literJe1000(x.platzProEuro), 1)} Litern je 1.000 € Listenpreis. Mindestens fünf Sitze nennen Hersteller oder ADAC für ${h.num(x.fuenf.length)} dieser Modelle; bei ${h.num(x.ohneSitz.length)} Modellen ist die Zahl der Sitzplätze in unseren Quellen nicht veröffentlicht. Im Winter um 0 °C kommt der ${h.name(x.weit[0])} mit rund ${h.num(winterKm(x.weit[0]))} km am weitesten, der ${h.name(x.weit[ms.length - 1])} als Schlusslicht der Gruppe mit rund ${h.num(winterKm(x.weit[ms.length - 1]))} km.`; },
    faqs: (h, ms) => { const x = f(h, ms); const g = x.gross[0]; return [
      { q: 'Welches Elektroauto hat 2026 den größten Kofferraum?', a: `Unter den Elektroautos unserer Liste liegt der ${h.name(g)} vorn: ${h.num(x.kof(g))} Liter ${g.marke === 'Tesla' ? 'laut ADAC' : 'nach Herstellerangabe'}, in der Einstiegsversion ${g.version} für ${h.eur(g.preis)}. Dahinter folgen der ${h.name(x.gross[1])} mit ${h.num(x.kof(x.gross[1]))} und der ${h.name(x.gross[2])} mit ${h.num(x.kof(x.gross[2]))} Litern. Die Hersteller messen nicht alle nach derselben Methode; kleine Unterschiede sind daher mit Vorsicht zu lesen.` },
      { q: 'Welches günstige Elektro-Familienauto hat fünf Sitze und viel Platz?', a: `Am günstigsten in unserer Auswahl ist der ${h.name(x.billig[0])} für ${h.eur(x.billig[0].preis)} mit ${h.num(x.kof(x.billig[0]))} Litern Kofferraum${x.billig[0].sitze === 5 ? ' und fünf Sitzen' : ''}. Danach kommen der ${h.name(x.billig[1])} für ${h.eur(x.billig[1].preis)} und der ${h.name(x.billig[2])} für ${h.eur(x.billig[2].preis)}. Das teuerste Modell der Auswahl, der ${h.name(x.billig[x.billig.length - 1])}, kostet ${h.eur(x.billig[x.billig.length - 1].preis)}.` },
      { q: 'Für welche Familien-Elektroautos ist die Sitzzahl nicht veröffentlicht?', a: x.ohneSitz.length ? `Für ${x.ohneSitz.map((m) => h.name(m)).join(', ').replace(/, ([^,]*)$/, ' und $1')} haben wir in den ausgewerteten Herstellerquellen keine Angabe zur Zahl der Sitzplätze gefunden. Wir führen sie trotzdem in der Liste, weil ihr Kofferraum groß genug ist und kein Hinweis auf eine Beschränkung auf vier Plätze vorliegt. Prüfen Sie die Sitzzahl vor der Bestellung in der Preisliste.` : `Für alle Modelle dieser Liste ist die Sitzzahl veröffentlicht. Prüfen Sie trotzdem in der Preisliste, ob die Einstiegsversion dieselbe Bestuhlung hat wie die teureren Ausstattungen.` },
    ]; },
    body: (h, ms) => { const x = f(h, ms); return `
<h2>Elektro-Familienauto: so ist die Liste entstanden</h2>
<p>Aufgenommen haben wir jedes Modell der Liste mit mindestens ${h.num(MIN_LITER)} Litern Kofferraum laut Hersteller oder ADAC, das nicht als Viersitzer zugelassen ist. ${x.viersitzerRaus.length ? `Ausgeschieden ist deshalb ${namen(h, x.viersitzerRaus)}, trotz ausreichend Platz im Heck.` : 'Kein Modell mit großem Kofferraum ist auf vier Sitze beschränkt.'} Für ${h.num(x.ohneSitz.length)} der aufgenommenen Modelle ist die Sitzzahl in unseren Quellen nicht veröffentlicht; sie bleiben in der Liste, weil nichts auf eine Beschränkung hindeutet. Unter den ${h.num(ms.length)} Modellen sind ${h.num(x.suv.length)} SUV und ${h.num(x.limo.length)} Limousinen.</p>
<h2>Platz fürs Geld</h2>
<p>Teilt man den Kofferraum durch den Listenpreis, liegen zwischen dem besten und dem schwächsten Modell große Unterschiede. Der ${h.name(x.platzProEuro)} bietet ${h.num(x.literJe1000(x.platzProEuro), 1)} Liter je 1.000 €, der ${h.name(x.billig[0])} als günstigster Einstieg ${h.num(x.literJe1000(x.billig[0]), 1)} Liter. Die beiden teuersten Modelle der Gruppe, ${namen(h, x.billig.slice(-2))}, kosten ${h.eur(x.billig[x.billig.length - 2].preis)} und ${h.eur(x.billig[x.billig.length - 1].preis)}${x.billig.slice(-2).every((m) => x.kof(m) < x.kof(x.gross[0])) ? `, bieten aber weniger Kofferraum als der ${h.name(x.gross[0])} für ${h.eur(x.gross[0].preis)}` : ''}. ${x.M.modellById('tesla-model-y') && ms.some((m) => m.id === 'tesla-model-y') ? 'Für sehr große Familien nennt der ADAC beim Tesla Model Y zusätzlich eine Siebensitzer-Version in der Premium-Allradausführung, die nicht der Einstiegsversion entspricht.' : ''}</p>
<h2>Urlaubsfahrt im Winter</h2>
<p>Mit Familie zählt die Reichweite zwischen zwei Pausen. Bei Temperaturen um 0 °C kommt der ${h.name(x.weit[0])} rechnerisch rund ${h.num(winterKm(x.weit[0]))} km weit, der ${h.name(x.weit[ms.length - 1])} rund ${h.num(winterKm(x.weit[ms.length - 1]))} km. ${x.flott ? `Am schnellsten wieder startklar ist der ${h.name(x.flott)}: etwa ${h.num(x.flott.dc_min as number)} Minuten von 10 auf 80 %, etwa die Dauer einer Essenspause.` : ''} Volle Beladung und Dachbox erhöhen den Verbrauch zusätzlich; die Werte hier gelten ohne Zuladung. Beim Strom liegen die Modelle dagegen nah beieinander: Bei ${h.num(x.M.KM_STANDARD)} km im Jahr, überwiegend zu Hause geladen, rechnen wir je nach Modell mit ${h.eur(Math.min(...ms.map((m) => stromMild(m) ?? Infinity)))} bis ${h.eur(Math.max(...ms.map((m) => stromMild(m) ?? 0)))} im Jahr. Wie sich Reichweite im Alltag rechnet, steht auf der Seite zur ${h.a('elektroauto-reichweite', 'Reichweite')}.</p>
<h2>Welches Familienauto für welche Familie</h2>
<p>Für eine Familie mit einem oder zwei kleinen Kindern reicht oft das günstigste Modell der Liste. Wer regelmäßig mit Hund, Fahrrädern oder Großeltern unterwegs ist, braucht die oberen Plätze nach Kofferraum. Direkte Vergleiche helfen bei der Wahl: ${h.a('skoda-elroq-vs-skoda-enyaq', 'Elroq gegen Enyaq')} zeigt, was ${h.num(x.kof(h.m('skoda-enyaq')) - x.kof(h.m('skoda-elroq')))} Liter mehr kosten, ${h.a('vergleich-model-y-enyaq-ix1', 'Model Y, Enyaq und iX1')} stellt drei SUV nebeneinander, und ${h.a('tesla-model-y-vs-skoda-elroq', 'Model Y gegen Elroq')} die beiden meistzugelassenen. Weitere SUV, auch mit kleinerem Kofferraum, stehen bei den ${h.a('elektro-suv', 'Elektro-SUV')}.</p>`; },
  },
});
