import { defineDe } from '../../lib/guide-types';
import type { Helpers } from '../../lib/guide-types';
import type { Modell } from '../../lib/engine/params';
import { winterKm } from '../../lib/vergleich';

const t = (h: Helpers, ms: Modell[]) => {
  const [y, d] = ms;
  const billig = y.preis <= d.preis ? y : d, teuer = billig === y ? d : y;
  const weit = y.wltp >= d.wltp ? y : d, kurz = weit === y ? d : y;
  const gross = (y.kofferraum ?? 0) >= (d.kofferraum ?? 0) ? y : d, klein = gross === y ? d : y;
  const gleicheTechnik = y.akku === d.akku && y.dc_kw === d.dc_kw && y.dc_min === d.dc_min;
  const summe = y.kba + d.kba;
  return { y, d, billig, teuer, weit, kurz, gross, klein, gleicheTechnik, summe, bis: h.M.KBA.bis_text.de };
};

export default defineDe({
  id: 'tesla-elektroautos', kind: 'marke', modelle: ['tesla-model-y', 'tesla-model-3'],
  related: ['tesla-model-y', 'tesla-model-3', 'tesla-model-y-vs-tesla-model-3', 'elektro-suv', 'elektroauto-reichweite'],
  sources: ['kba', 'adacWinter', 'bdew'],
  de: {
    title: 'Tesla Elektroauto 2026: Model Y und Model 3 im Vergleich',
    description: 'Tesla Elektroauto 2026: Model Y ab 39.990 € und Model 3 ab 36.990 € mit Reichweite, Kofferraum, Laden und Neuzulassungen. Welcher Tesla passt zu Ihnen?',
    h1: 'Tesla Elektroauto: Model Y und Model 3 im Überblick',
    intro: 'Wer heute ein Tesla Elektroauto bestellt, wählt in Deutschland zwischen zwei Baureihen: dem SUV Model Y und der Limousine Model 3.',
    nav: 'Tesla', card: 'Model Y und Model 3: Preise, Reichweite, Kofferraum und Zulassungszahlen der beiden Tesla-Baureihen.',
    resume: (h, ms) => { const x = t(h, ms); return `Ein Tesla Elektroauto kostet 2026 in Deutschland ab ${h.eur(x.billig.preis)}: So viel verlangt Tesla für das ${x.billig.name} in der Version ${x.billig.version}. Das ${x.teuer.name} beginnt bei ${h.eur(x.teuer.preis)}, also ${h.eur(x.teuer.preis - x.billig.preis)} höher. ${x.weit === x.billig ? `Bemerkenswert ist, dass das günstigere ${x.billig.name} nach WLTP auch weiter fährt: ${h.num(x.weit.wltp)} km gegen ${h.num(x.kurz.wltp)} km.` : `Für den Aufpreis gibt es beim ${x.teuer.name} auch mehr Reichweite: ${h.num(x.weit.wltp)} km nach WLTP gegen ${h.num(x.kurz.wltp)} km.`} ${x.gleicheTechnik ? `Akku, Ladeleistung und Ladezeit sind in beiden Einstiegsversionen gleich: ${h.num(x.y.akku ?? 0)} kWh nutzbar, bis ${h.num(x.y.dc_kw ?? 0)} kW an der Schnellladesäule und etwa ${h.num(x.y.dc_min ?? 0)} Minuten von 10 auf 80 %.` : `Akku und Ladeleistung unterscheiden sich zwischen den beiden Einstiegsversionen.`} Den Ausschlag gibt also die Karosserie. Das ${x.gross.name} bietet ${h.num(x.gross.kofferraum ?? 0)} Liter Kofferraum, das ${x.klein.name} ${h.num(x.klein.kofferraum ?? 0)} Liter. Beim Kraftfahrt-Bundesamt stehen von Januar bis ${x.bis} ${h.num(x.y.kba)} neue Model Y und ${h.num(x.d.kba)} neue Model 3, zusammen ${h.num(x.summe)} Fahrzeuge der Marke. Wie sich beide gegen Skoda, VW, Mercedes und Audi schlagen, zeigen die Einzelvergleiche weiter unten auf dieser Seite.`; },
    faqs: (h, ms) => { const x = t(h, ms); return [
      { q: 'Welcher Tesla ist 2026 am billigsten, Model 3 oder Model Y?', a: `Das ${x.billig.name} ist der günstigere Einstieg: ${h.eur(x.billig.preis)} Listenpreis für die Version ${x.billig.version}. Das ${x.teuer.name} kostet ${h.eur(x.teuer.preis)}. Mit der Prämie eines Beispielhaushalts von ${h.eur(h.M.BEISPIEL_PRAEMIE)} sinkt der Preis des ${x.billig.name} rechnerisch auf ${h.eur(h.M.nachPraemie(x.billig.preis, h.M.BEISPIEL_PRAEMIE))}, sofern Ihr Haushalt die Bedingungen des BAFA erfüllt.` },
      { q: 'Lädt das Tesla Model Y genauso schnell wie das Model 3?', a: x.gleicheTechnik ? `In der Einstiegsversion ja. Beide Teslas haben laut ADAC-Datenblatt ${h.num(x.y.akku ?? 0)} kWh nutzbaren Akku, laden an der Schnellladesäule mit bis zu ${h.num(x.y.dc_kw ?? 0)} kW und brauchen von 10 auf 80 % etwa ${h.num(x.y.dc_min ?? 0)} Minuten. Weil das Model 3 weniger verbraucht, bringt dieselbe Ladezeit dort mehr Kilometer zurück.` : `Nicht ganz. Das Model Y lädt mit bis zu ${h.num(x.y.dc_kw ?? 0)} kW, das Model 3 mit bis zu ${h.num(x.d.dc_kw ?? 0)} kW. Für die Strecke zählt zusätzlich der Verbrauch: ${h.num(x.y.verbrauch ?? 0, 1)} gegen ${h.num(x.d.verbrauch ?? 0, 1)} kWh je 100 km nach WLTP.` },
      { q: 'Wie viele Tesla Model Y und Model 3 wurden 2026 in Deutschland zugelassen?', a: `Laut Kraftfahrt-Bundesamt kamen von Januar bis ${x.bis} ${h.num(x.y.kba)} Model Y und ${h.num(x.d.kba)} Model 3 neu auf die Straße. Das Model Y steht damit auf Rang ${h.num(x.y.rang)} unserer Liste, das Model 3 auf Rang ${h.num(x.d.rang)}. Zusammen sind es ${h.num(x.summe)} Neuwagen.` },
    ]; },
    body: (h, ms) => { const x = t(h, ms); return `
<h2>Ein Tesla Elektroauto, zwei Karosserien</h2>
<p>Unter dem Blech haben die beiden Einstiegs-Teslas viel gemeinsam. ${x.gleicheTechnik ? `Der nutzbare Akku ist mit ${h.num(x.y.akku ?? 0)} kWh gleich groß, die Ladekurve endet bei ${h.num(x.y.dc_kw ?? 0)} kW, beide treiben die Hinterräder an.` : `Beide treiben in der Basis die Hinterräder an.`} Was sie trennt, ist die Form: Das ${h.name(x.y)} ist mit ${h.num((x.y.laenge ?? 0) / 1000, 2)} m ein SUV, das ${h.name(x.d)} eine ${h.num((x.d.laenge ?? 0) / 1000, 2)} m lange Limousine. Im Verbrauch zeigt sich das: ${h.num(x.y.verbrauch ?? 0, 1)} kWh je 100 km nach WLTP beim Model Y, ${h.num(x.d.verbrauch ?? 0, 1)} kWh beim Model 3.</p>
<h2>Warum das ${x.billig.name} ${x.weit === x.billig ? 'trotzdem weiter kommt' : 'weniger weit kommt'}</h2>
<p>${x.weit === x.billig ? `Bei Tesla zahlt man für Reichweite nicht automatisch mehr. Das ${x.billig.name} kostet ${h.eur(x.teuer.preis - x.billig.preis)} weniger und fährt ${h.num(x.weit.wltp - x.kurz.wltp)} km weiter.` : `Das ${x.teuer.name} kostet ${h.eur(x.teuer.preis - x.billig.preis)} mehr und fährt ${h.num(x.weit.wltp - x.kurz.wltp)} km weiter.`} Rechnet man den Listenpreis auf jeden WLTP-Kilometer um, kostet das Model 3 ${h.eur(h.M.euroJeKm(x.d), 2)} je Kilometer, das Model Y ${h.eur(h.M.euroJeKm(x.y), 2)}. Im Winter um 0 °C bleiben nach dem ADAC-Mehrverbrauch rechnerisch etwa ${h.num(winterKm(x.d))} km beim Model 3 und ${h.num(winterKm(x.y))} km beim Model Y. Für Vielfahrer auf der Autobahn ist die Limousine damit die sparsamere Wahl, mehr dazu auf der Seite zur ${h.a('elektroauto-reichweite', 'Reichweite im Alltag')}.</p>
<h2>Für wen welcher Tesla</h2>
<p>Das Model Y richtet sich an Haushalte, die Platz brauchen. ${h.num(x.y.kofferraum ?? 0)} Liter Kofferraum sind ${h.num((x.y.kofferraum ?? 0) - (x.d.kofferraum ?? 0))} Liter mehr als im Model 3. Laut ADAC ist das Model Y außerdem als Siebensitzer in der Premium-Allradversion bestellbar, die in unserer Liste nicht als Einstieg geführt wird. Das Model 3 passt zu Pendlern und Dienstwagenfahrern, die lange Strecken fahren und mit weniger Ladevolumen auskommen. Wer zwischen beiden schwankt, findet alle Werte im ${h.a('tesla-model-y-vs-tesla-model-3', 'Vergleich Model Y gegen Model 3')}.</p>
<h2>Die längeren Tesla-Versionen</h2>
<p>Über den Einstiegsmodellen liegen teurere Varianten mit größerem Akku. Das ${x.d.max_version} kommt nach WLTP auf ${h.num(x.d.max_wltp ?? 0)} km und kostet ${h.eur(x.d.max_preis ?? 0)}. Beim SUV schafft das ${x.y.max_version} ${h.num(x.y.max_wltp ?? 0)} km für ${h.eur(x.y.max_preis ?? 0)}. Der Aufpreis gegenüber der Basis beträgt beim Model 3 ${h.eur((x.d.max_preis ?? 0) - x.d.preis)}, beim Model Y ${h.eur((x.y.max_preis ?? 0) - x.y.preis)}. Den Preis des Model 3 hat Tesla laut ADAC Ende 2025 gesenkt${x.billig === x.d ? '; seitdem liegt die Limousine unter dem SUV' : ''}.</p>
<h2>Tesla gegen die Konkurrenz</h2>
<p>Das Model Y steht von Januar bis ${x.bis} auf Rang ${h.num(x.y.rang)} der Neuzulassungen, ${h.num(Math.abs(x.y.kba - h.m('skoda-elroq').kba))} Autos ${x.y.kba >= h.m('skoda-elroq').kba ? 'vor' : 'hinter'} dem Skoda Elroq: siehe ${h.a('tesla-model-y-vs-skoda-elroq', 'Model Y gegen Elroq')} und den Dreiervergleich ${h.a('vergleich-model-y-enyaq-ix1', 'Model Y, Enyaq und iX1')}. Aus China kommen zwei Herausforderer, siehe ${h.a('tesla-model-y-vs-xpeng-g6', 'Model Y gegen XPeng G6')} und ${h.a('tesla-model-y-vs-byd-sealion-7', 'Model Y gegen BYD Sealion 7')}. Das Model 3 misst sich mit dem ${h.a('tesla-model-3-vs-vw-id7', 'VW ID.7')} und dem ${h.a('tesla-model-3-vs-mercedes-cla', 'Mercedes CLA')}. Ein Ladestopp an Schnellladesäulen fremder Anbieter kostet je nach Tarif unterschiedlich viel; die Preise vergleicht die Seite zu den ${h.a('elektroauto-laden-kosten', 'Ladekosten')}.</p>`; },
  },
});
