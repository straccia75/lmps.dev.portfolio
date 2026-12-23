import { ContactActions, delay, PageShell, Section } from "@/app/components/site";
import { AiNative } from "@/app/components/ai-native";
import { AreaDoors } from "@/app/components/area-doors";
import { getSiteMode } from "@/app/lib/site-mode";
import { areaOf } from "@/app/lib/site-hosts";
import { Chooser } from "@/app/components/chooser";
import { WorkTabs } from "@/app/components/work-tabs";
import { getCategories, getProjects } from "@/app/work/registry";
import { HeroShowcase } from "@/app/components/hero-showcase";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary } from "@/app/lib/dictionary";
import { hasLocale, pageAlternates, withLocale } from "@/app/lib/i18n";
import type { Area } from "@/app/lib/site-hosts";

type Props = { params: Promise<{ lang: string }>; searchParams: Promise<{ area?: string }> };

const asArea = (v?: string): Area | undefined => (v === "data" || v === "software" ? v : undefined);

export async function generateMetadata({ params, searchParams }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const alternates = pageAlternates(lang, "/");
  // lmps.dev/?area=data is the same page as data.lmps.dev: tell search engines which one is the original
  const area = asArea((await searchParams).area);
  if (area && (await getSiteMode()) === "main") {
    return { alternates: { ...alternates, canonical: `https://${area}.lmps.dev${withLocale(lang, "/")}` } };
  }
  return { alternates };
}

export default async function Home({ params, searchParams }: Props) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const mode = await getSiteMode();
  const t = getDictionary(lang);

  // lmps.dev: welcome page where the visitor chooses an area.
  // lmps.dev/?area=data shows the data portfolio on the same host: Ava opens it this way,
  // so the page does not reload and the conversation continues.
  const requested = asArea((await searchParams).area);
  if (mode === "main" && !requested) return <Chooser lang={lang} />;

  // data.lmps.dev and software.lmps.dev open on their area; upwork.lmps.dev keeps the general version
  const area = areaOf(mode) ?? (mode === "main" ? requested : undefined);
  const hero = area === "data" ? t.heroData : area === "software" ? t.heroSoftware : t.hero;

  return (
    <PageShell>
      {/* 1. Hero */}
      <section className="grid min-h-[calc(100dvh-5rem)] items-center gap-14 pb-20 pt-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:pt-0">
        <div>
          <p style={delay(150)} className="enter mb-5 text-[11px] font-medium uppercase tracking-[0.28em] text-sky-300/90">
            {hero.kicker}
          </p>
          <h1
            style={delay(250)}
            className="enter text-[2.25rem] font-semibold leading-[1.04] tracking-tight text-white sm:text-5xl xl:text-6xl"
          >
            {hero.titleA}
            <span className="text-shimmer block pb-2">{hero.titleB}</span>
          </h1>
          <p style={delay(400)} className="enter mt-7 max-w-xl text-[15px] leading-relaxed sm:text-base">
            {hero.intro}
          </p>
          <div style={delay(550)} className="enter mt-10">
            <AreaDoors first={area} />
          </div>
          <a
            href="#contact"
            style={delay(650)}
            className="enter mt-5 inline-block text-sm text-zinc-400 underline-offset-4 transition-colors hover:text-white hover:underline"
          >
            {hero.other}
          </a>
        </div>

        <div style={delay(500)} className="enter mx-auto hidden w-full max-w-[560px] sm:block">
          <HeroShowcase area={area} />
        </div>
      </section>

      {/* 2. Work, classified by area */}
      <Section
        id="work"
        label={t.work.label}
        title={t.work.title}
      >
        <div className="reveal">
          <WorkTabs
            tabs={getCategories(lang, area)}
            projects={getProjects(lang).map((p) => ({
              slug: p.slug,
              category: p.category,
              name: p.name,
              thumbnail: p.media?.thumbnail,
              ...p.card,
            }))}
          />
        </div>
      </Section>

      {/* 3. Highlighted: how I use generative AI */}
      <AiNative lang={lang} t={t.ai} />

      {/* 4. About */}
      <Section id="about" label={t.about.label} title={t.about.title}>
        <div className="grid gap-10 md:grid-cols-[1.3fr_0.7fr]">
          <div className="reveal space-y-4 text-[15px] leading-relaxed">
            <p>{t.about.p1}</p>
            <p>{t.about.p2}</p>
            <p>{t.about.p3}</p>
          </div>
          <dl style={delay(150)} className="reveal space-y-5 text-sm">
            {[
              { label: t.about.focus, value: t.about.focusValue },
              { label: t.about.stack, value: "TypeScript, Next.js, Python, FastAPI, Stripe, PySpark, Airflow, BigQuery, dbt" },
              { label: t.about.based, value: t.about.basedValue },
            ].map((row) => (
              <div key={row.label}>
                <dt className="text-[10px] font-semibold uppercase tracking-[0.22em] text-zinc-500">{row.label}</dt>
                <dd className="mt-1.5 text-zinc-300">{row.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      {/* 5. Contact */}
      <Section
        id="contact"
        label={t.contactSection.label}
        title={
          mode === "upwork"
            ? t.contactSection.title
            : area === "data"
              ? t.contactSection.titleData
              : t.contactSection.titleSoftware
        }
        intro={mode === "upwork" ? t.contactSection.introUpwork : t.contactSection.introJob}
      >
        <div className="reveal">
          <ContactActions />
        </div>
      </Section>
    </PageShell>
  );
}
