import { BookCalButton } from '@/components/BookCalButton';

export function Hero() {
  return (
    <section className="relative pt-28 md:pt-36 lg:pt-44 pb-20 md:pb-28 lg:pb-32 overflow-hidden">
      {/* Subtle dot grid — papier vergé */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none opacity-[0.04]"
        style={{
          backgroundImage:
            'radial-gradient(circle, #1B2A4E 0.6px, transparent 0.6px)',
          backgroundSize: '28px 28px',
        }}
      />

      {/* Top bar — wordmark + localisation, sobre */}
      <header className="absolute top-0 left-0 right-0 z-20 px-6 lg:px-10 py-6 md:py-8 flex items-center justify-between">
        <span className="font-serif italic text-xl md:text-2xl tracking-tight">
          Vitruvio <span className="text-ochre not-italic font-sans text-base align-middle">AO</span>
        </span>
        <span className="hidden md:inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.22em] uppercase text-muted">
          <span className="inline-block w-2 h-2 bg-ochre" />
          Hauts-de-France
        </span>
      </header>

      <div className="container relative z-10">
        <div className="max-w-5xl">
          <p className="reveal font-mono text-[11px] md:text-xs tracking-[0.22em] uppercase text-muted mb-7 md:mb-10 inline-flex items-center gap-3">
            <span className="inline-block w-6 h-px bg-navy/40" />
            Automatisation des réponses aux marchés publics
          </p>

          <h1 className="reveal font-serif font-medium tracking-tight text-balance leading-[0.98]"
              style={{ fontSize: 'clamp(2.75rem, 7vw, 6rem)' }}>
            Répondez à{' '}
            <span className="font-serif italic text-ochre">3× plus</span>{' '}
            d&apos;appels d&apos;offres,
            <br className="hidden sm:inline" />
            sans mobiliser vos équipes pendant des jours.
          </h1>

          <p className="reveal mt-8 md:mt-10 max-w-[58ch] text-base md:text-lg lg:text-xl text-navy/75 leading-relaxed text-pretty">
            Je construis sur mesure, à partir de vos références et de votre
            savoir-faire, un système qui rédige automatiquement la première
            version de vos mémoires techniques. Vos équipes ne changent pas
            d&apos;outil. Le premier dossier est traité ensemble{' '}
            <span className="font-serif italic text-ochre">gratuitement</span>.
          </p>

          <div className="reveal mt-10 md:mt-12 flex flex-wrap items-center gap-4 md:gap-6">
            <BookCalButton variant="primary">
              Prendre 15 minutes pour en discuter
            </BookCalButton>

            <span className="font-mono text-[11px] tracking-[0.18em] uppercase text-muted">
              Sans engagement · 15 min en visio
            </span>
          </div>

          {/* Réassurance — 4 micro-points en JBMono */}
          <ul className="reveal mt-14 md:mt-20 grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-4 max-w-3xl border-t border-line pt-7">
            {[
              'PME du BTP & services techniques',
              'Hauts-de-France · Lille / Nord / 62',
              'Premier AO traité gratuitement',
              "Données chiffrées · hébergement Paris",
            ].map((item) => (
              <li
                key={item}
                className="font-mono text-[11px] md:text-xs tracking-[0.05em] text-muted leading-relaxed flex items-start gap-2.5"
              >
                <span className="mt-1.5 inline-block w-1.5 h-1.5 bg-ochre flex-shrink-0" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
