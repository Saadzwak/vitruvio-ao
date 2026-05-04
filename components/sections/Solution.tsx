import { SectionShell } from '@/components/SectionShell';

const STEPS = [
  {
    n: '01',
    title: 'On parle 15 minutes.',
    body:
      "Vous me décrivez vos types d'AO récurrents, vos contraintes, vos références. Je vous dis franchement si l'automatisation est pertinente pour votre cas.",
  },
  {
    n: '02',
    title: 'On traite votre prochain AO ensemble.',
    body:
      "Vous me transmettez un dossier réel à venir. Je construis le système sur vos documents, vos rédactions précédentes, votre savoir-faire. Sortie en 48 à 72 heures.",
  },
  {
    n: '03',
    title: 'Vos équipes relisent. Pas plus.',
    body:
      "Le conducteur de travaux et le chargé d'études n'écrivent plus depuis une page blanche : ils ajustent une première version qui ressemble déjà à du vous.",
  },
  {
    n: '04',
    title: 'Vous décidez de la suite.',
    body:
      "Si la sortie tient la route, on construit votre système permanent : ingestion automatique des avis, génération guidée, archivage. Sinon on s'arrête là, sans frais.",
  },
];

export function Solution() {
  return (
    <SectionShell
      id="solution"
      numeral="II"
      eyebrow="La solution"
      title={
        <>
          Un système qui rédige la première version,{' '}
          <span className="font-serif italic text-ochre">à partir du vôtre.</span>
        </>
      }
      intro={
        <p>
          Pas un outil générique branché sur votre CRM. Une mécanique
          construite sur mesure, à partir de vos références chantier, de vos
          mémoires précédents, de votre tonalité. Vos équipes ne changent pas
          d&apos;outil, ne changent pas d&apos;habitudes — elles relisent un
          brouillon qui leur ressemble déjà.
        </p>
      }
      background="surface"
    >
      <ol className="space-y-12 md:space-y-16 lg:space-y-20 max-w-4xl">
        {STEPS.map((step, i) => (
          <li
            key={step.n}
            className="reveal grid md:grid-cols-12 gap-6 md:gap-12 border-t border-line pt-10 md:pt-12 first:border-t-0 first:pt-0"
            style={{ transitionDelay: `${i * 60}ms` }}
          >
            <div className="md:col-span-3 lg:col-span-2">
              <div className="font-serif italic text-ochre text-4xl md:text-5xl leading-none">
                {step.n}
              </div>
            </div>
            <div className="md:col-span-9 lg:col-span-10">
              <h3 className="font-serif text-2xl md:text-3xl lg:text-4xl font-medium tracking-tight leading-tight mb-4 text-balance">
                {step.title}
              </h3>
              <p className="text-base md:text-lg text-navy/75 leading-relaxed max-w-2xl text-pretty">
                {step.body}
              </p>
            </div>
          </li>
        ))}
      </ol>

      {/* Promesse fond de section */}
      <p className="reveal mt-20 md:mt-28 max-w-2xl font-serif italic text-2xl md:text-3xl text-navy leading-tight text-balance">
        Zéro friction pour vos équipes. Zéro changement d&apos;habitudes. Une
        première version sortie en{' '}
        <span className="text-ochre">48 à 72 heures.</span>
      </p>
    </SectionShell>
  );
}
