import { defineDe } from '../../lib/guide-types';
import type { Helpers } from '../../lib/guide-types';
import type { Modell } from '../../lib/engine/params';
import { MODELLE } from '../../lib/engine/ea';
import { winterKm } from '../../lib/vergleich';

const GRENZE = 30000;
const u = (h: Helpers, ms: Modell[]) => {
  const M = h.M;
  const nachPreis = [...ms].sort((a, b) => a.preis - b.preis);
  const weit = [...ms].sort((a, b) => b.wltp - a.wltp);
  const fuenf = ms.filter((m) => m.sitze === 5), vier = ms.filter((m) => m.sitze === 4), ohneSitz = ms.filter((m) => m.sitze === null);
  const dcSerie = ms.filter((m) => typeof m.dc_kw === 'number'), dcOption = ms.filter((m) => typeof m.dc_kw !== 'number' && m.dc_option_kw);
  const dcUnbekannt = ms.filter((m) => typeof m.dc_kw !== 'number' && !m.dc_option_kw);
  const schnell = [...dcSerie].sort((a, b) => (b.dc_kw as number) - (a.dc_kw as number))[0];
  const ac11 = ms.filter((m) => (m.ac_kw ?? 0) >= 11);
  const ueber = M.MODELLE.filter((m) => m.preis > GRENZE);
  const mitBeispiel = ueber.filter((m) => M.nachPraemie(m.preis, M.BEISPIEL_PRAEMIE) <= GRENZE).sort((a, b) => a.preis - b.preis);
  const mitMax = ueber.filter((m) => M.nachPraemie(m.preis, M.PRAEMIE.max) <= GRENZE && !mitBeispiel.includes(m)).sort((a, b) => a.preis - b.preis);
  const knapp = ueber.filter((m) => !mitBeispiel.includes(m) && !mitMax.includes(m)).sort((a, b) => a.preis - b.preis)[0];
  const ab300 = ms.filter((m) => m.wltp >= 300);
  return { M, nachPreis, weit, fuenf, vier, ohneSitz, dcSerie, dcOption, dcUnbekannt, schnell, ac11, mitBeispiel, mitMax, knapp, ab300 };
};
const namen = (h: Helpers, xs: Modell[], link = true) => {
  const n = xs.map((m) => (link ? h.a(m.id, h.name(m)) : h.name(m)));
  return n.length > 1 ? `${n.slice(0, -1).join(', ')} und ${n[n.length - 1]}` : n.join('');
};

