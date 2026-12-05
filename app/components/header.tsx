"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Globe } from "lucide-react";
import { useLang } from "../lib/use-lang";
import { LANG_COOKIE, LOCALES, stripLocale, withLocale, type Locale } from "../lib/i18n";

/* Fixed header: transparent at the top, glass bar once the page scrolls. */
export function Header({ showLanguages = true }: { showLanguages?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const { lang, t } = useLang();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const nav = [
    { href: "/#work", label: t.nav.work },
    { href: "/#about", label: t.nav.about },
    { href: "/#ai", label: t.nav.ai },
    { href: "/#contact", label: t.nav.contact },
  ];

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-[background-color,border-color,backdrop-filter] duration-500 ${
        scrolled
          ? "border-b border-white/[0.06] bg-[#07070a]/70 backdrop-blur-xl backdrop-saturate-150"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="enter mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-3 px-5 sm:h-20 sm:px-8 lg:px-12">
        <Link href={withLocale(lang, "/")} aria-label={t.nav.home} className="shrink-0">
          <Image
            src="/logo-mark.png"
            alt="LMPS.dev"
            width={706}
            height={316}
            priority
            className={`w-auto transition-[height] duration-500 ${scrolled ? "h-8 sm:h-9" : "h-9 sm:h-11"}`}
          />
        </Link>

        <div className="flex items-center gap-2">
          <nav className="flex items-center gap-1 rounded-full border border-white/10 bg-[#0c0c11]/70 p-1 backdrop-blur-md">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={withLocale(lang, item.href)}
                className="rounded-full px-2.5 py-1.5 text-[10px] font-medium uppercase tracking-[0.16em] text-zinc-400 transition-colors duration-300 hover:bg-white/[0.08] hover:text-white sm:px-4 sm:tracking-[0.2em]"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          {showLanguages && <LanguageSwitcher lang={lang} label={t.nav.language} />}
        </div>
      </div>
    </header>
  );
}

/*
  Small, discreet language menu. Choosing a language saves it in a cookie, so the automatic
  detection in proxy.ts never overrides a choice the visitor made. Full page load on purpose:
  the <html lang> and the server-rendered text change with it.
*/
function LanguageSwitcher({ lang, label }: { lang: Locale; label: string }) {
  const pathname = usePathname() ?? "/";

  const target = (next: Locale) => withLocale(next, stripLocale(pathname));

  const choose = (e: React.MouseEvent<HTMLAnchorElement>, next: Locale) => {
    e.preventDefault();
    e.currentTarget.closest("details")?.removeAttribute("open");
    switchLanguage(next, next === lang ? null : target(next));
  };

  return (
    <details className="group relative">
      <summary
        aria-label={label}
        className="flex cursor-pointer list-none items-center gap-1 rounded-full px-2 py-1.5 text-[10px] font-medium uppercase tracking-[0.16em] text-zinc-500 transition-colors duration-300 hover:text-white [&::-webkit-details-marker]:hidden"
      >
        <Globe className="h-3.5 w-3.5" />
        {lang}
      </summary>
      <ul className="absolute right-0 mt-2 min-w-[7.5rem] overflow-hidden rounded-xl border border-white/10 bg-[#0c0c11]/95 py-1 shadow-xl backdrop-blur-md">
        {LOCALES.map((l) => (
          <li key={l}>
            <a
              href={target(l)}
              hrefLang={l}
              lang={l}
              onClick={(e) => choose(e, l)}
              className={`block px-4 py-2 text-xs transition-colors duration-300 hover:bg-white/[0.06] hover:text-white ${
                l === lang ? "text-sky-300" : "text-zinc-400"
              }`}
            >
              {LANGUAGE_NAMES[l]}
            </a>
          </li>
        ))}
      </ul>
    </details>
  );
}

const LANGUAGE_NAMES: Record<Locale, string> = {
  en: "English",
  it: "Italiano",
  es: "Español",
};

/* Saves the choice, then loads the page in the new language (keeping ?area= and #section) */
function switchLanguage(next: Locale, path: string | null) {
  document.cookie = `${LANG_COOKIE}=${next}; path=/; max-age=${60 * 60 * 24 * 365}; samesite=lax`;
  if (path) window.location.href = `${path}${window.location.search}${window.location.hash}`;
}
