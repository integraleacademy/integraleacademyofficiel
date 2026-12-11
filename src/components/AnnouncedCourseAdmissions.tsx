import type { CourseContent } from '@/data/announced-course-content';
import { dmsOpeningCalendar, higherStudyAdmissionAction, titleAdmissionsContact, titleAdmissionsEmail } from '@/data/admissions';
import { higherStudyGuide } from '@/data/higher-study-programmes';
import type { UpcomingCourse } from '@/data/upcoming-trainings';
import { AcademicAdmissionsSection } from './AcademicAdmissionsSection';
import { AcademicPreparationPanel } from './BtsPreparationPanel';
import { BtsQuestionsPanel } from './AdviserContactPanel';
import { ProfessionalTitleAdmission } from './ProfessionalTitleAdmission';
import { Disclosure, List } from './AcademicCourseLayout';
import styles from './BtsMosExperience.module.css';

const dmsSteps = [
  ['Je choisis comment candidater', 'Je dépose mon dossier sur le portail de l’école ou je formule un vœu sur Parcoursup pour le Bachelor DMS à Puget-sur-Argens.'],
  ['Je prépare ma candidature', 'Je joins la copie de mon diplôme ou de ma certification. Avec un niveau 4, je justifie aussi d’au moins 3 ans d’expérience en sécurité privée.'],
  ['L’école étudie mon dossier', 'L’équipe vérifie les conditions d’entrée au DESP et au SSIAP 3. Si nécessaire, elle dépose pour moi la demande d’autorisation préalable auprès du CNAPS.'],
  ['Je recherche mon employeur', 'Je contacte les entreprises avec l’appui de l’école. Si j’ai déjà un employeur, je transmets ses coordonnées.'],
  ['Je prépare mon contrat', 'L’école et l’employeur organisent mon entrée en apprentissage et la prise en charge de la formation.'],
  ['Je rejoins ma promotion', 'Je commence le parcours à Puget-sur-Argens et j’alterne les cours de DESP et de SSIAP 3 avec les périodes en entreprise.'],
] as const;

const employerSteps = [
  ['Choisissez vos interlocuteurs', 'Repérez des structures dont les activités correspondent au métier que vous voulez préparer.'],
  ['Discutez des missions', 'Présentez un exemple de travail qui vous intéresse. Demandez quelles missions et quel accompagnement seraient possibles.'],
  ['Faites le point avec l’école', 'Transmettez les missions envisagées aux admissions pour vérifier leur lien avec la formation et le calendrier.'],
] as const;

