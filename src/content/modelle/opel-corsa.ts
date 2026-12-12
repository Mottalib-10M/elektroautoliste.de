import { defineModel } from '../../lib/guide-types';
export default defineModel({
  id: 'opel-corsa', related: ['renault-5', 'fiat-grande-panda', 'wallbox', 'elektroauto-kleinwagen'], sources: ['kba', 'adacWallbox', 'bdew', 'bafaVoraussetzungen'],
  de: {
    title: 'Opel Corsa Electric 2026: Preis, Akku und Laden zu Hause',
    description: 'Opel Corsa Electric 2026: Listenpreis des Start, WLTP-Reichweite beider Akkus, einphasiges Laden ab Werk und ein Widerspruch zur Akkugröße in der Preisliste.',
    h1: 'Opel Corsa Electric: Preis, Akku und Laden an der Wallbox',
    intro: 'Beim Corsa Electric lohnt der Blick ins Kleingedruckte: Bordlader, Batterieangabe und Aufpreis für den größeren Akku. Rechnen Sie mit Ihren eigenen Kilometern.',
    resume: (h, m) => {
      const v = h.P.exemple.valeurs;
      const jahr = h.M.stromJe100(m.verbrauch ?? 0, h.M.mixPreis(v.zuhause)) * v.km / 100;
      return `Der Opel Corsa Electric steht ab ${h.eur(m.preis)} in der Preisliste, und zwar als ${m.version}. Opel nennt dafür ${h.num(m.wltp)} km Reichweite nach WLTP und ${h.num(m.akku ?? 0)} kWh netto; die Liste trägt den Stand 1. Dezember 2026. Für ${h.eur((m.max_preis ?? 0) - m.preis)} Aufpreis gibt es den ${m.max_version ?? ''}, der es auf ${h.num(m.max_wltp ?? 0)} km bringt. Zwei Punkte fallen beim Lesen auf. Erstens lädt der Start ab Werk nur einphasig mit ${h.num(m.ac_kw ?? 0, 1)} kW Wechselstrom, den dreiphasigen 11-kW-Lader bietet Opel erst ab der Linie Edition als Option an. Zweitens nennt die Seite zur Serienausstattung 50 kWh, während Preis- und Techniktabellen ${h.num(m.akku ?? 0)} kWh angeben. <!--ex-->Mit ${h.num(v.km)} km pro Jahr und ${v.zuhause} % Ladestrom aus der eigenen Wallbox zahlen Sie für den Corsa ungefähr ${h.eur(jahr / 12)} Strom im Monat.<!--/ex--> Das Kraftfahrt-Bundesamt zählte von Januar bis ${h.M.KBA.bis_text.de} ${h.num(m.kba)} neue Corsa Electric, Platz ${m.rang} der Elektroautos.`;
    },
    faqs: (h, m) => [
      { q: 'Lädt der Opel Corsa Electric Start mit 11 kW an der Wallbox?', a: `Nein, nicht ab Werk. Der Start hat serienmäßig einen einphasigen Bordlader mit ${h.num(m.ac_kw ?? 0, 1)} kW. Den dreiphasigen Lader mit 11 kW führt die Opel-Preisliste vom 1. Dezember 2026 als Option, und zwar erst ab der Ausstattung Edition. Für den Start bleibt es also bei ${h.num(m.ac_kw ?? 0, 1)} kW, auch wenn Ihre Wallbox mehr liefern könnte.` },
      { q: 'Hat der Opel Corsa Electric 46 oder 50 kWh Akku?', a: `Die Preisliste widerspricht sich. Auf der Seite zur Serienausstattung ist von 50 kWh die Rede, in den Preistabellen und den technischen Daten stehen ${h.num(m.akku ?? 0)} kWh netto für den Start mit ${h.num(m.kw ?? 0)} kW. Wir rechnen mit dem Tabellenwert, weil auch die WLTP-Reichweite von ${h.num(m.wltp)} km dort steht. Fragen Sie im Zweifel beim Händler nach dem Datenblatt Ihres Fahrzeugs.` },
      { q: 'Wie weit fährt der Opel Corsa Electric bei Frost?', a: `Um 0 °C rechnen wir mit rund ${h.num(Math.round(h.M.alltagsReichweite(m.wltp, 'winter') / 5) * 5)} km statt ${h.num(m.wltp)} km für den Start. Die Version mit dem größeren Akku kommt in derselben Rechnung auf etwa ${h.num(Math.round(h.M.alltagsReichweite(m.max_wltp ?? 0, 'winter') / 5) * 5)} km. Grundlage ist der Mehrverbrauch von bis zu ${h.num(h.P.reichweite.mehrverbrauch_0grad_pct)} %, den der ADAC bei Kälte gemessen hat.` },
    ],
    body: (h, m) => {
      const gp = h.m('fiat-grande-panda');
      const r5 = h.m('renault-5');
      return `
<h2>Laden zu Hause: was der Bordlader des Corsa Electric ausmacht</h2>
<p>Hängt der Corsa Electric Start an einer Wallbox mit 11 kW, kommt davon nur ein Teil im Auto an, denn sein Bordlader arbeitet einphasig mit ${h.num(m.ac_kw ?? 0, 1)} kW. Rein rechnerisch, ohne Ladeverluste, dauert eine volle Ladung der ${h.num(m.akku ?? 0)} kWh damit etwa ${h.num((m.akku ?? 0) / (m.ac_kw ?? 1), 1)} Stunden. Über Nacht ist das kein Problem. Wer aber tagsüber nur kurz an einer öffentlichen Wechselstromsäule steht, lädt langsamer als mit einem dreiphasigen Lader. Den bietet Opel ab der Ausstattung Edition als Extra an, beim Start nicht. Mehr zur Auswahl der Ladestation steht auf ${h.a('wallbox', 'unserer Wallbox-Seite')}.</p>
<h2>Was die Opel-Preisliste zur Batterie sagt</h2>
<p>Auf der Seite mit der Serienausstattung schreibt Opel von 50 kWh Speicherkapazität bei ${h.num(m.kw ?? 0)} kW. Die Preistabelle und die technischen Daten nennen für dieselbe Version ${h.num(m.akku ?? 0)} kWh netto. Wir übernehmen den Tabellenwert, weil Opel dort auch Verbrauch und Reichweite angibt: ${h.num(m.verbrauch ?? 0, 1)} kWh je 100 km und ${h.num(m.wltp)} km nach WLTP. Für Ihre Kaufentscheidung zählt am Ende die Reichweite, und die ist eindeutig angegeben.</p>
<h2>Kleiner oder großer Akku im Opel Corsa Electric?</h2>
<p>Zwischen den beiden Start-Versionen liegen ${h.eur((m.max_preis ?? 0) - m.preis)}. Dafür bekommen Sie ${h.num((m.max_wltp ?? 0) - m.wltp)} km mehr WLTP-Reichweite und mehr Motorleistung. Wer vor allem in der Stadt und im Umland unterwegs ist, kommt mit ${h.num(m.wltp)} km gut aus. Bei regelmäßigen Strecken über 150 km am Stück spricht mehr für den größeren Akku, gerade im Winter.</p>
<h2>Kofferraum: der Corsa ist hier knapp</h2>
<p>Mit ${h.num(m.kofferraum ?? 0)} Litern ist der Gepäckraum kleiner als beim ${h.a('fiat-grande-panda', 'Fiat Grande Panda')} (${h.num(gp.kofferraum ?? 0)} l) und beim ${h.a('renault-5', 'Renault 5')} (${h.num(r5.kofferraum ?? 0)} l). Die Außenlänge beträgt ${h.num(m.laenge ?? 0)} mm. Wer oft sperrige Dinge transportiert, sollte das vor dem Kauf ausprobieren; weitere Stadtautos zeigt ${h.a('elektroauto-kleinwagen', 'der Überblick über elektrische Kleinwagen')}.</p>`;
    },
  },
  en: {
    title: 'Opel Corsa Electric Germany 2026: Price, Battery, Charging',
    description: 'Opel Corsa Electric in Germany 2026: Start list price, WLTP range of both batteries, single-phase home charging as standard and a battery size mismatch.',
    h1: 'Opel Corsa Electric in Germany: price, battery and home charging',
    intro: 'The Opel Corsa Electric sold in Germany hides a few details in the small print: the on-board charger, the battery figure and the cost of the bigger battery. Run the numbers for your own mileage.',
    resume: (h, m) => {
      const v = h.P.exemple.valeurs;
      const jahr = h.M.stromJe100(m.verbrauch ?? 0, h.M.mixPreis(v.zuhause)) * v.km / 100;
      return `In Germany the Opel Corsa Electric starts at ${h.eur(m.preis)} for the ${m.version}. Opel’s German price list, dated 1 December 2026, gives this version ${h.num(m.wltp)} km of WLTP range from ${h.num(m.akku ?? 0)} kWh of usable battery. Pay ${h.eur((m.max_preis ?? 0) - m.preis)} more and you get the ${m.max_version ?? ''}, rated at ${h.num(m.max_wltp ?? 0)} km. Two details stand out. The Start only charges on single-phase AC at ${h.num(m.ac_kw ?? 0, 1)} kW as standard; a three-phase 11 kW charger is an option from the Edition trim upwards. And the price list contradicts itself on the battery: the standard-equipment page says 50 kWh, while the price and technical tables say ${h.num(m.akku ?? 0)} kWh net. <!--ex-->Driving ${h.num(v.km)} km a year and charging ${v.zuhause}% of it at home, the Corsa costs roughly ${h.eur(jahr / 12)} a month in electricity.<!--/ex--> The Federal Motor Transport Authority (KBA) counted ${h.num(m.kba)} new Corsa Electric registrations from January to ${h.M.KBA.bis_text.en}, rank ${m.rang} among electric cars.`;
    },
    faqs: (h, m) => [
      { q: 'Does the Opel Corsa Electric Start charge at 11 kW on a wallbox?', a: `Not as delivered. The Start comes with a single-phase on-board charger rated at ${h.num(m.ac_kw ?? 0, 1)} kW. The three-phase 11 kW charger appears in Opel’s price list of 1 December 2026 as an option, and only from the Edition trim. So a Start stays at ${h.num(m.ac_kw ?? 0, 1)} kW even if your wallbox (home charging unit) could deliver more.` },
      { q: 'Is the Opel Corsa Electric battery 46 or 50 kWh?', a: `Opel’s German price list gives both. The standard-equipment page mentions 50 kWh, while the price tables and technical data list ${h.num(m.akku ?? 0)} kWh net for the Start with ${h.num(m.kw ?? 0)} kW. We use the table figure because the ${h.num(m.wltp)} km WLTP range is printed there too. If in doubt, ask the dealer for the data sheet of your exact car.` },
      { q: 'How far does the Opel Corsa Electric go in freezing weather?', a: `Around 0 °C we estimate about ${h.num(Math.round(h.M.alltagsReichweite(m.wltp, 'winter') / 5) * 5)} km instead of ${h.num(m.wltp)} km for the Start. The larger-battery version comes out at roughly ${h.num(Math.round(h.M.alltagsReichweite(m.max_wltp ?? 0, 'winter') / 5) * 5)} km on the same basis. The estimate uses the up to ${h.num(h.P.reichweite.mehrverbrauch_0grad_pct)}% extra consumption that ADAC, Germany’s motoring club, measured in the cold.` },
    ],
    body: (h, m) => {
      const gp = h.m('fiat-grande-panda');
      const r5 = h.m('renault-5');
      return `
<h2>Home charging: why the Corsa Electric’s on-board charger matters</h2>
<p>Plug the Corsa Electric Start into an 11 kW wallbox and only part of that power reaches the car, because its on-board charger runs on a single phase at ${h.num(m.ac_kw ?? 0, 1)} kW. On paper, ignoring losses, filling ${h.num(m.akku ?? 0)} kWh takes about ${h.num((m.akku ?? 0) / (m.ac_kw ?? 1), 1)} hours. Overnight that is fine. During a short stop at a public AC post, though, you add less range than a three-phase car would. Opel sells the faster charger as an extra from the Edition trim, not on the Start. Our ${h.a('wallbox', 'wallbox page')} explains what a home unit costs and when it pays off.</p>
<h2>What Opel’s price list says about the battery</h2>
<p>The standard-equipment page talks of 50 kWh of storage at ${h.num(m.kw ?? 0)} kW. The price table and the technical data list ${h.num(m.akku ?? 0)} kWh net for the same version. We take the table value, since consumption and range are printed alongside it: ${h.num(m.verbrauch ?? 0, 1)} kWh per 100 km and ${h.num(m.wltp)} km WLTP. For buying decisions the range is what counts, and that figure is unambiguous.</p>
<h2>Small or large battery in the Opel Corsa Electric?</h2>
<p>The two Start versions are ${h.eur((m.max_preis ?? 0) - m.preis)} apart. The extra money buys ${h.num((m.max_wltp ?? 0) - m.wltp)} km more WLTP range and a stronger motor. If you mostly drive in town and the suburbs, ${h.num(m.wltp)} km is plenty. Regular trips of more than 150 km in one go, especially in winter, make a better case for the bigger battery.</p>
<h2>Boot space: tight for the class</h2>
<p>At ${h.num(m.kofferraum ?? 0)} litres the boot is smaller than in the ${h.a('fiat-grande-panda', 'Fiat Grande Panda')} (${h.num(gp.kofferraum ?? 0)} l) or the ${h.a('renault-5', 'Renault 5')} (${h.num(r5.kofferraum ?? 0)} l). The car is ${h.num(m.laenge ?? 0)} mm long. If you often carry bulky items, check them at the dealer; more city cars are listed in ${h.a('elektroauto-kleinwagen', 'our overview of small electric cars')}.</p>`;
    },
  },
});
