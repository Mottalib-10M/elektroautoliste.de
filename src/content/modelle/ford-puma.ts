import { defineModel } from '../../lib/guide-types';
export default defineModel({
  id: 'ford-puma', related: ['ford-explorer', 'hyundai-kona', 'elektro-suv', 'elektroauto-reichweite'], sources: ['kba', 'adacWinter', 'aral', 'bdew'],
  de: {
    title: 'Ford Puma Gen-E 2026: Preis, Verbrauch, Kofferraum, Laden',
    description: 'Ford Puma Gen-E 2026: Listenpreis laut Ford-Preisliste, WLTP-Spanne je nach Version, sparsamer Normverbrauch, großer Kofferraum und Schnellladezeit kompakt.',
    h1: 'Ford Puma Gen-E: sparsam, kompakt, viel Platz hinten',
    intro: 'Der Ford Puma Gen-E ist kurz, verbraucht wenig und hat einen ungewöhnlich großen Gepäckraum. Prüfen Sie, ob Akku und Ladeleistung zu Ihren Strecken passen.',
    resume: (h, m) => {
      const v = h.P.exemple.valeurs;
      const je100 = h.M.stromJe100(m.verbrauch ?? 0, h.M.mixPreis(v.zuhause));
      return `Den Ford Puma Gen-E gibt es ab ${h.eur(m.preis)}, alle Versionen haben denselben Akku mit ${h.num(m.akku ?? 0, 1)} kWh nutzbarer Kapazität. Ford nennt in der Preisliste vom 16.07.2026 eine WLTP-Reichweite von 386 bis ${h.num(m.wltp)} km und einen Verbrauch von 14,6 bis ${h.num(m.verbrauch ?? 0, 1)} kWh je 100 km; welcher Wert gilt, hängt von der Ausstattung ab. Wir rechnen mit dem günstigsten Wertepaar. An der Gleichstromsäule lädt der Puma mit bis zu ${h.num(m.dc_kw ?? 0)} kW und braucht von 10 auf 80 % etwa ${h.num(m.dc_min ?? 0)} Minuten. Eine Ladeleistung für Wechselstrom, also an der Wallbox, steht weder in der Preisliste noch im Technikblatt. Bei ${h.num(m.laenge ?? 0)} mm Länge fasst der Kofferraum ${h.num(m.kofferraum ?? 0)} Liter bis zur Gepäckablage. <!--ex-->Laden Sie ${v.zuhause} % zu Hause und fahren ${h.num(v.km)} km im Jahr, kosten 100 km im Puma rund ${h.eur(je100)} Strom, aufs Jahr gerechnet etwa ${h.eur(je100 * v.km / 100)}.<!--/ex--> Laut Kraftfahrt-Bundesamt kamen von Januar bis ${h.M.KBA.bis_text.de} ${h.num(m.kba)} neue Puma Gen-E auf die Straße (Rang ${m.rang}).`;
    },
    faqs: (h, m) => [
      { q: 'Warum nennt Ford für den Puma Gen-E zwei Reichweiten?', a: `Ford gibt für den Puma Gen-E eine Spanne von 386 bis ${h.num(m.wltp)} km nach WLTP an, beim Verbrauch 14,6 bis ${h.num(m.verbrauch ?? 0, 1)} kWh je 100 km. Der Akku ist bei allen Versionen gleich, die Unterschiede kommen von der Ausstattung. Die Einstiegsversion für ${h.eur(m.preis)} erreicht den oberen Wert von ${h.num(m.wltp)} km. Wer eine höhere Linie wählt, rechnet besser mit dem unteren Wert.` },
      { q: 'Mit wie viel kW lädt der Ford Puma Gen-E an der Wallbox?', a: `Das geht aus den Unterlagen nicht hervor: Weder die Ford-Preisliste vom 16.07.2026 noch das Technikblatt nennen eine Ladeleistung für Wechselstrom. Belegt ist nur das Schnellladen mit bis zu ${h.num(m.dc_kw ?? 0)} kW und etwa ${h.num(m.dc_min ?? 0)} Minuten von 10 auf 80 %. Fragen Sie vor dem Kauf einer Wallbox beim Händler nach dem verbauten Bordlader.` },
      { q: 'Wie groß ist der Kofferraum im Ford Puma Gen-E?', a: `Ford gibt ${h.num(m.kofferraum ?? 0)} Liter bis zur Gepäckablage an, bei einer Fahrzeuglänge von ${h.num(m.laenge ?? 0)} mm ohne Anhängevorrichtung. Der Hyundai Kona Elektro ist ${h.num((h.m('hyundai-kona').laenge ?? 0) - (m.laenge ?? 0))} mm länger, hat aber nur ${h.num(h.m('hyundai-kona').kofferraum ?? 0)} Liter. Für einen Wagen dieser Länge ist das Ladevolumen des Puma also groß.` },
    ],
    body: (h, m) => {
      const kona = h.m('hyundai-kona');
      const ev3 = h.m('kia-ev3');
      const suv = h.M.auswahl({ segment: 'suv' }).filter((x) => x.verbrauch !== null);
      const sparsamer = suv.filter((x) => (x.verbrauch ?? 0) < (m.verbrauch ?? 0)).length;
      return `
<h2>Verbrauch: der Puma Gen-E rechnet sich an der Steckdose</h2>
<p>Mit ${h.num(m.verbrauch ?? 0, 1)} kWh je 100 km im besten Fall ${sparsamer === 0 ? 'liegt kein anderes SUV unserer Liste niedriger' : `verbrauchen nur ${h.num(sparsamer)} SUV unserer Liste weniger`}. Zum Vergleich: ${h.name(kona)} ${h.num(kona.verbrauch ?? 0, 1)} kWh, ${h.name(ev3)} ${h.num(ev3.verbrauch ?? 0, 1)} kWh. Der Unterschied wirkt klein, summiert sich aber. Auf ${h.num(h.P.exemple.valeurs.km)} km sind es gegenüber dem Kona nach Norm rund ${h.num(Math.round(((kona.verbrauch ?? 0) - (m.verbrauch ?? 0)) * h.P.exemple.valeurs.km / 100))} kWh weniger im Jahr. Wie viel das in Euro ausmacht, hängt von Ihrem Strompreis ab.</p>
<h2>Kurz gebaut, groß im Heck</h2>
<p>Der Puma ist ${h.num(m.laenge ?? 0)} mm lang und damit kürzer als der ${h.a('hyundai-kona', 'Kona Elektro')} (${h.num(kona.laenge ?? 0)} mm) oder der ${h.name(ev3)} (${h.num(ev3.laenge ?? 0)} mm). Trotzdem passt mehr hinein: ${h.num(m.kofferraum ?? 0)} Liter gegen ${h.num(kona.kofferraum ?? 0)} und ${h.num(ev3.kofferraum ?? 0)} Liter. Wer in der Stadt einen Parkplatz sucht und am Wochenende viel Gepäck hat, findet hier eine seltene Kombination. Platz gibt es für ${h.num(m.sitze ?? 0)} Personen.</p>
<h2>Was die Reichweitenspanne für Sie bedeutet</h2>
<p>Die ${h.num(m.wltp)} km gelten für die günstigste Ausführung. Am unteren Ende der Ford-Spanne stehen 386 km. Im Winter bei Temperaturen um 0 °C rechnen wir für die Einstiegsversion mit etwa ${h.num(Math.round(h.M.alltagsReichweite(m.wltp, 'winter') / 5) * 5)} km, für die Version am unteren Ende mit rund ${h.num(Math.round(h.M.alltagsReichweite(386, 'winter') / 5) * 5)} km. Auf Kurzstrecken bei strengem Frost fällt die Reichweite noch tiefer. Unsere Seite zur ${h.a('elektroauto-reichweite', 'Reichweite im Alltag')} erklärt, wie diese Abschläge zustande kommen.</p>
<h2>Ford Puma Gen-E oder Explorer?</h2>
<p>Wer bei Ford mehr Reichweite will, landet beim ${h.a('ford-explorer', 'Ford Explorer')}. Er beginnt bei ${h.eur(h.m('ford-explorer').preis)} mit ${h.num(h.m('ford-explorer').wltp)} km WLTP, ist aber ${h.num((h.m('ford-explorer').laenge ?? 0) - (m.laenge ?? 0))} mm länger. Der Puma bleibt die Wahl für alle, denen ${h.num(m.wltp)} km auf dem Papier genügen.</p>`;
    },
  },
  en: {
    title: 'Ford Puma Gen-E Germany 2026: Price, Range Spread, Boot',
    description: 'Ford Puma Gen-E in Germany 2026: list price, WLTP range spread by trim, low rated consumption, a large boot for its length and DC charging time from Ford.',
    h1: 'Ford Puma Gen-E in Germany: efficient, compact, roomy boot',
    intro: 'In Germany the Ford Puma Gen-E is short, frugal and has an unusually big boot. Check whether its battery and charging speed suit the trips you actually make.',
    resume: (h, m) => {
      const v = h.P.exemple.valeurs;
      const je100 = h.M.stromJe100(m.verbrauch ?? 0, h.M.mixPreis(v.zuhause));
      return `In Germany the Ford Puma Gen-E starts at ${h.eur(m.preis)}, and every version uses the same battery with ${h.num(m.akku ?? 0, 1)} kWh of usable capacity. Ford’s German price list dated 16 July 2026 gives a WLTP range of 386 to ${h.num(m.wltp)} km and consumption of 14.6 to ${h.num(m.verbrauch ?? 0, 1)} kWh per 100 km, depending on trim. We work with the best pair of figures. On a DC rapid charger the Puma takes up to ${h.num(m.dc_kw ?? 0)} kW and needs about ${h.num(m.dc_min ?? 0)} minutes from 10 to 80%. An AC charging rate, the one that matters for a home wallbox, appears in neither the price list nor the technical sheet. At ${h.num(m.laenge ?? 0)} mm long, the car has ${h.num(m.kofferraum ?? 0)} litres of boot space up to the parcel shelf. <!--ex-->If you charge ${v.zuhause}% at home and drive ${h.num(v.km)} km a year, 100 km in the Puma cost about ${h.eur(je100)} in electricity, roughly ${h.eur(je100 * v.km / 100)} a year.<!--/ex--> The Federal Motor Transport Authority (KBA) recorded ${h.num(m.kba)} new Puma Gen-E registrations from January to ${h.M.KBA.bis_text.en} (rank ${m.rang}).`;
    },
    faqs: (h, m) => [
      { q: 'Why does Ford give two range figures for the Puma Gen-E?', a: `Ford quotes a spread of 386 to ${h.num(m.wltp)} km WLTP for the Puma Gen-E, and 14.6 to ${h.num(m.verbrauch ?? 0, 1)} kWh per 100 km. The battery is identical across versions; the difference comes from the equipment. The entry version at ${h.eur(m.preis)} reaches the top figure of ${h.num(m.wltp)} km. If you choose a higher trim, plan with the lower figure.` },
      { q: 'What is the Ford Puma Gen-E wallbox charging power?', a: `The documents do not say. Neither Ford’s German price list of 16 July 2026 nor the technical sheet gives an AC charging rate. What is published is DC rapid charging at up to ${h.num(m.dc_kw ?? 0)} kW and about ${h.num(m.dc_min ?? 0)} minutes from 10 to 80%. Before buying a wallbox, ask the dealer which on-board charger your car has.` },
      { q: 'How big is the Ford Puma Gen-E boot?', a: `Ford quotes ${h.num(m.kofferraum ?? 0)} litres up to the parcel shelf, for a car ${h.num(m.laenge ?? 0)} mm long without a tow bar. The Hyundai Kona Elektro is ${h.num((h.m('hyundai-kona').laenge ?? 0) - (m.laenge ?? 0))} mm longer but has only ${h.num(h.m('hyundai-kona').kofferraum ?? 0)} litres. For its length, the Puma carries a lot.` },
    ],
    body: (h, m) => {
      const kona = h.m('hyundai-kona');
      const ev3 = h.m('kia-ev3');
      const suv = h.M.auswahl({ segment: 'suv' }).filter((x) => x.verbrauch !== null);
      const sparsamer = suv.filter((x) => (x.verbrauch ?? 0) < (m.verbrauch ?? 0)).length;
      return `
<h2>Running costs: where the Puma Gen-E pays back</h2>
<p>At ${h.num(m.verbrauch ?? 0, 1)} kWh per 100 km in the best case, ${sparsamer === 0 ? 'no other SUV on our list is rated lower' : `only ${h.num(sparsamer)} SUVs on our list use less`}. For comparison: ${h.name(kona)} ${h.num(kona.verbrauch ?? 0, 1)} kWh, ${h.name(ev3)} ${h.num(ev3.verbrauch ?? 0, 1)} kWh. The gap looks small but adds up. Over ${h.num(h.P.exemple.valeurs.km)} km it is about ${h.num(Math.round(((kona.verbrauch ?? 0) - (m.verbrauch ?? 0)) * h.P.exemple.valeurs.km / 100))} kWh a year less than the Kona on paper. What that is worth in euros depends on your electricity tariff.</p>
<h2>Short outside, big at the back</h2>
<p>The Puma measures ${h.num(m.laenge ?? 0)} mm, shorter than the ${h.a('hyundai-kona', 'Kona Elektro')} (${h.num(kona.laenge ?? 0)} mm) or the ${h.name(ev3)} (${h.num(ev3.laenge ?? 0)} mm). Yet it holds more: ${h.num(m.kofferraum ?? 0)} litres against ${h.num(kona.kofferraum ?? 0)} and ${h.num(ev3.kofferraum ?? 0)} litres. If you hunt for parking in town and pack a lot at weekends, that combination is rare. It seats ${h.num(m.sitze ?? 0)}.</p>
<h2>What the range spread means in practice</h2>
<p>The ${h.num(m.wltp)} km apply to the cheapest version; the bottom of Ford’s spread is 386 km. Around 0 °C in winter we estimate about ${h.num(Math.round(h.M.alltagsReichweite(m.wltp, 'winter') / 5) * 5)} km for the entry version and roughly ${h.num(Math.round(h.M.alltagsReichweite(386, 'winter') / 5) * 5)} km for the low end of the spread. Short trips in hard frost bring it lower still. Our page on ${h.a('elektroauto-reichweite', 'real-world range')} explains how those deductions are worked out.</p>
<h2>Ford Puma Gen-E or Explorer?</h2>
<p>If you want more range from Ford, the next step is the ${h.a('ford-explorer', 'Ford Explorer')}. It starts at ${h.eur(h.m('ford-explorer').preis)} with ${h.num(h.m('ford-explorer').wltp)} km WLTP but is ${h.num((h.m('ford-explorer').laenge ?? 0) - (m.laenge ?? 0))} mm longer. The Puma remains the pick if ${h.num(m.wltp)} km on paper is enough for you.</p>`;
    },
  },
});
