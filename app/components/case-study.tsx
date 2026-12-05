import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { ContactActions, delay, Section, Tag } from "./site";
import { CaseStudyNav } from "./case-study-nav";
import { DIAGRAMS } from "./diagrams";
import { categoryLabel } from "../work/registry";
import type { CaseStudy, Media, System } from "../work/types";
import { getDictionary } from "../lib/dictionary";
import { withLocale, type Locale } from "../lib/i18n";

/* Reusable case-study layout. Every project page renders this with its own content. */
export function CaseStudyView({ study, lang }: { study: CaseStudy; lang: Locale }) {
  const t = getDictionary(lang).caseStudy;
  const category = categoryLabel(study.category, lang);
  const numbered = new Map(study.groups.flatMap((g) => g.systems).map((s, i) => [s.id, i + 1]));
  const backHref = withLocale(lang, `/?area=${study.category}#work`);
  const hasMedia = Boolean(study.media?.video || study.media?.videos?.length || study.media?.screenshots?.length);

  const Diagram = study.architecture.diagram ? DIAGRAMS[study.architecture.diagram] : null;

  // Numbered sections. Without a flow section the numbering starts at Architecture.
  const numberedSections = [
    ...(study.flow ? [{ id: "flow", title: study.flow.title }] : []),
    { id: "architecture", title: study.architecture.title },
    { id: "systems", title: t.built },
    { id: "decisions", title: t.tradeoffs },
  ].map((s, i) => ({ ...s, number: String(i + 1).padStart(2, "0") }));
  const num = (id: string) => numberedSections.find((s) => s.id === id)?.number ?? "";

  const sections = [
    ...(hasMedia ? [{ id: "in-action", number: "", title: t.seeIt }] : []),
    ...(study.media?.videos ?? []).map((v) => ({ id: v.id, number: "", title: v.title })),
    ...numberedSections,
  ];

  return (
    <>
      {/* Overview */}
      <section className="pb-16 pt-12 sm:pt-16">
        <Link
          href={backHref}
          style={delay(100)}
          className="enter mb-10 inline-flex items-center gap-2 text-xs text-zinc-500 transition hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          {category}
        </Link>

        <p style={delay(150)} className="enter mb-3 text-[10px] font-semibold uppercase tracking-[0.26em] text-sky-300/90">
          {t.caseStudy} · {category}
        </p>
        <h1 style={delay(250)} className="enter text-shimmer pb-1 text-4xl font-semibold tracking-tight sm:text-6xl">
          {study.name}
        </h1>
        <p style={delay(350)} className="enter mt-3 max-w-2xl text-lg text-zinc-300">
          {study.tagline}
        </p>
        {study.card.skills && study.card.skills.length > 0 && (
          <div style={delay(400)} className="enter mt-5 flex flex-wrap gap-2">
            {study.card.skills.map((s) => (
              <span
                key={s}
                className="rounded-full border border-sky-400/30 bg-sky-400/10 px-3 py-1 text-xs font-medium text-sky-200"
              >
                {s}
              </span>
            ))}
          </div>
        )}
        <p style={delay(450)} className="enter mt-6 max-w-3xl text-[15px] leading-relaxed">
          {study.summary}
        </p>
        {study.links && study.links.length > 0 && (
          <div style={delay(500)} className="enter mt-6 flex flex-wrap gap-3">
            {study.links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.03] px-4 py-2 text-sm text-zinc-200 transition-colors duration-300 hover:border-white/30 hover:text-white"
              >
                {l.label}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            ))}
          </div>
        )}

        {/* Diagram first: for a pipeline the architecture is the quickest summary */}
        {Diagram && (
          <div style={delay(550)} className="enter mt-12">
            <Diagram />
          </div>
        )}

        <dl
          style={delay(550)}
          className="enter mt-10 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/5 sm:grid-cols-3"
        >
          {study.meta.map((m) => (
            <div key={m.label} className="bg-[#0c0c11] p-5">
              <dt className="text-[10px] font-semibold uppercase tracking-[0.22em] text-zinc-500">{m.label}</dt>
              <dd className="mt-2 text-sm leading-relaxed text-zinc-200">{m.value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {study.facts.map((f, i) => (
            <div
              key={f.label}
              style={delay(650 + i * 80)}
              className="enter spotlight rounded-2xl border border-white/10 bg-white/[0.03] p-4"
            >
              <div className="font-mono text-2xl font-semibold tracking-tight text-white">{f.value}</div>
              <div className="mt-1 text-[11px] leading-snug text-zinc-500">{f.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Contents: jump to any section or system */}
      <Section id="contents" label={t.contents} title={t.contentsTitle}>
        <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
          <nav aria-label={t.sections} className="reveal">
            <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-zinc-500">{t.sections}</p>
            <ol className="divide-y divide-white/5 overflow-hidden rounded-2xl border border-white/10 bg-[#0c0c11]/80">
              {sections.map((s) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    className="flex items-baseline gap-4 p-4 text-sm text-zinc-300 transition-colors duration-300 hover:bg-white/[0.03] hover:text-white"
                  >
                    <span className="w-5 shrink-0 font-mono text-xs text-sky-300/80">{s.number || "▶"}</span>
                    <span>{s.title}</span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <nav aria-label={t.systems} style={delay(120)} className="reveal">
            <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-zinc-500">{t.systems}</p>
            <div className="grid gap-3 sm:grid-cols-2">
              {study.groups.map((g) => (
                <div key={g.name} className="rounded-2xl border border-white/10 bg-[#0c0c11]/80 p-4">
                  <p className="mb-2 text-xs font-medium text-white">{g.name}</p>
                  <ul className="space-y-0.5">
                    {g.systems.map((s) => (
                      <li key={s.id}>
                        <a
                          href={`#${s.id}`}
                          className="-mx-2 flex items-baseline gap-3 rounded-lg px-2 py-1.5 text-[13px] leading-snug text-zinc-400 transition-colors duration-300 hover:bg-white/[0.04] hover:text-white"
                        >
                          <span className="font-mono text-[11px] text-sky-300/70">
                            {String(numbered.get(s.id) ?? 0).padStart(2, "0")}
                          </span>
                          <span>{s.title}</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </nav>
        </div>
      </Section>

      {/* Product in action: demo video and screenshots (only if the project has them) */}
      {hasMedia && study.media && (
        <Section id="in-action" label={t.inAction} title={t.seeIt}>
          <div className="space-y-6">
            {study.media.video && (
              <figure className="reveal">
                <div className="overflow-hidden rounded-2xl border border-white/10 bg-black shadow-[0_30px_80px_-30px_rgba(56,189,248,0.25)]">
                  <video
                    controls
                    playsInline
                    preload="metadata"
                    poster={study.media.video.poster}
                    width={study.media.video.width}
                    height={study.media.video.height}
                    aria-label={study.media.video.alt}
                    className="block h-auto w-full"
                  >
                    <source src={study.media.video.src} type="video/mp4" />
                  </video>
                </div>
                {study.media.video.caption && (
                  <figcaption className="mt-3 max-w-3xl text-[13px] leading-relaxed text-zinc-500">
                    {study.media.video.caption}
                  </figcaption>
                )}
              </figure>
            )}

            {study.media.videos?.map((v) => (
              <figure key={v.id} id={v.id} className="reveal scroll-mt-24 pt-6">
                <h3 className="mb-4 text-base font-medium text-white">{v.title}</h3>
                <div className="overflow-hidden rounded-2xl border border-sky-400/20 bg-black shadow-[0_30px_80px_-30px_rgba(56,189,248,0.25)]">
                  <video
                    controls
                    playsInline
                    preload="metadata"
                    poster={v.poster}
                    width={v.width}
                    height={v.height}
                    aria-label={v.alt}
                    className="block h-auto w-full"
                  >
                    <source src={v.src} type="video/mp4" />
                  </video>
                </div>
                {v.caption && (
                  <figcaption className="mt-3 max-w-3xl text-[13px] leading-relaxed text-zinc-500">{v.caption}</figcaption>
                )}
              </figure>
            ))}

            {study.media.screenshots && study.media.screenshots.length > 0 && (
              <div className="grid gap-6 md:grid-cols-2">
                {study.media.screenshots.map((shot, i) => (
                  <Screenshot key={shot.src} shot={shot} featured={i === 0} index={i} />
                ))}
              </div>
            )}
          </div>
        </Section>
      )}

      {/* Flow (optional) */}
      {study.flow && (
      <Section id="flow" label={`${num("flow")} · ${t.flow}`} title={study.flow.title} intro={study.flow.intro}>
        <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {study.flow.steps.map((j, i) => (
            <li
              key={j.step}
              style={delay((i % 4) * 90)}
              className="reveal spotlight group relative rounded-2xl border border-white/10 bg-[#0c0c11]/80 p-5 transition-[border-color,translate] duration-500 hover:-translate-y-1 hover:border-sky-400/30"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-sky-300/80">{String(i + 1).padStart(2, "0")}</span>
                <span className="rounded-full border border-white/10 px-2 py-0.5 text-[9px] uppercase tracking-wider text-zinc-500">
                  {j.actor}
                </span>
              </div>
              <p className="mt-3 text-sm font-medium text-white">{j.step}</p>
              <p className="mt-1 text-[13px] leading-relaxed text-zinc-500">{j.detail}</p>
            </li>
          ))}
        </ol>
      </Section>
      )}

      {/* Architecture */}
      <Section id="architecture" label={`${num("architecture")} · ${t.architecture}`} title={study.architecture.title}>
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="reveal space-y-4 text-[15px] leading-relaxed">
            {study.architecture.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <div style={delay(150)} className="reveal space-y-4">
            {study.architecture.stack.map((s) => (
              <div key={s.group}>
                <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-zinc-500">{s.group}</p>
                <div className="flex flex-wrap gap-1.5">
                  {s.items.map((i) => (
                    <Tag key={i}>{i}</Tag>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Systems */}
      <Section
        id="systems"
        label={`${num("systems")} · ${t.systems}`}
        title={t.built}
        intro={study.systemsIntro ?? t.groupedDefault}
      >
        <div className="space-y-12">
          {study.groups.map((g) => (
            <div key={g.name}>
              <div className="reveal mb-4 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <h3 className="text-base font-medium text-white">{g.name}</h3>
                <p className="text-xs text-zinc-500">{g.description}</p>
              </div>
              <div
                style={delay(100)}
                className="reveal divide-y divide-white/5 overflow-hidden rounded-2xl border border-white/10 bg-[#0c0c11]/80"
              >
                {g.systems.map((s) => (
                  <SystemRow key={s.id} system={s} index={numbered.get(s.id) ?? 0} watchDemo={t.watchDemo} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Decisions */}
      <Section id="decisions" label={`${num("decisions")} · ${t.decisions}`} title={t.tradeoffs}>
        <div className="divide-y divide-white/5 overflow-hidden rounded-2xl border border-white/10 bg-[#0c0c11]/80">
          {study.decisions.map((d) => (
            <div key={d.choice} className="reveal grid gap-1 p-5 sm:grid-cols-[0.9fr_1.1fr] sm:gap-8">
              <p className="text-sm font-medium text-white">{d.choice}</p>
              <p className="text-sm leading-relaxed text-zinc-400">{d.why}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* CTA */}
      <Section label={t.workWithMe} title={study.cta.title} intro={study.cta.text}>
        <div className="reveal">
          <ContactActions withLinkedIn={false} />
        </div>
      </Section>

      <CaseStudyNav indexId="contents" />
    </>
  );
}

function SystemRow({ system, index, watchDemo }: { system: System; index: number; watchDemo: string }) {
  return (
    <details id={system.id} className="group scroll-mt-24">
      <summary className="flex cursor-pointer list-none items-start gap-4 p-5 transition-colors duration-300 hover:bg-white/[0.03] [&::-webkit-details-marker]:hidden">
        <span className="mt-0.5 font-mono text-xs text-sky-300/80">{String(index).padStart(2, "0")}</span>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-medium text-white">{system.title}</p>
          <p className="mt-1 text-[13px] leading-relaxed text-zinc-500">{system.intro}</p>
        </div>
        <span className="mt-0.5 text-lg leading-none text-zinc-500 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-open:rotate-45 group-open:text-sky-300">
          +
        </span>
      </summary>
      {system.video && (
        <figure className="px-5 pb-6 sm:pl-[3.25rem]">
          <div className="overflow-hidden rounded-xl border border-white/10 bg-black">
            <video
              controls
              playsInline
              preload="none"
              poster={system.video.poster}
              width={system.video.width}
              height={system.video.height}
              aria-label={system.video.alt}
              className="block h-auto w-full"
            >
              <source src={system.video.src} type="video/mp4" />
            </video>
          </div>
          {system.video.caption && (
            <figcaption className="mt-3 text-[13px] leading-relaxed text-zinc-500">{system.video.caption}</figcaption>
          )}
        </figure>
      )}
      {system.demo && (
        <div className="px-5 pb-4 pl-[3.25rem]">
          <a
            href={`#${system.demo}`}
            className="inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-400/10 px-3 py-1.5 text-xs font-medium text-sky-200 transition-colors duration-300 hover:bg-sky-400/20"
          >
            ▶ {watchDemo}
          </a>
        </div>
      )}
      <ul className="space-y-2.5 px-5 pb-6 pl-[3.25rem]">
        {system.points.map((p) => (
          <li key={p} className="flex gap-3 text-[14px] leading-relaxed text-zinc-300">
            <span className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-sky-400/70" />
            <span>{p}</span>
          </li>
        ))}
      </ul>
    </details>
  );
}

/* Screenshot with caption. Click opens the full-size image in a new tab. */
function Screenshot({ shot, featured, index }: { shot: Media; featured: boolean; index: number }) {
  return (
    <figure style={delay((index % 2) * 120)} className={`reveal ${featured ? "md:col-span-2" : ""}`}>
      <a
        href={shot.src}
        target="_blank"
        rel="noopener noreferrer"
        className="group block overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] transition-[border-color] duration-500 hover:border-sky-400/30"
      >
        <Image
          src={shot.src}
          alt={shot.alt}
          width={shot.width}
          height={shot.height}
          sizes={featured ? "(min-width: 1280px) 1200px, 100vw" : "(min-width: 768px) 50vw, 100vw"}
          className="h-auto w-full transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.01]"
        />
      </a>
      {shot.caption && (
        <figcaption className="mt-3 text-[13px] leading-relaxed text-zinc-500">{shot.caption}</figcaption>
      )}
    </figure>
  );
}
