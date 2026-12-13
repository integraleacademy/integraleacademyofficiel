import { TrainingImmersionSection } from '@/components/TrainingImmersionSection';
import { informationRequestHref } from '@/lib/contact-request';
import { despArtwork } from '@/data/manualIllustrations';
import Image from 'next/image';
import { TrainingAdmission, TrainingExamExperience } from '@/components/ApsExperienceSections';
import { TrainingProgramDownload } from '@/components/TrainingProgramDownload';
import { TrainingProgramExplorer } from '@/components/TrainingProgramExplorer';
import { TrainingEnrollmentSection } from '@/components/TrainingEnrollmentSection';
import { DespOfficialReferences } from '@/components/DespOfficialReferences';
import { DespCareerPaths } from '@/components/DespCareerPaths';
import layout from '@/components/TrainingReferenceLayout.module.css';
import experience from '@/components/ApsExperience.module.css';
import { CourseFilm } from '@/components/CourseFilm';
import { CourseBrochureCard } from '@/components/CourseBrochureCard';
import { TrainingCourseSections, TrainingReferencePage, TrainingReferenceSection, TrainingReferenceContact, TrainingReferenceMobileBar } from '@/components/TrainingReferenceLayout';
import { TrainingCourseTestimonials, courseReviewCopy } from '@/components/TrainingCourseTestimonials';
import { originalArtwork } from '@/data/originalArtwork';
import { CourseJourney } from '@/components/CourseJourney';
import { IntegraleWelcomePack } from '@/components/IntegraleWelcomePack';

import { createPageMetadata } from '@/lib/seo';
import { isPublicUpcomingSession } from '@/components/PublicTrainingSessions';
import { TrainingDatesPricingSection } from '@/components/TrainingDatesPricingSection';
import { TrainingSectionNavigation } from '@/components/TrainingSectionNavigation';
import { DespIllustratedCards, type DespIllustratedCard } from '@/components/DespIllustratedCards';
import { ConversionStrip, FeatureCard } from '@/components/ui';
import { FaqDirectoryLink } from '@/components/FaqDirectoryLink';
import { DespHero } from '@/components/DespHero';
import { DespTrainingCentres } from '@/components/DespTrainingCentres';
import { CourseTeamBanner } from '@/components/CourseTeamBanner';
import { MissionAnimation } from '@/components/MissionAnimation';
import { listPublicSessions as listSessions } from '@/lib/training-data';
import { despActivities, despEnrollmentSteps, despFinancingCards, despInitialAdminData, despOutcomes } from '@/data/despInitial';

export const dynamic = 'force-dynamic';

export const metadata = createPageMetadata('/dirigeant');

const contactHref = '/contact?formation=desp-initial';
const registrationForm = informationRequestHref({ formation: 'desp-initial' });
const navigationItems = [
  { label: 'Métier', href: '#metier' },
  { label: 'Immersion', href: '#pratique' },
  { label: 'Nos deux centres', href: '#ecole-desp-initial' },
  { label: 'Programme', href: '#programme' },
  { label: 'Examen', href: '#examen' },
  { label: 'Dates & tarifs', href: '#dates-tarifs' },
  { label: 'Inscriptions', href: '#inscription-financement' },
  { label: 'Débouchés', href: '#debouches' },
  { label: 'FAQ', href: '#faq-desp-initial' },
] as const;

