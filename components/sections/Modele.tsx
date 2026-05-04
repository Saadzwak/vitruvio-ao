import { BookCalButton } from '@/components/BookCalButton';
import { SectionShell } from '@/components/SectionShell';

export function Modele() {
  return (
    <SectionShell
      id="modele"
      numeral="IV"
      eyebrow="Modèle"
      title={
        <>
          Le premier dossier{' '}
          <span className="font-serif italic text-ochre">est gratuit.</span>{' '}
          La suite se décide après.
        </>
      }
    >
      <div className="reveal max-w-3xl space-y-7 md:space-y-8 text-base md:text-lg text-navy/85 leading-relaxed text-pretty mb-14 md:mb-20">
        <p>
          Pas de prix affiché en ligne. Pas de tarif standard. Chaque
          entreprise a ses formats de dossier, ses contraintes, ses
          références — un prix moyen ne dirait rien.
        </p>
        <p>
          On commence par traiter ensemble votre prochain appel d&apos;offres.
          Vous me transmettez le DCE, vos références chantier comparables et
          vos mémoires précédents. Je construis et vous livre une première
          version exploitable en 48 à 72 heures, sans facture.
        </p>
        <p>
          Si la sortie tient la route — et elle tient — on construit la
          suite : un système permanent, un tarif fixe au dossier ou au
          forfait selon votre cadence. Le tout en un seul appel, sans
          obligation.
        </p>
      </div>

      {/* Trois piliers de l'offre — bloc éditorial */}
      <div className="grid md:grid-cols-3 gap-px bg-line border border-line mb-14 md:mb-20">
        {[
          {
            label: '01',
            title: 'Aucun frais initial',
            body: 'Le premier AO traité est offert. Vous n\'engagez ni budget, ni équipe.',
          },
          {
            label: '02',
            title: 'Aucun engagement',
            body: 'Si la sortie ne convient pas, on s\'arrête. Vous gardez les livrables produits.',
          },
          {
            label: '03',
            title: 'Aucun prix prédéfini',
            body: 'On parle volume, fréquence, contraintes — puis on convient d\'un prix juste.',
          },
        ].map((p, i) => (
          <article
            key={p.label}
            className="reveal bg-ivory p-7 md:p-9"
            style={{ transitionDelay: `${i * 60}ms` }}
          >
            <div className="font-serif italic text-ochre text-3xl md:text-4xl mb-4">
              {p.label}
            </div>
            <h3 className="font-serif text-xl md:text-2xl font-medium tracking-tight mb-3 leading-tight">
              {p.title}
            </h3>
            <p className="text-sm md:text-base text-navy/70 leading-relaxed text-pretty">
              {p.body}
            </p>
          </article>
        ))}
      </div>

      <div className="reveal flex flex-wrap items-center gap-5">
        <BookCalButton variant="primary">
          Réserver 15 minutes
        </BookCalButton>
        <span className="font-mono text-[11px] tracking-[0.18em] uppercase text-muted">
          Tout se décide en appel
        </span>
      </div>
    </SectionShell>
  );
}
