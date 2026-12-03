import { Bricolage_Grotesque, IBM_Plex_Mono, IBM_Plex_Sans, Noto_Sans_Tamil } from 'next/font/google';
import './globals.css';

const display = Bricolage_Grotesque({
  subsets: ['latin'],
  axes: ['opsz'],
  variable: '--font-display',
});

const body = IBM_Plex_Sans({
  weight: ['400', '500', '600'],
  subsets: ['latin'],
  variable: '--font-body',
});

const mono = IBM_Plex_Mono({
  weight: ['400', '500'],
  subsets: ['latin'],
  variable: '--font-mono',
});

const tamil = Noto_Sans_Tamil({
  weight: ['500', '600'],
  subsets: ['tamil'],
  variable: '--font-tamil',
  preload: false,
});

const description =
  'S. Kavitha Tex is a pure cotton gamcha towel manufacturer in Tiruchengode, Tamil Nadu. Standard and Thalapathy border towels, white or dyed, woven, dyed and packed in-house — supplied to dealers and retailers.';

export const metadata = {
  title: 'S. Kavitha Tex — Pure Cotton Gamcha Towel Manufacturer, Tiruchengode',
  description,
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    title: 'S. Kavitha Tex — Pure Cotton Gamcha Towel Manufacturer',
    description:
      'Standard and Thalapathy border pure cotton gamcha towels, white or dyed. Woven, dyed and packed in-house in Tiruchengode, Tamil Nadu. Supplied to dealers and retailers.',
  },
};

export const viewport = {
  themeColor: '#1f3a5f',
  viewportFit: 'cover',
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} ${mono.variable} ${tamil.variable}`}
      data-scroll-behavior="smooth"
    >
      <body>{children}</body>
    </html>
  );
}
