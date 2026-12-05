import { AcademyNotification } from './AcademyNotification';
import { AnnouncedCoursePractice } from './AnnouncedCoursePractice';
import Image from 'next/image';
import type { ReactNode } from 'react';
import { ADMISSIONS_URL, SEPTEMBER_INTAKE } from '@/data/admissions';
import type { AnnouncedCourseArt } from '@/data/announced-course-art';
import type { CourseContent } from '@/data/announced-course-content';
import { dmsExams, dmsPeriods } from '@/data/dms-periods';
import { contactInfo } from '@/data/locations';
import { programmeIllustrations } from '@/data/programme-illustrations';
import type { UpcomingCourse } from '@/data/upcoming-trainings';
import { formatSessionPeriod } from '@/lib/public-sessions';
import { AcademicSummary, Apply, Arrow, DirectAdmissionsCard, Disclosure, Heading, List, ParcoursupLogo } from './AcademicCourseLayout';
import { AnnouncedCourseJourney } from './AnnouncedCourseJourney';
import { BtsMission } from './BtsExperience';
import { CourseBrochureCard } from './CourseBrochureCard';
import { EnrollmentContact } from './EnrollmentContact';
import { FaqDirectoryLink } from './FaqDirectoryLink';
import { TeamPortrait } from './TeamPortrait';
import { TrainingPresentationFilm } from './TrainingPresentationFilm';
import { TrainingProgramExplorer } from './TrainingProgramExplorer';
import { TrainingReferenceHero, TrainingReferencePage } from './TrainingReferenceLayout';
import { TrainingSectionNavigation } from './TrainingSectionNavigation';
import identity from './BtsIdentity.module.css';
import styles from './BtsMosExperience.module.css';

const navigation = [
  { label: 'Le métier', href: '#metier' }, { label: 'La rentrée', href: '#dates-tarifs' },
  { label: 'La pratique', href: '#pratique' }, { label: 'Le campus', href: '#ecole' },
  { label: 'Programme', href: '#programme' }, { label: 'Épreuves', href: '#examen' },
  { label: 'S’inscrire', href: '#admission' }, { label: 'FAQ', href: '#questions-frequentes' },
] as const;
const missionNotes = {
  dms: [ ['Chiffrer', 'Une offre de prestation', ['Moyens humains', 'Coûts et marge']], ['Conseiller', 'Un avis à l’exploitant', ['Lecture de plan', 'Prévention incendie']], ['Organiser', 'Un planning d’équipe', ['Postes à tenir', 'Remplacements']], ['Évaluer', 'Un bilan pour le client', ['Écarts au contrat', 'Actions de suivi']] ],
  eirc: [ ['Vérifier', 'Une fiche de veille', ['Sources datées', 'Faits corroborés']], ['Analyser', 'Une chronologie', ['Observations', 'Événements confirmés']], ['Organiser', 'Un plan de veille', ['Besoins des équipes', 'Sources à suivre']], ['Transmettre', 'Une note de situation', ['Faits établis', 'Questions en suspens']] ],
} as const;

type Props = { course: UpcomingCourse; detail: CourseContent; images: AnnouncedCourseArt; jobs: string[]; campus: ReactNode; references: ReactNode; reviews: ReactNode };