export function AnnouncedCourseAdmissions({ course, detail, name }: {
  course: UpcomingCourse; detail: CourseContent; name: string;
}) {
  if (detail.curriculum) return <ProfessionalTitleAdmission code={course.anchorId} contactOnly={course.applicationMode === 'contact'} name={name} detail={detail} curriculum={detail.curriculum} />;
  const guide = higherStudyGuide(course.anchorId);
  if (!guide) return null;
  const bachelor = course.anchorId.startsWith('bachelor-');
  const dms = course.anchorId === 'bachelor-dms';
  const displayName = bachelor ? name : `Mastère ${name}`;
  const email = titleAdmissionsEmail(`Admissions – ${displayName}`);
  const action = higherStudyAdmissionAction(course.anchorId);
  const preparationId = 'preparer-mon-alternance';
  const campus = detail.venue ?? 'Lieu à préciser';
  const steps = dms ? dmsSteps : [
    ['Je demande les modalités', `J’indique au service admissions que je m’intéresse au ${displayName} pour septembre 2027.`],
    ['Je prépare mon parcours', guide.project],
    ['Je vérifie les conditions d’entrée', detail.project ? 'Je fais le point sur le diplôme ou les acquis attendus et sur le positionnement prévu. L’école me précisera les modalités définitives.' : 'Je présente mes études et mes expériences en informatique, en veille ou en analyse. L’équipe m’indiquera les prérequis à l’ouverture.'],
    ['Je prends contact avec des employeurs', 'Je présente le métier visé et j’échange sur les missions que je pourrais exercer en alternance.'],
    ['Je dépose mon dossier à l’ouverture', 'Une fois les candidatures ouvertes, je suis les instructions de l’école pour déposer mes pièces et faire étudier mon dossier.'],
    ['Je prépare ma rentrée', 'Après confirmation de mon admission, je vérifie le calendrier avec l’école et mon employeur et je prépare le contrat d’apprentissage.'],
  ];
  const card = {
    heading: dms ? 'Votre dossier de candidature en ligne' : 'Préparez votre candidature',
    intro: dms ? 'Candidatez directement auprès de l’école ou sur Parcoursup.' : 'Le dossier de candidature ouvrira ultérieurement. Le service admissions peut déjà vous renseigner sur cette formation.',
    copy: action.status === 'open' ? undefined : dms ? <>Le dépôt du dossier ouvre le <strong>11 décembre 2026</strong> sur le portail du Bachelor DMS. Vous pouvez déjà préparer vos pièces.</>
      : <>Retrouvez les coordonnées des admissions pour le <strong>{displayName}</strong> et préparez votre premier échange avec l’école.</>,
    label: action.label, documents: guide.prepare, documentsTitle: dms ? 'Les pièces à préparer' : 'À préparer pour le premier échange',
    copyId: dms ? 'notification-dms' : undefined,
  };
  return <div className={`${styles.page} ${styles.higherStudyAdmission}`} data-academic-course>
    <AcademicAdmissionsSection audience={bachelor ? 'bachelor' : 'mastere'} code={course.anchorId} shortName={displayName} schoolCard={card}
      applicationUrl={action.href} prerequisites={detail.prerequisites} parcoursup={action.parcoursup} phone={titleAdmissionsContact.phoneHref} email={email} steps={steps}
      conditions={<>
        {detail.admission.map(([title, description]) => <div key={title}><h4>{title}</h4><p>{description}</p></div>)}
        {dms && <><Disclosure title="Comment se détermine ma rémunération en apprentissage ?"><List items={['La rémunération minimale varie selon votre âge.', 'Un précédent contrat d’apprentissage peut entrer dans le calcul.', 'La convention collective peut prévoir un montant plus élevé.']} /></Disclosure>
          {action.status === 'scheduled' && <p><a className={styles.textLink} href={dmsOpeningCalendar}>Ajouter l’ouverture à mon calendrier</a></p>}</>}
        <p>Besoin d’un aménagement lié au handicap ? <a className={styles.textLink} href={titleAdmissionsEmail(`Aménagement de formation – ${displayName}`)}>En parler avec les admissions</a>.</p>
      </>}
      preparation={<AcademicPreparationPanel id={preparationId} titleId="titre-preparation-alternance" security={false} stamp={detail.mark}
        intro={`Pour préparer le ${displayName}, choisissez un employeur qui pourra vous confier des missions en rapport avec le programme.`}
        copy={{ heading: <>Votre alternance.<br /><span>Une entreprise à trouver</span></>, cardLabel: 'Contrat d’apprentissage', cardTitle: <>Projet<br />d’alternance</>,
          cardDescription: 'École et entreprise', caption: 'Votre parcours en entreprise',
          firstLabel: 'Votre recherche', firstTitle: 'Quels employeurs contacter ?', firstBody: guide.employers,
          secondLabel: 'Votre poste', secondTitle: 'Quelles missions envisager ?', secondBody: guide.inCompany,
          thirdLabel: 'Votre entretien', thirdTitle: 'Comment présenter votre projet ?', thirdBody: guide.project,
          stepsLabel: 'Préparer vos échanges', footerLabel: 'Votre rentrée', footerTitle: <>Septembre 2027 <span>{campus}</span></>,
          footerBody: dms ? 'Présentez à votre employeur les périodes de cours DESP et SSIAP 3 et les dates prévisionnelles des deux examens.' : 'Demandez au service admissions le calendrier des cours et des périodes en entreprise avant de vous engager.' }}
        steps={employerSteps} actionHref="#dates-tarifs" actionLabel="Voir les modalités de la rentrée" contactHref="#contact-formation" contactLabel="Échanger avec Aurélie"
        note={dms ? 'Les conditions d’accès au DESP et au SSIAP 3 sont vérifiées pour chaque dossier.' : course.certificationStatus} />}
      contact={<BtsQuestionsPanel id="contact-formation" audience={bachelor ? 'bachelor' : 'mastere'} emailHref={email} applicationUrl={action.href} actionLabel={action.label}>
        Aurélie Bayard-Chaussez vous accompagne pour préparer votre candidature, vérifier les prérequis et discuter des missions proposées par un employeur.
      </BtsQuestionsPanel>} />
  </div>;
}
