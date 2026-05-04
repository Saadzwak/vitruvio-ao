import type { Metadata } from 'next';
import { LegalLayout } from '@/components/layouts/LegalLayout';

export const metadata: Metadata = {
  title: 'Politique de confidentialité',
  description:
    "Politique de confidentialité de Vitruvio (vitruvio.world) — données collectées, finalités, base légale, durée de conservation, vos droits RGPD.",
  robots: { index: true, follow: false },
};

const SECTIONS = [
  { id: 'preambule', title: 'Préambule' },
  { id: 'responsable', title: 'Responsable du traitement' },
  { id: 'donnees-collectees', title: 'Données collectées' },
  { id: 'finalites', title: 'Finalités du traitement' },
  { id: 'base-legale', title: 'Base légale' },
  { id: 'destinataires', title: 'Destinataires' },
  { id: 'transferts-hors-ue', title: 'Transferts hors UE' },
  { id: 'duree-conservation', title: 'Durée de conservation' },
  { id: 'securite', title: 'Sécurité' },
  { id: 'cookies', title: 'Cookies' },
  { id: 'donnees-clients', title: 'Données clients (missions)' },
  { id: 'droits', title: 'Vos droits' },
  { id: 'exercice-droits', title: 'Exercer vos droits' },
  { id: 'cnil', title: 'Réclamation auprès de la CNIL' },
  { id: 'modifications', title: 'Modifications' },
];

