import Image from 'next/image';
import { TrainingAdmission, TrainingExamExperience, TrainingOfficialReferences } from '@/components/ApsExperienceSections';
import { IllustratedTrainingJourney } from '@/components/ApsJourney';
import { certificationProjectMetadata } from '@/components/CertificationProjectPage';
import { FaqDirectoryLink } from '@/components/FaqDirectoryLink';
import { ManualArtwork } from '@/components/ManualArtwork';
import { TrainingMissionCards } from '@/components/TrainingMissionCards';
import { TrainingPracticeCards } from '@/components/TrainingPracticeCards';
import { TrainingProgramExplorer } from '@/components/TrainingProgramExplorer';
import {
  TrainingCourseSections, TrainingReferenceAction, TrainingReferenceCampus, TrainingReferenceContact,
  TrainingReferenceHero, TrainingReferenceMobileBar, TrainingReferencePage, TrainingReferenceSection as Section,
} from '@/components/TrainingReferenceLayout';
import { TrainingSectionNavigation, type TrainingSectionNavigationItem } from '@/components/TrainingSectionNavigation';
import { RNCP_REVIEW_STATUS } from '@/data/certification-status';
import { espAd, espAdAssessments, espAdDomains } from '@/data/esp-ad';
import { faqHref } from '@/data/faq/topics';
import { contactInfo } from '@/data/locations';
import experience from '@/components/ApsExperience.module.css';
import aps from '@/components/ApsReferencePage.module.css';
import summary from '@/components/ApsTrainingSummary.module.css';
import project from '@/components/CertificationProjectPage.module.css';
import { journey, missions, situations } from './parcours';
import styles from './page.module.css';

export const metadata = certificationProjectMetadata(espAd);

const chapters = [
  { href: '#metier', label: 'Métier' },
  { href: '#acces', label: 'Prérequis' },
  { href: '#pratique', label: 'Immersion' },
  { href: '#competences', label: 'Programme' },
  { href: '#hybride', label: 'Format' },
  { href: '#evaluation', label: 'Examen' },
  { href: '#debouches', label: 'Débouchés' },
  { href: '#faq-projet', label: 'FAQ' },
] as const satisfies readonly TrainingSectionNavigationItem[];

const requirements = [
  ['Document du CNAPS', 'Le projet prévoit une autorisation préalable d’entrée en formation, une autorisation provisoire d’exercice ou une carte professionnelle permettant d’accéder à la formation visée. Le document doit être en cours de validité.'],
  ['Identité et maîtrise du français', 'Une pièce d’identité valide et les justificatifs administratifs correspondant à votre situation seront demandés. Les candidats concernés devront aussi justifier d’un niveau B1 en français.'],
  ['Diplôme et expérience', 'Le parcours envisagé est accessible sans diplôme et sans qualification préalable en surveillance humaine ou en gardiennage. Il reprend les bases du métier.'],
] as const;

const status = 'Le titre n’est pas encore inscrit au Répertoire national des certifications professionnelles. Le niveau 4 reste soumis à la décision de France compétences.';
const pathways = 'Le projet prévoit la formation initiale, la formation continue et l’alternance. La validation des acquis de l’expérience (VAE) est envisagée si le titre est enregistré au RNCP.';
const validation = 'Le projet exige la mention « apte » aux quatre épreuves et la maîtrise des 126 compétences des six domaines, sans compensation.';
const domainsNote = 'Le jury suit les résultats domaine par domaine. Aucun domaine ne donne lieu à une certification partielle ni à un bloc capitalisable.';
const jobs = [
  ['◉', 'Agent de sécurité armé de catégorie D', 'Sur les sites où la mission est spécifiquement autorisée.'],
  ['↻', 'Agent de surveillance humaine et de gardiennage', 'En entreprise, sur un site industriel ou dans un entrepôt.'],
  ['⇥', 'Agent de contrôle d’accès et de surveillance', 'À l’entrée d’un établissement ou lors d’un événement.'],
] as const;

