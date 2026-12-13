import { defineDe } from '../../lib/guide-types';
import type { Helpers } from '../../lib/guide-types';
import type { Modell } from '../../lib/engine/params';
import { winterKm } from '../../lib/vergleich';
import { garantie, akkuGarantie, extra } from '../../lib/duo';
const b = (h: Helpers, ms: Modell[]) => {
  const m = (id: string) => ms.find((x) => x.id === id)!;
  return { surf: m('byd-dolphin-surf'), dolphin: m('byd-dolphin'), atto2: m('byd-atto-2'), atto3: m('byd-atto-3'), sealion: m('byd-sealion-7'), summe: ms.reduce((s, x) => s + x.kba, 0), je: (x: Modell) => h.eur(h.M.euroJeKm(x)), bis: h.M.KBA.bis_text.de };
};
export default defineDe({
  id: 'byd-elektroautos', kind: 'marke', modelle: ['byd-dolphin-surf', 'byd-dolphin', 'byd-atto-2', 'byd-atto-3', 'byd-sealion-7'],
  related: ['chinesische-elektroautos', 'byd-atto-3-vs-skoda-elroq', 'tesla-model-y-vs-byd-sealion-7', 'byd-dolphin-surf-vs-mg4-urban'], sources: ['kba', 'adacWinter'],
  de: {
    title: 'BYD Elektroauto 2026: alle Modelle, Preise, Reichweite',
    description: 'BYD Elektroauto 2026 in Deutschland: Dolphin Surf, Dolphin, Atto 2, Atto 3 Evo und Sealion 7 mit Listenpreis, Reichweite, Ladezeit, Garantie und Vergleichen.',
    h1: 'BYD Elektroauto: welches Modell passt?',
    intro: 'Vom kleinen Dolphin Surf bis zum Sealion 7: Jedes BYD Elektroauto in unserer Liste mit deutschem Preis, dazu die Frage, welches sein Geld wert ist.',
    nav: 'BYD', card: 'Fünf Modelle von 23.490 bis 49.990 €: Preise, Reichweite, Laden und Garantie von BYD.',
    resume: (h, ms) => { const x = b(h, ms); return `Ein BYD Elektroauto kostet in Deutschland 2026 ab ${h.eur(x.surf.preis)}. So viel verlangt der Hersteller für den Dolphin Surf, einen Kleinwagen mit ${h.num(x.surf.wltp)} km Reichweite nach WLTP. Darüber folgen Dolphin (${h.eur(x.dolphin.preis)}), Atto 2 (${h.eur(x.atto2.preis)}), Atto 3 Evo (${h.eur(x.atto3.preis)}) und Sealion 7 (${h.eur(x.sealion.preis)}). Das stimmigste Angebot ist nach Zahlen der Atto 3 Evo: Er fährt mit ${h.num(x.atto3.wltp)} km am weitesten, lädt mit bis zu ${h.num(x.atto3.dc_kw!)} kW und kostet weniger als der größere Sealion 7. Zusammen kamen die fünf Modelle von Januar bis ${x.bis} auf ${h.num(x.summe)} Neuzulassungen, den größten Teil davon holte der Dolphin Surf. BYD gibt lange Garantien und verkauft fast jede Baureihe mit Wärmepumpe. Beim Verbrauch liegen die Autos dagegen eher über dem Durchschnitt, im Winter merkt man das. Plug-in-Hybride der Marke, etwa vom Seal U, gehören nicht in diese Liste.`; },
    faqs: (h, ms) => { const x = b(h, ms); return [
      { q: 'Welches BYD Elektroauto hat die größte Reichweite?', a: `Unter den fünf Modellen dieser Seite der Atto 3 Evo mit ${h.num(x.atto3.wltp)} km nach WLTP. Im Winter um 0 °C bleiben rechnerisch rund ${h.num(winterKm(x.atto3))} km. Der teurere Sealion 7 kommt auf ${h.num(x.sealion.wltp)} km, mit Allradantrieb auf ${h.num(x.sealion.max_wltp!)} km. Die Limousine Seal führen wir nicht, weil uns ein freies Foto des überarbeiteten Modells fehlt.` },
      { q: 'Wie lange gibt BYD Garantie?', a: `Auf den Atto 3 Evo laut ADAC ${garantie(x.atto3, h)}, auf den Akku ${akkuGarantie(x.atto3, h)}. Beim Dolphin Surf sind es für die Batterie ${akkuGarantie(x.surf, h)}. Das ist mehr als bei vielen europäischen Marken. Lesen Sie trotzdem die Bedingungen, denn oft müssen alle Wartungen im Betrieb der Marke stattfinden.` },
      { q: 'Wo wird ein BYD in Deutschland gewartet?', a: `Bei den Händlern und Servicebetrieben der Marke. Das Netz wächst, ist aber kleiner als bei VW oder Opel. Suchen Sie vor dem Kauf auf der Website von BYD den nächsten Betrieb und rufen Sie dort an: Wie lange dauert ein Termin, sind Ersatzteile für Karosserie und Scheiben vorrätig? Wir führen dazu keine eigenen Daten.` },
    ]; },
    body: (h, ms) => { const x = b(h, ms); return `
<h2>Dolphin Surf und Dolphin: die Kleinen</h2>
<p>Trotz des Namens sind es zwei verschiedene Autos. Der Dolphin Surf ist ${h.num(x.surf.laenge! / 1000, 2)} m lang und für die Stadt gedacht. ${h.num(x.surf.akku!)} kWh reichen nach Norm für ${h.num(x.surf.wltp)} km, im Winter für etwa ${h.num(winterKm(x.surf))}. Als Boost für ${h.eur(x.surf.max_preis!)} sind es ${h.num(x.surf.max_wltp!)} km, dann aber mit vier Sitzen. Der Dolphin ist ${h.num((x.dolphin.laenge! - x.surf.laenge!) / 10)} cm länger, fährt ${h.num(x.dolphin.wltp)} km und braucht am Schnelllader mit ${h.num(x.dolphin.dc_min!)} Minuten ungewöhnlich lange. Wer den kleinen BYD im Auge hat, sollte ihn mit dem MG vergleichen: ${h.a('byd-dolphin-surf-vs-mg4-urban', 'Dolphin Surf gegen MG4 Urban')}.</p>
<h2>Atto 2 und Atto 3 Evo: zwei SUV, 3.000 € Abstand</h2>
<p>Der Atto 2 kostet ${h.eur(x.atto2.preis)}, der Atto 3 Evo ${h.eur(x.atto3.preis)}. Für den Aufpreis gibt es ${h.num(x.atto3.wltp - x.atto2.wltp)} km mehr Reichweite, ${h.num(x.atto3.kw! - x.atto2.kw!)} kW mehr Leistung und doppelt so viel Anhängelast, ${h.num(extra(x.atto3).anhaenger!)} statt ${h.num(extra(x.atto2).anhaenger!)} kg. Uns überzeugt der Atto 2 bei diesem Listenpreis nicht; er wird erst mit einem ordentlichen Rabatt interessant. Den Atto 3 stellen wir dem meistgekauften Skoda gegenüber, siehe ${h.a('byd-atto-3-vs-skoda-elroq', 'Atto 3 gegen Elroq')}.</p>
<h2>Sealion 7: groß, stark, durstig</h2>
<p>Mit ${h.num(x.sealion.verbrauch!, 1)} kWh je 100 km ist der Sealion 7 eines der durstigeren Autos der Liste. Der große Akku gleicht das nur zum Teil aus. Er bleibt ein bequemer Reisewagen mit viel Ausstattung, aber wer rechnet, landet beim Tesla: ${h.a('tesla-model-y-vs-byd-sealion-7', 'Model Y gegen Sealion 7')}.</p>
<h2>BYD Elektroauto: Preis je Kilometer Reichweite</h2>
${h.table(['Modell', 'Listenpreis ab', 'WLTP', 'Euro je km', 'Schnellladen 10–80 %', 'Neuzulassungen 2026'], ms.map((m) => [h.name(m), h.eur(m.preis), `${h.num(m.wltp)} km`, x.je(m), m.dc_min ? `${h.num(m.dc_min)} min` : '–', h.num(m.kba)]), 'BYD im Vergleich, Einstiegsversionen laut ADAC-Autokatalog')}
<p>Am günstigsten kaufen Sie Reichweite also beim Dolphin, am teuersten beim Dolphin Surf mit kleinem Akku. Das liegt am Sockel: Ein Auto hat Räder, Sitze und Elektronik, egal wie klein die Batterie ist. Andere Marken aus China mit ähnlichen Preisen zeigt ${h.a('chinesische-elektroautos', 'chinesische Elektroautos')}.</p>`; },
  },
});
