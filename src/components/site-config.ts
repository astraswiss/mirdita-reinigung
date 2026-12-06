import { Building2, Home as HomeIcon, Sparkles } from "lucide-react";

import { GENERIC_PHOTOS } from "@/config/images";
import { BUSINESS, POSTAL_ADDRESS_JSON_LD } from "@/config/site";
import type { CtaName } from "@/lib/analytics";

export const LOGO = "/mirdita-logo.svg";
export const PHOTO_HERO = "/hero.jpg";
export const PHOTO_PRIVAT = "/Privatkunden.jpeg";
export const PHOTO_SPEZIAL = "/spezialreinigung.jpg";
export const PHOTO_PUTZEN = "/putzen.jpg";
export const PHOTO_BUERO = "/buero.jpg";

export type NavLink = { href: string; label: string };
export type NavItem = NavLink & { children?: NavLink[]; allLabel?: string };

/** German service pages — single list for the header dropdown and the footer. */
export const SERVICE_LINKS_DE: NavLink[] = [
  { label: "Umzugsreinigung", href: "/umzugsreinigung" },
  { label: "Wohnungsreinigung", href: "/wohnungsreinigung" },
  { label: "Unterhaltsreinigung", href: "/unterhaltsreinigung" },
  { label: "Fensterreinigung", href: "/fensterreinigung" },
  { label: "Büroreinigung", href: "/bueroreinigung" },
  { label: "Praxisreinigung", href: "/praxisreinigung" },
  { label: "Baureinigung", href: "/baureinigung" },
  { label: "Hauswartung", href: "/hauswartung" },
  { label: "Grundreinigung", href: "/grundreinigung" },
];

/** French service pages, same order as the German list. */
export const SERVICE_LINKS_FR: NavLink[] = [
  { label: "Nettoyage fin de bail", href: "/fr/nettoyage-fin-de-bail-valais" },
  { label: "Nettoyage d’appartement", href: "/fr/nettoyage-appartement-valais" },
  { label: "Nettoyage régulier", href: "/fr/nettoyage-regulier-valais" },
  { label: "Nettoyage de vitres", href: "/fr/nettoyage-vitres-valais" },
  { label: "Nettoyage de bureaux", href: "/fr/nettoyage-bureaux-valais" },
  { label: "Cabinets médicaux", href: "/fr/nettoyage-cabinets-medicaux-valais" },
  { label: "Fin de chantier", href: "/fr/nettoyage-fin-de-chantier-valais" },
  { label: "Conciergerie", href: "/fr/conciergerie-valais" },
  { label: "Nettoyage en profondeur", href: "/fr/nettoyage-en-profondeur-valais" },
];

/** German city landing pages, roughly east to west along the Rhone. */
export const CITY_LINKS_DE: NavLink[] = [
  { label: "Fiesch", href: "/reinigung-fiesch" },
  { label: "Mörel", href: "/reinigung-moerel" },
  { label: "Naters", href: "/reinigung-naters" },
  { label: "Brig-Glis", href: "/reinigung-brig-glis" },
  { label: "Ried-Brig", href: "/reinigung-ried-brig" },
  { label: "Lalden", href: "/reinigung-lalden" },
  { label: "Visp", href: "/reinigung-visp" },
  { label: "Baltschieder", href: "/reinigung-baltschieder" },
  { label: "Stalden", href: "/reinigung-stalden" },
  { label: "Saas-Fee", href: "/reinigung-saas-fee" },
  { label: "Zermatt", href: "/reinigung-zermatt" },
  { label: "Raron", href: "/reinigung-raron" },
  { label: "Steg", href: "/reinigung-steg" },
  { label: "Gampel", href: "/reinigung-gampel" },
  { label: "Leuk", href: "/reinigung-leuk" },
];

/** French city landing pages (Valais romand), east to west. */
export const CITY_LINKS_FR: NavLink[] = [
  { label: "Sierre", href: "/fr/nettoyage-sierre" },
  { label: "Sion", href: "/fr/nettoyage-sion" },
  { label: "Martigny", href: "/fr/nettoyage-martigny" },
  { label: "Monthey", href: "/fr/nettoyage-monthey" },
];

export const NAV: NavItem[] = [
  {
    href: "/#leistungen",
    label: "Leistungen",
    allLabel: "Alle Leistungen",
    children: SERVICE_LINKS_DE,
  },
  {
    href: "/#einsatzgebiet",
    label: "Regionen",
    allLabel: "Ganzes Einsatzgebiet",
    children: CITY_LINKS_DE,
  },
  { href: "/ueber-uns", label: "Über uns" },
  { href: "/#bewertungen", label: "Bewertungen" },
  { href: "/#kontakt", label: "Kontakt" },
];

