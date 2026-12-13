import type { Locale } from './routes';
const de = {
  updatedOn: 'Aktualisiert am', editorialPolicy: 'Redaktionsgrundsätze', contactLabel: 'Kontakt', reviewedBy: 'Geprüft von',
  skipToContent: 'Zum Inhalt', mainNav: 'Hauptmenü', breadcrumbLabel: 'Brotkrümelnavigation', breadcrumbHome: 'Start', menuOpen: 'Menü öffnen',
  faqTitle: 'Häufige Fragen', relatedCalculators: 'Passende Seiten und Rechner', sourcesTitle: 'Quellen', writtenBy: 'Verfasst von',
  asOf: 'Preise und Regeln', lastUpdated: 'gelesen und geprüft am', footerValidated: 'Quellen: Preislisten der Hersteller, Kraftfahrt-Bundesamt, Kraftfahrzeugsteuergesetz, BAFA, Umweltbundesamt, BDEW, ADAC, auf jeder Seite genannt', footerBrowser: 'Ohne Konto · ohne E-Mail und Telefonnummer · Ergebnis sofort · kostenlos',
  footerDisclaimer: 'Unabhängige Seite von Radif Partners. Kein Hersteller, kein Autohaus, keine Leasinggesellschaft, kein Wallbox-Händler und keine Behörde: Wir verkaufen nichts, geben Ihre Eingaben nicht weiter und erhalten keine Provision. Jedes Ergebnis ist eine Schätzung auf Grundlage veröffentlichter Preise und Regeln und ersetzt kein Angebot, keinen Bescheid und keine persönliche Beratung.', footerPopular: '', notFound: 'Diese Seite gibt es nicht.',
  readMore: 'Weiterlesen',
};
const en: typeof de = {
  updatedOn: 'Updated on', editorialPolicy: 'Editorial policy', contactLabel: 'Contact', reviewedBy: 'Checked by',
  skipToContent: 'Skip to content', mainNav: 'Main navigation', breadcrumbLabel: 'Breadcrumb', breadcrumbHome: 'Home', menuOpen: 'Open menu',
  faqTitle: 'Frequently asked questions', relatedCalculators: 'Related pages and calculators', sourcesTitle: 'Sources', writtenBy: 'Written by',
  asOf: 'Prices and rules', lastUpdated: 'read and checked on', footerValidated: 'Sources: manufacturers’ German price lists, the Federal Motor Transport Authority (KBA), the Vehicle Tax Act, BAFA, the Federal Environment Agency, BDEW and ADAC, cited on every page', footerBrowser: 'No account · no email or phone number · instant result · free',
  footerDisclaimer: 'Independent site published by Radif Partners. Not a carmaker, not a dealer, not a leasing company, not a wallbox seller and not a public authority: we sell nothing, never pass on what you type and take no commission. Each result is an estimate built on published prices and rules; it does not replace a quote, an official decision or personal advice.', footerPopular: '', notFound: 'This page does not exist.',
  readMore: 'Read more',
};
export function t(lang: Locale) { return lang === 'en' ? en : de; }
