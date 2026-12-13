import { defineDe } from '../../lib/guide-types';
import { duo } from '../../lib/duo';
export default defineDe({
  id: 'tesla-model-y-vs-xpeng-g6', kind: 'vergleich', modelle: ['tesla-model-y', 'xpeng-g6'],
  related: ['tesla-model-y', 'chinesische-elektroautos', 'tesla-model-y-vs-byd-sealion-7', 'tesla-elektroautos'], sources: ['kba', 'adacWinter', 'ionity'],
  de: {
    title: 'Tesla Model Y vs XPeng G6 2026: Laden gegen Reichweite',
    description: 'Tesla Model Y vs XPeng G6 2026: zwölf Minuten am Schnelllader gegen 70 km mehr Reichweite. Preis, Verbrauch, Kofferraum und sieben Jahre Garantie im Vergleich.',
    h1: 'Tesla Model Y vs XPeng G6: wer ist schneller am Ziel?',
    intro: 'Im Vergleich Tesla Model Y vs XPeng G6 fährt der Tesla weiter, der XPeng lädt doppelt so schnell. Für Alltag und Familie nehmen Sie den Tesla, für kurze Ladepausen den G6.',
    nav: 'Model Y vs G6', card: 'Mehr Reichweite oder halbe Ladezeit: zwei Wege für die Langstrecke.',
    resume: (h, ms) => { const d = duo(h, ms); return `Tesla Model Y vs XPeng G6 stellt zwei Antworten auf dieselbe Frage nebeneinander: Wie kommt man mit Strom zügig weit? Der Tesla setzt auf Sparsamkeit. Mit ${d.n(d.a.akku!)} kWh fährt er nach WLTP ${d.n(d.a.wltp)} km, weil er nur ${d.n(d.a.verbrauch!, 1)} kWh je 100 km braucht. Der XPeng hat ${d.n(d.b.akku!, 1)} kWh und schafft mit ${d.n(d.b.verbrauch!, 1)} kWh Verbrauch ${d.n(d.b.wltp)} km. Dafür ist er am Schnelllader in etwa ${d.n(d.b.dc_min!)} Minuten von 10 auf 80 %, das Model Y in ${d.n(d.a.dc_min!)}. Beim Preis führt der Tesla: ${d.e(d.a.preis)} gegen ${d.e(d.b.preis)}. Auch beim Platz hat er mit ${d.n(d.a.kofferraum!)} gegen ${d.n(d.b.kofferraum!)} Liter die Nase vorn. Der XPeng punktet mit ${d.g(d.b)} Garantie. Für Alltag und Familie ist das Model Y das rundere Angebot. Der G6 ist interessant, wenn an Ihrer Strecke starke Ladesäulen stehen und Pausen kurz sein sollen.`; },
    faqs: (h, ms) => { const d = duo(h, ms); return [
      { q: 'Lädt der XPeng G6 überall in zwölf Minuten?', a: `Nein. Der Wert gilt an einer Säule, die bis zu ${d.n(d.b.dc_kw!)} kW abgeben kann, und bei passender Akkutemperatur. An einem Schnelllader mit 150 kW ist der Vorteil gegenüber dem Tesla weitgehend weg. Schauen Sie vor dem Kauf nach, welche Leistung die Ladeparks an Ihren üblichen Strecken bieten.` },
      { q: 'Was bringt der XPeng G6 Long Range gegenüber dem Standard Range?', a: `Für ${d.e(d.b.max_preis!)} statt ${d.e(d.b.preis)} kommt der G6 laut ADAC auf ${d.n(d.b.max_wltp!)} km. Das ist exakt die Reichweite des einfachsten Model Y, das aber ${d.e(d.b.max_preis! - d.a.preis)} weniger kostet. Wer beim G6 Langstrecke plant, sollte trotzdem diese Version nehmen, sonst nützt das schnelle Laden nur halb.` },
      { q: 'Wie lange gilt die Garantie bei Tesla und XPeng?', a: `Der ADAC nennt für das Model Y ${d.g(d.a)}, für den G6 ${d.g(d.b)}. Auf den Akku geben beide acht Jahre oder 160.000 km in der Einstiegsversion. Tesla sichert dabei ${d.n(d.xa.akkuGarantie![2]!)} % Restkapazität zu; beim XPeng steht im Katalog keine Prozentzahl, fragen Sie danach im Kaufvertrag.` },
    ]; },
    body: (h, ms) => { const d = duo(h, ms); return `
<h2>Eine lange Fahrt durchgerechnet</h2>
<p>Nehmen Sie eine Ladung von 10 auf 80 %. Beim Model Y sind das etwa ${d.n(d.a.akku! * 0.7)} kWh, nach Norm genug für rund ${d.n(Math.round((d.a.wltp * 0.7) / 10) * 10)} km; dafür stehen Sie ${d.n(d.a.dc_min!)} Minuten. Der G6 holt ${d.n(d.b.akku! * 0.7)} kWh für etwa ${d.n(Math.round((d.b.wltp * 0.7) / 10) * 10)} km in ${d.n(d.b.dc_min!)} Minuten. Je Ladestopp spart der XPeng also ${d.n(d.a.dc_min! - d.b.dc_min!)} Minuten, dafür müssen Sie etwas früher wieder anhalten. Wer ohnehin eine halbe Stunde Pause macht, weil die Kinder rausmüssen, hat davon nichts.</p>
<h2>Der Verbrauch bleibt</h2>
<p>Schnell laden Sie ein paar Mal im Jahr, verbrauchen tun Sie jeden Tag. Bei ${d.km} km rechnen wir für das ${h.a('tesla-model-y', 'Model Y')} mit ${d.s(d.a)} Strom, für den G6 mit ${d.s(d.b)}. Unterwegs an teuren Säulen wie ${h.src('ionity', 'Ionity')} fällt der Abstand noch stärker ins Gewicht. Im Winter um 0 °C bleiben rechnerisch ${d.w(d.a)} km im Tesla und ${d.w(d.b)} km im XPeng.</p>
<h2>Platz und Praxis</h2>
<p>Außen trennen die zwei nur ${d.dL} cm. Innen nutzt Tesla den Raum besser: ${d.n(d.a.kofferraum!)} Liter hinten, dazu ${d.n(d.xa.frunk!)} Liter unter der vorderen Haube. Beim G6 sind es ${d.n(d.b.kofferraum!)} Liter, einen vorderen Stauraum führt der ADAC nicht auf. Ziehen dürfen sie ähnlich viel, ${d.n(d.xa.anhaenger!)} und ${d.n(d.xb.anhaenger!)} kg gebremst. Das Anschließen von Geräten an den Fahrzeugakku ist nur beim XPeng als Serie genannt, für Camper ein Argument.</p>
${d.daten}
<h2>Marke und Alternativen</h2>
<p>Das Model Y führt die Zulassungen mit ${d.n(d.a.kba)} Autos an, der G6 kam bis ${d.bis} auf ${d.n(d.b.kba)} und ist damit der gefragteste XPeng. Der zweite große Rivale aus China ist der BYD, siehe ${h.a('tesla-model-y-vs-byd-sealion-7', 'Model Y gegen Sealion 7')}. Wenn es kein Chinese sein soll, hilft ${h.a('tesla-model-y-vs-skoda-elroq', 'Model Y gegen Elroq')}. Alle Marken aus China mit Preisen stehen unter ${h.a('chinesische-elektroautos', 'chinesische Elektroautos')}.</p>`; },
  },
});
