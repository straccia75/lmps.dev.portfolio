import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageShell } from "@/app/components/site";
import { CaseStudyView } from "@/app/components/case-study";
import { getProject } from "@/app/work/registry";
import { hasLocale, pageAlternates } from "@/app/lib/i18n";
import { getDictionary } from "@/app/lib/dictionary";

const SLUG = "aviation-pipeline";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  const study = hasLocale(lang) ? getProject(SLUG, lang) : undefined;
  if (!study || !hasLocale(lang)) return {};
  const alternates = pageAlternates(lang, `/work/${SLUG}`);
  const title = `${study.name} · ${getDictionary(lang).caseStudy.caseStudy}`;
  return {
    title,
    description: study.tagline,
    alternates,
    openGraph: {
      title: `${title} | Luigi Straccia`,
      description: study.tagline,
      url: alternates.canonical,
    },
  };
}

export default async function CaseStudyPage({ params }: Props) {
  const { lang } = await params;
  const study = hasLocale(lang) ? getProject(SLUG, lang) : undefined;
  if (!study || !hasLocale(lang)) notFound();

  return (
    <PageShell>
      <CaseStudyView study={study} lang={lang} />
    </PageShell>
  );
}
