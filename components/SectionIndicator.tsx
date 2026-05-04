'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

const SECTIONS = [
  { id: 'hero', label: 'Intro' },
  { id: 'diagnostic', label: 'Diagnostic' },
  { id: 'cas', label: 'Cas réels' },
  { id: 'exemples', label: 'Exemples' },
  { id: 'methode', label: 'Méthode' },
  { id: 'outils', label: 'Vos outils' },
  { id: 'metiers', label: 'Métiers' },
  { id: 'fondateur', label: 'Fondateur' },
  { id: 'faq', label: 'FAQ' },
  { id: 'rdv', label: 'Diagnostic' },
];

/**
 * Right-side floating indicator with current section number, ticks, and label.
 * Pure React state + CSS transitions — no GSAP context here, to avoid
 * re-creating timelines that interfere with hero entrance animations.
 */
export function SectionIndicator() {
  const pathname = usePathname();
  const [activeIdx, setActiveIdx] = useState(0);
  const [hidden, setHidden] = useState(true);

  // L'indicateur n'a de sens que sur la home (les pages détail n'ont pas
  // les sections référencées dans SECTIONS).
  const isHome = pathname === '/';

  useEffect(() => {
    if (!isHome) return;
    if (typeof window === 'undefined') return;

    const observers: IntersectionObserver[] = [];
    const visibility = new Map<number, number>();

    SECTIONS.forEach((s, idx) => {
      const el = document.getElementById(s.id);
      if (!el) return;

      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            visibility.set(idx, entry.intersectionRatio);
          }
          let best = 0;
          let bestRatio = 0;
          visibility.forEach((ratio, i) => {
            if (ratio > bestRatio) {
              bestRatio = ratio;
              best = i;
            }
          });
          setActiveIdx(best);
        },
        { threshold: [0, 0.25, 0.5, 0.75, 1] },
      );

      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, [isHome]);

  useEffect(() => {
    if (!isHome) return;
    const onScroll = () => {
      const scrolled = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? scrolled / max : 0;
      setHidden(scrolled < window.innerHeight * 0.3 || progress > 0.96);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [isHome]);

  // Pas d'indicateur hors home
  if (!isHome) return null;

  const total = SECTIONS.length.toString().padStart(2, '0');
  const current = (activeIdx + 1).toString().padStart(2, '0');

  return (
    <div
      className="fixed top-1/2 right-6 lg:right-10 -translate-y-1/2 z-40 hidden md:flex flex-col items-end gap-3 pointer-events-none transition-[opacity,transform] duration-500 ease-out"
      style={{
        opacity: hidden ? 0 : 1,
        transform: `translate3d(${hidden ? 12 : 0}px, -50%, 0)`,
      }}
      aria-hidden="true"
    >
      <div className="flex items-baseline gap-1 font-mono text-[11px] tracking-wider tabular-nums">
        <span className="text-ink font-medium">{current}</span>
        <span className="text-muted/60">/</span>
        <span className="text-muted/60">{total}</span>
      </div>

      <div className="flex flex-col gap-2.5">
        {SECTIONS.map((s, idx) => (
          <span
            key={s.id}
            className={`block w-px transition-all duration-500 ease-out ${
              idx === activeIdx
                ? 'h-6 bg-ink'
                : idx < activeIdx
                  ? 'h-3 bg-ink/30'
                  : 'h-3 bg-ink/15'
            }`}
          />
        ))}
      </div>

      <div className="text-[10px] tracking-[0.25em] uppercase text-muted whitespace-nowrap">
        {SECTIONS[activeIdx]?.label}
      </div>
    </div>
  );
}
