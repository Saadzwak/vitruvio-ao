'use client';

import { useEffect, useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from '@/lib/gsap';
import { SECTION_IDS } from '@/lib/utils';

/**
 * Méthode V2 — métaphore reçu / facture imprimée.
 *
 * Pourquoi : la méthode du cabinet repose sur "0€ avant que vous gardiez".
 * Un reçu vertical (style ticket de caisse thermique) rend ce mantra LITTÉRAL
 * et visuel, sans qu'on ait à le marteler en copy. Bonus : un ticket EST
 * nativement vertical, donc le mobile ne demande aucune adaptation.
 *
 * Animations : impression "ligne par ligne" au scroll (séquentielle),
 * tampon TOTAL en final. prefers-reduced-motion respecté.
 *
 * Pour revenir à la timeline classique : changer l'import dans app/page.tsx
 * (HowItWorksV2 → HowItWorks).
 */

const STEPS = [
  {
    n: '01',
    label: 'On parle 15 minutes',
    desc: "Vous me décrivez vos types d'AO récurrents et vos contraintes.",
    price: '0,00 €',
  },
  {
    n: '02',
    label: 'Je traite votre prochain AO',
    desc: 'Gratuitement, sur un dossier réel à venir. Sortie en 48 à 72 heures.',
    price: '0,00 €',
  },
  {
    n: '03',
    label: 'Vos équipes relisent',
    desc: "Pas de réécriture depuis zéro — juste de la relecture sur une première version qui ressemble déjà à du vous.",
    price: '0,00 €',
  },
  {
    n: '04',
    label: 'Vous décidez',
    desc: "Si la sortie tient la route, on construit le système permanent. Sinon, on se quitte sans frais.",
    price: 'À décider',
  },
];

export function HowItWorksV2() {
  const sectionRef = useRef<HTMLElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const [serial, setSerial] = useState<string>('VAO-————-————');
  const [today, setToday] = useState<string>('—— / —— / ————');

  // Numéro de série + date — calculés client-side pour éviter hydration mismatch
  useEffect(() => {
    const d = new Date();
    const yyyy = d.getFullYear();
    const mm = (d.getMonth() + 1).toString().padStart(2, '0');
    const dd = d.getDate().toString().padStart(2, '0');
    setToday(`${dd} / ${mm} / ${yyyy}`);

    // Numéro déterministe basé sur la date du jour (pas de Math.random qui re-roll
    // à chaque render et casse l'hydration)
    const seed = d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate();
    const tail = ((seed * 9301 + 49297) % 233280).toString().padStart(5, '0');
    setSerial(`VAO-${yyyy}${mm}${dd}-${tail}`);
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
            gsap.set(['.rcp-line', '.rcp-stamp', '.huge-48-char', '.huge-grat-word'], {
              autoAlpha: 1, y: 0, scale: 1,
            });
            if (counterRef.current) counterRef.current.textContent = '48:00:00';
            return;
          }

          // Effet "impression thermique" : chaque ligne du reçu apparaît
          // séquentiellement quand le ticket entre dans le viewport. Stagger
          // court (0.06s) pour que ça aille vite — on imite une imprimante
          // thermique réelle, pas un fax des années 90.
          gsap.from('.rcp-line', {
            y: 8,
            autoAlpha: 0,
            duration: 0.35,
            stagger: 0.06,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: '.rcp-paper',
              start: 'top 75%',
              once: true,
            },
          });

          // Tampon TOTAL — entrée plus tardive avec rebond
          gsap.from('.rcp-stamp', {
            scale: 0.6,
            rotate: -12,
            autoAlpha: 0,
            duration: 0.7,
            ease: 'back.out(1.6)',
            scrollTrigger: {
              trigger: '.rcp-stamp',
              start: 'top 85%',
              once: true,
            },
          });

          // Bloc 48h — chars du nombre + mots de "gratuitement"
          gsap.from('.huge-48-char', {
            y: 80,
            autoAlpha: 0,
            duration: 1.0,
            stagger: 0.06,
            ease: 'power4.out',
            scrollTrigger: {
              trigger: '.huge-48-block',
              start: 'top 85%',
              once: true,
            },
          });

          gsap.from('.huge-grat-word', {
            y: 32,
            autoAlpha: 0,
            duration: 0.8,
            stagger: 0.08,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: '.huge-48-block',
              start: 'top 80%',
              once: true,
            },
          });

          // Compteur 72:00:00 → 48:00:00 — démarre quand le bloc est visible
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
        },
      );
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      id={SECTION_IDS.how}
      className="relative py-20 md:py-32 lg:py-40 border-t border-line/60 bg-surface/40"
    >
      <div className="container">
        {/* En-tête section — copy minimal, le ticket parle de lui-même */}
        <div className="max-w-3xl mb-14 md:mb-20 text-center mx-auto">
          <p className="rcp-line text-xs md:text-sm tracking-[0.15em] uppercase text-muted mb-6 inline-flex items-center gap-3">
            <span className="inline-block w-6 h-px bg-ink/40" />
            Méthode
            <span className="inline-block w-6 h-px bg-ink/40" />
          </p>
          <h2 className="rcp-line text-display-lg font-medium tracking-tight text-balance">
            Mon offre est{' '}
            <span className="font-serif italic">simple.</span>
          </h2>
          <p className="rcp-line mt-6 text-base md:text-lg text-muted leading-relaxed text-pretty max-w-xl mx-auto">
            Voici votre reçu, avant même qu&apos;on parle.
          </p>
        </div>

        {/* TICKET DE REÇU */}
        <div className="rcp-paper relative max-w-md mx-auto bg-bg text-ink shadow-[0_24px_60px_-20px_rgba(0,0,0,0.18)]">
          {/* Bord haut zigzag (ticket déchiré) */}
          <PaperEdge position="top" />

          <div className="px-6 sm:px-8 py-8 font-mono text-[13px] leading-[1.65]">
            {/* Header reçu : marque + numéro + date */}
            <div className="rcp-line text-center mb-5">
              <div className="text-base font-semibold tracking-[0.18em]">
                VITRUVIO AO
              </div>
              <div className="text-[10px] tracking-[0.2em] uppercase text-muted mt-1">
                Hauts-de-France · Lille
              </div>
            </div>

            <div className="rcp-line text-[11px] text-muted mb-1 flex justify-between">
              <span>N°</span>
              <span className="tabular-nums">{serial}</span>
            </div>
            <div className="rcp-line text-[11px] text-muted mb-5 flex justify-between">
              <span>Date</span>
              <span className="tabular-nums">{today}</span>
            </div>

            <Sep />

            {/* Description prestation */}
            <div className="rcp-line text-center my-4">
              <div className="text-[10px] tracking-[0.2em] uppercase text-muted mb-1">
                Prestation
              </div>
              <div className="text-sm">
                Méthode standard <span className="text-muted">— 4 étapes</span>
              </div>
            </div>

            <Sep />

            {/* Lignes d'étapes */}
            <div className="my-4 space-y-5">
              {STEPS.map((step) => (
                <ReceiptItem key={step.n} step={step} />
              ))}
            </div>

            <Sep />

            {/* Sous-total / TVA / Total */}
            <div className="my-4 space-y-1.5 text-[12px]">
              <div className="rcp-line flex justify-between text-muted">
                <span>Sous-total</span>
                <span className="tabular-nums">0,00 €</span>
              </div>
              <div className="rcp-line flex justify-between text-muted">
                <span>TVA (20 %)</span>
                <span className="tabular-nums">0,00 €</span>
              </div>
            </div>

            <SepDouble />

            {/* TOTAL avec effet tampon */}
            <div className="rcp-line my-5 flex justify-between items-baseline relative">
              <span className="text-sm font-semibold tracking-wider uppercase">
                Total avant décision
              </span>
              <span className="text-2xl font-bold tabular-nums">0,00 €</span>

              {/* Tampon "GRATUIT" en surimpression légère */}
              <div
                className="rcp-stamp absolute -right-3 -top-6 sm:-right-6 sm:-top-7 pointer-events-none select-none"
                aria-hidden="true"
              >
                <div
                  className="px-3 py-1.5 border-2 border-accent rounded-md font-bold text-[11px] tracking-[0.18em] uppercase"
                  style={{
                    color: 'hsl(var(--accent))',
                    transform: 'rotate(-8deg)',
                    opacity: 0.92,
                  }}
                >
                  Gratuit
                </div>
              </div>
            </div>

            <Sep />

            {/* Footer reçu — assurances */}
            <div className="rcp-line mt-5 text-center text-[11px] text-muted leading-relaxed">
              <p>NDA standard signé avant tout échange de données réelles.</p>
              <p className="mt-1">
                Vos informations ne servent qu&apos;à vous.
              </p>
            </div>

            <div className="rcp-line mt-5 text-center text-[10px] tracking-[0.25em] uppercase text-muted">
              ★ Merci ★
            </div>

            {/* Faux code-barres */}
            <div className="rcp-line mt-5 flex flex-col items-center gap-1.5">
              <Barcode />
              <div className="text-[10px] font-mono tabular-nums text-muted">
                {serial}
              </div>
            </div>
          </div>

          {/* Bord bas zigzag */}
          <PaperEdge position="bottom" />
        </div>

        {/* Note en bas, hors ticket */}
        <p className="rcp-line mt-12 md:mt-16 max-w-xl mx-auto text-center text-sm text-muted leading-relaxed">
          Vous ne payez jamais avant d&apos;avoir testé. Et vous ne payez que si
          ça vous fait gagner du temps réel.
        </p>

        {/* Bloc 48h gratuitement — statement visuel après le ticket */}
        <div className="huge-48-block mt-24 md:mt-36 lg:mt-44 text-center">
          <p className="text-[10px] md:text-xs tracking-[0.25em] uppercase text-muted mb-4 md:mb-6">
            Délai de livraison standard
          </p>

          {/* "en" minuscule au-dessus du nombre */}
          <p
            className="huge-grat-word font-serif italic text-muted leading-none mb-2 md:mb-3"
            style={{ fontSize: 'clamp(1rem, 2vw, 1.5rem)' }}
          >
            en
          </p>

          {/* 48h ÉNORME */}
          <h3
            className="font-serif italic leading-none tracking-tight mb-3 md:mb-4 select-none"
            style={{ fontSize: 'clamp(5.5rem, min(26vw, 28vh), 22rem)' }}
            aria-label="48h, livrée gratuitement"
          >
            <span className="huge-48-char inline-block">4</span>
            <span className="huge-48-char inline-block">8</span>
            <span className="huge-48-char inline-block text-accent">h</span>
          </h3>

          {/* "livrée gratuitement." — gros, italic accent */}
          <p
            className="font-serif italic text-accent leading-[0.95] tracking-tight mb-12 select-none"
            style={{ fontSize: 'clamp(2rem, min(8vw, 10vh), 5.5rem)' }}
          >
            <span className="huge-grat-word inline-block mr-[0.18em]">livrée</span>
            <span className="huge-grat-word inline-block">gratuitement.</span>
          </p>

          {/* Compteur réel */}
          <div className="inline-flex flex-col items-center gap-2.5">
            <div className="text-[10px] tracking-[0.2em] uppercase text-muted">
              Compte à rebours réel
            </div>
            <div className="font-mono tabular-nums text-2xl md:text-3xl text-ink">
              <span ref={counterRef}>48:00:00</span>
            </div>
            <div className="text-sm text-muted max-w-md mt-2 leading-relaxed">
              Du moment où l&apos;on raccroche jusqu&apos;à la première version
              dans votre boîte mail.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────────── helpers ──────────────────────────── */

