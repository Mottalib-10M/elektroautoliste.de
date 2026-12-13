/**
 * Moteur du site (fonctions pures, MASTERFACTORY §4) : Reichweite im Alltag, Kosten je 100 km, Ladekosten, Kfz-Steuer,
 * Prämie (Spanne), Leasingfaktor, Wallbox, Auswahl der Modelle. Chaque constante vient de params-2026.json ou de
 * modelle.json ; aucune valeur en dur ici.
 */
import { P, KBA, type Modell, type Segment } from './params';

// ---------- Modelle ----------
export const MODELLE: Modell[] = [...KBA.modelle].sort((a, b) => a.rang - b.rang);
export const name = (m: Modell) => `${m.marke} ${m.name}`;
/** Adresse eines Modells : eigene Seite, sonst seine Karte auf « Alle Modelle » (ohne i18n/routes : läuft auch im Browser). */
export const modellHref = (m: Modell) => (m.seite ? `/de/${m.id}/` : `/de/alle-modelle/#${m.id}`);
/** Modelle, deren Listenpreis aus dem ADAC-Autokatalog stammt (sonst Preisliste oder Website des Herstellers). */
export const ADAC_PREISE = MODELLE.filter((m) => m.quellen.some((q) => q.typ === 'adac' && q.feld.split(',').some((f) => f === 'preis' || f === 'einstieg.preis'))).length;
export const modellById = (id: string) => MODELLE.find((m) => m.id === id);
/** Modell nach Rang (1 = meistzugelassen) ; außerhalb der Liste : das erste. */
export const modell = (rang: number): Modell => MODELLE.find((m) => m.rang === Math.round(rang)) ?? MODELLE[0];
export const rangVon = (id: string) => modellById(id)?.rang ?? 1;
export const mediaan = (xs: number[]) => { const s = [...xs].sort((a, b) => a - b); const h = Math.floor(s.length / 2); return s.length === 0 ? NaN : s.length % 2 ? s[h] : (s[h - 1] + s[h]) / 2; };
/** Modelle, die alle Bedingungen erfüllen, nach Preis aufsteigend. */
export function auswahl(o: { budget?: number; minWltp?: number; maxLaenge?: number; minKofferraum?: number; segment?: Segment | Segment[]; minSitze?: number } = {}): Modell[] {
  const seg = o.segment === undefined ? null : Array.isArray(o.segment) ? o.segment : [o.segment];
  return MODELLE.filter((m) => (o.budget === undefined || m.preis <= o.budget)
    && (o.minWltp === undefined || m.wltp >= o.minWltp)
    && (o.maxLaenge === undefined || (m.laenge !== null && m.laenge <= o.maxLaenge))
    && (o.minKofferraum === undefined || (m.kofferraum !== null && m.kofferraum >= o.minKofferraum))
    && (o.minSitze === undefined || (m.sitze !== null && m.sitze >= o.minSitze))
    && (!seg || seg.includes(m.segment))).sort((a, b) => a.preis - b.preis || a.rang - b.rang);
}
/** Euro Listenpreis je Kilometer WLTP-Reichweite (Einstiegsversion). */
export const euroJeKm = (m: Modell) => m.preis / m.wltp;

// ---------- Reichweite im Alltag ----------
export type Profil = 'mild' | 'winter' | 'kurz';
/** Abschlag auf die WLTP-Reichweite je Fahrprofil (Prozent, params.reichweite). */
export const abschlag = (p: Profil) => P.reichweite.abschlag_pct[p];
export const alltagsReichweite = (wltp: number, p: Profil) => Math.max(0, wltp * (1 - abschlag(p) / 100));
/** Verbrauch im Alltag in kWh/100 km : gleicher Akku, weniger Kilometer, also WLTP-Verbrauch / (1 − Abschlag). */
export const alltagsVerbrauch = (wltpVerbrauch: number, p: Profil) => wltpVerbrauch / (1 - abschlag(p) / 100);
/** Reichweite mit Restkapazität des Akkus (SoH in %, gebrauchte Autos). */
export const mitSoh = (km: number, soh: number) => km * Math.min(Math.max(soh, 0), 100) / 100;

