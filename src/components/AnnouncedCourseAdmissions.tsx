import type { ReactNode } from 'react';
import { ADMISSIONS_URL } from '@/data/admissions';
import type { CourseContent } from '@/data/announced-course-content';
import { contactInfo } from '@/data/locations';
import type { UpcomingCourse } from '@/data/upcoming-trainings';
import { INFORMATION_REQUEST_URL } from '@/lib/contact-request';
import { AcademicAdmissionSteps, DirectAdmissionsCard, Disclosure, Heading, List, ParcoursupLogo } from './AcademicCourseLayout';
import { AcademyNotification } from './AcademyNotification';
import styles from './BtsMosExperience.module.css';

const apprenticeshipSteps = [
  ['Je prépare ma candidature', 'Je rassemble mon CV et les justificatifs de mon parcours. Dans ma lettre de motivation, j’explique pourquoi je souhaite exercer ce métier.'],
  ['L’école étudie mon dossier', 'L’équipe examine mon parcours et me répond. Si une pièce manque ou si un prérequis reste à vérifier, elle me précise lequel.'],
  ['Je prépare mon alternance', 'Je recherche une entreprise avec l’appui de l’école. Une fois l’employeur trouvé, nous préparons le contrat d’apprentissage.'],
] as const;

const dmsSteps = [
  ['Je choisis le Bachelor DMS', 'Sur le portail des admissions, je sélectionne le Bachelor DMS en alternance.'],
  ['Je prépare ma candidature', 'Je présente mon projet et je joins mon CV et les justificatifs de mon parcours.'],
  ['L’école étudie mon dossier', 'L’équipe vérifie les conditions d’entrée au DESP et au SSIAP 3 et me précise la suite.'],
  ['Je recherche mon employeur', 'Je contacte les entreprises avec l’appui de l’école. Si j’ai déjà un employeur, je transmets ses coordonnées.'],
  ['Je prépare mon contrat', 'L’école et l’employeur organisent mon entrée en apprentissage et la prise en charge de la formation.'],
  ['Je rejoins ma promotion', 'Je commence le parcours à Puget-sur-Argens et j’alterne les cours de DESP et de SSIAP 3 avec les périodes en entreprise.'],
] as const;

export function AnnouncedCourseAdmissions({ course, detail, name, children }: {
  course: UpcomingCourse; detail: CourseContent; name: string; children?: ReactNode;
}) {
  const dms = course.anchorId === 'bachelor-dms';
  const professionalTitle = course.anchorId.startsWith('tp-');
  const application = dms ? {
    applicationUrl: new URL('bachelor-dms', ADMISSIONS_URL).href, action: 'Accéder aux admissions du Bachelor DMS',
    description: 'Préparez votre CV et les justificatifs nécessaires au DESP et au SSIAP 3.',
    note: 'Candidatures à partir du 10 janvier 2027 pour la rentrée de septembre.',
  } : professionalTitle ? {
    applicationUrl: new URL('titres-professionnels', ADMISSIONS_URL).href, action: 'Je candidate en ligne',
    description: `Sélectionnez « ${name} » dans le formulaire des titres professionnels. Vous pouvez déposer votre dossier avant d’avoir trouvé une entreprise.`,
  } : {
    applicationUrl: INFORMATION_REQUEST_URL, action: 'Demander les modalités de candidature',
    description: 'Le dossier en ligne de cette formation n’est pas encore ouvert. L’équipe peut déjà vous renseigner sur les conditions d’entrée et les pièces à préparer.',
  };
  const requirements = detail.admission.map(([label, text]) => <Disclosure key={label} title={label}><p>{text}</p></Disclosure>);
  return <section id="admission" className={`${styles.page} ${styles.section} ${styles.admission}`}>
    <div id="inscription-financement" className={styles.container}>
      <Heading label="Candidature et admission" title={<>Votre candidature<br /><span>en alternance</span></>}
        text={`Vous souhaitez préparer la formation « ${name} » en septembre 2027 ? Retrouvez ici les conditions d’entrée et les étapes de candidature.`} />
      {dms && <AcademyNotification id="notification-dms" person="aurelie">Vous souhaitez vérifier votre parcours ou trouver une entreprise ? <a href={contactInfo.phoneHref}><strong>Appelez l’équipe au <bdi className="whitespace-nowrap">{contactInfo.phone}</bdi>.</strong></a></AcademyNotification>}
      <div id="inscription" className={styles.applicationChoices}>
        <DirectAdmissionsCard label={dms ? 'Option 01 · Auprès de l’école' : 'Auprès de l’école'}
          title={professionalTitle || dms ? undefined : <>Préparer<br />ma candidature</>} {...application} />
        {dms ? <article id="candidature-parcoursup" className={`${styles.applicationCard} ${styles.parcoursupCard}`}>
          <p className={styles.eyebrow}>Option 02 · Sur Parcoursup</p><ParcoursupLogo />
          <h3>Le Bachelor DMS<br />sur Parcoursup</h3>
          <div className={styles.parcoursupStatus}><strong>Fiche à venir</strong><p>Vous retrouverez ici le lien vers la fiche du Bachelor DMS dès sa publication sur Parcoursup.</p></div>
        </article> : <article className={`${styles.applicationCard} ${styles.parcoursupCard}`}>
          <p className={styles.eyebrow}>Votre parcours</p><h3>Les conditions d’entrée</h3>{requirements}
        </article>}
      </div>
      <AcademicAdmissionSteps steps={dms ? dmsSteps : apprenticeshipSteps} />
      {dms && <Disclosure title="Les conditions d’admission et d’alternance">{detail.admission.map(([label, text]) => <div key={label}><h4>{label}</h4><p>{text}</p></div>)}</Disclosure>}
      {dms && <Disclosure title="Comment se détermine ma rémunération en apprentissage ?"><List items={['La rémunération minimale varie selon votre âge.', 'Un précédent contrat d’apprentissage peut entrer dans le calcul.', 'La convention collective peut prévoir un montant plus élevé.']} /></Disclosure>}
      <p className={styles.small}>Besoin d’un aménagement lié au handicap ? <a className={styles.textLink} href={INFORMATION_REQUEST_URL} target="_blank" rel="noopener noreferrer">En parler avec l’équipe</a></p>
      {children}
    </div>
  </section>;
}
