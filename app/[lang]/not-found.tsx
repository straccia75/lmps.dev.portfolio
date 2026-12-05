import { ArrowLeft } from "lucide-react";
import { PageShell, PrimaryButton } from "@/app/components/site";
import { getLang } from "@/app/lib/lang-server";
import { getDictionary } from "@/app/lib/dictionary";
import { withLocale } from "@/app/lib/i18n";

export default async function NotFound() {
  const lang = await getLang();
  const t = getDictionary(lang).notFound;
  return (
    <PageShell>
      <section className="flex min-h-[calc(100dvh-12rem)] flex-col items-start justify-center py-20">
        <p className="enter mb-4 font-mono text-xs text-sky-300/90">404</p>
        <h1 className="enter text-4xl font-semibold tracking-tight text-white sm:text-5xl">{t.title}</h1>
        <p className="enter mt-4 max-w-md text-[15px] leading-relaxed">
          {t.text}
        </p>
        <div className="enter mt-8">
          <PrimaryButton href={withLocale(lang, "/")}>
            <ArrowLeft className="h-4 w-4" />
            {t.back}
          </PrimaryButton>
        </div>
      </section>
    </PageShell>
  );
}
