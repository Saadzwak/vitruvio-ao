'use client';

import { useEffect, useRef, useState } from 'react';
import Cal, { getCalApi } from '@calcom/embed-react';
import { useGSAP } from '@gsap/react';
import { gsap } from '@/lib/gsap';
import { track } from '@/lib/track';

/**
 * Extrait le calLink (la partie après cal.com/) à partir d'une URL booking.
 *   "https://cal.com/saad-el-babidi-1f1fdg/diagnostic-20-min"
 *     → "saad-el-babidi-1f1fdg/diagnostic-20-min"
 *
 * Robuste aux variations : avec/sans https, avec/sans www, slash final, query.
 */
function extractCalLink(rawUrl: string | undefined): string | null {
  if (!rawUrl) return null;
  try {
    // Si l'utilisateur a renseigné juste "username/event", on accepte.
    if (!rawUrl.includes('://') && !rawUrl.startsWith('//')) {
      return rawUrl.replace(/^\/+|\/+$/g, '');
    }
    const url = new URL(rawUrl);
    if (!url.hostname.includes('cal.com')) return null;
    return url.pathname.replace(/^\/+|\/+$/g, '') || null;
  } catch {
    return null;
  }
}

export function BookingEmbed() {
  const url = process.env.NEXT_PUBLIC_BOOKING_URL;
  const calLink = extractCalLink(url);

  if (!calLink) {
    return <BookingPlaceholder />;
  }

  return <BookingCalEmbed calLink={calLink} />;
}

/* ─────────────────────────────────────────────────────────────────────────
 * Embed Cal.com — actif quand NEXT_PUBLIC_BOOKING_URL est rempli
 * ───────────────────────────────────────────────────────────────────────── */

