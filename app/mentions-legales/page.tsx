import type { Metadata } from 'next';
import { LegalLayout } from '@/components/layouts/LegalLayout';

export const metadata: Metadata = {
  title: 'Mentions légales',
  description:
    'Mentions légales du site Vitruvio (vitruvio.world) — éditeur, hébergeur, propriété intellectuelle.',
  robots: { index: true, follow: false },
};

const SECTIONS = [
  { id: 'editeur', title: 'Éditeur du site' },
  { id: 'directeur-publication', title: 'Directeur de la publication' },
  { id: 'hebergement', title: 'Hébergement' },
  { id: 'propriete-intellectuelle', title: 'Propriété intellectuelle' },
  { id: 'liens-hypertextes', title: 'Liens hypertextes' },
  { id: 'responsabilite', title: 'Limitation de responsabilité' },
  { id: 'donnees-personnelles', title: 'Données personnelles' },
  { id: 'cookies', title: 'Cookies' },
  { id: 'droit-applicable', title: 'Droit applicable' },
  { id: 'contact', title: 'Contact' },
];

export default function MentionsLegales() {
  return (
    <LegalLayout
      eyebrow="Informations légales"
      title="Mentions légales"
      intro="Conformément aux dispositions des articles 6-III et 19 de la Loi n° 2004-575 du 21 juin 2004 pour la Confiance dans l'Économie Numérique (LCEN), il est porté à la connaissance des utilisateurs et visiteurs du site les présentes mentions légales."
      lastUpdated="1er mai 2026"
      sections={SECTIONS}
    >
      <section id="editeur">
        <h2>
          <span className="legal-num">01</span>
          Éditeur du site
        </h2>
        <p>
          Le site accessible à l&apos;adresse{' '}
          <a href="https://vitruvio.world">vitruvio.world</a> (ci-après le
          «&nbsp;Site&nbsp;») est édité par&nbsp;:
        </p>

        <dl className="legal-meta-grid">
          <dt>Nom · Prénom</dt>
          <dd>Saad EL BABIDI</dd>

          <dt>Activité</dt>
          <dd>
            Conseil et réalisation en automatisation logicielle assistée par
            intelligence artificielle, exercée en nom propre sous
            l&apos;enseigne <strong>Vitruvio</strong>.
          </dd>

          <dt>Adresse postale</dt>
          <dd>10 Rue Meurein, 59000 Lille, France</dd>

          <dt>Téléphone</dt>
          <dd>
            <a href="tel:+33751242202">+33&nbsp;7&nbsp;51&nbsp;24&nbsp;22&nbsp;02</a>
          </dd>

          <dt>Email</dt>
          <dd>
            <a href="mailto:saad.el.babidi@gmail.com">
              saad.el.babidi@gmail.com
            </a>
          </dd>
        </dl>

        <p>
          Vitruvio est une activité indépendante destinée aux cabinets
          professionnels — avocats, notaires, experts-comptables, M&amp;A,
          conseil et professions assimilées.
        </p>

        <div className="legal-callout">
          <strong>Vitruvio n&apos;est pas une société.</strong> Il s&apos;agit
          d&apos;une activité exercée en nom propre par M.&nbsp;Saad EL BABIDI.
          Tout engagement contractuel est conclu directement avec lui en sa
          qualité de personne physique.
        </div>
      </section>

      <section id="directeur-publication">
        <h2>
          <span className="legal-num">02</span>
          Directeur de la publication
        </h2>
        <p>
          Le directeur de la publication du Site est M.&nbsp;Saad EL BABIDI, en
          sa qualité d&apos;éditeur. Il est joignable à l&apos;adresse{' '}
          <a href="mailto:saad.el.babidi@gmail.com">saad.el.babidi@gmail.com</a>.
        </p>
      </section>

      <section id="hebergement">
        <h2>
          <span className="legal-num">03</span>
          Hébergement
        </h2>
        <p>
          Le Site est hébergé par&nbsp;:
        </p>

        <dl className="legal-meta-grid">
          <dt>Société</dt>
          <dd>Vercel Inc.</dd>

          <dt>Adresse</dt>
          <dd>340 S Lemon Ave #4133, Walnut, CA 91789, États-Unis</dd>

          <dt>Site web</dt>
          <dd>
            <a
              href="https://vercel.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              vercel.com
            </a>
          </dd>
        </dl>

        <p>
          Les transferts de données vers les États-Unis sont encadrés par le
          <strong> Data Privacy Framework (DPF)</strong> entre l&apos;Union
          européenne et les États-Unis, ainsi que par les clauses contractuelles
          types adoptées par la Commission européenne lorsque cela s&apos;avère
          nécessaire.
        </p>
      </section>

      <section id="propriete-intellectuelle">
        <h2>
          <span className="legal-num">04</span>
          Propriété intellectuelle
        </h2>
        <p>
          L&apos;ensemble des éléments composant le Site — incluant, sans
          limitation, les textes, illustrations, photographies, logos, marques,
          icônes, sons, animations, vidéos, code source, structure de la base
          de données et le design — est la propriété exclusive de M.&nbsp;Saad
          El Babidi, à l&apos;exception des éléments dont les droits sont
          réservés à des tiers (polices typographiques, plugins logiciels,
          contenus utilisés sous licence ouverte).
        </p>
        <p>
          Toute reproduction, représentation, modification, publication,
          adaptation, traduction ou exploitation, totale ou partielle, des
          éléments du Site, par quelque procédé que ce soit, est interdite sans
          autorisation écrite préalable de l&apos;éditeur. Toute exploitation
          non autorisée du Site ou de ses contenus est susceptible
          d&apos;engager la responsabilité civile et pénale de son auteur,
          conformément aux articles L.&nbsp;335-2 et suivants du Code de la
          propriété intellectuelle.
        </p>
        <p>
          La marque «&nbsp;Vitruvio&nbsp;» et l&apos;identité graphique
          associée sont protégées au titre du droit d&apos;auteur et, le cas
          échéant, du droit des marques.
        </p>
      </section>

      <section id="liens-hypertextes">
        <h2>
          <span className="legal-num">05</span>
          Liens hypertextes
        </h2>
        <p>
          Le Site peut contenir des liens hypertextes vers d&apos;autres sites
          internet édités par des tiers. L&apos;éditeur n&apos;exerce aucun
          contrôle sur ces sites et n&apos;assume aucune responsabilité quant
          à leur contenu, leur disponibilité, ou les pratiques de leurs
          éditeurs en matière de protection des données.
        </p>
        <p>
          La création de liens hypertextes vers le Site est autorisée à
          condition qu&apos;ils ne portent pas atteinte aux intérêts de
          l&apos;éditeur et qu&apos;ils mentionnent explicitement la source.
          L&apos;éditeur se réserve le droit de demander la suppression
          d&apos;un lien qu&apos;il estimerait non conforme à l&apos;esprit
          du Site.
        </p>
      </section>

      <section id="responsabilite">
        <h2>
          <span className="legal-num">06</span>
          Limitation de responsabilité
        </h2>
        <p>
          L&apos;éditeur s&apos;efforce d&apos;assurer au mieux de ses
          possibilités l&apos;exactitude et la mise à jour des informations
          diffusées sur le Site. Néanmoins, des erreurs ou omissions peuvent
          survenir. L&apos;utilisateur devra donc s&apos;assurer de
          l&apos;exactitude des informations auprès de l&apos;éditeur, et
          signaler toutes modifications du Site qu&apos;il jugerait utile.
        </p>
        <p>
          L&apos;éditeur ne peut être tenu pour responsable des dommages
          directs et indirects causés au matériel de l&apos;utilisateur lors
          de l&apos;accès au Site, et résultant soit de l&apos;utilisation
          d&apos;un matériel ne répondant pas aux spécifications techniques
          requises, soit de l&apos;apparition d&apos;un bug ou d&apos;une
          incompatibilité.
        </p>
        <p>
          Les contenus présentés sur le Site (cas pratiques, exemples
          d&apos;automatisation, témoignages éventuels) sont fournis à titre
          illustratif. Aucun engagement de résultat n&apos;est pris à leur
          égard&nbsp;: chaque mission donne lieu à un diagnostic spécifique
          et à un cadre contractuel propre.
        </p>
      </section>

      <section id="donnees-personnelles">
        <h2>
          <span className="legal-num">07</span>
          Données personnelles
        </h2>
        <p>
          Le traitement des données personnelles collectées via le Site est
          détaillé dans la{' '}
          <a href="/politique-de-confidentialite">
            Politique de confidentialité
          </a>
          , à laquelle l&apos;utilisateur est invité à se reporter.
        </p>
        <p>
          En résumé&nbsp;: aucune donnée n&apos;est collectée à votre insu.
          Le formulaire de diagnostic recueille uniquement votre métier, votre
          email professionnel et la description de la tâche que vous souhaitez
          automatiser. Aucun cookie tiers n&apos;est déposé. Aucun outil de
          tracking publicitaire n&apos;est utilisé.
        </p>
      </section>

      <section id="cookies">
        <h2>
          <span className="legal-num">08</span>
          Cookies
        </h2>
        <p>
          Le Site n&apos;utilise <strong>aucun cookie publicitaire</strong>{' '}
          ni outil de profilage tiers. Aucun cookie n&apos;est déposé sans
          votre interaction explicite.
        </p>
        <p>
          Lorsque l&apos;hébergeur Vercel détecte des anomalies de trafic, il
          peut être amené à utiliser des cookies strictement techniques
          (sécurité, anti-abus). Ces cookies sont exemptés de consentement au
          titre de l&apos;article&nbsp;82 de la loi Informatique et Libertés.
        </p>
        <p>
          Pour plus de détails, voir la section dédiée de la{' '}
          <a href="/politique-de-confidentialite#cookies">
            Politique de confidentialité
          </a>
          .
        </p>
      </section>

      <section id="droit-applicable">
        <h2>
          <span className="legal-num">09</span>
          Droit applicable et juridiction compétente
        </h2>
        <p>
          Les présentes mentions légales sont régies par le droit français.
          En cas de litige relatif à leur interprétation ou à leur exécution,
          et à défaut de résolution amiable préalable, les tribunaux
          compétents seront ceux du ressort de la <strong>Cour
          d&apos;appel de Douai</strong> (juridiction territorialement
          compétente pour Lille), sauf disposition légale contraire impérative.
        </p>
        <p>
          Lorsque l&apos;utilisateur est un consommateur au sens du Code de
          la consommation, les règles relatives à la compétence territoriale
          des tribunaux applicables aux consommateurs s&apos;appliquent.
        </p>
      </section>

      <section id="contact">
        <h2>
          <span className="legal-num">10</span>
          Contact
        </h2>
        <p>
          Pour toute question relative au Site, à son fonctionnement, ou à
          l&apos;exercice de vos droits, écrivez à{' '}
          <a href="mailto:saad.el.babidi@gmail.com">saad.el.babidi@gmail.com</a>.
        </p>
        <p>
          Réponse personnelle sous 24 heures ouvrées. Aucune base de données
          spam, aucune réponse automatisée.
        </p>
      </section>
    </LegalLayout>
  );
}
