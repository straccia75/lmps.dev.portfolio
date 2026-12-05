import type { MetadataRoute } from "next";
import { PROJECTS } from "./work/registry";
import { LOCALES, SITE_URL, withLocale } from "./lib/i18n";

/* Every page in every language, each one listing its translations (hreflang). */
function entry(path: string, priority: number): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(LOCALES.map((l) => [l, `${SITE_URL}${withLocale(l, path)}`]));
  return LOCALES.map((l) => ({
    url: `${SITE_URL}${withLocale(l, path)}`,
    changeFrequency: "monthly" as const,
    priority,
    alternates: { languages },
  }));
}

export default function sitemap(): MetadataRoute.Sitemap {
  return [...entry("/", 1), ...PROJECTS.flatMap((p) => entry(`/work/${p.slug}`, 0.8))];
}