const jobMissions = [
  {
    title: 'Créer ou reprendre une entreprise',
    description: 'Étudier le marché, définir le positionnement et construire un projet de création ou de reprise cohérent.',
    scenes: [{ kind: 'business', description: 'Animation d’un projet de création ou de reprise d’entreprise qui prend forme' }],
  },
  {
    title: 'Piloter la stratégie et les finances',
    description: 'Construire le prévisionnel, suivre la trésorerie et analyser les indicateurs pour orienter les décisions de l’entreprise.',
    scenes: [{ kind: 'finance', description: 'Animation d’un tableau de bord financier suivi par le dirigeant' }],
  },
  {
    title: 'Garantir la conformité réglementaire',
    description: 'Contrôler les obligations de l’entreprise et préparer les dossiers nécessaires aux démarches auprès du CNAPS.',
    scenes: [
      { kind: 'compliance', description: 'Animation d’un contrôle réglementaire des obligations de sécurité privée' },
      { kind: 'approval', description: 'Animation d’un dossier dirigeant contrôlé avant son dépôt auprès du CNAPS' },
    ],
  },
  {
    title: 'Recruter et manager les équipes',
    description: 'Organiser les recrutements, répartir les responsabilités et accompagner les équipes dans leur travail quotidien.',
    scenes: [{ kind: 'team', description: 'Animation d’une équipe organisée et coordonnée par son dirigeant' }],
  },
  {
    title: 'Développer l’activité commerciale',
    description: 'Définir une offre, prospecter et construire une stratégie commerciale adaptée aux besoins des clients.',
    scenes: [{ kind: 'commercial', description: 'Animation d’une stratégie commerciale atteignant ses objectifs' }],
  },
  {
    title: 'Répondre aux appels d’offres',
    description: 'Analyser le cahier des charges, rassembler les pièces et préparer une proposition technique et financière structurée.',
    scenes: [{ kind: 'evidence', description: 'Animation de documents rassemblés dans un dossier de réponse à un appel d’offres' }],
  },
  {
    title: 'Superviser les prestations',
    description: 'Organiser les moyens, vérifier les consignes et suivre la qualité des prestations réalisées sur les sites clients.',
    scenes: [{ kind: 'site-check', description: 'Animation d’un site dont les accès et les points de contrôle sont supervisés' }],
  },
  {
    title: 'Gérer les relations avec les clients',
    description: 'Recueillir les besoins, rendre compte des prestations et suivre les engagements pour entretenir la relation client.',
    scenes: [{ kind: 'briefing', description: 'Animation d’un compte rendu de prestation et d’un échange avec le client' }],
  },
] as const satisfies readonly DespIllustratedCard[];
const audience = ['créateurs d’entreprise','repreneurs d’une société de sécurité','responsables d’agence','responsables d’exploitation','managers de la sécurité privée','chefs d’équipe souhaitant évoluer','dirigeants souhaitant régulariser ou développer leur activité','personnes en reconversion disposant d’un projet sérieux de création ou de reprise'];
const prerequisites = ['être majeur','maîtriser le français à l’oral et à l’écrit','disposer d’un niveau baccalauréat ou équivalent','ou être titulaire du SSIAP 3','ou justifier d’une expérience sur un poste à responsabilités','ou obtenir un avis favorable à l’entretien préalable d’admission selon le profil'];
const cnaps = ['la condition de nationalité applicable','l’honorabilité','l’absence de condamnations incompatibles','l’absence d’interdiction de gérer ou de faillite personnelle incompatible','l’absence d’activité incompatible','l’aptitude professionnelle','la cohérence et la complétude du dossier'];
const project = ['choix des activités','étude du marché','modèle économique','organisation de l’entreprise','prévisionnel financier','politique commerciale','besoins en recrutement','obligations CNAPS','plan de développement'];
const evaluation = ['épreuve écrite sous forme de QCU','études de cas','mises en situation professionnelles','projet de création ou de reprise','évaluations portant sur la gestion financière et administrative','évaluations commerciales','évaluations de management','soutenances orales devant un jury professionnel'];
const outcomes = despOutcomes;
const why = ['Parcours structuré pour apprendre le métier étape par étape.','Cinq semaines à distance, puis deux semaines à Paris ou sur la Côte d’Azur selon la session.','Accompagnement pédagogique et administratif jusqu’à l’examen.'];
const programAxes = [
  ['Axe 1 — Créer ou reprendre une entreprise',['analyser le marché','définir le positionnement','choisir les activités','construire le projet','réaliser un business plan','comparer les formes juridiques','prévoir les besoins financiers','effectuer les démarches de création ou de reprise']],
  ['Axe 2 — Sécuriser la conformité réglementaire',['Livre VI du Code de la sécurité intérieure','rôle et pouvoirs du CNAPS','agrément dirigeant','autorisation d’exercice de l’entreprise','cartes professionnelles des salariés','déontologie','sous-traitance','contrats de prestations','obligations de contrôle','règles propres aux différentes activités de sécurité privée']],
  ['Axe 3 — Piloter la gestion financière, juridique et administrative',['comptabilité','budget prévisionnel','trésorerie','rentabilité','coûts de revient','facturation','TVA et fiscalité','assurances','achats et équipements','maintenance','contrats de travail','obligations sociales']],
  ['Axe 4 — Développer l’activité commerciale',['étude de marché','stratégie marketing','communication','prospection','partenariats','construction d’une offre','calcul du prix de vente','veille sur les marchés','lecture d’un cahier des charges','réponse à un appel d’offres','négociation','suivi et fidélisation des clients']],
  ['Axe 5 — Recruter et manager les équipes',['organisation des recrutements','vérification des titres CNAPS','entretiens','intégration','planification','répartition des rôles','management opérationnel','objectifs','évaluation','gestion des conflits','discipline','formation','développement des compétences','évolution professionnelle']],
] as const;

