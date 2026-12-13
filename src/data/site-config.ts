/** Configuration centrale du site (générée par new-site.py). */
export const SITE_URL = "https://elektroautoliste.de";
export const SITE_NAMES: Record<string, string> = {"de": "Elektroauto Liste", "en": "Elektroauto Liste"};
// Partie du nom affichée en couleur dans l'en-tête (RECETTE §10.3), « » pour aucune.
export const BRAND_ACCENT = "Liste";
export const LANG_TAGS: Record<string, string> = {"de": "de-DE", "en": "en-DE"};
export const OG_LOCALES: Record<string, string> = {"de": "de_DE", "en": "en_GB"};
export const LOCALE_TAG = 'de-DE';
export const CURRENCY = 'EUR';
export const YEAR = 2026;
/** Année de création du site — signal d'ancienneté (RECETTE §8.0). */
export const SITE_FOUNDED = '2026-12-12';
/** Date du dernier vrai changement du contenu, écrite par scripts/date-maj.mjs avant chaque build (IV.8.2). Jamais à la main. */
export { date as LAST_UPDATED } from './date-maj.json';
/** Variante de squelette 1-3 (pied de page, place de la FAQ et des sources) : accueils ≤ 30 % de blocs communs (check-regles, 2026-12-03). */
export const TRAME_VARIANTE = 2;
export const AUTHOR_NAME = 'Radif Partners';
export const AUTHOR_ROLE: Record<string, string> = {"de": "Unabhängiger Herausgeber einer Elektroauto-Liste für Deutschland: Listenpreise der Hersteller, WLTP-Reichweite, Akku, Ladeleistung und Kosten je Kilometer", "en": "Independent publisher of an electric car list for Germany: manufacturers' list prices, WLTP range, battery, charging power and cost per kilometre"};
export const AUTHOR_DESC: Record<string, string> = {"de": "Radif Partners baut Rechner auf öffentlichen Daten. Auf dieser Seite: die in Deutschland meistzugelassenen Elektroautos laut Kraftfahrt-Bundesamt, jeweils mit dem Listenpreis der Einstiegsversion aus der deutschen Preisliste des Herstellers, WLTP-Reichweite, Akku und Ladeleistung, alles mit Lesedatum. Steuer und THG-Quote lesen wir im Gesetz, Strom- und Spritpreise bei den Quellen, die sie erheben. Wir verkaufen keine Autos, kein Leasing und keine Wallbox und geben Ihre Eingaben nicht weiter. Alles rechnet in Ihrem Browser.", "en": "Radif Partners builds calculators on public data. On this site: the electric cars most registered in Germany according to the Federal Motor Transport Authority, each with the list price of the entry version from the manufacturer's German price list, WLTP range, battery and charging power, all with the date we read them. Vehicle tax and the GHG quota come from the law, electricity and fuel prices from the bodies that collect them. We sell no cars, no leases and no wallboxes and never pass on what you type. Everything runs in your browser."};
/** Sujets sur lesquels l'editeur est competent (schema.org knowsAbout). Ce sont les
 *  themes reellement traites par le site, pas une liste de mots-cles : un sujet
 *  declare ici sans page qui le couvre est une declaration fausse. */
export const KNOWS_ABOUT: Record<string, string[]> = {"de": ["Listenpreise und WLTP-Reichweite von Elektroautos in Deutschland", "Neuzulassungen von Elektroautos nach Modell (KBA)", "Ladekosten zu Hause und an öffentlichen Ladesäulen", "Kfz-Steuerbefreiung für Elektroautos (§ 3d KraftStG)", "THG-Quote für Elektroautos"], "en": ["List prices and WLTP range of electric cars in Germany", "Electric car registrations by model (KBA)", "Charging costs at home and at public chargers in Germany", "German vehicle tax exemption for electric cars", "Germany's GHG quota for electric cars"]};
export const CONTACT_EMAIL = "kontakt@elektroautoliste.de";
export const THEME_COLOR = '#B3121B';
export const LOGO_SYMBOL = 'EL';
export const BING_VERIFY_CODE = '';
export const GOOGLE_VERIFY_CODE = '';
/** Régime : 'none' pour tous les sites (RECETTE §15.6, décision de l'éditeur du 2026-10-06) :
 *  aucun bandeau ; Clarity chargé en mode sans cookie (consentv2 denied) ; GA4 avec cookies si GA4_ID.
 *  'opt-in' / 'notice' ne servent plus qu'aux sites anciens qui les portent encore. */
