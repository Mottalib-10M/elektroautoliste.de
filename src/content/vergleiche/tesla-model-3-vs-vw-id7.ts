import { defineDe } from '../../lib/guide-types';
import type { Helpers } from '../../lib/guide-types';
import type { Modell } from '../../lib/engine/params';
import { winterKm } from '../../lib/vergleich';

const w = (h: Helpers, [t, v]: Modell[]) => {
  const ex = h.P.exemple.valeurs;
  const preisDiff = v.preis - t.preis;
  const billig = preisDiff >= 0 ? t : v, teuer = billig === t ? v : t;
  const weiter = t.wltp >= v.wltp ? t : v, kuerzer = weiter === t ? v : t;
  const mehrKoffer = (t.kofferraum ?? 0) >= (v.kofferraum ?? 0) ? t : v, wenigerKoffer = mehrKoffer === t ? v : t;
  // Energie eines Ladestopps 10 auf 80 % in Kilometer umgerechnet, bei Frost
  const stoppWinter = (m: Modell) => (m.akku && m.verbrauch ? h.M.alltagsReichweite((m.akku * 0.7 * 100) / m.verbrauch, 'winter') : 0);
  const kmJeMinute = (m: Modell) => (m.dc_min ? stoppWinter(m) / m.dc_min : 0);
  const jahr = (m: Modell, km: number) => h.M.stromJahr(m.verbrauch ?? 0, km, 'winter', ex.zuhause);
  return { t, v, ex, preisDiff, billig, teuer, weiter, kuerzer, mehrKoffer, wenigerKoffer, stoppWinter, kmJeMinute, jahr };
};

