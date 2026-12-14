import Image from 'next/image';
import { certificationProjectMetadata } from '@/components/CertificationProjectPage';
import { FaqDirectoryLink } from '@/components/FaqDirectoryLink';
import { TrainingProgramExplorer } from '@/components/TrainingProgramExplorer';
import {
  TrainingReferenceAction, TrainingReferenceCampus, TrainingReferenceHero,
  TrainingReferenceMissions, TrainingReferenceMobileBar, TrainingReferencePage,
  TrainingReferenceSection as Section,
} from '@/components/TrainingReferenceLayout';
import { TrainingSectionNavigation, type TrainingSectionNavigationItem } from '@/components/TrainingSectionNavigation';
import { RNCP_REVIEW_STATUS } from '@/data/certification-status';
import { espAd, espAdAssessments, espAdDomains } from '@/data/esp-ad';
import { contactInfo } from '@/data/locations';
import experience from '@/components/ApsExperience.module.css';
import styles from '@/components/CertificationProjectPage.module.css';

export const metadata = certificationProjectMetadata(espAd);

const chapters = [
  { href: '#metier', label: 'Métier' },
  { href: '#acces', label: 'Prérequis' },
  { href: '#competences', label: 'Programme' },
  { href: '#evaluation', label: 'Épreuves' },
  { href: '#debouches', label: 'Débouchés' },
  { href: '#faq-projet', label: 'FAQ' },
] as const satisfies readonly TrainingSectionNavigationItem[];

const requirements = [
  ['Document du CNAPS', 'Le projet prévoit une autorisation préalable d’entrée en formation, une autorisation provisoire d’exercice ou une carte professionnelle permettant d’accéder à la formation visée. Le document doit être en cours de validité.'],
  ['Identité et maîtrise du français', 'Une pièce d’identité valide et les justificatifs administratifs correspondant à votre situation seront demandés. Les candidats concernés devront aussi justifier d’un niveau B1 en français.'],
  ['Diplôme et expérience', 'Le parcours envisagé est accessible sans diplôme et sans qualification préalable en surveillance humaine ou en gardiennage. Il reprend les bases du métier.'],
] as const;