export default defineDe({
  id: 'elektroauto-unter-30000-euro', kind: 'liste', sortiere: 'preis',
  modelle: MODELLE.filter((m) => m.preis <= GRENZE).map((m) => m.id),
  related: ['guenstige-elektroautos', 'elektroauto-kleinwagen', 'dacia-spring-vs-leapmotor-t03', 'renault-5-vs-vw-id-polo', 'elektroauto-reichweite'],
  sources: ['kba', 'adacWinter', 'bafaVoraussetzungen'],
  de: {
    title: 'Elektroauto unter 30.000 Euro 2026: was Sie dafür bekommen',
    description: 'Elektroauto unter 30.000 Euro 2026: alle meistzugelassenen Modelle bis zu dieser Grenze, mit Reichweite, Sitzplätzen, Schnellladen und Preis nach der Prämie.',
    h1: 'Elektroauto unter 30.000 Euro: Reichweite, Platz und Laden',
    intro: 'Ein Elektroauto unter 30.000 Euro ist 2026 keine Ausnahme mehr. Die Frage ist, wie viel Reichweite, Platz und Ladetempo Sie für dieses Budget bekommen.',
    nav: 'Unter 30.000 €', card: 'Alle Elektroautos der Liste bis 30.000 € Listenpreis: Reichweite, Sitzplätze, Schnellladen und Preis nach Prämie.',
    resume: (h, ms) => { const x = u(h, ms); const w = x.weit[0]; return `Ein Elektroauto unter 30.000 Euro finden Sie 2026 bei ${h.num(ms.length)} der ${h.num(x.M.MODELLE.length)} Modelle unserer Liste, vom ${h.name(x.nachPreis[0])} für ${h.eur(x.nachPreis[0].preis)} bis zum ${h.name(x.nachPreis[ms.length - 1])} für ${h.eur(x.nachPreis[ms.length - 1].preis)}, jeweils Listenpreis der Einstiegsversion. Die größte Reichweite in dieser Preisklasse hat der ${h.name(w)} mit ${h.num(w.wltp)} km nach WLTP; ${h.num(x.ab300.length)} der ${h.num(ms.length)} Modelle schaffen mindestens ${h.num(300)} km. Fünf Sitzplätze nennen Hersteller oder ADAC bei ${h.num(x.fuenf.length)} Modellen bestätigt, ${h.num(x.vier.length)} sind Viersitzer. Schnellladen ab Werk bieten ${h.num(x.dcSerie.length)} Modelle, bei ${h.num(x.dcOption.length)} kostet es Aufpreis. Die Akkus dieser Klasse fassen zwischen ${h.num(Math.min(...ms.filter((m) => m.akku !== null).map((m) => m.akku as number)), 1)} und ${h.num(Math.max(...ms.filter((m) => m.akku !== null).map((m) => m.akku as number)), 1)} kWh, soweit veröffentlicht. Zählt die staatliche Prämie beim Kauf mit, verschiebt sich die Grenze nach oben: Mit dem Betrag unseres Beispielhaushalts von ${h.eur(x.M.BEISPIEL_PRAEMIE)} kommen ${x.mitBeispiel.length ? namen(h, x.mitBeispiel, false) : 'keine weiteren Modelle'} unter ${h.eur(GRENZE)}${x.mitMax.length ? `, mit der höchsten Prämie von ${h.eur(x.M.PRAEMIE.max)} zusätzlich ${namen(h, x.mitMax, false)}` : ''}.`; },
    faqs: (h, ms) => { const x = u(h, ms); const w = x.weit[0]; return [
      { q: 'Welches Elektroauto unter 30.000 Euro hat die größte Reichweite?', a: `Unter den Modellen bis ${h.eur(GRENZE)} Listenpreis fährt der ${h.name(w)} am weitesten: ${h.num(w.wltp)} km nach WLTP als ${w.version} für ${h.eur(w.preis)}. Im Winter um 0 °C bleiben rechnerisch etwa ${h.num(winterKm(w))} km. Auf Platz zwei folgt der ${h.name(x.weit[1])} mit ${h.num(x.weit[1].wltp)} km für ${h.eur(x.weit[1].preis)}.` },
      { q: 'Welche Elektroautos unter 30.000 Euro haben fünf Sitzplätze?', a: x.fuenf.length ? `Für ${h.num(x.fuenf.length)} der ${h.num(ms.length)} Modelle nennen Hersteller oder ADAC fünf Sitze; am günstigsten sind ${namen(h, [...x.fuenf].sort((p, q) => p.preis - q.preis).slice(0, 3), false)}. ${x.vier.length ? `${namen(h, x.vier, false)} sind in der Einstiegsversion nur für vier Personen zugelassen.` : ''} ${x.ohneSitz.length ? `Für ${namen(h, x.ohneSitz, false)} ist die Sitzzahl in unseren Quellen nicht veröffentlicht.` : ''}` : `In unseren Quellen ist für kein Modell unter ${h.eur(GRENZE)} ein fünfter Sitzplatz bestätigt. Prüfen Sie die Angabe in der Preisliste des Herstellers.` },
      { q: 'Welche Elektroautos rutschen mit der E-Auto-Prämie unter 30.000 Euro?', a: `Mit ${h.eur(x.M.BEISPIEL_PRAEMIE)}, dem Betrag unseres Beispielhaushalts, kommen ${x.mitBeispiel.length ? x.mitBeispiel.map((m) => `der ${h.name(m)} (${h.eur(x.M.nachPraemie(m.preis, x.M.BEISPIEL_PRAEMIE))})`).join(', ') : 'keine weiteren Modelle'} unter die Grenze. ${x.mitMax.length ? `Mit der höchsten Prämie von ${h.eur(x.M.PRAEMIE.max)} gelingt das auch ${x.mitMax.map((m) => `dem ${h.name(m)} (${h.eur(x.M.nachPraemie(m.preis, x.M.PRAEMIE.max))})`).join(', ')}.` : ''} Wie viel Ihr Haushalt bekommt, legt das BAFA fest.` },
    ]; },
    body: (h, ms) => { const x = u(h, ms); const w = x.weit[0]; return `
<h2>Elektroauto unter 30.000 Euro: die Grenze als Maßstab</h2>
<p>Die Seite über ${h.a('guenstige-elektroautos', 'günstige Elektroautos')} fragt, welches Modell am wenigsten kostet. Hier geht es um etwas anderes: Was bekommen Sie, wenn Sie ${h.eur(GRENZE)} ausgeben wollen und keinen Euro mehr? Von den ${h.num(ms.length)} Modellen unterhalb dieser Grenze liegen ${h.num(ms.filter((m) => m.preis > GRENZE * 0.8).length)} im oberen Fünftel, also zwischen ${h.eur(GRENZE * 0.8)} und ${h.eur(GRENZE)}. Gerade dort lohnt der genaue Blick auf Reichweite, Sitzzahl und Ladetechnik.</p>
${h.modelle(ms, 'Elektroautos bis 30.000 Euro Listenpreis: Preis, Reichweite, Akku, Neuzulassungen (KBA)')}
<h2>Wie weit Sie für 30.000 Euro kommen</h2>
<p>Die Reichweiten nach WLTP reichen in dieser Preisklasse von ${h.num(x.weit[ms.length - 1].wltp)} km beim ${h.name(x.weit[ms.length - 1])} bis ${h.num(w.wltp)} km beim ${h.name(w)}. Im Winter um 0 °C schrumpft das rechnerisch auf ${h.num(winterKm(x.weit[ms.length - 1]))} bis ${h.num(winterKm(w))} km. Für Pendelstrecken mit Laden zu Hause genügt das bei allen Modellen; wer regelmäßig mehr als ${h.num(winterKm(w))} km am Stück fährt, braucht in dieser Preisklasse immer einen Ladestopp. Was hinter den Normwerten steckt, erklärt die Seite zur ${h.a('elektroauto-reichweite', 'Reichweite im Alltag')}.</p>
<h2>Vier oder fünf Plätze</h2>
<p>Bei Autos dieser Preisklasse ist die Sitzzahl kein Detail. ${x.vier.length ? `${namen(h, x.vier)} sind in der Einstiegsversion Viersitzer.` : ''} ${x.fuenf.length ? `Fünf Plätze nennen die Hersteller oder der ADAC für ${namen(h, x.fuenf)}.` : ''} ${x.ohneSitz.length ? `Bei ${namen(h, x.ohneSitz)} haben wir keine Angabe zur Sitzzahl gefunden; fragen Sie beim Händler nach.` : ''} Für eine Familie mit drei Kindern scheiden die Viersitzer aus, für Paare und Pendler spielen sie keine Rolle.</p>
<h2>Schnellladen: ab Werk oder gegen Aufpreis</h2>
<p>${x.dcSerie.length ? `Ab Werk an der Gleichstromsäule laden ${namen(h, x.dcSerie)}; am schnellsten der ${h.name(x.schnell)} mit bis zu ${h.num(x.schnell.dc_kw as number)} kW.` : ''} ${x.dcOption.length ? `Bei ${namen(h, x.dcOption)} ist Schnellladen in der Einstiegsversion eine Option, die den Preis erhöht und die Grenze von ${h.eur(GRENZE)} näher rücken lässt.` : ''} ${x.dcUnbekannt.length ? `Für ${namen(h, x.dcUnbekannt)} ist die Schnellladeleistung der Einstiegsversion in unseren Quellen nicht veröffentlicht.` : ''} An der Wallbox laden ${h.num(x.ac11.length)} der ${h.num(ms.length)} Modelle serienmäßig mit ${h.num(11)} kW oder mehr.</p>
<h2>Knapp darüber: wenn die Prämie mitzählt</h2>
<p>Die E-Auto-Prämie des Bundes hängt vom Haushaltseinkommen und den Kindern ab; Ihren Betrag zeigt der ${h.a('praemie-rechner', 'Prämienrechner')}. ${x.mitBeispiel.length ? `Mit ${h.eur(x.M.BEISPIEL_PRAEMIE)} landen ${namen(h, x.mitBeispiel)} unter ${h.eur(GRENZE)}, obwohl ihr Listenpreis darüber liegt.` : ''} ${x.mitMax.length ? `Erst mit der Höchstprämie schafft das auch ${namen(h, x.mitMax)}.` : ''} ${x.knapp ? `Der nächste Kandidat, der ${h.name(x.knapp)} für ${h.eur(x.knapp.preis)}, bleibt selbst nach der höchsten Prämie bei ${h.eur(x.M.nachPraemie(x.knapp.preis, x.M.PRAEMIE.max))}.` : ''} Die billigsten Modelle vergleichen ${h.a('dacia-spring-vs-leapmotor-t03', 'Spring gegen T03')} und ${h.a('dacia-spring-vs-citroen-e-c3', 'Spring gegen ë-C3')}, zwei Kleinwagen um 25.000 € stehen in ${h.a('renault-5-vs-vw-id-polo', 'Renault 5 gegen ID. Polo')}.</p>`; },
  },
});