export const CONSENT_MODE: 'opt-in' | 'notice' | 'none' = 'none';
/** Propriété Google Analytics 4 (décision de l'éditeur du 2026-10-17, RECETTE §15.6) : GA4 normal,
 *  avec cookies _ga / _ga_<ID> (390 jours), sans bandeau, publicité refusée. Créée par
 *  `seo-platform/scripts/create-ga4.ts accounts/372759688` (RECETTE §15.3, étape 15), puis
 *  pages légales régénérées : `python3 scripts/gen-legal-pages.py .`. Vide = pas de GA4. */
export const GA4_ID = 'G-9R0X2V7WCZ';
/** Projet Microsoft Clarity (compte amradif), chargé sans cookie. Vide = aucune mesure. */
export const CLARITY_ID = 'zsmo9hla01';
export const INDEXNOW_KEY = '0eca6cee3d58b8e75d3bc283e65cd4f1';

/* ------------------------------------------------------------------------- *
 * IDENTITÉ LÉGALE — À COMPLÉTER AVANT LA MISE EN LIGNE
 * Ces champs alimentent la mention légale du pays, la politique de confidentialité,
 * la page contact et le schema Organization. Un champ vide s'affiche en jaune
 * sur le site. Contrôle : `npm run check:legal`.
 * ------------------------------------------------------------------------- */
export interface LegalHosting { name: string; address: string; phone: string; url: string }
export interface LegalIdentity {
  entityName: string; legalForm: string; street: string; postalCode: string; city: string;
  country: string; phone: string; registerLabel: string; registerNumber: string;
  vatLabel: string; vatNumber: string; jurisdiction: string;
  supervisoryAuthority: string; supervisoryAuthorityUrl: string; hosting: LegalHosting;
}
export const LEGAL: LegalIdentity = {
  entityName: "Radif Partners",  // raison sociale (portefeuille : Radif Partners)
  legalForm: '',             // ex. entreprise individuelle, SASU, GmbH, eenmanszaak
  street: "49 rue du Ressort",
  postalCode: "63000",
  city: "Clermont-Ferrand",
  country: "Frankreich / France",
  phone: '',                 // ligne de contact publiée
  registerLabel: "SIREN",
  registerNumber: '',
  vatLabel: "USt-IdNr.",
  vatNumber: '',             // laisser vide si non assujetti
  jurisdiction: "France",
  supervisoryAuthority: "Commission nationale de l'informatique et des libertés (CNIL)",
  supervisoryAuthorityUrl: "https://www.cnil.fr",
  hosting: { name: 'GitHub, Inc. (GitHub Pages)', address: '88 Colin P Kelly Jr Street, San Francisco, CA 94107, United States', phone: '', url: 'https://pages.github.com' },
};

/** Champs sans lesquels le site ne doit pas être mis en ligne. */
export const LEGAL_REQUIRED: Array<keyof LegalIdentity> = ['entityName', 'street', 'postalCode', 'city']; // legalForm vide à dessein, convention du portefeuille (2026-11-13)

/** Profils publics de l'auteur (schema.org sameAs). Laisser vide si aucun. */
export const AUTHOR_SAME_AS: string[] = [];

/** Rythme de revue éditoriale annoncé sur le site, en mois. */
export const REVIEW_CYCLE_MONTHS = 12;
