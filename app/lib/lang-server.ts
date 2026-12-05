import { headers } from "next/headers";
import { DEFAULT_LOCALE, hasLocale, LANG_HEADER, type Locale } from "./i18n";

/*
  Language of the current request in server components that do not receive the [lang] param
  (footer, contact buttons, not-found). proxy.ts sets the header on every page request.
*/
export async function getLang(): Promise<Locale> {
  const value = (await headers()).get(LANG_HEADER);
  return hasLocale(value) ? value : DEFAULT_LOCALE;
}
