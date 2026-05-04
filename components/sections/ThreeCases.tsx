'use client';

import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, revealOnEnter } from '@/lib/gsap';
import { SECTION_IDS } from '@/lib/utils';

export function ThreeCases() {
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
            gsap.set(['.cases-eyebrow', '.cases-title', '.case-card'], { autoAlpha: 1, y: 0 });
            return;
          }

          revealOnEnter('.cases-eyebrow', { y: 16, autoAlpha: 0, duration: 0.6 });
          revealOnEnter('.cases-title', { y: 24, autoAlpha: 0, duration: 0.8 });
          // Stagger reveal of case cards
          revealOnEnter('.case-card', {
            y: 60, autoAlpha: 0, duration: 0.9, stagger: 0.15,
          });
        },
      );
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      id={SECTION_IDS.cases}
      className="relative py-20 md:py-32 lg:py-40 border-t border-line/60"
    >
      <div className="container">
        <div className="max-w-3xl mb-16 md:mb-24">
          <p className="cases-eyebrow text-xs md:text-sm tracking-[0.15em] uppercase text-muted mb-6 inline-flex items-center gap-3">
            <span className="inline-block w-6 h-px bg-ink/40" />
            Preuves
          </p>
          <h2 className="cases-title text-display-lg font-medium tracking-tight text-balance">
            Trois cabinets.{' '}
            <span className="font-serif italic text-muted">
              Trois fuites colmatées.
            </span>
          </h2>
        </div>

        <div className="cases-grid grid md:grid-cols-3 gap-6 lg:gap-8">
          <CaseCardOQTF />
          <CaseCardMA />
          <CaseCardNotaire />
        </div>

      </div>
    </section>
  );
}

/* ============================================================
 * CASE 1 — BTP gros œuvre / TCE (counter + collapsing pages)
 * ============================================================ */
function CaseCardOQTF() {
  const ref = useRef<HTMLDivElement>(null);
  const numRef = useRef<HTMLSpanElement>(null);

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
            if (numRef.current) numRef.current.textContent = '4 h';
            gsap.set('.oqtf-page', { autoAlpha: 1, y: 0, scale: 1, rotate: 0 });
            return;
          }

          // Counter from 5 jours (7200 min) → 4h (240 min)
          const obj = { v: 7200 };
          if (numRef.current) numRef.current.textContent = '5 jours';

          gsap.to(obj, {
            v: 240,
            duration: 1.6,
            ease: 'power2.inOut',
            onUpdate: () => {
              if (!numRef.current) return;
              const total = Math.round(obj.v);
              if (total >= 1440) {
                const days = Math.round(total / 1440);
                numRef.current.textContent = `${days} jour${days > 1 ? 's' : ''}`;
              } else if (total >= 60) {
                const h = Math.floor(total / 60);
                numRef.current.textContent = `${h} h`;
              } else {
                numRef.current.textContent = `${total} min`;
              }
            },
            scrollTrigger: {
              trigger: ref.current,
              start: 'top 75%',
              once: true,
            },
          });

          // Pages collapse — top 4 pages fold into the first
          gsap.from('.oqtf-page', {
            autoAlpha: 0,
            x: 30,
            y: -10,
            rotate: 8,
            duration: 0.8,
            ease: 'power3.out',
            stagger: 0.08,
            scrollTrigger: {
              trigger: ref.current,
              start: 'top 80%',
            },
          });

          gsap.to('.oqtf-page-stack', {
            x: 0,
            y: 0,
            rotate: 0,
            duration: 1.2,
            ease: 'power3.inOut',
            stagger: 0.05,
            delay: 1.0,
            scrollTrigger: {
              trigger: ref.current,
              start: 'top 75%',
              once: true,
            },
          });
        },
      );
    },
    { scope: ref },
  );

  return (
    <article
      ref={ref}
      className="case-card group relative bg-surface border border-line rounded-2xl p-7 md:p-8 flex flex-col h-full"
    >
      <div className="flex items-center justify-between mb-6">
        <span className="text-xs tracking-wider uppercase text-muted">
          Cas 01
        </span>
        <span className="text-[11px] px-2.5 py-1 rounded-full bg-ink/5 text-muted">
          BTP — Gros œuvre &amp; TCE
        </span>
      </div>

      {/* Animated visual */}
      <div className="relative h-44 mb-7 -mx-2 flex items-center justify-center">
        <svg viewBox="0 0 240 160" className="w-full h-full" aria-hidden="true">
          {/* Stack of pages collapsing into one */}
          {[4, 3, 2, 1, 0].map((i) => (
            <rect
              key={i}
              className={i === 0 ? 'oqtf-page' : 'oqtf-page oqtf-page-stack'}
              x={70 + i * 8}
              y={20 + i * 6}
              width="100"
              height="120"
              rx="3"
              fill="hsl(var(--surface))"
              stroke="hsl(var(--ink))"
              strokeWidth="1"
              opacity={i === 0 ? 1 : 0.15 + i * 0.05}
            />
          ))}
          {/* Lines on top page */}
          {[40, 55, 70, 85, 100, 115].map((y, i) => (
            <line
              key={y}
              x1="80"
              y1={y}
              x2={i % 2 === 0 ? 150 : 130}
              y2={y}
              stroke="hsl(var(--ink))"
              strokeWidth="1.2"
              opacity="0.7"
            />
          ))}
        </svg>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="rounded-xl border border-line p-4">
          <div className="text-[10px] uppercase tracking-wider text-muted mb-1">
            Avant
          </div>
          <div className="text-xl md:text-2xl font-medium tracking-tight break-words tabular-nums">5 jours</div>
          <div className="text-xs text-muted mt-1">par mémoire technique</div>
        </div>
        <div className="rounded-xl border border-accent/40 bg-accent-soft p-4">
          <div className="text-[10px] uppercase tracking-wider text-accent mb-1">
            Après
          </div>
          <div className="text-xl md:text-2xl font-medium tracking-tight break-words tabular-nums text-accent">
            <span ref={numRef}>5 jours</span>
          </div>
          <div className="text-xs text-muted mt-1">première version exploitable</div>
        </div>
      </div>

      <p className="text-sm text-muted leading-relaxed mb-auto">
        Mémoire technique généré à partir des références chantier, du style
        rédactionnel et des données de l&apos;entreprise. Vos équipes ne
        partent plus d&apos;une page blanche.
      </p>

      <div className="mt-6 pt-6 border-t border-line">
        <p className="text-sm">
          <strong className="font-medium">Résultat :</strong>{' '}
          <span className="text-muted">
            nombre d&apos;AO traités multiplié par 3, sans surcharge des équipes.
          </span>
        </p>
      </div>
    </article>
  );
}