// ---------- Strompreis und Kosten ----------
export const PREIS = { zuhause: P.preise.strom_haushalt_eur_kwh, ac: P.preise.laden_ac_eur_kwh, dc: P.preise.laden_dc_eur_kwh, benzin: P.preise.e10_eur_l };
/** Mittlerer Preis je kWh : Anteil zu Hause (0-100), der Rest zur Hälfte AC, zur Hälfte DC an öffentlichen Säulen. */
export function mixPreis(zuhausePct: number, zuhause: number = PREIS.zuhause) {
  const a = Math.min(Math.max(zuhausePct, 0), 100) / 100;
  return a * zuhause + (1 - a) * (P.preise.oeffentlich_anteil_dc * PREIS.dc + (1 - P.preise.oeffentlich_anteil_dc) * PREIS.ac);
}
/** Stromkosten je 100 km im Alltag (Mischprofil). */
export const stromJe100 = (verbrauch: number, preisKwh: number) => alltagsVerbrauch(verbrauch, 'mild') * preisKwh;
export const benzinJe100 = (literJe100: number, preisL: number = PREIS.benzin) => literJe100 * preisL;
/** Kosten einer Ladung von 10 auf 80 % (70 % des nutzbaren Akkus, Ladeverluste nicht eingerechnet). */
export const ladung1080 = (akku: number, preisKwh: number) => akku * 0.7 * preisKwh;

// ---------- Prämie (nur Spanne, Rechner der Förderung : BAFA) ----------
/** Spanne der Förderung für ein reines E-Auto nach der Richtlinie vom 19.05.2026 : kleinster und größter Betrag. */
export const PRAEMIE = { min: Math.min(...P.praemie.bev.flat()), max: Math.max(...P.praemie.bev.flat()) };
export const nachPraemie = (preis: number, praemie: number) => Math.max(0, preis - praemie);
/** Prämie eines Haushalts (Richtlinie vom 19.05.2026) : Stufen bis 45 000, 60 000, 80 000 € zu versteuerndes Einkommen
 *  (Grenzen eingeschlossen) ; Obergrenze 80 000 € + 5 000 € je Kind, höchstens zwei Kinder ; darüber keine Prämie. */
export const kinderGezaehlt = (k: number) => Math.max(0, Math.min(Math.floor(k), P.praemie.max_kinder));
export const obergrenze = (kinder: number) => Math.min(P.praemie.obergrenze_basis + P.praemie.obergrenze_je_kind * kinderGezaehlt(kinder), P.praemie.obergrenze_max);
export function praemieBetrag(zve: number, kinder: number): number {
  if (zve > obergrenze(kinder)) return 0;
  const i = P.praemie.grenzen.findIndex((g) => zve <= g);
  return P.praemie.bev[i === -1 ? 2 : i][kinderGezaehlt(kinder)];
}
/** Beispielhaushalt der Modellseiten und Vergleiche : ohne Kinder, zu versteuerndes Einkommen in der mittleren Stufe. */
export const BEISPIEL_HAUSHALT = { zve: P.praemie.grenzen[1], kinder: 0, von: P.praemie.grenzen[0] + 1, bis: P.praemie.grenzen[1] };
export const BEISPIEL_PRAEMIE = praemieBetrag(BEISPIEL_HAUSHALT.zve, BEISPIEL_HAUSHALT.kinder);
/** Strom im Jahr für eine Fahrleistung, bei einem Wetter, mit einem Anteil zu Hause (Preise aus params). */
export const stromJahr = (verbrauch: number, kmJahr: number, p: Profil, zuhausePct: number) => (alltagsVerbrauch(verbrauch, p) * mixPreis(zuhausePct) * kmJahr) / 100;
export const KM_STANDARD = P.exemple.valeurs.km, ZUHAUSE_STANDARD = P.exemple.valeurs.zuhause;

// ---------- Kfz-Steuer ----------
/** Steuerfrei bis : 10 Jahre ab Erstzulassung, längstens bis Ende 2035, nur bei Erstzulassung bis Ende 2030 (§ 3d KraftStG). */
export function steuerfreiBis(erstzulassung: string): string | null {
  const k = P.kfz;
  if (erstzulassung < k.befreiung_zulassung_von || erstzulassung > k.befreiung_zulassung_bis) return null;
  const [y, mo, d] = erstzulassung.split('-').map(Number);
  const zehn = new Date(Date.UTC(y + k.befreiung_jahre, mo - 1, d - 1)).toISOString().slice(0, 10);
  return zehn < k.befreiung_ende_spaetestens ? zehn : k.befreiung_ende_spaetestens;
}
/** Jahressteuer eines Pkw mit Verbrennungsmotor (Erstzulassung ab 2014) : Hubraum je angefangene 100 cm³ + CO₂ über dem Freibetrag, stufenweise (§ 9 Abs. 1 Nr. 2 KraftStG). */
export function kfzVerbrenner(ccm: number, co2: number, diesel: boolean): number {
  const k = P.kfz;
  const hub = Math.ceil(Math.max(ccm, 0) / k.hubraum_je_ccm) * (diesel ? k.hubraum_diesel_eur : k.hubraum_otto_eur);
  let rest = Math.max(0, Math.round(co2) - k.co2_frei_g_km), unten = k.co2_frei_g_km, co2eur = 0;
  for (const s of k.co2_stufen) { const n = Math.min(rest, s.bis - unten); if (n <= 0) break; co2eur += n * s.eur; rest -= n; unten = s.bis; }
  return Math.floor(hub + co2eur);
}

