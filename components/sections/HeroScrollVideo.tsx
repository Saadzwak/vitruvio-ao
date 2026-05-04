'use client';

import { useEffect, useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from '@/lib/gsap';
import { SECTION_IDS } from '@/lib/utils';
import { MagneticCTA } from '@/components/MagneticCTA';
import { track } from '@/lib/track';

/**
 * Hero v3 — full-width video that scrubs on scroll, with a cinematic entrance
 * for the text composition that runs ONCE on mount (no scroll dependency).
 *
 *   1. On mount: eyebrow → H1 (3 lines, words staggered) → underline traces →
 *      sub fades in → CTAs land → meta dots blink in. Total: ~2.4 s.
 *   2. As the user scrolls inside the hero (220vh tall), only the video
 *      scrubs forward. The text gets a subtle parallax that lifts and fades
 *      it as the visitor approaches the next section, so the doc-becoming-
 *      clean visual breathes.
 *   3. prefers-reduced-motion: text is just shown; video loops on its own.
 */
export function HeroScrollVideo() {
  const containerRef = useRef<HTMLElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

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
          const video = videoRef.current;
          if (!video) return;

          /* ---------- Reduced-motion fallback ---------- */
          if (isReduced) {
            video.loop = true;
            video.muted = true;
            video.play().catch(() => {});
            gsap.set(
              [
                '.hv-eyebrow',
                '.hv-word',
                '.hv-sub',
                '.hv-cta',
                '.hv-meta',
                '.hv-side-tag',
                '.hv-scroll-cue',
              ],
              { autoAlpha: 1, y: 0, scale: 1 },
            );
            gsap.set('.hv-underline path', { drawSVG: '100%' });
            return;
          }

          /* ---------- Cinematic mount entrance (one-time) ----------
           * Pattern: gsap.from() — CSS controls the natural "to" state (visible),
           * GSAP only specifies what to animate FROM. If GSAP fails or is
           * remounted by HMR, elements are visible by default (no flash trap). */
          const intro = gsap.timeline({
            defaults: { ease: 'power3.out' },
            delay: 0.15,
          });

          intro
            .from('.hv-eyebrow', {
              autoAlpha: 0,
              y: -16,
              duration: 0.5,
            })
            .from(
              '.hv-line-1 .hv-word',
              {
                autoAlpha: 0,
                y: 90,
                rotate: 2,
                duration: 0.85,
                stagger: 0.06,
                ease: 'power4.out',
              },
              '-=0.2',
            )
            .from(
              '.hv-line-2 .hv-word',
              {
                autoAlpha: 0,
                y: 90,
                rotate: -2,
                duration: 0.85,
                stagger: 0.06,
                ease: 'power4.out',
              },
              '-=0.65',
            )
            .from(
              '.hv-underline path',
              {
                drawSVG: '0%',
                duration: 0.7,
                ease: 'power2.inOut',
              },
              '-=0.35',
            )
            .from(
              '.hv-line-3 .hv-word',
              {
                autoAlpha: 0,
                y: 90,
                rotate: 1,
                duration: 0.85,
                stagger: 0.06,
                ease: 'power4.out',
              },
              '-=0.7',
            )
            .from(
              '.hv-sub',
              { autoAlpha: 0, y: 24, duration: 0.7 },
              '-=0.4',
            )
            .from(
              '.hv-cta',
              {
                autoAlpha: 0,
                y: 16,
                scale: 0.96,
                duration: 0.6,
                stagger: 0.08,
              },
              '-=0.45',
            )
            .from(
              '.hv-meta',
              { autoAlpha: 0, y: 8, duration: 0.5, stagger: 0.05 },
              '-=0.3',
            )
            .from(
              '.hv-side-tag',
              { autoAlpha: 0, x: 30, duration: 0.6 },
              '-=0.5',
            );

          /* ---------- Scroll-cue: visible immediately, hidden near hero end ---- */
          gsap.fromTo(
            '.hv-scroll-cue',
            { autoAlpha: 0, y: 8 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.6,
              delay: 1.6,
              ease: 'power3.out',
            },
          );
          gsap.fromTo(
            '.hv-cue-bar',
            { scaleY: 0.4, transformOrigin: 'top' },
            {
              scaleY: 1,
              transformOrigin: 'top',
              duration: 1.6,
              repeat: -1,
              yoyo: true,
              ease: 'power2.inOut',
            },
          );
          gsap.to('.hv-scroll-cue', {
            autoAlpha: 0,
            y: 8,
            scrollTrigger: {
              trigger: containerRef.current,
              start: '40% top',
              end: '70% top',
              scrub: 0.4,
            },
          });

          /* ---------- Video : autoplay + loop classique ----------
           * Le scroll-scrub a été retiré : il pausait la vidéo et la figeait
           * sur le premier frame. La vidéo joue désormais en boucle continue
           * (autoPlay loop muted playsInline sur l'élément JSX). */
          try {
            video.play().catch(() => {});
          } catch {}

          /* ---------- Text parallax-out as the user approaches Section 2 ---- */
          gsap.to('.hv-content-inner', {
            y: -60,
            autoAlpha: 0.55,
            ease: 'none',
            scrollTrigger: {
              trigger: containerRef.current,
              start: '50% top',
              end: 'bottom bottom',
              scrub: 0.6,
            },
          });

          /* ---------- Vignette intensifies as video ends ---------- */
          gsap.fromTo(
            '.hv-vignette',
            { autoAlpha: 0 },
            {
              autoAlpha: 0.55,
              ease: 'none',
              scrollTrigger: {
                trigger: containerRef.current,
                start: '60% top',
                end: 'bottom bottom',
                scrub: 0.6,
              },
            },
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
      className="relative"
      style={{ height: '220vh' }}
    >
      <div
        ref={stickyRef}
        className="sticky top-0 h-screen w-full overflow-hidden bg-bg"
      >
        {/* Full-bleed video — autoPlay so the browser pre-buffers; the scrub
            setup pauses it immediately and drives currentTime via scroll. */}
        <video
          ref={videoRef}
          src="/hero-loop.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover"
          style={{ filter: 'contrast(1.02) saturate(0.95)' }}
        />

        {/* Top fade for nav contrast */}
        <div
          aria-hidden="true"
          className="absolute top-0 left-0 right-0 h-52 pointer-events-none z-[1]"
          style={{
            background:
              'linear-gradient(180deg, hsl(var(--bg) / 0.95) 0%, hsl(var(--bg) / 0.4) 50%, hsl(var(--bg) / 0) 100%)',
          }}
        />
        {/* Bottom fade — ties hero to next section */}
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-0 right-0 h-72 pointer-events-none z-[1]"
          style={{
            background:
              'linear-gradient(0deg, hsl(var(--bg)) 0%, hsl(var(--bg) / 0.5) 30%, hsl(var(--bg) / 0) 100%)',
          }}
        />
        {/* Left wash for text contrast (desktop) — stronger now to keep H1 readable */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none hidden md:block z-[1]"
          style={{
            background:
              'linear-gradient(90deg, hsl(var(--bg) / 0.82) 0%, hsl(var(--bg) / 0.55) 30%, hsl(var(--bg) / 0.15) 55%, hsl(var(--bg) / 0) 75%)',
          }}
        />
        {/* Mobile: stronger top-down wash */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none md:hidden z-[1]"
          style={{
            background:
              'linear-gradient(180deg, hsl(var(--bg) / 0.78) 0%, hsl(var(--bg) / 0.25) 55%, hsl(var(--bg) / 0.6) 100%)',
          }}
        />
        {/* Vignette (animates in near end) */}
        <div
          className="hv-vignette absolute inset-0 pointer-events-none opacity-0 z-[1]"
          aria-hidden="true"
          style={{
            background:
              'radial-gradient(140% 90% at 50% 50%, transparent 30%, hsl(var(--ink) / 0.4) 100%)',
          }}
        />

        {/* Right-side floating tag — subtle premium detail */}
        <div className="hv-side-tag absolute top-28 right-8 md:right-20 z-10 hidden md:flex flex-col items-end gap-1 pointer-events-none">
          <div className="text-[10px] tracking-[0.25em] uppercase text-muted">
            Lille · France
          </div>
          <div className="flex items-center gap-2 text-xs text-ink">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse-soft" />
            <span className="font-medium">Disponible</span>
          </div>
        </div>

        {/* Text overlay — justify-end so content anchors at bottom and eyebrow
            never collides with the fixed nav at top, regardless of viewport.
            Tailles serrées en hauteur pour garantir aucun overflow vertical
            même sur 1366×768 ou 1920×1040 (1080p avec chrome navigateur). */}
        <div className="relative z-10 h-full flex flex-col justify-end pt-20 md:pt-24 lg:pt-28 pb-12 md:pb-16 lg:pb-20">
          <div className="hv-content-inner container">
            <p className="hv-eyebrow text-[11px] md:text-sm tracking-[0.18em] uppercase text-muted mb-4 md:mb-6 lg:mb-8 flex items-center gap-3 flex-wrap">
              <span className="inline-block w-6 md:w-8 h-px bg-ink/40 shrink-0" />
              <span>Automatisation IA pour PME du BTP &amp; services techniques</span>
            </p>

            <h1
              className="font-medium tracking-[-0.04em] max-w-[18ch] mb-4 md:mb-6 lg:mb-8 text-balance"
              style={{
                // Capé par le minimum entre 6.5vw et 9.5vh — garantit que le
                // H1 + le reste du contenu tient toujours dans la hauteur dispo.
                fontSize: 'clamp(2.25rem, min(6.5vw, 9.5vh), 6.25rem)',
                lineHeight: '0.95',
                letterSpacing: '-0.04em',
              }}
            >
              <HVHeadline />
            </h1>

            <p className="hv-sub max-w-[54ch] text-base md:text-lg text-ink/75 leading-relaxed mb-5 md:mb-7 lg:mb-8 text-pretty">
              Vos équipes testent gratuitement sur un AO de votre choix —
              système livré en 48 heures, puis 2 heures par AO en utilisation.
              Vous répondez à 4 à 5 fois plus de dossiers, sans recruter. Vous
              payez uniquement si vous gardez.
            </p>

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4 mb-5 md:mb-7 lg:mb-8">
              <span onClick={() => track('cta_hero_clicked')}>
                <MagneticCTA
                  href={`#${SECTION_IDS.booking}`}
                  strength={0.35}
                  className="hv-cta h-14 px-8 rounded-full bg-ink text-bg text-base font-medium hover:bg-accent transition-colors group"
                >
                  <span>Diagnostic gratuit (20 min)</span>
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
                </MagneticCTA>
              </span>
              <a
                href={`#${SECTION_IDS.cases}`}
                onClick={() => track('cta_cases_clicked')}
                className="hv-cta inline-flex items-center justify-center gap-2 h-14 px-6 rounded-full text-ink text-base font-medium hover:bg-ink/5 transition group"
              >
                <span className="underline-offset-4 group-hover:underline">
                  Voir 3 cas réels
                </span>
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-x-8 gap-y-3 text-xs md:text-sm text-muted">
              <span className="hv-meta inline-flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse-soft" />
                Réponse sous 24h
              </span>
              <span className="hv-meta inline-flex items-center gap-2">
                <Dot /> Livraison en 48h
              </span>
              <span className="hv-meta inline-flex items-center gap-2">
                <Dot /> 2h par AO en utilisation
              </span>
              <span className="hv-meta inline-flex items-center gap-2">
                <Dot /> NDA standard
              </span>
            </div>
          </div>
        </div>

        {/* Bottom-left timestamp — Linear-style human touch */}
        <HeroTimestamp />

        {/* Scroll cue */}
        <div
          className="hv-scroll-cue absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-3 text-[10px] tracking-[0.3em] uppercase text-muted"
          aria-hidden="true"
        >
          <span>Scroll</span>
          <span className="hv-cue-bar block w-px h-10 bg-ink/40 origin-top" />
        </div>
      </div>
    </section>
  );
}

function Dot() {
  return (
    <span
      className="inline-block w-1 h-1 rounded-full bg-muted/50"
      aria-hidden="true"
    />
  );
}

function HeroTimestamp() {
  // Live Lille time — updates every 30s. Subtle premium detail à la Linear.
  // IMPORTANT: on ne calcule l'heure QUE après mount côté client. Sinon le
  // rendu serveur (heure à T) diffère du rendu client (heure à T + qq ms /
  // qq minutes), ce qui produit une hydration error React.
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const id = window.setInterval(() => setNow(new Date()), 30_000);
    return () => window.clearInterval(id);
  }, []);

  // Placeholder pendant SSR + avant le premier setState client
  if (!now) {
    return (
      <div className="hv-side-tag absolute bottom-8 left-8 md:left-16 z-10 hidden md:flex flex-col gap-1 pointer-events-none">
        <div className="text-[10px] tracking-[0.25em] uppercase text-muted">
          Heure de Lille
        </div>
        <div className="font-mono text-xs text-ink/40 tabular-nums tracking-tight">
          —— · ——:——
        </div>
      </div>
    );
  }

  const fmt = new Intl.DateTimeFormat('fr-FR', {
    timeZone: 'Europe/Paris',
    weekday: 'long',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });
  const parts = fmt.formatToParts(now);
  const day = parts.find((p) => p.type === 'weekday')?.value ?? '';
  const hour = parts.find((p) => p.type === 'hour')?.value ?? '';
  const minute = parts.find((p) => p.type === 'minute')?.value ?? '';

  return (
    <div className="hv-side-tag absolute bottom-8 left-8 md:left-16 z-10 hidden md:flex flex-col gap-1 pointer-events-none">
      <div className="text-[10px] tracking-[0.25em] uppercase text-muted">
        Heure de Lille
      </div>
      <div className="font-mono text-xs text-ink tabular-nums tracking-tight">
        {day.charAt(0).toUpperCase() + day.slice(1)} · {hour}:{minute}
      </div>
    </div>
  );
}

function HVHeadline() {
  return (
    <span className="block">
      {/* Line 1 */}
      <span className="hv-line-1 block">
        {['Dites-moi', 'quels', 'appels', 'd’offres'].map((w) => (
          <span
            key={w}
            className="hv-word inline-block mr-[0.22em] will-change-transform"
          >
            {w}
          </span>
        ))}
      </span>

      {/* Line 2 — italic phrase with DrawSVG underline on "perdez" */}
      <span className="hv-line-2 block">
        <span className="hv-word inline-block mr-[0.22em] font-serif italic">
          vous
        </span>
        <span className="hv-word inline-block mr-[0.22em] font-serif italic relative">
          <span className="relative inline-block">
            perdez
            <svg
              className="hv-underline absolute left-0 right-0 -bottom-2 md:-bottom-3 w-full"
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
        <span className="hv-word inline-block mr-[0.22em] font-serif italic">
          sans répondre.
        </span>
      </span>

      {/* Line 3 */}
      <span className="hv-line-3 block">
        {['Je', 'vous', 'les', 'fais', 'gagner.'].map((w) => (
          <span
            key={w}
            className="hv-word inline-block mr-[0.22em] will-change-transform"
          >
            {w}
          </span>
        ))}
      </span>
    </span>
  );
}
