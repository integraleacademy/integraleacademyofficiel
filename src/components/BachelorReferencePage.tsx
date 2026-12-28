import { TrainingProgramExplorer } from './TrainingProgramExplorer';
import { AnnouncedCourseAdmissions } from './AnnouncedCourseAdmissions';
import { AcademicAdmissionMobileActions } from './AcademicAdmissionsSection';
import { HigherStudyProgram, HigherStudyAlternance, HigherStudyExam } from './HigherStudySections';
import { AnnouncedCoursePractice } from './AnnouncedCoursePractice';
import type { ReactNode } from 'react';
import { higherStudyAdmissionAction, SEPTEMBER_INTAKE, titleAdmissionsContact } from '@/data/admissions';
import type { AnnouncedCourseArt } from '@/data/announced-course-art';
import type { CourseContent } from '@/data/announced-course-content';
import { dmsExams, dmsPeriods } from '@/data/dms-periods';
import { contactInfo } from '@/data/locations';
import type { UpcomingCourse } from '@/data/upcoming-trainings';
import { formatSessionPeriod } from '@/lib/public-sessions';
import { AcademicSummary, ApprenticeshipFundingCard, Arrow, Disclosure, Heading, List } from './AcademicCourseLayout';
import { AnnouncedCourseJourney } from './AnnouncedCourseJourney';
import { BtsMission } from './BtsExperience';
import { CourseBrochureCard } from './CourseBrochureCard';
import { FaqDirectoryLink } from './FaqDirectoryLink';
import { TrainingPresentationFilm } from './TrainingPresentationFilm';
import { TrainingReferenceHero, TrainingReferencePage } from './TrainingReferenceLayout';
import { TrainingSectionNavigation } from './TrainingSectionNavigation';
import identity from './BtsIdentity.module.css';
import styles from './BtsMosExperience.module.css';

const navigation = [
  { label: 'Le métier', href: '#metier' }, { label: 'Programme', href: '#programme' }, { label: 'La rentrée', href: '#dates-tarifs' },
  { label: 'La pratique', href: '#pratique' }, { label: 'Le campus', href: '#ecole' },
  { label: 'Épreuves', href: '#examen' },
  { label: 'Candidature', href: '#admission' }, { label: 'FAQ', href: '#questions-frequentes' },
] as const;
const missionNotes = {
  dms: [ ['Chiffrer', 'Une offre de prestation', ['Moyens humains', 'Coûts et marge']], ['Conseiller', 'Un avis à l’exploitant', ['Lecture de plan', 'Prévention incendie']], ['Organiser', 'Un planning d’équipe', ['Postes à tenir', 'Remplacements']], ['Évaluer', 'Un bilan pour le client', ['Écarts au contrat', 'Actions de suivi']] ],
  eirc: [ ['Vérifier', 'Une fiche de veille', ['Sources datées', 'Faits corroborés']], ['Analyser', 'Une chronologie', ['Observations', 'Événements confirmés']], ['Organiser', 'Un plan de veille', ['Besoins des équipes', 'Sources à suivre']], ['Transmettre', 'Une note de situation', ['Faits établis', 'Questions en suspens']] ],
} as const;

type Props = { course: UpcomingCourse; detail: CourseContent; images: AnnouncedCourseArt; jobs: string[]; campus: ReactNode; references: ReactNode; reviews: ReactNode };

