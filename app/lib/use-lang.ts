"use client";

import { usePathname } from "next/navigation";
import { getDictionary } from "./dictionary";
import { localeFromPath } from "./i18n";

/* Language of the current page in client components, read from the URL (/it/..., /es/..., or English). */
export function useLang() {
  const lang = localeFromPath(usePathname() ?? "/");
  return { lang, t: getDictionary(lang) };
}