export const NAV_FR: NavItem[] = [
  {
    href: "/fr#leistungen",
    label: "Services",
    allLabel: "Tous les services",
    children: SERVICE_LINKS_FR,
  },
  {
    href: "/fr#einsatzgebiet",
    label: "Régions",
    allLabel: "Toute la région",
    children: CITY_LINKS_FR,
  },
  { href: "/fr/a-propos", label: "À propos" },
  { href: "/fr#bewertungen", label: "Avis" },
  { href: "/fr#kontakt", label: "Contact" },
];

export type ServiceKey = "privat" | "firmen" | "spezial";

export const SERVICES: Record<
  ServiceKey,
  {
    label: string;
    shortLabel: string;
    ctaName: CtaName;
    icon: typeof HomeIcon;
    title: string;
    description: string;
    items: (string | { label: string; href: string })[];
    image: string;
    imageAlt: string;
    imagePosition?: string;
  }
> = {
  privat: {
    label: "Privathaushalt",
    shortLabel: "Privat",
    ctaName: "offerte_card_privat",
    icon: HomeIcon,
    title: "Reinigung für Ihr Zuhause",
    description:
      "Ob Umzug, Frühlingsputz oder regelmässige Pflege — wir hinterlassen Ihr Zuhause makellos sauber. Mit Abnahmegarantie bei Wohnungsübergaben.",
    items: [
      "Umzugsreinigung mit Abnahmegarantie",
      "Wohnungs- & Hausreinigung",
      "Unterhalts- & Frühlingsputz",
      "Fenster, Storen & Rollläden",
    ],
    image: PHOTO_PRIVAT,
    imageAlt: "Mirdita Mitarbeiter reinigt eine Küchenarbeitsplatte",
    imagePosition: "object-[center_70%]",
  },
  firmen: {
    label: "Firmen & Gewerbe",
    shortLabel: "Firmen",
    ctaName: "offerte_card_firmen",
    icon: Building2,
    title: "Sauberkeit für Ihren Betrieb",
    description:
      "Repräsentative Räume sind Ihre Visitenkarte. Wir reinigen diskret ausserhalb Ihrer Geschäftszeiten — zuverlässig und nach Schweizer Standard.",
    items: [
      { label: "Büroreinigung", href: "/bueroreinigung" },
      { label: "Praxisreinigung", href: "/praxisreinigung" },
      "Ladenlokale & Showrooms",
      "Fitness- & Wellnessbereiche",
      { label: "Baureinigung & Bauendreinigung", href: "/baureinigung" },
      "Regelmässige Wartungsabos",
    ],
    image: GENERIC_PHOTOS.officeReception.src,
    imageAlt: GENERIC_PHOTOS.officeReception.alt.de,
    imagePosition: "object-[50%_62%] scale-[1.2] origin-[60%_60%]",
  },
  spezial: {
    label: "Spezialreinigungen",
    shortLabel: "Spezial",
    ctaName: "offerte_card_spezial",
    icon: Sparkles,
    title: "Spezielle Anforderungen",
    description:
      "Für alles, was über die klassische Reinigung hinausgeht. Wir bringen das richtige Equipment und die Erfahrung mit.",
    items: [
      "Fassaden- & Glasflächenreinigung",
      "Desinfektion & Geruchsneutralisation",
      "Steinboden- & Parkettpflege",
      "Wasser- & Brandschadenreinigung",
    ],
    image: PHOTO_SPEZIAL,
    imageAlt: "Mirdita Mitarbeiter reinigt eine grosse Glasfront",
  },
};

export const STEPS = [
  { n: "01", title: "Anfrage", body: "Sie kontaktieren uns per Formular oder Telefon." },
  { n: "02", title: "Offerte", body: "Innert 24 h erhalten Sie ein transparentes Angebot." },
  { n: "03", title: "Reinigung", body: "Wir arbeiten zuverlässig und termingerecht." },
  { n: "04", title: "Abnahme", body: "Garantierte Übergabe — wir bleiben bis alles stimmt." },
];

// Explicit site-name signal for Google's SERP "site name" feature, so it uses
// "Mirdita Reinigung" instead of guessing (it had cached "Mirdita Reinigungen").
export const WEBSITE_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: BUSINESS.name,
  alternateName: BUSINESS.legalName,
  url: BUSINESS.url,
};

