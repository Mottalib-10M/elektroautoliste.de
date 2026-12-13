import { defineDe } from '../../lib/guide-types';
import type { Helpers } from '../../lib/guide-types';
import type { Modell } from '../../lib/engine/params';
import { winterKm, stromMild } from '../../lib/vergleich';

const mb = (h: Helpers, ms: Modell[]) => {
  const [c, g] = ms; // c = CLA, g = GLC
  const alle = h.M.MODELLE;
  const rang = (liste: Modell[], wert: (m: Modell) => number, id: string, aufsteigend: boolean) =>
    [...liste].sort((a, b) => (aufsteigend ? wert(a) - wert(b) : wert(b) - wert(a))).findIndex((m) => m.id === id) + 1;
  const mitV = alle.filter((m) => m.verbrauch !== null);
  const mitDc = alle.filter((m) => typeof m.dc_kw === 'number');
  const vRang = rang(mitV, (m) => m.verbrauch as number, c.id, true);
  const dcRang = rang(mitDc, (m) => m.dc_kw as number, g.id, false);
  const sparsamster = [...mitV].sort((a, b) => (a.verbrauch as number) - (b.verbrauch as number))[0];
  const maxRang = rang(alle.filter((m) => m.max_wltp !== null), (m) => m.max_wltp as number, c.id, false);
  return { c, g, mitV, mitDc, vRang, dcRang, sparsamster, maxRang, luecke: g.preis - c.preis, bis: h.M.KBA.bis_text.de };
};
const platz = (n: number) => (n === 1 ? 'den niedrigsten' : n === 2 ? 'den zweitniedrigsten' : n === 3 ? 'den drittniedrigsten' : `den ${n}.-niedrigsten`);

