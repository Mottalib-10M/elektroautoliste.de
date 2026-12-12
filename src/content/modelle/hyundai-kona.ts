import { defineModel } from '../../lib/guide-types';
export default defineModel({
  id: 'hyundai-kona', related: ['ford-puma', 'leapmotor-b10', 'elektro-suv', 'elektroauto-kosten'], sources: ['kba', 'adacLaden', 'ionity', 'bdew'],
  de: {
    title: 'Hyundai Kona Elektro 2026: kleiner und großer Akku',
    description: 'Hyundai Kona Elektro 2026: Listenpreise beider Batterien laut Hyundai-Preisliste, Euro je Kilometer Reichweite, lange Schnellladezeit und Kofferraum verglichen.',
    h1: 'Hyundai Kona Elektro: welcher Akku sich rechnet',
    intro: 'Den Kona Elektro gibt es mit zwei Batteriegrößen. Der Aufpreis ist überschaubar, der Unterschied bei der Reichweite nicht. Rechnen Sie nach, was für Sie gilt.',
    resume: (h, m) => {
      const v = h.P.exemple.valeurs;
      const jahr = h.M.stromJe100(m.verbrauch ?? 0, h.M.mixPreis(v.zuhause)) * v.km / 100;
      return `Der Hyundai Kona Elektro beginnt bei ${h.eur(m.preis)} als ${m.version} und kommt damit ${h.num(m.wltp)} km nach WLTP weit. Für ${h.eur(m.max_preis ?? 0)} bietet Hyundai den ${m.max_version ?? ''} an, der ${h.num(m.max_wltp ?? 0)} km schafft; beide Angaben stammen aus der Preisliste MY27 mit Stand Dezember 2026. Der Aufpreis von ${h.eur((m.max_preis ?? 0) - m.preis)} bringt also ${h.num((m.max_wltp ?? 0) - m.wltp)} km mehr Normreichweite. Rechnet man den Listenpreis auf jeden Kilometer WLTP-Reichweite um, kostet die Einstiegsversion ${h.eur(m.preis / m.wltp)}, die große Batterie nur ${h.eur((m.max_preis ?? 0) / (m.max_wltp ?? 1))}. Schwach ist das Schnellladen: Die kleine Batterie nimmt bis zu ${h.num(m.dc_kw ?? 0)} kW auf, von 10 auf 80 % vergehen etwa ${h.num(m.dc_min ?? 0, 1)} Minuten. <!--ex-->Bei ${h.num(v.km)} km im Jahr und ${v.zuhause} % Ladestrom aus dem Hausanschluss kostet der Kona mit ${h.num(m.akku ?? 0)} kWh rund ${h.eur(jahr)} Strom jährlich.<!--/ex--> Von Januar bis ${h.M.KBA.bis_text.de} registrierte das Kraftfahrt-Bundesamt ${h.num(m.kba)} neue Kona Elektro, Rang ${m.rang} unter den Elektroautos.`;
    },
    faqs: (h, m) => [
      { q: 'Lohnt sich beim Hyundai Kona Elektro die große Batterie?', a: `Rechnerisch ja, wenn Sie die Reichweite nutzen. Der ${m.max_version ?? ''} kostet ${h.eur((m.max_preis ?? 0) - m.preis)} mehr als die Einstiegsversion und fährt ${h.num((m.max_wltp ?? 0) - m.wltp)} km weiter nach WLTP. Damit sinkt der Preis je Kilometer Normreichweite von ${h.eur(m.preis / m.wltp)} auf ${h.eur((m.max_preis ?? 0) / (m.max_wltp ?? 1))}. Wer nur kurze Wege fährt, zahlt den Aufpreis allerdings für Kilometer, die er selten braucht.` },
      { q: 'Warum lädt der Hyundai Kona Elektro so langsam an der Schnellladesäule?', a: `Hyundai gibt für den Kona Elektro mit ${h.num(m.akku ?? 0)} kWh eine Spitzenleistung von ${h.num(m.dc_kw ?? 0)} kW an. Von 10 auf 80 % dauert das laut Preisliste etwa ${h.num(m.dc_min ?? 0, 1)} Minuten. Viele Konkurrenten unserer Liste schaffen das in weniger als einer halben Stunde. Für die Langstrecke heißt das: längere Pausen einplanen, im Alltag mit Wallbox spielt es kaum eine Rolle.` },
      { q: 'Wie weit kommt der Hyundai Kona Elektro im Winter?', a: `Für die Einstiegsversion rechnen wir um 0 °C mit etwa ${h.num(Math.round(h.M.alltagsReichweite(m.wltp, 'winter') / 5) * 5)} km statt ${h.num(m.wltp)} km. Mit der großen Batterie sind es rund ${h.num(Math.round(h.M.alltagsReichweite(m.max_wltp ?? 0, 'winter') / 5) * 5)} km statt ${h.num(m.max_wltp ?? 0)} km. Basis ist ein Mehrverbrauch von bis zu ${h.num(h.P.reichweite.mehrverbrauch_0grad_pct)} % bei Kälte nach ADAC-Messungen.` },
    ],
    body: (h, m) => {
      const mitZeit = h.M.MODELLE.filter((x) => x.dc_min !== null);
      const schneller = mitZeit.filter((x) => (x.dc_min ?? 0) < (m.dc_min ?? 0)).length;
      const puma = h.m('ford-puma');
      const b10 = h.m('leapmotor-b10');
      return `
<h2>Euro je Kilometer: der große Akku ist der bessere Deal</h2>
<p>Teilt man den Listenpreis durch die WLTP-Reichweite, wird die Rechnung beim Kona eindeutig. Mit ${h.num(m.akku ?? 0)} kWh zahlen Sie ${h.eur(m.preis / m.wltp)} je Kilometer, mit der großen Batterie ${h.eur((m.max_preis ?? 0) / (m.max_wltp ?? 1))}. Der Aufpreis von ${h.eur((m.max_preis ?? 0) - m.preis)} entspricht ${h.pct(((m.max_preis ?? 0) - m.preis) / m.preis * 100)} des Einstiegspreises, die Reichweite wächst um ${h.pct(((m.max_wltp ?? 0) - m.wltp) / m.wltp * 100)}. Ob sich das für Sie auszahlt, hängt allein davon ab, wie oft Sie die zusätzlichen Kilometer abrufen. Ihre Gesamtkosten berechnet ${h.a('elektroauto-kosten', 'unser Kostenrechner')}.</p>
<h2>Hyundai Kona Elektro an der Schnellladesäule</h2>
<p>Hier hat der Kona eine echte Schwäche. Mit etwa ${h.num(m.dc_min ?? 0, 1)} Minuten von 10 auf 80 % ${schneller === mitZeit.length - 1 ? 'braucht er länger als jedes andere Modell unserer Liste mit Herstellerangabe' : `laden ${h.num(schneller)} der ${h.num(mitZeit.length)} Modelle mit Herstellerangabe schneller`}. Die Spitzenleistung der kleinen Batterie liegt bei ${h.num(m.dc_kw ?? 0)} kW. Eine solche Ladung bringt rund ${h.num(Math.round((m.akku ?? 0) * 0.7))} kWh in den Akku und kostet zum Ad-hoc-Preis an der Schnellladesäule etwa ${h.eur(h.M.ladung1080(m.akku ?? 0, h.M.PREIS.dc))}, an der eigenen Wallbox rund ${h.eur(h.M.ladung1080(m.akku ?? 0, h.M.PREIS.zuhause))}. Für Pendler, die zu Hause mit ${h.num(m.ac_kw ?? 0)} kW laden, ist die lange Ladezeit zweitrangig. Wer dagegen regelmäßig mehrere hundert Kilometer am Stück fährt, verbringt pro Stopp spürbar mehr Zeit an der Säule als mit dem ${h.a('leapmotor-b10', 'Leapmotor B10')} (${h.num(b10.dc_min ?? 0)} Minuten).</p>
<h2>Größe und Kofferraum</h2>
<p>Der Kona ist ${h.num(m.laenge ?? 0)} mm lang, der Kofferraum fasst ${h.num(m.kofferraum ?? 0)} Liter. Der kürzere ${h.a('ford-puma', 'Ford Puma Gen-E')} kommt auf ${h.num(puma.kofferraum ?? 0)} Liter, verbraucht nach Norm ${h.num(puma.verbrauch ?? 0, 1)} statt ${h.num(m.verbrauch ?? 0, 1)} kWh je 100 km und kostet ab ${h.eur(puma.preis)}. Dafür bietet nur der Kona eine zweite, größere Batterie. Weitere SUV dieser Größe finden Sie in ${h.a('elektro-suv', 'der SUV-Übersicht')}.</p>`;
    },
  },
  en: {
    title: 'Hyundai Kona Germany 2026: Battery Sizes, Price and Range',
    description: 'Hyundai Kona Elektro in Germany 2026: list prices of both batteries from Hyundai’s price list, cost per km of range, slow DC charging time and boot space.',
    h1: 'Hyundai Kona Elektro in Germany: which battery adds up',
    intro: 'In Germany the Hyundai Kona Elektro comes with two battery sizes. The price gap is modest, the range gap is not. Work out which one fits your driving.',
    resume: (h, m) => {
      const v = h.P.exemple.valeurs;
      const jahr = h.M.stromJe100(m.verbrauch ?? 0, h.M.mixPreis(v.zuhause)) * v.km / 100;
      return `In Germany the Hyundai Kona Elektro starts at ${h.eur(m.preis)} as the ${m.version}, rated at ${h.num(m.wltp)} km WLTP. For ${h.eur(m.max_preis ?? 0)} Hyundai sells the ${m.max_version ?? ''}, which reaches ${h.num(m.max_wltp ?? 0)} km; both figures come from the MY27 German price list dated December 2026. The extra ${h.eur((m.max_preis ?? 0) - m.preis)} therefore buys ${h.num((m.max_wltp ?? 0) - m.wltp)} km more rated range. Divide the list price by each kilometre of WLTP range and the entry version costs ${h.eur(m.preis / m.wltp)}, the large battery only ${h.eur((m.max_preis ?? 0) / (m.max_wltp ?? 1))}. Rapid charging is the weak spot: the small battery accepts up to ${h.num(m.dc_kw ?? 0)} kW, and 10 to 80% takes about ${h.num(m.dc_min ?? 0, 1)} minutes. <!--ex-->At ${h.num(v.km)} km a year with ${v.zuhause}% of charging done at home, the ${h.num(m.akku ?? 0)} kWh Kona costs around ${h.eur(jahr)} a year in electricity.<!--/ex--> The Federal Motor Transport Authority (KBA) registered ${h.num(m.kba)} new Kona Elektro from January to ${h.M.KBA.bis_text.en}, rank ${m.rang} among electric cars.`;
    },
    faqs: (h, m) => [
      { q: 'Is the larger Hyundai Kona Elektro battery worth the extra money?', a: `On paper, yes, if you use the range. The ${m.max_version ?? ''} costs ${h.eur((m.max_preis ?? 0) - m.preis)} more than the entry version and goes ${h.num((m.max_wltp ?? 0) - m.wltp)} km further on WLTP. That cuts the price per kilometre of rated range from ${h.eur(m.preis / m.wltp)} to ${h.eur((m.max_preis ?? 0) / (m.max_wltp ?? 1))}. If your trips are short, though, you are paying for kilometres you will rarely need.` },
      { q: 'Why is the Hyundai Kona Elektro slow at rapid chargers?', a: `Hyundai quotes a peak of ${h.num(m.dc_kw ?? 0)} kW for the Kona Elektro with ${h.num(m.akku ?? 0)} kWh. According to the price list, 10 to 80% takes about ${h.num(m.dc_min ?? 0, 1)} minutes. Many rivals on our list manage it in under half an hour. On long trips, plan longer breaks; in daily use with a home wallbox it hardly matters.` },
      { q: 'How far does the Hyundai Kona Elektro go in winter?', a: `For the entry version we estimate about ${h.num(Math.round(h.M.alltagsReichweite(m.wltp, 'winter') / 5) * 5)} km around 0 °C instead of ${h.num(m.wltp)} km. The large battery comes out at roughly ${h.num(Math.round(h.M.alltagsReichweite(m.max_wltp ?? 0, 'winter') / 5) * 5)} km instead of ${h.num(m.max_wltp ?? 0)} km. The basis is up to ${h.num(h.P.reichweite.mehrverbrauch_0grad_pct)}% extra consumption in the cold, as measured by ADAC, Germany’s motoring club.` },
    ],
    body: (h, m) => {
      const mitZeit = h.M.MODELLE.filter((x) => x.dc_min !== null);
      const schneller = mitZeit.filter((x) => (x.dc_min ?? 0) < (m.dc_min ?? 0)).length;
      const puma = h.m('ford-puma');
      const b10 = h.m('leapmotor-b10');
      return `
<h2>Cost per kilometre: the big battery is the better deal</h2>
<p>Divide the list price by the WLTP range and the Kona sums are clear. With ${h.num(m.akku ?? 0)} kWh you pay ${h.eur(m.preis / m.wltp)} per kilometre, with the large battery ${h.eur((m.max_preis ?? 0) / (m.max_wltp ?? 1))}. The ${h.eur((m.max_preis ?? 0) - m.preis)} surcharge is ${h.pct(((m.max_preis ?? 0) - m.preis) / m.preis * 100)} of the entry price, while range grows by ${h.pct(((m.max_wltp ?? 0) - m.wltp) / m.wltp * 100)}. Whether it pays off depends only on how often you actually use the extra kilometres. Work out your total cost with ${h.a('elektroauto-kosten', 'our cost calculator')}.</p>
<h2>The Hyundai Kona Elektro at a rapid charger</h2>
<p>This is a real weakness. At about ${h.num(m.dc_min ?? 0, 1)} minutes from 10 to 80%, ${schneller === mitZeit.length - 1 ? 'it takes longer than any other car on our list with a published figure' : `${h.num(schneller)} of the ${h.num(mitZeit.length)} cars with a published figure charge faster`}. Peak power on the small battery is ${h.num(m.dc_kw ?? 0)} kW. Such a top-up adds about ${h.num(Math.round((m.akku ?? 0) * 0.7))} kWh and costs roughly ${h.eur(h.M.ladung1080(m.akku ?? 0, h.M.PREIS.dc))} at an ad-hoc rapid-charging price, or about ${h.eur(h.M.ladung1080(m.akku ?? 0, h.M.PREIS.zuhause))} from your own wallbox. If you commute and charge at home at ${h.num(m.ac_kw ?? 0)} kW, the long charging time matters little. If you regularly drive several hundred kilometres in one go, each stop takes noticeably longer than in the ${h.a('leapmotor-b10', 'Leapmotor B10')} (${h.num(b10.dc_min ?? 0)} minutes).</p>
<h2>Size and boot space</h2>
<p>The Kona is ${h.num(m.laenge ?? 0)} mm long with a ${h.num(m.kofferraum ?? 0)} litre boot. The shorter ${h.a('ford-puma', 'Ford Puma Gen-E')} has ${h.num(puma.kofferraum ?? 0)} litres, is rated at ${h.num(puma.verbrauch ?? 0, 1)} rather than ${h.num(m.verbrauch ?? 0, 1)} kWh per 100 km and starts at ${h.eur(puma.preis)}. Only the Kona, however, offers a second, larger battery. More SUVs of this size are in ${h.a('elektro-suv', 'our electric SUV overview')}.</p>`;
    },
  },
});
