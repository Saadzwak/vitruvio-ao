'use client';

import { useEffect, useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, revealOnEnter } from '@/lib/gsap';
import { SECTION_IDS } from '@/lib/utils';
import { BookingEmbed } from '@/components/BookingEmbed';
import { track } from '@/lib/track';

export function BookingSection() {
  const sectionRef = useRef<HTMLElement>(null);

  // Track : booking_section_viewed (une seule fois par session)
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    let fired = false;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && !fired) {
            fired = true;
            track('booking_section_viewed');
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.3 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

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
            gsap.set(['.book-eyebrow', '.book-title', '.book-sub', '.book-embed'], {
              autoAlpha: 1, y: 0,
            });
            return;
          }

          revealOnEnter('.book-eyebrow', { y: 16, autoAlpha: 0, duration: 0.6 });
          revealOnEnter('.book-title', { y: 24, autoAlpha: 0, duration: 0.8 });
          revealOnEnter('.book-sub', { y: 16, autoAlpha: 0, duration: 0.6 });
          revealOnEnter('.book-embed', { y: 32, autoAlpha: 0, duration: 0.9 });
        },
      );
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      id={SECTION_IDS.booking}
      className="relative py-20 md:py-32 lg:py-40 border-t border-line/60"
    >
      <div className="container">
        <div className="max-w-3xl mx-auto text-center mb-12 md:mb-16">
          <p className="book-eyebrow text-xs md:text-sm tracking-[0.15em] uppercase text-muted mb-6 inline-flex items-center gap-3">
            <span className="inline-block w-6 h-px bg-accent" />
            Diagnostic
            <span className="inline-block w-6 h-px bg-accent" />
          </p>
          <h2 className="book-title text-display-lg font-medium tracking-tight text-balance mb-6">
            Réservez{' '}
            <span className="font-serif italic">15 minutes.</span>
          </h2>
          <p className="book-sub max-w-[58ch] mx-auto text-base md:text-lg text-muted leading-relaxed text-pretty">
            Vous me décrivez vos types d&apos;AO récurrents, vos références
            chantier et vos contraintes. Je vous dis franchement si je peux
            traiter votre prochain dossier en 48–72h, et combien de temps vos
            équipes récupèrent à chaque AO suivant.
          </p>
        </div>

        <div className="book-embed">
          <BookingEmbed />
        </div>
      </div>
    </section>
  );
}
