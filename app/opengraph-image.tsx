import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = "Vitruvio AO — Automatisation des réponses aux appels d'offres";
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function OG() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          background: '#F5F1EA',
          color: '#1B2A4E',
          padding: '80px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          fontFamily: 'serif',
        }}
      >
        <div
          style={{
            fontSize: 24,
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            color: '#6E6A60',
            display: 'flex',
            alignItems: 'center',
            gap: 16,
          }}
        >
          <span style={{ width: 48, height: 2, background: '#1B2A4E', opacity: 0.4 }} />
          <span>Vitruvio AO · Hauts-de-France</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <div style={{ fontSize: 76, lineHeight: 1.05, fontWeight: 500, letterSpacing: '-0.025em', maxWidth: 1000 }}>
            Répondez à <span style={{ fontStyle: 'italic', color: '#B8721F' }}>3× plus</span> d&apos;appels d&apos;offres,
            sans mobiliser vos équipes pendant des jours.
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            fontSize: 22,
            color: '#6E6A60',
          }}
        >
          <span>Premier dossier traité gratuitement</span>
          <span style={{ fontStyle: 'italic', color: '#B8721F', fontSize: 32 }}>
            Vitruvio AO
          </span>
        </div>
      </div>
    ),
    { ...size },
  );
}
