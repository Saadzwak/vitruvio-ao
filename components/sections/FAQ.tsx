'use client';

import { useState } from 'react';
import { SectionShell } from '@/components/SectionShell';

const FAQS = [
  {
    q: 'Concrètement, vous remplacez nos chargés d\'études ?',
    a: "Non. Le système produit une première version structurée du mémoire technique. Vos chargés d'études relisent, ajustent les passages spécifiques, valident. Ils passent de 5 jours d'écriture à quelques heures de relecture — leur expertise reste centrale, mais elle s'applique sur du contenu déjà mis en forme.",
  },
  {
    q: 'Combien d\'AO faut-il par an pour que ça soit pertinent ?',
    a: "À partir d'une dizaine d'AO traités par an, l'investissement temps de la mise en place est rentabilisé sous 4 à 6 mois. En dessous, on en discute — il y a des cas où ça reste pertinent (gros AO ponctuels à enjeu fort), d'autres où ça ne l'est pas. Je le dis franchement en appel.",
  },
  {
    q: 'Combien de temps prend la mise en place ?',
    a: "Le premier dossier traité ensemble sort en 48 à 72 heures après réception du DCE et de vos références. Si vous décidez de continuer, le système permanent est livré sous 2 à 4 semaines selon le volume de documents à ingérer.",
  },
  {
    q: 'Et si la sortie ne ressemble pas à nos rédactions actuelles ?',
    a: "Le système est calibré sur vos mémoires précédents — votre tonalité, votre structure, vos formules récurrentes. La première sortie n'est jamais à 100 % juste, mais elle est à 70-80 %. Le travail des deux premières missions sert justement à affiner.",
  },
  {
    q: 'Vous travaillez seul ou en équipe ?',
    a: "Seul. Vous traitez avec moi du diagnostic à la livraison, sans intermédiaire commercial. C'est un choix : il vaut mieux un interlocuteur unique qui maîtrise votre dossier qu'une chaîne de référents qui se passent le ticket.",
  },
  {
    q: 'Que se passe-t-il si vous êtes indisponible ?',
    a: "Toute la chaîne est documentée et archivée chez vous. En cas d'indisponibilité prolongée, vous récupérez les modèles, les prompts et la configuration — vos équipes ou un autre prestataire peuvent reprendre la main sans repartir de zéro.",
  },
];

export function FAQ() {
  return (
    <SectionShell
      id="faq"
      numeral="VI"
      eyebrow="Questions"
      title={
        <>
          Ce que les autres dirigeants{' '}
          <span className="font-serif italic text-ochre">m&apos;ont demandé.</span>
        </>
      }
    >
      <div className="max-w-3xl">
        <FAQList />
      </div>
    </SectionShell>
  );
}

function FAQList() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <ul className="border-t border-line">
      {FAQS.map((item, i) => {
        const isOpen = open === i;
        return (
          <li key={item.q} className="reveal border-b border-line">
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : i)}
              className="w-full flex items-start justify-between gap-6 py-6 md:py-8 text-left group"
              aria-expanded={isOpen}
            >
              <h3 className="font-serif text-lg md:text-xl lg:text-2xl font-medium tracking-tight leading-tight pr-4 group-hover:text-ochre transition-colors">
                {item.q}
              </h3>
              <span
                className="font-serif italic text-ochre text-2xl md:text-3xl leading-none mt-1 transition-transform duration-300"
                style={{ transform: isOpen ? 'rotate(45deg)' : 'rotate(0deg)' }}
                aria-hidden="true"
              >
                +
              </span>
            </button>
            <div
              className="grid transition-[grid-template-rows] duration-300 ease-out"
              style={{
                gridTemplateRows: isOpen ? '1fr' : '0fr',
              }}
            >
              <div className="overflow-hidden">
                <p className="pb-7 md:pb-8 pr-10 text-base md:text-lg text-navy/75 leading-relaxed text-pretty">
                  {item.a}
                </p>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