function ProjectSummary() {
  return (
    <aside data-aps-session aria-label="Le projet ESP-AD en bref"
      className={`${aps.sessionCard} rounded-[2rem] border border-white/80 bg-[#FFFDF8] p-5 text-academy-ink sm:p-6 lg:p-7`}>
      <div data-session-grid>
        <div data-session-overview>
          <span className="inline-block rounded-full bg-blue-50 px-3 py-1.5 text-[.62rem] font-black uppercase tracking-[.12em] text-blue-800 ring-1 ring-blue-200">
            Demande d’enregistrement au RNCP
          </span>
          <h2 className={`${aps.sessionDate} mt-4 text-3xl font-black tracking-[-.04em]`}>En cours d’instruction</h2>
          <p className="mt-2 text-sm leading-6 text-academy-muted">{status}</p>
        </div>
        <dl data-session-details className={summary.facts} aria-label="Parcours envisagé">
          <div className={summary.fact}>
            <dt>Certification</dt>
            <dd><strong>{espAd.acronym}</strong><span>Sécurité privée armée de catégorie&nbsp;D</span><small>Niveau 4 visé</small></dd>
          </div>
          <div className={summary.fact}>
            <dt>Durée prévue</dt>
            <dd><strong>252 h hors examen</strong><span>À distance et en présentiel</span></dd>
          </div>
          <div className={summary.fact}>
            <dt>Programme</dt>
            <dd><strong>6 domaines</strong><span>4 épreuves</span></dd>
          </div>
          <div className={summary.fact}>
            <dt>Lieu de formation</dt>
            <dd><strong>Puget-sur-Argens</strong><span>Côte d’Azur</span></dd>
          </div>
        </dl>
        <div data-session-actions className={styles.information}>
          <Image src={espAd.logo} width={120} height={120} sizes="120px" alt="Logo du projet ESP-AD" className={project.logo} />
          <TrainingReferenceAction href="#contact">Poser une question</TrainingReferenceAction>
          <p className="text-center text-xs font-bold text-academy-muted">Les inscriptions ne sont pas ouvertes sur cette fiche.</p>
        </div>
      </div>
    </aside>
  );
}

function ProjectExamination() {
  return (
    <Section id="evaluation" eyebrow="06 — Examen" title="Quatre épreuves, une évaluation individuelle" tone="dark"
      intro="Le jury évalue chaque candidat séparément, y compris pendant les exercices en groupe. Les écrits sont individuels.">
      <TrainingExamExperience metric="4" label="Épreuves à valider" description="Une étude de cas, deux mises en situation et un questionnaire individuel."
        theory={<>
          <p className={experience.kicker}>01 · Les connaissances</p>
          <h3>40<span>questions en 40 minutes</span></h3>
          <p>Les questions portent sur la réglementation et sur des situations professionnelles.</p>
          <ul><li>Obtenir au moins 24 bonnes réponses.</li><li>Respecter le cadre juridique pendant les trois premières épreuves.</li></ul>
          <p className={experience.examNote}>L’étude de cas donne lieu à un dossier écrit et à une soutenance devant le jury.</p>
        </>}
        practice={<>
          <Image src="/images/aps/experience/examen.webp" width={1536} height={1024} sizes="(max-width: 800px) 92vw, 740px"
            alt="Une candidate en ronde rend compte d’un incident sous le regard d’une évaluatrice." />
          <div>
            <p className={experience.kicker}>02 · La pratique</p>
            <h3>Deux mises en situation</h3>
            <div className={experience.examSituations}>
              <p><strong>Surveillance d’un site</strong><span>En 30 minutes, le groupe passe par trois postes différents.</span></p>
              <p><strong>Gestion d’un incident</strong><span>Après 40 minutes en groupe, chaque candidat rédige son compte rendu en 15 minutes.</span></p>
            </div>
          </div>
        </>}
        validation={<>
          <div><p className={experience.kicker}>03 · Comment le jury se prononce-t-il ?</p><p>{validation}</p></div>
          <strong>ESP-AD<small>Projet de titre · Niveau 4 visé</small></strong>
        </>}>
        <details className={experience.examMore}>
          <summary>Le détail des quatre épreuves et les conditions de validation <span className={experience.plus} aria-hidden="true">+</span></summary>
          <div className={experience.examMoreGrid}>
            {espAdAssessments.map(([title, text], index) => (
              <article key={title}><h4>Épreuve E{index + 1} · {title}</h4><p>{text}</p></article>
            ))}
            <article><h4>Peut-on valider un domaine séparément ?</h4><p>{domainsNote}</p></article>
          </div>
        </details>
      </TrainingExamExperience>
    </Section>
  );
}

