import { SectionShell } from '@/components/SectionShell';

const SECTORS = [
  {
    name: 'BTP — gros œuvre & TCE',
    desc: 'Maçonnerie, structure, démolition, opérations TCE clé en main. Marchés communaux, départementaux, bailleurs sociaux.',
  },
  {
    name: 'Second œuvre',
    desc: 'Menuiserie, plomberie, électricité, peinture, cloisons. Lots techniques sur opérations publiques et grands comptes privés.',
  },
  {
    name: 'VRD — voirie & réseaux',
    desc: "Voirie, assainissement, réseaux secs et humides, terrassement. Marchés à bons de commande, accords-cadres pluriannuels.",
  },
  {
    name: 'Espaces verts & paysage',
    desc: "Création, entretien, élagage, mobilier urbain. Marchés communaux et intercommunalités, lots récurrents.",
  },
  {
    name: 'Services techniques',
    desc: 'Maintenance multi-technique, propreté industrielle, gardiennage, nettoyage. Marchés à durée pluriannuelle.',
  },
  {
    name: 'Et autres si proches',
    desc: "Si vos AO s'apparentent aux profils ci-dessus — rédaction technique structurée + références chantier + savoir-faire récurrent — appelez-moi, on regarde.",
  },
];

export function PourQui() {
  return (
    <SectionShell
      id="pour-qui"
      numeral="III"
      eyebrow="Pour qui"
      title={
        <>
          PME des{' '}
          <span className="font-serif italic text-ochre">Hauts-de-France,</span>{' '}
          structurées et techniques.
        </>
      }
      intro={
        <p>
          De 10 à 250 collaborateurs, avec un flux régulier de marchés publics
          ou de grands comptes — donneurs d&apos;ordre territoriaux, bailleurs,
          industriels. Si vous reconnaissez votre métier ci-dessous, on a
          probablement quelque chose à se dire.
        </p>
      }
    >
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-line border border-line">
        {SECTORS.map((s, i) => (
          <article
            key={s.name}
            className="reveal bg-ivory p-7 md:p-8 lg:p-10 flex flex-col"
            style={{ transitionDelay: `${(i % 3) * 60}ms` }}
          >
            <div className="font-mono text-[10px] tracking-[0.22em] uppercase text-muted mb-5">
              {(i + 1).toString().padStart(2, '0')}
            </div>
            <h3 className="font-serif text-xl md:text-2xl font-medium tracking-tight leading-tight mb-4 text-balance">
              {s.name}
            </h3>
            <p className="text-sm md:text-base text-navy/70 leading-relaxed text-pretty">
              {s.desc}
            </p>
          </article>
        ))}
      </div>
    </SectionShell>
  );
}
