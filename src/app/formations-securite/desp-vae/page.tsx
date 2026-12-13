import { TrainingImmersionSection } from '@/components/TrainingImmersionSection';
import Image from 'next/image';
import { TrainingAdmission, TrainingExamExperience } from '@/components/ApsExperienceSections';
import { TrainingProgramExplorer } from '@/components/TrainingProgramExplorer';
import { TrainingEnrollmentSection } from '@/components/TrainingEnrollmentSection';
import { DespOfficialReferences } from '@/components/DespOfficialReferences';
import { DespCareerPaths } from '@/components/DespCareerPaths';
import layout from '@/components/TrainingReferenceLayout.module.css';
import experience from '@/components/ApsExperience.module.css';
import { CourseFilm } from '@/components/CourseFilm';
import { CourseBrochureCard } from '@/components/CourseBrochureCard';
import { TrainingReferenceMissions, TrainingCourseSections, TrainingReferencePage, TrainingReferenceSection, TrainingReferenceCampus, TrainingReferenceContact, TrainingReferenceMobileBar } from '@/components/TrainingReferenceLayout';
import { TrainingCourseTestimonials, courseReviewCopy } from '@/components/TrainingCourseTestimonials';
import { originalArtwork } from '@/data/originalArtwork';
import { CourseJourney } from '@/components/CourseJourney';
import { TrainingWelcomePack } from '@/components/TrainingWelcomePack';

import { DESP_VAE_REQUEST_URL } from '@/lib/contact-request';
import { createPageMetadata } from '@/lib/seo';
import { VaeEligibilityModal } from '@/components/VaeEligibilityModal';
import { isPublicUpcomingSession } from '@/components/PublicTrainingSessions';
import { TrainingDatesPricingSection } from '@/components/TrainingDatesPricingSection';
import { TrainingSectionNavigation } from '@/components/TrainingSectionNavigation';
import { DespIllustratedCards, type DespIllustratedCard } from '@/components/DespIllustratedCards';
import { Button, ConversionStrip, FeatureCard } from '@/components/ui';
import { FaqDirectoryLink } from '@/components/FaqDirectoryLink';
import { DespHero } from '@/components/DespHero';
import { listPublicSessions as listSessions } from '@/lib/training-data';
import { despVaeAdmin } from '@/data/despVae';

export const dynamic = 'force-dynamic';

export const metadata = createPageMetadata('/vaedirigeant');

const navigationItems = [
  { label: 'La VAE', href: '#vae' },
  { label: 'Éligibilité', href: '#eligibilite' },
  { label: 'Parcours', href: '#parcours' },
  { label: 'Jury', href: '#jury' },
  { label: 'Dates & tarifs', href: '#dates-tarifs' },
  { label: 'Inscription', href: '#inscription-financement' },
  { label: 'Débouchés', href: '#debouches' },
  { label: 'FAQ', href: '#faq-desp-vae' },
] as const;

const objectives = [
  'Analyser votre expérience et vérifier sa cohérence avec le référentiel DESP.',
  'Constituer un dossier de preuves solide pour la validation des acquis.',
  'Préparer la rédaction du dossier de validation et le passage devant le jury de certification.',
];

const accompaniment = [
  'diagnostic initial', 'aide à l’identification des compétences', 'construction du calendrier', 'aide au dossier de faisabilité', 'aide à la sélection des expériences', 'méthodologie de rédaction', 'relecture et retours pédagogiques', 'organisation des preuves', 'préparation de la présentation orale', 'simulation de jury', 'suivi administratif',
];

const evaluation = [
  'Étude du dossier de validation.',
  'Échange avec le jury de certification selon la convocation du certificateur.',
  'L’offre proposée vise une VAE totale du titre DESP. Les cinq activités du référentiel doivent être validées pour obtenir la certification complète.',
  'En l’absence de validation complète, la décision et les éventuelles préconisations relèvent exclusivement du jury et du certificateur.',
];