export function BachelorReferencePage({ course, detail, images, jobs, campus, references, reviews }: Props) {
  const dms = course.shortTitle === 'DMS';
  const name = `Bachelor ${course.shortTitle}`;
  const venue = detail.venue ?? 'Lieu à préciser';
  const admissionSteps = dms ? [
    ['Je choisis le Bachelor DMS', 'Sur le portail Admissions Intégrale Connect, je sélectionne le Bachelor DMS en alternance.'],
    ['Je prépare ma candidature', 'Je présente mon projet et je joins mon CV et les justificatifs de mon parcours.'],
    ['L’école étudie mon dossier', 'L’équipe vérifie les conditions d’entrée au DESP et au SSIAP 3 et me précise la suite.'],
    ['Je recherche mon employeur', 'Je contacte les entreprises avec l’appui de l’école. Si j’ai déjà un employeur, je transmets ses coordonnées.'],
    ['Je prépare mon contrat', 'L’école et l’employeur organisent mon entrée en apprentissage et la prise en charge de la formation.'],
    ['Je rejoins ma promotion', 'Je commence le parcours à Puget-sur-Argens et j’alterne les cours de DESP et de SSIAP 3 avec les périodes en entreprise.'],
  ] : [ ['Choisissez votre formation', 'Retrouvez le Bachelor EIRC sur le portail des admissions.'], ['Déposez votre dossier', 'Présentez vos études, votre expérience et votre projet.'], ['Suivez votre candidature', 'L’équipe vous précise les prochaines étapes.'] ];
  const notes = dms ? missionNotes.dms : missionNotes.eirc;
  const missions = detail.missions.map(([title, text], index) => {
    const [label, result, items] = notes[index];
    const { src: image, alt } = images.missions[index];
    return { label, title, text, result, items, image, alt, caption: alt };
  });
  const art = programmeIllustrations[dms ? 'bachelor-dms' : 'bachelor-eirc'];
  return <div data-academic-course className={`${identity.page} ${styles.page}`}><TrainingReferencePage theme="blue">
    <TrainingReferenceHero className={styles.mosHero} id={course.anchorId} badge={`Bachelor · ${detail.level}`} heading={name} accent={course.title}
      title="Votre prochain chapitre commence ici" tagline={detail.tagline} illustration={images.hero} caption={detail.missions[0][0]}
      description={<><p>{course.description}</p>{course.certificationStatus && <p>{course.certificationStatus}</p>}</>}
      primaryAction={{ href: ADMISSIONS_URL, label: 'S’inscrire en ligne', newTab: true }} secondaryAction={{ href: '#programme', label: 'Découvrir le programme' }}
      additionalAction={<a href={contactInfo.phoneHref} className={styles.heroAdviser}>Appeler le <bdi className="whitespace-nowrap">{contactInfo.phone}</bdi> <Arrow /></a>}
      highlights={dms ? ['Septembre 2027', '1 an en alternance', 'Puget-sur-Argens'] : ['Septembre 2027', 'Investigation numérique', 'Renseignement sur les cybermenaces']}>
      <AcademicSummary name={name} lead={dms ? '0 €' : 'Bac +3'} caption={dms ? <>de frais pédagogiques<br />pour l’apprenti</> : 'niveau visé'}
        facts={dms ? [['La durée', '1 an', 'de septembre 2027 à août 2028'], ['Le rythme', 'Alternance', 'école + entreprise'], ['La formation', '461 heures', '245 h de DESP · 216 h de SSIAP 3']]
          : [['La rentrée', SEPTEMBER_INTAKE, 'jour à confirmer'], ['Le programme', '3 axes', 'veille, investigation et transmission'], ['Le lieu', venue, 'à l’ouverture du parcours']]}>
        <p>{dms ? 'Sous réserve de la conclusion et de la prise en charge du contrat d’apprentissage.' : course.certificationStatus}</p><a href="#dates-tarifs">Voir la rentrée et les modalités <span aria-hidden="true">↓</span></a>
      </AcademicSummary>
    </TrainingReferenceHero>
    <div className={styles.navigation}><TrainingSectionNavigation mark={detail.mark} title={name} items={navigation} registrationHref="#admission" registrationLabel="Je m’inscris" theme="bts" /></div>
    <TrainingPresentationFilm film={course.anchorId} />
    <AnnouncedCourseJourney course={course} detail={detail} images={images}>
      <section id="metier" className={styles.section}><div className={styles.container}>
        <Heading label="01 / Votre futur métier" title={dms ? <>Diriger une agence.<br /><span>Piloter un service incendie</span></> : <>Recouper les indices.<br /><span>Éclairer les décisions</span></>} text={course.description} />
        <BtsMission code={course.anchorId} courseName={name} steps={missions} />
        <div id="debouches" className={styles.careers}><p className={styles.eyebrow}>Après le bachelor</p><h3>Les métiers et les environnements de travail</h3><p>{detail.settings}</p>
          <Disclosure title="Voir les débouchés"><List items={jobs} /></Disclosure></div>
      </div></section>
    </AnnouncedCourseJourney>
    <section id="dates-tarifs" className={`${styles.section} ${styles.tinted}`}><div className={styles.container}>
      <Heading label="02 / Votre rentrée" title={<>Septembre 2027<br /><span>{dms ? 'Une année en alternance' : 'Votre prochaine rentrée'}</span></>}
        text={dms ? 'Du 1er septembre 2027 au 31 août 2028, les périodes de cours de deux semaines alternent avec le travail chez votre employeur.' : 'Le jour de rentrée, le lieu, le détail des cours et les dates d’examen seront précisés par l’école.'} />
      <div className={styles.fundingGrid}><article className={styles.alternanceBenefits}><p className={styles.eyebrow}>{dms ? 'École et entreprise' : 'Le parcours'}</p><h3>{dms ? 'Deux diplômes en 461 heures de cours' : detail.tagline}</h3><List items={dms ? ['245 heures de DESP', '216 heures de SSIAP 3', 'Le reste du temps chez votre employeur'] : detail.units.map(unit => unit.title)} /></article>
        <article className={styles.fundingCard}><p className={styles.eyebrow}>Votre financement</p>{dms ? <><p className={styles.fundingAmount}>0 €</p><h3>de frais pédagogiques en apprentissage</h3><p>Valeur habituelle des deux formations : 8 100 € (4 300 € pour le DESP et 3 800 € pour le SSIAP 3). L’apprenti est salarié et rémunéré pendant les cours et les périodes en entreprise.</p></> : <><h3>Tarif à venir</h3><p>Le tarif et les possibilités de prise en charge seront précisés avant l’inscription.</p></>}</article></div>
      {dms && <Disclosure title="Voir les périodes de cours et les semaines en entreprise"><ul>{dmsPeriods.map(period => <li key={period.start}><strong>{formatSessionPeriod(period.start, period.end)}</strong> · {period.course ? `${period.course} · ${period.hours} h · ${period.topic}` : 'En entreprise'}</li>)}</ul></Disclosure>}
    </div></section>
    <AnnouncedCoursePractice course={course} detail={detail} images={images} />
    {campus}{dms && <CourseBrochureCard course="bachelor-dms" />}
    <section id="programme" className={`${styles.section} ${styles.program}`}><div className={styles.container}>
      <Heading label="04 / Le programme complet" title={<>Le programme<br /><span>du {name}</span></>} text={dms ? 'Les heures de cours sont indiquées hors examens et déplacements. Le maître d’apprentissage assure le relais en entreprise.' : detail.tagline} />
      <div className={styles.programLinks}><a className={styles.textLink} href="#reperes-officiels">Consulter les références <Arrow /></a><a href="#examen" className={styles.textLink}>Découvrir les épreuves <Arrow /></a></div>
      <TrainingProgramExplorer idPrefix={course.anchorId} menuTitle="Explorez le programme" tabListLabel={`Les enseignements du ${name}`}
        units={detail.units.map((unit, index) => ({ ...unit, illustration: art[index] }))} hours={dms ? '461' : String(detail.units.length)} unitLabel={dms ? ' h' : ''}
        overview={dms ? 'heures de cours' : 'axes de formation'} subtitle={course.title} facts={dms ? [['DESP', '245 heures'], ['SSIAP 3', '216 heures']] : [['Qualification', detail.level], ['Lieu', venue]]}
        illustration={{ src: course.imageSrc, alt: course.imageAlt }} nextLabel="Enseignement suivant" restartLabel="Revenir au premier enseignement" />
    </div></section>
    <section id="examen" className={`${styles.section} ${styles.examSection}`}><div className={styles.container}>
      <Heading label="Le diplôme & les épreuves" title={dms ? <>Deux examens,<br /><span>deux diplômes</span></> : <>Les modalités<br /><span>de validation</span></>} text={detail.exam.validation} />
      <div className={styles.examHighlights}>{detail.exam.parts.map(([title, text], index) => <article key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{text}</p></article>)}<article><span>03</span><h3>{dms ? 'Compétences du DESP' : detail.level}</h3>{dms ? <List items={detail.units[0].items ?? []} /> : <p>{course.certificationStatus}</p>}</article></div>
      {dms && <Disclosure title="Voir les dates prévisionnelles des examens"><p>Les dates seront confirmées avec les jurys.</p><ul>{dmsExams.map(exam => <li key={exam.label}><strong>{exam.label}</strong> · {formatSessionPeriod(exam.start, exam.end)}</li>)}</ul></Disclosure>}
      <Disclosure title="Les repères du parcours"><Image {...images.exam} width={600} height={400} sizes="(max-width: 650px) 90vw, 460px" /><List items={course.topics} /></Disclosure>
    </div></section>
    {references}
    <section id="admission" className={`${styles.section} ${styles.admission}`}><div className={styles.container}>
      <div id="inscription-financement"><Heading label="05 / Candidature et admission" title={<>Votre inscription<br /><span>en {name}</span></>}
        text={dms ? 'Préparez votre CV et les justificatifs de votre parcours. L’équipe vérifie les conditions d’entrée au DESP et au SSIAP 3 et vous accompagne dans votre recherche d’un employeur.' : 'Choisissez votre formation sur le portail des admissions et présentez votre parcours à l’école.'} /></div>
      {dms && <AcademyNotification id="notification-dms" person="aurelie">Vous souhaitez vérifier votre parcours ou trouver une entreprise ? <a href={contactInfo.phoneHref}><strong>Appelez l’équipe au <bdi className="whitespace-nowrap">{contactInfo.phone}</bdi>.</strong></a></AcademyNotification>}
      <div id="inscription" className={styles.applicationChoices}>
        <DirectAdmissionsCard label={dms ? 'Option 01 · Auprès de l’école' : 'Auprès de l’école'} description={dms ? 'Choisissez le Bachelor DMS en alternance et préparez votre CV ainsi que les justificatifs de votre parcours.' : 'Choisissez le Bachelor EIRC sur le portail des admissions et présentez votre parcours.'}
          note={dms ? 'Ouverture des candidatures le 10 janvier 2027 pour la rentrée de septembre.' : undefined} />
        {dms ? <article id="candidature-parcoursup" className={`${styles.applicationCard} ${styles.parcoursupCard}`}>
          <p className={styles.eyebrow}>Option 02 · Sur Parcoursup</p><ParcoursupLogo />
          <h3>Le Bachelor DMS<br />sur Parcoursup</h3>
          <div className={styles.parcoursupStatus}><strong>Fiche à venir</strong><p>Vous retrouverez ici le lien vers la fiche du Bachelor DMS dès sa publication sur Parcoursup.</p></div>
        </article> : <article className={`${styles.applicationCard} ${styles.parcoursupCard}`}><p className={styles.eyebrow}>Votre projet</p><h3>Vérifiez les conditions d’entrée</h3>{detail.admission.map(([title, text]) => <Disclosure key={title} title={title}><p>{text}</p></Disclosure>)}</article>}
      </div>
      <div className={styles.admissionIntro}><p className={styles.eyebrow}>Et ensuite ?</p><h3>De votre candidature à votre rentrée</h3></div>
      <ol className={styles.admissionSteps}>{admissionSteps.map(([title, text], index) => <li key={title}><span className={styles.admissionStepNumber}>0{index + 1}</span><h3>{title}</h3><p>{text}</p>{index === 0 && <EnrollmentContact phoneOnly />}</li>)}</ol>
      {dms && <Disclosure title="Les conditions d’admission et d’alternance">{detail.admission.map(([label, text]) => <div key={label}><h4>{label}</h4><p>{text}</p></div>)}</Disclosure>}
      {dms && <Disclosure title="Comment se détermine ma rémunération en apprentissage ?"><List items={['La rémunération minimale varie selon votre âge.', 'Un précédent contrat d’apprentissage peut entrer dans le calcul.', 'La convention collective peut prévoir un montant plus élevé.']} /></Disclosure>}
      <div id="contact-formation" className={styles.adviser}><div className={styles.adviserCopy}><p className={styles.eyebrow}>Votre contact à l’école</p><h2>Vos questions ont<br /><span>un visage</span></h2><p>{dms ? 'Aurélie BAYARD-CHAUSSEZ vous accompagne pour vérifier les prérequis, échanger avec un employeur et préparer votre contrat d’apprentissage.' : 'Notre équipe répond à vos questions sur le parcours, la rentrée et la candidature.'} Nous pouvons aussi étudier les aménagements liés au handicap.</p><Apply href={ADMISSIONS_URL}>Déposer ma candidature</Apply></div>
        <div className={styles.adviserCard}><div className={styles.adviserIdentity}><TeamPortrait person={dms ? 'aurelie' : 'cassandre'} size={180} className={styles.portrait} /><div><p className={styles.eyebrow}>Votre contact Bachelor</p><h3>{dms ? 'Aurélie BAYARD-CHAUSSEZ' : 'Cassandre MENARD'}</h3><p>{dms ? 'Chargée des relations clients' : 'Responsable commerciale'}</p></div></div><div className={styles.contactLinks}><a href={contactInfo.phoneHref}>{contactInfo.phone}<span>Appeler le standard <Arrow /></span></a></div><p className={styles.small}>{contactInfo.hours}</p></div>
      </div>
    </div></section>
    {reviews}<div id="questions-frequentes" className={styles.faq}><FaqDirectoryLink embedded theme="bts" /></div>
    <div data-fixed-actions="course" className={styles.mobileActions}><a href={contactInfo.phoneHref} aria-label={`Appeler le ${contactInfo.phone}`}>{contactInfo.phone}</a><Apply href={ADMISSIONS_URL}>Je m’inscris</Apply></div>
  </TrainingReferencePage></div>;
}
