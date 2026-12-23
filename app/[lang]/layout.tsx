import '@/app/globals.css';
import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import { Analytics } from '@vercel/analytics/next';
import { notFound } from 'next/navigation';
import { getSiteMode } from '@/app/lib/site-mode';
import { areaOf } from '@/app/lib/site-hosts';
import { hasLocale, type Locale } from '@/app/lib/i18n';
import { getDictionary } from '@/app/lib/dictionary';
import { Ava } from '@/app/components/ava/ava';

const inter = Inter({ subsets: ['latin'], display: 'swap' });

const SITE_URL = 'https://lmps.dev';

// Icons and social images come from app/icon.png, app/apple-icon.png,
// app/opengraph-image.png and app/twitter-image.png (Next.js file conventions).
function baseMetadata(lang: Locale): Metadata {
  const t = getDictionary(lang).meta;
  const url = lang === 'en' ? SITE_URL : `${SITE_URL}/${lang}`;
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: t.title, template: '%s | Luigi Straccia' },
    description: t.description,
    authors: [{ name: 'Luigi Straccia', url: SITE_URL }],
    creator: 'Luigi Straccia',
    openGraph: {
      type: 'website',
      url,
      siteName: 'LMPS.dev',
      title: t.title,
      description: t.description,
      locale: t.ogLocale,
    },
    twitter: { card: 'summary_large_image', title: t.title, description: t.description },
  };
}

// upwork.lmps.dev is a copy of the site for Upwork links: keep it out of search engines.
export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  const base = baseMetadata(hasLocale(lang) ? lang : 'en');
  const mode = await getSiteMode();

  // data.lmps.dev and software.lmps.dev: canonical URLs point to their own host
  const area = areaOf(mode);
  if (area) {
    const origin = `https://${area}.lmps.dev`;
    return {
      ...base,
      metadataBase: new URL(origin),
      openGraph: { ...base.openGraph, url: lang === 'en' ? origin : `${origin}/${lang}` },
    };
  }

  if (mode !== 'upwork') return base;
  return {
    ...base,
    metadataBase: new URL('https://upwork.lmps.dev'),
    authors: [{ name: 'Luigi Straccia' }],
    openGraph: { ...base.openGraph, url: 'https://upwork.lmps.dev' },
    robots: { index: false, follow: false },
  };
}

export const viewport: Viewport = {
  themeColor: '#07070a',
  colorScheme: 'dark',
};

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  return (
    <html lang={lang} className="dark" data-scroll-behavior="smooth">
      <body className={`${inter.className} bg-[#07070a] antialiased text-zinc-400`}>
        {children}
        <Ava />
        <Analytics />
      </body>
    </html>
  );
}
