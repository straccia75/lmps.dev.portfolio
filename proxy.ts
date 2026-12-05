import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { DEFAULT_LOCALE, LANG_COOKIE, LANG_HEADER, hasLocale, type Locale } from "./app/lib/i18n";

/*
  1. The CV (/resume.pdf) is only for visitors of lmps.dev: on upwork.lmps.dev it is a plain 404,
     and on the main site it stays out of search engines.
  2. Languages: English has no prefix, Italian and Spanish live under /it and /es.
     - /it/... and /es/...  → served as they are; the choice is remembered in a cookie.
     - /en/...              → redirected to the URL without prefix.
     - anything else        → English, unless the visitor's cookie or (first visit only)
                              browser language / country says Italian or Spanish: then redirect.
     upwork.lmps.dev is always English. Search engine bots are never redirected.
*/

const ONE_YEAR = 60 * 60 * 24 * 365;

// Countries where we show Spanish when the browser language does not decide it
const SPANISH_COUNTRIES = new Set([
  "ES", "MX", "CO", "VE", "AR", "CL", "PE", "EC", "BO", "PY", "UY",
  "GT", "HN", "SV", "NI", "CR", "PA", "DO", "CU", "PR",
]);

const BOT = /bot|crawl|spider|slurp|facebookexternalhit|embedly|preview|lighthouse/i;

function isUpwork(request: NextRequest) {
  const host = (request.headers.get("x-forwarded-host") ?? request.headers.get("host") ?? "").toLowerCase();
  return host.startsWith("upwork.");
}

/* First visit: the browser's main language decides; if it is not one of ours, the country does. */
function detectLocale(request: NextRequest): Locale {
  const accept = request.headers.get("accept-language") ?? "";
  const main = accept
    .split(",")
    .map((part) => {
      const [tag, q] = part.trim().split(";q=");
      return { lang: tag.slice(0, 2).toLowerCase(), q: q ? Number(q) : 1 };
    })
    .filter((x) => x.lang && x.lang !== "*")
    .sort((a, b) => b.q - a.q)[0]?.lang;

  if (hasLocale(main)) return main;

  const country = (request.headers.get("x-vercel-ip-country") ?? "").toUpperCase();
  if (country === "IT" || country === "SM" || country === "VA") return "it";
  if (SPANISH_COUNTRIES.has(country)) return "es";
  return DEFAULT_LOCALE;
}

/* Passes the language to server components through a request header (see app/lib/lang-server.ts) */
function withLang(request: NextRequest, lang: Locale) {
  const headers = new Headers(request.headers);
  headers.set(LANG_HEADER, lang);
  return { request: { headers } };
}

function remember(response: NextResponse, lang: Locale) {
  response.cookies.set(LANG_COOKIE, lang, { path: "/", maxAge: ONE_YEAR, sameSite: "lax" });
  return response;
}

export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const upwork = isUpwork(request);

  // 1. CV
  if (pathname === "/resume.pdf") {
    if (upwork) return new NextResponse("Not found", { status: 404 });
    const response = NextResponse.next();
    response.headers.set("X-Robots-Tag", "noindex, nofollow");
    return response;
  }

  // 2. Languages
  const first = pathname.split("/")[1];
  const rest = pathname.slice(first.length + 1) || "/";

  // /en/... is never a public URL
  if (first === "en") {
    const url = request.nextUrl.clone();
    url.pathname = rest;
    return NextResponse.redirect(url);
  }

  if (first === "it" || first === "es") {
    // upwork.lmps.dev only exists in English
    if (upwork) {
      const url = request.nextUrl.clone();
      url.pathname = rest;
      return NextResponse.redirect(url);
    }
    return remember(NextResponse.next(withLang(request, first)), first);
  }

  // Unprefixed URL: English unless the visitor should see another language
  if (!upwork && !BOT.test(request.headers.get("user-agent") ?? "")) {
    const saved = request.cookies.get(LANG_COOKIE)?.value;
    const lang = hasLocale(saved) ? saved : detectLocale(request);
    if (lang !== DEFAULT_LOCALE) {
      const url = request.nextUrl.clone();
      url.pathname = pathname === "/" ? `/${lang}` : `/${lang}${pathname}`;
      return NextResponse.redirect(url);
    }
  }

  const url = request.nextUrl.clone();
  url.pathname = pathname === "/" ? "/en" : `/en${pathname}`;
  url.search = search;
  return NextResponse.rewrite(url, withLang(request, DEFAULT_LOCALE));
}

export const config = {
  // Every page, but not Next.js internals or files with an extension (images, videos, icons, sitemap.xml...).
  // /resume.pdf is listed on its own because it has an extension.
  matcher: ["/((?!_next|api|.*\\..*).*)", "/resume.pdf"],
};
