import { defineDe } from '../../lib/guide-types';
import { duo } from '../../lib/duo';
export default defineDe({
  id: 'dacia-spring-vs-leapmotor-t03', kind: 'vergleich', modelle: ['dacia-spring', 'leapmotor-t03'],
  related: ['dacia-spring', 'leapmotor-t03', 'leapmotor-elektroautos'], sources: ['kba', 'adacWinter', 'bdew'],
  de: {
    title: 'Dacia Spring vs Leapmotor T03 2026: Preis und Laden',
    description: 'Dacia Spring vs Leapmotor T03 2026: 1.000 € Unterschied, Schnellladen ab Werk oder gegen Aufpreis, Reichweite im Winter, Kofferraum und Garantie im Duell.',
    h1: 'Dacia Spring vs Leapmotor T03: wer ist das bessere Billigauto?',
    intro: 'Im Duell Dacia Spring vs Leapmotor T03 trennen die beiden billigsten Elektroautos unserer Liste nur 1.000 €. Mit Steckdose zu Hause nehmen Sie den Spring, ohne eigene den T03: Er lädt ab Werk schnell.',
    nav: 'Spring vs T03', card: 'Die zwei billigsten Elektroautos der Liste: Schnellladen ab Werk gegen mehr Kofferraum und weniger Verbrauch.',
    resume: (h, ms) => { const d = duo(h, ms); return `Dacia Spring vs Leapmotor T03 ist das Duell am unteren Ende der Preisliste: Der Spring kostet ${d.e(d.a.preis)}, der T03 ${d.e(d.b.preis)}. Für die ${d.dP} mehr bekommen Sie beim Leapmotor einen Akku mit ${d.n(d.b.akku!, 1)} statt ${d.n(d.a.akku!, 1)} kWh und Schnellladen mit bis zu ${d.n(d.b.dc_kw!)} kW ohne Aufpreis; beim Dacia steckt der Schnellladeanschluss in einem Paket. Trotz des kleineren Akkus liegt der Spring mit ${d.n(d.a.wltp)} km nach WLTP nur ${d.dW} km hinter dem T03 mit ${d.n(d.b.wltp)} km, weil er mit ${d.n(d.a.verbrauch!, 1)} kWh je 100 km deutlich sparsamer fährt als der Leapmotor mit ${d.n(d.b.verbrauch!, 1)} kWh. Bei ${d.km} km im Jahr macht das nach unserer Rechnung rund ${d.dS} Strom aus. Beim Gepäck liegt der Dacia vorn: ${d.n(245)} Liter nach VDA-Norm gegen ${d.n(d.b.kofferraum!)}. Kurz gesagt: Der Spring ist der billigere Stadtwagen für Leute mit Steckdose, der T03 passt besser, wenn Sie auch unterwegs laden müssen.`; },
    faqs: (h, ms) => { const d = duo(h, ms); return [
      { q: 'Lohnt sich der Aufpreis für den Leapmotor T03 gegenüber dem Dacia Spring?', a: `Wenn Sie an öffentlichen Schnellladern laden wollen, meist ja: Der T03 bringt den Anschluss für ${d.e(d.b.preis)} mit, beim Spring kommt das Power-Paket zum Preis von ${d.e(d.a.preis)} hinzu. Laden Sie fast nur zu Hause oder bei der Arbeit, spart der Dacia beim Kauf ${d.dP} und danach jedes Jahr Strom.` },
      { q: 'Wie lange stehen Spring und T03 an der Schnellladesäule?', a: `Beide Hersteller messen nicht von 10 bis 80 %. Dacia nennt mit Power-Paket etwa 28 Minuten von 15 auf 80 % bei 50 kW, Leapmotor rund 36 Minuten von 30 auf 80 % bei ${d.n(d.b.dc_kw!)} kW. Die Zahlen lassen sich deshalb nicht direkt vergleichen; in unserer Tabelle steht die Ladezeit bei beiden als nicht veröffentlicht.` },
      { q: 'Wer gibt länger Garantie auf den Akku, Dacia oder Leapmotor?', a: `Laut ADAC-Autokatalog garantiert Dacia ${d.ag(d.a)}, Leapmotor ${d.ag(d.b)}. Der T03 ist hier also großzügiger, bei den Kilometern und bei der zugesagten Kapazität. Auf das übrige Auto geben beide ${d.g(d.a)}.` },
    ]; },
    body: (h, ms) => { const d = duo(h, ms); return `
<h2>Was im Grundpreis steckt</h2>
<p>Wer nur auf die große Zahl schaut, nimmt den Spring. Rechnen Sie aber zusammen, was Sie wirklich brauchen. Der ${h.a('leapmotor-t03', 'Leapmotor T03')} wird in Deutschland in einer einzigen Version verkauft, mit Gleichstromanschluss. Beim ${h.a('dacia-spring', 'Dacia Spring')} gehört das Schnellladen mit 50 kW zum Power-Paket, zusammen mit einem stärkeren Lader für die Wallbox. Ohne Paket lädt er wie der T03 mit ${d.n(d.a.ac_kw!, 1)} kW Wechselstrom: über Nacht genug, für eine Pause am Supermarkt zu wenig. Den Preis des Pakets nennt der Konfigurator; fragen Sie ihn ab, bevor Sie die beiden Listenpreise vergleichen.</p>
<h2>Platz: 23 cm machen viel aus</h2>
<p>Der T03 ist mit ${d.m(d.b.laenge)} m das kürzere Auto, der Spring misst ${d.m(d.a.laenge)} m. Das merkt man hinten: Dacia gibt ${d.n(d.a.kofferraum!)} Liter an, allerdings ohne Abdeckung gemessen, nach der VDA-Norm sind es 245 Liter. Leapmotor nennt ${d.n(d.b.kofferraum!)} Liter. Mit umgeklappter Rückbank stehen laut ADAC ${d.n(d.xa.kofferMax!)} gegen ${d.n(d.xb.kofferMax!)} Liter. Der Spring hat ${d.n(d.a.sitze!)} Sitzplätze; für den T03 haben wir keine Angabe in der Preisliste gefunden. Beide dürfen rund 300 kg zuladen, vier Erwachsene mit Koffern sind damit schon an der Grenze.</p>
<h2>Im Winter und auf der Landstraße</h2>
<p>Um 0 °C bleiben rechnerisch etwa ${d.w(d.a)} km beim Dacia und ${d.w(d.b)} km beim Leapmotor, auf Kurzstrecke bei −7 °C noch ${d.f(d.a)} und ${d.f(d.b)} km. Für Pendelwege reicht das bei beiden. Schnell sind sie nicht: ${d.n(d.xa.null100!, 1)} und ${d.n(d.xb.null100!, 1)} Sekunden bis 100 km/h, und bei ${d.n(d.xa.vmax!)} km/h ist für beide Schluss. Für regelmäßige Autobahnfahrten lohnt der Blick auf ein größeres Modell unter ${h.a('elektroauto-unter-30000-euro', '30.000 Euro')}.</p>
${d.daten}
<h2>Was beide im Alltag kosten</h2>
<p>Im Jahr rechnen wir mit rund ${d.s(d.a)} Strom für den Spring und ${d.s(d.b)} für den T03, bei ${d.km} km und überwiegend Laden zu Hause. Für den T03 läuft laut Preisliste bis Jahresende eine Leasingaktion; ob eine solche Rate gut ist, prüfen Sie mit dem ${h.a('elektroauto-leasing', 'Leasingrechner')}. Wer vier Türen und fünf Plätze sucht, findet den dritten Billigwagen im ${h.a('dacia-spring-vs-citroen-e-c3', 'Vergleich Spring gegen ë-C3')}.</p>`; },
  },
});