const outcomes = [
  'Reconnaissance du titre RNCP40385 de niveau 5 (Bac +2) par la VAE.',
  'Demande d’agrément dirigeant auprès du CNAPS après obtention du titre.',
  'Valorisation officielle de l’expérience professionnelle.',
];

const why = [
  'Parcours adapté aux profils déjà expérimentés.',
  'Accompagnement ciblé sur les preuves, le dossier de faisabilité, le dossier de validation et le jury.',
  'Démarche adaptée lorsque l’expérience couvre déjà les compétences du titre.',
];

const profiles = ['dirigeants ou anciens dirigeants d’une entreprise', 'associés d’une entreprise de sécurité privée', 'directeurs d’agence', 'responsables d’exploitation', 'responsables sécurité', 'responsables administratifs, commerciaux ou financiers', 'managers ayant exercé des responsabilités importantes', 'créateurs ou repreneurs disposant déjà d’une expérience concrète', 'professionnels ayant piloté des équipes et des prestations'];
const domains = ['cadrage d’un projet de création ou de reprise', 'conformité réglementaire de la sécurité privée', 'gestion financière, juridique et administrative', 'gestion marketing et commerciale', 'recrutement, management et pilotage des équipes'];
const steps = [
  {
    title: 'Diagnostic du parcours',
    description: 'Un conseiller formation Intégrale Academy analyse les fonctions exercées, les responsabilités, la durée et la nature des expériences ainsi que les preuves disponibles.',
    scenes: [{ kind: 'profile-review', description: 'Animation d’un parcours professionnel analysé au regard du référentiel DESP' }],
  },
  {
    title: 'Dossier de faisabilité',
    description: 'Le candidat décrit son parcours et les activités en lien avec le DESP afin de demander officiellement la recevabilité de sa démarche.',
    scenes: [{ kind: 'feasibility', description: 'Animation d’un dossier de faisabilité complété puis vérifié' }],
  },
  {
    title: 'Décision de recevabilité',
    description: 'Le certificateur étudie le dossier. Une décision favorable autorise la poursuite du parcours, mais ne garantit pas la délivrance du titre.',
    scenes: [{ kind: 'approval', description: 'Animation d’un dossier examiné pour la décision de recevabilité du parcours VAE' }],
  },
  {
    title: 'Dossier de validation',
    description: 'Le candidat décrit précisément des situations professionnelles réelles et démontre les compétences mobilisées dans chacun des cinq domaines du référentiel.',
    scenes: [
      { kind: 'evidence', description: 'Animation de pièces professionnelles classées dans un dossier de preuves' },
      { kind: 'competencies', description: 'Animation des cinq domaines de compétences DESP présentés dans le dossier de validation' },
    ],
  },
  {
    title: 'Préparation du jury',
    description: 'L’accompagnement permet de structurer la présentation, anticiper les questions et expliquer clairement les choix professionnels réalisés.',
    scenes: [{ kind: 'jury', description: 'Animation d’une présentation orale préparée face à un jury professionnel' }],
  },
  {
    title: 'Jury de certification',
    description: 'Le jury étudie le dossier et interroge le candidat sur ses expériences, ses décisions et sa maîtrise des compétences attendues.',
    scenes: [{ kind: 'certificate', description: 'Animation du titre DESP obtenu après validation du jury' }],
  },
] as const satisfies readonly DespIllustratedCard[];
const proofs = [
  ['Création ou reprise', ['business plan', 'étude de marché', 'statuts', 'prévisionnel', 'plan de financement', 'documents de création ou de reprise']],
  ['Réglementation et CNAPS', ['agréments et autorisations', 'procédures internes', 'contrôles de cartes professionnelles', 'contrats de sous-traitance', 'documents de conformité', 'consignes réglementaires']],
  ['Gestion financière et administrative', ['budgets', 'tableaux de bord', 'factures', 'éléments comptables', 'suivi de trésorerie', 'contrats', 'attestations d’assurance']],
  ['Développement commercial', ['propositions commerciales', 'devis', 'réponses à des appels d’offres', 'plans de prospection', 'supports de communication', 'suivi de clientèle']],
  ['Management', ['organigrammes', 'plannings', 'fiches de poste', 'processus de recrutement', 'entretiens', 'évaluations', 'plans de formation', 'procédures disciplinaires']],
] as const;
const juryTopics = ['son projet d’entreprise', 'la réglementation de la sécurité privée', 'les démarches CNAPS', 'ses choix financiers', 'la gestion administrative', 'les ressources humaines', 'la stratégie commerciale', 'les appels d’offres', 'la gestion des clients', 'les situations difficiles rencontrées'];
const afterValidation = ['Obtention du titre RNCP40385 de niveau 5 (Bac +2)', 'Demande d’agrément dirigeant auprès du CNAPS', 'Demande d’autorisation d’exercice de l’entreprise', 'Démarrage de l’activité après obtention des autorisations nécessaires'];

