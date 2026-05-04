'use client';

import { useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, ScrollTrigger, revealOnEnter } from '@/lib/gsap';
import { SECTION_IDS } from '@/lib/utils';

const FAQS = [
  {
    q: 'Combien ça coûte ?',
    a: "Vous ne payez que si vous gardez le système. Vos équipes testent gratuitement sur un AO de votre choix. Le tarif ensuite dépend du volume — à partir de quelques centaines d'euros par dossier, ou en forfait selon votre cadence. Devis fixe avant signature, jamais avant le diagnostic.",
  },
  {
    q: 'Mes données et nos références chantier restent-elles confidentielles ?',
    a: "Oui. NDA signé avant tout échange de documents réels. Vos DCE, mémoires précédents et références ne sont jamais utilisés pour entraîner un modèle public. Sur demande, je peux travailler directement sur votre infrastructure, pour que rien ne quitte vos serveurs.",
  },
  {
    q: 'Vraiment livré en 48h, puis 2 heures par AO ?',
    a: "Oui, deux durées différentes. La livraison de l'outil sur mesure prend 48 heures à partir du moment où je reçois votre AO test et vos références. Une fois l'outil installé chez vous, vos équipes traitent chaque AO en 2 heures — du DCE à la première version exploitable. Pour des configurations plus complexes (intégration à un logiciel métier), un délai supplémentaire est annoncé en amont.",
  },
];

export function FAQ() {
  const sectionRef = useRef<HTMLElement>(null);
  const [open, setOpen] = useState<number | null>(0);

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
            gsap.set(['.faq-eyebrow', '.faq-title', '.faq-item'], { autoAlpha: 1, y: 0 });
            return;
          }

          revealOnEnter('.faq-eyebrow', { y: 16, autoAlpha: 0, duration: 0.6 });
          revealOnEnter('.faq-title', { y: 24, autoAlpha: 0, duration: 0.8 });
          revealOnEnter('.faq-item', {
            y: 16, autoAlpha: 0, duration: 0.5, stagger: 0.06,
          });
        },
      );
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      id={SECTION_IDS.faq}
      className="relative py-20 md:py-32 lg:py-40 border-t border-line/60"
    >
      <div className="container max-w-3xl">
        <div className="mb-16 md:mb-20 text-center">
          <p className="faq-eyebrow text-xs md:text-sm tracking-[0.15em] uppercase text-muted mb-6 inline-flex items-center gap-3">
            <span className="inline-block w-6 h-px bg-ink/40" />
            Questions
            <span className="inline-block w-6 h-px bg-ink/40" />
          </p>
          <h2 className="faq-title text-display-lg font-medium tracking-tight text-balance">
            Tout ce que vous{' '}
            <span className="font-serif italic">vous demandez.</span>
          </h2>
        </div>

        <div className="faq-list divide-y divide-line border-t border-b border-line">
          {FAQS.map((item, i) => (
            <FAQItem
              key={item.q}
              item={item}
              isOpen={open === i}
              onToggle={() => setOpen(open === i ? null : i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQItem({
  item,
  isOpen,
  onToggle,
}: {
  item: { q: string; a: string };
  isOpen: boolean;
  onToggle: () => void;
}) {
  const answerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const chevronRef = useRef<SVGSVGElement>(null);

  useGSAP(
    () => {
      const wrapper = answerRef.current;
      const inner = innerRef.current;
      const chevron = chevronRef.current;
      if (!wrapper || !inner) return;

      // Init: collapsed
      gsap.set(wrapper, { height: isOpen ? 'auto' : 0 });

      // Animate height transitions when isOpen flips
      if (isOpen) {
        gsap.set(wrapper, { height: 'auto' });
        const target = wrapper.offsetHeight;
        gsap.fromTo(
          wrapper,
          { height: 0 },
          { height: target, duration: 0.45, ease: 'power3.out' },
        );

        // Stagger the words inside for a subtle reveal
        const words = inner.querySelectorAll<HTMLElement>('.faq-word');
        if (words.length) {
          gsap.fromTo(
            words,
            { y: 8, autoAlpha: 0 },
            {
              y: 0,
              autoAlpha: 1,
              duration: 0.3,
              ease: 'power2.out',
              stagger: 0.012,
            },
          );
        }
      } else {
        gsap.to(wrapper, {
          height: 0,
          duration: 0.35,
          ease: 'power3.inOut',
        });
      }

      if (chevron) {
        gsap.to(chevron, {
          rotate: isOpen ? 180 : 0,
          duration: 0.4,
          ease: 'power3.inOut',
        });
      }

      // Refresh ScrollTrigger after layout shift
      const id = window.setTimeout(() => ScrollTrigger.refresh(), 500);
      return () => window.clearTimeout(id);
    },
    { dependencies: [isOpen] },
  );

  return (
    <div className="faq-item">
      <button
        type="button"
        onClick={onToggle}
        className="w-full flex items-center justify-between gap-6 py-6 md:py-8 text-left group"
        aria-expanded={isOpen}
      >
        <span className="text-lg md:text-xl font-medium tracking-tight pr-8 leading-snug group-hover:text-accent transition-colors">
          {item.q}
        </span>
        <svg
          ref={chevronRef}
          width="20"
          height="20"
          viewBox="0 0 20 20"
          fill="none"
          className="shrink-0 text-muted group-hover:text-ink transition-colors"
          aria-hidden="true"
        >
          <path
            d="M5 8l5 5 5-5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      <div ref={answerRef} className="overflow-hidden">
        <div ref={innerRef} className="pb-7 md:pb-8 pr-8 text-base text-muted leading-relaxed text-pretty">
          {item.a.split(' ').map((word, idx) => (
            <span key={idx} className="faq-word inline-block mr-[0.25em]">
              {word}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
