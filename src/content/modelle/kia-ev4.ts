import { defineModel } from '../../lib/guide-types';
export default defineModel({
  id: 'kia-ev4', related: ['tesla-model-3', 'vw-id3', 'elektroauto-reichweite', 'elektroauto-leasing'], sources: ['kba', 'adacWinter', 'enbw', 'bdew'],
  de: {
    title: 'Kia EV4 2026: Preis und Reichweite von Air und Langstrecke',
    description: 'Kia EV4 2026 in Deutschland: Einstiegspreis und Preis der Langstreckenbatterie laut Kia-Preisliste, WLTP-Reichweite beider Akkus, Ladezeit und das Model 3.',
    h1: 'Kia EV4: Einstieg oder Langstreckenakku?',
    intro: 'Zwischen der kleinsten und der größten Batterie des EV4 liegen fast zweihundert Kilometer Normreichweite. Prüfen Sie, welche Version zu Ihren Fahrten passt.',
    resume: (h, m) => {
      const v = h.P.exemple.valeurs;
      return `Der Kia EV4 kostet in Deutschland ab ${h.eur(m.preis)} in der Version ${m.version} und fährt damit ${h.num(m.wltp)} km nach WLTP. Die Variante mit der größten Reichweite ist der ${m.max_version ?? ''} für ${h.eur(m.max_preis ?? 0)}; Kia gibt für ihn ${h.num(m.max_wltp ?? 0)} km an. So steht es in der Preisliste vom 16. November 2026 für das Modelljahr 2027. Zwischen beiden liegen ${h.eur((m.max_preis ?? 0) - m.preis)} und ${h.num((m.max_wltp ?? 0) - m.wltp)} km. Der Einstiegsakku hat ${h.num(m.akku ?? 0, 1)} kWh, lädt an der Schnellladesäule mit bis zu ${h.num(m.dc_kw ?? 0)} kW und ist nach Kia-Angabe in etwa ${h.num(m.dc_min ?? 0)} Minuten von 10 auf 80 % geladen. Der Normverbrauch liegt bei ${h.num(m.verbrauch ?? 0, 1)} kWh je 100 km. <!--ex-->Wer ${h.num(v.km)} km im Jahr fährt, bräuchte mit dem Einstiegs-EV4 rechnerisch ${h.num(Math.ceil(v.km / m.wltp))} volle Ladungen nach WLTP, mit der Langstreckenbatterie ${h.num(Math.ceil(v.km / (m.max_wltp ?? 1)))}; bei ${v.zuhause} % davon zu Hause kostet der Strom für den kleinen Akku rund ${h.eur(h.M.stromJe100(m.verbrauch ?? 0, h.M.mixPreis(v.zuhause)) * v.km / 100)} im Jahr.<!--/ex--> Von Januar bis ${h.M.KBA.bis_text.de} wurden ${h.num(m.kba)} EV4 neu zugelassen, Rang ${m.rang}.`;
    },
    faqs: (h, m) => [
      { q: 'Welcher Kia EV4 hat die größte Reichweite?', a: `Unter den Versionen mit Frontantrieb und 17-Zoll-Rädern kommt der ${m.max_version ?? ''} am weitesten, nämlich ${h.num(m.max_wltp ?? 0)} km nach WLTP. Er kostet laut Kia-Preisliste ${h.eur(m.max_preis ?? 0)}, also ${h.eur((m.max_preis ?? 0) - m.preis)} mehr als der Einstieg mit ${h.num(m.wltp)} km. Im Winter bleiben davon nach unserer Rechnung rund ${h.num(Math.round(h.M.alltagsReichweite(m.max_wltp ?? 0, 'winter') / 5) * 5)} km.` },
      { q: 'Kia EV4 oder Tesla Model 3: welcher ist günstiger?', a: `Beim Einstiegspreis liegt das ${h.name(h.m('tesla-model-3'))} mit ${h.eur(h.m('tesla-model-3').preis)} ${h.m('tesla-model-3').preis < m.preis ? 'unter' : 'über'} dem EV4 mit ${h.eur(m.preis)}. Auch bei der WLTP-Reichweite der Basis hat Tesla mit ${h.num(h.m('tesla-model-3').wltp)} km gegenüber ${h.num(m.wltp)} km die Nase vorn. Der EV4 lädt mit ${h.num(m.ac_kw ?? 0)} kW an der Wallbox und hat ${h.num(m.kofferraum ?? 0)} Liter Kofferraum.` },
      { q: 'Wie lange lädt der Kia EV4 an der Schnellladesäule?', a: `Kia nennt für den EV4 mit ${h.num(m.akku ?? 0, 1)} kWh etwa ${h.num(m.dc_min ?? 0)} Minuten von 10 auf 80 %. Die Ladeleistung erreicht dabei bis zu ${h.num(m.dc_kw ?? 0)} kW. Eine solche Ladung von rund ${h.num(Math.round((m.akku ?? 0) * 0.7))} kWh kostet zum Ad-hoc-Preis an der Schnellladesäule etwa ${h.eur(h.M.ladung1080(m.akku ?? 0, h.M.PREIS.dc))}, an der Wallbox zu Hause rund ${h.eur(h.M.ladung1080(m.akku ?? 0, h.M.PREIS.zuhause))}.` },
    ],
    body: (h, m) => {
      const t3 = h.m('tesla-model-3');
      const id3 = h.m('vw-id3');
      const extraKm = (m.max_wltp ?? 0) - m.wltp;
      return `
<h2>Kia EV4: zwei Akkus, ein großer Abstand</h2>
<p>Beim Kia EV4 trennen die beiden Batterien mit Frontantrieb ${h.num(extraKm)} km WLTP-Reichweite. Dafür verlangt Kia ${h.eur((m.max_preis ?? 0) - m.preis)} mehr, also etwa ${h.eur(((m.max_preis ?? 0) - m.preis) / extraKm)} für jeden zusätzlichen Normkilometer. Die Motorleistung bleibt laut Versionsbezeichnung bei ${h.num(m.kw ?? 0)} kW. Wer im Alltag selten mehr als ${h.num(Math.round(h.M.alltagsReichweite(m.wltp, 'winter') / 10) * 10)} km am Stück fährt, also die Winterreichweite der Basis, braucht die große Batterie nicht. Wer regelmäßig quer durchs Land fährt, spart sich mit ihr Ladestopps: Im Winter bleiben vom Langstreckenakku nach unserer Rechnung rund ${h.num(Math.round(h.M.alltagsReichweite(m.max_wltp ?? 0, 'winter') / 10) * 10)} km, mehr als die Basis selbst bei mildem Wetter nach WLTP schafft.</p>
<h2>Der EV4 als Limousine neben dem Model 3</h2>
<p>Im Segment Limousine führt unsere Liste der meistgekauften Elektroautos neben dem größeren ${h.a('vw-id7', 'VW ID.7')} zwei Modelle in dieser Preisklasse: den EV4 und das ${h.a('tesla-model-3', 'Tesla Model 3')}. Das Model 3 startet bei ${h.eur(t3.preis)} mit ${h.num(t3.wltp)} km WLTP und verbraucht nach Norm ${h.num(t3.verbrauch ?? 0, 1)} kWh je 100 km, der EV4 ${h.num(m.verbrauch ?? 0, 1)} kWh. Beim Kofferraum liegt Tesla mit ${h.num(t3.kofferraum ?? 0)} Litern vor dem EV4 mit ${h.num(m.kofferraum ?? 0)} Litern. Der EV4 ist mit ${h.num(m.laenge ?? 0)} mm etwas kürzer als das Model 3 mit ${h.num(t3.laenge ?? 0)} mm.</p>
<h2>Kompakter Alternativvorschlag: der ID.3</h2>
<p>Wer eher kompakt denkt, schaut auch auf den ${h.a('vw-id3', 'VW ID.3')}: ab ${h.eur(id3.preis)}, ${h.num(id3.wltp)} km WLTP, ${h.num(id3.laenge ?? 0)} mm lang. Der EV4 bietet für ${h.eur(m.preis - id3.preis)} mehr ${h.num(m.wltp - id3.wltp)} km zusätzliche Normreichweite in der Basis. Wie stark sich die Reichweite im Alltag verändert, erklärt ${h.a('elektroauto-reichweite', 'unsere Seite zur Reichweite')}; ob Leasing günstiger ist als Kauf, prüfen Sie mit dem ${h.a('elektroauto-leasing', 'Leasingrechner')}.</p>`;
    },
  },
  en: {
    title: 'Kia EV4 Germany 2026: Entry Price and Long Range Battery',
    description: 'Kia EV4 in Germany 2026: entry price and long range battery price from Kia’s German price list, WLTP range of both, DC charging time and how it compares.',
    h1: 'Kia EV4 in Germany: entry model or long range battery?',
    intro: 'Almost two hundred kilometres of rated range separate the smallest and largest Kia EV4 battery sold in Germany. Check which version suits the trips you make.',
    resume: (h, m) => {
      const v = h.P.exemple.valeurs;
      return `In Germany the Kia EV4 starts at ${h.eur(m.preis)} as the ${m.version}, rated at ${h.num(m.wltp)} km WLTP. The longest-range version is the ${m.max_version ?? ''} at ${h.eur(m.max_preis ?? 0)}, for which Kia quotes ${h.num(m.max_wltp ?? 0)} km. Those figures are from Kia’s German price list dated 16 November 2026 for model year 2027. The gap between the two is ${h.eur((m.max_preis ?? 0) - m.preis)} and ${h.num((m.max_wltp ?? 0) - m.wltp)} km. The entry battery holds ${h.num(m.akku ?? 0, 1)} kWh, takes up to ${h.num(m.dc_kw ?? 0)} kW at a rapid charger and, according to Kia, goes from 10 to 80% in about ${h.num(m.dc_min ?? 0)} minutes. Rated consumption is ${h.num(m.verbrauch ?? 0, 1)} kWh per 100 km. <!--ex-->If you drive ${h.num(v.km)} km a year, the entry EV4 needs ${h.num(Math.ceil(v.km / m.wltp))} full charges by WLTP and the long range battery ${h.num(Math.ceil(v.km / (m.max_wltp ?? 1)))}; with ${v.zuhause}% done at home, electricity for the small battery comes to about ${h.eur(h.M.stromJe100(m.verbrauch ?? 0, h.M.mixPreis(v.zuhause)) * v.km / 100)} a year.<!--/ex--> From January to ${h.M.KBA.bis_text.en}, ${h.num(m.kba)} EV4 were newly registered, rank ${m.rang}.`;
    },
    faqs: (h, m) => [
      { q: 'Which Kia EV4 has the longest range?', a: `Among the front-wheel-drive versions on 17-inch wheels, the ${m.max_version ?? ''} goes furthest at ${h.num(m.max_wltp ?? 0)} km WLTP. Kia’s German price list puts it at ${h.eur(m.max_preis ?? 0)}, ${h.eur((m.max_preis ?? 0) - m.preis)} more than the ${h.num(m.wltp)} km entry version. In winter our estimate leaves roughly ${h.num(Math.round(h.M.alltagsReichweite(m.max_wltp ?? 0, 'winter') / 5) * 5)} km.` },
      { q: 'Kia EV4 or Tesla Model 3: which is cheaper in Germany?', a: `On entry price the ${h.name(h.m('tesla-model-3'))} at ${h.eur(h.m('tesla-model-3').preis)} is ${h.m('tesla-model-3').preis < m.preis ? 'below' : 'above'} the EV4 at ${h.eur(m.preis)}. Tesla also leads on base WLTP range, ${h.num(h.m('tesla-model-3').wltp)} km against ${h.num(m.wltp)} km. The EV4 charges at ${h.num(m.ac_kw ?? 0)} kW on a home wallbox and has a ${h.num(m.kofferraum ?? 0)} litre boot.` },
      { q: 'How long does the Kia EV4 take at a rapid charger?', a: `Kia quotes about ${h.num(m.dc_min ?? 0)} minutes from 10 to 80% for the EV4 with ${h.num(m.akku ?? 0, 1)} kWh. Charging power peaks at up to ${h.num(m.dc_kw ?? 0)} kW. Such a top-up of roughly ${h.num(Math.round((m.akku ?? 0) * 0.7))} kWh costs about ${h.eur(h.M.ladung1080(m.akku ?? 0, h.M.PREIS.dc))} at an ad-hoc rapid-charging price, or around ${h.eur(h.M.ladung1080(m.akku ?? 0, h.M.PREIS.zuhause))} from a home wallbox.` },
    ],
    body: (h, m) => {
      const t3 = h.m('tesla-model-3');
      const id3 = h.m('vw-id3');
      const extraKm = (m.max_wltp ?? 0) - m.wltp;
      return `
<h2>Kia EV4: two batteries, a wide gap</h2>
<p>On the Kia EV4, the two front-wheel-drive batteries are ${h.num(extraKm)} km of WLTP range apart. Kia charges ${h.eur((m.max_preis ?? 0) - m.preis)} more, roughly ${h.eur(((m.max_preis ?? 0) - m.preis) / extraKm)} for each extra rated kilometre. Motor output stays at ${h.num(m.kw ?? 0)} kW according to the version names. If you rarely drive more than ${h.num(Math.round(h.M.alltagsReichweite(m.wltp, 'winter') / 10) * 10)} km in one go, the base car’s winter range, you do not need the big battery. If you regularly cross the country, it saves charging stops: in winter the long range battery still gives roughly ${h.num(Math.round(h.M.alltagsReichweite(m.max_wltp ?? 0, 'winter') / 10) * 10)} km by our estimate, more than the base car is rated for in mild weather.</p>
<h2>The EV4 as a saloon next to the Model 3</h2>
<p>In the saloon segment, our list of best-selling electric cars has, besides the larger ${h.a('vw-id7', 'VW ID.7')}, two models in this price class: the EV4 and the ${h.a('tesla-model-3', 'Tesla Model 3')}. The Model 3 starts at ${h.eur(t3.preis)} with ${h.num(t3.wltp)} km WLTP and a rated ${h.num(t3.verbrauch ?? 0, 1)} kWh per 100 km, against ${h.num(m.verbrauch ?? 0, 1)} kWh for the EV4. Tesla also has more boot, ${h.num(t3.kofferraum ?? 0)} litres against ${h.num(m.kofferraum ?? 0)}. At ${h.num(m.laenge ?? 0)} mm the EV4 is a little shorter than the Model 3 at ${h.num(t3.laenge ?? 0)} mm.</p>
<h2>A compact alternative: the ID.3</h2>
<p>If you think in compact-car terms, also look at the ${h.a('vw-id3', 'VW ID.3')}: from ${h.eur(id3.preis)}, ${h.num(id3.wltp)} km WLTP, ${h.num(id3.laenge ?? 0)} mm long. For ${h.eur(m.preis - id3.preis)} more, the EV4 adds ${h.num(m.wltp - id3.wltp)} km of rated range at entry level. How range changes in daily use is explained on ${h.a('elektroauto-reichweite', 'our range page')}; whether leasing beats buying you can check with the ${h.a('elektroauto-leasing', 'lease calculator')}.</p>`;
    },
  },
});
