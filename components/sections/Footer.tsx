import { BookCalButton } from '@/components/BookCalButton';

export function Footer() {
  const year = 2026;

  return (
    <footer className="relative bg-navy text-ivory pt-24 md:pt-32 lg:pt-40 pb-10 border-t border-ivory/15 overflow-hidden">
      <div className="container">
        {/* Mot du dirigeant — bloc éditorial dense */}
        <div className="reveal max-w-3xl mb-20 md:mb-28">
          <p className="font-mono text-[11px] md:text-xs tracking-[0.22em] uppercase text-ochre mb-5 inline-flex items-center gap-3">
            <span className="inline-block w-6 h-px bg-ochre" />
            Mot du dirigeant
          </p>
          <h2 className="font-serif text-display-md font-medium tracking-tight leading-[1.05] mb-8 text-balance">
            J&apos;ai construit Vitruvio AO pour{' '}
            <span className="font-serif italic text-ochre">arrêter de voir</span>{' '}
            des PME solides perdre des marchés par manque de temps.
          </h2>

          <div className="space-y-6 text-base md:text-lg text-ivory/75 leading-relaxed text-pretty">
            <p>
              En accompagnant des cabinets professionnels sur leurs flux
              documentaires, j&apos;ai vu le même schéma se répéter dans le
              BTP : des entreprises rigoureuses, avec des références solides
              et un savoir-faire réel, qui répondent à 20 % des AO qu&apos;elles
              reçoivent — pas par manque de compétitivité, par manque de
              bande passante.
            </p>
            <p>
              Vitruvio AO est ma réponse : un système qui s&apos;empare de
              toute la mécanique répétitive de la rédaction et laisse vos
              équipes faire ce qu&apos;elles font le mieux — relire, ajuster,
              décider. Construit sur mesure, traité ensemble sur un premier
              dossier réel, sans engagement.
            </p>
            <p className="font-serif italic text-ivory">
              — Saad EL BABIDI, fondateur, Lille.
            </p>
          </div>
        </div>

        {/* CTA final — répétition du booking */}
        <div className="reveal max-w-3xl mb-20 md:mb-28 border-t border-ivory/15 pt-12 md:pt-16">
          <p className="font-mono text-[11px] md:text-xs tracking-[0.22em] uppercase text-ochre mb-5">
            Prochaine étape
          </p>
          <h3 className="font-serif text-3xl md:text-4xl lg:text-5xl font-medium tracking-tight leading-tight mb-7 text-balance">
            On regarde votre cas en{' '}
            <span className="font-serif italic text-ochre">15 minutes ?</span>
          </h3>
          <BookCalButton variant="primary" className="!bg-ochre !text-navy hover:!bg-ivory">
            Réserver maintenant
          </BookCalButton>
        </div>

        {/* Cols liens */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 md:gap-8 mb-16 md:mb-20 border-t border-ivory/15 pt-12">
          <div>
            <div className="font-mono text-[10px] tracking-[0.22em] uppercase text-ivory/50 mb-5">
              Sections
            </div>
            <ul className="space-y-3 text-sm">
              {[
                ['#constat', 'Le constat'],
                ['#solution', 'La solution'],
                ['#pour-qui', 'Pour qui'],
                ['#modele', 'Modèle'],
              ].map(([href, label]) => (
                <li key={href}>
                  <a
                    href={href}
                    className="text-ivory/80 hover:text-ochre transition-colors"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <div className="font-mono text-[10px] tracking-[0.22em] uppercase text-ivory/50 mb-5">
              Confiance
            </div>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href="#securite"
                  className="text-ivory/80 hover:text-ochre transition-colors"
                >
                  Sécurité · RGPD
                </a>
              </li>
              <li>
                <a
                  href="#faq"
                  className="text-ivory/80 hover:text-ochre transition-colors"
                >
                  FAQ
                </a>
              </li>
            </ul>
          </div>
          <div>
            <div className="font-mono text-[10px] tracking-[0.22em] uppercase text-ivory/50 mb-5">
              Contact
            </div>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href="mailto:saad.el.babidi@gmail.com"
                  className="text-ivory/80 hover:text-ochre transition-colors break-all"
                >
                  saad.el.babidi@gmail.com
                </a>
              </li>
              <li className="text-ivory/60">Lille · France</li>
            </ul>
          </div>
          <div>
            <div className="font-mono text-[10px] tracking-[0.22em] uppercase text-ivory/50 mb-5">
              Projet mère
            </div>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href="https://vitruvio.world"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ivory/80 hover:text-ochre transition-colors inline-flex items-center gap-1.5"
                >
                  ← vitruvio.world
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Wordmark italique sobre */}
        <div className="reveal mb-10 md:mb-14 select-none">
          <div
            className="font-serif italic leading-[0.85] tracking-[-0.04em] text-ivory/95"
            style={{ fontSize: 'clamp(4rem, 16vw, 14rem)' }}
            aria-hidden="true"
          >
            Vitruvio <span className="text-ochre">AO</span>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 pt-8 border-t border-ivory/15 font-mono text-[10px] md:text-[11px] tracking-[0.05em] text-ivory/50">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span>© {year} Vitruvio AO</span>
            <span className="text-ivory/30">·</span>
            <span>Saad EL BABIDI</span>
            <span className="text-ivory/30">·</span>
            <span>Tous droits réservés</span>
          </div>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span>Hauts-de-France</span>
            <span className="text-ivory/30">·</span>
            <span>Conçu et développé à Lille</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
