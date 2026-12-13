import { defineNurDe } from '../../lib/guide-types';
import type { Helpers } from '../../lib/guide-types';
const c = (h: Helpers) => {
  const X = h.P.exemple.valeurs, D = h.P.dienstwagen, M = h.M;
  const r = M.dienstwagen({ blp: X.blp, km: X.kmarbeit, steuersatzPct: X.steuersatz });
  const fall = (blp: number) => M.dienstwagen({ blp, km: X.kmarbeit, steuersatzPct: X.steuersatz });
  const drunter = M.MODELLE.filter((m) => m.preis <= D.grenze_blp), drueber = M.MODELLE.filter((m) => m.preis > D.grenze_blp).sort((a, b) => a.preis - b.preis);
  const beliebt = ['skoda-elroq', 'tesla-model-y', 'vw-id7', 'bmw-ix1', 'audi-q4', 'audi-a6', 'mercedes-cla', 'bmw-ix3', 'porsche-cayenne'].map((id) => M.modellById(id)!);
  return { X, D, r, fall, drunter, drueber, beliebt };
};
export default defineNurDe({
  id: 'elektroauto-dienstwagen', group: 'kosten', order: 4, mini: 'dienstwagen', related: ['elektroauto-vorteile', 'elektroauto-leasing', 'elektroauto-kosten', 'wallbox'], sources: ['estg6', 'estg8', 'estg52', 'estg3', 'estg40'],
  de: {
    slug: 'elektroauto-dienstwagen', nav: 'Elektroauto als Dienstwagen', menu: 'Was kostet mich der E-Dienstwagen?', card: 'Die 0,25-%-Regel mit Rechner: Steuer im Monat für den elektrischen Dienstwagen und den Benziner daneben.',
    title: 'Elektroauto als Dienstwagen 2026: 0,25-%-Regel, Rechner',
    description: 'Elektroauto als Dienstwagen 2026: So versteuern Sie die private Nutzung mit 0,25 oder 0,5 %, mit Rechner, Preisgrenze von 100.000 € und Vergleich zum Benziner.',
    h1: 'Elektroauto als Dienstwagen: so viel Steuer zahlen Sie',
    intro: 'Für ein Elektroauto als Dienstwagen zählt beim Finanzamt nur ein Viertel des Listenpreises. Der Rechner zeigt Ihre Steuer im Monat und den Abstand zum Benziner.',
    resume: (h) => { const x = c(h); return `Wer ein Elektroauto als Dienstwagen auch privat fährt, versteuert dafür einen Vorteil. Beim Benziner ist das jeden Monat ein Prozent des Bruttolistenpreises, dazu kommen 0,03 % je Kilometer Arbeitsweg. Beim reinen Elektroauto setzt das Finanzamt nur ein Viertel des Preises an, daher der Name 0,25-%-Regel. Sie gilt für Autos, die nach dem 30. Juni 2025 und vor dem 1. Januar 2031 angeschafft werden, solange der Listenpreis höchstens ${h.eur(x.D.grenze_blp)} beträgt. Ist das Auto teurer, zählt die Hälfte. <!--ex-->Bei ${h.eur(x.X.blp)} Listenpreis und ${h.num(x.X.kmarbeit)} km Arbeitsweg ergibt sich ein Vorteil von ${h.eur(x.r.vorteil)} im Monat. Mit ${h.num(x.X.steuersatz)} % Grenzsteuersatz zahlen Sie ${h.eur(x.r.steuer)} Steuer, beim gleich teuren Benziner wären es ${h.eur(x.r.steuerBenziner)}.<!--/ex--> Maßgeblich ist immer der Listenpreis mit Sonderausstattung am Tag der Erstzulassung, auch wenn Ihre Firma Rabatt bekommen hat oder das Auto least.`; },
    faqs: (h) => { const x = c(h); return [
      { q: 'Gilt die 0,25-%-Regel auch für einen gebrauchten Dienstwagen?', a: `Ja, es kommt auf den Antrieb, den Listenpreis und den Tag an, an dem Ihre Firma das Auto angeschafft hat. Angesetzt wird auch beim Gebrauchten der ursprüngliche Listenpreis bei Erstzulassung, nicht der Kaufpreis. Für Autos, die vor dem 1. Juli 2025 in die Firma kamen, galten niedrigere Preisgrenzen; fragen Sie dann in der Lohnbuchhaltung nach.` },
      { q: 'Was passiert, wenn Extras den Dienstwagen über 100.000 Euro bringen?', a: `Dann zählt nicht mehr ein Viertel, sondern die Hälfte des Preises, und zwar vom ersten Euro an. Ein Auto für ${h.eur(x.D.grenze_blp)} kostet im Beispiel ${h.eur(x.fall(x.D.grenze_blp).steuer)} Steuer im Monat, eines für 101.000 € schon ${h.eur(x.fall(101000).steuer)}. Prüfen Sie den Bruttolistenpreis mit allen Extras, bevor Sie bestellen.` },
      { q: 'Muss ich den Strom versteuern, den ich beim Arbeitgeber lade?', a: `Nein, wenn der Arbeitgeber das Laden zusätzlich zum Lohn anbietet. § 3 Nr. 46 EStG stellt das Aufladen an einer festen Einrichtung des Betriebs steuerfrei, nach § 52 EStG für Lohnzeiträume, die vor dem 1. Januar 2031 enden. Das gilt auch für Ihr privates Elektroauto, nicht nur für den Dienstwagen.` },
      { q: 'Bekommt meine Firma die E-Auto-Prämie für den Dienstwagen?', a: `Nein, die Prämie des Bundes richtet sich an Privatpersonen und hängt vom Haushaltseinkommen ab. Die Firma profitiert stattdessen bei der Steuer, und Sie über das angesetzte Viertel. Wenn Sie zwischen Dienstwagen und privatem Kauf schwanken, rechnen Sie beide Wege durch: Steuer im Monat hier, Prämie und laufende Kosten beim privaten Auto.` },
    ]; },
    body: (h) => { const x = c(h); return `
<h2>Elektroauto als Dienstwagen: so rechnet das Finanzamt</h2>
<p>Die Grundlage steht in ${h.src('estg8', '§ 8 Abs. 2 EStG')}. Für jeden Monat, in dem Sie das Auto privat nutzen dürfen, kommt ein Prozent des Listenpreises zu Ihrem Lohn hinzu. Für den Weg zur Arbeit sind es noch einmal 0,03 % je Kilometer der einfachen Strecke. Beim Elektroauto wird vorher der Listenpreis gekürzt, so steht es in ${h.src('estg6', '§ 6 Abs. 1 Nr. 4 EStG')}. Aus ${h.eur(x.X.blp)} werden ${h.eur(x.X.blp * x.r.anteil)}. Ein Prozent davon sind ${h.eur(x.r.privat)}, der Arbeitsweg von ${h.num(x.X.kmarbeit)} km bringt ${h.eur(x.r.weg)} dazu. Auf die Summe zahlen Sie Ihren persönlichen Steuersatz. Das Finanzamt rundet den Preis vorher ab, der echte Wert kann deshalb ein paar Cent niedriger liegen.</p>
<h2>Was beliebte Dienstwagen im Monat kosten</h2>
<p>Die Tabelle nimmt den Listenpreis der Einstiegsversion ohne Extras, ${h.num(x.X.kmarbeit)} km Arbeitsweg und ${h.num(x.X.steuersatz)} % Grenzsteuersatz. Mit Ihrer Ausstattung wird es etwas mehr, das Verhältnis bleibt.</p>
${h.table(['Modell', 'Listenpreis ab', 'Vorteil im Monat', 'Ihre Steuer im Monat', 'Benziner mit gleichem Preis'], x.beliebt.map((m) => { const f = x.fall(m.preis); return [h.a(m.id, h.name(m)), h.eur(m.preis), h.eur(f.vorteil), h.eur(f.steuer), h.eur(f.steuerBenziner)]; }), 'Steuer auf die private Nutzung, Rechenbeispiel ohne Sozialabgaben')}
<p>Von den ${h.num(h.M.MODELLE.length)} Elektroautos unserer Liste liegen ${h.num(x.drunter.length)} in der Grundversion bei höchstens ${h.eur(x.D.grenze_blp)}. Darüber starten nur ${x.drueber.map((m) => h.a(m.id, h.name(m))).join(', ').replace(/, ([^,]*)$/, ' und $1')}.</p>
<h2>Plug-in-Hybrid: meist die Hälfte statt ein Viertel</h2>
<p>Für Hybride mit Stecker gibt es das Viertel nicht. Sie kommen auf die Hälfte, wenn sie höchstens 50 g CO₂ je Kilometer ausstoßen oder rein elektrisch mindestens 80 km weit fahren; das gilt für Anschaffungen ab 2025. Schafft ein Hybrid beides nicht, zählt der volle Preis. Steuerlich ist das reine Elektroauto also doppelt so günstig wie ein guter Hybrid mit gleichem Listenpreis.</p>
<h2>Laden: was der Arbeitgeber steuerfrei geben darf</h2>
<p>Strom an der Ladesäule des Betriebs ist nach ${h.src('estg3', '§ 3 Nr. 46 EStG')} steuerfrei, ebenso eine Ladestation, die Ihnen die Firma für zu Hause leiht. Schenkt sie Ihnen die Wallbox, kann sie die Steuer nach ${h.src('estg40', '§ 40 Abs. 2 EStG')} pauschal übernehmen. Beides ist in ${h.src('estg52', '§ 52 EStG')} bis Ende 2030 befristet. Was eine eigene Station kostet, steht unter ${h.a('wallbox', 'Wallbox')}.</p>
<h2>Wann sich der Dienstwagen nicht lohnt</h2>
<p>Der Vorteil entsteht jeden Monat, ob Sie fahren oder nicht. Wer das Auto privat kaum nutzt, zahlt mit einem Fahrtenbuch oft weniger. Auch der Arbeitsweg zählt: Bei 60 statt ${h.num(x.X.kmarbeit)} km steigt die Steuer im Beispiel auf ${h.eur(h.M.dienstwagen({ blp: x.X.blp, km: 60, steuersatzPct: x.X.steuersatz }).steuer)}. Und manche Firmen behalten einen Teil des Gehalts für das Auto ein. Vergleichen Sie deshalb mit einem privaten Vertrag, zum Beispiel über den ${h.a('elektroauto-leasing', 'Leasingrechner')}. Diese Seite erklärt die allgemeine Regel und ersetzt keine Steuerberatung.</p>`; },
  },
});