export default defineDe({
  id: 'tesla-model-3-vs-vw-id7', kind: 'vergleich', modelle: ['tesla-model-3', 'vw-id7'],
  related: ['tesla-model-3', 'vw-id7', 'tesla-model-3-vs-mercedes-cla', 'tesla-model-y-vs-tesla-model-3'],
  sources: ['kba', 'adacWinter', 'ionity', 'bdew'],
  de: {
    title: 'Model 3 vs ID.7 2026: Limousinen für die Langstrecke',
    description: 'Model 3 vs ID.7 2026: Tesla gegen VW für Vielfahrer. Preisabstand, Akku, Reichweite im Winter, Kilometer pro Lademinute, Kofferraum und Rabatte im Vergleich.',
    h1: 'Model 3 vs ID.7: welche Limousine für Vielfahrer?',
    intro: 'Wer viel auf der Autobahn unterwegs ist, schaut sich oft genau diese zwei Limousinen an. Der Vergleich Model 3 vs ID.7 zeigt, ob sich der höhere Preis des VW mit mehr Akku und Länge bezahlt macht.',
    nav: 'Model 3 vs ID.7',
    card: 'Tesla Model 3 oder VW ID.7: zwei Langstrecken-Limousinen mit großem Preisabstand.',
    resume: (h, ms) => { const x = w(h, ms); return `Im Vergleich Model 3 vs ID.7 trennt die beiden Limousinen vor allem der Preis: Das ${h.name(x.t)} beginnt als ${x.t.version} bei ${h.eur(x.t.preis)}, der ${h.name(x.v)} als ${x.v.version} bei ${h.eur(x.v.preis)}, ${h.eur(Math.abs(x.preisDiff))} ${x.preisDiff >= 0 ? 'mehr' : 'weniger'}. Der VW hat dafür den größeren Akku mit ${h.num(x.v.akku ?? 0)} statt ${h.num(x.t.akku ?? 0)} kWh nutzbar. Nach WLTP kommt ${x.weiter === x.v ? 'der ID.7' : 'das Model 3'} mit ${h.num(x.weiter.wltp)} km ${h.num(x.weiter.wltp - x.kuerzer.wltp)} km weiter; bei 0 °C sind es rechnerisch rund ${h.num(winterKm(x.v))} km im ID.7 und ${h.num(winterKm(x.t))} km im Model 3. Das Tesla verbraucht mit ${h.num(x.t.verbrauch ?? 0, 1)} kWh je 100 km weniger als der VW mit ${h.num(x.v.verbrauch ?? 0, 1)} kWh. Beim Kofferraum liegt ${x.mehrKoffer === x.t ? 'das Model 3' : 'der ID.7'} mit ${h.num(x.mehrKoffer.kofferraum ?? 0)} Litern vorn. <!--ex-->Bei ${h.num(x.ex.km)} km im Jahr und ${h.num(x.ex.zuhause)} % Laden zu Hause kostet der Strom selbst mit Winterverbrauch gerechnet rund ${h.eur(x.jahr(x.t, x.ex.km))} im Model 3 und ${h.eur(x.jahr(x.v, x.ex.km))} im ID.7.<!--/ex-->`; },
    faqs: (h, ms) => { const x = w(h, ms); return [
      { q: 'Fährt der VW ID.7 weiter als das Tesla Model 3?', a: `In der Einstiegsversion ${x.weiter === x.v ? 'ja, knapp' : 'nein'}: ${h.num(x.v.wltp)} km nach WLTP beim ${x.v.version} gegen ${h.num(x.t.wltp)} km beim Model 3. Mit großem Akku dreht sich das Bild: Das ${x.t.max_version} schafft ${h.num(x.t.max_wltp ?? 0)} km, der ID.7 als ${x.v.max_version} ${h.num(x.v.max_wltp ?? 0)} km. Der Tesla kostet in dieser Version ${h.eur(x.t.max_preis ?? 0)}, der VW ${h.eur(x.v.max_preis ?? 0)}.` },
      { q: 'Wie viel günstiger ist das Tesla Model 3 als der VW ID.7?', a: `Nach Listenpreis beträgt der Abstand ${h.eur(Math.abs(x.preisDiff))}: ${h.eur(x.t.preis)} für das Model 3 gegen ${h.eur(x.v.preis)} für den ID.7 Pro. Volkswagen wirbt bis Ende 2026 mit einer eigenen ID. Kaufprämie, die im Konfiguratorpreis nicht abgezogen ist; damit schrumpft der Abstand. Fragen Sie beim Händler, welcher Betrag tatsächlich auf Ihrer Bestellung steht.` },
      { q: 'Hat das Tesla Model 3 mehr Kofferraum als der VW ID.7?', a: `Nach den Herstellerangaben ${x.mehrKoffer === x.t ? 'ja' : 'nein'}: Das Model 3 nennt ${h.num(x.t.kofferraum ?? 0)} Liter, der ID.7 ${h.num(x.v.kofferraum ?? 0)} Liter. Das überrascht, denn der VW ist mit ${h.num((x.v.laenge ?? 0) / 1000, 2)} m deutlich länger als das Tesla mit ${h.num((x.t.laenge ?? 0) / 1000, 2)} m. Koffer oder Kinderwagen zur Probefahrt mitzunehmen, klärt schneller als jede Literangabe, ob der Platz reicht.` },
    ]; },
    body: (h, ms) => { const x = w(h, ms); return `
<h2>Model 3 vs ID.7 auf der Autobahn</h2>
<p>Für Vielfahrer ist die Normreichweite nur die halbe Wahrheit. Wichtiger ist, wie viele Kilometer ein Ladestopp im Winter zurückbringt und wie lange er dauert. Von 10 auf 80 % lädt der ID.7 laut Volkswagen in ${h.num(x.v.dc_min ?? 0)} Minuten, das Model 3 laut ADAC in ${h.num(x.t.dc_min ?? 0)} Minuten. Bei Frost um 0 °C entspricht das rechnerisch rund ${h.num(x.stoppWinter(x.v))} km beim VW und ${h.num(x.stoppWinter(x.t))} km beim Tesla. Pro Minute an der Säule sind das ${h.num(x.kmJeMinute(x.v), 1)} km gegen ${h.num(x.kmJeMinute(x.t), 1)} km: ${x.kmJeMinute(x.v) > x.kmJeMinute(x.t) ? 'Der größere Akku des VW macht den höheren Verbrauch mehr als wett.' : 'Der niedrigere Verbrauch des Tesla gleicht den kleineren Akku aus.'}</p>
<p>Bei der Ladeleistung ist die Angabe für den ID.7 nicht ganz eindeutig: Die technischen Daten von Volkswagen nennen bis zu ${h.num(x.v.dc_kw ?? 0)} kW, an anderer Stelle der VW-Seite steht ein niedrigerer Wert. Das Model 3 lädt laut ADAC mit bis zu ${h.num(x.t.dc_kw ?? 0)} kW. Was die Kilowattstunde unterwegs kostet, hängt vom Tarif ab, zum Beispiel bei ${h.src('ionity', 'Ionity')}.</p>
<h2>Stromkosten bei hoher Fahrleistung</h2>
<p>Wer im Jahr das Doppelte unseres Beispiels fährt, also ${h.num(2 * x.ex.km)} km, zahlt beim Strom nach unserer Rechnung im Winterprofil rund ${h.eur(x.jahr(x.t, 2 * x.ex.km))} im Model 3 und ${h.eur(x.jahr(x.v, 2 * x.ex.km))} im ID.7, bei ${h.num(x.ex.zuhause)} % Laden zu Hause zum ${h.src('bdew', 'BDEW-Durchschnittspreis')}. Der Unterschied von rund ${h.eur(Math.abs(x.jahr(x.v, 2 * x.ex.km) - x.jahr(x.t, 2 * x.ex.km)))} im Jahr ist real, aber verglichen mit dem Abstand beim Kaufpreis klein. Erst über viele Jahre wird er zu einem echten Argument.</p>
<h2>Länge ist nicht gleich Laderaum</h2>
<p>Der ID.7 ist ${h.num(((x.v.laenge ?? 0) - (x.t.laenge ?? 0)) / 10)} cm länger als das Model 3. Beim Kofferraum nennt ${x.mehrKoffer === x.t ? 'trotzdem Tesla' : 'Volkswagen'} den größeren Wert: ${h.num(x.mehrKoffer.kofferraum ?? 0)} Liter gegen ${h.num(x.wenigerKoffer.kofferraum ?? 0)} Liter. Die Hersteller messen nicht nach einheitlichem Verfahren, ein Probeladen mit dem eigenen Gepäck lohnt sich. Für Garagen und Parkhäuser zählt dagegen die Außenlänge, und dort braucht der VW mehr Platz.</p>
<h2>Mit großem Akku: Premium gegen Pro S</h2>
<p>Bei den Langstrecken-Versionen lohnt ein zweiter Blick. Das ${x.t.max_version} kostet ${h.eur(x.t.max_preis ?? 0)} und kommt laut ADAC auf ${h.num(x.t.max_wltp ?? 0)} km. Der ID.7 als ${x.v.max_version} fährt ${h.num(x.v.max_wltp ?? 0)} km und kostet ${h.eur(x.v.max_preis ?? 0)}. ${(x.t.max_wltp ?? 0) > (x.v.max_wltp ?? 0) && (x.t.max_preis ?? 0) < (x.v.max_preis ?? 0) ? `Das Tesla ist in dieser Klasse also günstiger und fährt trotzdem ${h.num((x.t.max_wltp ?? 0) - (x.v.max_wltp ?? 0))} km weiter.` : 'Welche Version vorn liegt, hängt hier von der Gewichtung zwischen Preis und Reichweite ab.'} Die staatliche Prämie gilt für beide Modelle nach denselben Regeln, Ihren Betrag zeigt der ${h.a('praemie-rechner', 'Prämienrechner')}.</p>
<h2>Wer welche Limousine kauft</h2>
<p>Bei den Neuzulassungen liegt ${x.v.kba > x.t.kba ? 'der ID.7' : 'das Model 3'} vorn: ${h.num(x.v.kba)} ID.7 und ${h.num(x.t.kba)} Model 3 von Januar bis ${h.M.KBA.bis_text.de}. Der Abstand beträgt ${h.num(Math.abs(x.v.kba - x.t.kba))} Autos, ${x.v.kba > x.t.kba ? 'obwohl der VW deutlich mehr kostet' : 'passend zum niedrigeren Preis des Tesla'}. Wer die Limousinen weiter vergleichen will, findet den ${h.a('tesla-model-3-vs-mercedes-cla', 'Vergleich Model 3 vs Mercedes CLA')}.</p>`; },
  },
});