async function getSessions(){return (await listSessions()).filter((session:any)=>isPublicUpcomingSession(session)&&['desp-initial','desp-dssp','desp'].includes(session.training?.slug));}

export default async function DespInitialPage(){
  const sessions = await getSessions();
  return <TrainingReferencePage theme="orange" className={layout.editorialCourse}>
    <DespHero variant="initial" title="Formation dirigeant d’entreprise de sécurité privée" subtitle={<>
      <p>Préparez le titre DESP, de la réglementation CNAPS au management et à la gestion.</p>
      <p>Après cinq semaines à distance, suivez vos deux semaines en présentiel <a href="#ecole-desp-initial" className="font-bold text-orange-200 underline decoration-orange-300/60 underline-offset-4">à Paris ou sur la Côte d’Azur, à Puget-sur-Argens</a>.</p>
    </>} stats={[["Durée","245 h","175 h à distance + 70 h en présentiel"],["Rythme","7 semaines","parcours intensif"],["Tarif 2027",despInitialAdminData.priceLabel,"TTC"],["Lieux","2 sites","Paris ou la Côte d’Azur"],["RNCP",despInitialAdminData.rncpCode,"niveau 5 (Bac +2)"],["Objectif","CNAPS","préparer l’agrément dirigeant"]]} sessions={sessions}/>
    <TrainingSectionNavigation
      mark="DESP"
      title="DESP initial"
      items={navigationItems}
      registrationHref={registrationForm}
      theme="orange"
    />


    <CourseFilm film="desp" title="Préparer son projet d’entreprise"
      description="Créer sa société de sécurité privée, la gérer et encadrer son équipe. Découvrez ce que vous préparez en formation DESP." />

    <CourseJourney course="desp-initial">
      <TrainingReferenceSection id="metier" eyebrow="01 — Le métier" title="Quel est le rôle d’un dirigeant d’entreprise de sécurité privée ?" intro="Le dirigeant d’entreprise de sécurité privée crée, reprend, dirige ou développe une structure exerçant une ou plusieurs activités réglementées de sécurité privée. Il veille au respect du Livre VI du Code de la sécurité intérieure, pilote la stratégie de l’entreprise, contrôle son équilibre financier, développe son activité commerciale et encadre les équipes." tone="paper">
        <DespIllustratedCards items={jobMissions} />
        <Note>Le dirigeant ne réalise pas nécessairement lui-même les missions opérationnelles. S’il exerce personnellement des activités d’agent de sécurité, il doit également détenir la carte professionnelle correspondant à l’activité exercée.</Note>
        <details className={layout.chapterNotes}><summary>Le DESP initial en bref</summary>
          <div className="grid gap-4 md:grid-cols-3"><FeatureCard title="Durée">7 semaines · 245 heures</FeatureCard><FeatureCard title="Public concerné">Candidats souhaitant acquérir ou consolider les compétences de dirigeant d’entreprise de sécurité privée.</FeatureCard><FeatureCard title="Prérequis">Niveau 4 (Bac) ou expérience à valider avec l’équipe admissions ; conditions CNAPS et honorabilité à vérifier.</FeatureCard><FeatureCard title="Lieux">Distanciel + présentiel à Paris ou Puget-sur-Argens selon les sessions.</FeatureCard><FeatureCard title="Financement">CPF, France Travail, entreprise ou facilités de paiement selon dossier.</FeatureCard><FeatureCard title="Certification / examen"><strong>Titre RNCP Dirigeant d’entreprise de sécurité privée – niveau 5 (Bac +2)</strong><br/>Titre : Dirigeant d’entreprise de sécurité privée · Sigle : DESP · Code : {despInitialAdminData.rncpCode} · Certificateur : Scotia Formation · Échéance actuelle : 28 mars 2027 · Durée : {despInitialAdminData.duration.total} · Tarif actuel : {despInitialAdminData.priceLabel}<br/><span className="mt-2 block">Cette certification permet de justifier de l’aptitude professionnelle nécessaire à la demande d’agrément dirigeant auprès du CNAPS. L’agrément reste délivré séparément par le CNAPS après étude du dossier.</span></FeatureCard></div>
        </details>
      </TrainingReferenceSection>
    </CourseJourney>
    <ConversionStrip theme="orange" requestHref={registrationForm} />
    <TrainingCourseSections
      admission={
        <TrainingReferenceSection id="admission" eyebrow="02 — Admission" title="Votre dossier est-il prêt pour le DESP initial ?" tone="stone">
          <TrainingAdmission course="desp-initial" action={registrationForm} actionLabel="Faire vérifier mes prérequis"
            lead={<><h3>Quels sont les prérequis pour entrer en <em>DESP initial ?</em></h3><p>Chaque candidature est étudiée individuellement. Un entretien préalable permet de vérifier le niveau, l’expérience, la cohérence du projet et la capacité à suivre une formation intensive de niveau 5 (Bac +2).</p></>}
            points={[
              { title: 'À qui s’adresse la formation ?', content: <><BulletList items={audience} /><p>La formation ne s’adresse pas uniquement aux agents de sécurité expérimentés. Une expérience du secteur constitue un avantage, mais l’admission dépend de l’ensemble du profil et des conditions du certificateur.</p></> },
              { title: 'Les conditions d’admission', content: <BulletList items={prerequisites} /> },
              { title: 'Quelles conditions faut-il remplir pour obtenir l’agrément dirigeant ?', content: <><p>Le CNAPS vérifie notamment :</p><BulletList items={cnaps} /></> },
            ]}
            note="La réussite au titre DESP ne garantit pas automatiquement la délivrance de l’agrément. La décision appartient au CNAPS après enquête administrative."
            steps={<>RDV téléphonique avec un conseiller formation Intégrale Academy <span>→</span> Étude du profil <span>→</span> Choix de la session</>} />
        </TrainingReferenceSection>
      }
      immersion={
        <TrainingImmersionSection intro="Travaillez sur un projet de création ou de reprise d’entreprise de sécurité privée. Chaque atelier fait avancer une partie de votre dossier."
          examples={[
            { title: 'Étudier son marché', text: 'Identifiez les clients potentiels, comparez les offres locales et préparez votre proposition commerciale.', illustration: despArtwork.client },
            { title: 'Chiffrer une prestation', text: 'Construisez le budget prévisionnel de votre projet à partir des besoins en personnel et des coûts de fonctionnement.', illustration: despArtwork.finances },
            { title: 'Organiser le service', text: 'Répartissez les responsabilités et préparez un planning cohérent avec les prestations proposées à votre client.', illustration: despArtwork.organisation },
          ]} detailLabel="Découvrir les travaux du projet de création ou de reprise">
          <div className="mt-7 grid items-center gap-6 lg:grid-cols-2">
            <MissionAnimation variant="despInitial" compact illustration={originalArtwork['desp-initial-mission']} />
            <div><h3 className="mb-4 text-2xl font-black">Votre projet de création ou de reprise</h3><BulletList items={project} /></div>
          </div>
          <Note>Les travaux réalisés pendant la formation restent pédagogiques et ne remplacent pas les conseils personnalisés d’un avocat, d’un expert-comptable ou d’un professionnel du droit.</Note>
        </TrainingImmersionSection>
      }
      campus={<><CourseTeamBanner /><DespTrainingCentres id="ecole-desp-initial" /></>}
      brochure={<CourseBrochureCard course="dirigeant" requestHref={registrationForm} />}
      program={
        <TrainingReferenceSection id="programme" eyebrow="04 — Programme" title="Programme détaillé" tone="paper"
          intro="Retrouvez la répartition des 245 heures par thème, les mises en situation et les neuf épreuves de certification.">
          <TrainingProgramDownload href="/documents/programme-desp.pdf" course="DESP initial" theme="orange"
            detailLabel="DESP initial · PDF · 23 pages · Nouvel onglet" className="mb-6 w-full sm:w-auto" />
          <TrainingProgramExplorer idPrefix="desp-programme" menuTitle="Les cinq axes du programme" tabListLabel="Axes du DESP initial"
            nextLabel="Axe suivant" restartLabel="Revenir au premier axe" hours="245" overview="Une formation hybride" subtitle="7 semaines"
            facts={[['À distance', '175 heures'], ['En présentiel', '70 heures'], ['Certification', despInitialAdminData.rncpCode]]}
            units={programAxes.map(([title, items], index) => ({ number: String(index + 1).padStart(2, '0'), title, items, delivery: 'Parcours DESP initial' }))} />
        </TrainingReferenceSection>
      }
      format={
        <TrainingReferenceSection id="format" eyebrow="05 — Distanciel & présentiel" title="Une formation hybride de 245 heures" tone="stone">
          <div className="grid gap-4 md:grid-cols-2"><ListCard title="5 semaines à distance – 175 heures" items={['plateforme pédagogique accessible en ligne','cours et ressources numériques','études de cas','travaux individuels','préparation du projet professionnel','accompagnement par l’équipe pédagogique','évaluations et suivi de progression']}/><ListCard title="2 semaines en présentiel – 70 heures" items={['mises en situation','études de cas collectives','entraînements aux évaluations','travail sur la création ou la reprise d’entreprise','gestion financière et commerciale','management','préparation aux soutenances et au jury']}/></div><p className="mt-5 text-sm font-semibold leading-6 text-academy-muted">Les deux semaines en présentiel se déroulent à Paris ou à Puget-sur-Argens, sur la Côte d’Azur, selon la session choisie.</p>
        </TrainingReferenceSection>
      }
      pack={<IntegraleWelcomePack course="desp-initial" />}
      exam={
        <TrainingReferenceSection id="examen" eyebrow="06 — Examen" title="Modalités d’évaluation" tone="dark">
          <TrainingExamExperience metric="9" label="Évaluations" description="Cinq activités à valider"
            theory={<><p className={experience.kicker}>Épreuves écrites</p><h3>QCU<span>et études de cas</span></h3><BulletList items={evaluation.slice(0, 2)} /></>}
            practice={<><Image {...originalArtwork['desp-vae-jury']} alt="Un candidat présente son travail devant un jury professionnel." width={1536} height={1024} sizes="(max-width: 800px) 92vw, 740px" /><div><p className={experience.kicker}>Épreuves professionnelles</p><h3>Présenter votre projet</h3><BulletList items={evaluation.slice(2)} /></div></>}
            validation={<><div><p className={experience.kicker}>Validation</p><p>La certification est obtenue lorsque l’ensemble des évaluations obligatoires relatives aux cinq activités est validé. Le référentiel actuel prévoit neuf évaluations portant sur cinq activités. Les durées exactes d’examen ne sont affichées que lorsqu’elles sont confirmées par l’administration.</p></div><strong>DESP<small>Titre de niveau 5 (Bac +2)</small></strong></>} />
        </TrainingReferenceSection>
      }
      dates={
        <TrainingDatesPricingSection compact showCompactBenefits eyebrow="07 — Dates & tarifs"
      priceYear={2027}
      sessions={sessions}
      theme="orange"
      seatCapacity={12}
      showDeliveryPeriods
      showLocationFilter
      defaultPrice={despInitialAdminData.priceLabel}
      defaultLocation="Paris ou Puget-sur-Argens"
      priceDescription="Formation hybride de 245 heures · certification finale"
      benefits={['CPF', 'France Travail', 'Employeur / OPCO', 'Paiement échelonné']}
      registrationHref={session => informationRequestHref({ formation: 'desp-initial', session: session.id ? String(session.id) : undefined })}
      priceAction={{ href: registrationForm, label: 'Étudier mon financement →' }}
      emptyAction={{ href: `${contactHref}&objet=alerte-planning`, label: 'Recevoir les prochaines dates →' }}
    />
      }
      enrollment={<>
        <TrainingEnrollmentSection number="08" title="Étapes d’inscription" steps={despEnrollmentSteps}
          intro="Préparez votre entrée en DESP initial avec un conseiller formation Intégrale Academy."
          requestHref={registrationForm} registration={{href: registrationForm, label: 'Commencer mon inscription'}}
          optionsHeading="Financements possibles" fundingTitle="Simulez votre reste à charge" fundingNote={<><p>Estimez le montant restant après vos aides et votre CPF.</p><p>Chaque solution est étudiée selon votre situation, l’offre active et les règles du financeur. Aucun financement n’est automatique.</p></>} options={despFinancingCards}
          funding={{href: registrationForm, label: 'Étudier le financement de mon DESP'}} />
        <AccessibilitySection />
      </>}
      outcomes={<>
        <DespCareerPaths course="initial" outcomes={outcomes} note="Le titre ne garantit ni la création effective d’une entreprise, ni la délivrance de l’agrément, ni la rentabilité du projet." />
        <TextSection title="À l’issue de la formation"><div className="grid gap-3 md:grid-cols-4">{['Valider les évaluations','Obtenir le titre RNCP40385 de niveau 5 (Bac +2)','Déposer la demande d’agrément dirigeant auprès du CNAPS','Demander l’autorisation d’exercice de l’entreprise créée ou reprise'].map((step,i)=><div key={step} className="rounded-2xl bg-academy-surface p-4 ring-1 ring-academy-line"><span className="grid h-9 w-9 place-items-center rounded-full bg-orange-500 font-black text-orange-950">{i+1}</span><p className="mt-3 font-black text-academy-ink">{step}</p></div>)}</div><Note>Le titre, l’agrément personnel du dirigeant et l’autorisation d’exercice de l’entreprise sont trois éléments distincts. Si le dirigeant réalise lui-même des missions opérationnelles de sécurité, il doit également posséder la carte professionnelle correspondante.</Note></TextSection>
        <ActivitiesSection />
        <Info title="Pourquoi suivre cette formation chez Intégrale Academy" items={why}/>
      </>}
      references={<DespOfficialReferences course="desp-initial" conditions={cnaps} note="La réussite au titre DESP ne garantit pas automatiquement la délivrance de l’agrément. La décision appartient au CNAPS après enquête administrative."
        detailsTitle="Combien de temps l’agrément dirigeant est-il valable ?"
        details={<><p>L’agrément dirigeant est valable cinq ans. Son renouvellement doit être demandé auprès du CNAPS au moins trois mois avant son expiration.</p><p>Ce renouvellement ne doit pas être confondu avec un MAC APS.</p></>} />}
    />
    <TrainingCourseTestimonials layout="home" copy={courseReviewCopy} category="DESP" />
    <div id="faq-desp-initial"><FaqDirectoryLink embedded theme="orange" /></div>
    <TrainingReferenceContact schoolStyle description="Cassandre MENARD, Responsable commerciale, vous aide à préparer votre projet de création ou de reprise, vérifier les prérequis, choisir votre centre et étudier votre financement." href={registrationForm} />
    <TrainingReferenceMobileBar href={registrationForm} label="Recevoir les dates" />
  </TrainingReferencePage>
}

