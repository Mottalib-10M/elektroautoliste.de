/** Startseite (Pfeilerseite) : Text beider Sprachen. Zahlen nur aus Parametern, Modelldaten oder Motor. */
import type { Helpers, FAQ } from '../lib/guide-types';
import type { SourceKey, Modell } from '../lib/engine/params';
interface HomeText { title: string; description: string; h1: string; intro: string; resume: (h: Helpers) => string; faqs: (h: Helpers) => FAQ[]; body: (h: Helpers) => string }
export const HOME_SOURCES: SourceKey[] = ['kba', 'bafaVoraussetzungen', 'kraftstg3d', 'bdew', 'adacWinter', 'adacSprit', 'aral', 'richtlinie', 'bafaStatistik', 'dat', 'finanztip'];

/** Kennzahlen der Liste, aus modelle.json und params berechnet (keine Modellnamen fest im Text). */
function S(h: Helpers) {
  const L = h.M.MODELLE;
  const ex = h.P.exemple.valeurs;
  const byPreis = [...L].sort((a, b) => a.preis - b.preis);
  const maxW = (m: Modell) => Math.max(m.wltp, m.max_wltp ?? 0);
  const dc = L.filter((m) => typeof m.dc_kw === 'number');
  const preisQ = (m: Modell) => m.quellen.find((q) => q.typ === 'preisliste' && q.feld.includes('preis')) ?? m.quellen.find((q) => q.feld.includes('preis'));
  const bsp = h.M.modell(ex.m);
  const strom100 = bsp.verbrauch ? h.M.stromJe100(bsp.verbrauch, h.M.mixPreis(ex.zuhause)) : null;
  const benzin100 = h.M.benzinJe100(ex.benzin);
  const winterFaktor = 1 - h.M.abschlag('winter') / 100;
  return {
    L, ex, n: L.length, bsp, preisQ, maxW,
    billig: byPreis[0], zweit: byPreis[1], teuer: byPreis[byPreis.length - 1],
    weit: [...L].sort((a, b) => b.wltp - a.wltp)[0],
    weitMax: [...L].sort((a, b) => maxW(b) - maxW(a))[0],
    kurz: [...L].sort((a, b) => a.wltp - b.wltp)[0],
    jeKm: [...L].sort((a, b) => h.M.euroJeKm(a) - h.M.euroJeKm(b))[0],
    medPreis: h.M.mediaan(L.map((m) => m.preis)),
    medWltp: h.M.mediaan(L.map((m) => m.wltp)),
    dcMax: [...dc].sort((a, b) => (b.dc_kw ?? 0) - (a.dc_kw ?? 0))[0],
    dc100: dc.filter((m) => (m.dc_kw ?? 0) >= 100).length,
    dcOption: L.filter((m) => m.dc_kw === null && m.dc_option_kw !== null),
    treffer: h.M.auswahl({ budget: ex.budget, minWltp: ex.minwltp }),
    unterBudget: h.M.auswahl({ budget: ex.budget }).length,
    ueberWltp: h.M.auswahl({ minWltp: ex.minwltp }).length,
    klein: h.M.auswahl({ segment: 'klein' }).length,
    suv: h.M.auswahl({ segment: 'suv' }).length,
    summe: L.reduce((s, m) => s + m.kba, 0),
    mitListe: L.filter((m) => preisQ(m)?.typ === 'preisliste').length,
    winter: (km: number) => Math.round(h.M.alltagsReichweite(km, 'winter') / 5) * 5,
    kalt: (km: number) => Math.round(h.M.alltagsReichweite(km, 'kurz') / 5) * 5,
    /** WLTP, die eine Tagesstrecke im Winter ohne Laden schafft, auf 10 km aufgerundet. */
    noetig: Math.ceil(ex.strecke / winterFaktor / 10) * 10,
    strom100, benzin100,
    stromJahr: strom100 === null ? null : (strom100 * ex.km) / 100,
    benzinJahr: (benzin100 * ex.km) / 100,
    steuerBenziner: h.M.kfzVerbrenner(ex.ccm, ex.co2, false),
    mix: h.M.mixPreis(ex.zuhause),
    ac11: L.filter((m) => m.ac_kw === 11).length,
    /** Median von Mehrreichweite und Aufpreis der Version mit der größten Reichweite. */
    mehrKm: h.M.mediaan(L.filter((m) => m.max_wltp && m.max_wltp > m.wltp).map((m) => (m.max_wltp ?? 0) - m.wltp)),
    mehrEur: h.M.mediaan(L.filter((m) => m.max_wltp && m.max_wltp > m.wltp && m.max_preis).map((m) => (m.max_preis ?? 0) - m.preis)),
  };
}
/** Aufzählung « A, B und C » / « A, B and C ». */
const liste = (xs: string[], de: boolean) => (xs.length < 2 ? xs.join('') : `${xs.slice(0, -1).join(', ')} ${de ? 'und' : 'and'} ${xs[xs.length - 1]}`);
/** Satz nur, wenn das Modell (noch) in der Liste steht. */
const mit = (h: Helpers, id: string, f: (m: Modell) => string) => { const m = h.M.modellById(id); return m ? f(m) : ''; };
/** Tabelle : Herkunft des Preises je Modell (Preisliste mit Stand, sonst Herstellerseite oder ADAC). */
function preisTabelle(h: Helpers, de: boolean) {
  const s = S(h);
  const typ = (t: string | undefined) => (t === 'preisliste' ? (de ? 'Preisliste' : 'price list') : t === 'adac' ? (de ? 'ADAC-Autokatalog' : 'ADAC car catalogue') : de ? 'Website des Herstellers' : 'maker’s website');
  return h.table(
    de ? ['Modell', 'Preis ab', 'Quelle des Preises', 'Stand laut Quelle', 'von uns gelesen'] : ['Model', 'Price from', 'Price source', 'Date on the source', 'read by us'],
    s.L.map((m) => { const q = s.preisQ(m); return [h.a(m.id, h.name(m)), h.eur(m.preis), typ(q?.typ), q?.stand ?? '–', q ? h.date(q.gelesen) : '–']; }),
    de ? 'Woher jeder Einstiegspreis stammt (Stand wie auf der Quelle gedruckt)' : 'Where each entry price comes from (date as printed on the source, in German)',
  );
}

