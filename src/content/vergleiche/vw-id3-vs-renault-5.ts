import { defineDe } from '../../lib/guide-types';
import type { Helpers } from '../../lib/guide-types';
import type { Modell } from '../../lib/engine/params';
import { winterKm, stromMild } from '../../lib/vergleich';

const v = (h: Helpers, [i, r]: Modell[]) => {
  const kuerzer = (i.laenge ?? 0) <= (r.laenge ?? 0) ? i : r, laenger = kuerzer === i ? r : i;
  const cm = Math.abs((i.laenge ?? 0) - (r.laenge ?? 0)) / 10;
  const billig = i.preis <= r.preis ? i : r, teuer = billig === i ? r : i;
  const ex = h.P.exemple.valeurs;
  const proKm = (m: Modell) => h.M.euroJeKm(m);
  // Akkus, mit denen die Version mit großer Batterie fährt, stehen nur im Versionsnamen; hier zählen Preis und WLTP
  const sprung = (m: Modell) => ({ euro: (m.max_preis ?? m.preis) - m.preis, km: (m.max_wltp ?? m.wltp) - m.wltp });
  const antrieb = (m: Modell) => (m.antrieb === 'FWD' ? 'Frontantrieb' : m.antrieb === 'RWD' ? 'Hinterradantrieb' : 'Allradantrieb');
  const stunden = (m: Modell) => (m.akku && m.ac_kw ? m.akku / m.ac_kw : 0);
  return { antrieb, stunden, i, r, kuerzer, laenger, cm, billig, teuer, ex, proKm, sprung };
};

