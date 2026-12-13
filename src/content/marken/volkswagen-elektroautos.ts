import { defineDe } from '../../lib/guide-types';
import type { Helpers } from '../../lib/guide-types';
import type { Modell } from '../../lib/engine/params';
import { winterKm, stromMild } from '../../lib/vergleich';

const v = (h: Helpers, ms: Modell[]) => {
  const [k, l] = ms; // k = ID.3 Neo (kompakt), l = ID.7 (Limousine)
  const luecke = l.preis - k.preis;
  const neoMax = k.max_wltp ?? k.wltp, neoMaxPreis = k.max_preis ?? k.preis;
  const neoUeberholt = neoMax > l.wltp && neoMaxPreis < l.preis;
  const sk = stromMild(k), sl = stromMild(l);
  return { k, l, luecke, neoMax, neoMaxPreis, neoUeberholt, sk, sl, bis: h.M.KBA.bis_text.de };
};

export default defineDe({
  id: 'volkswagen-elektroautos', kind: 'marke', modelle: ['vw-id3', 'vw-id7'],
  related: ['vw-id3', 'vw-id7', 'vw-id3-vs-cupra-born', 'tesla-model-3-vs-vw-id7', 'elektroauto-reichweite'],
  sources: ['kba', 'adacWinter', 'bdew'],
  de: {
    title: 'VW Elektroauto 2026: ID.3 Neo und ID.7, Preise und Daten',
    description: 'VW Elektroauto 2026: ID.3 Neo ab 33.995 € und ID.7 ab 54.505 €. Reichweite, Akku, Laden, Neuzulassungen und welcher Volkswagen für welchen Fahrer passt.',
    h1: 'VW Elektroauto: ID.3 Neo und ID.7 in Zahlen',
    intro: 'Welches VW Elektroauto passt? Hier stehen der kompakte ID.3 Neo und die große Limousine ID.7 im Vergleich, darunter alle weiteren Modelle.',
    nav: 'Volkswagen', card: 'ID.3 Neo und ID.7: Preisabstand, Reichweite, Laden und Zulassungszahlen der beiden VW-Elektroautos.',
    resume: (h, ms) => { const x = v(h, ms); return `Zwischen ID.3 Neo und ID.7 ist das günstigere VW Elektroauto der ${h.name(x.k)} ab ${h.eur(x.k.preis)} als ${x.k.version}; der ${h.name(x.l)} beginnt bei ${h.eur(x.l.preis)} als ${x.l.version}. Zwischen beiden liegen ${h.eur(x.luecke)}, und das ist mehr als nur ein Ausstattungsschritt: Der ID.7 hat mit ${h.num(x.l.akku ?? 0)} kWh einen deutlich größeren nutzbaren Akku als der ID.3 Neo mit ${h.num(x.k.akku ?? 0)} kWh und fährt nach WLTP ${h.num(x.l.wltp)} statt ${h.num(x.k.wltp)} km. An der Schnellladesäule nimmt er bis zu ${h.num(x.l.dc_kw ?? 0)} kW auf, der ID.3 Neo bis zu ${h.num(x.k.dc_kw ?? 0)} kW. Beim Kraftfahrt-Bundesamt ${Math.abs(x.k.kba - x.l.kba) < 0.05 * x.k.kba ? 'liegen beide fast gleichauf' : 'liegen sie klar auseinander'}: ${h.num(x.k.kba)} neue ID.3 und ${h.num(x.l.kba)} neue ID.7 von Januar bis ${x.bis}. Wichtig für den Preisvergleich: Volkswagen zieht eine eigene ID. Kaufprämie im Konfigurator nicht ab, die genannten Listenpreise gelten also vor diesem Nachlass des Herstellers.`; },
    faqs: (h, ms) => { const x = v(h, ms); return [
      { q: 'Wie groß ist der Preisunterschied zwischen VW ID.3 Neo und VW ID.7?', a: `In der jeweils günstigsten Version beträgt er ${h.eur(x.luecke)}: ${h.eur(x.k.preis)} für den ${x.k.version} gegen ${h.eur(x.l.preis)} für den ID.7 ${x.l.version}. Je Kilometer WLTP-Reichweite kostet der ID.3 Neo ${h.eur(h.M.euroJeKm(x.k), 2)}, der ID.7 ${h.eur(h.M.euroJeKm(x.l), 2)}. Die Kaufprämie von Volkswagen kommt bei beiden noch hinzu.` },
      { q: 'Fährt der VW ID.3 Neo mit großem Akku weiter als der ID.7 Pro?', a: x.neoUeberholt ? `Ja, nach Datenblatt. Der ${x.k.max_version} kommt nach WLTP auf ${h.num(x.neoMax)} km und kostet ${h.eur(x.neoMaxPreis)}. Der ID.7 in der Einstiegsversion schafft ${h.num(x.l.wltp)} km für ${h.eur(x.l.preis)}. Wer vor allem Reichweite sucht und auf die Größe der Limousine verzichten kann, spart mit dem ID.3 Neo also Geld.` : `Nein. Der ${x.k.max_version} kommt nach WLTP auf ${h.num(x.neoMax)} km für ${h.eur(x.neoMaxPreis)}, der ID.7 in der Einstiegsversion auf ${h.num(x.l.wltp)} km für ${h.eur(x.l.preis)}. Die Limousine bleibt die Wahl für die längsten Strecken ohne Ladestopp.` },
      { q: 'Wie viele Sitzplätze haben VW ID.3 Neo und ID.7?', a: `Die Zahl der Sitzplätze ist in den Quellen, die wir für ID.3 Neo und ID.7 ausgewertet haben, nicht veröffentlicht. Wir tragen sie deshalb nicht ein. Belegt sind Länge und Kofferraum: ${h.num((x.k.laenge ?? 0) / 1000, 2)} m und ${h.num(x.k.kofferraum ?? 0)} Liter beim ID.3 Neo, ${h.num((x.l.laenge ?? 0) / 1000, 2)} m und ${h.num(x.l.kofferraum ?? 0)} Liter beim ID.7.` },
    ]; },
    body: (h, ms) => { const x = v(h, ms); return `
<h2>Kompakt oder Langstrecke: so teilt VW sein Elektroauto-Angebot</h2>
<p>Volkswagen besetzt mit ID.3 Neo und ID.7 zwei sehr verschiedene Plätze. Der ID.3 Neo ist mit ${h.num((x.k.laenge ?? 0) / 1000, 2)} m ein Kompaktwagen für Stadt und Pendelstrecke, der ID.7 mit ${h.num((x.l.laenge ?? 0) / 1000, 2)} m eine Reiselimousine. Der Längenunterschied von ${h.num(((x.l.laenge ?? 0) - (x.k.laenge ?? 0)) / 10)} cm schlägt sich im Kofferraum nieder: ${h.num(x.l.kofferraum ?? 0)} gegen ${h.num(x.k.kofferraum ?? 0)} Liter. Beide haben Hinterradantrieb und laden zu Hause mit ${h.num(x.k.ac_kw ?? 0)} kW.</p>
<h2>Was der ID.7 für ${h.eur(x.luecke)} mehr bietet</h2>
<p>Der Aufpreis kauft vor allem Energie. ${h.num((x.l.akku ?? 0) - (x.k.akku ?? 0))} kWh mehr nutzbarer Akku ergeben ${h.num(x.l.wltp - x.k.wltp)} km mehr WLTP-Reichweite und, im Winter um 0 °C gerechnet, etwa ${h.num(winterKm(x.l))} statt ${h.num(winterKm(x.k))} km. ${x.l.verbrauch !== null && x.k.verbrauch !== null ? (x.l.verbrauch > x.k.verbrauch ? `Erstaunlich wenig steigt dabei der Verbrauch: ${h.num(x.l.verbrauch, 1)} kWh je 100 km beim ID.7, ${h.num(x.k.verbrauch, 1)} kWh beim ID.3 Neo.` : `Der Verbrauch liegt beim ID.7 mit ${h.num(x.l.verbrauch, 1)} kWh je 100 km sogar nicht höher als beim ID.3 Neo mit ${h.num(x.k.verbrauch, 1)} kWh.`) : ''} ${x.sk !== null && x.sl !== null ? `Bei ${h.num(h.M.KM_STANDARD)} km im Jahr und überwiegendem Laden zu Hause liegen die Stromkosten bei rund ${h.eur(x.sk)} für den ID.3 Neo und ${h.eur(x.sl)} für den ID.7, der Unterschied im Unterhalt ist also klein.` : ''}</p>
<h2>VW Elektroauto mit großem Akku: ID.3 Neo Life oder ID.7?</h2>
<p>${x.neoUeberholt ? `Hier wird es interessant. Der ${x.k.max_version} kostet ${h.eur(x.neoMaxPreis)} und kommt nach WLTP auf ${h.num(x.neoMax)} km, also ${h.num(x.neoMax - x.l.wltp)} km weiter als der ID.7 in der Einstiegsversion, und das für ${h.eur(x.l.preis - x.neoMaxPreis)} weniger.` : `Der ${x.k.max_version} kostet ${h.eur(x.neoMaxPreis)} und kommt nach WLTP auf ${h.num(x.neoMax)} km; der ID.7 in der Einstiegsversion liegt mit ${h.num(x.l.wltp)} km darüber.`} Wer die Reichweite der Limousine will, aber nicht ihre Länge braucht, sollte beide Angebote nebeneinander legen. Der ID.7 selbst geht als ${x.l.max_version} noch weiter: ${h.num(x.l.max_wltp ?? 0)} km für ${h.eur(x.l.max_preis ?? 0)}.</p>
<h2>Kaufprämie von VW und Förderung des Bundes</h2>
<p>Volkswagen wirbt für beide Modelle mit einer eigenen ID. Kaufprämie, die im Konfiguratorpreis nicht enthalten ist; die Höhe unterscheidet sich je Modell und Version, fragen Sie sie beim Händler schriftlich ab. Unabhängig davon kann die staatliche Förderung dazukommen, deren Betrag vom Haushalt abhängt; den eigenen Betrag rechnet der ${h.a('praemie-rechner', 'Prämienrechner')} aus.</p>
<h2>VW in den Vergleichen</h2>
<p>Den ID.3 Neo stellen wir dem ${h.a('vw-id3-vs-renault-5', 'Renault 5 E-Tech')} gegenüber, der ${h.eur(Math.abs(x.k.preis - h.m('renault-5').preis))} ${h.m('renault-5').preis < x.k.preis ? 'weniger' : 'mehr'} kostet, und in ${h.a('vw-id3-vs-cupra-born', 'ID.3 gegen Born')} dem Konzernbruder von Cupra. Der neue ID. Polo trifft auf ${h.a('renault-5-vs-vw-id-polo', 'den Renault 5')} und ${h.a('vw-id-polo-vs-cupra-raval', 'den Cupra Raval')}. Der ID.7 trifft auf das ${h.a('tesla-model-3-vs-vw-id7', 'Tesla Model 3')}, das ${h.eur(Math.abs(x.l.preis - h.m('tesla-model-3').preis))} ${h.m('tesla-model-3').preis < x.l.preis ? 'weniger' : 'mehr'} kostet. Die Einzelseiten zum ${h.a('vw-id3', 'ID.3 Neo')} und zum ${h.a('vw-id7', 'ID.7')} nennen alle Quellen und die Spannen der WLTP-Werte.</p>`; },
  },
});