export default function EspAdProjectPage() {
  return (
    <article className={styles.project} data-certification-project={espAd.slug}>
      <TrainingReferencePage theme="blue">
        <TrainingReferenceHero
          id={espAd.slug} badge="ESP-AD · Projet de certification"
          heading={espAd.heading} accent={espAd.accent}
          tagline="Un projet en cours d’instruction par France compétences"
          description="L’ESP-AD vise les métiers de la surveillance humaine et du gardiennage sur les sites où le port d’une arme de catégorie D est spécifiquement autorisé."
          illustration={{ src: '/images/formation-scenes-manuel/aps-mission-surveillance.webp', alt: 'Une agente de sécurité observe les allées d’un centre commercial depuis la mezzanine.' }}
          caption="La surveillance humaine" title="Projet ESP-AD"
          primaryAction={{ href: '#competences', label: 'Explorer le programme' }}
          secondaryAction={{ href: '#contact', label: 'Poser une question' }}
        >
          <aside className={styles.summary} aria-label="Le projet ESP-AD en bref">
            <div className={styles.identity}>
              <Image src={espAd.logo} width={160} height={160} sizes="120px" alt="Logo du projet ESP-AD" className={styles.logo} />
              <div>
                <p className={styles.kicker}>Intégrale Academy</p>
                <strong>{espAd.acronym}</strong>
                <p>Projet de titre<br />à finalité professionnelle</p>
              </div>
            </div>
            <dl className={styles.facts}>
              <div><dt>Niveau visé</dt><dd>Niveau 4</dd></div>
              <div><dt>Durée prévue</dt><dd>252 h hors examen</dd></div>
              <div><dt>Programme</dt><dd>6 domaines</dd></div>
              <div><dt>Évaluation</dt><dd>4 épreuves</dd></div>
            </dl>
            <div className={styles.status}>
              <span className={styles.statusLabel}>Demande d’enregistrement au RNCP</span>
              <h2>En cours d’instruction</h2>
              <p>Le titre n’est pas encore inscrit au Répertoire national des certifications professionnelles. Le niveau 4 reste soumis à la décision de France compétences.</p>
            </div>
          </aside>
        </TrainingReferenceHero>

        <TrainingSectionNavigation mark="ESP-AD" title="Sécurité privée" eyebrowLabel="Projet de titre" theme="blue"
          items={chapters} registrationHref="#contact" registrationLabel="Nous contacter" ariaLabel="Sommaire du projet ESP-AD" />

        <Section id="metier" eyebrow="Le métier" title={<>Au contact <em>du public</em></>}
          intro="L’équipier accueille les visiteurs, effectue des rondes et travaille en lien avec le poste de sécurité. Le dialogue tient une place centrale dans ses missions.">
          <TrainingReferenceMissions label="Situation" items={[
            {
              title: 'Un visiteur conteste un refus d’accès',
              description: 'À l’entrée d’une salle de spectacle, un visiteur s’impatiente. L’agente écoute sa demande, lui explique la règle d’accès et l’oriente vers l’accueil de l’organisateur.',
              illustration: { src: '/images/formation-scenes-manuel/aps-mission-incident.webp', alt: 'Une agente de sécurité échange avec un visiteur à l’entrée d’une salle de spectacle.' },
            },
            {
              title: 'Une personne fait un malaise',
              description: 'Dans le hall d’une entreprise, une personne a besoin d’aide. L’équipe prévient les secours et les accueille sur place. L’agent consigne ensuite les faits et les horaires dans la main courante.',
              illustration: { src: '/images/formation-scenes-manuel/aps-mission-secours.webp', alt: 'Un agent accueille les secours dans le hall d’une entreprise.' },
            },
          ]} />
        </Section>

        <Section id="acces" eyebrow="Conditions d’accès envisagées" tone="stone"
          title={<>Faut-il déjà être<br /><em>agent de sécurité ?</em></>}
          intro="Non. Le projet s’adresse aussi aux personnes en reconversion. Le niveau 4 est celui que vise le titre à l’issue du parcours.">
          <div className={`${experience.admission} ${styles.admission}`}>
            <div className={experience.admissionLead}>
              <p className={experience.kicker}>Les voies d’accès</p>
              <h3>Se former ou <em>faire valoir son expérience</em></h3>
              <p>Le projet prévoit la formation initiale, la formation continue et l’alternance. La validation des acquis de l’expérience (VAE) est envisagée si le titre est enregistré au RNCP.</p>
              <TrainingReferenceAction href="#contact">Échanger avec l’équipe →</TrainingReferenceAction>
            </div>
            <div className={experience.requirements}>
              {requirements.map(([title, detail], index) => (
                <details className={experience.requirement} key={title} open={index === 0}>
                  <summary><span>0{index + 1}</span><h3>{title}</h3><span className={experience.plus} aria-hidden="true">+</span></summary>
                  <p>{detail}</p>
                </details>
              ))}
            </div>
          </div>
        </Section>

        <Section id="competences" eyebrow="Programme envisagé" tone="paper"
          title={<>Six domaines <em>d’activité</em></>}
          intro="Le parcours prévoit 246 heures réparties entre les six domaines et 6 heures supplémentaires de cas pratiques pour préparer les épreuves.">
          <div className={styles.program}>
            <TrainingProgramExplorer units={espAdDomains} idPrefix={espAd.slug} hours="252"
              overview="Heures de formation prévues, hors examen"
              subtitle="Les exercices pratiques et les mises en situation se déroulent au centre de formation."
              facts={[['Au centre de formation', '174 h'], ['À distance', '78 h'], ['Évaluation', '4 épreuves']]}
              menuTitle="Les six domaines" tabListLabel="Domaines d’activité ESP-AD"
              nextLabel="Domaine suivant" restartLabel="Revenir au début" />
          </div>
        </Section>

        <Section id="evaluation" eyebrow="Évaluation prévue" tone="dark" className={styles.evaluation}
          title={<>Quatre épreuves,<br /><em>une évaluation individuelle</em></>}
          intro="Le jury évalue chaque candidat séparément, y compris pendant les exercices en groupe. Les écrits sont individuels.">
          <div className={styles.examGrid}>
            {espAdAssessments.map(([title, text], index) => (
              <article key={title} className={styles.examCard}>
                <span>Épreuve E{index + 1}</span><h3>{title}</h3><p>{text}</p>
              </article>
            ))}
          </div>
          <div className={styles.validation}>
            <div><h3>Comment le jury se prononce-t-il ?</h3><p>Le projet exige la mention « apte » aux quatre épreuves et la maîtrise des 126 compétences des six domaines, sans compensation.</p></div>
            <div><h3>Peut-on valider un domaine séparément ?</h3><p>Le jury suit les résultats domaine par domaine. Aucun domaine ne donne lieu à une certification partielle ni à un bloc capitalisable.</p></div>
          </div>
        </Section>

        <Section id="debouches" eyebrow="Débouchés envisagés" tone="stone"
          title={<>Où exercer <em>ce métier ?</em></>}
          intro="Les employeurs visés sont les entreprises de sécurité privée et les services internes de sécurité, notamment dans l’industrie, la logistique, le commerce et l’événementiel.">
          <div className={styles.careers}>
            <div>
              <h3>Les emplois visés</h3>
              <ul className={styles.jobs}>
                {['Agent de sécurité armé de catégorie D', 'Agent de surveillance humaine et de gardiennage', 'Agent de contrôle d’accès et de surveillance'].map(job => (
                  <li key={job}><span aria-hidden="true">↗</span>{job}</li>
                ))}
              </ul>
            </div>
            <aside className={styles.sectors}>
              <p className={styles.kicker}>Une activité réglementée</p>
              <h3>Le titre suffit-il pour exercer ?</h3>
              <p>Non. Même en cas d’enregistrement, le titre ne remplacera ni la carte professionnelle ni l’autorisation administrative propre à la mission armée.</p>
              <p>Le projet ESP-AD concerne uniquement la catégorie D et exclut les armes à feu.</p>
            </aside>
          </div>
        </Section>

        <TrainingReferenceCampus editorialId="ecole" title="Notre centre de formation à Puget-sur-Argens"
          description="Découvrez les salles de cours et les espaces où l’équipe d’Intégrale Academy accueille les stagiaires."
          groupLabel="Au centre de formation" groupSize="174 h prévues" />
        <FaqDirectoryLink embedded id="faq-projet" theme="blue" />
        <Section id="contact" eyebrow="Intégrale Academy" tone="paper" title={<>Une question sur <em>l’ESP-AD ?</em></>}
          intro={<>{contactInfo.hours}, un conseiller formation Intégrale Academy répond à vos questions sur le parcours envisagé. Les inscriptions ne sont pas ouvertes sur cette fiche.</>}>
          <div className="flex flex-wrap gap-3">
            <TrainingReferenceAction href={contactInfo.phoneHref}>Appeler le {contactInfo.phone}</TrainingReferenceAction>
            <TrainingReferenceAction href={contactInfo.whatsappHref} newTab>Écrire sur WhatsApp ↗</TrainingReferenceAction>
          </div>
        </Section>
        <div className={styles.legal}>
          <p>Intégrale Sécurité Formations, sous le nom commercial Intégrale Academy, porte ce projet de titre à finalité professionnelle.</p>
          <p>{RNCP_REVIEW_STATUS} Niveau 4 visé.</p>
        </div>
        <TrainingReferenceMobileBar phoneHref={contactInfo.phoneHref} phoneLabel="Appeler" href="#competences" label="Programme" />
      </TrainingReferencePage>
    </article>
  );
}
