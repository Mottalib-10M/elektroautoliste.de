import { defineModel } from '../../lib/guide-types';
export default defineModel({
  id: 'leapmotor-t03', related: ['dacia-spring', 'citroen-e-c3', 'vergleich-spring-t03-ec3', 'elektroauto-leasing'], sources: ['kba', 'bdew', 'adacLaden', 'adacWinter'],
  de: {
    title: 'Leapmotor T03 2026: Preis, Akku, Reichweite und Ladezeit',
    description: 'Leapmotor T03 in Deutschland 2026: nur eine Version, Listenpreis, 37,3-kWh-Akku, WLTP-Reichweite, langsames Gleichstromladen und Stromkosten im Monat.',
    h1: 'Leapmotor T03: ein Preis, eine Version',
    intro: 'Beim T03 gibt es nichts zu konfigurieren. Lohnt sich der kleine Stadtwagen mit dem großen Akku, und wo liegen seine Grenzen?',
    resume: (h, m) => `Der Leapmotor T03 kostet in Deutschland ${h.eur(m.preis)} und wird in genau einer Version verkauft, dem ${m.version}. Nach WLTP fährt er ${h.num(m.wltp)} km, der Akku hat ${h.num(m.akku ?? 0, 1)} kWh. Das ist für ein Auto dieser Preisklasse viel: Je Kilowattstunde Batterie zahlen Sie rund ${h.eur(m.preis / (m.akku ?? 1))}, beim ${h.a('dacia-spring', 'Dacia Spring')} sind es ${h.eur(h.m('dacia-spring').preis / (h.m('dacia-spring').akku ?? 1))}. Die Kehrseite ist das Schnellladen mit höchstens ${h.num(m.dc_kw ?? 0)} kW. Da der T03 neu zugelassen wird, kann eine E-Auto-Prämie des BAFA von ${h.eur(h.M.PRAEMIE.min)} bis ${h.eur(h.M.PRAEMIE.max)} hinzukommen, je nach Einkommen und Kindern; im besten Fall bleiben ${h.eur(h.M.nachPraemie(m.preis, h.M.PRAEMIE.max))}. <!--ex-->Mit ${h.num(h.P.exemple.valeurs.km)} km im Jahr und ${h.P.exemple.valeurs.zuhause} % Laden an der eigenen Steckdose kostet der Strom für den T03 ungefähr ${h.eur(h.M.stromJe100(m.verbrauch ?? 0, h.M.mixPreis(h.P.exemple.valeurs.zuhause)) * h.P.exemple.valeurs.km / 12 / 100)} pro Monat.<!--/ex--> ${h.num(m.kba)} Neuzulassungen bis ${h.M.KBA.bis_text.de} bedeuten Rang ${m.rang} der Elektroautos.`,
    faqs: (h, m) => [
      { q: 'Wie lange lädt der Leapmotor T03 an der Schnellladesäule?', a: `Leapmotor gibt nur die Zeit von 30 auf 80 % an, bei höchstens ${h.num(m.dc_kw ?? 0)} kW Ladeleistung. Eine Ladezeit von 10 auf 80 % nennt der Hersteller nicht. Für längere Fahrten heißt das: Pausen an der Säule dauern länger als bei Autos mit über 100 kW. Zu Hause lädt der T03 mit ${h.num(m.ac_kw ?? 0, 1)} kW Wechselstrom.` },
      { q: 'Welche Ausstattungen gibt es beim Leapmotor T03?', a: `Keine Auswahl: Der T03 kommt in einer einzigen Version für ${h.eur(m.preis)}. Die Preisliste nennt nur wenige Optionen mit kleinen Aufpreisen. Akku, Motor mit ${h.num(m.kw ?? 0)} kW und Reichweite von ${h.num(m.wltp)} km sind bei jedem T03 gleich, Sie müssen also keine Batteriegröße abwägen.` },
      { q: 'Gibt es ein Leasingangebot für den Leapmotor T03?', a: `Leapmotor wirbt bis zum 31.12.2026 mit einer Leasingaktion, einmal mit hoher Sonderzahlung und niedriger Rate, einmal ohne Anzahlung. Vergleichen Sie die Gesamtkosten über die Laufzeit mit dem Kaufpreis von ${h.eur(m.preis)}. Wie Sie ein Leasingangebot nachrechnen, zeigt unsere Seite zum Elektroauto-Leasing.` },
    ],
    body: (h, m) => {
      const sp = h.m('dacia-spring');
      return `
<h2>Leapmotor T03: keine Ausstattungsfrage</h2>
<p>Die meisten Hersteller staffeln ihre Elektroautos nach Akku und Ausstattungslinie. Leapmotor verkauft den T03 nur so, wie er ist: ${h.num(m.kw ?? 0)} kW, Frontantrieb, ${h.num(m.akku ?? 0, 1)} kWh LFP-Akku. Ob diese Angabe netto oder brutto gemeint ist, schreibt Leapmotor nicht dazu. Der Vorteil der einen Version: Der Preis auf dem Werbeplakat ist der Preis, den Sie zahlen, abgesehen von wenigen Optionen.</p>
<h2>Viel Akku, langsames Schnellladen</h2>
<p>An der Gleichstromsäule nimmt der T03 nicht mehr als ${h.num(m.dc_kw ?? 0)} kW auf. Leapmotor nennt dafür nur das Fenster von 30 auf 80 %. Für die tägliche Fahrt ist das egal, weil Sie meist an der Wallbox oder einer AC-Säule laden; ${h.num(m.ac_kw ?? 0, 1)} kW reichen, um den Akku über Nacht zu füllen. Auf einer Urlaubsfahrt dagegen verlängert jede Ladepause die Reise. Zum Vergleich: ${h.num(Math.round((m.akku ?? 0) * 0.7))} kWh, also 70 % des Akkus, kosten an einer Schnellladesäule zum Ad-hoc-Tarif rund ${h.eur(h.M.ladung1080(m.akku ?? 0, h.M.PREIS.dc))}, zu Hause ${h.eur(h.M.ladung1080(m.akku ?? 0, h.M.PREIS.zuhause))}.</p>
<h2>Kurz gebaut, Verbrauch über dem Spring</h2>
<p>Mit ${h.num(m.laenge ?? 0)} mm ist der T03 das kürzeste Modell unter den meistgekauften Elektroautos. Der Kofferraum fasst ${h.num(m.kofferraum ?? 0)} Liter. Der Normverbrauch liegt bei ${h.num(m.verbrauch ?? 0, 1)} kWh je 100 km und damit über dem des Spring mit ${h.num(sp.verbrauch ?? 0, 1)} kWh. Im Winter bleiben von ${h.num(m.wltp)} km rechnerisch etwa ${h.num(Math.round(h.M.alltagsReichweite(m.wltp, 'winter') / 5) * 5)} km, was für Pendler im Umland noch gut reicht.</p>
<h2>Kaufen oder leasen</h2>
<p>Bis zum 31. Dezember 2026 bietet Leapmotor den T03 mit einer Leasingaktion an. Ob sich das lohnt, hängt von Sonderzahlung, Laufzeit und Kilometern ab; mit dem Rechner auf ${h.a('elektroauto-leasing', 'Elektroauto leasen')} rechnen Sie die Gesamtkosten des Angebots nach. Wer kaufen will, vergleicht den T03 am besten mit Spring und ë-C3 unter ${h.a('vergleich-spring-t03-ec3', 'Spring, T03 und ë-C3 im Vergleich')}.</p>`;
    },
  },
  en: {
    title: 'Leapmotor T03 Germany 2026: Price, Battery, Range, Charging',
    description: 'Leapmotor T03 in Germany 2026: a single version, list price, 37.3 kWh battery, WLTP range, slow DC charging and monthly electricity cost for a typical driver.',
    h1: 'Leapmotor T03 in Germany: one price, one version',
    intro: 'There is nothing to configure on the Leapmotor T03 in Germany. Is this small city car with a big battery worth it, and where are its limits?',
    resume: (h, m) => `The Leapmotor T03 costs ${h.eur(m.preis)} in Germany and comes in exactly one version, the ${m.version}. It is rated at ${h.num(m.wltp)} km WLTP with a ${h.num(m.akku ?? 0, 1)} kWh battery. That is a lot of battery at this price: you pay about ${h.eur(m.preis / (m.akku ?? 1))} per kWh of capacity, against ${h.eur(h.m('dacia-spring').preis / (h.m('dacia-spring').akku ?? 1))} for the ${h.a('dacia-spring', 'Dacia Spring')}. The catch is rapid charging, capped at ${h.num(m.dc_kw ?? 0)} kW. Bought new and registered in Germany, the T03 may qualify for the E-Auto-Prämie, a federal EV grant paid by the BAFA agency, of ${h.eur(h.M.PRAEMIE.min)} to ${h.eur(h.M.PRAEMIE.max)} depending on income and children; at the top rate it would cost ${h.eur(h.M.nachPraemie(m.preis, h.M.PRAEMIE.max))}. <!--ex-->Driving ${h.num(h.P.exemple.valeurs.km)} km a year and charging ${h.P.exemple.valeurs.zuhause}% at home, the T03’s electricity costs roughly ${h.eur(h.M.stromJe100(m.verbrauch ?? 0, h.M.mixPreis(h.P.exemple.valeurs.zuhause)) * h.P.exemple.valeurs.km / 12 / 100)} a month.<!--/ex--> With ${h.num(m.kba)} registrations up to ${h.M.KBA.bis_text.en}, it ranks ${m.rang} among electric cars in Germany.`,
    faqs: (h, m) => [
      { q: 'How long does the Leapmotor T03 take at a rapid charger?', a: `Leapmotor only quotes the time from 30 to 80%, at a maximum of ${h.num(m.dc_kw ?? 0)} kW. It gives no 10 to 80% figure. On longer trips that means charging stops take longer than in cars that accept over 100 kW. At home the T03 charges on AC at ${h.num(m.ac_kw ?? 0, 1)} kW, enough to refill overnight.` },
      { q: 'Which trim levels does the Leapmotor T03 come in?', a: `There is no choice: the T03 is sold as a single version at ${h.eur(m.preis)}. The price list shows only a few options with small surcharges. Battery, the ${h.num(m.kw ?? 0)} kW motor and the ${h.num(m.wltp)} km rated range are the same on every T03, so there is no battery size to weigh up.` },
      { q: 'Is there a lease deal on the Leapmotor T03 in Germany?', a: `Leapmotor advertises a lease offer until 31 December 2026, one variant with a large down payment and a low monthly rate, another with no deposit. Compare the total cost over the term with the ${h.eur(m.preis)} purchase price. Our page on EV leasing shows how to check a lease offer.` },
    ],
    body: (h, m) => {
      const sp = h.m('dacia-spring');
      return `
<h2>Leapmotor T03: no trim question</h2>
<p>Most makers split their EVs by battery and trim line. Leapmotor sells the T03 as it is: ${h.num(m.kw ?? 0)} kW, front-wheel drive, a ${h.num(m.akku ?? 0, 1)} kWh LFP battery. Leapmotor does not say whether that capacity is gross or usable. The upside of a single version: the advertised price is what you pay, apart from a handful of options.</p>
<h2>Big battery, slow DC charging</h2>
<p>At a DC charger the T03 accepts no more than ${h.num(m.dc_kw ?? 0)} kW, and Leapmotor only gives the 30 to 80% window. For daily driving that hardly matters, since you mostly charge on a Wallbox (home charger) or a public AC post; ${h.num(m.ac_kw ?? 0, 1)} kW refills the battery overnight. On a holiday drive, though, every charging stop stretches the journey. For reference, ${h.num(Math.round((m.akku ?? 0) * 0.7))} kWh, or 70% of the battery, cost about ${h.eur(h.M.ladung1080(m.akku ?? 0, h.M.PREIS.dc))} at a rapid charger on a pay-as-you-go tariff and ${h.eur(h.M.ladung1080(m.akku ?? 0, h.M.PREIS.zuhause))} at home.</p>
<h2>Short body, thirstier than the Spring</h2>
<p>At ${h.num(m.laenge ?? 0)} mm, the T03 is the shortest of Germany’s best-selling EVs. The boot holds ${h.num(m.kofferraum ?? 0)} litres. Rated consumption is ${h.num(m.verbrauch ?? 0, 1)} kWh per 100 km, higher than the Spring’s ${h.num(sp.verbrauch ?? 0, 1)} kWh. In winter the ${h.num(m.wltp)} km shrink to roughly ${h.num(Math.round(h.M.alltagsReichweite(m.wltp, 'winter') / 5) * 5)} km, still plenty for a suburban commute.</p>
<h2>Buy or lease</h2>
<p>Until 31 December 2026 Leapmotor offers the T03 with a lease promotion. Whether it pays depends on the down payment, term and mileage; the calculator on ${h.a('elektroauto-leasing', 'Leasing an EV in Germany')} lets you work out the total cost of an offer. If you would rather buy, compare the T03 with the Spring and ë-C3 on ${h.a('vergleich-spring-t03-ec3', 'Spring, T03 and ë-C3 compared')}.</p>`;
    },
  },
});