/* ============================================================
 * CASE 2 — Espaces verts / VRD communaux (hourglass + filling lines)
 * ============================================================ */
function CaseCardMA() {
  const ref = useRef<HTMLDivElement>(null);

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
            gsap.set('.ma-sand-top', { scaleY: 0, transformOrigin: 'top' });
            gsap.set('.ma-sand-bottom', { scaleY: 1, transformOrigin: 'bottom' });
            gsap.set('.ma-line', { scaleX: 1, transformOrigin: 'left' });
            return;
          }

          gsap.set('.ma-sand-top', { scaleY: 1, transformOrigin: 'top' });
          gsap.set('.ma-sand-bottom', { scaleY: 0, transformOrigin: 'bottom' });
          gsap.set('.ma-line', { scaleX: 0, transformOrigin: 'left' });

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: ref.current,
              start: 'top 75%',
              once: true,
            },
          });

          tl.to(
            '.ma-sand-top',
            { scaleY: 0, duration: 1.6, ease: 'power1.inOut' },
            0,
          )
            .to(
              '.ma-sand-bottom',
              { scaleY: 1, duration: 1.6, ease: 'power1.inOut' },
              0,
            )
            .to(
              '.ma-line',
              {
                scaleX: 1,
                duration: 0.5,
                ease: 'power2.out',
                stagger: 0.12,
              },
              0.3,
            );
        },
      );
    },
    { scope: ref },
  );

  return (
    <article
      ref={ref}
      className="case-card group relative bg-surface border border-line rounded-2xl p-7 md:p-8 flex flex-col h-full"
    >
      <div className="flex items-center justify-between mb-6">
        <span className="text-xs tracking-wider uppercase text-muted">
          Cas 02
        </span>
        <span className="text-[11px] px-2.5 py-1 rounded-full bg-ink/5 text-muted">
          Espaces verts · VRD
        </span>
      </div>

      {/* Hourglass + lines filling */}
      <div className="relative h-44 mb-7 flex items-center justify-center gap-6">
        {/* Hourglass */}
        <svg viewBox="0 0 60 100" className="h-full w-auto" aria-hidden="true">
          {/* Top sand polygon (filled triangle that scales from top) */}
          <polygon
            className="ma-sand-top"
            points="11,6 49,6 49,15 33,45 33,46 27,46 27,45 11,15"
            fill="hsl(var(--accent))"
            opacity="0.85"
          />
          {/* Bottom sand polygon (scales from bottom) */}
          <polygon
            className="ma-sand-bottom"
            points="33,55 49,85 49,94 11,94 11,85 27,55"
            fill="hsl(var(--accent))"
            opacity="0.85"
          />
          {/* Hourglass outline (drawn last so it sits on top) */}
          <path
            d="M10 5 L50 5 L50 15 L34 45 L34 55 L50 85 L50 95 L10 95 L10 85 L26 55 L26 45 L10 15 Z"
            fill="none"
            stroke="hsl(var(--ink))"
            strokeWidth="1.3"
          />
        </svg>

        {/* Lines filling */}
        <div className="flex-1 h-32 flex flex-col justify-center gap-2.5 max-w-[140px]">
          {[100, 70, 90, 60, 80, 75].map((w, i) => (
            <div
              key={i}
              className="ma-line h-1.5 rounded-full bg-ink/80"
              style={{ width: `${w}%` }}
            />
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="rounded-xl border border-line p-4">
          <div className="text-[10px] uppercase tracking-wider text-muted mb-1">
            Avant
          </div>
          <div className="text-xl md:text-2xl font-medium tracking-tight break-words">AO laissé</div>
          <div className="text-xs text-muted mt-1">faute de temps</div>
        </div>
        <div className="rounded-xl border border-accent/40 bg-accent-soft p-4">
          <div className="text-[10px] uppercase tracking-wider text-accent mb-1">
            Après
          </div>
          <div className="text-xl md:text-2xl font-medium tracking-tight break-words text-accent">
            2 h
          </div>
          <div className="text-xs text-muted mt-1">réponse complète prête</div>
        </div>
      </div>

      <p className="text-sm text-muted leading-relaxed mb-auto">
        Marchés à bons de commande communaux (entretien, élagage, voirie) —
        le système détecte le DCE, structure la réponse et la rédige sur la
        base des chantiers récurrents. Le dirigeant valide.
      </p>

      <div className="mt-6 pt-6 border-t border-line">
        <p className="text-sm">
          <strong className="font-medium">Résultat :</strong>{' '}
          <span className="text-muted">
            les AO mensuels qui partaient sans réponse, désormais systématiquement traités.
          </span>
        </p>
      </div>
    </article>
  );
}

/* ============================================================
 * CASE 3 — Maintenance multi-technique (calendar checking off)
 * ============================================================ */
function CaseCardNotaire() {
  const ref = useRef<HTMLDivElement>(null);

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
            gsap.set('.notaire-check', { autoAlpha: 1, scale: 1 });
            return;
          }

          gsap.set('.notaire-check', { autoAlpha: 0, scale: 0.5 });
          gsap.to('.notaire-check', {
            autoAlpha: 1,
            scale: 1,
            duration: 0.35,
            ease: 'back.out(2)',
            stagger: 0.08,
            scrollTrigger: {
              trigger: ref.current,
              start: 'top 75%',
              once: true,
            },
          });
        },
      );
    },
    { scope: ref },
  );

  // 4×7 calendar grid; some days get a checkmark in stagger
  const days = Array.from({ length: 28 }, (_, i) => i + 1);
  const checked = new Set([2, 3, 4, 6, 9, 10, 11, 13, 16, 17, 18, 20, 23, 24, 25, 27]);

  return (
    <article
      ref={ref}
      className="case-card group relative bg-surface border border-line rounded-2xl p-7 md:p-8 flex flex-col h-full"
    >
      <div className="flex items-center justify-between mb-6">
        <span className="text-xs tracking-wider uppercase text-muted">
          Cas 03
        </span>
        <span className="text-[11px] px-2.5 py-1 rounded-full bg-ink/5 text-muted">
          Maintenance multi-technique
        </span>
      </div>

      {/* Calendar with check-offs */}
      <div className="relative h-44 mb-7 flex items-center justify-center">
        <div className="grid grid-cols-7 gap-1.5 w-full max-w-[220px]">
          {days.map((d) => {
            const isChecked = checked.has(d);
            return (
              <div
                key={d}
                className="relative aspect-square rounded-md border border-line/80 flex items-center justify-center"
              >
                <span className="text-[9px] text-muted/50">{d}</span>
                {isChecked && (
                  <svg
                    className="notaire-check absolute inset-0 m-auto w-3.5 h-3.5"
                    viewBox="0 0 14 14"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M3 7l3 3 5-6"
                      stroke="hsl(var(--accent))"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="rounded-xl border border-line p-4">
          <div className="text-[10px] uppercase tracking-wider text-muted mb-1">
            Avant
          </div>
          <div className="text-xl md:text-2xl font-medium tracking-tight break-words">30 % des AO</div>
          <div className="text-xs text-muted mt-1">traités par mois</div>
        </div>
        <div className="rounded-xl border border-accent/40 bg-accent-soft p-4">
          <div className="text-[10px] uppercase tracking-wider text-accent mb-1">
            Après
          </div>
          <div className="text-xl md:text-2xl font-medium tracking-tight break-words text-accent">80 %</div>
          <div className="text-xs text-muted mt-1">avec la même équipe</div>
        </div>
      </div>

      <p className="text-sm text-muted leading-relaxed mb-auto">
        Renouvellement de marchés bailleurs sociaux et industriels. Le système
        repart des dossiers gagnés précédemment, met à jour les données équipe
        et chantiers en cours.
      </p>

      <div className="mt-6 pt-6 border-t border-line">
        <p className="text-sm">
          <strong className="font-medium">Résultat :</strong>{' '}
          <span className="text-muted">
            taux de réponse triplé sans recruter de chargé d&apos;études.
          </span>
        </p>
      </div>
    </article>
  );
}