export default function EspAdProjectPage() {
  return (
    <article className={`${project.project} ${styles.sheet}`} data-certification-project={espAd.slug}>
      <TrainingReferencePage theme="blue" className={aps.courseLayout}>
        <TrainingReferenceHero
          id={espAd.slug} badge="ESP-AD · En cours d’instruction par France compétences" className={styles.hero}
          heading={espAd.heading} accent={espAd.accent}
          tagline={espAd.equipment}
          description={<p>{espAd.scope}</p>}
          illustration={{ src: '/images/formation-scenes-manuel/esp-ad-mission.webp', alt: 'Deux agents de sécurité privée en mission dans un centre commercial, avec leur équipement de catégorie D à la ceinture.' }}
          caption="La surveillance armée" title={espAd.acronym}
          primaryAction={{ href: '#competences', label: 'Explorer le programme' }}
          secondaryAction={{ href: contactInfo.phoneHref, label: 'Parler à un conseiller formation Intégrale Academy' }}>
          <ProjectSummary />
        </TrainingReferenceHero>

        <TrainingSectionNavigation mark="ESP-AD" title="Sécurité armée" eyebrowLabel="Projet de titre" theme="blue"
          items={chapters} registrationHref="#contact" registrationLabel="Nous contacter" ariaLabel="Sommaire du projet ESP-AD" />

        <IllustratedTrainingJourney content={journey}>
          <Section id="metier" eyebrow="01 — Le métier" title="Six exemples de missions armées"
            intro="Lorsque les risques le justifient, l’équipier assure une surveillance renforcée pour protéger les personnes et les biens. Le port d’une arme de catégorie D exige une autorisation propre à la mission.">
            <TrainingMissionCards items={missions} label="Mission armée" />
            <div className={`${aps.liftCard} mt-8 grid gap-5 rounded-[2rem] border border-academy-line bg-white p-6 shadow-soft lg:grid-cols-[.7fr_1.3fr] lg:p-8`}>
              <div>
                <p className={experience.kicker}>À qui s’adresse le parcours ?</p>
                <h3 className="mt-3 text-3xl font-black">Les voies d’accès</h3>
                <p className="mt-4 leading-7 text-academy-muted">Aucune expérience dans la sécurité privée n’est exigée au départ.</p>
              </div>
              <ul className="grid gap-3 sm:grid-cols-2">
                {['Formation initiale', 'Formation continue', 'Alternance', 'VAE si le titre est enregistré au RNCP'].map(item => (
                  <li key={item} className="flex items-center gap-3 rounded-2xl bg-academy-bg p-4 font-bold">
                    <span aria-hidden="true" className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-sky-100 text-xs font-black text-sky-700">✓</span>{item}
                  </li>
                ))}
              </ul>
            </div>
          </Section>
        </IllustratedTrainingJourney>

        <TrainingCourseSections
          admission={
            <Section id="acces" eyebrow="02 — Admission" tone="stone" title="Faut-il déjà être agent de sécurité ?"
              intro="Non. Le projet s’adresse aussi aux personnes en reconversion. Le niveau 4 est celui que vise le titre à l’issue du parcours.">
              <TrainingAdmission course={espAd.slug} action="#contact" actionLabel="Échanger avec l’équipe"
                lead={<><h3>Se former ou <em>faire valoir son expérience</em></h3><p>{pathways}</p></>}
                points={requirements.map(([title, detail]) => ({ title, content: <p>{detail}</p> }))}
                note="Conditions d’accès envisagées dans le dossier soumis à France compétences."
                steps={<>Document du CNAPS <span>·</span> Identité et français <span>·</span> Parcours antérieur</>} />
            </Section>
          }
          immersion={
            <Section id="pratique" eyebrow="03 — Immersion terrain" title="Trois exemples de mises en situation" tone="dark"
              intro="Lors d’une mission armée, l’équipier doit pouvoir expliquer ses décisions. Au centre de formation, les stagiaires s’exercent aussi à dialoguer avec le public et à alerter les secours.">
              <TrainingPracticeCards columns={3} items={situations.map(({ icon, title, text, illustration }) => ({
                icon, title, text,
                visuals: [{ kind: illustration.src, illustration: (
                  <ManualArtwork natural illustration={illustration} className={`${aps.manualVisual} ${aps.naturalVisual}`}
                    sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 560px" />
                ) }],
              }))} />
              <a href="#ecole" className="mt-6 inline-flex items-center gap-2 font-bold text-blue-200 underline underline-offset-4 hover:text-white">
                Découvrir le centre de formation <span aria-hidden="true">↓</span>
              </a>
            </Section>
          }
          campus={<TrainingReferenceCampus editorialId="ecole" title="Notre centre de formation à Puget-sur-Argens"
            description="Découvrez les salles de cours et les espaces où l’équipe d’Intégrale Academy accueille les stagiaires."
            groupLabel="Au centre de formation" groupSize="174 h prévues" />}
          brochure={null}
          program={
            <Section id="competences" eyebrow="04 — Programme envisagé" title="Six domaines d’activité"
              intro="Le quatrième domaine aborde notamment les armes de catégorie D. Aux 246 heures réparties entre les six domaines s’ajoutent 6 heures de cas pratiques pour préparer les épreuves.">
              <TrainingProgramExplorer units={espAdDomains} idPrefix={espAd.slug} hours="252"
                overview="Heures de formation prévues, hors examen"
                subtitle="Les exercices pratiques et les mises en situation se déroulent au centre de formation."
                facts={[['Au centre de formation', '174 h'], ['À distance', '78 h'], ['Évaluation', '4 épreuves']]}
                menuTitle="Les six domaines" tabListLabel="Domaines d’activité ESP-AD"
                nextLabel="Domaine suivant" restartLabel="Revenir au début" />
            </Section>
          }
          format={
            <Section id="hybride" eyebrow="05 — Distanciel + Présentiel" title="Comment se répartissent vos heures de formation ?" tone="paper">
              <div className={experience.hybrid}>
                <div className={experience.remoteCopy}>
                  <p className={experience.kicker}>Apprendre à distance</p>
                  <h3><strong>78 h</strong><br />de cours en ligne</h3>
                  <p>Les enseignements en ligne prévus dans le projet complètent le travail en groupe au centre de formation. Les 252 heures du parcours excluent le temps d’examen.</p>
                  <a className={experience.primaryLink} href="#competences">Explorer le programme <span aria-hidden="true">↑</span></a>
                </div>
                <Image src="/images/aps/experience/programme.webp" alt="Au centre de formation, une intervenante présente un plan à un groupe en salle de cours."
                  width={1536} height={1024} sizes="(max-width: 800px) 92vw, 720px" className="w-full rounded-3xl" />
              </div>
              <div className={experience.inPerson}>
                <div><p className={experience.kicker}>À Puget-sur-Argens</p><h3><strong>174 h</strong> au centre de formation</h3></div>
                <p><strong>Mises en situation</strong><span>Surveillance armée, accueil et travail au poste de sécurité.</span></p>
                <p><strong>Cas pratiques</strong><span>Les 6 heures de préparation aux épreuves sont incluses dans le parcours.</span></p>
                <a href="#pratique">Voir les ateliers <span aria-hidden="true">↑</span></a>
              </div>
            </Section>
          }
          pack={null}
          exam={<ProjectExamination />}
          dates={null}
          enrollment={null}
          outcomes={
            <Section id="debouches" eyebrow="07 — Débouchés envisagés" title="Où exercer ce métier ?" tone="paper"
              intro="Les employeurs visés sont les entreprises de sécurité privée et les services internes de sécurité, notamment dans l’industrie, la logistique, le commerce et l’événementiel.">
              <div className="grid gap-4 md:grid-cols-3">
                {jobs.map(([icon, title, detail], i) => (
                  <article key={title} className={`${aps.outcomeCard} rounded-[1.7rem] border p-6 ${['border-blue-200 bg-blue-50', 'border-sky-200 bg-sky-50', 'border-yellow-300 bg-yellow-50'][i]}`}>
                    <span className={aps.jobIcon} aria-hidden="true">{icon}</span>
                    <h3 className="mt-3 text-2xl font-black">{title}</h3>
                    <p className="mt-3 leading-7 text-academy-muted">{detail}</p>
                  </article>
                ))}
              </div>
              <div className="mt-5 rounded-[1.4rem] border border-yellow-300 bg-yellow-50 p-4 font-bold text-yellow-900">
                Le projet ESP-AD concerne uniquement la catégorie D et exclut les armes à feu.
              </div>
              <article className={experience.workplaces}>
                <div><p className={experience.kicker}>Les emplois visés</p><h3>Où travailler ?</h3></div>
                <ul>{['Sites industriels', 'Plateformes logistiques', 'Commerces', 'Événements'].map(place => <li key={place}>{place}</li>)}</ul>
                <p className={experience.workplaceNote}><strong>Le titre suffit-il pour exercer ?</strong> Non. Même en cas d’enregistrement, le titre ne remplacera ni la carte professionnelle ni l’autorisation administrative propre à la mission armée.</p>
              </article>
            </Section>
          }
          references={
            <TrainingOfficialReferences course={espAd.slug} id="reperes-projet" number="08" sectionLabel="Repères du projet"
              title={<>Où en est la demande <em>d’enregistrement au RNCP ?</em></>}
              intro={status} qualification={espAd.acronym} name={espAd.title}
              certificateLabel="Projet de titre à finalité professionnelle"
              registryLabel="Demande d’enregistrement au RNCP" registryCode="En cours d’instruction par France compétences"
              facts={[['Niveau visé', 'Niveau 4'], ['Évaluation prévue', '4 épreuves']]}
              url={faqHref(espAd.slug)} sourceLabel="Consulter les questions sur l’ESP-AD"
              conditionsLabel="Une activité réglementée" profession="Les conditions d’exercice"
              conditions={['Une carte professionnelle correspondant à l’activité exercée.', 'Une autorisation administrative propre à la mission armée.']}
              professionNote="L’enregistrement éventuel du titre ne dispense pas de ces démarches."
              detailsTitle="Les voies d’accès et la validation des six domaines"
              details={<><p>{pathways}</p><p>{domainsNote}</p></>} />
          }
        />

        <FaqDirectoryLink embedded id="faq-projet" theme="blue" />
        <div id="contact">
          <TrainingReferenceContact schoolStyle title="Une question sur l’ESP-AD ?"
            description={`${contactInfo.phoneHoursMessage} Vous pouvez demander à échanger avec un conseiller formation Intégrale Academy sur le parcours envisagé. Les inscriptions ne sont pas ouvertes sur cette fiche.`}
            adviser={{ person: 'cassandre', name: 'Cassandre MENARD', role: 'Responsable commerciale', phone: contactInfo.phone, phoneHref: contactInfo.phoneHref }}
            href={contactInfo.whatsappHref} appointmentLabel="Écrire sur WhatsApp ↗" appointmentNewTab
            topics={['Vérifier les prérequis', 'Comprendre le programme', 'Suivre le projet']} />
        </div>
        <div className={project.legal}>
          <p>Intégrale Sécurité Formations, sous le nom commercial Intégrale Academy, porte ce projet de titre à finalité professionnelle.</p>
          <p>{RNCP_REVIEW_STATUS} Niveau 4 visé.</p>
        </div>
        <TrainingReferenceMobileBar phoneHref={contactInfo.phoneHref} phoneLabel="Appeler" href="#competences" label="Programme" />
      </TrainingReferencePage>
    </article>
  );
}
