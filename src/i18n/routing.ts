import { defineRouting } from "next-intl/routing";

/**
 * Slugs traducidos por idioma.
 *
 * La clave es la ruta interna (la carpeta en `src/app/[locale]/`); el valor, la
 * URL pública de cada idioma. Para Francia esto no es cosmético: la landing de
 * Google Ads es `/fr/terrain-de-padel`, que es la keyword exacta, y un francés
 * que ve `/fr/proyectos` en las SERP hace menos clic que uno que ve
 * `/fr/realisations`.
 *
 * Al declarar `pathnames`, next-intl obliga a que todo `<Link href>` use una de
 * estas claves. Es deliberado: así una ruta nueva no se puede olvidar aquí.
 */
export const pathnames = {
  "/": "/",
  "/padel": {
    es: "/padel",
    fr: "/terrain-de-padel",
    en: "/padel-court",
    de: "/padel-court",
    nl: "/padel-court",
  },
  "/pickleball": {
    es: "/pickleball",
    fr: "/terrain-de-pickleball",
    en: "/pickleball-court",
    de: "/pickleball-court",
    nl: "/pickleball-court",
  },
  "/configurador": {
    es: "/configurador",
    fr: "/configurateur",
    en: "/configurator",
    de: "/configurator",
    nl: "/configurator",
  },
  "/proyectos": {
    es: "/proyectos",
    fr: "/realisations",
    en: "/projects",
    de: "/projects",
    nl: "/projects",
  },
  "/proceso": {
    es: "/proceso",
    fr: "/notre-processus",
    en: "/process",
    de: "/process",
    nl: "/process",
  },
  "/como-se-construye": {
    es: "/como-se-construye",
    fr: "/comment-construire-un-terrain-de-padel",
    en: "/how-a-padel-court-is-built",
    de: "/how-a-padel-court-is-built",
    nl: "/how-a-padel-court-is-built",
  },
  "/sobre-nosotros": {
    es: "/sobre-nosotros",
    fr: "/a-propos",
    en: "/about-us",
    de: "/about-us",
    nl: "/about-us",
  },
  "/contacto": {
    es: "/contacto",
    fr: "/contact",
    en: "/contact",
    de: "/contact",
    nl: "/contact",
  },
  "/politica-cookies": {
    es: "/politica-cookies",
    fr: "/politique-cookies",
    en: "/cookie-policy",
    de: "/cookie-policy",
    nl: "/cookie-policy",
  },
  "/politica-privacidad": {
    es: "/politica-privacidad",
    fr: "/politique-de-confidentialite",
    en: "/privacy-policy",
    de: "/privacy-policy",
    nl: "/privacy-policy",
  },
} as const;

export const routing = defineRouting({
  // "de" y "nl" solo sirven las landings de Ads (DE y BE-NL). El resto de
  // páginas existe únicamente en SITE_LOCALES: ver proxy.ts y siteLocale().
  locales: ["es", "fr", "en", "de", "nl"],
  defaultLocale: "es",
  localePrefix: "as-needed",
  pathnames,
});

export type Locale = (typeof routing.locales)[number];

/** Idiomas con la web completa (páginas, sitemap, hreflang, selector). */
export const SITE_LOCALES = ["es", "fr", "en"] as const;
export type SiteLocale = (typeof SITE_LOCALES)[number];

/**
 * Landings de Ads de los idiomas sin web completa, por idioma: ruta pública
 * sin prefijo. Cualquier otra URL de estos idiomas redirige a la web en inglés.
 */
export const LANDING_ONLY_PATHS: Record<string, string[]> = {
  de: ["/padelplatz-bauen"],
  nl: ["/padelterrein-bouwen"],
};

/** Idioma de la web completa al que llevan los enlaces internos de una landing. */
export function siteLocale(locale: string): SiteLocale {
  return (SITE_LOCALES as readonly string[]).includes(locale) ? (locale as SiteLocale) : "en";
}
export type AppPathname = keyof typeof pathnames;
