import { SectionShell } from '@/components/SectionShell';

const KPIS = [
  {
    figure: '5–7',
    unit: 'jours',
    label: 'Pour rédiger un dossier AO bien fait — temps cumulé sur l\'équipe.',
  },
  {
    figure: '3',
    unit: 'personnes',
    label: 'Mobilisées en parallèle : conducteur de travaux, chargé d\'études, dirigeant.',
  },
  {
    figure: '70 %',
    unit: 'des AO',
    label: 'Reçus mais non traités, par manque de temps. Perdus par défaut.',
  },
];

export function Constat() {
  return (
    <SectionShell
      id="constat"
      numeral="I"
      eyebrow="Le constat"
      title={
        <>
          Vous recevez plus d&apos;appels d&apos;offres{' '}
          <span className="font-serif italic text-ochre">
            que vous n&apos;avez le temps d&apos;en traiter.
          </span>
        </>
      }
    >
      {/* Bloc texte éditorial — sans bullets, ton magazine */}
      <div className="reveal max-w-3xl space-y-6 md:space-y-7 text-base md:text-lg text-navy/85 leading-relaxed text-pretty mb-20 md:mb-28">
        <p>
          Rédiger une réponse correcte à un appel d&apos;offres prend
          aujourd&apos;hui entre cinq et sept jours, étalés sur deux semaines.
          C&apos;est du temps cumulé : le conducteur de travaux qui décrit la
          méthodologie, le chargé d&apos;études qui compose le mémoire
          technique, le dirigeant qui valide et signe.
        </p>
        <p>
          Le résultat : sur dix dossiers reçus, vous en répondez deux ou
          trois. Les sept autres partent sans vous, par défaut — pas parce
          qu&apos;ils ne vous correspondaient pas, mais parce que la fenêtre
          était trop courte pour mobiliser l&apos;équipe.
        </p>
        <p className="font-serif italic text-navy/95">
          Et chaque dossier travaillé l&apos;est sans garantie de retour.
          C&apos;est l&apos;équation que ce site vient corriger.
        </p>
      </div>

      {/* KPI cards — chiffres XL serif, label sobre */}
      <div className="grid md:grid-cols-3 gap-px bg-line border border-line">
        {KPIS.map((k, i) => (
          <article
            key={i}
            className="reveal bg-ivory p-8 md:p-10 lg:p-12 flex flex-col"
            style={{ transitionDelay: `${i * 80}ms` }}
          >
            <div className="font-mono text-[10px] md:text-[11px] tracking-[0.22em] uppercase text-muted mb-6">
              {(i + 1).toString().padStart(2, '0')}
            </div>
            <div className="font-serif font-medium leading-none mb-3 flex items-baseline gap-2"
                 style={{ fontSize: 'clamp(3.5rem, 7vw, 6rem)' }}>
              {k.figure}
              <span className="font-sans text-base md:text-lg text-muted not-italic">
                {k.unit}
              </span>
            </div>
            <p className="text-sm md:text-base text-navy/75 leading-relaxed text-pretty">
              {k.label}
            </p>
          </article>
        ))}
      </div>
    </SectionShell>
  );
}