function ReceiptItem({ step }: { step: (typeof STEPS)[number] }) {
  const isFinal = step.price === 'À décider';
  return (
    <div className="rcp-line">
      <div className="flex items-baseline gap-3">
        <span className="text-[11px] tracking-[0.15em] text-accent shrink-0">
          {step.n}
        </span>
        <span className="text-[13px] font-medium uppercase tracking-tight flex-1 leading-tight">
          {step.label}
        </span>
        <span
          className={`text-[13px] tabular-nums shrink-0 ${
            isFinal ? 'italic text-muted' : 'font-semibold'
          }`}
        >
          {step.price}
        </span>
      </div>
      <p className="mt-1 ml-7 text-[11.5px] text-muted leading-snug text-pretty">
        {step.desc}
      </p>
    </div>
  );
}

function Sep() {
  // Ligne pointillée — séparateur classique de ticket
  return (
    <div
      aria-hidden="true"
      className="border-t border-dashed border-ink/25 my-1"
    />
  );
}

function SepDouble() {
  return (
    <div aria-hidden="true" className="my-1">
      <div className="border-t border-ink/40" />
      <div className="border-t border-ink/40 mt-[3px]" />
    </div>
  );
}

function PaperEdge({ position }: { position: 'top' | 'bottom' }) {
  // Bord déchiré en SVG triangulaire — donne l'illusion d'un ticket arraché
  const transform = position === 'top' ? 'rotate(180)' : '';
  return (
    <svg
      aria-hidden="true"
      className="block w-full h-3"
      preserveAspectRatio="none"
      viewBox="0 0 200 12"
      style={{ transform }}
    >
      <path
        d="M0 0 L0 6 L8 12 L16 6 L24 12 L32 6 L40 12 L48 6 L56 12 L64 6 L72 12 L80 6 L88 12 L96 6 L104 12 L112 6 L120 12 L128 6 L136 12 L144 6 L152 12 L160 6 L168 12 L176 6 L184 12 L192 6 L200 12 L200 0 Z"
        fill="hsl(var(--bg))"
      />
    </svg>
  );
}

function Barcode() {
  // Faux code-barres déterministe — alterne barres fines et épaisses pour
  // l'illusion sans utiliser une vraie lib EAN/UPC.
  const bars = [2, 4, 1, 3, 1, 2, 5, 1, 3, 2, 4, 1, 2, 3, 1, 4, 2, 1, 3, 5, 1, 2, 4, 1, 3, 2];
  return (
    <div
      aria-hidden="true"
      className="flex items-end gap-[2px] h-10"
    >
      {bars.map((w, i) => (
        <span
          key={i}
          className="bg-ink"
          style={{ width: `${w}px`, height: '100%' }}
        />
      ))}
    </div>
  );
}
