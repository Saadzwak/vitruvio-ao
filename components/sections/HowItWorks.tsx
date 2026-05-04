'use client';

import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, revealOnEnter } from '@/lib/gsap';
import { SECTION_IDS } from '@/lib/utils';

const STEPS = [
  {
    n: '01',
    title: 'On parle 20 minutes.',
    body:
      'Vous me décrivez la tâche qui vous fait perdre le plus de temps. C\'est tout.',
  },
  {
    n: '02',
    title: 'Je construis. Livré sous 48h.',
    body:
      'Gratuitement. Votre temps est précieux — je ne vous fais pas attendre des semaines pour voir un prototype.',
    highlight: true,
  },
  {
    n: '03',
    title: 'Vous testez sur vos vrais dossiers.',
    body:
      'Pendant le temps qu\'il vous faut. Aucune pression, aucun engagement.',
  },
  {
    n: '04',
    title: 'Vous décidez.',
    body:
      'Si ça vous fait gagner du temps réel, vous gardez et vous payez. Sinon, on se quitte sans frais.',
  },
];

export function HowItWorks() {
  const sectionRef = useRef<HTMLElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);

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
            gsap.set(['.how-eyebrow', '.how-title', '.how-step', '.how-confidentiality'], {
              autoAlpha: 1, x: 0, y: 0,
            });
            gsap.set('.how-line path', { drawSVG: '100%' });
            gsap.set('.how-step-dot', { scale: 1, autoAlpha: 1 });
            if (counterRef.current) counterRef.current.textContent = '48:00:00';
            gsap.set('.huge-48-char', { autoAlpha: 1, y: 0 });
            return;
          }

          // Header
          revealOnEnter('.how-eyebrow', { y: 16, autoAlpha: 0, duration: 0.6 });
          revealOnEnter('.how-title', { y: 24, autoAlpha: 0, duration: 0.8 });

          // Vertical timeline line — drawn as user scrolls through it
          gsap.fromTo(
            '.how-line path',
            { drawSVG: '0% 0%' },
            {
              drawSVG: '0% 100%',
              ease: 'none',
              scrollTrigger: {
                trigger: '.how-timeline',
                start: 'top 70%',
                end: 'bottom 70%',
                scrub: 0.6,
              },
            },
          );

          // Steps reveal — alternating sides
          gsap.utils.toArray<HTMLElement>('.how-step').forEach((step, i) => {
            const fromX = i % 2 === 0 ? -30 : 30;
            gsap.from(step, {
              x: fromX,
              autoAlpha: 0,
              duration: 0.8,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: step,
                start: 'top 80%',
              },
            });

            // Dot pulse when activated
            const dot = step.querySelector('.how-step-dot');
            if (dot) {
              gsap.fromTo(
                dot,
                { scale: 0, autoAlpha: 0 },
                {
                  scale: 1,
                  autoAlpha: 1,
                  duration: 0.5,
                  ease: 'back.out(2)',
                  scrollTrigger: { trigger: step, start: 'top 75%' },
                },
              );
            }
          });

          // 48h block — characters reveal
          revealOnEnter('.huge-48-char', {
            y: 80, autoAlpha: 0, duration: 1.0, stagger: 0.05, ease: 'power4.out',
          }, { start: 'top 90%' });

          // Countdown — tween from 72:00:00 → 48:00:00
          if (counterRef.current) {
            const obj = { hours: 72, minutes: 0, seconds: 0 };
            counterRef.current.textContent = '72:00:00';
            gsap.to(obj, {
              hours: 48,
              minutes: 0,
              seconds: 0,
              duration: 2.4,
              ease: 'power3.out',
              onUpdate: () => {
                if (!counterRef.current) return;
                // Compute display
                const totalSec = Math.round(
                  obj.hours * 3600 + obj.minutes * 60 + obj.seconds,
                );
                const h = Math.floor(totalSec / 3600);
                const m = Math.floor((totalSec % 3600) / 60);
                const s = totalSec % 60;
                counterRef.current.textContent = `${h
                  .toString()
                  .padStart(2, '0')}:${m
                  .toString()
                  .padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
              },
              scrollTrigger: {
                trigger: '.huge-48-block',
                start: 'top 70%',
                once: true,
              },
            });
          }

          // Confidentiality note
          revealOnEnter('.how-confidentiality', { y: 12, autoAlpha: 0, duration: 0.6 });
        },
      );
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      id={SECTION_IDS.how}
      className="relative py-20 md:py-32 lg:py-44 border-t border-line/60"
    >
      <div className="container">
        <div className="max-w-3xl mb-20 md:mb-28">
          <p className="how-eyebrow text-xs md:text-sm tracking-[0.15em] uppercase text-muted mb-6 inline-flex items-center gap-3">
            <span className="inline-block w-6 h-px bg-ink/40" />
            Méthode
          </p>
          <h2 className="how-title text-display-lg font-medium tracking-tight text-balance">
            Mon offre est{' '}
            <span className="font-serif italic">simple.</span>
          </h2>
        </div>

        {/* Timeline */}
        <div className="how-timeline relative max-w-4xl mx-auto pl-8 md:pl-0">
          {/* Vertical line SVG — desktop center, mobile left */}
          <svg
            className="how-line absolute md:left-1/2 left-3 top-2 -translate-x-1/2 h-full w-1 hidden sm:block"
            viewBox="0 0 4 1000"
            preserveAspectRatio="none"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M2 0 V1000"
              stroke="hsl(var(--accent))"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeDasharray="0"
            />
          </svg>

          <div className="space-y-14 md:space-y-24 relative">
            {STEPS.map((step, i) => (
              <div
                key={step.n}
                className={`how-step relative grid sm:grid-cols-2 gap-6 sm:gap-12 items-start ${
                  i % 2 === 0 ? '' : 'sm:[&>*:first-child]:order-2'
                }`}
              >
                {/* Left/Right column with content */}
                <div
                  className={`${i % 2 === 0 ? 'sm:text-right sm:pr-10' : 'sm:pl-10'}`}
                >
                  <div className="text-[11px] tracking-[0.18em] uppercase text-accent mb-3">
                    Étape {step.n}
                  </div>
                  <h3 className="text-2xl md:text-3xl font-medium tracking-tight mb-3 leading-tight">
                    {step.title}
                  </h3>
                  <p className="text-base text-muted leading-relaxed text-pretty max-w-md sm:ml-auto">
                    {step.body}
                  </p>
                </div>

                {/* Dot */}
                <div
                  className="how-step-dot absolute md:left-1/2 left-3 top-1.5 -translate-x-1/2 w-4 h-4 rounded-full bg-bg border-2 border-accent z-10"
                  style={{
                    boxShadow: '0 0 0 4px hsl(var(--bg))',
                  }}
                  aria-hidden="true"
                />

                {/* Empty placeholder column for the alternating layout */}
                <div className="hidden sm:block" />
              </div>
            ))}
          </div>
        </div>

        {/* Big 48h block */}
        <div className="huge-48-block mt-20 md:mt-32 lg:mt-44 text-center">
          <p className="text-xs md:text-sm tracking-[0.15em] uppercase text-muted mb-6">
            Délai de livraison standard
          </p>

          <h3
            className="font-serif italic leading-none tracking-tight mb-8 select-none"
            style={{ fontSize: 'clamp(5.5rem, min(26vw, 28vh), 22rem)' }}
            aria-label="48h"
          >
            <span className="huge-48-char inline-block">4</span>
            <span className="huge-48-char inline-block">8</span>
            <span className="huge-48-char inline-block text-accent">h</span>
          </h3>

          <div className="inline-flex flex-col items-center gap-3">
            <div className="text-[10px] tracking-[0.2em] uppercase text-muted">
              Compte à rebours réel
            </div>
            <div className="font-mono tabular-nums text-2xl md:text-3xl text-ink">
              <span ref={counterRef}>48:00:00</span>
            </div>
            <div className="text-sm text-muted max-w-md mt-2">
              Du moment où l&apos;on raccroche jusqu&apos;à la première version
              dans votre boîte mail.
            </div>
          </div>
        </div>

        <p className="how-confidentiality mt-24 md:mt-32 max-w-2xl mx-auto text-center text-sm text-muted leading-relaxed">
          Travail couvert par accord de confidentialité standard. Vos données et
          celles de vos clients ne servent qu&apos;à vous.
        </p>
      </div>
    </section>
  );
}
