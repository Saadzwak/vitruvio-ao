import { SectionShell } from '@/components/SectionShell';

const PILLARS = [
  {
    label: 'Hébergement souverain',
    body:
      "Toutes les données sont stockées chez Scaleway, en région Paris. Aucun transfert hors UE. Conforme RGPD par défaut, sans configuration de votre côté.",
  },
  {
    label: 'Chiffrement de bout en bout',
    body:
      "Vos DCE, mémoires techniques et références chantier sont chiffrés au repos comme en transit. Accès restreint, traçabilité par session, suppression sur demande.",
  },
  {
    label: 'Aucun entraînement tiers',
    body:
      "Vos documents ne sont jamais utilisés pour entraîner un modèle public. Les modèles que j'utilise pour générer la première version sont configurés en mode privé strict.",
  },
  {
    label: 'DPA disponible',
    body:
      "Un Accord de Traitement de Données (DPA) standard est signé avant tout échange de fichiers réels. Modèle envoyé sur demande, en amont du premier appel.",
  },
];

export function Securite() {
  return (
    <SectionShell
      id="securite"
      numeral="V"
      eyebrow="Sécurité · RGPD"
      title={
        <>
          Vos dossiers ne quittent pas{' '}
          <span className="font-serif italic text-ochre">la France.</span>
        </>
      }
      intro={
        <p>
          Travailler sur des AO publics implique des données sensibles :
          références chantier, prix unitaires, méthodes propriétaires. Ce qui
          suit n&apos;est pas une promesse marketing — c&apos;est l&apos;infra
          réelle utilisée pour chaque mission.
        </p>
      }
      background="navy"
    >
      <div className="grid md:grid-cols-2 gap-px bg-ivory/15 border border-ivory/15">
        {PILLARS.map((p, i) => (
          <article
            key={p.label}
            className="reveal bg-navy p-7 md:p-10 lg:p-12"
            style={{ transitionDelay: `${i * 60}ms` }}
          >
            <div className="font-mono text-[10px] tracking-[0.22em] uppercase text-ochre mb-5">
              {(i + 1).toString().padStart(2, '0')}
            </div>
            <h3 className="font-serif text-xl md:text-2xl font-medium tracking-tight mb-4 leading-tight text-ivory">
              {p.label}
            </h3>
            <p className="text-sm md:text-base text-ivory/75 leading-relaxed text-pretty">
              {p.body}
            </p>
          </article>
        ))}
      </div>

      <p className="reveal mt-12 md:mt-16 max-w-2xl text-sm md:text-base text-ivory/65 leading-relaxed">
        Sur demande, je peux travailler sur votre infrastructure (instance
        dédiée chez votre prestataire, on-premise) plutôt que sur la mienne.
        Cas par cas, à discuter en appel.
      </p>
    </SectionShell>
  );
}
