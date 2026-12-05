import { ContactActions, delay, PageShell, Section } from "@/app/components/site";
import { AreaDoors } from "@/app/components/area-doors";
import { getSiteMode } from "@/app/lib/site-mode";
import { WorkTabs } from "@/app/components/work-tabs";
import { getCategories, getProjects } from "@/app/work/registry";
import { HeroShowcase } from "@/app/components/hero-showcase";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary } from "@/app/lib/dictionary";
import { hasLocale, pageAlternates } from "@/app/lib/i18n";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  return { alternates: pageAlternates(lang, "/") };
}

export default async function Home({ params }: Props) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const mode = await getSiteMode();
  const t = getDictionary(lang);

  return (
    <PageShell>
      {/* 1. Hero */}
      <section className="grid min-h-[calc(100dvh-5rem)] items-center gap-14 pb-20 pt-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:pt-0">
        <div>
          <p style={delay(150)} className="enter mb-5 text-[11px] font-medium uppercase tracking-[0.28em] text-sky-300/90">
            {t.hero.kicker}
          </p>
          <h1
            style={delay(250)}
            className="enter text-[2.25rem] font-semibold leading-[1.04] tracking-tight text-white sm:text-5xl xl:text-6xl"
          >
            {t.hero.titleA}
            <span className="text-shimmer block pb-2">{t.hero.titleB}</span>
          </h1>
          <p style={delay(400)} className="enter mt-7 max-w-xl text-[15px] leading-relaxed sm:text-base">
            {t.hero.intro}
          </p>
          <div style={delay(550)} className="enter mt-10">
            <AreaDoors />
          </div>
          <a
            href="#contact"
            style={delay(650)}
            className="enter mt-5 inline-block text-sm text-zinc-400 underline-offset-4 transition-colors hover:text-white hover:underline"
          >
            {t.hero.other}
          </a>
        </div>

        <div style={delay(500)} className="enter mx-auto hidden w-full max-w-[560px] sm:block">
          <HeroShowcase />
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
            tabs={getCategories(lang)}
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

      {/* 3. About */}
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
              { label: t.about.stack, value: "TypeScript, Next.js, Python, FastAPI, Stripe, Spark, BigQuery, dbt" },
              { label: t.about.also, value: "PHP, Laravel, Inertia.js" },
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

      {/* 4. How I work with AI */}
      <Section id="ai" label={t.ai.label} title={t.ai.title} intro={t.ai.intro}>
        <div className="grid gap-4 sm:grid-cols-2">
          {t.ai.items.map((item, i) => (
            <div
              key={item.title}
              style={delay(100 + i * 100)}
              className="reveal rounded-xl border border-white/10 bg-white/[0.03] p-6"
            >
              <h3 className="text-base font-semibold text-white">{item.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-zinc-400">{item.text}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* 5. Contact */}
      <Section
        id="contact"
        label={t.contactSection.label}
        title={t.contactSection.title}
        intro={mode === "upwork" ? t.contactSection.introUpwork : t.contactSection.intro}
      >
        <div className="reveal">
          <ContactActions />
        </div>
      </Section>
    </PageShell>
  );
}
