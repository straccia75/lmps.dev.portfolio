import type { CaseStudy, Category } from "./types";
import type { Locale } from "../lib/i18n";
import { getDictionary } from "../lib/dictionary";
import { prospeak } from "./prospeak/content";
import { prospeakIt } from "./prospeak/content.it";
import { prospeakEs } from "./prospeak/content.es";
import { aviationPipeline } from "./aviation-pipeline/content";
import { aviationPipelineIt } from "./aviation-pipeline/content.it";
import { aviationPipelineEs } from "./aviation-pipeline/content.es";

const CATEGORY_IDS: Category[] = ["software", "data"];

export function getCategories(lang: Locale): { id: Category; label: string; short: string; empty: string }[] {
  const t = getDictionary(lang).categories;
  return CATEGORY_IDS.map((id) => ({ id, ...t[id] }));
}

/* Order here is the order on the site. Every language lists the same projects in the same order. */
const PROJECTS_BY_LANG: Record<Locale, CaseStudy[]> = {
  en: [prospeak, aviationPipeline],
  it: [prospeakIt, aviationPipelineIt],
  es: [prospeakEs, aviationPipelineEs],
};

/* English list: slugs and categories are the same in every language (sitemap, static params). */
export const PROJECTS = PROJECTS_BY_LANG.en;

export function getProjects(lang: Locale): CaseStudy[] {
  return PROJECTS_BY_LANG[lang];
}

export function getProject(slug: string, lang: Locale): CaseStudy | undefined {
  return PROJECTS_BY_LANG[lang].find((p) => p.slug === slug);
}

export function categoryLabel(id: Category, lang: Locale) {
  return getDictionary(lang).categories[id]?.label ?? id;
}
