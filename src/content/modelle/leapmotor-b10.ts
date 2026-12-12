import { defineModel } from '../../lib/guide-types';
export default defineModel({
  id: 'leapmotor-b10', related: ['leapmotor-t03', 'hyundai-kona', 'elektro-suv', 'elektroauto-laden-kosten'], sources: ['kba', 'ionity', 'enbw', 'adacWinter'],
  de: {
    title: 'Leapmotor B10 2026: Preis, großer Akku und Schnellladen',
    description: 'Leapmotor B10 2026 in Deutschland: nur noch eine Batterie, Listenpreis, WLTP-Reichweite, Ladezeit an der Schnellladesäule und Kosten je Kilowattstunde Akku.',
    h1: 'Leapmotor B10: ein Akku, ein Preis, viel Reichweite',
    intro: 'Der B10 kommt in Deutschland mit genau einer Batteriegröße. Was bekommen Sie für den Einstiegspreis, und was kostet das Fahren mit Ihrem Profil?',
    resume: (h, m) => {
      const v = h.P.exemple.valeurs;
      const woche = v.km / 52;
      const jahr = h.M.stromJe100(m.verbrauch ?? 0, h.M.mixPreis(v.zuhause)) * v.km / 100;
      return `Der Leapmotor B10 kostet in Deutschland ab ${h.eur(m.preis)} und hat immer denselben Akku mit ${h.num(m.akku ?? 0, 1)} kWh. Die Einstiegsversion ${m.version} schafft ${h.num(m.wltp)} km nach WLTP, so steht es in der Preis- und Ausstattungsbroschüre mit Stand 01.12.2026. Eine kleinere Batterie bietet Leapmotor hierzulande nicht mehr an; die Ausstattung EU-DESIGN ändert am Akku nichts. Rechnerisch zahlen Sie damit ${h.eur(m.preis / (m.akku ?? 1))} je Kilowattstunde Batterie. An der Gleichstromsäule nimmt der B10 bis zu ${h.num(m.dc_kw ?? 0)} kW auf und braucht von 10 auf 80 % etwa ${h.num(m.dc_min ?? 0)} Minuten. Gebaut wird die Elektroversion für Europa in Saragossa, dort ist die Endmontage. <!--ex-->Wer ${h.num(v.km)} km im Jahr fährt, legt im Schnitt ${h.num(Math.round(woche))} km pro Woche zurück; bei ${v.zuhause} % Ladung zu Hause kostet der Strom für den B10 rund ${h.eur(jahr)} im Jahr.<!--/ex--> Neu zugelassen wurden von Januar bis ${h.M.KBA.bis_text.de} ${h.num(m.kba)} Exemplare, das ist Rang ${m.rang} in der KBA-Statistik.`;
    },
    faqs: (h, m) => [
      { q: 'Gibt es den Leapmotor B10 mit kleinerer Batterie?', a: `In Deutschland nicht mehr. Laut Leapmotor-Broschüre mit Stand 01.12.2026 wird nur noch die Batterie mit ${h.num(m.akku ?? 0, 1)} kWh angeboten, wahlweise in der Ausstattung EU-LOOK oder EU-DESIGN. Die Einstiegsversion kostet ${h.eur(m.preis)} und fährt ${h.num(m.wltp)} km nach WLTP. Eine günstigere Variante mit weniger Reichweite steht nicht in der Liste.` },
      { q: 'Wie lange lädt der Leapmotor B10 von 10 auf 80 Prozent?', a: `Leapmotor gibt etwa ${h.num(m.dc_min ?? 0)} Minuten an, bei einer Ladeleistung von bis zu ${h.num(m.dc_kw ?? 0)} kW an der Gleichstromsäule. In dieser Zeit fließen rund ${h.num(Math.round((m.akku ?? 0) * 0.7))} kWh in den Akku, was zum Ad-hoc-Preis an der Schnellladesäule etwa ${h.eur(h.M.ladung1080(m.akku ?? 0, h.M.PREIS.dc))} kostet. An der Wallbox lädt der B10 mit ${h.num(m.ac_kw ?? 0)} kW.` },
      { q: 'Wo wird der Leapmotor B10 für Deutschland gebaut?', a: `Die Elektroversion des B10 für Europa wird in Saragossa in Spanien endmontiert, so führt es Leapmotor für die erste Generation des B10 BEV EU. Der Listenpreis in Deutschland beginnt bei ${h.eur(m.preis)}. Mit der E-Auto-Prämie, die das BAFA nach Haushaltseinkommen und Kindern bemisst, kann er für Neuwagen mit Zulassung ab dem 1.1.2026 um ${h.eur(h.M.PRAEMIE.min)} bis ${h.eur(h.M.PRAEMIE.max)} sinken.` },
    ],
    body: (h, m) => {
      const suv = h.M.auswahl({ segment: 'suv' });
      const med = h.M.mediaan(suv.map((x) => x.preis));
      const kona = h.m('hyundai-kona');
      const t03 = h.m('leapmotor-t03');
      return `
<h2>Leapmotor B10 im Preisvergleich der Elektro-SUV</h2>
<p>Unter den ${h.num(suv.length)} meistgekauften Elektro-SUV unserer Liste liegt der mittlere Einstiegspreis bei ${h.eur(med)}. Der B10 bleibt mit ${h.eur(m.preis)} darunter und hat trotzdem einen der größeren Akkus. Ein Beispiel aus derselben Größenklasse: Der ${h.a('hyundai-kona', 'Hyundai Kona Elektro')} startet bei ${h.eur(kona.preis)} mit ${h.num(kona.akku ?? 0)} kWh und ${h.num(kona.wltp)} km. Beim B10 sind es ${h.num(m.akku ?? 0, 1)} kWh und ${h.num(m.wltp)} km für weniger Geld. Wie die übrigen SUV abschneiden, zeigt ${h.a('elektro-suv', 'unsere SUV-Übersicht')}.</p>
<h2>Der Haken: Verbrauch über dem Durchschnitt</h2>
<p>Leapmotor nennt ${h.num(m.verbrauch ?? 0, 1)} kWh je 100 km. Der Kona kommt laut Hyundai mit ${h.num(kona.verbrauch ?? 0, 1)} kWh aus. Ein Teil des Akkuvorteils geht also an den höheren Verbrauch. Für Ihre Stromrechnung heißt das: Auf ${h.num(h.P.exemple.valeurs.km)} km im Jahr braucht der B10 nach Norm rund ${h.num(Math.round((m.verbrauch ?? 0) * h.P.exemple.valeurs.km / 100))} kWh, der Kona ${h.num(Math.round((kona.verbrauch ?? 0) * h.P.exemple.valeurs.km / 100))} kWh. Was eine Kilowattstunde zu Hause und unterwegs kostet, steht auf ${h.a('elektroauto-laden-kosten', 'der Seite zu den Ladekosten')}.</p>
<h2>Vom T03 zum B10: der Sprung innerhalb der Marke</h2>
<p>Der kleine ${h.a('leapmotor-t03', 'Leapmotor T03')} kostet ${h.eur(t03.preis)}, also ${h.eur(m.preis - t03.preis)} weniger. Dafür hat er ${h.num(t03.akku ?? 0, 1)} kWh Akku und ${h.num(t03.wltp)} km WLTP. Der B10 ist mit ${h.num(m.laenge ?? 0)} mm deutlich länger, fasst ${h.num(m.kofferraum ?? 0)} Liter im Kofferraum und hat Hinterradantrieb mit ${h.num(m.kw ?? 0)} kW. Wer mit dem T03 liebäugelt, aber regelmäßig Autobahn fährt, sollte beide nebeneinanderlegen: Beim Schnellladen trennen sie Welten, ${h.num(t03.dc_kw ?? 0)} kW gegen ${h.num(m.dc_kw ?? 0)} kW.</p>
<h2>Winter und Langstrecke</h2>
<p>Bei Temperaturen um den Gefrierpunkt schrumpft die Normreichweite in unserer Rechnung auf etwa ${h.num(Math.round(h.M.alltagsReichweite(m.wltp, 'winter') / 5) * 5)} km. Eine Fahrt über ${h.num(h.P.exemple.valeurs.strecke)} km ${h.M.alltagsReichweite(m.wltp, 'winter') > h.P.exemple.valeurs.strecke ? 'schaffen Sie damit auch im Winter ohne Ladestopp' : 'braucht im Winter einen Ladestopp'}. Wird es länger, kostet jeder Halt an der Schnellladesäule nach Herstellerangabe rund ${h.num(m.dc_min ?? 0)} Minuten von 10 auf 80 %.</p>`;
    },
  },
  en: {
    title: 'Leapmotor B10 Germany 2026: Price, Battery, Fast Charging',
    description: 'Leapmotor B10 in Germany 2026: one battery size left, list price, WLTP range, rapid charging time and what you pay per kilowatt-hour of battery capacity.',
    h1: 'Leapmotor B10 in Germany: one battery, one price, plenty of range',
    intro: 'In Germany the B10 comes with exactly one battery size. What does the entry price buy, and what does it cost to run on your own mileage?',
    resume: (h, m) => {
      const v = h.P.exemple.valeurs;
      const woche = v.km / 52;
      const jahr = h.M.stromJe100(m.verbrauch ?? 0, h.M.mixPreis(v.zuhause)) * v.km / 100;
      return `In Germany the Leapmotor B10 starts at ${h.eur(m.preis)}, and every electric B10 has the same ${h.num(m.akku ?? 0, 1)} kWh battery. The entry version, ${m.version}, is rated at ${h.num(m.wltp)} km WLTP according to Leapmotor’s German price and equipment brochure dated 1 December 2026. A smaller battery is no longer offered here; the EU-DESIGN trim changes the equipment, not the battery. That works out at ${h.eur(m.preis / (m.akku ?? 1))} per kWh of battery. On a DC rapid charger the B10 takes up to ${h.num(m.dc_kw ?? 0)} kW and needs about ${h.num(m.dc_min ?? 0)} minutes from 10 to 80%. Final assembly of the European electric version takes place in Zaragoza, Spain. <!--ex-->At ${h.num(v.km)} km a year you cover around ${h.num(Math.round(woche))} km a week; with ${v.zuhause}% of charging done at home, electricity for the B10 comes to about ${h.eur(jahr)} a year.<!--/ex--> From January to ${h.M.KBA.bis_text.en}, ${h.num(m.kba)} were newly registered, rank ${m.rang} in the Federal Motor Transport Authority (KBA) figures.`;
    },
    faqs: (h, m) => [
      { q: 'Is the Leapmotor B10 sold with a smaller battery in Germany?', a: `No longer. Leapmotor’s brochure dated 1 December 2026 lists only the ${h.num(m.akku ?? 0, 1)} kWh battery for Germany, in either EU-LOOK or EU-DESIGN trim. The entry version costs ${h.eur(m.preis)} and is rated at ${h.num(m.wltp)} km WLTP. There is no cheaper variant with less range on the list.` },
      { q: 'How long does the Leapmotor B10 take to charge from 10 to 80%?', a: `Leapmotor quotes about ${h.num(m.dc_min ?? 0)} minutes at up to ${h.num(m.dc_kw ?? 0)} kW on a DC charger. That adds roughly ${h.num(Math.round((m.akku ?? 0) * 0.7))} kWh, which costs about ${h.eur(h.M.ladung1080(m.akku ?? 0, h.M.PREIS.dc))} at an ad-hoc rapid-charging price. On a wallbox, the home charging unit, the B10 charges at ${h.num(m.ac_kw ?? 0)} kW.` },
      { q: 'Where is the Leapmotor B10 for Germany built?', a: `Leapmotor lists final assembly in Zaragoza, Spain, for the first generation of the European electric B10. The German list price starts at ${h.eur(m.preis)}. The E-Auto-Prämie, the federal EV grant run by BAFA and based on household income and children, can lower that by ${h.eur(h.M.PRAEMIE.min)} to ${h.eur(h.M.PRAEMIE.max)} for new cars registered from 1 January 2026.` },
    ],
    body: (h, m) => {
      const suv = h.M.auswahl({ segment: 'suv' });
      const med = h.M.mediaan(suv.map((x) => x.preis));
      const kona = h.m('hyundai-kona');
      const t03 = h.m('leapmotor-t03');
      return `
<h2>Leapmotor B10 against other electric SUVs</h2>
<p>Across the ${h.num(suv.length)} best-selling electric SUVs on our list, the median entry price is ${h.eur(med)}. The B10 undercuts that at ${h.eur(m.preis)} and still carries one of the larger batteries. Take the ${h.a('hyundai-kona', 'Hyundai Kona Elektro')}: it starts at ${h.eur(kona.preis)} with ${h.num(kona.akku ?? 0)} kWh and ${h.num(kona.wltp)} km. The B10 offers ${h.num(m.akku ?? 0, 1)} kWh and ${h.num(m.wltp)} km for less money. The rest of the field is in ${h.a('elektro-suv', 'our electric SUV overview')}.</p>
<h2>The catch: higher consumption</h2>
<p>Leapmotor quotes ${h.num(m.verbrauch ?? 0, 1)} kWh per 100 km; Hyundai gives the Kona ${h.num(kona.verbrauch ?? 0, 1)} kWh. Part of the battery advantage is eaten up by that. Over ${h.num(h.P.exemple.valeurs.km)} km a year the B10 uses about ${h.num(Math.round((m.verbrauch ?? 0) * h.P.exemple.valeurs.km / 100))} kWh on paper, the Kona ${h.num(Math.round((kona.verbrauch ?? 0) * h.P.exemple.valeurs.km / 100))} kWh. What a kWh costs at home and on the road is covered on ${h.a('elektroauto-laden-kosten', 'our charging cost page')}.</p>
<h2>From T03 to B10 within the brand</h2>
<p>The small ${h.a('leapmotor-t03', 'Leapmotor T03')} costs ${h.eur(t03.preis)}, which is ${h.eur(m.preis - t03.preis)} less, with ${h.num(t03.akku ?? 0, 1)} kWh and ${h.num(t03.wltp)} km WLTP. The B10 is much longer at ${h.num(m.laenge ?? 0)} mm, holds ${h.num(m.kofferraum ?? 0)} litres in the boot and drives the rear wheels with ${h.num(m.kw ?? 0)} kW. If you are tempted by the T03 but use the Autobahn a lot, compare the two side by side: at rapid chargers it is ${h.num(t03.dc_kw ?? 0)} kW against ${h.num(m.dc_kw ?? 0)} kW.</p>
<h2>Winter and long trips</h2>
<p>Around freezing point our estimate puts the range at about ${h.num(Math.round(h.M.alltagsReichweite(m.wltp, 'winter') / 5) * 5)} km. A ${h.num(h.P.exemple.valeurs.strecke)} km trip ${h.M.alltagsReichweite(m.wltp, 'winter') > h.P.exemple.valeurs.strecke ? 'therefore works without a charging stop even in winter' : 'needs one charging stop in winter'}. On longer runs, each rapid-charging stop takes about ${h.num(m.dc_min ?? 0)} minutes from 10 to 80% according to Leapmotor.</p>`;
    },
  },
});
