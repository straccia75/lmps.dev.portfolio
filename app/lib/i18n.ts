/*
  Languages of the site.
  - English is the default and has no prefix: lmps.dev, lmps.dev/work/prospeak
  - Italian and Spanish live under /it and /es: lmps.dev/it, lmps.dev/es/work/prospeak
  Internally every page is rendered under app/[lang]; proxy.ts rewrites the
  unprefixed English URLs to /en so the visitor never sees /en.
  No server-only imports here: proxy.ts and client components use this file too.
*/

export const LOCALES = ["en", "it", "es"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "en";

// Remembers the language the visitor chose (or the last /it, /es page they opened)
export const LANG_COOKIE = "lmps-lang";

export function hasLocale(value: string | undefined | null): value is Locale {
  return !!value && (LOCALES as readonly string[]).includes(value);
}

/** "/it/work/prospeak" -> "it", "/work/prospeak" -> "en" (also accepts the internal "/en/..." form) */
export function localeFromPath(pathname: string): Locale {
  const first = pathname.split("/")[1];
  return hasLocale(first) ? first : DEFAULT_LOCALE;
}

/** "/it/work/prospeak" -> "/work/prospeak", "/es" -> "/" */
export function stripLocale(pathname: string): string {
  const first = pathname.split("/")[1];
  if (!hasLocale(first)) return pathname || "/";
  const rest = pathname.slice(first.length + 1);
  return rest === "" ? "/" : rest;
}

/** ("it", "/work/prospeak") -> "/it/work/prospeak", ("en", "/#about") -> "/#about" */
export function withLocale(lang: Locale, path: string): string {
  if (lang === DEFAULT_LOCALE) return path;
  if (path === "/") return `/${lang}`;
  if (path.startsWith("/#") || path.startsWith("/?")) return `/${lang}${path.slice(1)}`;
  return `/${lang}${path}`;
}

// Set by proxy.ts on every page request, read by app/lib/lang-server.ts
export const LANG_HEADER = "x-lmps-lang";

export const SITE_URL = "https://lmps.dev";

/*
  canonical + hreflang links for a page, e.g. pageAlternates("it", "/work/prospeak").
  x-default points to the English version.
*/
export function pageAlternates(lang: Locale, path: string) {
  return {
    canonical: withLocale(lang, path),
    languages: {
      en: withLocale("en", path),
      it: withLocale("it", path),
      es: withLocale("es", path),
      "x-default": withLocale("en", path),
    },
  };
}
