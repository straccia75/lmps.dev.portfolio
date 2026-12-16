import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Dictionary } from "../lib/dictionary";
import { withLocale, type Locale } from "../lib/i18n";
import { delay } from "./site";

/*
  Highlighted section: how I use generative AI (efficient + responsible).
  Text lives in dictionary.ts under `ai`. The #ai anchor is used by the header menu.
*/
export function AiNative({ lang, t }: { lang: Locale; t: Dictionary["ai"] }) {
  const groups = [
    { ...t.efficient, accent: "text-sky-300", line: "bg-sky-400/60" },
    { ...t.responsible, accent: "text-violet-300", line: "bg-violet-400/60" },
  ];

  return (
    <section id="ai" className="scroll-mt-16 border-t border-white/5 py-16 sm:py-24">
      {/* The gradient of the outer box shows through 1px of padding and draws the border */}
      <div className="rounded-3xl bg-gradient-to-br from-sky-400/60 via-white/10 to-violet-500/60 p-px shadow-[0_40px_140px_-50px_rgba(56,189,248,0.45)]">
        <div className="rounded-[calc(1.5rem-1px)] bg-[#0a0a10] bg-[radial-gradient(ellipse_at_top_left,rgba(56,189,248,0.12),transparent_55%),radial-gradient(ellipse_at_bottom_right,rgba(139,92,246,0.12),transparent_55%)] p-6 sm:p-10 lg:p-14">
          <div className="reveal">
            <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-sky-300/90">{t.label}</p>
            <h2 className="mt-4 max-w-3xl text-3xl font-semibold tracking-tight text-white sm:text-5xl">
              {t.badge}
              <span className="mt-2 block text-xl text-zinc-300 sm:text-3xl">{t.title}</span>
            </h2>
            <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-zinc-400 sm:text-base">{t.intro}</p>
          </div>

          <div className="mt-12 grid gap-12 lg:grid-cols-2 lg:gap-16">
            {groups.map((group, g) => (
              <div key={group.title}>
                <div style={delay(100 + g * 100)} className="reveal">
                  <span className={`block h-px w-12 ${group.line}`} />
                  <h3 className={`mt-4 text-lg font-semibold ${group.accent}`}>{group.title}</h3>
                </div>
                <ul className="mt-6 space-y-7">
                  {group.items.map((item, i) => (
                    <li key={item.title} style={delay(150 + i * 100)} className="reveal">
                      <h4 className="text-base font-semibold text-white">{item.title}</h4>
                      <p className="mt-2 text-[15px] leading-relaxed text-zinc-400">{item.text}</p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="reveal mt-12 flex flex-col gap-6 border-t border-white/10 pt-8 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
            <p className="max-w-3xl text-[15px] leading-relaxed text-zinc-400">{t.story}</p>
            <Link
              href={withLocale(lang, "/work/prospeak#demo-claude")}
              className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-sky-300 transition-colors hover:text-white"
            >
              {t.demo}
              <ArrowRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
