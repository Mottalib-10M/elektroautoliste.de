import { defineDe } from '../../lib/guide-types';
import type { Helpers } from '../../lib/guide-types';
import type { Modell } from '../../lib/engine/params';
import { winterKm, frostKm } from '../../lib/vergleich';

const g = (h: Helpers, ms: Modell[]) => {
  const [glc, q6] = ms;
  const ex = h.P.exemple.valeurs;
  const jahr = (m: Modell) => h.M.stromJahr(m.verbrauch!, ex.km, 'mild', ex.zuhause);
  const billiger = glc.preis < q6.preis ? glc : q6, teurer = billiger === glc ? q6 : glc;
  // Energie, die ein Ladestopp von 10 auf 80 % nachlädt, und daraus Kilometer bei WLTP-Verbrauch.
  const stoppKm = (m: Modell) => (m.akku! * 0.7 * 100) / m.verbrauch!;
  return { glc, q6, ex, jahr, billiger, teurer, stoppKm };
};

export default defineDe({
  id: 'mercedes-glc-vs-audi-q6', kind: 'vergleich', modelle: ['mercedes-glc', 'audi-q6'],
  related: ['mercedes-glc', 'audi-q6', 'tesla-model-y-vs-xpeng-g6', 'elektro-suv'],
  sources: ['kba', 'adacWinter', 'ionity', 'bdew'],
  de: {
    title: 'GLC vs Q6 e-tron 2026: Preis, Akku, Reichweite, Laden',
    description: 'GLC vs Q6 e-tron 2026: zwei Premium-SUV ab 64.736 € und 63.500 €. Akku, Reichweite, Ladestopp, Kofferraum und die Allrad-Topversionen mit Zahlen verglichen.',
    h1: 'GLC vs Q6 e-tron: Premium-SUV mit Strom im Vergleich',
    intro: 'Der Preis trennt sie kaum, die Technik umso mehr. Wir zeigen, was im Duell GLC vs Q6 e-tron hinter fast gleichen Listenpreisen steckt.',
    nav: 'GLC vs Q6 e-tron',
    card: 'Mercedes GLC gegen Audi Q6 e-tron: Akkugröße, Ladestopp, Kofferraum und Allradversionen bei fast gleichem Preis.',
    resume: (h, ms) => { const x = g(h, ms); return `Im Vergleich GLC vs Q6 e-tron liegen die Einstiegspreise nur ${h.eur(x.teurer.preis - x.billiger.preis)} auseinander: Der ${h.name(x.glc)} startet als ${x.glc.version} bei ${h.eur(x.glc.preis)}, der ${h.name(x.q6)} als ${x.q6.version} bei ${h.eur(x.q6.preis)}. Der eigentliche Unterschied steckt im Unterboden. Mercedes verbaut ${h.num(x.glc.akku!)} kWh nutzbare Kapazität, Audi ${h.num(x.q6.akku!, 1)} kWh, und so kommt der GLC nach WLTP ${x.glc.wltp > x.q6.wltp ? `${h.num(x.glc.wltp - x.q6.wltp)} km weiter` : `nicht weiter`}: ${h.num(x.glc.wltp)} gegen ${h.num(x.q6.wltp)} km. Auch die Motorleistung spricht für den Mercedes, ${h.num(x.glc.kw!)} kW gegen ${h.num(x.q6.kw!)} kW. Beim Ladestopp von 10 auf 80 % dagegen ist ${x.q6.dc_min! < x.glc.dc_min! ? `der Audi mit ${h.num(x.q6.dc_min!)} Minuten früher fertig als der Mercedes mit ${h.num(x.glc.dc_min!)} Minuten` : `der Mercedes mit ${h.num(x.glc.dc_min!)} Minuten nicht langsamer als der Audi mit ${h.num(x.q6.dc_min!)} Minuten`}. <!--ex-->Mit ${h.num(x.ex.km)} km im Jahr und ${h.num(x.ex.zuhause)} % Strom aus der eigenen Steckdose zahlen Sie für den GLC etwa ${h.eur(x.jahr(x.glc))}, für den Q6 etwa ${h.eur(x.jahr(x.q6))} im Jahr.<!--/ex--> Bei den Zulassungen von Januar bis ${h.M.KBA.bis_text.de} hat ${x.q6.kba > x.glc.kba ? `Audi mit ${h.num(x.q6.kba)} Q6 vor ${h.num(x.glc.kba)} GLC` : `Mercedes mit ${h.num(x.glc.kba)} GLC vor ${h.num(x.q6.kba)} Q6`} die Nase vorn.`; },
    faqs: (h, ms) => { const x = g(h, ms); return [
      { q: 'Lädt der Mercedes GLC schneller als der Audi Q6 e-tron?', a: `Mit mehr Leistung ja, in der Zeit nicht unbedingt. Der GLC nimmt bis zu ${h.num(x.glc.dc_kw!)} kW auf und braucht von 10 auf 80 % ${h.num(x.glc.dc_min!)} Minuten, der Q6 schafft mit ${h.num(x.q6.dc_kw!)} kW dieselbe Spanne in ${h.num(x.q6.dc_min!)} Minuten. Weil der Akku des GLC größer ist, bringt ein Stopp beim Mercedes aber mehr Kilometer zurück, nach WLTP rund ${h.num(x.stoppKm(x.glc))} gegen ${h.num(x.stoppKm(x.q6))} km.` },
      { q: 'Welcher Listenpreis gilt für den Mercedes GLC mit Elektroantrieb?', a: `Mercedes zeigt den Preis im Online-Konfigurator nur nach einer Auswahl im Browser an, deshalb stammen die ${h.eur(x.glc.preis)} für den ${x.glc.version} aus dem ADAC-Autokatalog. Mercedes verkauft im Direktvertrieb und nennt beim CLA einen Fahrzeugpreis unter dem Listenpreis. Ob das beim GLC ebenso ist, konnten wir online nicht lesen. Fragen Sie im Autohaus nach beiden Beträgen.` },
      { q: 'Wie groß ist der Kofferraum im Audi Q6 e-tron mit umgeklappter Rückbank?', a: `Audi nennt für den Q6 e-tron ${h.num(x.q6.kofferraum!)} Liter bei aufgestellter Rückbank und ${h.num(1529)} Liter, wenn sie umgeklappt ist. Dazu kommt ein Fach vorne unter der Haube mit ${h.num(64)} Litern, praktisch für das Ladekabel. Der GLC hat laut Mercedes ${h.num(x.glc.kofferraum!)} Liter im Heck; einen Wert mit umgeklappter Bank haben wir für ihn nicht gelesen.` },
    ]; },
    body: (h, ms) => { const x = g(h, ms); return `
<h2>GLC vs Q6 e-tron: gleicher Preis, unterschiedlich viel Batterie</h2>
<p>Wer zwei Autos dieser Klasse für fast dasselbe Geld bekommt, sollte nachsehen, was im Datenblatt steht. Der Mercedes hat ${h.num(x.glc.akku! - x.q6.akku!, 1)} kWh mehr nutzbaren Akku, ${h.num(x.glc.kw! - x.q6.kw!)} kW mehr Leistung und ist mit ${h.num(x.glc.laenge! / 1000, 2)} m ${x.glc.laenge! > x.q6.laenge! ? 'etwas länger' : 'nicht länger'} als der Audi mit ${h.num(x.q6.laenge! / 1000, 2)} m. Beide fahren in der Basis mit Hinterradantrieb. Beim Verbrauch nach WLTP ist der GLC mit ${h.num(x.glc.verbrauch!, 1)} kWh je 100 km ${x.glc.verbrauch! < x.q6.verbrauch! ? 'sogar sparsamer' : 'nicht sparsamer'} als der Q6 mit ${h.num(x.q6.verbrauch!, 1)} kWh.</p>
<p>Beide Hersteller geben Spannen an, wir übernehmen jeweils den günstigsten Wert. Beim GLC 250 reicht die Spanne bis ${h.num(541)} km nach unten, beim Q6 bis ${h.num(458)} km, je nach Felgen und Ausstattung. Auf Kurzstrecken bei −7 °C rechnen wir mit rund ${h.num(frostKm(x.glc))} km für den GLC und ${h.num(frostKm(x.q6))} km für den Q6.</p>
<h2>Woher die Preise kommen</h2>
<p>Für den Audi gilt der Preis aus dem Audi-Konfigurator. Beim GLC war das nicht möglich: Mercedes blendet den Betrag erst nach einer Auswahl im Konfigurator ein, die ohne Browser nicht abrufbar ist. Wir haben deshalb den Listenpreis aus dem ADAC-Autokatalog übernommen. Bei anderen Modellen weist Mercedes im Direktvertrieb einen niedrigeren „Fahrzeugpreis“ aus als den Listenpreis. Rechnen Sie damit, dass das Angebot im Autohaus vom Wert in unserer Tabelle abweichen kann, in beide Richtungen. Ob und wie viel Förderung Ihr Haushalt bekommt, zeigt der ${h.a('praemie-rechner', 'Prämienrechner')}.</p>
<h2>Laden auf der Autobahn</h2>
<p>An der Schnellladesäule holt der GLC dank ${h.num(x.glc.dc_kw!)} kW Spitzenleistung in ${h.num(x.glc.dc_min!)} Minuten rund ${h.num(x.glc.akku! * 0.7)} kWh nach. Der Q6 lädt mit höchstens ${h.num(x.q6.dc_kw!)} kW in ${h.num(x.q6.dc_min!)} Minuten rund ${h.num(x.q6.akku! * 0.7)} kWh. Pro Stopp kommt der Mercedes damit nach WLTP-Verbrauch rund ${h.num(x.stoppKm(x.glc) - x.stoppKm(x.q6))} km weiter, zahlt aber auch mehr: Zum Direktpreis von ${h.src('ionity', 'Ionity')} mit ${h.eur(h.P.preise.ionity_direct_eur_kwh, 2)} je kWh kostet ein solcher Stopp beim GLC rund ${h.eur(h.M.ladung1080(x.glc.akku!, h.P.preise.ionity_direct_eur_kwh))}, beim Q6 rund ${h.eur(h.M.ladung1080(x.q6.akku!, h.P.preise.ionity_direct_eur_kwh))}. Audi bietet Privatkunden den Ladetarif „Audi charging pro“ im ersten Jahr ohne Grundgebühr an. An der Wallbox sind beide gleich: serienmäßig ${h.num(x.glc.ac_kw!)} kW, gegen Aufpreis 22 kW.</p>
<h2>Platz, Frunk und Anhängelast</h2>
<p>Hinten liegt der GLC mit ${h.num(x.glc.kofferraum!)} Litern vor dem Q6 mit ${h.num(x.q6.kofferraum!)} Litern. Audi gleicht einen Teil über das vordere Fach mit ${h.num(64)} Litern aus. Für Gespannfahrer nennt Mercedes eine gebremste Anhängelast von ${h.num(2200)} kg beim GLC 250 und ${h.num(2400)} kg bei den Allradversionen. Für den Q6 haben wir beim Hersteller keinen Wert gelesen, er fehlt deshalb hier.</p>
<h2>Die Allradversionen an der Spitze</h2>
<p>Ganz oben trennt die beiden mehr Geld. Der ${x.glc.max_version} schafft ${h.num(x.glc.max_wltp!)} km und kostet ${h.eur(x.glc.max_preis!)}, mit ${h.num(94)} kWh nutzbar und bis zu ${h.num(330)} kW. Der GLC 400 Avantgarde für ${h.eur(72471)} kommt auf ${h.num(673)} km. Die Version mit der größten Reichweite heißt bei Audi ${x.q6.max_version}, fährt ${h.num(x.q6.max_wltp!)} km weit und kostet ${h.eur(x.q6.max_preis!)}; der quattro mit 315 kW liegt bei ${h.eur(74700)}. Wer die flachere Form möchte, bekommt den Q6 als Sportback ab ${h.eur(65900)}. Im Winter um 0 °C bleiben in der Basis rund ${h.num(winterKm(x.glc))} km beim GLC und ${h.num(winterKm(x.q6))} km beim Q6. Das Model Y als günstigere Alternative steht im Vergleich ${h.a('tesla-model-y-vs-xpeng-g6', 'Model Y gegen XPeng G6')}.</p>`; },
  },
});