function BookingCalEmbed({ calLink }: { calLink: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [loaded, setLoaded] = useState(false);

  // Initialisation de l'API Cal.com : thème, brand color, listener bookingSuccessful
  useEffect(() => {
    let mounted = true;
    (async () => {
      const cal = await getCalApi();
      if (!mounted) return;

      cal('ui', {
        theme: 'light',
        cssVarsPerTheme: {
          light: { 'cal-brand': '#4338CA' },
          dark: { 'cal-brand': '#4338CA' },
        },
        hideEventTypeDetails: false,
        layout: 'month_view',
      });

      // Track booking confirmé
      cal('on', {
        action: 'bookingSuccessful',
        callback: (e: unknown) => {
          // L'event payload Cal.com a une forme { detail: { data: { booking, eventType, organizer, responses, ... } } }
          let metier: string | undefined;
          let email: string | undefined;
          try {
            const payload = e as {
              detail?: {
                data?: {
                  responses?: Record<string, { value: unknown }> | null;
                  email?: string;
                };
              };
            };
            const responses = payload?.detail?.data?.responses ?? null;
            email = payload?.detail?.data?.email;
            if (responses) {
              const metierResponse =
                responses['Métier'] ??
                responses['metier'] ??
                responses['Metier'] ??
                responses['Job'];
              if (metierResponse && typeof metierResponse.value === 'string') {
                metier = metierResponse.value;
              }
            }
          } catch {
            /* ignore parse */
          }

          track('booking_completed', {
            metier: metier ?? 'unknown',
            email: email ?? 'unknown',
          });
        },
      });

      // Track view loaded
      cal('on', {
        action: 'linkReady',
        callback: () => {
          setLoaded(true);
        },
      });
    })();

    return () => {
      mounted = false;
    };
  }, []);

  // Fallback : si aucun event Cal n'arrive en 2.5s, on affiche quand même
  // (l'iframe est probablement chargée mais Cal n'a pas envoyé l'event).
  useEffect(() => {
    const id = window.setTimeout(() => setLoaded(true), 2500);
    return () => window.clearTimeout(id);
  }, []);

  return (
    <div ref={containerRef} className="relative w-full">
      {/* Loader pendant le chargement de l'iframe */}
      {!loaded && <BookingLoader />}

      <div
        className={`relative w-full overflow-hidden rounded-2xl border border-line bg-surface transition-opacity duration-500 ${
          loaded ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <Cal
          calLink={calLink}
          style={{
            width: '100%',
            height: '700px',
            overflow: 'auto',
          }}
          config={{
            layout: 'month_view',
            theme: 'light',
          }}
        />
      </div>

      {/* Hauteur mobile distincte */}
      <style jsx>{`
        @media (max-width: 767px) {
          div :global(iframe) {
            height: 600px !important;
          }
        }
      `}</style>
    </div>
  );
}

function BookingLoader() {
  return (
    <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-4 rounded-2xl bg-surface border border-line min-h-[700px] md:min-h-[700px]">
      <div className="flex items-center gap-2 text-[10px] tracking-[0.25em] uppercase text-muted">
        <span className="relative flex w-2 h-2">
          <span className="absolute inset-0 rounded-full bg-accent animate-ping opacity-60" />
          <span className="relative inline-block w-2 h-2 rounded-full bg-accent" />
        </span>
        Chargement de l&apos;agenda
      </div>
      <div className="flex gap-1.5">
        <span className="w-2 h-2 rounded-full bg-ink/20 animate-pulse-soft" style={{ animationDelay: '0s' }} />
        <span className="w-2 h-2 rounded-full bg-ink/30 animate-pulse-soft" style={{ animationDelay: '0.15s' }} />
        <span className="w-2 h-2 rounded-full bg-ink/40 animate-pulse-soft" style={{ animationDelay: '0.3s' }} />
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────────────
 * Placeholder — affiché quand NEXT_PUBLIC_BOOKING_URL est vide
 * ───────────────────────────────────────────────────────────────────────── */

function BookingPlaceholder() {
  const containerRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLSpanElement>(null);
  const [notified, setNotified] = useState(false);

  useGSAP(
    () => {
      const ring = ringRef.current;
      if (!ring) return;

      gsap.fromTo(
        ring,
        { scale: 1, autoAlpha: 0.4 },
        {
          scale: 1.55,
          autoAlpha: 0,
          duration: 1.6,
          repeat: -1,
          ease: 'power2.out',
        },
      );
    },
    { scope: containerRef },
  );

  return (
    <div
      ref={containerRef}
      className="relative w-full max-w-2xl mx-auto rounded-2xl border border-dashed border-line bg-surface/60 p-10 md:p-14 text-center"
    >
      <div className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-accent mb-5">
        <span className="w-2 h-2 rounded-full bg-accent animate-pulse-soft" />
        Agenda en cours d&apos;ouverture
      </div>
      <p className="text-base md:text-lg text-ink leading-relaxed mb-7 max-w-md mx-auto">
        En attendant que l&apos;agenda public soit disponible, écrivez-moi
        directement ce qui vous fait perdre du temps. Je vous rappelle sous 24h.
      </p>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
        <span className="relative inline-flex">
          <span
            ref={ringRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-full border-2 border-accent will-change-transform"
          />
          <button
            type="button"
            disabled={notified}
            onClick={() => setNotified(true)}
            className="relative inline-flex items-center justify-center gap-2 h-11 px-6 rounded-full bg-ink text-bg text-sm font-medium hover:bg-ink/90 active:scale-[0.98] transition disabled:opacity-60"
          >
            {notified ? (
              <>
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path
                    d="M3 7l3 3 5-6"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                Vous serez notifié
              </>
            ) : (
              "Notifie-moi quand l'agenda sera ouvert"
            )}
          </button>
        </span>

        <a
          href="mailto:saad.el.babidi@gmail.com"
          className="text-sm text-muted hover:text-ink transition-colors"
        >
          Écrire directement par email
        </a>
      </div>

      <p className="mt-6 text-xs text-muted">
        TODO : remplir <code className="font-mono text-[11px]">NEXT_PUBLIC_BOOKING_URL</code>{' '}
        dans <code className="font-mono text-[11px]">.env.local</code> pour activer l&apos;embed Cal.com.
      </p>
    </div>
  );
}
