'use client';

import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from '@/lib/gsap';
import { SECTION_IDS } from '@/lib/utils';
import { Button } from '@/components/ui/Button';

export function Hero() {
  const containerRef = useRef<HTMLElement>(null);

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
              [
                '.hero-eyebrow',
                '.hero-word',
                '.hero-sub',
                '.hero-cta',
                '.hero-meta',
                '.hero-asset',
                '.hero-underline',
              ],
              { autoAlpha: 1, y: 0, scale: 1 },
            );
            gsap.set('.hero-underline path', { drawSVG: '100%' });
            return;
          }

          const tl = gsap.timeline({
            defaults: { ease: 'power3.out' },
            delay: 0.15,
          });

          tl.from('.hero-eyebrow', {
            y: -10,
            autoAlpha: 0,
            duration: 0.6,
          })
            .from(
              '.hero-word',
              {
                y: 64,
                autoAlpha: 0,
                rotate: 2,
                duration: 1.1,
                stagger: 0.06,
                ease: 'power4.out',
              },
              '-=0.2',
            )
            .from(
              '.hero-underline path',
              {
                drawSVG: '0%',
                duration: 0.9,
                ease: 'power2.inOut',
              },
              '-=0.4',
            )
            .from(
              '.hero-sub',
              {
                y: 16,
                autoAlpha: 0,
                duration: 0.7,
              },
              '-=0.5',
            )
            .from(
              '.hero-cta',
              {
                y: 12,
                autoAlpha: 0,
                scale: 0.96,
                duration: 0.6,
                stagger: 0.08,
              },
              '-=0.4',
            )
            .from(
              '.hero-meta',
              {
                autoAlpha: 0,
                y: 8,
                duration: 0.5,
                stagger: 0.05,
              },
              '-=0.3',
            )
            .from(
              '.hero-asset',
              {
                autoAlpha: 0,
                scale: 1.04,
                duration: 1.4,
                ease: 'power2.out',
              },
              '-=1.4',
            );
        },
      );
    },
    { scope: containerRef },
  );

  return (
    <section
      ref={containerRef}
      id={SECTION_IDS.hero}
      className="relative min-h-screen flex flex-col justify-center overflow-hidden pt-28 md:pt-32 pb-20"
    >
      {/* Hero asset — Veo 3 generated video */}
      <div className="hero-asset pointer-events-none absolute right-[-8%] top-[10%] w-[55%] max-w-[760px] aspect-[4/3] hidden md:block">
        <div className="relative w-full h-full mask-fade-r">
          <video
            src="/hero-loop.mp4"
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover rounded-2xl mix-blend-multiply opacity-90"
            style={{ filter: 'contrast(1.02) saturate(0.92)' }}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 rounded-2xl pointer-events-none"
            style={{
              background:
                'radial-gradient(120% 80% at 80% 20%, hsl(var(--accent-soft)) 0%, transparent 65%)',
              mixBlendMode: 'multiply',
            }}
          />
        </div>
      </div>

      {/* Subtle grid line, top-left, decorative */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background:
            'linear-gradient(90deg, transparent 0%, hsl(var(--line)) 25%, hsl(var(--line)) 75%, transparent 100%)',
        }}
      />

      <div className="container relative">
        <p className="hero-eyebrow text-xs md:text-sm tracking-[0.15em] uppercase text-muted mb-8 md:mb-12 flex items-center gap-3">
          <span className="inline-block w-8 h-px bg-ink/40" />
          Automatisation IA pour cabinets professionnels — Lille
        </p>

        <h1 className="text-display-xl font-medium tracking-tight max-w-[20ch] mb-10 md:mb-14 text-balance">
          <HeroHeadline />
        </h1>

        <p className="hero-sub max-w-[52ch] text-lg md:text-xl text-muted leading-relaxed mb-10 md:mb-14 text-pretty">
          Je construis l&apos;automatisation gratuitement. Vous testez sur vos
          vrais dossiers. Vous ne payez que si vous décidez de la garder.
        </p>

        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4 mb-16 md:mb-24">
          <Button
            asChild
            variant="primary"
            size="lg"
            className="hero-cta group"
          >
            <a href={`#${SECTION_IDS.booking}`}>
              Diagnostic gratuit (20 min)
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                className="transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              >
                <path
                  d="M3 8h10M9 4l4 4-4 4"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          </Button>

          <Button
            asChild
            variant="ghost"
            size="lg"
            className="hero-cta"
          >
            <a href={`#${SECTION_IDS.cases}`}>Voir des cas réels</a>
          </Button>
        </div>

        <div className="flex flex-wrap items-center gap-x-8 gap-y-3 text-xs md:text-sm text-muted">
          <span className="hero-meta inline-flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse-soft" />
            Disponible — réponse sous 24h
          </span>
          <span className="hero-meta inline-flex items-center gap-2">
            <Dot /> Livraison en 48h
          </span>
          <span className="hero-meta inline-flex items-center gap-2">
            <Dot /> Vous ne payez que si vous gardez
          </span>
          <span className="hero-meta inline-flex items-center gap-2">
            <Dot /> NDA standard inclus
          </span>
        </div>
      </div>
    </section>
  );
}

function Dot() {
  return (
    <span className="inline-block w-1 h-1 rounded-full bg-muted/50" aria-hidden="true" />
  );
}

function HeroHeadline() {
  // Each word in its own span so we can stagger.
  // The italic phrase "perd de l'argent." carries the underline on "perd".
  const before = ['Dites-moi', 'où', 'votre', 'cabinet'];
  const after = ['Je', 'le', 'corrige.'];

  return (
    <span className="block">
      {before.map((w) => (
        <span
          key={w}
          className="hero-word inline-block mr-[0.22em] will-change-transform"
        >
          {w}
        </span>
      ))}

      {/* Italic serif phrase, special treatment */}
      <span className="hero-word inline-block mr-[0.22em] font-serif italic relative">
        <span className="relative inline-block">
          perd
          <svg
            className="hero-underline absolute left-0 right-0 -bottom-2 md:-bottom-3 w-full"
            viewBox="0 0 220 14"
            fill="none"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M2 8 C 40 2, 80 12, 120 8 S 200 4, 218 9"
              stroke="hsl(var(--accent))"
              strokeWidth="3"
              strokeLinecap="round"
              fill="none"
            />
          </svg>
        </span>
      </span>
      <span className="hero-word inline-block mr-[0.22em] font-serif italic">
        de
      </span>
      <span className="hero-word inline-block mr-[0.22em] font-serif italic">
        l&apos;argent.
      </span>

      {after.map((w) => (
        <span
          key={w}
          className="hero-word inline-block mr-[0.22em] will-change-transform"
        >
          {w}
        </span>
      ))}
    </span>
  );
}
