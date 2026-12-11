import {
  Bricolage_Grotesque,
  IBM_Plex_Mono,
  IBM_Plex_Sans,
  Noto_Sans_Devanagari,
  Noto_Sans_Tamil,
} from 'next/font/google';
import { SITE_URL } from '@/lib/constants';
import { LANGUAGES, getDictionary, getLocale, localePath } from '@/lib/i18n';
import '../globals.css';

const display = Bricolage_Grotesque({
  subsets: ['latin'],
  axes: ['opsz'],
  variable: '--font-display-latin',
});

const body = IBM_Plex_Sans({
  weight: ['400', '500', '600'],
  subsets: ['latin'],
  variable: '--font-body-latin',
});

const mono = IBM_Plex_Mono({
  weight: ['400', '500'],
  subsets: ['latin'],
  variable: '--font-mono-latin',
});

const tamil = Noto_Sans_Tamil({
  subsets: ['tamil'],
  variable: '--font-tamil',
  preload: false,
});

const devanagari = Noto_Sans_Devanagari({
  subsets: ['devanagari'],
  variable: '--font-devanagari',
  preload: false,
});

export const dynamicParams = false;

export function generateStaticParams() {
  return LANGUAGES.map(({ locale }) => ({ lang: locale === 'en' ? [] : [locale] }));
}

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const locale = getLocale(lang);
  const { meta } = getDictionary(locale);

  return {
    metadataBase: new URL(SITE_URL),
    title: meta.title,
    description: meta.description,
    alternates: {
      canonical: localePath(locale),
      languages: {
        ...Object.fromEntries(LANGUAGES.map((language) => [language.locale, language.path])),
        'x-default': '/',
      },
    },
    openGraph: {
      type: 'website',
      url: localePath(locale),
      locale: meta.ogLocale,
      title: meta.ogTitle,
      description: meta.ogDescription,
    },
  };
}

export const viewport = {
  themeColor: '#1f3a5f',
  viewportFit: 'cover',
};

async function RootLayout({ children, params }) {
  const { lang } = await params;
  const locale = getLocale(lang);

  return (
    <html
      lang={locale}
      className={`${display.variable} ${body.variable} ${mono.variable} ${tamil.variable} ${devanagari.variable}`}
      data-scroll-behavior="smooth"
    >
      <body>{children}</body>
    </html>
  );
}

export default RootLayout;
