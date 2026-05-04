import type { Metadata, Viewport } from 'next';
import { Fraunces, DM_Sans, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { Reveal } from '@/components/Reveal';
import { CalInit } from '@/components/CalInit';

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dmsans',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
});

const mono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
  weight: ['400', '500'],
});

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3001';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default:
      "Répondez à 3× plus d'appels d'offres — sans mobiliser vos équipes",
    template: '%s · Vitruvio AO',
  },
  description:
    "Automatisation sur mesure de vos réponses aux marchés publics. PME du BTP et services techniques en Hauts-de-France. Premier dossier construit gratuitement. Sans engagement.",
  keywords: [
    "automatisation appels d'offres BTP",
    "réponse marchés publics PME",
    "mémoire technique automatique",
    "AO BTP Hauts-de-France Lille Nord",
    "rédaction réponse marché public",
  ],
  authors: [{ name: 'Saad EL BABIDI' }],
  creator: 'Saad EL BABIDI',
  openGraph: {
    type: 'website',
    locale: 'fr_FR',
    url: SITE_URL,
    title: "Répondez à 3× plus d'appels d'offres — sans mobiliser vos équipes",
    description:
      "Automatisation sur mesure des réponses aux marchés publics, pour les PME du BTP en Hauts-de-France. Premier dossier gratuit.",
    siteName: 'Vitruvio AO',
  },
  twitter: {
    card: 'summary_large_image',
    title: "Répondez à 3× plus d'appels d'offres",
    description:
      "Automatisation sur mesure des réponses aux marchés publics. Hauts-de-France.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: '#F5F1EA',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="fr"
      className={`${fraunces.variable} ${dmSans.variable} ${mono.variable}`}
    >
      <body className="font-sans antialiased bg-ivory text-navy">
        <CalInit />
        <Reveal />
        {children}
      </body>
    </html>
  );
}
