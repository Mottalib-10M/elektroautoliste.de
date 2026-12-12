import { defineModel } from '../../lib/guide-types';
export default defineModel({
  id: 'byd-dolphin-surf', related: ['fiat-grande-panda', 'dacia-spring', 'guenstige-elektroautos', 'elektroauto-kleinwagen'], sources: ['kba', 'bafaVoraussetzungen', 'richtlinie', 'adacLaden'],
  de: {
    title: 'BYD Dolphin Surf 2026: Listenpreis, Barpreis und Reichweite',
    description: 'BYD Dolphin Surf 2026: echter Listenpreis statt Werbepreis, Active oder Boost, WLTP-Reichweite, nur vier Sitze und Schnellladen mit kleinem Akku im Überblick.',
    h1: 'BYD Dolphin Surf: was hinter dem Werbepreis steckt',
    intro: 'Beim Dolphin Surf ist der beworbene Barpreis nicht der Listenpreis. Hier sehen Sie, was der Wagen ohne Förderung kostet und welche Version zu Ihren Wegen passt.',
    resume: (h, m) => {
      const v = h.P.exemple.valeurs;
      const tag = v.km / 365;
      return `Der BYD Dolphin Surf kostet laut BYD-Konfigurator ab ${h.eur(m.preis)} als ${m.version}. Diese Basis fährt nach WLTP ${h.num(m.wltp)} km mit ${h.num(m.akku ?? 0)} kWh Akku. Den ${m.max_version ?? ''} listet BYD für ${h.eur(m.max_preis ?? 0)}, er schafft ${h.num(m.max_wltp ?? 0)} km. Vorsicht beim Barpreis aus der BYD-Werbung: Er ist kein Listenpreis, sondern der Listenpreis abzüglich eines BYD-Bonus und einer angenommenen staatlichen E-Auto-Prämie, die nur bekommt, wer förderberechtigt ist. Die Prämie liegt zwischen ${h.eur(h.M.PRAEMIE.min)} und ${h.eur(h.M.PRAEMIE.max)}, das BAFA legt sie nach Haushaltseinkommen und Kindern fest, für Neuwagen mit Zulassung ab dem 1.1.2026. Wichtig für Familien: Alle Versionen sind laut Ausstattungsliste Viersitzer. <!--ex-->Bei ${h.num(v.km)} km im Jahr fahren Sie im Schnitt ${h.num(Math.round(tag))} km am Tag; der Active müsste dann, rein nach WLTP, etwa alle ${h.num(Math.floor(m.wltp / tag))} Tage an die Steckdose, bei ${v.zuhause} % davon zu Hause.<!--/ex--> Von Januar bis ${h.M.KBA.bis_text.de} wurden ${h.num(m.kba)} Dolphin Surf neu zugelassen, Rang ${m.rang}.`;
    },
    faqs: (h, m) => [
      { q: 'Ist der Barpreis des BYD Dolphin Surf der echte Preis?', a: `Nur unter Bedingungen. BYD rechnet im Aktionspreis den eigenen E-Bonus und eine angenommene staatliche E-Auto-Prämie bereits heraus. Die Prämie gibt es aber nur, wenn Ihr Haushalt förderberechtigt ist. Der Listenpreis laut Konfigurator liegt für den ${m.version} bei ${h.eur(m.preis)}. Rechnen Sie mit diesem Wert und ziehen Sie eine Prämie erst ab, wenn Sie wissen, dass Sie sie bekommen.` },
      { q: 'Wie viele Sitze hat der BYD Dolphin Surf?', a: `Vier. Laut Ausstattungsliste von BYD sind alle Versionen des Dolphin Surf als Viersitzer ausgelegt, also auch der teurere ${m.max_version ?? ''}. Wer regelmäßig zu fünft fährt, muss sich nach einem anderen Kleinwagen umsehen. Der ${h.name(h.m('fiat-grande-panda'))} etwa hat ${h.num(h.m('fiat-grande-panda').sitze ?? 0)} Sitze und kostet ab ${h.eur(h.m('fiat-grande-panda').preis)}.` },
      { q: 'Wie schnell lädt der BYD Dolphin Surf an der Schnellladesäule?', a: `Der Active lädt an Gleichstrom mit bis zu ${h.num(m.dc_kw ?? 0)} kW und braucht von 10 auf 80 % etwa ${h.num(m.dc_min ?? 0)} Minuten. Weil der Akku nur ${h.num(m.akku ?? 0)} kWh hat, kommen dabei rund ${h.num(Math.round((m.akku ?? 0) * 0.7))} kWh hinzu, was nach WLTP für gut ${h.num(Math.round(m.wltp * 0.7 / 10) * 10)} km reicht. An der Wallbox sind es ${h.num(m.ac_kw ?? 0)} kW.` },
    ],
    body: (h, m) => {
      const gp = h.m('fiat-grande-panda');
      const sp = h.m('dacia-spring');
      const extra = (m.max_wltp ?? 0) - m.wltp;
      return `
<h2>Listenpreis, Bonus, Prämie: so lesen Sie das BYD-Angebot</h2>
<p>In der Werbung steht der BYD Dolphin Surf mit einem Barpreis, der weit unter ${h.eur(m.preis)} liegt. BYD hat davon zwei Posten abgezogen: einen eigenen E-Bonus und die staatliche Förderung in der angenommenen Höhe. Das BAFA prüft die Förderung aber nach Ihrem Einkommen und Ihren Kindern; ob und in welcher Höhe sie kommt, entscheidet sich nicht im Autohaus. Für einen ehrlichen Vergleich mit anderen Modellen nehmen Sie deshalb den Listenpreis. Die ${h.a('guenstige-elektroautos', 'Liste günstiger Elektroautos')} rechnet überall mit Listenpreisen ohne Förderung.</p>
<h2>Active oder Boost</h2>
<p>Der Schritt zur größeren Batterie kostet ${h.eur((m.max_preis ?? 0) - m.preis)} und bringt ${h.num(extra)} km WLTP-Reichweite mehr. Mit dem Active kommen Sie im Winter auf rund ${h.num(Math.round(h.M.alltagsReichweite(m.wltp, 'winter') / 5) * 5)} km, mit dem Boost auf etwa ${h.num(Math.round(h.M.alltagsReichweite(m.max_wltp ?? 0, 'winter') / 5) * 5)} km. Wer fast nur in der Stadt fährt und eine Lademöglichkeit am Haus hat, kommt mit dem kleinen Akku zurecht. Wer pendelt oder öfter die Großeltern im Nachbarort besucht, sollte den Boost zumindest durchrechnen.</p>
<h2>Vier Sitze: der BYD Dolphin Surf neben Spring und Grande Panda</h2>
<p>Viersitzer sind unter den kleinen Elektroautos keine Ausnahme; auch der ${h.a('dacia-spring', 'Dacia Spring')} hat ${h.num(sp.sitze ?? 0)} Plätze und kostet ab ${h.eur(sp.preis)}. Der ${h.a('fiat-grande-panda', 'Fiat Grande Panda')} bietet für ${h.eur(gp.preis - m.preis)} mehr ${h.num(gp.sitze ?? 0)} Sitze, ${h.num(gp.wltp)} km WLTP und ${h.num(gp.kofferraum ?? 0)} Liter Kofferraum. Der Dolphin Surf hat ${h.num(m.kofferraum ?? 0)} Liter bei ${h.num(m.laenge ?? 0)} mm Länge. Wenn Sie selten mehr als zwei Mitfahrer haben, ist der fehlende fünfte Platz kein Nachteil.</p>`;
    },
  },
  en: {
    title: 'BYD Dolphin Surf Germany 2026: List Price, Range, 4 Seats',
    description: 'BYD Dolphin Surf in Germany 2026: the real list price behind the advertised cash price, Active or Boost, WLTP range, four seats only and DC charging time.',
    h1: 'BYD Dolphin Surf in Germany: the price behind the advert',
    intro: 'The cash price BYD advertises for the Dolphin Surf is not its list price. See what the car costs without a grant and which version suits your driving.',
    resume: (h, m) => {
      const v = h.P.exemple.valeurs;
      const tag = v.km / 365;
      return `According to BYD’s German configurator, the BYD Dolphin Surf starts at ${h.eur(m.preis)} as the ${m.version}. This base car covers ${h.num(m.wltp)} km on the WLTP cycle from a ${h.num(m.akku ?? 0)} kWh battery. The ${m.max_version ?? ''} is listed at ${h.eur(m.max_preis ?? 0)} and reaches ${h.num(m.max_wltp ?? 0)} km. Treat BYD’s advertised cash price with care: it is not a list price but the list price minus a BYD bonus and an assumed federal EV grant, which you only receive if you are eligible. That grant, the E-Auto-Prämie run by BAFA, ranges from ${h.eur(h.M.PRAEMIE.min)} to ${h.eur(h.M.PRAEMIE.max)} depending on household income and children, for new cars registered from 1 January 2026. One point for families: every version has four seats, according to the equipment list. <!--ex-->At ${h.num(v.km)} km a year you average ${h.num(Math.round(tag))} km a day; going by WLTP, the Active would need a charge about every ${h.num(Math.floor(m.wltp / tag))} days, ${v.zuhause}% of it at home.<!--/ex--> From January to ${h.M.KBA.bis_text.en}, ${h.num(m.kba)} Dolphin Surf were newly registered in Germany, rank ${m.rang}.`;
    },
    faqs: (h, m) => [
      { q: 'Is the advertised BYD Dolphin Surf cash price the real price?', a: `Only under conditions. BYD’s promotional price already deducts its own bonus and an assumed federal EV grant. You only get that grant if your household is eligible. The configurator list price for the ${m.version} is ${h.eur(m.preis)}. Budget with that figure, and subtract a grant only once you know you will receive it.` },
      { q: 'How many seats does the BYD Dolphin Surf have?', a: `Four. BYD’s equipment list shows every Dolphin Surf version as a four-seater, including the dearer ${m.max_version ?? ''}. If you regularly travel as five, look at another small car. The ${h.name(h.m('fiat-grande-panda'))}, for example, has ${h.num(h.m('fiat-grande-panda').sitze ?? 0)} seats and starts at ${h.eur(h.m('fiat-grande-panda').preis)}.` },
      { q: 'How fast does the BYD Dolphin Surf charge at a rapid charger?', a: `The Active charges on DC at up to ${h.num(m.dc_kw ?? 0)} kW and needs about ${h.num(m.dc_min ?? 0)} minutes from 10 to 80%. With only ${h.num(m.akku ?? 0)} kWh in the battery, that adds roughly ${h.num(Math.round((m.akku ?? 0) * 0.7))} kWh, enough for a good ${h.num(Math.round(m.wltp * 0.7 / 10) * 10)} km by WLTP. On a home wallbox it takes ${h.num(m.ac_kw ?? 0)} kW.` },
    ],
    body: (h, m) => {
      const gp = h.m('fiat-grande-panda');
      const sp = h.m('dacia-spring');
      const extra = (m.max_wltp ?? 0) - m.wltp;
      return `
<h2>List price, bonus, grant: reading the BYD offer</h2>
<p>BYD advertises the BYD Dolphin Surf with a cash price well below ${h.eur(m.preis)}. Two items have been taken off: BYD’s own bonus and the federal grant at an assumed amount. BAFA, the federal office that pays the grant, checks your income and children; whether you get it, and how much, is not decided at the dealership. For a fair comparison with other cars, use the list price. Our ${h.a('guenstige-elektroautos', 'list of affordable electric cars')} uses list prices without grants throughout.</p>
<h2>Active or Boost</h2>
<p>Moving to the bigger battery costs ${h.eur((m.max_preis ?? 0) - m.preis)} and adds ${h.num(extra)} km of WLTP range. In winter the Active manages around ${h.num(Math.round(h.M.alltagsReichweite(m.wltp, 'winter') / 5) * 5)} km, the Boost about ${h.num(Math.round(h.M.alltagsReichweite(m.max_wltp ?? 0, 'winter') / 5) * 5)} km. If you drive mostly in town and can charge at home, the small battery will do. If you commute or regularly visit family in the next town, at least run the numbers on the Boost.</p>
<h2>Four seats: the BYD Dolphin Surf next to the Spring and Grande Panda</h2>
<p>Four-seaters are not unusual among small electric cars; the ${h.a('dacia-spring', 'Dacia Spring')} also has ${h.num(sp.sitze ?? 0)} seats and starts at ${h.eur(sp.preis)}. For ${h.eur(gp.preis - m.preis)} more, the ${h.a('fiat-grande-panda', 'Fiat Grande Panda')} offers ${h.num(gp.sitze ?? 0)} seats, ${h.num(gp.wltp)} km WLTP and ${h.num(gp.kofferraum ?? 0)} litres of boot. The Dolphin Surf has ${h.num(m.kofferraum ?? 0)} litres at ${h.num(m.laenge ?? 0)} mm long. If you rarely carry more than two passengers, the missing fifth seat costs you nothing.</p>`;
    },
  },
});