function EircProject({ course, detail, images, jobs }: Pick<Props, 'course' | 'detail' | 'images' | 'jobs'>) {
  return <div data-academic-course className={`${identity.page} ${styles.page}`}><TrainingReferencePage theme="blue">
    <TrainingReferenceHero className={styles.mosHero} id={course.anchorId} badge={`Projet de certification · ${detail.level}`}
      heading="EIRC" accent={course.title} title="Le projet EIRC" tagline={detail.tagline} illustration={images.hero} caption="Vérifier une alerte et en mesurer les conséquences"
      description={<><p><strong>{course.certificationStatus}</strong></p><p>{course.description}</p></>}
      primaryAction={{ href: '#programme', label: 'Explorer les cinq blocs' }} secondaryAction={{ href: '#admission', label: 'Conditions envisagées' }}
      additionalAction={<a href={contactInfo.phoneHref} className={styles.heroAdviser}>Appeler le <bdi className="whitespace-nowrap">{contactInfo.phone}</bdi> <Arrow /></a>}>
      <AcademicSummary name="Projet EIRC" lead="5" caption="blocs de compétences à l’étude"
        facts={[['Formation prévue', '700 h', '462 h en présentiel et 238 h à distance'], ['Épreuves en supplément', '21 h', 'Cinq cas individuels'], ['Ouverture', 'À confirmer', 'Calendrier prévisionnel à définir']]}>
        <p>Le niveau 7 est celui que vise le projet. Il ne fait l’objet d’aucune reconnaissance à ce jour.</p>
        <a href="/api/programmes/bachelors/eirc">Télécharger le projet de programme (PDF) ↓</a>
      </AcademicSummary>
    </TrainingReferenceHero>
    <section id="metier" className={styles.section}><div className={styles.container}>
      <Heading label="01 / Le métier" title={<>Une alerte circule.<br /><span>Faut-il interrompre le service ?</span></>}
        text="Trois publications reprennent le même signalement. L’expert remonte à la source, confronte les faits aux observations internes et explique à la direction ce qu’elle risque en maintenant ou en interrompant son activité." />
      <div className={styles.careers}><p className={styles.eyebrow}>Environnements de travail</p><p>{detail.settings}</p>
        <Disclosure title="Quels métiers le projet vise-t-il ?"><List items={jobs} /></Disclosure></div>
    </div></section>
    <section id="programme" className={`${styles.section} ${styles.tinted}`}><div className={styles.container}>
      <Heading label="02 / Projet de programme" title={<>Les cinq blocs<br /><span>de compétences</span></>} text="Chaque bloc part d’une décision professionnelle. Choisissez un bloc pour voir la situation proposée, les travaux attendus et la durée envisagée." />
      <TrainingProgramExplorer units={detail.units} idPrefix="eirc" menuTitle="Les blocs" tabListLabel="Blocs envisagés" hours="700" overview="de formation envisagées" subtitle="hors épreuves"
        facts={[['En présentiel', '462 h'], ['À distance', '238 h'], ['Épreuves', '21 h supplémentaires']]} />
    </div></section>
    <section id="examen" className={styles.section}><div className={styles.container}>
      <Heading label="03 / Évaluation" title="Comment les compétences seraient-elles évaluées ?" text={detail.exam.validation} />
      {detail.exam.parts.map(([title, text]) => <Disclosure key={title} title={title}><p>{text}</p></Disclosure>)}
    </div></section>
    <section id="admission" className={`${styles.section} ${styles.tinted}`}><div className={styles.container}>
      <Heading label="04 / Accès envisagé" title="À qui s’adresserait le parcours ?" text={course.certificationStatus} />
      {detail.admission.map(([title, text]) => <Disclosure key={title} title={title}><p>{text}</p></Disclosure>)}
      <div className={styles.careers}><h3>Une question sur le projet EIRC ?</h3><p><a href="/contact?formation=bachelor-eirc#demande">Contacter l’équipe</a> ou appeler le <a href={contactInfo.phoneHref}>{contactInfo.phone}</a>.</p></div>
    </div></section>
  </TrainingReferencePage></div>;
}

