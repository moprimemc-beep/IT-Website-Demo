export const LOCALES = ["en", "de"] as const;
export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "en";

export function isLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

/**
 * Next's generated route types see the [lang] segment as a plain string, so
 * page/layout Props must accept `lang: string` to satisfy them. Narrow it to
 * a real Locale at the top of each component with this helper.
 */
export function resolveLocale(value: string): Locale {
  return isLocale(value) ? value : DEFAULT_LOCALE;
}

/**
 * English is served unprefixed (the default, rewritten internally by
 * proxy.ts), German lives under an explicit /de prefix. Use this for any
 * internal link so navigation stays within the current locale.
 */
export function localizeHref(locale: Locale, path: string): string {
  if (locale === DEFAULT_LOCALE) return path;
  if (path === "/") return "/de";
  return `/de${path}`;
}

/**
 * hreflang alternates for a given unprefixed path, to spread into a page's
 * `generateMetadata` return value: `alternates: getAlternates("/kontakt")`.
 */
export function getAlternates(path: string, siteUrl: string) {
  return {
    canonical: `${siteUrl}${localizeHref(DEFAULT_LOCALE, path)}`,
    languages: {
      en: `${siteUrl}${localizeHref("en", path)}`,
      de: `${siteUrl}${localizeHref("de", path)}`,
      "x-default": `${siteUrl}${localizeHref(DEFAULT_LOCALE, path)}`,
    },
  };
}