/**
 * The Oberwallis places we actively serve and keep a landing page for
 * (SEO-PLAN.md section 2), east to west. Used for the visible service-area
 * list on /kontakt and for `areaServed` in the structured data.
 */
const SERVICE_AREA_PATHS = new Set([
  "/reinigung-fiesch",
  "/reinigung-moerel",
  "/reinigung-naters",
  "/reinigung-brig-glis",
  "/reinigung-visp",
  "/reinigung-stalden",
  "/reinigung-saas-fee",
  "/reinigung-zermatt",
  "/reinigung-raron",
  "/reinigung-gampel",
  "/reinigung-leuk",
]);
export const SERVICE_AREA_DE: NavLink[] = CITY_LINKS_DE.filter((c) =>
  SERVICE_AREA_PATHS.has(c.href),
);

/** `areaServed` of the business: only the Oberwallis places above. */
export const AREA_SERVED_JSON_LD = SERVICE_AREA_DE.map((c) => ({
  "@type": "City",
  name: c.label,
}));

/** `areaServed` of the region-wide service pages. */
export const OBERWALLIS_JSON_LD = { "@type": "AdministrativeArea", name: "Oberwallis" };

/** The one `@id` of the business entity, reused by every schema on the site. */
export const BUSINESS_ID = `${BUSINESS.url}/#business`;

/**
 * Reference to the business, used as `provider` in per-page Service schemas.
 * Only the `@id`: the full entity is defined once, in LOCAL_BUSINESS_JSON_LD,
 * which the root layout renders on every page.
 */
export const PROVIDER_JSON_LD = { "@id": BUSINESS_ID };

/** Main business entity. NAP comes from src/config/site.ts only. */
export const LOCAL_BUSINESS_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "HousekeepingService",
  "@id": BUSINESS_ID,
  name: BUSINESS.name,
  legalName: BUSINESS.legalName,
  // The UID is not a VAT number (that would be "CHE-… MWST"), so taxID, not vatID.
  taxID: BUSINESS.uid,
  image: `${BUSINESS.url}/hero.jpg`,
  url: BUSINESS.url,
  telephone: BUSINESS.phoneE164,
  email: BUSINESS.email,
  address: POSTAL_ADDRESS_JSON_LD,
  geo: { "@type": "GeoCoordinates", ...BUSINESS.geo },
  hasMap: BUSINESS.mapsUrl,
  sameAs: BUSINESS.sameAs,
  areaServed: AREA_SERVED_JSON_LD,
};

/**
 * Maps every German route to its French (/fr) equivalent. Single source of
 * truth for the header language switcher, per-page hreflang alternates and the
 * sitemap. Keep the German homepage first so lookups on unmapped routes can
 * safely fall back to the pair at index 0.
 */
export const ROUTE_ALTERNATES: { de: string; fr: string }[] = [
  { de: "/", fr: "/fr" },
  { de: "/umzugsreinigung", fr: "/fr/nettoyage-fin-de-bail-valais" },
  { de: "/wohnungsreinigung", fr: "/fr/nettoyage-appartement-valais" },
  { de: "/unterhaltsreinigung", fr: "/fr/nettoyage-regulier-valais" },
  { de: "/fensterreinigung", fr: "/fr/nettoyage-vitres-valais" },
  { de: "/bueroreinigung", fr: "/fr/nettoyage-bureaux-valais" },
  { de: "/praxisreinigung", fr: "/fr/nettoyage-cabinets-medicaux-valais" },
  { de: "/baureinigung", fr: "/fr/nettoyage-fin-de-chantier-valais" },
  { de: "/hauswartung", fr: "/fr/conciergerie-valais" },
  { de: "/grundreinigung", fr: "/fr/nettoyage-en-profondeur-valais" },
  { de: "/ueber-uns", fr: "/fr/a-propos" },
  { de: "/impressum", fr: "/fr/mentions-legales" },
  { de: "/datenschutz", fr: "/fr/protection-des-donnees" },
  { de: "/agb", fr: "/fr/cgv" },
];

/** hreflang alternates for a page, given either its DE or FR path. */
export function alternatesFor(path: string): {
  canonical: string;
  languages: Record<string, string>;
} {
  const pair = ROUTE_ALTERNATES.find((p) => p.de === path || p.fr === path) ?? ROUTE_ALTERNATES[0];
  return {
    canonical: path,
    languages: {
      "de-CH": pair.de,
      "fr-CH": pair.fr,
      "x-default": pair.de,
    },
  };
}
