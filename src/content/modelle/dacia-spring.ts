import { defineModel } from '../../lib/guide-types';
export default defineModel({
  id: 'dacia-spring', related: ['leapmotor-t03', 'citroen-e-c3', 'vergleich-spring-t03-ec3', 'guenstige-elektroautos'], sources: ['kba', 'bafaVoraussetzungen', 'bdew', 'adacLaden'],
  de: {
    title: 'Dacia Spring 2026: neue Generation, Preis und Reichweite',
    description: 'Dacia Spring der zweiten Generation ab Dezember 2026: Listenpreis, WLTP-Reichweite, Akku, Schnellladen nur mit Power-Paket, vier Sitze und Kofferraum.',
    h1: 'Dacia Spring: das günstigste Elektroauto der Liste',
    intro: 'Den neuen Dacia Spring gibt es laut ADAC seit Dezember 2026 beim Händler. Was er kostet, wie weit er fährt und warum Schnellladen beim Kauf Aufpreis kostet.',
    resume: (h, m) => `Der neue Dacia Spring kostet als ${m.version} ${h.eur(m.preis)} Listenpreis und fährt nach WLTP ${h.num(m.wltp)} km. Damit ist er ${h.M.auswahl()[0].id === m.id ? 'das günstigste Modell' : 'eines der günstigsten Modelle'} unserer Liste; auf jeden Kilometer Reichweite laut Prospekt kommen beim Kauf rund ${h.eur(h.M.euroJeKm(m))} Listenpreis. Der ADAC führt ihn als zweite Generation mit Versionen ab Dezember 2026. Im Unterboden sitzt ein Akku mit ${h.num(m.akku ?? 0, 1)} kWh, geladen wird serienmäßig nur mit Wechselstrom und ${h.num(m.ac_kw ?? 0, 1)} kW. Dacia rechnet in der Werbung die volle E-Auto-Prämie schon ab und kommt so auf ${h.eur(h.M.nachPraemie(m.preis, h.M.PRAEMIE.max))}; tatsächlich zahlt das BAFA zwischen ${h.eur(h.M.PRAEMIE.min)} und ${h.eur(h.M.PRAEMIE.max)}, abhängig von Einkommen und Kindern, und einen Rechtsanspruch gibt es nicht. <!--ex-->Wer ${h.num(h.P.exemple.valeurs.km)} km im Jahr fährt und zu ${h.P.exemple.valeurs.zuhause} % daheim lädt, zahlt für den Strom des Spring etwa ${h.eur(h.M.stromJe100(m.verbrauch ?? 0, h.M.mixPreis(h.P.exemple.valeurs.zuhause)) * h.P.exemple.valeurs.km / 12 / 100)} im Monat.<!--/ex--> Unter dem Namen Spring wurden von Januar bis ${h.M.KBA.bis_text.de} laut Kraftfahrt-Bundesamt ${h.num(m.kba)} Autos neu zugelassen.`,
    faqs: (h, m) => {
      const dc = m.dc_option_kw;
      return [
        { q: 'Wie weit kommt der Dacia Spring im Winter?', a: `Bei Temperaturen um 0 °C bleiben von den ${h.num(m.wltp)} km nach WLTP rechnerisch rund ${h.num(Math.round(h.M.alltagsReichweite(m.wltp, 'winter')))} km, auf kurzen Wegen bei −7 °C rund ${h.num(Math.round(h.M.alltagsReichweite(m.wltp, 'kurz')))} km, weil Innenraum und Akku jedes Mal neu geheizt werden. Grundlage sind die Wintermessungen des ADAC über mehrere Modelle, keine eigene Messung des Spring. Wer täglich 20 bis 30 km fährt, lädt damit auch im Frost nur etwa einmal pro Woche.` },
        { q: 'Kann der neue Dacia Spring an der Schnellladesäule laden?', a: `Nur mit dem optionalen Power-Paket. Serienmäßig lädt der Spring ausschließlich mit Wechselstrom und ${h.num(m.ac_kw ?? 0, 1)} kW. Das Paket bringt einen CCS-Anschluss${dc ? ` mit bis zu ${h.num(dc)} kW` : ''} und schnelleres Laden an der Wallbox. Dacia nennt die Ladezeit nur ab 15 % Akkustand; einen Preis für das Paket konnten wir den Seiten nicht eindeutig entnehmen.` },
        { q: 'Was kostet der Dacia Spring nach Abzug der Prämie?', a: `Dacia wirbt mit ${h.eur(h.M.nachPraemie(m.preis, h.M.PRAEMIE.max))}. Das ist der Listenpreis von ${h.eur(m.preis)} minus der höchsten E-Auto-Prämie. Nur Haushalte mit niedrigem Einkommen und Kindern erreichen diesen Betrag, andere Haushalte bekommen weniger, im unteren Fall ${h.eur(h.M.PRAEMIE.min)}. Dann kostet der Spring ${h.eur(h.M.nachPraemie(m.preis, h.M.PRAEMIE.min))}.` },
        { q: 'Wie viele Sitze hat der Dacia Spring?', a: `Der Spring ist für ${h.num(m.sitze ?? 0)} Personen zugelassen. Hinter der Rückbank fasst der Kofferraum ${h.num(m.kofferraum ?? 0)} Liter, gemessen ohne Abdeckung; nach der VDA-Norm, mit der viele andere Hersteller rechnen, ist es deutlich weniger. Bei ${h.num((m.laenge ?? 0) / 1000, 2)} m Länge passt er in kurze Parklücken.` },
      ];
    },
    body: (h, m) => {
      const dc = m.dc_option_kw;
      const t03 = h.m('leapmotor-t03');
      const c3 = h.m('citroen-e-c3');
      return `
<h2>Der neue Dacia Spring ab Dezember 2026</h2>
<p>Dacia nennt das Auto „neuer Spring“ und „Made in Europe“, gebaut auf einer aktuellen Renault-Plattform. Bestellt werden können zwei Ausstattungen, Expression und Journey. Beide haben denselben Motor mit ${h.num(m.kw ?? 0)} kW und dieselbe Normreichweite von ${h.num(m.wltp)} km; Journey kostet ${h.eur((m.max_preis ?? 0) - m.preis)} mehr. Die Modellseite wirbt mit „bis zu 250 km“, die Versionsseiten nennen für beide Linien den niedrigeren Wert, den wir hier verwenden.</p>
<h2>Schnellladen gibt es nur gegen Aufpreis</h2>
<p>Ohne Zusatzpaket hängt der Spring nur am Wechselstrom. Mit ${h.num(m.ac_kw ?? 0, 1)} kW ist der Akku über Nacht an jeder Wallbox voll, auf der Autobahn wird das aber zum Problem: Eine normale Typ-2-Säule braucht für eine Ladung mehrere Stunden. Wer regelmäßig längere Strecken fährt, nimmt das Power-Paket mit CCS-Buchse${dc ? ` und bis zu ${h.num(dc)} kW Gleichstrom` : ''}. Rein rechnerisch kosten 70 % des Akkus an einer öffentlichen AC-Säule ${h.eur(h.M.ladung1080(m.akku ?? 0, h.M.PREIS.ac))}, zu Hause ${h.eur(h.M.ladung1080(m.akku ?? 0, h.M.PREIS.zuhause))}. Die Preise der Ladeanbieter vergleicht ${h.a('elektroauto-laden-kosten', 'Was Laden kostet')}.</p>
<h2>Platz für vier</h2>
<p>Der Spring hat ${h.num(m.sitze ?? 0)} Sitzplätze. Der Kofferraum fasst ${h.num(m.kofferraum ?? 0)} Liter ohne Abdeckung, beim Journey etwas weniger. Die Außenlänge beträgt ${h.num(m.laenge ?? 0)} mm. Für eine Familie, die regelmäßig zu viert mit Gepäck reist, ist das knapp; als Zweitwagen für Einkauf und Arbeitsweg reicht es.</p>
<h2>Spring, Leapmotor T03 oder Citroën ë-C3</h2>
${h.modelle([m, t03, c3], 'Die drei günstigsten Elektroautos der Liste')}
<p>Der ${h.a('leapmotor-t03', 'Leapmotor T03')} kostet ${h.eur(t03.preis - m.preis)} mehr, hat aber einen größeren Akku und Gleichstromladen ab Werk. Der ${h.a('citroen-e-c3', 'Citroën ë-C3')} ist mit ${h.num((c3.laenge ?? 0) / 1000, 2)} m spürbar länger und bietet fünf Sitze. Die Gegenüberstellung aller drei finden Sie unter ${h.a('vergleich-spring-t03-ec3', 'Spring, T03 und ë-C3 im Vergleich')}.</p>`;
    },
  },
  en: {
    title: 'Dacia Spring Germany 2026: New Generation, Price, Range',
    description: 'Second-generation Dacia Spring in Germany from December 2026: list price, WLTP range, battery, rapid charging only with the Power pack, four seats and boot.',
    h1: 'Dacia Spring in Germany: the cheapest EV on the list',
    intro: 'According to ADAC, the new Dacia Spring has been at German dealers since December 2026. What it costs, how far it goes and why rapid charging is a paid option when you buy.',
    resume: (h, m) => `The new Dacia Spring lists at ${h.eur(m.preis)} in Germany as the ${m.version} and is rated at ${h.num(m.wltp)} km WLTP. That makes it ${h.M.auswahl()[0].id === m.id ? 'the cheapest model' : 'one of the cheapest models'} on our list, with about ${h.eur(h.M.euroJeKm(m))} of purchase price for each kilometre of brochure range. ADAC, the German motoring club, lists it as the second generation, with versions from December 2026. The battery holds ${h.num(m.akku ?? 0, 1)} kWh, and as standard the car charges only on AC at ${h.num(m.ac_kw ?? 0, 1)} kW. Dacia’s adverts already subtract the full E-Auto-Prämie and quote ${h.eur(h.M.nachPraemie(m.preis, h.M.PRAEMIE.max))}; in reality this federal EV grant, run by the BAFA agency, pays between ${h.eur(h.M.PRAEMIE.min)} and ${h.eur(h.M.PRAEMIE.max)} depending on income and children, and nobody is legally entitled to it. <!--ex-->Driving ${h.num(h.P.exemple.valeurs.km)} km a year and charging ${h.P.exemple.valeurs.zuhause}% at home, the Spring’s electricity comes to about ${h.eur(h.M.stromJe100(m.verbrauch ?? 0, h.M.mixPreis(h.P.exemple.valeurs.zuhause)) * h.P.exemple.valeurs.km / 12 / 100)} a month.<!--/ex--> Under the Spring name, ${h.num(m.kba)} cars were newly registered from January to ${h.M.KBA.bis_text.en}, according to the Federal Motor Transport Authority (KBA).`,
    faqs: (h, m) => {
      const dc = m.dc_option_kw;
      return [
        { q: 'How far does the Dacia Spring go in winter?', a: `Around 0 °C, the ${h.num(m.wltp)} km WLTP range works out at roughly ${h.num(Math.round(h.M.alltagsReichweite(m.wltp, 'winter')))} km, and on short trips at −7 °C at roughly ${h.num(Math.round(h.M.alltagsReichweite(m.wltp, 'kurz')))} km, because cabin and battery are heated from cold every time. This rests on ADAC’s winter measurements across several models, not on a test of the Spring itself. Driving 20 to 30 km a day, you still only charge about once a week in frost.` },
        { q: 'Can the new Dacia Spring use rapid chargers?', a: `Only with the optional Power pack. As standard the Spring charges on AC only, at ${h.num(m.ac_kw ?? 0, 1)} kW. The pack adds a CCS socket${dc ? ` for up to ${h.num(dc)} kW` : ''} and faster home charging. Dacia only quotes charging time from a 15% state of charge, and we could not find a clear price for the pack on Dacia’s German pages.` },
        { q: 'What does the Dacia Spring cost after the German EV grant?', a: `Dacia advertises ${h.eur(h.M.nachPraemie(m.preis, h.M.PRAEMIE.max))}: the ${h.eur(m.preis)} list price minus the highest E-Auto-Prämie. Only lower-income households with children reach that figure; other households get less, as little as ${h.eur(h.M.PRAEMIE.min)}, which leaves the Spring at ${h.eur(h.M.nachPraemie(m.preis, h.M.PRAEMIE.min))}. The grant only applies to new cars registered in Germany.` },
        { q: 'How many seats does the Dacia Spring have?', a: `The Spring is approved for ${h.num(m.sitze ?? 0)} people. The boot holds ${h.num(m.kofferraum ?? 0)} litres measured without the parcel cover; under the VDA standard many other makers use, the figure is clearly lower. At ${h.num((m.laenge ?? 0) / 1000, 2)} m long it slips into short parking spaces.` },
      ];
    },
    body: (h, m) => {
      const dc = m.dc_option_kw;
      const t03 = h.m('leapmotor-t03');
      const c3 = h.m('citroen-e-c3');
      return `
<h2>The new Dacia Spring from December 2026</h2>
<p>Dacia calls it the “new Spring”, made in Europe on a current Renault platform. Two trims are on sale, Expression and Journey. Both share the ${h.num(m.kw ?? 0)} kW motor and the same ${h.num(m.wltp)} km rated range; Journey adds ${h.eur((m.max_preis ?? 0) - m.preis)}. The model page advertises “up to 250 km”, but the version pages give both trims the lower figure we use here.</p>
<h2>Rapid charging costs extra</h2>
<p>Without the add-on pack the Spring relies on AC. At ${h.num(m.ac_kw ?? 0, 1)} kW it refills overnight on any Wallbox (home charger), but on a long trip a public Type 2 post takes hours. If you regularly leave town, order the Power pack with its CCS socket${dc ? ` and up to ${h.num(dc)} kW DC` : ''}. Putting 70% of the battery back costs about ${h.eur(h.M.ladung1080(m.akku ?? 0, h.M.PREIS.ac))} at a public AC post and ${h.eur(h.M.ladung1080(m.akku ?? 0, h.M.PREIS.zuhause))} at home. Charging tariffs are compared on ${h.a('elektroauto-laden-kosten', 'EV charging costs')}.</p>
<h2>Room for four</h2>
<p>The Spring has ${h.num(m.sitze ?? 0)} seats. The boot takes ${h.num(m.kofferraum ?? 0)} litres without the cover, a little less in the Journey. Overall length is ${h.num(m.laenge ?? 0)} mm. A family of four travelling with luggage will find it tight; as a second car for shopping and commuting it does the job.</p>
<h2>Spring, Leapmotor T03 or Citroën ë-C3</h2>
${h.modelle([m, t03, c3], 'The three cheapest EVs on the list')}
<p>The ${h.a('leapmotor-t03', 'Leapmotor T03')} costs ${h.eur(t03.preis - m.preis)} more but brings a bigger battery and DC charging as standard. The ${h.a('citroen-e-c3', 'Citroën ë-C3')} is noticeably longer at ${h.num((c3.laenge ?? 0) / 1000, 2)} m and seats five. All three side by side: ${h.a('vergleich-spring-t03-ec3', 'Spring, T03 and ë-C3 compared')}.</p>`;
    },
  },
});
