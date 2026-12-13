import { defineDe } from '../../lib/guide-types';
import { duo } from '../../lib/duo';
export default defineDe({
  id: 'bmw-ix3-vs-mercedes-glc', kind: 'vergleich', modelle: ['bmw-ix3', 'mercedes-glc'],
  related: ['mercedes-elektroautos', 'elektro-suv', 'elektroauto-reichweite', 'vergleich-model-y-enyaq-ix1'], sources: ['kba', 'adacWinter', 'ionity'],
  de: {
    title: 'BMW iX3 vs Mercedes GLC 2026: elektrisch im Vergleich',
    description: 'BMW iX3 vs Mercedes GLC 2026: Elektro-SUV ab 63.400 € mit fast gleicher Reichweite. Laden mit 800 Volt, Anhängelast, Kofferraum und die Versionen mit 800 km.',
    h1: 'BMW iX3 vs Mercedes GLC: das Duell der großen Elektro-SUV',
    intro: 'Im Vergleich BMW iX3 vs Mercedes GLC trennen 1.336 € und fünf Kilometer die Grundversionen. Die Unterschiede stecken im Gepäck, im Anhänger und in der nächsten Akkustufe.',
    nav: 'iX3 vs GLC', card: 'Zwei elektrische SUV mit 800 Volt: gleich weit, gleich schnell geladen, verschieden praktisch.',
    resume: (h, ms) => { const d = duo(h, ms); return `BMW iX3 vs Mercedes GLC ist das engste Duell unserer Liste. Der iX3 40 kostet ${d.e(d.a.preis)}, der GLC 250 mit Elektroantrieb ${d.e(d.b.preis)}. Nach WLTP fahren sie ${d.n(d.a.wltp)} und ${d.n(d.b.wltp)} km weit, am Schnelllader vergehen ${d.n(d.a.dc_min!)} und ${d.n(d.b.dc_min!)} Minuten von 10 auf 80 %. Der Mercedes ist praktischer: ${d.n(d.b.kofferraum!)} statt ${d.n(d.a.kofferraum!)} Liter hinten, ${d.n(d.xb.frunk!)} statt ${d.n(d.xa.frunk!)} Liter unter der vorderen Haube und ${d.n(d.xb.anhaenger!)} kg Anhängelast gegen ${d.n(d.xa.anhaenger!)} kg. Der BMW gewinnt eine Stufe höher. Als iX3 50 kommt er für ${d.e(d.a.max_preis!)} auf ${d.n(d.a.max_wltp!)} km, der GLC als ${d.b.max_version} für ${d.e(d.b.max_preis!)} auf ${d.n(d.b.max_wltp!)} km. Wer die größte Reichweite sucht, nimmt also den BMW. Wer viel einlädt oder zieht, fährt mit dem Mercedes besser. In der Grundversion entscheidet der Geschmack.`; },
    faqs: (h, ms) => { const d = duo(h, ms); return [
      { q: 'Welcher Elektro-SUV zieht mehr, BMW iX3 oder Mercedes GLC?', a: `Der Mercedes. Für den GLC 250 nennt der ADAC ${d.n(d.xb.anhaenger!)} kg gebremste Anhängelast, für den iX3 40 ${d.n(d.xa.anhaenger!)} kg. Mit Allradantrieb sind es beim GLC laut Mercedes sogar 2.400 kg. Rechnen Sie mit Wohnwagen mit deutlich mehr Verbrauch und entsprechend kürzeren Etappen; die WLTP-Werte gelten ohne Anhänger.` },
      { q: 'Schafft der BMW iX3 wirklich 800 Kilometer?', a: `Nach WLTP ja, aber nur als iX3 50 xDrive: ${d.n(d.a.max_wltp!)} km für ${d.e(d.a.max_preis!)}. Im Winter um 0 °C bleiben nach unserem Abschlag etwa ${d.n(Math.round((d.a.max_wltp! * (1 - h.M.abschlag('winter') / 100)) / 10) * 10)} km. Auf der Autobahn bei hohem Tempo sind es weniger. Der hier verglichene iX3 40 kommt nach Norm auf ${d.n(d.a.wltp)} km.` },
      { q: 'Wie sieht es bei iX3 und GLC mit der Garantie aus?', a: `Beim BMW führt der ADAC keine allgemeine Herstellergarantie auf, es gilt die gesetzliche Gewährleistung des Händlers. Mercedes gibt ${d.g(d.b)}. Für den Akku sagen beide dasselbe zu: ${d.ag(d.a)}. Fragen Sie beim BMW-Händler nach dem Preis einer Anschlussgarantie, bevor Sie die Angebote vergleichen.` },
    ]; },
    body: (h, ms) => { const d = duo(h, ms); return `
<h2>Neue Technik auf beiden Seiten</h2>
<p>Beide Hersteller haben für diese Autos mit 800 Volt neu angefangen. Das sieht man an der Ladesäule: ${d.n(d.a.dc_kw!)} kW nimmt der BMW in der Grundversion auf, ${d.n(d.b.dc_kw!)} kW der Mercedes. Solche Werte erreichen Sie nur an sehr starken Säulen, zum Beispiel bei ${h.src('ionity', 'Ionity')}. Zu Hause laden beide mit ${d.n(d.a.ac_kw!)} kW; gegen Aufpreis gibt es einen Lader mit 22 kW, der sich nur an passenden öffentlichen Säulen lohnt.</p>
<h2>Gepäck, Hund, Wohnwagen</h2>
<p>Hier hat der GLC in jeder Zeile etwas mehr: ${d.dK} Liter Kofferraum, ${d.n(d.xb.frunk! - d.xa.frunk!)} Liter vorn, ${d.n(d.xb.zuladung! - d.xa.zuladung!)} kg Zuladung. Bei umgeklappter Bank ist es wieder ein Gleichstand, ${d.n(d.xa.kofferMax!)} und ${d.n(d.xb.kofferMax!)} Liter. Der Mercedes ist dafür ${d.dL} cm länger und ${d.n(d.xb.gewicht! - d.xa.gewicht!)} kg schwerer. Im Parkhaus merkt man beide; die Breite von rund ${d.m(d.xa.breite)} m ohne Spiegel sollten Sie vorher mit dem eigenen Stellplatz abgleichen.</p>
<h2>Die nächste Stufe entscheidet</h2>
<p>Viele Käufer dieser Klasse nehmen nicht die Grundversion. Beim BMW kostet der Schritt zum iX3 50 ${d.e(d.a.max_preis! - d.a.preis)} und bringt ${d.n(d.a.max_wltp! - d.a.wltp)} km sowie Allradantrieb. Bei Mercedes zahlen Sie für die weiteste Version ${d.e(d.b.max_preis! - d.b.preis)} mehr und gewinnen ${d.n(d.b.max_wltp! - d.b.wltp)} km. Wer Reichweite kauft, bekommt sie in München billiger als in Stuttgart.</p>
${d.daten}
<h2>Kosten und Zulassungen</h2>
<p>Im Jahr fallen bei ${d.km} km rund ${d.s(d.a)} Strom für den BMW und ${d.s(d.b)} für den Mercedes an. Im Winter um 0 °C rechnen wir mit ${d.w(d.a)} und ${d.w(d.b)} km. Bis ${d.bis} zählte das Kraftfahrt-Bundesamt ${d.n(d.b.kba)} elektrische GLC und ${d.n(d.a.kba)} iX3. Den Audi Q6 e-tron stellen Sie im ${h.a('eigener-vergleich', 'eigenen Vergleich')} daneben. Andere Elektroautos der Marke zeigt ${h.a('mercedes-elektroautos', 'Mercedes Elektroauto')}, die Liste nach ${h.a('elektroauto-reichweite', 'Reichweite')} ordnet beide unter allen Modellen ein.</p>`; },
  },
});