async function getSessions(){return (await listSessions()).filter((session:any)=>isPublicUpcomingSession(session)&&session.training?.slug==='desp-vae');}

export default async function DespVaePage(){
  const sessions = await getSessions();
  const includedEntries = Object.entries(despVaeAdmin.included).filter(([,value])=>Boolean(value));
  return <TrainingReferencePage theme="orange" className={layout.editorialCourse}>
    <DespHero variant="vae" title="Dirigeant d’entreprise de sécurité privée par la VAE" subtitle={<p>Valorisez votre expérience en gestion, management ou direction. Nous vous accompagnons pour constituer votre dossier de preuves et préparer le jury du titre DESP.</p>} stats={[["Format","VAE","accompagnement individualisé"],["Durée","Variable","selon dossier et jury"],["Tarif 2027",despVaeAdmin.price,"TTC"],["Lieu","Distance","jury selon convocation"],["RNCP",despVaeAdmin.rncp,despVaeAdmin.level],["Objectif","Titre DESP","validation totale visée"]]} sessions={sessions}/>
    <TrainingSectionNavigation
      mark="DESP"
      title="DESP en VAE"
      items={navigationItems}
      registrationHref={DESP_VAE_REQUEST_URL}
      theme="orange"
    />


    <CourseFilm film="desp" title="Le métier visé par la VAE"
      description="Cette présentation du DESP donne un aperçu des responsabilités du dirigeant. Lesquelles exercez-vous déjà dans votre entreprise ?" />

    <CourseJourney course="desp-vae">
      <TrainingReferenceSection id="vae" eyebrow="01 — La VAE" title="Obtenir le DESP grâce à votre expérience" tone="paper">
        <TrainingReferenceMissions label="Parcours" items={[{
          title: 'De l’expérience au titre', description: 'La Validation des acquis de l’expérience permet de faire reconnaître officiellement les compétences acquises au cours de votre parcours professionnel ou extra-professionnel.',
          illustration: originalArtwork['desp-vae-accompagnement'], landscapeFocus: '50% 41%',
          body: <><p>Elle ne consiste pas à suivre les 245 heures de la formation initiale. Le candidat doit démontrer, à l’aide de situations réelles et de preuves, qu’il maîtrise les compétences attendues d’un dirigeant d’entreprise de sécurité privée.</p><p className="mt-4 text-sm font-bold">Dossier VAE · Preuves structurées<br />Identifier · démontrer · présenter</p></>,
        }]} />
        <Note>La VAE n’est ni une équivalence automatique, ni un raccourci fondé uniquement sur le nombre d’années d’expérience. La décision appartient au jury de certification.</Note>
        <details className={layout.chapterNotes}><summary>La VAE DESP en bref</summary>
          <div className="grid gap-4 md:grid-cols-3"><FeatureCard title="Durée">{despVaeAdmin.duration}<br/><br/>{despVaeAdmin.durationNote}</FeatureCard><FeatureCard title="Public concerné">Profils expérimentés en sécurité, encadrement, gestion, création ou direction d’entreprise.</FeatureCard><FeatureCard title="Prérequis">Expérience justifiée en management, création, gestion d’entreprise ou responsabilités proches du référentiel DESP.</FeatureCard><FeatureCard title="Lieux">Accompagnement VAE possible en visioconférence ; jury selon convocation. L’accompagnement peut être réalisé à distance selon l’organisation convenue. Le lieu, la date et le format du jury dépendent de la convocation du certificateur.</FeatureCard><FeatureCard title="Financement">CPF, entreprise, OPCO, France Travail ou financement personnel selon dossier.</FeatureCard><FeatureCard title="Certification / examen">Titre RNCP Dirigeant d’entreprise de sécurité privée – niveau 5 (Bac +2)<br/><br/>La certification permet de justifier de l’aptitude professionnelle nécessaire à la demande d’agrément dirigeant. L’agrément est ensuite délivré séparément par le CNAPS après étude du dossier.<br/><br/>{despVaeAdmin.rncp} · {despVaeAdmin.level} · Certificateur : {despVaeAdmin.certifier} · Échéance actuelle : {despVaeAdmin.deadline}<br/>Tarif actuel de l’accompagnement : {despVaeAdmin.price}</FeatureCard></div>
        </details>
      </TrainingReferenceSection>
    </CourseJourney>
    <TrainingCourseSections
      admission={
        <TrainingReferenceSection id="eligibilite" eyebrow="02 — Admission" title="Votre dossier est-il prêt pour la VAE DESP ?" tone="stone">
          <div id="admission"><TrainingAdmission course="desp-vae" action={DESP_VAE_REQUEST_URL} actionLabel="Faire étudier mon parcours"
            lead={<><p className={experience.kicker}>Test rapide</p><h3>Tester mon <em>éligibilité à la VAE</em></h3><p>Répondez à quelques questions pour savoir si votre profil semble compatible avec une démarche VAE DESP.</p><div className="my-4"><VaeEligibilityModal /></div></>}
            points={[
              { title: 'À qui s’adresse la VAE DESP ?', content: <BulletList items={profiles} /> },
              { title: 'Recevabilité', content: <p>Il n’existe pas de durée minimale générale d’expérience pour engager une VAE. La recevabilité dépend avant tout du lien direct entre les activités réellement exercées et le référentiel du titre.</p> },
              { title: 'Les cinq domaines à maîtriser', content: <><p>Le candidat doit pouvoir démontrer une expérience significative dans les domaines suivants :</p><BulletList items={domains} /></> },
            ]}
            note={<><strong>Point de vigilance</strong><br />Une expérience limitée à l’activité opérationnelle d’agent de sécurité ne suffit généralement pas à démontrer les compétences de direction, de gestion, de commerce et de management attendues.</>}
            steps={<>Diagnostic du parcours <span>→</span> Dossier de faisabilité <span>→</span> Décision de recevabilité</>} /></div>
        </TrainingReferenceSection>
      }
      immersion={
        <>
        <TrainingImmersionSection intro="En VAE, le travail porte sur votre expérience de dirigeant. Voici trois exemples de ce que vous préparez avec votre accompagnateur."
          examples={[
            { title: 'Décrire une décision vécue', text: 'Reprenez une situation réelle de votre parcours. Précisez votre rôle, la décision que vous avez prise et son résultat.', illustration: originalArtwork['desp-vae-parcours-entretien'] },
            { title: 'Réunir ses preuves', text: 'Sélectionnez les documents professionnels qui étayent votre récit et expliquez ce que chacun démontre.', illustration: originalArtwork['desp-vae-preuves'] },
            { title: 'Préparer l’entretien', text: 'Présentez une expérience à votre accompagnateur et entraînez-vous à expliquer vos choix devant le jury.', illustration: originalArtwork['desp-vae-jury'] },
          ]} />
        <TrainingReferenceSection id="parcours" eyebrow="Votre démarche de validation" title="Le parcours VAE en six étapes" tone="dark">
          <DespIllustratedCards items={steps} variant="vae" />
        </TrainingReferenceSection>
        </>
      }
      campus={<TrainingReferenceCampus editorialId="ecole-desp-vae" groupLabel="Accompagnement VAE" groupSize="Individualisé"
        description="L’accompagnement peut être réalisé à distance selon l’organisation convenue. Le lieu, la date et le format du jury dépendent de la convocation du certificateur." />}
      brochure={<CourseBrochureCard course="vaedirigeant" requestHref={DESP_VAE_REQUEST_URL} />}
      program={
        <TrainingReferenceSection id="preuves" eyebrow="04 — Dossier de validation" title="Quelles preuves fournir ?" tone="paper">
          <TrainingProgramExplorer idPrefix="vae-preuves" menuTitle="Les familles de preuves" tabListLabel="Preuves du dossier VAE"
            nextLabel="Famille suivante" restartLabel="Revenir à la première famille" hours="5" unitLabel="" overview="Domaines du référentiel" subtitle="Dossier de validation"
            facts={[['Démarche', 'Expériences réelles'], ['Accompagnement', 'Individualisé'], ['Évaluation', 'Jury de certification']]}
            units={proofs.map(([title, items], index) => ({ number: String(index + 1).padStart(2, '0'), title, items, delivery: 'Dossier de validation' }))} />
          <Note>Les preuves doivent être authentiques, compréhensibles et directement liées aux activités décrites.</Note>
          <Note>Les données personnelles, informations sensibles, noms de clients, tarifs confidentiels et éléments relevant du secret des affaires doivent être anonymisés lorsque cela est nécessaire.</Note>
        </TrainingReferenceSection>
      }
      format={
        <TrainingReferenceSection id="accompagnement" eyebrow="05 — Accompagnement VAE" title="Accompagnement VAE" tone="stone">
          <div className="grid gap-6 lg:grid-cols-2"><div><h3 className="mb-4 text-2xl font-black">Objectifs de la formation</h3><BulletList items={objectives} /></div>
            <div><h3 className="mb-4 text-2xl font-black">Votre accompagnement</h3><BulletList items={accompaniment} /></div></div>
          <Note><strong>Rôle de l’accompagnateur</strong><br />L’accompagnateur aide le candidat à analyser et présenter son expérience. Il ne rédige pas le dossier à sa place et ne peut pas garantir la décision du jury.</Note>
        </TrainingReferenceSection>
      }
      pack={<TrainingWelcomePack course="desp-vae" />}
      exam={
        <TrainingReferenceSection id="jury" eyebrow="06 — Jury VAE" title="Comment se déroule le jury VAE ?" tone="dark">
          <div id="examen"><TrainingExamExperience metric="3" label="Professionnels" description="Le jury est composé de trois professionnels extérieurs au certificateur, indépendants du parcours et du candidat."
            theory={<><p className={experience.kicker}>Modalités d’évaluation</p><h3>Dossier<span>de validation</span></h3><p>Le jury étudie le dossier de validation puis échange avec le candidat afin de vérifier que les compétences présentées correspondent à celles du titre DESP.</p><BulletList items={evaluation.slice(0, 2)} /></>}
            practice={<><Image {...originalArtwork['desp-vae-jury']} width={1536} height={1024} sizes="(max-width: 800px) 92vw, 740px" />
              <div><p className={experience.kicker}>Entretien avec le jury</p><h3>Présenter votre expérience</h3><p>Le jury peut notamment interroger le candidat sur : {juryTopics.join(', ')}.</p></div></>}
            validation={<><div><p className={experience.kicker}>Validation</p>{evaluation.slice(2).map(item => <p key={item}>{item}</p>)}</div><strong>DESP<small>Titre de niveau 5 (Bac +2)</small></strong></>} /></div>
        </TrainingReferenceSection>
      }
      dates={<>
        <TrainingDatesPricingSection compact showCompactBenefits eyebrow="07 — Dates & tarifs" assessmentLabel="Jury"
          title={sessions.length ? 'Choisissez votre prochaine session' : 'Votre calendrier de VAE'} intro={despVaeAdmin.duration} emptyBadgeLabel="Calendrier individuel" emptyTitle="Préparez votre parcours VAE" emptyDescription={despVaeAdmin.durationNote}
      priceYear={2027}
      sessions={sessions}
      theme="orange"
      seatCapacity={20}
      defaultPrice={despVaeAdmin.price}
      defaultLocation="À distance · jury selon convocation"
      priceDescription="Accompagnement VAE individualisé · jury de certification"
      benefits={['CPF', 'France Travail', 'Employeur / OPCO', 'Accompagnement dédié']}
      registrationHref={() => DESP_VAE_REQUEST_URL}
      priceAction={{ href: DESP_VAE_REQUEST_URL, label: 'Étudier mon financement →' }}
      emptyAction={{ href: DESP_VAE_REQUEST_URL, label: 'Recevoir les prochaines dates →' }}
    />
        <section className="page-container py-8"><h2 className="text-2xl font-black">Ce qui est inclus dans les {despVaeAdmin.price}</h2>{includedEntries.length>0 ? <div className="mt-5 grid gap-3">{includedEntries.map(([key,value])=><FeatureCard key={key} title={key}>{String(value)}</FeatureCard>)}</div> : <Note>Un devis détaillé précisant les prestations incluses est remis avant tout engagement.</Note>}</section>
      </>}
      enrollment={<>
        <TrainingEnrollmentSection number="08" title="Votre inscription en VAE" steps={[
          { title: 'Diagnostic du parcours', description: 'Vous échangez sur vos expériences en lien avec les activités du dirigeant.' },
          { title: 'Étude du financement et devis', description: 'L’équipe vous remet un devis détaillé pour étudier la prise en charge de votre accompagnement.' },
          { title: 'Dossier de faisabilité', description: 'Vous décrivez votre parcours et les activités exercées en lien avec le titre DESP.' },
          { title: 'Décision de recevabilité', description: 'Vous recevez la décision qui détermine la suite de votre démarche.' },
          { title: 'Accompagnement individuel', description: 'Vous préparez votre dossier de validation, vos preuves et votre présentation devant le jury.' },
        ]}
          intro={despVaeAdmin.durationNote} registration={{ href: DESP_VAE_REQUEST_URL, label: 'Recevoir un devis VAE' }}
          requestHref={DESP_VAE_REQUEST_URL}
          optionsHeading="Financements" fundingTitle="Simulez votre reste à charge" fundingNote={<><p>Estimez le montant restant après vos aides et votre CPF.</p><p>Le financement porte sur les prestations prévues au devis. Il ne signifie pas que la recevabilité ou la réussite devant le jury est garantie.</p></>}
          options={despVaeAdmin.financing.map((text, index) => [fundingLabels[index], text])}
          funding={{ href: DESP_VAE_REQUEST_URL, label: 'Recevoir un devis VAE personnalisé' }} />
        <TextBlock title="Accessibilité"><p>Intégrale Academy étudie les besoins d’adaptation de chaque candidat, notamment pour les RDV téléphoniques, les outils numériques et la préparation du jury.</p><p>Référent handicap : {despVaeAdmin.accessibilityReferent.name} · {despVaeAdmin.accessibilityReferent.email} · {despVaeAdmin.accessibilityReferent.phone}</p></TextBlock>
        <ConversionStrip theme="orange" requestHref={DESP_VAE_REQUEST_URL} />
      </>}
      outcomes={<>
        <DespCareerPaths course="vae" outcomes={outcomes} />
        <Info title="Après la validation du titre" items={afterValidation} />
        <section id="comparatif-initial-vae" className="page-container py-8"><h2 className="text-2xl font-black">Comparer DESP initial et DESP VAE</h2><div className="mt-5 grid gap-4 md:grid-cols-2"><FeatureCard title="DESP initial">destiné aux personnes devant acquérir les compétences · 245 heures de formation · cours, études de cas et évaluations · parcours à distance et en présentiel.</FeatureCard><FeatureCard title="DESP VAE">destiné aux personnes maîtrisant déjà les compétences · pas de formation initiale de 245 heures · dossier fondé sur des expériences réelles · accompagnement à l’analyse et à la rédaction · présentation devant un jury.</FeatureCard></div><Note>Lorsque l’expérience ne couvre pas suffisamment les cinq activités du titre, la formation initiale est généralement plus adaptée.</Note><div className="mt-5"><Button href={DESP_VAE_REQUEST_URL} variant="orange">Faire étudier mon parcours</Button></div></section>
        <Info title="Pourquoi suivre cette VAE chez Intégrale Academy" items={why}/>
      </>}
      references={<DespOfficialReferences course="desp-vae" conditions={afterValidation} note="Le titre DESP, l’agrément personnel du dirigeant et l’autorisation d’exercice de l’entreprise sont trois éléments distincts."
        detailsTitle="Titre, agrément et autorisation" details={<p>La réussite de la VAE ne garantit pas automatiquement l’agrément CNAPS. Le CNAPS vérifie séparément les conditions de nationalité, d’honorabilité, d’aptitude professionnelle et les autres conditions réglementaires.</p>} />}
    />
    <TrainingCourseTestimonials layout="home" copy={courseReviewCopy} category="VAE DESP" />
    <div id="faq-desp-vae"><FaqDirectoryLink embedded theme="orange" /></div>
    <TrainingReferenceContact schoolStyle
      description={<><p className="font-bold">Cassandre MENARD, Responsable commerciale, vous accompagne dans votre choix</p><p>Elle étudie votre expérience, vous aide à choisir entre le DESP initial et la VAE et vous présente les modalités d’accompagnement et de financement.</p></>}
      href={DESP_VAE_REQUEST_URL}
      additionalActions={<><VaeEligibilityModal label="Tester mon éligibilité"/><Button href={DESP_VAE_REQUEST_URL} variant="orange">Recevoir un devis VAE</Button></>}
    />
    <TrainingReferenceMobileBar href="#eligibilite" label="Tester mon éligibilité" />
  </TrainingReferencePage>
}

