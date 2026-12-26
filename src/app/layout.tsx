import type { Metadata, Viewport } from 'next';
import { Bagel_Fat_One, Onest } from 'next/font/google';
import { SITE } from '@/data/site';
import './globals.css';

const display = Bagel_Fat_One({ variable: '--font-display', subsets: ['latin'], weight: '400' });
const text = Onest({ variable: '--font-text', subsets: ['latin'] });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: `${SITE.name}: free Android games`, template: `%s | ${SITE.name}` },
  description: `${SITE.name} makes free Android games that start fast, run on modest phones and need no account.`,
  openGraph: { title: SITE.name, description: 'Free Android games that run on modest phones.', url: '/', siteName: SITE.name, images: ['/logo-640.webp'], locale: 'en_US', type: 'website' },
  icons: { icon: '/logo-128.webp', apple: '/logo-128.webp' },
};

export const viewport: Viewport = { themeColor: '#000000' };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${display.variable} ${text.variable}`}>{children}</body>
    </html>
  );
}