export default function PolitiqueConfidentialite() {
  return (
    <LegalLayout
      eyebrow="Protection de vos données"
      title="Politique de confidentialité"
      intro="Vitruvio s'engage à protéger la confidentialité de vos données personnelles. Cette politique décrit, en toute transparence, quelles informations sont collectées, dans quel cadre, comment elles sont utilisées, et comment exercer les droits que vous reconnaît le Règlement Général sur la Protection des Données (RGPD)."
      lastUpdated="1er mai 2026"
      effectiveDate="1er mai 2026"
      sections={SECTIONS}
    >
      <section id="preambule">
        <h2>
          <span className="legal-num">01</span>
          Préambule
        </h2>
        <p>
          Vitruvio est un projet indépendant porté par M.&nbsp;Saad EL BABIDI,
          dont l&apos;activité consiste à concevoir des outils
          d&apos;automatisation logicielle assistés par intelligence
          artificielle, à destination des cabinets professionnels.
        </p>
        <p>
          Dans le cadre du fonctionnement du site{' '}
          <a href="https://vitruvio.world">vitruvio.world</a> et de la
          relation commerciale avec ses clients, Vitruvio est amené à traiter
          des données à caractère personnel. La présente politique précise
          les engagements pris à cet égard et les droits dont vous disposez.
        </p>
        <div className="legal-callout">
          <strong>L&apos;essentiel en une phrase&nbsp;:</strong> Vitruvio
          collecte le strict minimum nécessaire pour répondre à votre demande,
          ne vend ni ne loue jamais vos données, n&apos;utilise aucun cookie
          publicitaire, et n&apos;alimente aucun modèle d&apos;intelligence
          artificielle avec vos informations.
        </div>
      </section>

      <section id="responsable">
        <h2>
          <span className="legal-num">02</span>
          Responsable du traitement
        </h2>
        <p>
          Le responsable du traitement des données collectées via le Site est&nbsp;:
        </p>
        <dl className="legal-meta-grid">
          <dt>Identité</dt>
          <dd>Saad EL BABIDI — exerçant en nom propre sous l&apos;enseigne <strong>Vitruvio</strong></dd>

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
          En l&apos;absence de désignation obligatoire d&apos;un Délégué à la
          Protection des Données (DPO) au regard de la taille et de
          l&apos;activité de Vitruvio, M.&nbsp;Saad EL BABIDI assume
          personnellement la responsabilité du traitement et le suivi des
          demandes liées aux données personnelles.
        </p>
      </section>

      <section id="donnees-collectees">
        <h2>
          <span className="legal-num">03</span>
          Données collectées
        </h2>
        <p>
          Vitruvio collecte uniquement les données nécessaires au
          fonctionnement du Site et à la fourniture de ses services.
        </p>

        <h3>3.1 — Formulaire de diagnostic</h3>
        <p>Lorsque vous remplissez le formulaire «&nbsp;Leak detector&nbsp;»&nbsp;:</p>
        <ul>
          <li>
            <strong>Métier</strong> — catégorie professionnelle parmi une liste prédéfinie (avocat, notaire, expert-comptable, etc.).
          </li>
          <li>
            <strong>Email professionnel</strong> — pour vous recontacter.
          </li>
          <li>
            <strong>Description de la tâche</strong> — texte libre que vous
            saisissez pour décrire ce qui vous fait perdre du temps.
          </li>
        </ul>

        <h3>3.2 — Échanges par email</h3>
        <p>
          Si vous écrivez directement à{' '}
          <a href="mailto:saad.el.babidi@gmail.com">saad.el.babidi@gmail.com</a>, le
          contenu de vos messages, votre adresse email et toute pièce jointe
          sont conservés dans la boîte mail correspondante.
        </p>

        <h3>3.3 — Réservation d&apos;un rendez-vous</h3>
        <p>
          Si vous prenez rendez-vous via l&apos;agenda en ligne (lorsque
          celui-ci est activé), un service tiers (Cal.com) collecte&nbsp;:
          nom, email, créneau choisi, fuseau horaire et — facultatif — un
          court message de contexte. Ces données sont régies par la politique
          de confidentialité de Cal.com.
        </p>

        <h3>3.4 — Données de navigation</h3>
        <p>
          L&apos;hébergeur Vercel collecte automatiquement, à des fins
          strictement techniques (sécurité, prévention d&apos;abus, lutte
          anti-fraude), des journaux de connexion contenant&nbsp;: adresse
          IP, type de navigateur, système d&apos;exploitation, horodatage,
          page demandée. Ces données ne sont pas exploitées à des fins
          marketing.
        </p>

        <h3>3.5 — Ce qui n&apos;est PAS collecté</h3>
        <ul>
          <li>Aucune donnée bancaire (Vitruvio ne traite aucun paiement en ligne).</li>
          <li>Aucune information sensible au sens de l&apos;article&nbsp;9 du RGPD.</li>
          <li>Aucun identifiant publicitaire ni cookie de profilage tiers.</li>
          <li>Aucune donnée de géolocalisation précise.</li>
        </ul>
      </section>

      <section id="finalites">
        <h2>
          <span className="legal-num">04</span>
          Finalités du traitement
        </h2>
        <p>Vos données sont traitées exclusivement pour&nbsp;:</p>
        <ul>
          <li>Répondre à votre demande de diagnostic ou de prise de contact.</li>
          <li>Préparer et conduire l&apos;échange en vue d&apos;une éventuelle mission.</li>
          <li>Exécuter la prestation contractuelle si une mission est conclue.</li>
          <li>Respecter les obligations légales et fiscales applicables (facturation, archivage comptable).</li>
          <li>Assurer la sécurité technique du Site (logs serveur).</li>
        </ul>
        <p>
          <strong>
            Aucune donnée n&apos;est utilisée à des fins de prospection
            commerciale automatisée, de revente, de location ou
            d&apos;entraînement de modèles d&apos;intelligence artificielle.
          </strong>
        </p>
      </section>

      <section id="base-legale">
        <h2>
          <span className="legal-num">05</span>
          Base légale
        </h2>
        <p>
          Conformément à l&apos;article&nbsp;6 du RGPD, les bases légales des
          traitements sont les suivantes&nbsp;:
        </p>
        <ul>
          <li>
            <strong>Consentement</strong> — pour la soumission volontaire du
            formulaire de diagnostic et l&apos;envoi spontané d&apos;un email.
          </li>
          <li>
            <strong>Mesures précontractuelles</strong> — pour préparer la
            relation commerciale demandée.
          </li>
          <li>
            <strong>Exécution d&apos;un contrat</strong> — lorsqu&apos;une
            mission est conclue.
          </li>
          <li>
            <strong>Obligation légale</strong> — pour les durées de
            conservation imposées par le droit fiscal et comptable.
          </li>
          <li>
            <strong>Intérêt légitime</strong> — pour la sécurité technique
            du Site et la prévention des abus.
          </li>
        </ul>
      </section>

      <section id="destinataires">
        <h2>
          <span className="legal-num">06</span>
          Destinataires
        </h2>
        <p>
          Vos données ne sont destinées qu&apos;à M.&nbsp;Saad EL BABIDI en
          sa qualité d&apos;éditeur du Site et de responsable du traitement.
          Aucune donnée n&apos;est partagée avec des partenaires commerciaux.
        </p>
        <p>
          Les seuls tiers susceptibles d&apos;accéder à vos données — dans
          des conditions strictement encadrées — sont les sous-traitants
          techniques nécessaires au fonctionnement du Site et de
          l&apos;activité&nbsp;:
        </p>
        <ul>
          <li>
            <strong>Vercel Inc.</strong> — hébergement du Site, journalisation
            technique. <a href="https://vercel.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer">Politique de confidentialité</a>.
          </li>
          <li>
            <strong>Resend</strong> (lorsque activé) — envoi des emails
            transactionnels liés au formulaire de diagnostic.{' '}
            <a href="https://resend.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer">Politique de confidentialité</a>.
          </li>
          <li>
            <strong>Cal.com</strong> (lorsque activé) — gestion de
            l&apos;agenda en ligne et des prises de rendez-vous.{' '}
            <a href="https://cal.com/privacy" target="_blank" rel="noopener noreferrer">Politique de confidentialité</a>.
          </li>
          <li>
            <strong>Fournisseurs de messagerie professionnelle</strong> —
            pour la réception et l&apos;archivage des emails.
          </li>
          <li>
            <strong>Expert-comptable</strong> — pour les opérations de
            facturation et de tenue comptable, dans la limite des données
            nécessaires.
          </li>
        </ul>
        <p>
          Chacun de ces sous-traitants est soumis à des obligations
          contractuelles ou légales équivalentes en matière de protection
          des données.
        </p>
      </section>

      <section id="transferts-hors-ue">
        <h2>
          <span className="legal-num">07</span>
          Transferts hors Union européenne
        </h2>
        <p>
          Certains sous-traitants techniques (notamment Vercel Inc., société
          américaine) peuvent être amenés à traiter des données depuis ou
          vers les États-Unis. Ces transferts sont encadrés par le{' '}
          <strong>Data Privacy Framework (DPF)</strong> entre l&apos;Union
          européenne et les États-Unis, ainsi que, le cas échéant, par les{' '}
          <strong>clauses contractuelles types</strong> (CCT) adoptées par
          la Commission européenne.
        </p>
        <p>
          Aucun transfert n&apos;est réalisé en dehors de ce cadre juridique
          protecteur.
        </p>
      </section>

      <section id="duree-conservation">
        <h2>
          <span className="legal-num">08</span>
          Durée de conservation
        </h2>
        <p>
          Vos données sont conservées pour la durée strictement nécessaire à
          la finalité poursuivie&nbsp;:
        </p>
        <ul>
          <li>
            <strong>Demande de diagnostic non suivie d&apos;effet</strong> —
            jusqu&apos;à 3&nbsp;ans à compter de notre dernier contact, puis
            suppression. Vous pouvez demander la suppression anticipée à tout
            moment.
          </li>
          <li>
            <strong>Relation commerciale active</strong> — pendant toute la
            durée de la mission, puis 5&nbsp;ans à compter de la fin de la
            relation contractuelle (durée de prescription de droit commun).
          </li>
          <li>
            <strong>Documents comptables et factures</strong> —
            10&nbsp;ans, conformément à l&apos;article L.&nbsp;123-22 du
            Code de commerce.
          </li>
          <li>
            <strong>Logs techniques de l&apos;hébergeur</strong> — au
            maximum 12&nbsp;mois, conformément aux recommandations de la CNIL.
          </li>
        </ul>
      </section>

      <section id="securite">
        <h2>
          <span className="legal-num">09</span>
          Sécurité
        </h2>
        <p>
          Vitruvio met en œuvre des mesures techniques et organisationnelles
          appropriées pour protéger vos données contre la perte, l&apos;accès
          non autorisé, la divulgation, l&apos;altération ou la destruction&nbsp;:
        </p>
        <ul>
          <li>Communication chiffrée bout-à-bout (HTTPS/TLS) sur l&apos;ensemble du Site.</li>
          <li>Hébergement sur infrastructure professionnelle (Vercel) avec sauvegardes et redondance.</li>
          <li>Accès aux outils de travail protégés par authentification forte (mots de passe robustes, double authentification lorsque disponible).</li>
          <li>Postes de travail chiffrés au niveau du disque.</li>
          <li>Gestion stricte des sous-traitants et de leurs engagements en matière de sécurité.</li>
          <li>Suppression sécurisée des données lorsque la durée de conservation est atteinte.</li>
        </ul>
        <p>
          En cas de violation de données présentant un risque pour vos
          droits et libertés, Vitruvio s&apos;engage à informer la CNIL dans
          un délai maximum de 72&nbsp;heures, et à vous notifier
          individuellement lorsque le risque est élevé, conformément aux
          articles&nbsp;33 et 34 du RGPD.
        </p>
      </section>

      <section id="cookies">
        <h2>
          <span className="legal-num">10</span>
          Cookies
        </h2>
        <p>
          Le Site n&apos;utilise <strong>aucun cookie publicitaire</strong>,
          aucun outil de profilage tiers et aucun traceur soumis à
          consentement préalable au sens de l&apos;article&nbsp;82 de la loi
          Informatique et Libertés.
        </p>
        <p>
          Lorsque l&apos;hébergeur Vercel détecte des anomalies de trafic
          (tentatives d&apos;intrusion, déni de service, abus), il peut être
          amené à utiliser des cookies <em>strictement techniques</em> à
          finalité de sécurité. Ces cookies ne stockent aucune information
          permettant votre identification commerciale et sont exemptés de
          consentement par la CNIL.
        </p>
        <p>
          Vous gardez à tout moment la possibilité de configurer votre
          navigateur pour bloquer l&apos;ensemble des cookies. Le Site
          continuera de fonctionner normalement.
        </p>
      </section>

      <section id="donnees-clients">
        <h2>
          <span className="legal-num">11</span>
          Données clients dans le cadre des missions
        </h2>
        <p>
          Lorsqu&apos;une mission est conclue, M.&nbsp;Saad EL BABIDI peut
          être amené à traiter, en qualité de <strong>sous-traitant au
          sens du RGPD</strong>, des données personnelles appartenant aux
          clients de votre cabinet (par exemple&nbsp;: pièces de dossiers,
          documents juridiques, informations transactionnelles).
        </p>
        <p>
          Dans ce cadre&nbsp;:
        </p>
        <ul>
          <li>
            Un <strong>accord de confidentialité (NDA)</strong> est signé
            préalablement à tout échange de données réelles.
          </li>
          <li>
            Une <strong>convention de sous-traitance</strong> conforme à
            l&apos;article&nbsp;28 du RGPD est conclue entre le cabinet et
            Vitruvio.
          </li>
          <li>
            Aucune donnée client n&apos;est utilisée pour entraîner, fine-tuner
            ou nourrir un modèle d&apos;intelligence artificielle.
          </li>
          <li>
            Sur demande, l&apos;automatisation peut être déployée sur votre
            propre infrastructure ou un environnement dédié, afin que les
            données ne quittent jamais votre périmètre.
          </li>
          <li>
            À la fin de la mission, toutes les données client sont restituées
            au cabinet, ou supprimées sur instruction écrite.
          </li>
        </ul>
      </section>

      <section id="droits">
        <h2>
          <span className="legal-num">12</span>
          Vos droits
        </h2>
        <p>
          Conformément aux articles&nbsp;15 à 22 du RGPD et à la loi
          Informatique et Libertés, vous disposez sur vos données
          personnelles des droits suivants&nbsp;:
        </p>
        <ul>
          <li>
            <strong>Droit d&apos;accès</strong> — obtenir confirmation que vos données sont traitées et en obtenir la copie.
          </li>
          <li>
            <strong>Droit de rectification</strong> — corriger des données inexactes ou les compléter.
          </li>
          <li>
            <strong>Droit à l&apos;effacement</strong> («&nbsp;droit à l&apos;oubli&nbsp;») — demander la suppression de vos données dans les cas prévus par la loi.
          </li>
          <li>
            <strong>Droit à la limitation</strong> — geler temporairement le traitement.
          </li>
          <li>
            <strong>Droit d&apos;opposition</strong> — vous opposer au traitement pour des motifs légitimes.
          </li>
          <li>
            <strong>Droit à la portabilité</strong> — récupérer vos données dans un format structuré et lisible par machine.
          </li>
          <li>
            <strong>Droit de retirer votre consentement</strong> — à tout moment, sans que cela remette en cause la licéité des traitements antérieurs.
          </li>
          <li>
            <strong>Droit de définir des directives</strong> relatives à la conservation, à l&apos;effacement et à la communication de vos données après votre décès.
          </li>
        </ul>
      </section>

      <section id="exercice-droits">
        <h2>
          <span className="legal-num">13</span>
          Exercer vos droits
        </h2>
        <p>
          Pour exercer l&apos;un de ces droits, écrivez à{' '}
          <a href="mailto:saad.el.babidi@gmail.com">saad.el.babidi@gmail.com</a> en
          précisant&nbsp;:
        </p>
        <ul>
          <li>la nature de votre demande,</li>
          <li>l&apos;adresse email avec laquelle vous nous avez contactés (afin que nous puissions retrouver vos données),</li>
          <li>tout élément utile permettant de vérifier votre identité, en cas de doute légitime.</li>
        </ul>
        <p>
          Vitruvio s&apos;engage à répondre dans un délai maximum d&apos;un
          mois à compter de la réception de votre demande. Ce délai peut
          être prolongé de deux mois en cas de demande complexe ou de
          volumétrie importante, auquel cas vous serez informé(e) du report
          et de ses motifs dans le délai initial d&apos;un mois.
        </p>
        <p>
          L&apos;exercice de vos droits est gratuit. Toutefois, en cas de
          demande manifestement infondée ou excessive (notamment en raison
          de leur caractère répétitif), Vitruvio se réserve le droit
          d&apos;exiger le paiement de frais raisonnables ou de refuser la
          demande, conformément à l&apos;article&nbsp;12 du RGPD.
        </p>
      </section>

      <section id="cnil">
        <h2>
          <span className="legal-num">14</span>
          Réclamation auprès de la CNIL
        </h2>
        <p>
          Si vous estimez, après nous avoir contactés, que vos droits ne
          sont pas respectés, vous disposez du droit d&apos;introduire une
          réclamation auprès de l&apos;autorité de contrôle compétente,
          c&apos;est-à-dire en France la Commission Nationale de
          l&apos;Informatique et des Libertés (CNIL)&nbsp;:
        </p>
        <dl className="legal-meta-grid">
          <dt>Adresse</dt>
          <dd>3 Place de Fontenoy — TSA 80715 — 75334 Paris Cedex 07</dd>
          <dt>Téléphone</dt>
          <dd>01 53 73 22 22</dd>
          <dt>Site web</dt>
          <dd>
            <a
              href="https://www.cnil.fr"
              target="_blank"
              rel="noopener noreferrer"
            >
              www.cnil.fr
            </a>
          </dd>
        </dl>
        <p>
          Nous vous remercions toutefois de nous donner l&apos;occasion de
          répondre à vos préoccupations avant toute saisine de la CNIL.
        </p>
      </section>

      <section id="modifications">
        <h2>
          <span className="legal-num">15</span>
          Modifications de la présente politique
        </h2>
        <p>
          La présente politique de confidentialité peut être mise à jour
          pour refléter des évolutions techniques, juridiques ou
          organisationnelles. La date de dernière mise à jour figure en
          tête de page.
        </p>
        <p>
          Toute modification substantielle vous sera communiquée par un
          moyen approprié (notification sur le Site, email aux personnes
          concernées si pertinent), avant son entrée en vigueur.
        </p>
        <p>
          Pour toute question relative à la présente politique, écrivez à{' '}
          <a href="mailto:saad.el.babidi@gmail.com">saad.el.babidi@gmail.com</a>.
        </p>
      </section>
    </LegalLayout>
  );
}
