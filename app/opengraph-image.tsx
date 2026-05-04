import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = "Vitruvio AO — Automatisation des réponses aux appels d'offres";
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: 80,
          background: '#FAFAF7',
          backgroundImage:
            'radial-gradient(120% 80% at 90% 10%, rgba(67, 56, 202, 0.10) 0%, transparent 60%)',
          color: '#0A0A0A',
          fontFamily: 'sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 14,
            fontSize: 22,
            color: '#525252',
            letterSpacing: 3,
            textTransform: 'uppercase',
          }}
        >
          <div
            style={{
              width: 36,
              height: 36,
              borderRadius: 999,
              background: '#0A0A0A',
              color: '#FAFAF7',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 18,
              fontStyle: 'italic',
              letterSpacing: 0,
            }}
          >
            V
          </div>
          Vitruvio AO · Automatisation IA · Hauts-de-France
        </div>

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 30,
            maxWidth: 1000,
          }}
        >
          <div
            style={{
              fontSize: 88,
              fontWeight: 500,
              lineHeight: 1.05,
              letterSpacing: -2,
              display: 'flex',
              flexWrap: 'wrap',
            }}
          >
            <span>Répondez à 3× plus d&apos;appels&nbsp;</span>
            <span style={{ fontStyle: 'italic', color: '#4338CA' }}>
              d&apos;offres.
            </span>
          </div>
          <div
            style={{
              fontSize: 28,
              color: '#525252',
              maxWidth: 900,
              lineHeight: 1.4,
            }}
          >
            Premier dossier gratuit · livré en 48-72h · PME du BTP
            Hauts-de-France.
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            fontSize: 22,
            color: '#525252',
          }}
        >
          <div style={{ color: '#0A0A0A', fontWeight: 500 }}>Vitruvio AO</div>
          <div>Diagnostic gratuit · 15 min</div>
        </div>
      </div>
    ),
    { ...size },
  );
}
