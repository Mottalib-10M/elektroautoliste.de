import { defineDe } from '../../lib/guide-types';
import { duo } from '../../lib/duo';
export default defineDe({
  id: 'dacia-spring-vs-citroen-e-c3', kind: 'vergleich', modelle: ['dacia-spring', 'citroen-e-c3'],
  related: ['dacia-spring', 'citroen-e-c3', 'dacia-spring-vs-leapmotor-t03', 'guenstige-elektroautos'], sources: ['kba', 'adacWinter', 'bdew'],
  de: {
    title: 'Dacia Spring vs Citroën ë-C3 2026: Preis, Platz, Sitze',
    description: 'Dacia Spring vs Citroën ë-C3 2026: vier oder fünf Sitze, Reichweite der Basis, Aufpreis fürs Schnellladen, die Förderprämie von Citroën und der größere Akku.',
    h1: 'Dacia Spring vs Citroën ë-C3: vier Sitze oder fünf?',
    intro: 'Im Vergleich Dacia Spring vs Citroën ë-C3 ist der eine der billigste Neuwagen der Liste, der andere ein vollwertiger Fünfsitzer. Allein in der Stadt genügt der Spring, mit Mitfahrern hinten der ë-C3.',
    nav: 'Spring vs ë-C3', card: 'Billigster Viersitzer gegen günstigen Fünfsitzer: Was der Citroën mehr kann und was er mehr verbraucht.',
    resume: (h, ms) => { const d = duo(h, ms); return `Beim Vergleich Dacia Spring vs Citroën ë-C3 liegen zwischen den Einstiegspreisen ${d.dP}: ${d.e(d.a.preis)} für den Spring, ${d.e(d.b.preis)} für den ë-C3 mit kleinem Akku. Der Citroën ist das erwachsenere Auto. Er hat ${d.n(d.b.sitze!)} statt ${d.n(d.a.sitze!)} Sitze, ${d.n(d.b.kw!)} statt ${d.n(d.a.kw!)} kW und ist ${d.dL} cm länger. Weiter kommt trotzdem der Dacia: ${d.n(d.a.wltp)} km nach WLTP gegen ${d.n(d.b.wltp)} km, denn er braucht nur ${d.n(d.a.verbrauch!, 1)} kWh je 100 km, der ë-C3 ${d.n(d.b.verbrauch!, 1)} kWh. Schnellladen ist in beiden Grundversionen nicht dabei und kostet extra. Wer mehr Strecke braucht, schaut beim Citroën auf den größeren Akku: ${d.e(d.b.max_preis!)} für ${d.n(d.b.max_wltp!)} km, dann mit Schnellladen ab Werk. Für eine Person im Stadtverkehr genügt der Spring. Sobald regelmäßig Kinder oder Freunde hinten sitzen, ist der ë-C3 sein Geld wert.`; },
    faqs: (h, ms) => { const d = duo(h, ms); return [
      { q: 'Was kostet Schnellladen beim ë-C3 und beim Dacia Spring extra?', a: `Citroën verlangt laut Preisliste 500 € für den Gleichstromanschluss der Basisversion, er lädt dann mit höchstens ${d.n(d.b.dc_option_kw!)} kW. Dacia bündelt Schnellladen mit ${d.n(d.a.dc_option_kw!)} kW und einen stärkeren Wallbox-Lader in einem Paket. Beim ë-C3 mit großem Akku sind bis zu 100 kW dagegen serienmäßig, das spart die Überlegung.` },
      { q: 'Wie viel Förderprämie gibt Citroën beim ë-C3 selbst dazu?', a: `Bis zum ${h.date('2026-12-31')} verspricht Citroën allen Privatkunden eine eigene Prämie von 3.000 €. Steht Ihnen vom Staat mehr zu, gleicht Citroën die Differenz bis zu weiteren 3.000 € aus. Rechnerisch sinkt der ë-C3 damit auf ${d.e(d.b.preis - 3000)}. Dacia wirbt ebenfalls mit einem niedrigen Preis, zieht dort aber die staatliche Förderung ab.` },
      { q: 'Passen drei Kinder in den Citroën ë-C3 oder den Dacia Spring?', a: `In den Spring nicht, er ist nur für ${d.n(d.a.sitze!)} Personen zugelassen. Der ë-C3 hat ${d.n(d.b.sitze!)} Plätze und ist laut ADAC mit ${d.m(d.xb.breite)} m rund neun Zentimeter breiter. Ob drei Kindersitze nebeneinander passen, sollten Sie trotzdem mit den eigenen Sitzen im Autohaus ausprobieren.` },
    ]; },
    body: (h, ms) => { const d = duo(h, ms); return `
<h2>Zwei Ideen vom billigen Auto</h2>
<p>Dacia spart an Größe, Gewicht und Leistung. Laut ADAC wiegt der Spring ${d.n(d.xa.gewicht!)} kg, der ë-C3 ${d.n(d.xb.gewicht!)} kg. Das erklärt, warum der Dacia mit einem kleineren Akku weiter kommt. Citroën baut ein normales Auto und spart am Akku: ${d.n(d.b.akku!, 1)} kWh in der Grundversion, das ist kaum mehr als im Spring. Im Winter um 0 °C bleiben davon rechnerisch ${d.w(d.b)} km, beim Dacia ${d.w(d.a)} km. Wer am Montag losfährt und erst am Freitag wieder lädt, merkt das.</p>
<h2>Kofferraum und Rückbank</h2>
<p>Im Datenblatt stehen ${d.n(d.b.kofferraum!)} Liter für den Citroën und ${d.n(d.a.kofferraum!)} Liter für den Dacia. Beide Werte sind mit Vorsicht zu lesen, denn Citroën nennt auf der Modellseite nur 310 Liter unter der Hutablage, Dacia nach VDA-Norm 245 Liter. Der Abstand bleibt: Ein Kinderwagen passt in den ë-C3 eher ohne umgeklappte Lehne. Auch beim Gewicht hat er Reserven, er darf ${d.n(d.xb.zuladung!)} kg zuladen, der Spring ${d.n(d.xa.zuladung!)} kg.</p>
<h2>Wann der große ë-C3 die bessere Rechnung ist</h2>
<p>Zwischen dem Spring und dem ë-C3 mit großem Akku liegen ${d.e(d.b.max_preis! - d.a.preis)}. Dafür fährt der Citroën ${d.n(d.b.max_wltp! - d.a.wltp)} km weiter und lädt unterwegs zügig. Addiert man beim Spring das Paket fürs Schnellladen, schrumpft der Abstand. Für Vielfahrer ohne eigene Steckdose ist diese Version oft vernünftiger als jede der beiden Grundversionen.</p>
${d.daten}
<h2>Laufende Kosten und Alternativen</h2>
<p>Der Verbrauch macht bei ${d.km} km im Jahr rund ${d.dS} Unterschied: ${d.s(d.a)} für den Spring, ${d.s(d.b)} für den ë-C3. Den Kaufpreis nach staatlicher Förderung zeigt der ${h.a('praemie-rechner', 'Prämienrechner')}. Gefällt Ihnen der Citroën, aber die Reichweite nicht, vergleichen Sie ihn mit dem ${h.a('renault-5-vs-citroen-e-c3', 'Renault 5')}. Ein weiterer billiger Viersitzer ist der Twingo, siehe ${h.a('dacia-spring-vs-renault-twingo', 'Spring gegen Twingo')}.</p>`; },
  },
});