export function BachelorReferencePage({ course, detail, images, jobs, campus, references, reviews }: Props) {
  if (course.anchorId === 'bachelor-eirc') return <EircProject course={course} detail={detail} images={images} jobs={jobs} />;
  const dms = course.shortTitle === 'DMS';
  const name = `Bachelor ${course.shortTitle}`;
  const action = higherStudyAdmissionAction(course.anchorId);
  const venue = detail.venue ?? 'Lieu à préciser';
  const notes = dms ? missionNotes.dms : missionNotes.eirc;
  const missions = detail.missions.map(([title, text], index) => {
    const [label, result, items] = notes[index];
    const { src: image, alt } = images.missions[index];
    return { label, title, text, result, items, image, alt, caption: alt };
  });
  return <div data-academic-course className={`${identity.page} ${styles.page}`}><TrainingReferencePage theme="blue">
    <TrainingReferenceHero className={styles.mosHero} id={course.anchorId} badge={`Bachelor · ${detail.level}`} heading={name} accent={course.title}
      title="Votre prochain chapitre commence ici" tagline={detail.tagline} illustration={images.hero} caption={detail.missions[0][0]}
      description={<><p>{course.description}</p>{course.certificationStatus && <p>{course.certificationStatus}</p>}</>}
      primaryAction={{ href: action.href, label: action.label, newTab: action.href.startsWith('https://') }} secondaryAction={{ href: '#programme', label: 'Découvrir le programme' }}
      additionalAction={<a href={contactInfo.phoneHref} className={styles.heroAdviser}>Appeler le <bdi className="whitespace-nowrap">{contactInfo.phone}</bdi> <Arrow /></a>}
      highlights={dms ? ['Septembre 2027', '1 an en alternance', 'Puget-sur-Argens'] : ['Septembre 2027', 'En alternance', 'Investigation numérique']}>
      <AcademicSummary name={name} lead="0 €" caption={<>de frais de scolarité<br />pour l’apprenti</>}
        facts={dms ? [['La durée', '1 an', 'de septembre 2027 à août 2028'], ['Le rythme', 'Alternance', 'école + entreprise'], ['La formation', '461 heures', '245 h de DESP · 216 h de SSIAP 3']]
          : [['La rentrée', SEPTEMBER_INTAKE, 'jour à confirmer'], ['Le programme', '3 axes', 'veille, investigation et transmission'], ['Le lieu', venue, 'à l’ouverture du parcours']]}>
        <p>{dms ? 'Sous réserve de la conclusion et de la prise en charge du contrat d’apprentissage.' : course.certificationStatus}</p><a href="#dates-tarifs">Voir la rentrée et les modalités <span aria-hidden="true">↓</span></a>
      </AcademicSummary>
    </TrainingReferenceHero>
    <div className={styles.navigation}><TrainingSectionNavigation mark={detail.mark} title={name} items={navigation} registrationHref="#admission" registrationLabel={dms ? action.label : 'Admission'} theme="bts" /></div>
    <TrainingPresentationFilm film={course.anchorId} />
    <AnnouncedCourseJourney course={course} detail={detail} images={images}>
      <section id="metier" className={styles.section}><div className={styles.container}>
        <Heading label="01 / Votre futur métier" title={dms ? <>Diriger une agence.<br /><span>Piloter un service incendie</span></> : <>Recouper les indices.<br /><span>Éclairer les décisions</span></>} text={course.description} />
        <BtsMission code={course.anchorId} courseName={name} steps={missions} />
        <div id="debouches" className={styles.careers}><p className={styles.eyebrow}>Après le bachelor</p><h3>Les métiers et les environnements de travail</h3><p>{detail.settings}</p>
          <Disclosure title="Voir les débouchés"><List items={jobs} /></Disclosure></div>
      </div></section>
    </AnnouncedCourseJourney>
    <HigherStudyProgram course={course} detail={detail} name={name} />
    <section id="dates-tarifs" className={`${styles.section} ${styles.tinted}`}><div className={styles.container}>
      <Heading label="02 / Votre rentrée" title={<>Septembre 2027<br /><span>{dms ? 'Une année en alternance' : 'Votre rentrée en alternance'}</span></>}
        text={dms ? 'Le Bachelor DMS se déroule du 1er septembre 2027 au 31 août 2028. Les cours ont lieu par périodes de deux semaines au centre de formation. En juillet et août 2028, vous êtes en entreprise.' : 'Le jour de rentrée, le lieu, le détail des cours et les dates d’examen seront précisés par l’école.'} />
      <div className={styles.fundingGrid}><HigherStudyAlternance course={course} detail={detail} name={name} />
        <ApprenticeshipFundingCard /></div>
      {dms && <Disclosure title="Voir les périodes de cours et les semaines en entreprise"><ul>{dmsPeriods.map(period => <li key={period.start}><strong>{formatSessionPeriod(period.start, period.end)}</strong> · {period.course ? `${period.course} · ${period.hours} h · ${period.topic}` : 'En entreprise'}</li>)}</ul></Disclosure>}
    </div></section>
    <AnnouncedCoursePractice course={course} detail={detail} images={images} />
    {campus}{dms && <CourseBrochureCard course="bachelor-dms" />}
    <HigherStudyExam detail={detail} image={images.exam}>
      {dms && <Disclosure title="Voir les dates prévisionnelles des examens"><p>Les dates seront confirmées avec les jurys.</p><ul>{dmsExams.map(exam => <li key={exam.label}><strong>{exam.label}</strong> · {formatSessionPeriod(exam.start, exam.end)}</li>)}</ul></Disclosure>}
      <Disclosure title="Les repères du parcours"><List items={course.topics} /></Disclosure>
    </HigherStudyExam>
    {references}
    <AnnouncedCourseAdmissions course={course} detail={detail} name={name} />
    {reviews}<div id="questions-frequentes" className={styles.faq}><FaqDirectoryLink embedded theme="bts" /></div>
    <AcademicAdmissionMobileActions phone={titleAdmissionsContact.phoneHref} adviserLabel={`Appeler ${titleAdmissionsContact.name}, service admissions`} applicationUrl={action.href} actionLabel={action.mobileLabel} />
  </TrainingReferencePage></div>;
}
