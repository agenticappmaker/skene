import './globals.css';
import type { Metadata } from 'next';
import { Cinzel, Cormorant_Garamond, Inter } from 'next/font/google';

const cinzel = Cinzel({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
});
const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  variable: '--font-serif',
  display: 'swap',
  weight: ['300', '400', '500', '600', '700'],
  style: ['normal', 'italic'],
});
const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://skene.show';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'SKḖNĒ — Greek tragedy & comedy, staged for our age',
    template: '%s · SKḖNĒ',
  },
  description:
    'SKḖNĒ stages adaptations of Sophocles, Euripides, Aristophanes and the Greek dramatists ' +
    'for modern audiences. Learn the plays, see the next show, fall in love with the Greeks.',
  keywords: [
    'Greek tragedy',
    'Greek comedy',
    'Sophocles',
    'Euripides',
    'Aristophanes',
    'Aeschylus',
    'amphitheater',
    'classical theater',
    'Antigone',
    'Oedipus Rex',
    'Medea',
    'Lysistrata',
  ],
  alternates: { canonical: siteUrl },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteUrl,
    siteName: 'SKḖNĒ',
    title: 'SKḖNĒ — Greek tragedy & comedy, staged for our age',
    description:
      'Adaptations of the Greek dramatists — Sophocles, Euripides, Aristophanes, Aeschylus — ' +
      'performed under marble and starlight. Subscribe for the next season.',
    images: [{ url: '/og.svg', width: 1200, height: 630, alt: 'SKḖNĒ — Greek tragedy & comedy' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SKḖNĒ — Greek tragedy & comedy, staged for our age',
    description:
      'Adaptations of Sophocles, Euripides, Aristophanes for modern audiences.',
    images: ['/og.svg'],
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large' } },
  icons: {
    icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }],
    apple: '/apple-touch-icon.png',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cinzel.variable} ${cormorant.variable} ${inter.variable}`}>
      <body className="min-h-screen font-sans text-ink antialiased">{children}</body>
    </html>
  );
}
