import type { Metadata, Viewport } from 'next';
import { Inter, Instrument_Serif } from 'next/font/google';
import './globals.css';
import { CustomCursor } from '@/components/CustomCursor';
import { Nav } from '@/components/Nav';
import { GSAPProvider } from '@/components/GSAPProvider';
import { SectionIndicator } from '@/components/SectionIndicator';
import { Analytics } from '@vercel/analytics/react';

// TODO: activer après déploiement Vercel
// import { SpeedInsights } from '@vercel/speed-insights/next';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
  weight: ['300', '400', '500', '600', '700'],
});

const serif = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-serif',
  display: 'swap',
});

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3001';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Vitruvio AO — Répondez à 3× plus d'appels d'offres",
    template: '%s · Vitruvio AO',
  },
  description:
    "Automatisation des réponses aux appels d'offres publics pour les PME du BTP et services techniques en Hauts-de-France. Premier dossier traité gratuitement. Livré en 48 à 72 heures. Vous ne payez que si vous gardez le système.",
  keywords: [
    'Vitruvio AO',
    "automatisation appels d'offres BTP",
    'réponse marchés publics PME',
    'mémoire technique automatique',
    'AO BTP Hauts-de-France Lille Nord',
    'rédaction réponse marché public',
    "automatisation IA BTP",
  ],
  authors: [{ name: 'Saad EL BABIDI', url: 'https://www.linkedin.com/in/saad-el-babidi/' }],
  creator: 'Saad EL BABIDI',
  publisher: 'Vitruvio AO',
  openGraph: {
    type: 'website',
    locale: 'fr_FR',
    url: SITE_URL,
    title: "Vitruvio AO — Répondez à 3× plus d'appels d'offres",
    description:
      "Automatisation des réponses aux marchés publics pour les PME du BTP. Premier dossier gratuit, livré en 48-72h.",
    siteName: 'Vitruvio AO',
  },
  twitter: {
    card: 'summary_large_image',
    title: "Vitruvio AO — Répondez à 3× plus d'appels d'offres",
    description:
      'Automatisation des réponses aux marchés publics pour les PME du BTP. Premier dossier gratuit.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: '#FAFAF7',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // TODO: activer JSON-LD LocalBusiness une fois adresse / SIREN définitifs
  // const localBusinessJsonLd = {
  //   '@context': 'https://schema.org',
  //   '@type': 'LocalBusiness',
  //   name: 'Automatisation IA Lille',
  //   address: { '@type': 'PostalAddress', addressLocality: 'Lille', addressCountry: 'FR' },
  // };

  return (
    <html lang="fr" className={`${inter.variable} ${serif.variable}`}>
      <body className="font-sans antialiased grain">
        <GSAPProvider>
          <CustomCursor />
          <Nav />
          <SectionIndicator />
          <main>{children}</main>
        </GSAPProvider>

        {/* Vercel Analytics — actif. Custom events via lib/track.ts */}
        <Analytics />

        {/* TODO: activer après déploiement Vercel
        <SpeedInsights />
        */}
      </body>
    </html>
  );
}