export const HOME: Record<'de' | 'en', HomeText> = {
  de: {
    title: 'Elektroauto Liste 2026: Preise, Reichweite, Akku je Modell',
    description: 'Elektroauto 2026 in Deutschland: Listenpreis, WLTP-Reichweite, Akku und Ladeleistung der meistzugelassenen Modelle, mit Foto, Winterreichweite und Prämie.',
    h1: 'Elektroauto Liste 2026: Preis, Reichweite und Akku',
    intro: 'Welches Elektroauto passt zu Budget und Strecke? Geben Sie beides ein und sehen Sie die passenden Modelle mit Preis aus der Herstellerliste.',
    resume: (h) => {
      const s = S(h);
      const t = s.treffer[0];
      const weitMaxSatz = s.weitMax.max_version && s.weitMax.max_wltp && s.weitMax.max_wltp > s.weit.wltp
        ? (s.weitMax.id === s.weit.id ? ` Als ${s.weitMax.max_version} kommt er sogar auf ${h.num(s.weitMax.max_wltp)} km.` : ` Mit größerem Akku kommt der ${h.name(s.weitMax)} als ${s.weitMax.max_version} sogar auf ${h.num(s.weitMax.max_wltp)} km.`) : '';
      return `Unsere Elektroauto-Liste 2026 umfasst die ${s.n} Modelle, die in Deutschland von Januar bis ${h.M.KBA.bis_text.de} am häufigsten neu zugelassen wurden. Das günstigste Elektroauto darin ist der ${h.name(s.billig)} ab ${h.eur(s.billig.preis)}, das teuerste Einstiegsmodell der ${h.name(s.teuer)} ab ${h.eur(s.teuer.preis)}; der mittlere Einstiegspreis liegt bei ${h.eur(s.medPreis)}. Die längste WLTP-Reichweite in der Basisversion hat der ${h.name(s.weit)} mit ${h.num(s.weit.wltp)} km.${weitMaxSatz} Im Winter um 0 °C bleiben von jedem WLTP-Wert rechnerisch rund ${h.pct(100 - h.M.abschlag('winter'))} übrig. Die E-Auto-Prämie des Bundes beträgt ${h.eur(h.M.PRAEMIE.min)} bis ${h.eur(h.M.PRAEMIE.max)}, je nach Haushaltseinkommen und Kinderzahl, für Neuwagen mit Erstzulassung ab ${h.date(h.P.praemie.erstzulassung_ab)}; beantragt wird sie beim BAFA. <!--ex-->Mit ${h.eur(s.ex.budget)} Budget und mindestens ${h.num(s.ex.minwltp)} km WLTP-Reichweite ${s.treffer.length === 1 && t ? `bleibt genau ein Modell: der ${h.name(t)} für ${h.eur(t.preis)} mit ${h.num(t.wltp)} km` : `bleiben ${h.num(s.treffer.length)} Modelle${t ? `; das günstigste davon ist der ${h.name(t)} für ${h.eur(t.preis)} mit ${h.num(t.wltp)} km` : ''}`}.<!--/ex--> Jeder Preis stammt aus der deutschen Preisliste oder Website des Herstellers, von uns gelesen am ${h.date(h.M.KBA.preise_gelesen)}.`;
    },
    faqs: (h) => {
      const s = S(h);
      const bsp = s.bsp;
      return [
        { q: 'Welches ist das günstigste Elektroauto 2026 in Deutschland?', a: `Unter den ${s.n} meistzugelassenen Modellen ist der ${h.name(s.billig)} am günstigsten: ${h.eur(s.billig.preis)} als ${s.billig.version}, mit ${h.num(s.billig.wltp)} km WLTP-Reichweite. Knapp dahinter folgt der ${h.name(s.zweit)} ab ${h.eur(s.zweit.preis)}. Bekommt Ihr Haushalt die volle E-Auto-Prämie von ${h.eur(h.M.PRAEMIE.max)}, sinkt der Preis des günstigsten Modells rechnerisch auf ${h.eur(h.M.nachPraemie(s.billig.preis, h.M.PRAEMIE.max))}. Mehr dazu unter ${h.a('guenstige-elektroautos', 'günstige Elektroautos')}.` },
        { q: 'Was kostet ein Elektroauto im Durchschnitt?', a: `Der Median der Einstiegspreise in unserer Liste liegt bei ${h.eur(s.medPreis)}: Die Hälfte der Modelle ist günstiger, die Hälfte teurer. Der DAT-Report 2026 nennt für 2025 einen durchschnittlich bezahlten Neupreis von ${h.eur(h.P.dat.neu_bev_2025)} für Elektroautos und ${h.eur(h.P.dat.neu_benziner_2025)} für Benziner. In den Durchschnitt gehen auch größere Akkus und bessere Ausstattungen ein, in unseren Median nur die Einstiegsversionen.` },
        { q: 'Wie viel Reichweite braucht ein Elektroauto im Alltag?', a: `Rechnen Sie von Ihrer längsten regelmäßigen Tagesstrecke rückwärts. Wer im Winter ${h.num(s.ex.strecke)} km ohne Zwischenladen schaffen will, braucht nach unserem Winterabschlag von ${h.pct(h.M.abschlag('winter'))} rund ${h.num(s.noetig)} km WLTP-Reichweite. Selbst das Modell mit der kürzesten Reichweite, ${h.num(s.kurz.wltp)} km nach WLTP, schafft im Winter noch etwa ${h.num(s.winter(s.kurz.wltp))} km; für den täglichen Pendelweg mit Laden zu Hause oder bei der Arbeit genügt das den meisten.` },
        { q: 'Welches Elektroauto hat die größte Reichweite?', a: s.weitMax.max_version && s.weitMax.max_wltp
          ? `In unserer Liste fährt der ${h.name(s.weitMax)} am weitesten: als ${s.weitMax.max_version} ${h.num(s.weitMax.max_wltp)} km nach WLTP${s.weitMax.max_preis ? `, ab ${h.eur(s.weitMax.max_preis)}` : ''}. ${s.weit.id === s.weitMax.id ? `Schon die Einstiegsversion für ${h.eur(s.weit.preis)} schafft ${h.num(s.weit.wltp)} km, mehr als jedes andere Basismodell.` : `In der günstigsten Version führt der ${h.name(s.weit)} mit ${h.num(s.weit.wltp)} km für ${h.eur(s.weit.preis)}.`} Im Winter bleiben davon rechnerisch etwa ${h.num(s.winter(s.weit.wltp))} km.${s.weit.dc_min ? ` Von 10 auf 80 % lädt diese Version in etwa ${h.num(s.weit.dc_min)} Minuten.` : ''}`
          : `In der günstigsten Version führt der ${h.name(s.weit)} mit ${h.num(s.weit.wltp)} km nach WLTP für ${h.eur(s.weit.preis)}. Im Winter bleiben davon rechnerisch etwa ${h.num(s.winter(s.weit.wltp))} km.` },
        { q: 'Welches Elektroauto wird in Deutschland am meisten gekauft?', a: `Laut Kraftfahrt-Bundesamt liegt der ${h.name(s.L[0])} von Januar bis ${h.M.KBA.bis_text.de} mit ${h.num(s.L[0].kba)} Neuzulassungen vorn, vor dem ${h.name(s.L[1])} mit ${h.num(s.L[1].kba)} und dem ${h.name(s.L[2])} mit ${h.num(s.L[2].kba)}. Die Zahlen zählen jede Neuzulassung, also auch Firmenwagen, Mietwagen und Tageszulassungen von Händlern, nicht nur private Käufe.` },
        { q: 'Ist ein Elektroauto im Unterhalt günstiger als ein Benziner?', a: s.stromJahr !== null
          ? `Meist ja. Im Beispiel mit ${h.num(s.ex.km)} km im Jahr und ${h.pct(s.ex.zuhause)} Laden zu Hause kostet der Strom für den ${h.name(bsp)} etwa ${h.eur(s.stromJahr)} im Jahr; ein Benziner mit ${h.num(s.ex.benzin, 1)} l/100 km zahlt beim Novemberpreis für E10 rund ${h.eur(s.benzinJahr)}. Dazu kommen beim Elektroauto die befreite Kfz-Steuer und der Erlös aus der THG-Quote. Wer nur an Schnellladesäulen lädt, spart deutlich weniger.`
          : `Meist ja: Strom zu Hause kostet laut BDEW ${h.eur(h.P.preise.strom_haushalt_eur_kwh, 3)} je kWh, die Kfz-Steuer entfällt und die THG-Quote bringt einen jährlichen Erlös. Wer nur an Schnellladesäulen lädt, spart deutlich weniger.` },
        { q: 'Elektroauto kaufen: neu oder gebraucht?', a: `Neu gibt es die E-Auto-Prämie von ${h.eur(h.M.PRAEMIE.min)} bis ${h.eur(h.M.PRAEMIE.max)}, gebraucht nicht. Dafür ist der Abstand groß: Laut DAT-Report 2026 kostete ein Gebrauchtwagen 2025 im Schnitt ${h.eur(h.P.dat.gebraucht_alle_2025)}, über alle Antriebe. Beim gebrauchten Elektroauto zählt vor allem der Akkuzustand; worauf Sie achten, steht unter ${h.a('elektroauto-gebraucht', 'Elektroauto gebraucht kaufen')}.` },
      ];
    },
    body: (h) => {
      const s = S(h);
      const bsp = s.bsp;
      return `
<h2>Die meistzugelassenen Elektroautos 2026 laut KBA</h2>
<p>Welche Modelle in die Liste kommen, entscheiden nicht wir, sondern die Zulassungsstatistik. Das ${h.src('kba', 'Kraftfahrt-Bundesamt')} veröffentlicht jeden Monat die Neuzulassungen nach Marken und Modellreihen (Tabelle FZ10); die letzte Ausgabe vom ${h.date(h.M.KBA.veroeffentlicht)} reicht bis ${h.M.KBA.bis_text.de}. Daraus übernehmen wir die ${s.n} reinen Elektroautos mit den meisten Neuzulassungen. Zusammen kommen sie auf ${h.num(s.summe)} Zulassungen in ${h.num(h.M.KBA.bis_monat)} Monaten. An der Spitze steht der ${h.a(s.L[0].id, h.name(s.L[0]))} mit ${h.num(s.L[0].kba)}, am Ende der Liste der ${h.a(s.L[s.n - 1].id, h.name(s.L[s.n - 1]))} mit ${h.num(s.L[s.n - 1].kba)}.</p>
<p>Die Mischung ist breiter, als viele erwarten: ${h.num(s.suv)} der ${s.n} Modelle sind SUV oder Crossover, ${h.num(s.klein)} sind Kleinwagen. Eine Zulassung ist kein Verkauf an Privatleute: Firmenwagen, Autovermieter und Händler, die Vorführwagen zulassen, zählen genauso. Die Rangfolge zeigt also, was auf deutschen Straßen ankommt, nicht, was Privatkäufer am liebsten wählen.</p>
${h.modelle(s.L, `Elektroautos nach Neuzulassungen Januar bis ${h.M.KBA.bis_text.de} (KBA), Preis der Einstiegsversion`)}

<h2>Preise: vom günstigsten bis zum teuersten Elektroauto</h2>
<p>Zwischen dem günstigsten und dem teuersten Einstiegspreis der Liste liegen ${h.eur(s.teuer.preis - s.billig.preis)}. Ganz unten steht der ${h.a(s.billig.id, h.name(s.billig))} mit ${h.eur(s.billig.preis)}, dann der ${h.a(s.zweit.id, h.name(s.zweit))} mit ${h.eur(s.zweit.preis)}; ganz oben der ${h.a(s.teuer.id, h.name(s.teuer))} mit ${h.eur(s.teuer.preis)}. Der Median, also der Preis in der Mitte, beträgt ${h.eur(s.medPreis)}. ${h.num(s.unterBudget)} Modelle kosten in der Basisversion höchstens ${h.eur(s.ex.budget)}.</p>
<p>Der Preis allein sagt wenig, wenn die Akkus so verschieden sind. Ein brauchbarer Maßstab ist der Listenpreis je Kilometer WLTP-Reichweite: Am wenigsten zahlen Sie hier beim ${h.a(s.jeKm.id, h.name(s.jeKm))}, mit ${h.eur(h.M.euroJeKm(s.jeKm))} je Kilometer. ${s.jeKm.id !== s.billig.id ? `Zum Vergleich: Der billigste Wagen, der ${h.name(s.billig)}, kostet ${h.eur(h.M.euroJeKm(s.billig))} je Kilometer Reichweite; niedriger Preis und viel Reichweite für das Geld sind nicht dasselbe. ` : ''}Beachten Sie auch den Sprung zur Version mit der größten Reichweite: Im Median kostet sie ${h.eur(s.mehrEur)} mehr als die Einstiegsversion und fährt ${h.num(s.mehrKm)} km weiter.</p>
<p>Alle Zahlen gelten für die Einstiegsversion ohne Sonderausstattung und vor Abzug jeder Prämie. Überführung und Zulassung kommen beim Händler hinzu. Eine Übersicht nur der preiswerten Modelle zeigt ${h.a('guenstige-elektroautos', 'günstige Elektroautos 2026')}.</p>

<h2>Reichweite nach WLTP und im Winter</h2>
<p>Der mittlere WLTP-Wert der Einstiegsversionen liegt bei ${h.num(s.medWltp)} km. Die Spanne reicht von ${h.num(s.kurz.wltp)} km beim ${h.a(s.kurz.id, h.name(s.kurz))} bis ${h.num(s.weit.wltp)} km beim ${h.a(s.weit.id, h.name(s.weit))}. ${h.num(s.ueberWltp)} der ${s.n} Modelle schaffen in der Basisversion mindestens ${h.num(s.ex.minwltp)} km.</p>
<p>Der WLTP-Wert entsteht im Labor, nicht auf der winterlichen Landstraße. Der ${h.src('adacWinter', 'ADAC hat gemessen')}, dass ein Elektroauto um 0 °C bis zu ${h.pct(h.P.reichweite.mehrverbrauch_0grad_pct)} mehr Strom braucht und auf Kurzstrecken bei −7 °C rund ${h.pct(h.P.reichweite.mehrverbrauch_minus7_pct)} mehr. Umgerechnet auf die Reichweite rechnen wir für den Winter mit ${h.pct(h.M.abschlag('winter'))} weniger und für kalte Kurzstrecken mit ${h.pct(h.M.abschlag('kurz'))} weniger. Aus ${h.num(s.medWltp)} km WLTP werden so etwa ${h.num(s.winter(s.medWltp))} km bei Frost auf der Landstraße und nur ${h.num(s.kalt(s.medWltp))} km, wenn Sie im Januar viele kurze Wege mit kaltem Auto fahren.</p>
<p>Wie viel Reichweite Sie wirklich brauchen, hängt an Ihrer längsten regelmäßigen Strecke und daran, ob Sie zu Hause laden können. Die Rechnung für Ihr Profil und Ihren Wunschwagen zeigt ${h.a('elektroauto-reichweite', 'Elektroauto-Reichweite im Alltag')}.</p>

<h2>Laden: Schnellladen unterwegs, Wechselstrom zu Hause</h2>
<p>Zwei Werte bestimmen das Laden. Die Gleichstrom-Ladeleistung (DC) zählt auf der Autobahn: ${h.num(s.dc100)} Modelle der Liste laden serienmäßig mit 100 kW oder mehr, am schnellsten der ${h.a(s.dcMax.id, h.name(s.dcMax))} mit bis zu ${h.num(s.dcMax.dc_kw ?? 0)} kW. ${s.dcOption.length ? `${s.dcOption.length > 1 ? 'Bei den Modellen' : 'Beim'} ${liste(s.dcOption.map((m) => h.a(m.id, h.name(m))), true)} ist Schnellladen in der Einstiegsversion nicht serienmäßig, sondern nur gegen Aufpreis zu haben; wer öfter längere Strecken fährt, sollte die Option mitbestellen. ` : ''}Die Wechselstrom-Leistung (AC) zählt an der Wallbox und an normalen Ladesäulen; ${h.num(s.ac11)} der ${s.n} Modelle nehmen dort 11 kW auf.</p>
<p>Beim Preis liegen Welten zwischen Garage und Raststätte. Haushaltsstrom kostet laut ${h.src('bdew', 'BDEW-Strompreisanalyse')} im Schnitt ${h.eur(h.P.preise.strom_haushalt_eur_kwh, 3)} je kWh. Ohne Vertrag zahlen Sie an Säulen von ${h.src('aral', 'Aral pulse')} ${h.eur(h.P.preise.laden_ac_eur_kwh, 2)} je kWh an AC-Säulen und ${h.eur(h.P.preise.laden_dc_eur_kwh, 2)} an Schnellladern. ${bsp.akku ? `Eine Ladung von 10 auf 80 % beim ${h.name(bsp)} kostet damit zu Hause etwa ${h.eur(h.M.ladung1080(bsp.akku, h.P.preise.strom_haushalt_eur_kwh))}, am Schnelllader rund ${h.eur(h.M.ladung1080(bsp.akku, h.P.preise.laden_dc_eur_kwh))}. ` : ''}Bei ${h.pct(s.ex.zuhause)} Laden zu Hause und dem Rest öffentlich ergibt sich ein Mischpreis von ${h.eur(s.mix, 2)} je kWh.</p>
<p>Was eine Ladung je Modell und Tarif kostet, zeigt ${h.a('elektroauto-laden-kosten', 'Elektroauto laden: Kosten')}; ob sich eine eigene ${h.a('wallbox', 'Wallbox')} rechnet, steht auf der eigenen Seite.</p>

<h2>Laufende Kosten im Vergleich zum Benziner</h2>
${s.stromJahr !== null && s.strom100 !== null ? `<p>Unser Beispiel: ${h.num(s.ex.km)} km im Jahr im ${h.a(bsp.id, h.name(bsp))}, ${h.pct(s.ex.zuhause)} davon zu Hause geladen. Der Strom kostet dann etwa ${h.eur(s.strom100, 2)} je 100 km, im Jahr rund ${h.eur(s.stromJahr)}. Ein Benziner mit ${h.num(s.ex.benzin, 1)} l/100 km zahlt beim ${h.src('adacSprit', 'ADAC-Monatsdurchschnitt')} für Super E10 von ${h.eur(h.P.preise.e10_eur_l, 3)} je Liter ${h.eur(s.benzin100, 2)} je 100 km, im Jahr ${h.eur(s.benzinJahr)}. Der Unterschied von ${h.eur(s.benzinJahr - s.stromJahr)} im Jahr schrumpft, je öfter Sie öffentlich laden.</p>` : ''}
<p>Bei der Kfz-Steuer ist das Elektroauto klar im Vorteil. Nach ${h.src('kraftstg3d', '§ 3d Kraftfahrzeugsteuergesetz')} sind reine Elektroautos mit Erstzulassung bis ${h.date(h.P.kfz.befreiung_zulassung_bis)} für ${h.num(h.P.kfz.befreiung_jahre)} Jahre steuerfrei, längstens bis ${h.date(h.P.kfz.befreiung_ende_spaetestens)}. Ein Benziner mit ${h.num(s.ex.ccm)} cm³ und ${h.num(s.ex.co2)} g CO₂/km kostet dagegen ${h.eur(s.steuerBenziner)} im Jahr. Hinzu kommt die THG-Quote: Als Halter dürfen Sie die eingesparten Treibhausgase einmal im Jahr über einen Anbieter verkaufen; laut ${h.src('finanztip', 'Finanztip')} zahlten Anbieter mit Stand ${h.date(h.P.thg.markt_stand)} bis zu ${h.eur(h.P.thg.markt_bis_eur)}.</p>
<p>Versicherung, Wartung und Wertverlust rechnen wir nicht pauschal, weil sie stark vom Modell und vom Fahrer abhängen. Die vollständige Rechnung mit Ihren Werten steht unter ${h.a('elektroauto-kosten', 'Elektroauto-Kosten')}.</p>

<h2>Die E-Auto-Prämie in Kürze</h2>
<p>Der Bund fördert 2026 den Kauf neuer Elektroautos. Die ${h.src('richtlinie', 'Förderrichtlinie vom 19. Mai 2026')} sieht für reine Elektroautos ${h.eur(h.M.PRAEMIE.min)} bis ${h.eur(h.M.PRAEMIE.max)} vor. Wie viel ein Haushalt bekommt, hängt vom Haushaltseinkommen und von der Zahl der Kinder ab. Gefördert werden Neuwagen mit Erstzulassung ab ${h.date(h.P.praemie.erstzulassung_ab)}, auch rückwirkend; den Antrag stellen Privatpersonen beim BAFA, das Bundesamt für Wirtschaft und Ausfuhrkontrolle entscheidet über die Höhe. Das Auto muss danach mindestens ${h.num(h.P.praemie.haltedauer_monate)} Monate auf Sie zugelassen bleiben. Die genauen ${h.src('bafaVoraussetzungen', 'Fördervoraussetzungen')} stehen beim BAFA.</p>
<p>Laut der ${h.src('bafaStatistik', 'Statistik des BAFA')} wurden bis zum ${h.date(h.P.praemie.statistik_stand)} ${h.num(h.P.praemie.bewilligungen)} Anträge bewilligt. In unserer Liste rechnen wir die Prämie nicht in die Preise ein: Sie hängt von Ihrem Haushalt ab, nicht vom Auto. Einige Hersteller werben dagegen mit Preisen, von denen die volle Prämie schon abgezogen ist; dazu mehr im nächsten Abschnitt.</p>

<h2>Warum Preise aus der Preisliste des Herstellers</h2>
<p>Wer ein Elektroauto im Netz vergleicht, findet für dasselbe Modell oft drei, vier verschiedene Preise. Der Grund ist selten ein Fehler im engeren Sinn: Die Hersteller ändern Preise und Versionen mehrmals im Jahr, und viele Übersichten werden nicht im selben Takt nachgezogen. So stehen nebeneinander ein Preis aus dem Vorjahr, einer aus einem Modelljahr, das es so nicht mehr gibt, und ein Werbepreis, von dem schon eine Prämie abgezogen ist.</p>
<p>Wir gehen deshalb für jedes Modell an die Quelle: die deutsche Preisliste des Herstellers, als PDF oder auf seiner Website. Für ${h.num(s.mitListe)} der ${s.n} Modelle haben wir eine datierte Preisliste gefunden; wo der Hersteller keine veröffentlicht, nehmen wir den Preis von seiner Website oder aus dem ADAC-Autokatalog und schreiben das dazu. Zu jedem Preis notieren wir den Stand, der auf der Liste gedruckt ist, und den Tag, an dem wir ihn gelesen haben.</p>
<p>Wie nötig das ist, zeigen Beispiele aus dieser Liste. ${mit(h, 'bmw-ix1', (m) => `Beim ${h.a(m.id, h.name(m))} nannte die Modellseite von BMW einen anderen Einstiegspreis als die Preisliste (${s.preisQ(m)?.stand ?? 'aktuelle Ausgabe'}); wir übernehmen die Preisliste mit ${h.eur(m.preis)}. `)}${mit(h, 'tesla-model-3', (m) => `Das Basis-${h.name(m)} war laut ADAC bis Ende 2025 teurer und kostet seit Dezember 2025 ${h.eur(m.preis)}; ein Vergleich mit altem Stand führt es also zu teuer. `)}${mit(h, 'ford-explorer', (m) => `Für den ${h.a(m.id, h.name(m))} gilt seit dem 20.11.2026 eine neue Preisliste: Die Einstiegsversion bleibt bei ${h.eur(m.preis)}, die Versionen mit großem Akku wurden teurer. `)}${mit(h, 'dacia-spring', (m) => `Und beim ${h.a(m.id, h.name(m))} wirbt Dacia mit ${h.eur(h.M.nachPraemie(m.preis, h.M.PRAEMIE.max))}, also mit dem Preis nach der vollen staatlichen Prämie; die unverbindliche Preisempfehlung beträgt ${h.eur(m.preis)}. `)}${mit(h, 'vw-id3', (m) => `Volkswagen nennt beim ${m.name} den Preis vor Abzug einer eigenen Kaufprämie des Herstellers; auch hier steht bei uns der Listenpreis.`)}</p>
${preisTabelle(h, true)}
<p>Weicht eine Zahl auf der Website von der Preisliste ab, gilt bei uns die Preisliste, und wir notieren den Widerspruch in unseren Quellen.</p>

<h2>So wählen Sie das passende Elektroauto</h2>
<p>Fangen Sie mit dem Budget und der längsten Strecke an, die Sie regelmäßig ohne Laden fahren; genau das fragt das Werkzeug oben ab. Danach entscheiden Größe und Nutzung. Für die Stadt und als Zweitwagen genügen die ${h.a('elektroauto-kleinwagen', 'Elektro-Kleinwagen')}, etwa der ${h.a(s.billig.id, h.name(s.billig))}. Familien mit Gepäck landen meist bei einem ${h.a('elektro-suv', 'Elektro-SUV')}; ${h.num(s.suv)} Modelle der Liste gehören dazu. Wer wenig ausgeben will, sieht sich zuerst die ${h.a('guenstige-elektroautos', 'günstigen Elektroautos')} an, wer gebraucht kaufen möchte, die Hinweise unter ${h.a('elektroauto-gebraucht', 'Elektroauto gebraucht')}.</p>
<p>Für Dienstwagen und Privatleasing zählt die Monatsrate mehr als der Kaufpreis; wie Sie ein Angebot einordnen, erklärt ${h.a('elektroauto-leasing', 'Elektroauto-Leasing')}. Und wenn zwei oder drei Modelle übrig sind, helfen die direkten Vergleiche: ${h.a('vergleich-elroq-id3-born', 'Elroq, ID.3 und Born')}, ${h.a('vergleich-model-y-enyaq-ix1', 'Model Y, Enyaq und iX1')} sowie ${h.a('vergleich-spring-t03-ec3', 'Spring, T03 und ë-C3')}. Jedes Modell hat zudem eine eigene Seite, zum Beispiel ${h.a(s.L[0].id, h.name(s.L[0]))}, ${h.a(s.L[1].id, h.name(s.L[1]))} oder ${h.a(s.L[2].id, h.name(s.L[2]))}.</p>

<h2>Methode und Grenzen dieser Liste</h2>
<p>Die Auswahl folgt allein den KBA-Zahlen; Modelle mit wenigen Zulassungen fehlen, auch wenn sie interessant sein mögen. Preis, Reichweite, Akku und Ladewerte gelten für die günstigste bestellbare Version. Gibt der Hersteller für eine Version eine Spanne an, etwa weil die Felgengröße die Reichweite verändert, tragen wir einen Wert aus dieser Spanne ein und notieren die Spanne bei unseren Quellen. Fehlt eine Angabe in den Unterlagen des Herstellers, bleibt das Feld leer, statt dass wir schätzen.</p>
<p>Händlerrabatte, Aktionen der Hersteller und Leasingangebote nehmen wir nicht auf, weil sie regional und zeitlich stark schwanken. Die Winterreichweite ist eine Rechnung mit den ADAC-Messwerten, kein Test jedes einzelnen Modells. Wir verkaufen keine Autos und erhalten von keinem Hersteller Geld für die Reihenfolge. Wie wir Daten lesen, prüfen und aktualisieren, beschreibt die ${h.a('method', 'Methodik')}.</p>`;
    },
  },
  en: {
    title: 'Electric Car List Germany 2026: Price, Range, Battery',
    description: 'Electric cars in Germany 2026: list price, WLTP range, battery and charging power of the most registered models, with photos, winter range and the EV grant.',
    h1: 'Electric cars in Germany 2026: price, range and battery',
    intro: 'Which electric car fits your budget and your trips? Enter both and see the matching models, priced from the makers’ German price lists.',
    resume: (h) => {
      const s = S(h);
      const t = s.treffer[0];
      const weitMaxSatz = s.weitMax.max_version && s.weitMax.max_wltp && s.weitMax.max_wltp > s.weit.wltp
        ? (s.weitMax.id === s.weit.id ? ` As the ${s.weitMax.max_version}, it even reaches ${h.num(s.weitMax.max_wltp)} km.` : ` With a bigger battery, the ${h.name(s.weitMax)} (${s.weitMax.max_version}) reaches ${h.num(s.weitMax.max_wltp)} km.`) : '';
      return `Our list of electric cars in Germany for 2026 covers the ${s.n} models with the most new registrations from January to ${h.M.KBA.bis_text.en}. The cheapest electric car on it is the ${h.name(s.billig)} from ${h.eur(s.billig.preis)}, and the dearest entry model is the ${h.name(s.teuer)} from ${h.eur(s.teuer.preis)}; the median entry price is ${h.eur(s.medPreis)}. The longest WLTP range in a base version belongs to the ${h.name(s.weit)}, at ${h.num(s.weit.wltp)} km.${weitMaxSatz} Around 0 °C in winter, roughly ${h.pct(100 - h.M.abschlag('winter'))} of any WLTP figure is left. The federal EV grant (E-Auto-Prämie) is worth ${h.eur(h.M.PRAEMIE.min)} to ${h.eur(h.M.PRAEMIE.max)} depending on household income and children, for new cars first registered from ${h.date(h.P.praemie.erstzulassung_ab)}; you apply to BAFA, the federal office that runs it. <!--ex-->With a budget of ${h.eur(s.ex.budget)} and at least ${h.num(s.ex.minwltp)} km of WLTP range, ${s.treffer.length === 1 && t ? `exactly one model remains: the ${h.name(t)} at ${h.eur(t.preis)} with ${h.num(t.wltp)} km` : `${h.num(s.treffer.length)} models remain${t ? `; the cheapest is the ${h.name(t)} at ${h.eur(t.preis)} with ${h.num(t.wltp)} km` : ''}`}.<!--/ex--> Every price comes from the maker’s German price list or website, read by us on ${h.date(h.M.KBA.preise_gelesen)}.`;
    },
    faqs: (h) => {
      const s = S(h);
      const bsp = s.bsp;
      return [
        { q: 'What is the cheapest electric car in Germany in 2026?', a: `Among the ${s.n} most registered models, the ${h.name(s.billig)} is the cheapest: ${h.eur(s.billig.preis)} as the ${s.billig.version}, with ${h.num(s.billig.wltp)} km of WLTP range. Close behind comes the ${h.name(s.zweit)} from ${h.eur(s.zweit.preis)}. If your household qualifies for the full federal grant of ${h.eur(h.M.PRAEMIE.max)}, the cheapest model works out at ${h.eur(h.M.nachPraemie(s.billig.preis, h.M.PRAEMIE.max))}. See ${h.a('guenstige-elektroautos', 'cheap electric cars')} for the budget end of the market.` },
        { q: 'How much does an electric car cost on average in Germany?', a: `The median entry price on our list is ${h.eur(s.medPreis)}: half the models cost less, half cost more. The DAT Report 2026, an annual survey of German car buyers, puts the average price actually paid for a new electric car in 2025 at ${h.eur(h.P.dat.neu_bev_2025)}, against ${h.eur(h.P.dat.neu_benziner_2025)} for a petrol car. That average includes bigger batteries and higher trims; our median covers entry versions only.` },
        { q: 'How much range does an electric car need for everyday driving?', a: `Work back from your longest regular day. To cover ${h.num(s.ex.strecke)} km in winter without charging, our winter deduction of ${h.pct(h.M.abschlag('winter'))} means you need about ${h.num(s.noetig)} km of WLTP range. Even the model with the shortest range, ${h.num(s.kurz.wltp)} km WLTP, still manages about ${h.num(s.winter(s.kurz.wltp))} km in winter; for a daily commute with charging at home or at work, that is enough for most people.` },
        { q: 'Which electric car has the longest range in Germany?', a: s.weitMax.max_version && s.weitMax.max_wltp
          ? `On our list the ${h.name(s.weitMax)} goes furthest: ${h.num(s.weitMax.max_wltp)} km WLTP as the ${s.weitMax.max_version}${s.weitMax.max_preis ? `, from ${h.eur(s.weitMax.max_preis)}` : ''}. ${s.weit.id === s.weitMax.id ? `Even its entry version, at ${h.eur(s.weit.preis)}, covers ${h.num(s.weit.wltp)} km, more than any other base model.` : `Among the cheapest versions, the ${h.name(s.weit)} leads with ${h.num(s.weit.wltp)} km for ${h.eur(s.weit.preis)}.`} In winter that works out at roughly ${h.num(s.winter(s.weit.wltp))} km.${s.weit.dc_min ? ` That version charges from 10 to 80% in about ${h.num(s.weit.dc_min)} minutes.` : ''}`
          : `Among the cheapest versions, the ${h.name(s.weit)} leads with ${h.num(s.weit.wltp)} km WLTP for ${h.eur(s.weit.preis)}. In winter that works out at roughly ${h.num(s.winter(s.weit.wltp))} km.` },
        { q: 'What is the best-selling electric car in Germany?', a: `According to the Federal Motor Transport Authority (KBA), the ${h.name(s.L[0])} leads from January to ${h.M.KBA.bis_text.en} with ${h.num(s.L[0].kba)} new registrations, ahead of the ${h.name(s.L[1])} with ${h.num(s.L[1].kba)} and the ${h.name(s.L[2])} with ${h.num(s.L[2].kba)}. These figures count every new registration, including company cars, rental fleets and dealer pre-registrations, not just private purchases.` },
        { q: 'Is an electric car cheaper to run than a petrol car in Germany?', a: s.stromJahr !== null
          ? `Usually, yes. In our example of ${h.num(s.ex.km)} km a year with ${h.pct(s.ex.zuhause)} charged at home, electricity for the ${h.name(bsp)} costs about ${h.eur(s.stromJahr)} a year; a petrol car using ${h.num(s.ex.benzin, 1)} l/100 km spends about ${h.eur(s.benzinJahr)} at the November E10 price. On top, the electric car pays no vehicle tax (Kfz-Steuer) and earns money from the GHG quota. If you only use fast chargers, the saving shrinks a lot.`
          : `Usually, yes: home electricity costs ${h.eur(h.P.preise.strom_haushalt_eur_kwh, 3)} per kWh according to BDEW, there is no vehicle tax (Kfz-Steuer) and the GHG quota brings a yearly payment. If you only use fast chargers, the saving shrinks a lot.` },
        { q: 'Should I buy a new or a used electric car in Germany?', a: `A new car can get the federal grant of ${h.eur(h.M.PRAEMIE.min)} to ${h.eur(h.M.PRAEMIE.max)}; a used one cannot. The price gap is still large: according to the DAT Report 2026, a used car cost ${h.eur(h.P.dat.gebraucht_alle_2025)} on average in 2025, across all drive types. With a used electric car, battery health matters most; what to check is on ${h.a('elektroauto-gebraucht', 'buying a used electric car')}.` },
      ];
    },
    body: (h) => {
      const s = S(h);
      const bsp = s.bsp;
      return `
<h2>The most registered electric cars in Germany in 2026 (KBA)</h2>
<p>We do not pick the models; the registration statistics do. The ${h.src('kba', 'Federal Motor Transport Authority (KBA)')} publishes new registrations by make and model every month in its FZ10 table; the latest edition, dated ${h.date(h.M.KBA.veroeffentlicht)}, runs to ${h.M.KBA.bis_text.en}. From it we take the ${s.n} fully electric models with the most registrations. Together they account for ${h.num(s.summe)} registrations in ${h.num(h.M.KBA.bis_monat)} months. The ${h.a(s.L[0].id, h.name(s.L[0]))} leads with ${h.num(s.L[0].kba)}; the ${h.a(s.L[s.n - 1].id, h.name(s.L[s.n - 1]))} closes the list with ${h.num(s.L[s.n - 1].kba)}.</p>
<p>The mix is wider than many expect: ${h.num(s.suv)} of the ${s.n} models are SUVs or crossovers and ${h.num(s.klein)} are small cars. A registration is not a private sale. Company cars, rental fleets and dealers registering demonstrators all count. So the ranking shows what reaches German roads, not what private buyers like best.</p>
${h.modelle(s.L, `Electric cars by new registrations, January to ${h.M.KBA.bis_text.en} (KBA), entry-version price`)}

<h2>Prices: from the cheapest to the dearest electric car</h2>
<p>The gap between the lowest and the highest entry price on the list is ${h.eur(s.teuer.preis - s.billig.preis)}. At the bottom sits the ${h.a(s.billig.id, h.name(s.billig))} at ${h.eur(s.billig.preis)}, followed by the ${h.a(s.zweit.id, h.name(s.zweit))} at ${h.eur(s.zweit.preis)}; at the top, the ${h.a(s.teuer.id, h.name(s.teuer))} at ${h.eur(s.teuer.preis)}. The median, the price in the middle of the list, is ${h.eur(s.medPreis)}, and ${h.num(s.unterBudget)} models cost ${h.eur(s.ex.budget)} or less in base form.</p>
<p>Price alone tells you little when batteries differ this much. A more useful yardstick is list price per kilometre of WLTP range. On that measure the ${h.a(s.jeKm.id, h.name(s.jeKm))} comes out best, at ${h.eur(h.M.euroJeKm(s.jeKm))} per kilometre. ${s.jeKm.id !== s.billig.id ? `For comparison, the cheapest car, the ${h.name(s.billig)}, costs ${h.eur(h.M.euroJeKm(s.billig))} per kilometre of range; a low price and a lot of range for the money are not the same thing. ` : ''}Watch the step up to the longest-range version as well: at the median it costs ${h.eur(s.mehrEur)} more than the entry version and goes ${h.num(s.mehrKm)} km further.</p>
<p>All figures are for the entry version without options and before any grant. Dealer delivery and registration fees come on top. For the budget end only, see ${h.a('guenstige-elektroautos', 'cheap electric cars in 2026')}.</p>

<h2>Range: WLTP figures and winter reality</h2>
<p>The median WLTP range of the entry versions is ${h.num(s.medWltp)} km. It runs from ${h.num(s.kurz.wltp)} km for the ${h.a(s.kurz.id, h.name(s.kurz))} to ${h.num(s.weit.wltp)} km for the ${h.a(s.weit.id, h.name(s.weit))}. ${h.num(s.ueberWltp)} of the ${s.n} models manage at least ${h.num(s.ex.minwltp)} km in base form.</p>
<p>The WLTP figure comes from a lab, not from a frosty country road. ${h.src('adacWinter', 'ADAC measurements')} (ADAC is Germany’s big motoring club) show an electric car using up to ${h.pct(h.P.reichweite.mehrverbrauch_0grad_pct)} more electricity around 0 °C, and about ${h.pct(h.P.reichweite.mehrverbrauch_minus7_pct)} more on short trips at −7 °C. Converted into range, we deduct ${h.pct(h.M.abschlag('winter'))} for winter driving and ${h.pct(h.M.abschlag('kurz'))} for cold short trips. A WLTP figure of ${h.num(s.medWltp)} km thus becomes about ${h.num(s.winter(s.medWltp))} km on frosty country roads, and only ${h.num(s.kalt(s.medWltp))} km if your January is all short hops in a cold car.</p>
<p>How much range you really need depends on your longest regular trip and on whether you can charge at home. The calculation for your profile and your chosen car is on ${h.a('elektroauto-reichweite', 'electric car range in daily use')}.</p>

<h2>Charging: fast on the road, slow at home</h2>
<p>Two figures matter. DC (direct current) charging power counts on the motorway: ${h.num(s.dc100)} models on the list charge at 100 kW or more as standard, the fastest being the ${h.a(s.dcMax.id, h.name(s.dcMax))} at up to ${h.num(s.dcMax.dc_kw ?? 0)} kW. ${s.dcOption.length ? `On the ${liste(s.dcOption.map((m) => h.a(m.id, h.name(m))), false)}, fast charging is not standard on the entry version and costs extra; if you drive long distances now and then, tick that option. ` : ''}AC (alternating current) power counts at a Wallbox, the home charging box, and at ordinary public posts; ${h.num(s.ac11)} of the ${s.n} models take 11 kW there.</p>
<p>Prices differ hugely between your garage and a motorway services. Household electricity averages ${h.eur(h.P.preise.strom_haushalt_eur_kwh, 3)} per kWh according to the ${h.src('bdew', 'BDEW electricity price analysis')}. Without a contract, ${h.src('aral', 'Aral pulse')} charges ${h.eur(h.P.preise.laden_ac_eur_kwh, 2)} per kWh at AC posts and ${h.eur(h.P.preise.laden_dc_eur_kwh, 2)} at fast chargers. ${bsp.akku ? `A 10 to 80% charge of the ${h.name(bsp)} therefore costs about ${h.eur(h.M.ladung1080(bsp.akku, h.P.preise.strom_haushalt_eur_kwh))} at home and around ${h.eur(h.M.ladung1080(bsp.akku, h.P.preise.laden_dc_eur_kwh))} at a fast charger. ` : ''}With ${h.pct(s.ex.zuhause)} of charging at home and the rest in public, the blended price is ${h.eur(s.mix, 2)} per kWh.</p>
<p>The cost of a charge by model and tariff is on ${h.a('elektroauto-laden-kosten', 'electric car charging costs')}; whether your own ${h.a('wallbox', 'Wallbox')} pays off has its own page.</p>

<h2>Running costs against a petrol car</h2>
${s.stromJahr !== null && s.strom100 !== null ? `<p>Our example: ${h.num(s.ex.km)} km a year in the ${h.a(bsp.id, h.name(bsp))}, ${h.pct(s.ex.zuhause)} of it charged at home. Electricity then costs about ${h.eur(s.strom100, 2)} per 100 km, roughly ${h.eur(s.stromJahr)} a year. A petrol car using ${h.num(s.ex.benzin, 1)} l/100 km pays ${h.eur(s.benzin100, 2)} per 100 km at the ${h.src('adacSprit', 'ADAC monthly average')} of ${h.eur(h.P.preise.e10_eur_l, 3)} per litre of E10, or ${h.eur(s.benzinJahr)} a year. The gap of ${h.eur(s.benzinJahr - s.stromJahr)} a year narrows the more you charge in public.</p>` : ''}
<p>Vehicle tax (Kfz-Steuer) clearly favours the electric car. Under ${h.src('kraftstg3d', 'section 3d of the Vehicle Tax Act')}, fully electric cars first registered by ${h.date(h.P.kfz.befreiung_zulassung_bis)} are exempt for ${h.num(h.P.kfz.befreiung_jahre)} years, at the latest until ${h.date(h.P.kfz.befreiung_ende_spaetestens)}. A petrol car with ${h.num(s.ex.ccm)} cc and ${h.num(s.ex.co2)} g CO₂/km pays ${h.eur(s.steuerBenziner)} a year. Then there is the GHG quota (THG-Quote): once a year, the registered keeper can sell the car’s greenhouse-gas savings through a broker; according to ${h.src('finanztip', 'Finanztip')}, brokers paid up to ${h.eur(h.P.thg.markt_bis_eur)} as of ${h.date(h.P.thg.markt_stand)}.</p>
<p>We leave out insurance, servicing and depreciation as flat figures, because they depend heavily on the model and the driver. The full calculation with your own numbers is on ${h.a('elektroauto-kosten', 'electric car costs')}.</p>

<h2>The EV grant in brief</h2>
<p>In 2026 the federal government subsidises new electric cars. The ${h.src('richtlinie', 'funding guideline of 19 May 2026')} provides ${h.eur(h.M.PRAEMIE.min)} to ${h.eur(h.M.PRAEMIE.max)} for fully electric cars. How much a household receives depends on its income and the number of children. New cars first registered from ${h.date(h.P.praemie.erstzulassung_ab)} qualify, retroactively too; private buyers apply to BAFA, the Federal Office for Economic Affairs and Export Control, which sets the amount. The car must then stay registered in your name for at least ${h.num(h.P.praemie.haltedauer_monate)} months. BAFA lists the full ${h.src('bafaVoraussetzungen', 'eligibility rules')}.</p>
<p>According to ${h.src('bafaStatistik', 'BAFA’s statistics')}, ${h.num(h.P.praemie.bewilligungen)} applications had been approved by ${h.date(h.P.praemie.statistik_stand)}. Our list does not deduct the grant from prices, because it depends on your household, not on the car. Some makers, on the other hand, advertise prices with the full grant already taken off; more on that below.</p>

<h2>Why prices from the makers’ price lists</h2>
<p>Compare an electric car online and you will often find three or four different prices for the same model. That is rarely a plain mistake. Makers change prices and versions several times a year, and many overviews are not updated at the same pace. So a price from last year, one for a model year that no longer exists and an advertised price with a grant already deducted end up side by side.</p>
<p>That is why we go to the source for every model: the maker’s German price list, as a PDF or on its website. For ${h.num(s.mitListe)} of the ${s.n} models we found a dated price list; where a maker publishes none, we take the price from its website or from the ADAC car catalogue and say so. For every price we record the date printed on the list and the day we read it.</p>
<p>Examples from this very list show why it matters. ${mit(h, 'bmw-ix1', (m) => `For the ${h.a(m.id, h.name(m))}, BMW’s model page quoted a different entry price from its price list (${s.preisQ(m)?.stand ?? 'current edition'}); we use the price list, at ${h.eur(m.preis)}. `)}${mit(h, 'tesla-model-3', (m) => `The base ${h.name(m)} cost more until late 2025, according to ADAC, and has been ${h.eur(m.preis)} since December 2025; any comparison still on the old figure makes it look too expensive. `)}${mit(h, 'ford-explorer', (m) => `The ${h.a(m.id, h.name(m))} has had a new price list since 20 November 2026: the entry version stays at ${h.eur(m.preis)}, while the large-battery versions went up. `)}${mit(h, 'dacia-spring', (m) => `And for the ${h.a(m.id, h.name(m))}, Dacia advertises ${h.eur(h.M.nachPraemie(m.preis, h.M.PRAEMIE.max))}, which is the price after the full federal grant; the recommended retail price is ${h.eur(m.preis)}. `)}${mit(h, 'vw-id3', (m) => `Volkswagen quotes the ${m.name} before deducting a purchase bonus of its own; here, too, we show the list price.`)}</p>
${preisTabelle(h, false)}
<p>When a figure on a maker’s website differs from its price list, the price list wins, and we note the contradiction in our source records.</p>

<h2>How to choose the right electric car</h2>
<p>Start with your budget and the longest trip you regularly drive without charging; that is exactly what the tool at the top asks. Then size and use decide. For town and as a second car, ${h.a('elektroauto-kleinwagen', 'small electric cars')} such as the ${h.a(s.billig.id, h.name(s.billig))} are enough. Families with luggage usually end up with an ${h.a('elektro-suv', 'electric SUV')}; ${h.num(s.suv)} models on the list are one. If money is tight, look at ${h.a('guenstige-elektroautos', 'cheap electric cars')} first; if you would rather buy used, read ${h.a('elektroauto-gebraucht', 'used electric cars')}.</p>
<p>For company cars and private leasing, the monthly rate matters more than the purchase price; how to judge an offer is explained under ${h.a('elektroauto-leasing', 'electric car leasing')}. Once you are down to two or three models, the head-to-head pages help: ${h.a('vergleich-elroq-id3-born', 'Elroq, ID.3 and Born')}, ${h.a('vergleich-model-y-enyaq-ix1', 'Model Y, Enyaq and iX1')}, and ${h.a('vergleich-spring-t03-ec3', 'Spring, T03 and ë-C3')}. Each model also has its own page, for example the ${h.a(s.L[0].id, h.name(s.L[0]))}, the ${h.a(s.L[1].id, h.name(s.L[1]))} or the ${h.a(s.L[2].id, h.name(s.L[2]))}.</p>

<h2>Method and limits of this list</h2>
<p>The selection follows KBA figures alone; models with few registrations are missing, however interesting they may be. Price, range, battery and charging figures apply to the cheapest version you can order. Where a maker gives a range of values for one version, for instance because wheel size changes the range, we enter one value from that spread and record the spread in our source notes. If a figure is missing from the maker’s documents, the field stays empty rather than being guessed.</p>
<p>We leave out dealer discounts, maker promotions and lease deals, because they vary a lot by region and over time. Winter range is a calculation based on ADAC measurements, not a test of each model. We sell no cars and take no money from any maker for the order of the list. How we read, check and update data is described in our ${h.a('method', 'method')}.</p>`;
    },
  },
};
