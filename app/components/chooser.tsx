import { ArrowRight, Database, Layers } from "lucide-react";
import { ContactActions, delay, PageShell, Section } from "./site";
import { AvaInvite } from "./ava/ava-invite";
import { getDictionary } from "../lib/dictionary";
import { withLocale, type Locale } from "../lib/i18n";
import { getHost } from "../lib/site-mode";
import { areaOrigin, type Area } from "../lib/site-hosts";

/*
  Welcome page of lmps.dev: the visitor chooses an area and goes to
  data.lmps.dev or software.lmps.dev, in the same language.
  Ava can do the same by voice (show_area opens the chosen portfolio).
  Case studies stay reachable on every host.
*/

const AREAS: { id: Area; Icon: typeof Database }[] = [
  { id: "data", Icon: Database },
  { id: "software", Icon: Layers },
];

export async function Chooser({ lang }: { lang: Locale }) {
  const t = getDictionary(lang).chooser;
  const host = await getHost();

  return (
    <PageShell>
      <section className="flex min-h-[calc(100dvh-5rem)] flex-col justify-center pb-20 pt-12">
        <div className="mx-auto w-full max-w-3xl text-center">
          <p style={delay(150)} className="enter mb-5 text-[11px] font-medium uppercase tracking-[0.28em] text-sky-300/90">
            {t.kicker}
          </p>
          <h1
            style={delay(250)}
            className="enter text-[2.25rem] font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl"
          >
            {t.title}
          </h1>
          <p style={delay(400)} className="enter mx-auto mt-6 max-w-xl text-[15px] leading-relaxed sm:text-base">
            {t.intro}
          </p>
        </div>

        <div style={delay(550)} className="enter mx-auto mt-12 grid w-full max-w-4xl gap-4 sm:grid-cols-2">
          {AREAS.map(({ id, Icon }) => (
            <a
              key={id}
              href={`${areaOrigin(host, id)}${withLocale(lang, "/")}`}
              className="spotlight group flex flex-col rounded-2xl border border-white/10 bg-[#0c0c11]/80 p-6 backdrop-blur-xl transition-[border-color,box-shadow,translate] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:border-sky-400/30 hover:shadow-[0_30px_80px_-30px_rgba(56,189,248,0.35)]"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-sky-400/20 bg-sky-400/10 text-sky-300">
                <Icon className="h-5 w-5" />
              </span>
              <p className="mt-5 text-lg font-semibold text-white">{t[id].label}</p>
              <p className="mt-2 text-[14px] leading-relaxed text-zinc-400">{t[id].text}</p>
              <div className="flex-1" />
              <span className="mt-6 inline-flex items-center gap-1.5 text-[13px] font-medium text-sky-300">
                {t[id].cta}
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-x-1" />
              </span>
            </a>
          ))}
        </div>

        <div style={delay(700)} className="enter mx-auto mt-10 max-w-md text-center">
          <p className="text-sm font-medium text-white">{t.avaTitle}</p>
          <p className="mt-1.5 text-[13px] leading-relaxed text-zinc-400">{t.avaText}</p>
          <AvaInvite label={t.avaButton} />
        </div>
      </section>

      <Section id="contact" label={t.contactLabel} title={t.contactTitle}>
        <div className="reveal">
          <ContactActions />
        </div>
      </Section>
    </PageShell>
  );
}