export default defineDe({
  id: 'mercedes-elektroautos', kind: 'marke', modelle: ['mercedes-cla', 'mercedes-glc'],
  related: ['mercedes-cla', 'mercedes-glc', 'tesla-model-3-vs-mercedes-cla', 'mercedes-glc-vs-audi-q6', 'elektroauto-laden-kosten'],
  sources: ['kba', 'adacWinter', 'ionity'],
  de: {
    title: 'Mercedes Elektroauto 2026: CLA und GLC, Preise und Laden',
    description: 'Mercedes Elektroauto 2026: CLA ab 49.420,70 € und GLC ab 64.736 €. Verbrauch, Reichweite, Ladeleistung bis 320 kW, Kofferraum und Neuzulassungen im Überblick.',
    h1: 'Mercedes Elektroauto: CLA und GLC im Vergleich',
    intro: 'Zwei Modelle prägen 2026 das Mercedes Elektroauto in Deutschland: die Limousine CLA mit wenig Verbrauch und das SUV GLC mit sehr hoher Ladeleistung.',
    nav: 'Mercedes-Benz', card: 'CLA und GLC: Verbrauch, Ladeleistung, Reichweite und Preise der beiden Elektroautos von Mercedes-Benz.',
    resume: (h, ms) => { const x = mb(h, ms); return `Zwischen CLA und GLC ist der CLA das günstigere Mercedes Elektroauto: ${h.eur(x.c.preis)} Listenpreis für den ${x.c.version}. Der ${x.g.version} kostet ${h.eur(x.g.preis)}, also ${h.eur(x.luecke)} mehr. Beide Modelle stehen für unterschiedliche Stärken. Der CLA braucht nach WLTP nur ${h.num(x.c.verbrauch ?? 0, 1)} kWh je 100 km, ${platz(x.vRang)} Wert der ${h.num(x.mitV.length)} Modelle unserer Liste, und kommt mit ${h.num(x.c.akku ?? 0)} kWh nutzbarem Akku ${h.num(x.c.wltp)} km weit. Der GLC hat mit ${h.num(x.g.akku ?? 0)} kWh einen deutlich größeren Akku, fährt ${h.num(x.g.wltp)} km und lädt mit bis zu ${h.num(x.g.dc_kw ?? 0)} kW, ${x.dcRang === 1 ? 'mehr als jedes andere Modell der Liste' : `Rang ${h.num(x.dcRang)} der Liste`}. Von 10 auf 80 % braucht er etwa ${h.num(x.g.dc_min ?? 0)} Minuten, der CLA ${h.num(x.c.dc_min ?? 0)} Minuten. Laut Kraftfahrt-Bundesamt kamen von Januar bis ${x.bis} ${h.num(x.c.kba)} CLA und ${h.num(x.g.kba)} GLC neu auf die Straße. Der CLA steht damit auf Rang ${h.num(x.c.rang)}, der GLC auf Rang ${h.num(x.g.rang)} der Elektroautos unserer Liste; den CLA verkauft Mercedes dabei direkt im sogenannten Agenturmodell, mit eigenem Online-Fahrzeugpreis.`; },
    faqs: (h, ms) => { const x = mb(h, ms); return [
      { q: 'Warum zeigt Mercedes für den CLA einen anderen Preis als den Listenpreis?', a: `Mercedes verkauft den CLA im Agenturmodell direkt. Die Website nennt deshalb einen niedrigeren Fahrzeugpreis zuzüglich Überführungskosten, den Sie tatsächlich bezahlen. Der Listenpreis von ${h.eur(x.c.preis)} inklusive Umsatzsteuer dient laut Mercedes regulatorischen Zwecken. Wir nennen den Listenpreis, damit der Vergleich mit anderen Marken auf derselben Grundlage steht.` },
      { q: 'Wie schnell lädt der Mercedes GLC elektrisch an der Schnellladesäule?', a: `Der ${x.g.version} nimmt laut Mercedes bis zu ${h.num(x.g.dc_kw ?? 0)} kW auf und ist in etwa ${h.num(x.g.dc_min ?? 0)} Minuten von 10 auf 80 % geladen. Diese Leistung erreichen nur Säulen, die selbst so viel liefern, etwa an großen Ladeparks. An der heimischen Wallbox lädt der GLC mit ${h.num(x.g.ac_kw ?? 0)} kW, optional mit mehr.` },
      { q: 'Welcher Mercedes CLA fährt am weitesten?', a: `Der ${x.c.max_version} schafft nach WLTP ${h.num(x.c.max_wltp ?? 0)} km, ${x.maxRang === 1 ? 'die größte Reichweite aller Baureihen in unserer Liste' : `Rang ${h.num(x.maxRang)} der Liste`}. Er kostet ${h.eur(x.c.max_preis ?? 0)}, ${h.eur((x.c.max_preis ?? 0) - x.c.preis)} mehr als der CLA 200. Gemessen wird dieser Normwert bei mildem Wetter. Im Winter um 0 °C bleiben davon rechnerisch etwa ${h.num(winterKm({ ...x.c, wltp: x.c.max_wltp ?? x.c.wltp }))} km.` },
    ]; },
    body: (h, ms) => { const x = mb(h, ms); return `
<h2>Mercedes Elektroauto: Effizienz oder Ladetempo</h2>
<p>CLA und GLC lösen dieselbe Aufgabe, lange Strecken ohne viel Wartezeit, auf verschiedenen Wegen. Der CLA spart Energie und braucht deshalb einen kleineren Akku. Der GLC trägt einen großen Akku und füllt ihn sehr schnell. Im Winter um 0 °C bleiben rechnerisch rund ${h.num(winterKm(x.c))} km beim CLA und ${h.num(winterKm(x.g))} km beim GLC. ${x.sparsamster.id !== x.c.id ? `Sparsamer als der CLA ist in unserer Liste nur der ${h.name(x.sparsamster)} mit ${h.num(x.sparsamster.verbrauch as number, 1)} kWh je 100 km.` : 'Kein anderes Modell der Liste braucht weniger Strom.'}</p>
<h2>CLA: weit mit wenig Strom</h2>
<p>Der niedrige Verbrauch zahlt sich bei den laufenden Kosten aus. Bei ${h.num(h.M.KM_STANDARD)} km im Jahr und überwiegendem Laden zu Hause rechnen wir beim CLA mit rund ${h.eur(stromMild(x.c) ?? 0)} Strom, beim GLC mit rund ${h.eur(stromMild(x.g) ?? 0)}. Der Kofferraum fasst ${h.num(x.c.kofferraum ?? 0)} Liter, dazu kommt laut Mercedes ein Fach unter der vorderen Haube. Eine Dachlast gibt Mercedes für den CLA nicht frei, ein Dachträger ist also nicht vorgesehen; eine Anhängelast dagegen schon. Wer häufig Fahrräder mitnimmt, sollte das vor dem Kauf bedenken.</p>
<h2>GLC: Ladeleistung und Platz</h2>
<p>Mit ${h.num((x.g.laenge ?? 0) / 1000, 2)} m ist der GLC rund ${h.num(((x.g.laenge ?? 0) - (x.c.laenge ?? 0)) / 10)} cm länger als der CLA und hat ${h.num((x.g.kofferraum ?? 0) - (x.c.kofferraum ?? 0))} Liter mehr Kofferraum. Die Ladeleistung von bis zu ${h.num(x.g.dc_kw ?? 0)} kW nutzt nur, wer an Hochleistungssäulen lädt; die Preise dort vergleicht die Seite zu den ${h.a('elektroauto-laden-kosten', 'Ladekosten')}. Die weiteste Version ist der ${x.g.max_version} mit ${h.num(x.g.max_wltp ?? 0)} km für ${h.eur(x.g.max_preis ?? 0)}. Einen Preis für den GLC konnten wir auf der Website von Mercedes nicht direkt ablesen; der Listenpreis stammt deshalb aus dem Katalog des ADAC.</p>
<h2>Was Sie beim Mercedes-Kauf bezahlen</h2>
<p>Mercedes verkauft seine Neuwagen direkt und zeigt online einen Fahrzeugpreis, der unter dem Listenpreis liegen kann, zuzüglich Überführung. Für den Vergleich mit anderen Marken verwenden wir überall den Listenpreis. Ob der GLC online ebenfalls günstiger angeboten wird, haben wir nicht gelesen; fragen Sie beim Kauf nach dem Endpreis inklusive aller Kosten.</p>
<h2>Mercedes gegen Tesla und Audi</h2>
<p>Der CLA trifft in ${h.a('tesla-model-3-vs-mercedes-cla', 'Model 3 gegen CLA')} auf die Limousine von Tesla, die ${h.eur(Math.abs(x.c.preis - h.m('tesla-model-3').preis))} ${h.m('tesla-model-3').preis < x.c.preis ? 'weniger' : 'mehr'} kostet, und in ${h.a('mercedes-cla-vs-audi-a6', 'CLA gegen A6 e-tron')} auf den Audi. Der GLC misst sich in ${h.a('mercedes-glc-vs-audi-q6', 'GLC gegen Q6 e-tron')} mit dem SUV von Audi, das ${h.eur(Math.abs(x.g.preis - h.m('audi-q6').preis))} ${h.m('audi-q6').preis < x.g.preis ? 'weniger' : 'mehr'} kostet.</p>`; },
  },
});
