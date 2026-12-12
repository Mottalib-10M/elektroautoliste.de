import { defineDe } from '../../lib/guide-types';
import type { Helpers } from '../../lib/guide-types';
import type { Modell } from '../../lib/engine/params';
import { winterKm } from '../../lib/vergleich';

const b = (h: Helpers, [r, s]: Modell[]) => {
  const ex = h.P.exemple.valeurs;
  const aufpreis = r.preis - s.preis;
  const mehrKm = r.wltp - s.wltp;
  const dc = (m: Modell) => (typeof m.dc_kw === 'number' ? `serienmäßig bis zu ${h.num(m.dc_kw)} kW` : m.dc_option_kw ? `nur gegen Aufpreis, dann bis zu ${h.num(m.dc_option_kw)} kW` : 'nicht veröffentlicht');
  const wallboxH = (m: Modell) => (m.akku && m.ac_kw ? m.akku / m.ac_kw : 0);
  const jahr = (m: Modell) => h.M.stromJahr(m.verbrauch ?? 0, ex.km, 'mild', ex.zuhause);
  return { r, s, ex, aufpreis, mehrKm, dc, wallboxH, jahr };
};

export default defineDe({
  id: 'renault-5-vs-dacia-spring', kind: 'vergleich', modelle: ['renault-5', 'dacia-spring'],
  related: ['renault-5', 'dacia-spring', 'dacia-spring-vs-renault-twingo', 'guenstige-elektroautos'],
  sources: ['kba', 'adacWinter', 'bdew', 'enbw'],
  de: {
    title: 'Renault 5 vs Dacia Spring 2026: Erst- oder Zweitwagen?',
    description: 'Renault 5 vs Dacia Spring 2026: was der Aufpreis zum Renault bringt, mit Reichweite, Schnellladen, Wallbox-Zeit, Sitzplätzen und Stromkosten im Jahr verglichen.',
    h1: 'Renault 5 vs Dacia Spring: reicht das günstigste E-Auto?',
    intro: 'Der Dacia ist das günstigste Elektroauto der Liste, der Renault 5 der Kleinwagen, zu dem viele trotz Aufpreis greifen. Beim Vergleich Renault 5 vs Dacia Spring geht es um die Frage, ob ein Auto für die Kurzstrecke reicht oder ob es auch mal weiter gehen muss.',
    nav: 'Renault 5 vs Dacia Spring',
    card: 'Renault 5 oder Dacia Spring: was der Aufpreis an Reichweite, Laden und Platz bringt.',
    resume: (h, ms) => { const x = b(h, ms); return `Im Vergleich Renault 5 vs Dacia Spring kostet der ${h.name(x.s)} als ${x.s.version} ${h.eur(x.s.preis)}, der ${h.name(x.r)} als ${x.r.version} ${h.eur(x.r.preis)}. Für ${h.eur(x.aufpreis)} mehr bekommt man beim Renault ${h.num(x.mehrKm)} km mehr Normreichweite (${h.num(x.r.wltp)} statt ${h.num(x.s.wltp)} km nach WLTP), einen größeren Akku mit ${h.num(x.r.akku ?? 0)} statt ${h.num(x.s.akku ?? 0, 1)} kWh und Schnellladen ab Werk: Der Renault lädt mit Gleichstrom ${x.dc(x.r)}, der Dacia ${x.dc(x.s)}. Im Winter um 0 °C bleiben rechnerisch rund ${h.num(winterKm(x.r))} km beim Renault und ${h.num(winterKm(x.s))} km beim Dacia. Der Spring hat ${h.num(x.s.sitze ?? 0)} Sitzplätze, der Renault ${h.num(x.r.sitze ?? 0)}. <!--ex-->Bei ${h.num(x.ex.km)} km im Jahr und ${h.num(x.ex.zuhause)} % Laden zu Hause kostet der Strom im Spring rund ${h.eur(x.jahr(x.s))}, im Renault 5 rund ${h.eur(x.jahr(x.r))}.<!--/ex--> Als Zweitwagen für Stadt und Pendelstrecke genügt der Dacia; als einziges Auto der Familie ist der Renault die sicherere Wahl.`; },
    faqs: (h, ms) => { const x = b(h, ms); return [
      { q: 'Hat der Dacia Spring wie der Renault 5 Schnellladen serienmäßig?', a: `Nein. Der ${h.name(x.r)} lädt an der Gleichstromsäule ${x.dc(x.r)}. Beim ${h.name(x.s)} ist das Schnellladen ${x.dc(x.s)}; Dacia packt es zusammen mit schnellerem Wechselstromladen in ein optionales Paket. Ohne dieses Paket lädt der Spring auch unterwegs nur mit ${h.num(x.s.ac_kw ?? 0, 1)} kW an der Wechselstromsäule. Wer gelegentlich Autobahn fährt, sollte das Paket mitbestellen.` },
      { q: 'Wie viele Personen passen in den Renault 5 und in den Dacia Spring?', a: `Der ${h.name(x.r)} ist laut Hersteller für ${h.num(x.r.sitze ?? 0)} Personen zugelassen, der ${h.name(x.s)} nur für ${h.num(x.s.sitze ?? 0)}. Für eine Familie mit drei Kindern scheidet der Dacia damit aus. Beim Kofferraum nennt Dacia ${h.num(x.s.kofferraum ?? 0)} Liter, gemessen ohne Abdeckung, Renault ${h.num(x.r.kofferraum ?? 0)} Liter. Die Werte sind also nicht direkt vergleichbar.` },
      { q: 'Wie lange laden Renault 5 und Dacia Spring an der Wallbox?', a: `Der Renault lädt an der Wallbox mit bis zu ${h.num(x.r.ac_kw ?? 0)} kW, der Dacia serienmäßig mit ${h.num(x.s.ac_kw ?? 0, 1)} kW. Ein leerer Akku ist rechnerisch beim Renault nach gut ${h.num(Math.ceil(x.wallboxH(x.r)))} Stunden voll, beim Spring nach gut ${h.num(Math.ceil(x.wallboxH(x.s)))} Stunden. Beide schaffen das also über Nacht, der kleine Akku des Dacia gleicht die geringere Ladeleistung aus.` },
    ]; },
    body: (h, ms) => { const x = b(h, ms); return `
<h2>Zweitwagen oder einziges Auto?</h2>
<p>Die wichtigste Frage stellt sich vor dem Blick auf die Tabelle. Steht noch ein zweites Auto vor der Tür, das die langen Fahrten übernimmt, ist der Dacia für Einkauf, Kita und Pendeln mit ${h.num(winterKm(x.s))} km Winterreichweite meist ausreichend. Muss das Elektroauto dagegen alles können, also auch die Fahrt zur Familie in einer anderen Stadt oder in den Urlaub, wird der Spring schnell zum Kompromiss. Dann rechnet sich der Aufpreis zum Renault fast von selbst.</p>
<h2>Renault 5 vs Dacia Spring an der Ladesäule</h2>
<p>Der größte technische Unterschied liegt nicht in der Reichweite, sondern beim Laden unterwegs. Der Renault hat Gleichstromladen ab Werk, der Dacia nur mit Zusatzpaket. Ohne dieses Paket kann der Spring an einer reinen Gleichstromsäule nicht laden und ist auf Wechselstrom angewiesen; ein leerer Akku braucht dann rechnerisch gut ${h.num(Math.ceil(x.wallboxH(x.s)))} Stunden statt einer Kaffeepause. Mit Paket erreicht er bis zu ${h.num(x.s.dc_option_kw ?? 0)} kW, der Renault ${h.num(x.r.dc_kw ?? 0)} kW. ${!x.r.dc_min && !x.s.dc_min ? 'Eine Ladezeit von 10 auf 80 % veröffentlichen beide Hersteller nicht, sie messen ab einem höheren Startwert.' : ''} Für die Preise unterwegs gelten bei beiden die Tarife der Anbieter wie ${h.src('enbw', 'EnBW')}.</p>
<h2>Was der Aufpreis je Kilometer kostet</h2>
<p>Rechnet man den Listenpreis auf jeden Kilometer Normreichweite um, kostet der Dacia ${h.eur(h.M.euroJeKm(x.s), 2)} und der Renault ${h.eur(h.M.euroJeKm(x.r), 2)}. Jeder zusätzliche Kilometer beim Renault kostet damit ${h.eur(x.aufpreis / x.mehrKm, 2)}. Bei der Leistung liegt der Renault mit ${h.num(x.r.kw ?? 0)} kW deutlich über dem Dacia mit ${h.num(x.s.kw ?? 0)} kW. Wer mehr Reichweite will, kann beim Renault den ${x.r.max_version} für ${h.eur(x.r.max_preis ?? 0)} wählen, ${h.num((x.r.max_wltp ?? 0) - x.r.wltp)} km mehr. Beim Spring gibt es nur eine Batterie; die teurere Ausstattung ${x.s.max_version} kostet ${h.eur(x.s.max_preis ?? 0)} und fährt nicht weiter. Die staatliche Prämie senkt beide Preise, ausrechnen lässt sie sich im ${h.a('praemie-rechner', 'Prämienrechner')}.</p>
<h2>Der neue Spring</h2>
<p>Dacia verkauft den Spring seit Kurzem in einer neuen Generation, laut Dacia „Made in Europe“ und auf einer Renault-Plattform. Der ADAC führt die neuen Versionen als zweite Generation. Damit ist der Spring technisch näher an die Kleinwagen von Renault gerückt, siehe auch den ${h.a('dacia-spring-vs-renault-twingo', 'Vergleich Dacia Spring vs Twingo')}. Bei den Neuzulassungen liegen beide nah beieinander: ${h.num(x.s.kba)} Spring und ${h.num(x.r.kba)} Renault 5 von Januar bis ${h.M.KBA.bis_text.de}. Weitere günstige Modelle stehen in der Übersicht ${h.a('guenstige-elektroautos', 'günstige Elektroautos')}.</p>`; },
  },
});
