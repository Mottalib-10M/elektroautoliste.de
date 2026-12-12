import { defineDe } from '../../lib/guide-types';
import type { Helpers } from '../../lib/guide-types';
import type { Modell } from '../../lib/engine/params';
import { winterKm, frostKm } from '../../lib/vergleich';

// MINI nennt online den Gesamtpreis mit Bereitstellungskosten (Hinweis in modelle.json) ; eingetragen ist der Fahrzeugpreis.
const MINI_BEREITSTELLUNG = 950;

const r = (h: Helpers, ms: Modell[]) => {
  const [r5, mi] = ms;
  const ex = h.P.exemple.valeurs;
  const jahr = (m: Modell) => h.M.stromJahr(m.verbrauch!, ex.km, 'mild', ex.zuhause);
  return { r5, mi, ex, jahr, miGesamt: mi.preis + MINI_BEREITSTELLUNG };
};

export default defineDe({
  id: 'renault-5-vs-mini-cooper-e', kind: 'vergleich', modelle: ['renault-5', 'mini-cooper-e'],
  related: ['renault-5', 'mini-cooper-e', 'vw-id3-vs-renault-5', 'elektroauto-kleinwagen'],
  sources: ['kba', 'adacWinter', 'bdew', 'aral'],
  de: {
    title: 'Renault 5 vs Mini Cooper E 2026: Preis, Platz, Reichweite',
    description: 'Renault 5 vs Mini Cooper E 2026: ab 26.490 € gegen 28.500 € plus Bereitstellung. Sitze, Kofferraum, Leistung, Laden und die Zulassungszahlen richtig gelesen.',
    h1: 'Renault 5 vs Mini Cooper E: welcher kleine Stromer passt?',
    intro: 'Zwei kurze Kleinwagen mit ähnlichem Preis. Im Vergleich Renault 5 vs Mini Cooper E geht es um Platz für die Familie oder Leistung für den Fahrer.',
    nav: 'Renault 5 vs Mini Cooper E',
    card: 'Renault 5 gegen MINI Cooper E: Endpreis, vier oder fünf Sitze, Kofferraum, Motorleistung und Ladedaten.',
    resume: (h, ms) => { const x = r(h, ms); return `Im Vergleich Renault 5 vs Mini Cooper E ist der Franzose der günstigere und geräumigere Kleinwagen: Der ${h.name(x.r5)} kostet in der Version ${x.r5.version} ab ${h.eur(x.r5.preis)}, der ${h.name(x.mi)} ab ${h.eur(x.mi.preis)} Fahrzeugpreis, mit den Bereitstellungskosten, die MINI online gleich einrechnet, ${h.eur(x.miGesamt)}. Der Renault fährt nach WLTP ${h.num(x.r5.wltp)} km weit, der MINI ${h.num(x.mi.wltp)} km. Im Renault sitzen ${h.num(x.r5.sitze!)} Personen, im MINI ${h.num(x.mi.sitze!)}, und der Kofferraum fasst ${h.num(x.r5.kofferraum!)} statt ${h.num(x.mi.kofferraum!)} Liter. Der MINI hat dafür mit ${h.num(x.mi.kw!)} kW deutlich mehr Leistung als der Renault mit ${h.num(x.r5.kw!)} kW. <!--ex-->Wer ${h.num(x.ex.km)} km im Jahr fährt und ${h.num(x.ex.zuhause)} % davon zu Hause lädt, zahlt beim Renault 5 etwa ${h.eur(x.jahr(x.r5))} und beim Cooper E etwa ${h.eur(x.jahr(x.mi))} für Strom.<!--/ex--> Vorsicht bei den Zulassungszahlen: Die ${h.num(x.mi.kba)} beim MINI zählen alle elektrischen MINI zusammen, der Renault 5 kommt auf ${h.num(x.r5.kba)}.`; },
    faqs: (h, ms) => { const x = r(h, ms); return [
      { q: 'Was kostet der MINI Cooper E mit Bereitstellungskosten?', a: `MINI nennt online ${h.eur(x.miGesamt)} als Gesamtpreis. Darin stecken ${h.eur(MINI_BEREITSTELLUNG)} Bereitstellungskosten, der eigentliche Fahrzeugpreis liegt bei ${h.eur(x.mi.preis)}. Diesen Wert führen wir in der Tabelle, weil MINI ihn auch im Leasingbeispiel als Anschaffungspreis ausweist. Den Renault 5 führen wir mit seinem Listenpreis von ${h.eur(x.r5.preis)}.` },
      { q: 'Wie lange lädt der Renault 5 von 10 auf 80 Prozent?', a: `Diesen Wert veröffentlicht Renault nicht. Der Hersteller nennt für die Version mit ${h.num(x.r5.akku!)} kWh eine Ladeleistung von bis zu ${h.num(x.r5.dc_kw!)} kW und rund ${h.num(30)} Minuten von 15 auf 80 %. Der MINI Cooper E braucht laut MINI für 10 bis 80 % rund ${h.num(x.mi.dc_min!)} Minuten. Die beiden Zeiten beginnen bei einem anderen Ladestand und lassen sich daher nicht direkt vergleichen.` },
      { q: 'Wie viele Elektro-MINI Cooper E wurden 2026 zugelassen?', a: `Das KBA weist den Cooper E nicht einzeln aus. Die Zeile „MINI“ zählt von Januar bis ${h.M.KBA.bis_text.de} ${h.num(x.mi.kba)} Elektroautos, darin stecken Cooper E, Aceman und Countryman E zusammen. Für den Renault 5 stehen im selben Zeitraum ${h.num(x.r5.kba)} Autos in der Statistik. Ein direkter Vergleich der beiden Zahlen überschätzt den Cooper E also.` },
    ]; },
    body: (h, ms) => { const x = r(h, ms); return `
<h2>Renault 5 vs Mini Cooper E: der Preis, den Sie am Ende zahlen</h2>
<p>Auf dem Papier trennen die beiden ${h.eur(x.mi.preis - x.r5.preis)}. MINI wirbt online aber mit dem Gesamtpreis inklusive ${h.eur(MINI_BEREITSTELLUNG)} Bereitstellung, also ${h.eur(x.miGesamt)} und damit ${h.eur(x.miGesamt - x.r5.preis)} mehr als der Listenpreis des Renault. Für ${h.eur(x.r5.max_preis! - x.r5.preis)} mehr bietet Renault den ${x.r5.max_version} mit ${h.num(x.r5.max_wltp!)} km an, und selbst diese Version ist mit ${h.eur(x.r5.max_preis!)} ${x.r5.max_preis! < x.miGesamt ? 'noch günstiger als der MINI-Gesamtpreis' : 'nicht günstiger als der MINI-Gesamtpreis'}. Renault hat außerdem eine Version „95 Urban Range“ angekündigt, die noch nicht verkauft wird und den Einstieg künftig verschieben könnte. Wie viel Förderung Ihr Haushalt bekäme, zeigt der ${h.a('praemie-rechner', 'Prämienrechner')}.</p>
<h2>Vier Sitze oder fünf, 210 oder 326 Liter</h2>
<p>Bei fast gleicher Länge, ${h.num(x.r5.laenge! / 1000, 2)} m beim Renault und ${h.num(x.mi.laenge! / 1000, 2)} m beim MINI, nutzen die beiden den Platz ganz verschieden. Der Renault 5 ist ein Fünfsitzer mit ${h.num(x.r5.kofferraum!)} Litern Kofferraum, der Cooper E hat ${h.num(x.mi.sitze!)} Sitze und ${h.num(x.mi.kofferraum!)} Liter bis zur Oberkante der Rücksitzlehne, umgeklappt ${h.num(800)} Liter. Für eine Familie mit zwei Kindern und Kinderwagen ist das ein echter Unterschied. Wer bei MINI fünf Sitze braucht, findet sie im Aceman E, ab ${h.eur(31000)} Fahrzeugpreis und ${h.num(303)} bis ${h.num(307)} km nach WLTP.</p>
<h2>Leistung und Reichweite</h2>
<p>Der MINI ist mit ${h.num(x.mi.kw!)} kW das stärkere Auto, der Renault leistet ${h.num(x.r5.kw!)} kW, beide mit Frontantrieb. Beim Verbrauch liegen sie fast gleichauf, ${h.num(x.r5.verbrauch!, 1)} kWh je 100 km beim Renault und ${h.num(x.mi.verbrauch!, 1)} kWh beim MINI. Weil der Renault den größeren Akku hat, ${h.num(x.r5.akku!)} gegen ${h.num(x.mi.akku!, 1)} kWh nutzbar, kommt er weiter. Im Winter um 0 °C bleiben rechnerisch rund ${h.num(winterKm(x.r5))} km beim Renault und ${h.num(winterKm(x.mi))} km beim MINI, auf kurzen Wegen bei −7 °C rund ${h.num(frostKm(x.r5))} und ${h.num(frostKm(x.mi))} km. Für den Weg zur Arbeit reicht das bei beiden; wer oft Autobahn fährt, schaut auf die größeren Akkus.</p>
<h2>Laden: zwei Angaben, ein Unterschied im Kleingedruckten</h2>
<p>Renault gibt für den Renault 5 bis ${h.num(x.r5.dc_kw!)} kW Ladeleistung an, MINI für den Cooper E ${h.num(x.mi.dc_kw!)} kW. Die Ladezeit nennt MINI von 10 auf 80 %, ${h.num(x.mi.dc_min!)} Minuten. Renault rechnet von 15 auf 80 % und kommt auf rund ${h.num(30)} Minuten, deshalb steht in unserer Tabelle beim Renault „nicht veröffentlicht“. An der Wallbox laden beide mit ${h.num(x.r5.ac_kw!)} kW; MINI nennt für den Cooper E ${h.num(4)} Stunden und ${h.num(15)} Minuten von 0 auf 100 %. Ein Ladestopp von 10 auf 80 % kostet zum Ad-hoc-Preis von ${h.src('aral', 'Aral pulse')} mit ${h.eur(h.P.preise.laden_dc_eur_kwh, 2)} je kWh beim Renault rund ${h.eur(h.M.ladung1080(x.r5.akku!, h.P.preise.laden_dc_eur_kwh))}, beim MINI rund ${h.eur(h.M.ladung1080(x.mi.akku!, h.P.preise.laden_dc_eur_kwh))}.</p>
<h2>Die Zulassungszahl des MINI richtig lesen</h2>
<p>In der Statistik des Kraftfahrt-Bundesamts steht der MINI mit ${h.num(x.mi.kba)} Elektroautos auf Platz ${h.num(x.mi.rang)} unserer Liste, der Renault 5 mit ${h.num(x.r5.kba)} auf Platz ${h.num(x.r5.rang)}. Der Abstand wirkt groß, ist aber kein Duell auf Augenhöhe: Das KBA fasst alle elektrischen MINI in einer Zeile zusammen, also auch Aceman und Countryman E. Wie viele davon Cooper E sind, verrät die Statistik nicht. Weitere kleine Elektroautos stehen auf der Seite ${h.a('elektroauto-kleinwagen', 'Elektro-Kleinwagen')}, den Renault gegen den VW ID.3 zeigt ${h.a('vw-id3-vs-renault-5', 'ID.3 gegen Renault 5')}.</p>`; },
  },
});
