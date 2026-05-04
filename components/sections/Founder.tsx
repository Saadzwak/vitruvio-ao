'use client';

import { useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, revealOnEnter } from '@/lib/gsap';
import { SECTION_IDS } from '@/lib/utils';

export function Founder() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(
        {
          isReduced: '(prefers-reduced-motion: reduce)',
          isOK: '(prefers-reduced-motion: no-preference)',
        },
        (context) => {
          const { isReduced } = context.conditions as { isReduced: boolean };

          if (isReduced) {
            gsap.set(
              ['.fdr-eyebrow', '.fdr-photo', '.fdr-quote-word', '.fdr-body', '.fdr-sig', '.fdr-meta'],
              { autoAlpha: 1, x: 0, y: 0, scale: 1 },
            );
            return;
          }

          revealOnEnter('.fdr-eyebrow', { y: 16, autoAlpha: 0, duration: 0.6 });
          revealOnEnter('.fdr-photo', {
            x: -40, autoAlpha: 0, scale: 0.94, duration: 1.0,
          });

          // Subtle parallax on photo (scrub — pas convertible en revealOnEnter)
          gsap.to('.fdr-photo-inner', {
            y: -50,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.6,
            },
          });

          // Quote: word-by-word stagger
          revealOnEnter('.fdr-quote-word', {
            y: 30, autoAlpha: 0, duration: 0.7, stagger: 0.025,
          });
          revealOnEnter('.fdr-body', { y: 20, autoAlpha: 0, duration: 0.8 });
          revealOnEnter('.fdr-sig', { x: -20, autoAlpha: 0, duration: 0.7 });
          revealOnEnter('.fdr-meta', {
            y: 10, autoAlpha: 0, duration: 0.6, stagger: 0.06,
          });
        },
      );
    },
    { scope: sectionRef },
  );

  // Quote split into words for stagger animation
  const QUOTE =
    "J'ai construit ce projet pour arrêter de voir des PME solides perdre des marchés par manque de temps, alors qu'elles avaient toutes les compétences pour les gagner.";
  const quoteWords = QUOTE.split(' ');

  return (
    <section
      ref={sectionRef}
      id={SECTION_IDS.founder}
      className="relative py-20 md:py-32 lg:py-44 border-t border-line/60 overflow-hidden"
    >
      <div className="container">
        <p className="fdr-eyebrow text-xs md:text-sm tracking-[0.18em] uppercase text-muted mb-12 md:mb-16 inline-flex items-center gap-3">
          <span className="inline-block w-8 h-px bg-ink/40" />
          Mot du dirigeant
        </p>

        <div className="grid md:grid-cols-[5fr_7fr] gap-10 md:gap-16 lg:gap-24 items-start">
          {/* Photo column */}
          <div className="fdr-photo relative">
            <div className="fdr-photo-inner relative aspect-[4/5] rounded-2xl overflow-hidden bg-surface border border-line">
              {/* Photo with subtle scale on hover */}
              <FounderImage />

              {/* Subtle gradient overlay for tonal harmony */}
              <div
                aria-hidden="true"
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    'linear-gradient(180deg, transparent 60%, hsl(var(--accent-soft) / 0.25) 100%)',
                }}
              />

              {/* Bottom-left tag inside the photo frame */}
              <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between text-[10px] tracking-[0.2em] uppercase">
                <span className="text-white/90 backdrop-blur-sm bg-ink/30 px-2.5 py-1 rounded-full">
                  Saad El Babidi
                </span>
                <span className="text-white/90 backdrop-blur-sm bg-ink/30 px-2.5 py-1 rounded-full">
                  Lille · 2026
                </span>
              </div>
            </div>
          </div>

          {/* Text column */}
          <div className="flex flex-col justify-center">
            {/* Big quote — italic serif, word-staggered */}
            <p className="fdr-quote font-serif italic text-3xl md:text-4xl lg:text-5xl leading-[1.15] tracking-tight mb-12 md:mb-16 text-balance">
              {quoteWords.map((word, i) => (
                <span
                  key={i}
                  className="fdr-quote-word inline-block mr-[0.22em] will-change-transform"
                >
                  {word}
                </span>
              ))}
            </p>

            <div className="fdr-body space-y-5 text-base md:text-lg text-ink/80 leading-relaxed text-pretty max-w-prose mb-10">
              <p>
                J&apos;ai créé <strong className="text-ink font-medium">Vitruvio AO</strong>{' '}
                en accompagnant des entreprises sur leurs flux documentaires.
                Toujours le même schéma dans le BTP et les services techniques :
                des PME rigoureuses, avec des références solides, qui répondent
                à 20–30 % des AO qu&apos;elles reçoivent — pas par manque de
                compétitivité, par manque de bande passante.
              </p>
              <p>
                Ma règle est simple :{' '}
                <span className="text-ink">vos équipes testent gratuitement sur un AO de votre choix</span>.
                Je vous livre l&apos;outil en 48 heures. Une fois en place, chaque
                AO ressort en 2 heures et vous répondez à 4 à 5 fois plus de
                dossiers. Vous payez uniquement si vous gardez.
              </p>
            </div>

            {/* Signature block */}
            <div className="fdr-sig flex items-center gap-5 pt-8 border-t border-line/80">
              <div className="font-serif italic text-2xl md:text-3xl text-ink leading-none">
                Saad El&nbsp;Babidi
              </div>
              <div className="h-8 w-px bg-line" />
              <div className="text-xs md:text-sm text-muted tracking-wide">
                Fondateur
                <br />
                <span className="text-ink font-medium">Vitruvio AO</span>
              </div>
            </div>

            {/* Meta row — LinkedIn, email, phone, vitruvio.world */}
            <div className="fdr-meta-row mt-8 flex flex-wrap items-center gap-x-5 md:gap-x-6 gap-y-3">
              <a
                href="https://www.linkedin.com/in/saad-el-babidi/"
                target="_blank"
                rel="noopener noreferrer"
                className="fdr-meta inline-flex items-center gap-2 text-sm text-ink hover:text-accent transition-colors group"
              >
                <LinkedInIcon />
                <span className="underline-offset-4 group-hover:underline">
                  /in/saad-el-babidi
                </span>
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 12 12"
                  fill="none"
                  className="text-muted group-hover:text-accent transition-colors"
                  aria-hidden="true"
                >
                  <path
                    d="M3 9l6-6M4 3h5v5"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>

              <a
                href="mailto:saad.el.babidi@gmail.com"
                className="fdr-meta inline-flex items-center gap-2 text-sm text-ink hover:text-accent transition-colors group"
              >
                <MailIcon />
                <span className="underline-offset-4 group-hover:underline">
                  saad.el.babidi@gmail.com
                </span>
              </a>

              <a
                href="tel:+33751242202"
                className="fdr-meta inline-flex items-center gap-2 text-sm text-ink hover:text-accent transition-colors group"
              >
                <PhoneIcon />
                <span className="underline-offset-4 group-hover:underline whitespace-nowrap">
                  +33&nbsp;7&nbsp;51&nbsp;24&nbsp;22&nbsp;02
                </span>
              </a>

              <span className="fdr-meta inline-flex items-center gap-2 text-sm text-muted">
                <span className="w-1 h-1 rounded-full bg-muted/50" />
                <span className="font-mono text-xs tracking-wider tabular-nums">
                  Hauts-de-France
                </span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function FounderImage() {
  // React-state-driven fallback: avoids the alt text leaking through if the
  // image 404s. As long as `errored` is false, we render the <img>; if it
  // fails to load, we swap it for an elegant gradient + monogram fallback.
  const [errored, setErrored] = useState(false);

  if (errored) {
    return (
      <div
        className="absolute inset-0 flex items-center justify-center"
        style={{
          background:
            'linear-gradient(135deg, hsl(var(--accent-soft)) 0%, hsl(var(--surface)) 60%, hsl(var(--accent) / 0.15) 100%)',
        }}
      >
        <div className="text-center px-6">
          <div className="font-serif italic text-7xl text-accent mb-4 leading-none">
            SEB
          </div>
          <div className="text-[10px] tracking-[0.25em] uppercase text-muted leading-relaxed">
            Photo en attente
            <br />
            <span className="font-mono normal-case tracking-tight text-[10px]">
              public/founder-saad.png
            </span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <img
      src="/founder-saad.png"
      alt="Saad El Babidi, fondateur de Vitruvio"
      className="absolute inset-0 w-full h-full object-cover"
      onError={() => setErrored(true)}
    />
  );
}

function LinkedInIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.35V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.61 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zm1.78 13.02H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0z" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3 7l9 6 9-6" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}