// ---------- Leasing ----------
/** Leasingfaktor = Monatsrate / Listenpreis × 100 ; Gesamtkosten = Sonderzahlung + Raten + Überführung. */
export function leasing(o: { rate: number; monate: number; anzahlung: number; listenpreis: number; ueberfuehrung: number; kmJahr: number }) {
  const faktor = o.listenpreis > 0 ? (o.rate / o.listenpreis) * 100 : NaN;
  const effektiv = o.listenpreis > 0 && o.monate > 0 ? ((o.rate + o.anzahlung / o.monate) / o.listenpreis) * 100 : NaN;
  const gesamt = o.anzahlung + o.rate * o.monate + o.ueberfuehrung;
  const km = (o.kmJahr * o.monate) / 12;
  return { faktor, effektiv, gesamt, jeMonat: o.monate > 0 ? gesamt / o.monate : NaN, jeKm: km > 0 ? gesamt / km : NaN };
}

// ---------- Wallbox ----------
/** Ersparnis je Jahr, wenn der Anteil zu Hause statt an öffentlichen Säulen geladen wird, und Amortisation in Jahren. */
export function wallbox(o: { kosten: number; kmJahr: number; verbrauch: number; zuhausePct: number; zuhause: number }) {
  const kwh = (alltagsVerbrauch(o.verbrauch, 'mild') / 100) * o.kmJahr;
  const anteil = Math.min(Math.max(o.zuhausePct, 0), 100) / 100;
  const ersparnis = kwh * anteil * (mixPreis(0) - o.zuhause);
  return { kwh, ersparnis, jahre: ersparnis > 0 ? o.kosten / ersparnis : Infinity };
}

// ---------- Dienstwagen ----------
/** Geldwerter Vorteil eines elektrischen Dienstwagens im Monat (§ 8 Abs. 2 mit § 6 Abs. 1 Nr. 4 EStG) : 1 % des Listenpreises
 *  plus 0,03 % je Entfernungskilometer, vom Viertel des Preises (bis zur Grenze) oder von der Hälfte. Anschaffung nach dem
 *  30.06.2025. Ohne Abrundung des Listenpreises, das Finanzamt kann minimal niedriger liegen. */
export function dienstwagen(o: { blp: number; km: number; steuersatzPct: number }) {
  const D = P.dienstwagen, anteil = o.blp <= D.grenze_blp ? D.anteil_bis_grenze : D.anteil_darueber;
  const monat = (a: number) => { const basis = o.blp * a; return { privat: (basis * D.satz_monat_pct) / 100, weg: (basis * D.satz_weg_pct * o.km) / 100 }; };
  const e = monat(anteil), b = monat(1), vorteil = e.privat + e.weg, vorteilBenziner = b.privat + b.weg, t = o.steuersatzPct / 100;
  return { anteil, privat: e.privat, weg: e.weg, vorteil, steuer: vorteil * t, vorteilBenziner, steuerBenziner: vorteilBenziner * t };
}

// ---------- Alle Vorteile zusammen ----------
/** Was ein Privathaushalt in `jahre` Jahren spart : Prämie einmal, Kfz-Steuer eines Benziners, THG-Erlös (vorsichtiger Marktwert). */
export function vorteile(o: { zve: number; kinder: number; jahre: number; ccm: number; co2: number }) {
  const praemie = praemieBetrag(o.zve, o.kinder), steuer = kfzVerbrenner(o.ccm, o.co2, false) * o.jahre, thg = P.thg.markt_ohne_bonus_ab_eur * o.jahre;
  return { praemie, steuer, thg, summe: praemie + steuer + thg };
}