const fundingLabels = ['CPF', 'Employeur', 'OPCO', 'France Travail', 'Financement personnel', 'Paiement échelonné'];
function BulletList({ items }: { items: readonly string[] }) {
  return <ul className="list-disc space-y-1 pl-5 leading-7">{items.map(item => <li key={item}>{item}</li>)}</ul>;
}
function Info({id,title,items,intro}:{id?:string;title:string;items:string[];intro?:string}){return <TrainingReferenceSection id={id} eyebrow="DESP VAE" title={title} intro={intro} tone="paper"><div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">{items.map(i=><div key={i} className="rounded-2xl border border-academy-line bg-academy-surface p-4 shadow-soft"><p className="font-semibold leading-7 text-academy-muted">✓ {i}</p></div>)}</div></TrainingReferenceSection>}
function TextBlock({id,eyebrow,title,children}:{id?:string;eyebrow?:string;title:string;children:React.ReactNode}){return <TrainingReferenceSection id={id} eyebrow={eyebrow} title={title} tone="stone"><div className="max-w-4xl space-y-4 text-lg leading-8 text-academy-muted">{children}</div></TrainingReferenceSection>}
function Note({children}:{children:React.ReactNode}){return <p className="mt-5 rounded-2xl border border-orange-300/50 bg-orange-50 p-4 font-bold leading-7 text-academy-ink">{children}</p>}
