import { defineDe } from '../../lib/guide-types';
import { duo } from '../../lib/duo';
export default defineDe({
  id: 'tesla-model-y-vs-byd-sealion-7', kind: 'vergleich', modelle: ['tesla-model-y', 'byd-sealion-7'],
  related: ['tesla-model-y', 'byd-elektroautos', 'tesla-model-y-vs-xpeng-g6', 'elektro-suv'], sources: ['kba', 'adacWinter', 'bdew'],
  de: {
    title: 'Tesla Model Y vs BYD Sealion 7 2026: 10.000 € Abstand',
    description: 'Tesla Model Y vs BYD Sealion 7 2026: Der BYD hat den größeren Akku, kostet 10.000 € mehr und fährt kürzer. Verbrauch, Laden, Kofferraum und Garantie erklärt.',
    h1: 'Tesla Model Y vs BYD Sealion 7: warum kostet der BYD mehr?',
    intro: 'Im Duell Tesla Model Y vs BYD Sealion 7 ist ausnahmsweise der Chinese das teure Auto. Nach Zahlen gewinnt der Tesla; für den BYD spricht vor allem die längere Garantie.',
    nav: 'Model Y vs Sealion 7', card: 'Größerer Akku, höherer Preis, weniger Reichweite: wann der BYD trotzdem passt.',
    resume: (h, ms) => { const d = duo(h, ms); return `Im Vergleich Tesla Model Y vs BYD Sealion 7 kostet der Tesla ${d.e(d.a.preis)} und der BYD ${d.e(d.b.preis)}. Für ${d.dP} mehr bekommen Sie beim Sealion 7 einen deutlich größeren Akku, ${d.n(d.b.akku!, 1)} gegen ${d.n(d.a.akku!)} kWh, aber nicht mehr Strecke: ${d.n(d.b.wltp)} km nach WLTP, das Model Y schafft ${d.n(d.a.wltp)} km. Der BYD verbraucht eben ${d.n(d.b.verbrauch!, 1)} kWh je 100 km, der Tesla ${d.n(d.a.verbrauch!, 1)} kWh. Im Jahr macht das bei ${d.km} km rund ${d.dS} Stromkosten aus. Auch beim Laden liegt der Tesla vorn, ${d.n(d.a.dc_min!)} statt ${d.n(d.b.dc_min!)} Minuten von 10 auf 80 %, und beim Kofferraum mit ${d.n(d.a.kofferraum!)} gegen ${d.n(d.b.kofferraum!)} Liter. Für den BYD sprechen die längere Garantie, serienmäßige Stromabgabe an Geräte und sein Innenraum. Nach Zahlen gewinnt das Model Y deutlich. Der Sealion 7 ist die Wahl für Käufer, die bewusst keinen Tesla wollen.`; },
    faqs: (h, ms) => { const d = duo(h, ms); return [
      { q: 'Warum fährt der BYD Sealion 7 trotz größerem Akku nicht weiter?', a: `Weil er mehr Strom braucht. ${d.n(d.b.verbrauch!, 1)} kWh je 100 km sind fast die Hälfte mehr als beim Model Y mit ${d.n(d.a.verbrauch!, 1)} kWh. Er wiegt laut ADAC ${d.n(d.xb.gewicht!)} kg, der Tesla ${d.n(d.xa.gewicht!)} kg. Der zusätzliche Akku gleicht den Mehrverbrauch nicht aus, am Ende fehlen ${d.dW} km.` },
      { q: 'Zieht der Sealion 7 einen Wohnwagen so gut wie das Model Y?', a: `Nein. Der ADAC nennt für den BYD ${d.n(d.xb.anhaenger!)} kg gebremste Anhängelast, für das Model Y ${d.n(d.xa.anhaenger!)} kg. Einen typischen Wohnwagen ziehen Sie mit dem Sealion 7 damit nicht. Auf dem Dach sind bei beiden ${d.n(d.xa.dachlast!)} kg erlaubt. Für schwere Anhänger kommen eher BMW iX3 oder Mercedes GLC in Frage.` },
      { q: 'Welche Garantie gibt BYD auf den Akku des Sealion 7?', a: `Laut ADAC-Autokatalog ${d.ag(d.b)}. Tesla sagt beim Model Y in der Einstiegsversion ${d.ag(d.a)} zu. Auch auf das ganze Auto ist BYD großzügiger: ${d.g(d.b)} gegen ${d.g(d.a)}. Wer viele Kilometer im Jahr fährt, hat beim BYD länger Schutz.` },
    ]; },
    body: (h, ms) => { const d = duo(h, ms); return `
<h2>Ein ungewöhnliches Preisverhältnis</h2>
<p>Aus China erwartet man das günstigere Auto. Beim Sealion 7 ist es umgekehrt, weil Tesla mit dem einfachen ${h.a('tesla-model-y', 'Model Y')} sehr tief einsteigt. Je Kilometer Reichweite zahlen Sie beim BYD ${d.je(d.b)}, beim Tesla ${d.je(d.a)}. Rabatte können das Bild verschieben; wir nennen nur Listenpreise. Holen Sie beim BYD-Händler deshalb immer ein konkretes Angebot ein, bevor Sie ihn von der Liste streichen.</p>
<h2>Fahrleistungen und Komfort</h2>
<p>Bei der Leistung tun sich beide wenig, ${d.n(d.b.kw!)} kW im BYD, ${d.n(d.a.kw!)} kW im Tesla. ${d.n(d.xb.null100!, 1)} gegen ${d.n(d.xa.null100!, 1)} Sekunden bis 100 km/h sind im Alltag kaum zu spüren. Der Sealion 7 ist ${d.dL} cm länger und ebenfalls ein reiner Fünfsitzer, während es das Model Y in einer teureren Version auch mit sieben Plätzen gibt. Wer Tasten und ein Display hinter dem Lenkrad vermisst, sollte beide unbedingt Probe sitzen.</p>
<h2>Laden zu Hause und unterwegs</h2>
<p>An der Wallbox nehmen beide ${d.n(d.a.ac_kw!)} kW auf. Weil der BYD mehr Energie speichert, dauert eine volle Ladung dort länger: rechnerisch gut ${d.n(Math.floor(d.b.akku! / d.b.ac_kw!))} gegen ${d.n(Math.floor(d.a.akku! / d.a.ac_kw!))} Stunden. Unterwegs kommt erschwerend hinzu, dass der Sealion 7 in der Basis nur ${d.n(d.b.dc_kw!)} kW Gleichstrom annimmt. Für Vielfahrer ist das der schwächste Punkt des Wagens. Bei 0 °C bleiben rechnerisch ${d.w(d.b)} km, beim Tesla ${d.w(d.a)} km.</p>
${d.daten}
<h2>Wer sollte den BYD nehmen?</h2>
<p>Wer viel Garantie will, unterwegs Geräte am Auto betreibt und den Tesla aus Prinzip ausschließt. Sonst gibt es bei BYD selbst das bessere Angebot: Der kürzere Atto 3 Evo fährt weiter und kostet weniger, siehe ${h.a('byd-atto-3-vs-skoda-elroq', 'Atto 3 gegen Elroq')}. Die ganze Palette zeigt ${h.a('byd-elektroautos', 'BYD Elektroauto')}. Deutlich schneller lädt der XPeng im ${h.a('tesla-model-y-vs-xpeng-g6', 'Vergleich Model Y gegen G6')}.</p>`; },
  },
});