function BulletList({ items }: { items: readonly string[] }) {
  return <ul className="list-disc space-y-1 pl-5 leading-7">{items.map(item => <li key={item}>{item}</li>)}</ul>;
}
function TextSection({id,title,intro,children}:{id?:string;title:string;intro?:string;children?:React.ReactNode}){return <TrainingReferenceSection id={id} eyebrow="DESP initial" title={title} intro={intro}>{children}</TrainingReferenceSection>}
function CardGrid({items}:{items:string[]}){return <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">{items.map(i=><div key={i} className="reveal rounded-2xl border border-academy-line bg-academy-surface p-4 font-semibold text-academy-muted shadow-soft">✓ {i}</div>)}</div>}
function ListCard({title,items}:{title:string;items:string[]}){return <div className="rounded-2xl bg-academy-surface p-5 ring-1 ring-academy-line"><h3 className="text-xl font-black text-academy-ink">{title}</h3><ul className="mt-4 space-y-2 text-sm font-semibold leading-6 text-academy-muted">{items.map(i=><li key={i}>✓ {i}</li>)}</ul></div>}
function Note({children}:{children:React.ReactNode}){return <p className="mt-5 rounded-2xl border border-orange-300/50 bg-orange-50 p-4 font-bold leading-7 text-academy-ink">{children}</p>}
function Info({id,title,items}:{id?:string;title:string;items:string[]}){return <TrainingReferenceSection id={id} eyebrow="Repères" title={title} tone="paper"><div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">{items.map(i=><div key={i} className="rounded-2xl border border-academy-line bg-academy-surface p-4 shadow-soft"><p className="font-semibold leading-7 text-academy-muted">✓ {i}</p></div>)}</div></TrainingReferenceSection>}
function ActivitiesSection(){return <TextSection title="Activités concernées" intro="Les entreprises de sécurité peuvent intervenir, selon leurs autorisations, dans différentes activités réglementées."><CardGrid items={despActivities}/><Note>Chaque activité est soumise à ses propres conditions, qualifications et autorisations. Le titre DESP ne permet pas automatiquement d’exercer toutes ces activités.</Note></TextSection>}
function AccessibilitySection(){const ref=despInitialAdminData.handicapReferent;return <TextSection title="Accessibilité"><p className="rounded-2xl bg-academy-surface p-5 font-semibold leading-7 text-academy-muted ring-1 ring-academy-line">Intégrale Academy étudie les besoins d’adaptation pédagogique et matérielle de chaque candidat. Contactez le référent handicap avant l’inscription afin d’identifier les aménagements compatibles avec le parcours et les évaluations.</p><div className="mt-5 rounded-2xl border border-academy-line bg-white p-5"><h3 className="font-black">Référent handicap</h3><p className="mt-2 text-academy-muted">{ref.name} · {ref.email} · {ref.phone}</p></div></TextSection>}
