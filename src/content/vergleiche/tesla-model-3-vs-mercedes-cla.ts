import { defineDe } from '../../lib/guide-types';
import type { Helpers } from '../../lib/guide-types';
import type { Modell } from '../../lib/engine/params';
import { winterKm } from '../../lib/vergleich';

const w = (h: Helpers, ms: Modell[]) => {
  const [t, c] = ms;
  const ex = h.P.exemple.valeurs;
  const strom = (m: Modell) => h.M.stromJahr(m.verbrauch!, ex.km, 'mild', ex.zuhause);
  const proKm = (preis: number, km: number) => h.eur(preis / km, 2);
  return { t, c, ex, strom, proKm, gap: c.preis - t.preis, gapMax: c.max_preis! - t.max_preis! };
};

export default defineDe({
  id: 'tesla-model-3-vs-mercedes-cla', kind: 'vergleich', modelle: ['tesla-model-3', 'mercedes-cla'],
  related: ['tesla-model-3', 'mercedes-cla', 'tesla-model-3-vs-vw-id7', 'elektroauto-reichweite'],
  sources: ['kba', 'adacWinter', 'adacLaden', 'bdew'],
  de: {
    title: 'Model 3 vs CLA 2026: Preis, Reichweite, Laden, Platz',
    description: 'Model 3 vs CLA 2026: Tesla ab 36.990 €, Mercedes ab 49.420,70 € Listenpreis. Was der Aufpreis bringt: Ladezeit, Verbrauch, Kofferraum und die großen Akkus.',
    h1: 'Model 3 vs CLA: zwei Elektro-Limousinen, ein großer Preisabstand',
    intro: 'Fast gleich lang, fast gleich sparsam, aber weit auseinander im Preis: Im Duell Model 3 vs CLA lohnt der Blick auf die Details hinter dem Listenpreis.',
    nav: 'Model 3 vs CLA',
    card: 'Tesla Model 3 gegen Mercedes CLA: Preisabstand, Ladetempo, Kofferraum und die Versionen mit großem Akku.',
    resume: (h, ms) => { const x = w(h, ms); return `Beim Vergleich Model 3 vs CLA trennt die beiden Limousinen vor allem der Preis: Das ${h.name(x.t)} beginnt als ${x.t.version} bei ${h.eur(x.t.preis)}, der ${h.name(x.c)} als ${x.c.version} bei ${h.eur(x.c.preis)} Listenpreis, also ${h.eur(x.gap)} höher. Für dieses Geld lädt der Mercedes ${x.c.dc_min! < x.t.dc_min! ? 'schneller' : 'nicht schneller'}: ${h.num(x.c.dc_min!)} Minuten von 10 auf 80 % gegen ${h.num(x.t.dc_min!)} Minuten beim Tesla, mit bis zu ${h.num(x.c.dc_kw!)} statt ${h.num(x.t.dc_kw!)} kW. Bei der Normreichweite liegt ${x.t.wltp > x.c.wltp ? `das Tesla mit ${h.num(x.t.wltp)} km vor ${h.num(x.c.wltp)} km` : `der Mercedes mit ${h.num(x.c.wltp)} km vor ${h.num(x.t.wltp)} km`}, beim Verbrauch trennen die beiden nur ${h.num(Math.abs(x.c.verbrauch! - x.t.verbrauch!), 1)} kWh je 100 km. <!--ex-->Bei ${h.num(x.ex.km)} km im Jahr und ${h.num(x.ex.zuhause)} % Laden zu Hause kostet der Strom beim Model 3 rund ${h.eur(x.strom(x.t))}, beim CLA rund ${h.eur(x.strom(x.c))}.<!--/ex--> ${x.c.kba > x.t.kba ? 'Gekauft wird 2026 trotz des höheren Preises häufiger der Mercedes, wie die Zulassungszahlen zeigen' : 'Auch bei den Zulassungen liegt 2026 das günstigere Tesla vorn'}: ${h.num(x.c.kba)} CLA gegen ${h.num(x.t.kba)} Model 3 laut Kraftfahrt-Bundesamt von Januar bis ${h.M.KBA.bis_text.de}.`; },
    faqs: (h, ms) => { const x = w(h, ms); return [
      { q: 'Warum ist das Tesla Model 3 so viel günstiger als der Mercedes CLA?', a: `Tesla hat den Preis der Basisversion gesenkt: Laut ADAC kostete das Model 3 von Oktober bis Dezember 2025 noch ${h.eur(41990)}, seit Dezember 2025 sind es ${h.eur(x.t.preis)}. Der CLA 200 elektrisch steht mit ${h.eur(x.c.preis)} Listenpreis in der Preisliste. Bei gleicher Fahrleistung kostet jeder Kilometer Normreichweite beim Tesla ${x.proKm(x.t.preis, x.t.wltp)}, beim Mercedes ${x.proKm(x.c.preis, x.c.wltp)}.` },
      { q: 'Hat der Mercedes CLA einen Frunk wie das Model 3?', a: `Ja. Mercedes nennt für den CLA ${h.num(x.c.kofferraum!)} Liter im Heck und zusätzlich ${h.num(101)} Liter vorne unter der Haube. Das Model 3 kommt laut ADAC-Katalog auf ${h.num(x.t.kofferraum!)} Liter Kofferraum. Wer häufig sperriges Gepäck lädt, hat im Tesla also ${x.t.kofferraum! > x.c.kofferraum! + 101 ? 'auch mit Frunk gerechnet mehr Platz' : 'nur ohne den Frunk des CLA gerechnet mehr Platz'}.` },
      { q: 'Kann man auf den Mercedes CLA einen Dachträger montieren?', a: `Nein. Mercedes gibt für den elektrischen CLA eine zulässige Dachlast von ${h.num(0)} kg an, ein Dachträger oder eine Dachbox ist damit nicht vorgesehen. Für Fahrräder bleibt die Anhängekupplung: Gebremst darf der CLA bis ${h.num(1500)} kg ziehen, die Version 350 4MATIC bis ${h.num(1800)} kg. Wer regelmäßig eine Dachbox nutzt, sollte das vor dem Kauf einplanen.` },
    ]; },
    body: (h, ms) => { const x = w(h, ms); return `
<h2>Was der Aufpreis beim CLA bringt</h2>
<p>${h.eur(x.gap)} sind viel Geld für zwei Autos, die auf den Zentimeter fast gleich lang sind: ${h.num(x.t.laenge! / 1000, 2)} m beim Tesla, ${h.num(x.c.laenge! / 1000, 2)} m beim Mercedes. Messbar schneller ist der CLA nur an der Schnellladesäule. Dort braucht er für den Sprung von 10 auf 80 % ${h.num(x.t.dc_min! - x.c.dc_min!)} Minuten weniger als das Model 3. Auf einer Urlaubsfahrt mit zwei Ladestopps summiert sich das auf ${h.num(2 * (x.t.dc_min! - x.c.dc_min!))} Minuten, im Alltag mit Laden zu Hause spielt es kaum eine Rolle. In der Leistung liegt der Tesla vorn, ${h.num(x.t.kw!)} kW gegen ${h.num(x.c.kw!)} kW, beide treiben die Hinterräder an.</p>
<p>Wer nur auf den Preis je Kilometer Normreichweite schaut, zahlt beim Model 3 ${x.proKm(x.t.preis, x.t.wltp)} und beim CLA ${x.proKm(x.c.preis, x.c.wltp)}. Im Winter um 0 °C bleiben nach unserer Rechnung rund ${h.num(winterKm(x.t))} km beim Tesla und ${h.num(winterKm(x.c))} km beim Mercedes, Grundlage ist der ${h.src('adacWinter', 'ADAC-Wintertest')}.</p>
<h2>Listenpreis oder Fahrzeugpreis: was Sie beim CLA wirklich zahlen</h2>
<p>Mercedes verkauft den CLA in Deutschland im Agenturmodell direkt an Privatkunden. Auf der Website steht deshalb ein niedrigerer Betrag als der Listenpreis: „ab ${h.eur(46949.67, 2)} Fahrzeugpreis“, dazu kommen die Überführungskosten. Den Listenpreis von ${h.eur(x.c.preis, 2)} führt Mercedes laut eigener Angabe für regulatorische Zwecke, etwa für die Steuer. Wir rechnen in der Tabelle mit dem Listenpreis, damit beide Autos auf derselben Grundlage stehen. Wer die AMG Line möchte, landet laut Preisliste bei ${h.eur(54091.45, 2)} Listenpreis. Was nach einer staatlichen Förderung übrig bliebe, rechnet der ${h.a('praemie-rechner', 'Prämienrechner')} für Ihren Haushalt aus.</p>
<h2>Model 3 vs CLA mit großem Akku: Premium gegen CLA 250+</h2>
<p>Mit der größeren Batterie wird der Abstand kleiner, aber er bleibt. Das ${x.t.max_version} schafft ${h.num(x.t.max_wltp!)} km nach WLTP und kostet ${h.eur(x.t.max_preis!)}. Der ${x.c.max_version} kommt auf ${h.num(x.c.max_wltp!)} km für ${h.eur(x.c.max_preis!)}, also ${h.eur(x.gapMax)} mehr. ${x.c.max_wltp! > x.t.max_wltp! ? `Hier hat der Mercedes ${h.num(x.c.max_wltp! - x.t.max_wltp!)} km mehr Normreichweite, das Blatt wendet sich also gegenüber der Einstiegsversion.` : `Das Tesla bleibt auch hier vorn.`} Laut Mercedes hat der CLA 250+ ${h.num(85)} kWh nutzbar und lädt mit bis zu ${h.num(320)} kW in rund ${h.num(22)} Minuten von 10 auf 80 %. Tesla führt darüber noch den Premium mit Allrad für ${h.eur(49990)} und den Performance für ${h.eur(58490)}.</p>
<h2>Platz, Dachlast und Anhänger im Alltag</h2>
<p>Im Heck schluckt das Model 3 ${h.num(x.t.kofferraum!)} Liter, der CLA ${h.num(x.c.kofferraum!)} Liter plus ${h.num(101)} Liter Frunk. Beide haben ${h.num(x.t.sitze!)} Sitze. Ein Punkt, der in keiner Tabelle auffällt: Der CLA darf laut Mercedes keine Dachlast tragen. An der Wallbox laden beide serienmäßig mit ${h.num(x.t.ac_kw!)} kW, für den CLA bietet Mercedes gegen Aufpreis einen 22-kW-Lader an. Das hilft nur, wenn Ihre Wallbox oder die öffentliche Säule so viel liefert.</p>
<h2>Welche Limousine wählen?</h2>
<p>Das Model 3 ist die Wahl für alle, die viel Reichweite und Platz für wenig Geld wollen. Der CLA spricht Käufer an, die das Agenturangebot von Mercedes nutzen und auf der Langstrecke kürzer laden möchten, vor allem in der Version mit großem Akku. Eine dritte Limousine mit viel Reichweite zeigt der Vergleich ${h.a('tesla-model-3-vs-vw-id7', 'Model 3 gegen VW ID.7')}.</p>`; },
  },
});
