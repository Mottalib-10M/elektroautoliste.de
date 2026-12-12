import { defineModel } from '../../lib/guide-types';
export default defineModel({
  id: 'fiat-grande-panda', related: ['fiat-500e', 'renault-5', 'byd-dolphin-surf', 'elektroauto-kleinwagen'], sources: ['kba', 'bdew', 'adacWinter', 'bafaVoraussetzungen'],
  de: {
    title: 'Fiat Grande Panda Elektro 2026: neuer Akku, Preis, Platz',
    description: 'Fiat Grande Panda Elektro 2026: Listenpreis laut Fiat-Preisliste, neue größere Batterie mit mehr WLTP-Reichweite, fünf Sitze, Kofferraum und Stromkosten.',
    h1: 'Fiat Grande Panda Elektro: jetzt auch mit großem Akku',
    intro: 'Fiat hat dem Grande Panda Elektro eine zweite, größere Batterie spendiert. Was kostet sie, wie weit kommen Sie damit, und reicht vielleicht die kleine?',
    resume: (h, m) => {
      const v = h.P.exemple.valeurs;
      const jahr = h.M.stromJe100(m.verbrauch ?? 0, h.M.mixPreis(v.zuhause)) * v.km / 100;
      return `Der Fiat Grande Panda Elektro startet bei ${h.eur(m.preis)} als ${m.version}. Diese Ausführung schafft ${h.num(m.wltp)} km nach WLTP mit ${h.num(m.akku ?? 0, 1)} kWh netto. Neu in der Fiat-Preisliste vom November 2026 ist eine Batterie mit 54 kWh, mit der der Grande Panda bis zu ${h.num(m.max_wltp ?? 0)} km weit kommt; diesen Höchstwert erreicht der ${m.max_version ?? ''} für ${h.eur(m.max_preis ?? 0)}. Das sind ${h.num((m.max_wltp ?? 0) - m.wltp)} km mehr als beim Einstieg. An der Wallbox lädt jeder Grande Panda Elektro mit ${h.num(m.ac_kw ?? 0)} kW, an Gleichstrom mit bis zu ${h.num(m.dc_kw ?? 0)} kW. Platz gibt es für ${h.num(m.sitze ?? 0)} Personen, der Kofferraum fasst ${h.num(m.kofferraum ?? 0)} Liter. <!--ex-->Bei ${h.num(v.km)} km im Jahr, ${v.zuhause} % davon zu Hause geladen, gibt der Grande Panda mit dem kleinen Akku rund ${h.eur(jahr / 52)} pro Woche für Strom aus, also etwa ${h.eur(jahr)} im Jahr.<!--/ex--> Laut Kraftfahrt-Bundesamt wurden von Januar bis ${h.M.KBA.bis_text.de} ${h.num(m.kba)} Grande Panda Elektro neu zugelassen, Rang ${m.rang}.`;
    },
    faqs: (h, m) => [
      { q: 'Wie weit kommt der Fiat Grande Panda mit der neuen 54-kWh-Batterie?', a: `Laut Fiat-Preisliste vom November 2026 bis zu ${h.num(m.max_wltp ?? 0)} km nach WLTP, und zwar in der Ausstattung ${m.max_version ?? ''}. Sie kostet ${h.eur(m.max_preis ?? 0)}. Im Winter rechnen wir mit rund ${h.num(Math.round(h.M.alltagsReichweite(m.max_wltp ?? 0, 'winter') / 5) * 5)} km. Der Einstieg mit kleinerem Akku liegt bei ${h.num(m.wltp)} km nach WLTP.` },
      { q: 'Reicht beim Fiat Grande Panda Elektro der kleine Akku?', a: `Für viele Stadt- und Pendelprofile ja. Der ${m.version} fährt ${h.num(m.wltp)} km nach WLTP, im Winter nach unserer Rechnung etwa ${h.num(Math.round(h.M.alltagsReichweite(m.wltp, 'winter') / 5) * 5)} km. Bei ${h.num(Math.round(h.P.exemple.valeurs.km / 365))} km täglicher Fahrt, wie in unserem Beispiel mit ${h.num(h.P.exemple.valeurs.km)} km im Jahr, laden Sie selbst im Winter nur alle paar Tage. Der größere Akku kostet ${h.eur((m.max_preis ?? 0) - m.preis)} mehr.` },
      { q: 'Fiat Grande Panda Elektro oder Fiat 500e?', a: `Beide starten bei ${h.eur(m.preis)}${h.m('fiat-500e').preis === m.preis ? '' : ` bzw. ${h.eur(h.m('fiat-500e').preis)}`}. Der Grande Panda bietet ${h.num(m.wltp)} statt ${h.num(h.m('fiat-500e').wltp)} km WLTP, ${h.num(m.kofferraum ?? 0)} statt ${h.num(h.m('fiat-500e').kofferraum ?? 0)} Liter Kofferraum und ist ${h.num((m.laenge ?? 0) - (h.m('fiat-500e').laenge ?? 0))} mm länger. Der 500e verbraucht nach Norm weniger: ${h.num(h.m('fiat-500e').verbrauch ?? 0, 1)} gegenüber ${h.num(m.verbrauch ?? 0, 1)} kWh je 100 km. Wer oft Gepäck oder Mitfahrer dabeihat, ist mit dem Grande Panda besser bedient.` },
    ],
    body: (h, m) => {
      const f5 = h.m('fiat-500e');
      const r5 = h.m('renault-5');
      return `
<h2>Die neue Batterie im Fiat Grande Panda</h2>
<p>Bisher gab es den elektrischen Grande Panda nur mit einem Akku von ${h.num(m.akku ?? 0, 1)} kWh netto. Fiat ergänzt ihn jetzt um eine Batterie mit 54 kWh. Die größte Reichweite, ${h.num(m.max_wltp ?? 0)} km nach WLTP, erzielt die Ausstattung ${m.max_version ?? ''} zum Listenpreis von ${h.eur(m.max_preis ?? 0)}. Zwischen dieser Version und dem Einstieg liegen ${h.eur((m.max_preis ?? 0) - m.preis)}; jeder zusätzliche Normkilometer kostet damit rund ${h.eur(((m.max_preis ?? 0) - m.preis) / ((m.max_wltp ?? 0) - m.wltp))}. Im Vergleich der Kleinwagen ist das ein spürbarer Schritt nach oben.</p>
<h2>Gleicher Preis wie der 500e, mehr Auto</h2>
<p>Der ${h.a('fiat-500e', 'Fiat 500e')} kostet ab ${h.eur(f5.preis)} und damit ${f5.preis === m.preis ? 'genauso viel wie' : `${h.eur(Math.abs(f5.preis - m.preis))} ${f5.preis > m.preis ? 'mehr als' : 'weniger als'}`} der Grande Panda. Dafür ist er ${h.num((m.laenge ?? 0) - (f5.laenge ?? 0))} mm kürzer, fährt ${h.num(f5.wltp)} km nach WLTP und hat ${h.num(f5.kofferraum ?? 0)} Liter Gepäckraum. Wer einen zweiten Wagen nur für die Innenstadt sucht, mag den Kleineren vorziehen. Als einziges Auto für eine Familie passt der Grande Panda mit ${h.num(m.sitze ?? 0)} Sitzen und ${h.num(m.kofferraum ?? 0)} Litern besser.</p>
<h2>Verbrauch: der Preis für die Größe</h2>
<p>Fiat gibt für den Einstieg ${h.num(m.verbrauch ?? 0, 1)} kWh je 100 km an. Das ist mehr als beim 500e (${h.num(f5.verbrauch ?? 0, 1)} kWh) und beim ${h.a('renault-5', 'Renault 5')} (${h.num(r5.verbrauch ?? 0, 1)} kWh). Auf ${h.num(h.P.exemple.valeurs.km)} km im Jahr sind das gegenüber dem Renault rund ${h.num(Math.round(((m.verbrauch ?? 0) - (r5.verbrauch ?? 0)) * h.P.exemple.valeurs.km / 100))} kWh mehr. Bei einem Haushaltsstrompreis wie in unserem Beispiel macht das im Jahr nur einen kleinen Betrag aus, der Platzgewinn ist dauerhaft. Zu Hause mit ${h.num(m.ac_kw ?? 0)} kW geladen, ist der leere Akku rechnerisch in rund ${h.num((m.akku ?? 0) / (m.ac_kw ?? 1), 1)} Stunden wieder voll. Weitere kleine Elektroautos vergleicht ${h.a('elektroauto-kleinwagen', 'unsere Kleinwagen-Seite')}.</p>`;
    },
  },
  en: {
    title: 'Fiat Grande Panda Germany 2026: New Battery, Price, Space',
    description: 'Fiat Grande Panda Elektro in Germany 2026: list price from Fiat’s price list, the new larger battery with more WLTP range, five seats, boot size and power cost.',
    h1: 'Fiat Grande Panda Elektro in Germany: now with a bigger battery',
    intro: 'Fiat has given the electric Grande Panda a second, larger battery. What does it cost, how far does it go, and is the small one enough for you?',
    resume: (h, m) => {
      const v = h.P.exemple.valeurs;
      const jahr = h.M.stromJe100(m.verbrauch ?? 0, h.M.mixPreis(v.zuhause)) * v.km / 100;
      return `In Germany the Fiat Grande Panda Elektro starts at ${h.eur(m.preis)} as the ${m.version}. This version is rated at ${h.num(m.wltp)} km WLTP from ${h.num(m.akku ?? 0, 1)} kWh net. New in Fiat’s German price list of November 2026 is a 54 kWh battery that takes the Grande Panda up to ${h.num(m.max_wltp ?? 0)} km; that top figure belongs to the ${m.max_version ?? ''} at ${h.eur(m.max_preis ?? 0)}. That is ${h.num((m.max_wltp ?? 0) - m.wltp)} km more than the entry car. Every Grande Panda Elektro charges at ${h.num(m.ac_kw ?? 0)} kW on a wallbox, the home charging unit, and at up to ${h.num(m.dc_kw ?? 0)} kW on DC. It seats ${h.num(m.sitze ?? 0)} and the boot holds ${h.num(m.kofferraum ?? 0)} litres. <!--ex-->At ${h.num(v.km)} km a year with ${v.zuhause}% charged at home, the small-battery Grande Panda spends around ${h.eur(jahr / 52)} a week on electricity, about ${h.eur(jahr)} a year.<!--/ex--> According to the Federal Motor Transport Authority (KBA), ${h.num(m.kba)} Grande Panda Elektro were newly registered from January to ${h.M.KBA.bis_text.en}, rank ${m.rang}.`;
    },
    faqs: (h, m) => [
      { q: 'How far does the Fiat Grande Panda go with the new 54 kWh battery?', a: `Up to ${h.num(m.max_wltp ?? 0)} km WLTP according to Fiat’s German price list of November 2026, in the ${m.max_version ?? ''} trim. It costs ${h.eur(m.max_preis ?? 0)}. In winter we estimate roughly ${h.num(Math.round(h.M.alltagsReichweite(m.max_wltp ?? 0, 'winter') / 5) * 5)} km. The entry car with the smaller battery is rated at ${h.num(m.wltp)} km WLTP.` },
      { q: 'Is the small battery enough in the Fiat Grande Panda Elektro?', a: `For many town and commuting profiles, yes. The ${m.version} is rated at ${h.num(m.wltp)} km WLTP, about ${h.num(Math.round(h.M.alltagsReichweite(m.wltp, 'winter') / 5) * 5)} km in winter by our estimate. At ${h.num(Math.round(h.P.exemple.valeurs.km / 365))} km a day, as in our example of ${h.num(h.P.exemple.valeurs.km)} km a year, you only charge every few days even in winter. The bigger battery costs ${h.eur((m.max_preis ?? 0) - m.preis)} more.` },
      { q: 'Fiat Grande Panda Elektro or Fiat 500e?', a: `Both start at ${h.eur(m.preis)}${h.m('fiat-500e').preis === m.preis ? '' : ` and ${h.eur(h.m('fiat-500e').preis)} respectively`}. The Grande Panda offers ${h.num(m.wltp)} rather than ${h.num(h.m('fiat-500e').wltp)} km WLTP, ${h.num(m.kofferraum ?? 0)} rather than ${h.num(h.m('fiat-500e').kofferraum ?? 0)} litres of boot and is ${h.num((m.laenge ?? 0) - (h.m('fiat-500e').laenge ?? 0))} mm longer. The 500e has the lower rated consumption: ${h.num(h.m('fiat-500e').verbrauch ?? 0, 1)} against ${h.num(m.verbrauch ?? 0, 1)} kWh per 100 km.` },
    ],
    body: (h, m) => {
      const f5 = h.m('fiat-500e');
      const r5 = h.m('renault-5');
      return `
<h2>The new battery in the Fiat Grande Panda</h2>
<p>Until now the electric Grande Panda came only with a ${h.num(m.akku ?? 0, 1)} kWh net battery. Fiat now adds a 54 kWh option. The longest range, ${h.num(m.max_wltp ?? 0)} km WLTP, goes to the ${m.max_version ?? ''} trim at a list price of ${h.eur(m.max_preis ?? 0)}. That version is ${h.eur((m.max_preis ?? 0) - m.preis)} dearer than the entry car, so each extra rated kilometre costs about ${h.eur(((m.max_preis ?? 0) - m.preis) / ((m.max_wltp ?? 0) - m.wltp))}. Among small cars, that is a noticeable step up.</p>
<h2>Same price as the 500e, more car</h2>
<p>The ${h.a('fiat-500e', 'Fiat 500e')} starts at ${h.eur(f5.preis)}, ${f5.preis === m.preis ? 'exactly the same as' : `${h.eur(Math.abs(f5.preis - m.preis))} ${f5.preis > m.preis ? 'more than' : 'less than'}`} the Grande Panda. It is ${h.num((m.laenge ?? 0) - (f5.laenge ?? 0))} mm shorter, rated at ${h.num(f5.wltp)} km WLTP and has ${h.num(f5.kofferraum ?? 0)} litres of luggage space. As a second car for the city centre, the smaller one may suit you. As a family’s only car, the Grande Panda with ${h.num(m.sitze ?? 0)} seats and ${h.num(m.kofferraum ?? 0)} litres fits better.</p>
<h2>Consumption: the cost of the extra size</h2>
<p>Fiat quotes ${h.num(m.verbrauch ?? 0, 1)} kWh per 100 km for the entry version. That is more than the 500e (${h.num(f5.verbrauch ?? 0, 1)} kWh) and the ${h.a('renault-5', 'Renault 5')} (${h.num(r5.verbrauch ?? 0, 1)} kWh). Over ${h.num(h.P.exemple.valeurs.km)} km a year that is roughly ${h.num(Math.round(((m.verbrauch ?? 0) - (r5.verbrauch ?? 0)) * h.P.exemple.valeurs.km / 100))} kWh more than the Renault. Charged at home at ${h.num(m.ac_kw ?? 0)} kW, an empty battery is full again in about ${h.num((m.akku ?? 0) / (m.ac_kw ?? 1), 1)} hours on paper. More small electric cars are compared on ${h.a('elektroauto-kleinwagen', 'our small car page')}.</p>`;
    },
  },
});