export default defineDe({
  id: 'vw-id3-vs-renault-5', kind: 'vergleich', modelle: ['vw-id3', 'renault-5'],
  related: ['vw-id3', 'renault-5', 'renault-5-vs-dacia-spring', 'renault-5-vs-mini-cooper-e'],
  sources: ['kba', 'adacWinter', 'ionity', 'bdew'],
  de: {
    title: 'ID.3 vs Renault 5 2026: Stadtauto oder Kompaktwagen?',
    description: 'ID.3 vs Renault 5 2026: der kleine Renault gegen den kompakten VW, mit Preis, Länge zum Parken, Reichweite, Laden auf der Autobahn und den größeren Akkus.',
    h1: 'ID.3 vs Renault 5: wie viel Auto brauchen Sie?',
    intro: 'Der eine ist ein Kleinwagen, der andere ein Kompakter. Trotzdem landen viele beim Vergleich ID.3 vs Renault 5, weil beide als erstes und einziges Elektroauto im Haushalt in Frage kommen.',
    nav: 'ID.3 vs Renault 5',
    card: 'VW ID.3 oder Renault 5: Kleinwagen für die Stadt oder Kompakter für längere Fahrten.',
    resume: (h, ms) => { const x = v(h, ms); return `Im Vergleich ID.3 vs Renault 5 ist der ${h.name(x.billig)} als ${x.billig.version} mit ${h.eur(x.billig.preis)} der günstigere Einstieg, der ${h.name(x.teuer)} als ${x.teuer.version} kostet ${h.eur(x.teuer.preis)}, also ${h.eur(x.teuer.preis - x.billig.preis)} mehr. Dafür fährt der VW nach WLTP ${h.num(x.i.wltp)} km mit einer Ladung, der Renault ${h.num(x.r.wltp)} km; bei Temperaturen um 0 °C sind es rechnerisch rund ${h.num(winterKm(x.i))} und ${h.num(winterKm(x.r))} km. Der ${h.name(x.kuerzer)} ist ${h.num(x.cm)} cm kürzer und damit leichter zu parken. An der Schnellladesäule nimmt der ID.3 bis zu ${h.num(x.i.dc_kw ?? 0)} kW auf, der Renault 5 ${x.r.dc_kw ? `bis zu ${h.num(x.r.dc_kw)} kW` : 'in der Einstiegsversion keinen Gleichstrom'}. <!--ex-->Wer ${h.num(x.ex.km)} km im Jahr fährt und ${h.num(x.ex.zuhause)} % zu Hause lädt, zahlt für Strom rund ${h.eur(h.M.stromJahr(x.i.verbrauch ?? 0, x.ex.km, 'mild', x.ex.zuhause))} im ID.3 und ${h.eur(h.M.stromJahr(x.r.verbrauch ?? 0, x.ex.km, 'mild', x.ex.zuhause))} im Renault 5.<!--/ex--> Der Renault ist das Auto für die Stadt, der VW das für Strecken.`; },
    faqs: (h, ms) => { const x = v(h, ms); return [
      { q: 'Wie viel kürzer ist der Renault 5 als der VW ID.3?', a: `Der ${h.name(x.r)} misst ${h.num((x.r.laenge ?? 0) / 1000, 2)} m, der ${h.name(x.i)} ${h.num((x.i.laenge ?? 0) / 1000, 2)} m. Der Unterschied von ${h.num(x.cm)} cm reicht oft für eine Parklücke, in die der größere Wagen nicht mehr passt. Beim Kofferraum liegt der VW mit ${h.num(x.i.kofferraum ?? 0)} Litern vor dem Renault mit ${h.num(x.r.kofferraum ?? 0)} Litern Der VW bietet also ${h.num((x.i.kofferraum ?? 0) - (x.r.kofferraum ?? 0))} Liter mehr Gepäckraum.` },
      { q: 'Wie lange lädt der Renault 5 im Vergleich zum ID.3 an der Schnellladesäule?', a: `Volkswagen nennt für den ID.3 in der Einstiegsversion ${h.num(x.i.dc_min ?? 0)} Minuten von 10 auf 80 % bei bis zu ${h.num(x.i.dc_kw ?? 0)} kW. Renault misst die Ladezeit des R5 ab einem höheren Ladestand und nennt keinen Wert von 10 auf 80 %, deshalb steht in der Tabelle „nicht veröffentlicht“. Die Ladeleistung des Renault liegt bei bis zu ${h.num(x.r.dc_kw ?? 0)} kW.` },
      { q: 'Was fährt weiter: Renault 5 mit großem Akku oder ID.3 Neo Life?', a: `Der ${x.i.max_version} schafft laut Volkswagen ${h.num(x.i.max_wltp ?? 0)} km nach WLTP und kostet ${h.eur(x.i.max_preis ?? 0)}. Beim Renault ist der ${x.r.max_version} mit ${h.num(x.r.max_wltp ?? 0)} km für ${h.eur(x.r.max_preis ?? 0)} die weiteste Version. Der VW kommt also ${h.num(Math.abs((x.i.max_wltp ?? 0) - (x.r.max_wltp ?? 0)))} km ${(x.i.max_wltp ?? 0) >= (x.r.max_wltp ?? 0) ? 'weiter' : 'weniger weit'}, kostet aber ${h.eur(Math.abs((x.i.max_preis ?? 0) - (x.r.max_preis ?? 0)))} ${(x.i.max_preis ?? 0) >= (x.r.max_preis ?? 0) ? 'mehr' : 'weniger'}.` },
    ]; },
    body: (h, ms) => { const x = v(h, ms); return `
<h2>ID.3 vs Renault 5: zwei Klassen, eine Kaufentscheidung</h2>
<p>Auf dem Papier gehören die beiden nicht in dieselbe Klasse. Der ${h.name(x.r)} ist ein Kleinwagen mit ${x.antrieb(x.r)} und ${h.num(x.r.kw ?? 0)} kW, der ${h.name(x.i)} ein Kompaktwagen mit ${x.antrieb(x.i)} und ${h.num(x.i.kw ?? 0)} kW. In der Praxis stehen sie trotzdem oft auf demselben Zettel: Wer nur ein Auto im Haushalt hat, fragt sich, ob der kleinere Wagen auch für die Fahrt zu den Eltern oder in den Urlaub reicht. Die Antwort hängt davon ab, wie oft das vorkommt.</p>
<h2>Im Stadtverkehr</h2>
<p>Für den Alltag zwischen Kita, Büro und Supermarkt sind beide Reichweiten mehr als genug. Hier zählen andere Dinge: Mit ${h.num(x.cm)} cm weniger Länge findet der ${h.name(x.kuerzer)} leichter einen Platz am Straßenrand. Zu Hause laden beide an der Wallbox mit ${x.i.ac_kw === x.r.ac_kw ? `je ${h.num(x.i.ac_kw ?? 0)} kW` : `${h.num(x.i.ac_kw ?? 0)} und ${h.num(x.r.ac_kw ?? 0)} kW`}; ein leerer Akku ist rechnerisch nach gut ${h.num(Math.ceil(x.stunden(x.r)))} Stunden beim Renault und ${h.num(Math.ceil(x.stunden(x.i)))} Stunden beim VW voll, also über Nacht. Beim Strom kostet der Renault mit ${h.num(x.r.verbrauch ?? 0, 1)} kWh je 100 km nach WLTP ${(x.r.verbrauch ?? 0) > (x.i.verbrauch ?? 0) ? 'etwas mehr als' : 'etwas weniger als'} der VW mit ${h.num(x.i.verbrauch ?? 0, 1)} kWh. Bei ${h.num(h.M.KM_STANDARD)} km im Jahr und mildem Wetter liegt der Unterschied nach unserer Rechnung bei rund ${h.eur(Math.abs((stromMild(x.r) ?? 0) - (stromMild(x.i) ?? 0)))}.</p>
<h2>Auf der Autobahn</h2>
<p>Hier spielt der VW seine Größe aus. Er fährt nach Norm ${h.num(x.i.wltp - x.r.wltp)} km weiter und lädt mit bis zu ${h.num(x.i.dc_kw ?? 0)} statt ${h.num(x.r.dc_kw ?? 0)} kW. Bei 0 °C reicht eine volle Ladung rechnerisch für rund ${h.num(winterKm(x.i))} km im VW und ${h.num(winterKm(x.r))} km im Renault. Auf einer langen Urlaubsfahrt summiert sich dieser Abstand von ${h.num(Math.abs(winterKm(x.i) - winterKm(x.r)))} km pro Akkuladung zu zusätzlichen Pausen für den kleineren Wagen. Die Preise an Schnellladern wie ${h.src('ionity', 'Ionity')} sind dabei für beide gleich, es zählt nur die geladene Energie.</p>
<h2>Was der größere Akku kostet</h2>
<p>Beide Hersteller verkaufen eine zweite Batterie. Beim Renault kostet der Schritt zur Version „${x.r.max_version}“ ${h.eur(x.sprung(x.r).euro)} und bringt ${h.num(x.sprung(x.r).km)} km. Beim VW sind es ${h.eur(x.sprung(x.i).euro)} für ${h.num(x.sprung(x.i).km)} km mehr. Je Kilometer Normreichweite zahlt man in der Einstiegsversion beim Renault ${h.eur(x.proKm(x.r), 2)}, beim VW ${h.eur(x.proKm(x.i), 2)}. Renault nennt für die große Version auf verschiedenen Seiten unterschiedliche Höchstreichweiten; wir übernehmen den Wert der Versionsseite.</p>
<h2>Rabatte der Hersteller und neue Versionen</h2>
<p>Volkswagen wirbt für den ID.3 Neo mit einer eigenen ID. Kaufprämie, die im Konfiguratorpreis von ${h.eur(x.i.preis)} noch nicht abgezogen ist. Fragen Sie beim Händler nach, welcher Betrag für Ihre Bestellung gilt. Renault hat eine schwächere Einstiegsversion des R5 angekündigt, die beim Lesen der Preisliste noch nicht bestellbar war; sie könnte den Einstieg weiter senken. Die staatliche Prämie kommt bei beiden dazu, Ihren Betrag zeigt der ${h.a('praemie-rechner', 'Prämienrechner')}. Wie sich der Renault gegen den noch günstigeren Dacia schlägt, steht im ${h.a('renault-5-vs-dacia-spring', 'Vergleich Renault 5 vs Dacia Spring')}.</p>`; },
  },
});
