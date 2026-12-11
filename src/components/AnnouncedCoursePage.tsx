import { BachelorReferencePage } from './BachelorReferencePage';
import { TrainingPresentationFilm } from './TrainingPresentationFilm';
import Link from 'next/link';
import { higherStudyAdmissionAction, professionalTitleApplicationUrl, SEPTEMBER_INTAKE, titleAdmissionsContact } from '@/data/admissions';
import { contactInfo, MASTER_CAMPUSES, PARIS_ADDRESS, PARIS_LANDMARK, PUGET_ADDRESS } from '@/data/locations';
import { upcomingCourseName, upcomingCourseSlug, type UpcomingCourse, type UpcomingFamily } from '@/data/upcoming-trainings';
import { announcedCourseContent, type CourseContent } from '@/data/announced-course-content';
import { announcedCourseArt } from '@/data/announced-course-art';
import { programmeIllustrations } from '@/data/programme-illustrations';
import { AnnouncedCourseJourney } from './AnnouncedCourseJourney';
import { listPublicGoogleReviews } from '@/lib/google-reviews-data';
import { TrainingReferencePage, TrainingReferenceHero, TrainingCourseSections, TrainingReferenceCampus } from './TrainingReferenceLayout';
import { TrainingEditorialSection as Section } from './TrainingEditorialSection';
import { TrainingSectionNavigation, type TrainingSectionNavigationItem } from './TrainingSectionNavigation';
import { TrainingMissionCards } from './TrainingMissionCards';
import { AnnouncedCoursePractice } from './AnnouncedCoursePractice';
import { TrainingOfficialReferences } from './ApsExperienceSections';
import { HigherStudyProgram, HigherStudyAlternance, HigherStudyExam } from './HigherStudySections';
import { AcademicSummary, ApprenticeshipFundingCard, Heading } from './AcademicCourseLayout';
import { AnnouncedCourseAdmissions } from './AnnouncedCourseAdmissions';
import { AcademicAdmissionMobileActions } from './AcademicAdmissionsSection';
import { ProfessionalTitleProgram, ProfessionalTitleExam, ProfessionalTitleAlternance, PlannedTitleDelivery } from './ProfessionalTitleSections';
import academic from './BtsMosExperience.module.css';
import { CourseTeamBanner } from './CourseTeamBanner';
import { GoogleReviewsSection } from './GoogleReviewsSection';
import { FaqDirectoryLink } from './FaqDirectoryLink';
import styles from './AnnouncedCoursePage.module.css';

const chapters: readonly TrainingSectionNavigationItem[] = [
  { label: 'Métier', href: '#metier' },
  { label: 'Programme', href: '#programme' },
  { label: 'Immersion', href: '#pratique' },
  { label: 'Examen', href: '#examen' },
  { label: 'La rentrée', href: '#dates-tarifs' },
  { label: 'Candidature', href: '#admission' },
  { label: 'Débouchés', href: '#debouches' },
  { label: 'FAQ', href: '#questions-frequentes' },
];
const plannedChapters = chapters.map(item => {
  if (item.href === '#dates-tarifs') return { ...item, label: 'Modalités' };
  if (item.href === '#admission') return { ...item, label: 'Contact' };
  return item;
});
const fireRegulation = 'https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000049957989/';
const academicReviews = { headingId: 'avis-ecole-titre', eyebrow: 'Avis Google sur l’école', title: 'Leur expérience chez Intégrale Academy', sourceLabel: 'Consulter les avis de l’école sur Google', empty: 'Découvrez les témoignages des stagiaires sur la fiche Google de l’école.' };

function Campus({ detail }: { detail: CourseContent }) {
  if (detail.venue === MASTER_CAMPUSES) return <>
    <CourseTeamBanner />
    <Section id="ecole" eyebrow="Vos deux campus" title={<>Bienvenue chez <em>Intégrale Academy</em></>} tone="paper"
      intro="Les deux mastères en intelligence artificielle sont proposés à Paris et à Puget-sur-Argens dès septembre 2027. Choisissez le campus où vous souhaitez étudier.">
      <div className={styles.campuses}>
        <address><span className={styles.kicker}>Centre de Paris</span><strong>{PARIS_ADDRESS}</strong><span>{PARIS_LANDMARK}</span><Link href="/centres#centre-paris">Découvrir le centre de Paris ↗</Link></address>
        <address><span className={styles.kicker}>Centre de la Côte d’Azur</span><strong>{PUGET_ADDRESS}</strong><span>Campus de Puget-sur-Argens</span><Link href="/centres#centre-cote-azur">Découvrir le centre de Puget-sur-Argens ↗</Link></address>
      </div>
    </Section>
  </>;
  return <TrainingReferenceCampus editorialId="ecole" title={detail.venue ? 'Votre école à Puget-sur-Argens' : 'Découvrez l’école et son équipe'}
    description={detail.venue ? 'Les cours ont lieu au 54 chemin du Carreou, 83480 Puget-sur-Argens, sur la Côte d’Azur.' : 'Ces photos présentent le centre de Puget-sur-Argens. Le lieu de formation du Bachelor EIRC sera précisé à son ouverture.'}
    groupLabel={detail.venue ? 'Campus' : 'Notre école'} groupSize="Puget-sur-Argens" />;
}

function References({ family, course, detail }: { family: UpcomingFamily; course: UpcomingCourse; detail: CourseContent }) {
  const dms = course.anchorId === 'bachelor-dms';
  const name = upcomingCourseName(family, course);
  const registry = detail.rncp;
  const url = registry ? `https://www.francecompetences.fr/recherche/rncp/${registry}/` : detail.project ? `/certifications/${detail.project.slug}` : '/#bachelor-eirc';
  return <TrainingOfficialReferences id="reperes-officiels" course={course.anchorId} number="09" title={<>Les repères <em>du parcours</em></>}
    intro={registry ? 'Retrouvez la certification nationale et les compétences qu’elle couvre.' : course.certificationStatus || 'Le niveau visé et les compétences du parcours.'}
    qualification={dms ? 'Titre DESP et diplôme SSIAP 3' : registry ? 'Titre professionnel' : 'Projet de certification'}
    certificateLabel={registry ? 'Certification professionnelle' : 'Formation en préparation'}
    name={dms ? 'Directeur d’entreprise de sécurité privée' : name} level={detail.level}
    registryLabel={registry ? 'Fiche nationale' : 'Demande d’enregistrement au RNCP'} registryCode={registry ? `RNCP${registry}` : 'En cours d’instruction par France compétences'}
    facts={dms ? [['Certificateurs du DESP', 'ADEF et CPNEFP de la Prévention Sécurité'], ['SSIAP 3', 'Arrêté du 2 mai 2005 modifié']] : registry ? [['Certificateur', 'Ministère chargé de l’emploi'], ['Organisation', `${detail.units.length} certificats de compétences professionnelles`]] : [['Niveau visé', detail.level], ['Rentrée', SEPTEMBER_INTAKE]]}
    url={url} sourceLabel={registry ? 'Consulter la fiche France compétences' : detail.project ? 'Consulter le projet détaillé de l’école' : 'Voir l’annonce au catalogue'}
    conditionsLabel={dms ? 'Les deux qualifications' : 'Les compétences visées'} profession={dms ? 'Deux validations distinctes' : 'Ce que vous apprendrez'}
    conditions={course.topics} professionNote={dms ? 'Les qualifications correspondent à deux fonctions distinctes, la direction en sécurité privée et la gestion d’un service de sécurité incendie.' : detail.settings}
    detailsTitle={dms ? 'Les textes et la brochure du Bachelor' : registry ? 'Que précise le référentiel national ?' : 'Où en est la certification ?'}
    details={dms ? <p><a href={fireRegulation} target="_blank" rel="noopener noreferrer">Consulter l’article 6 de l’arrêté du 2 mai 2005 pour le SSIAP 3 ↗</a><br /><a href="/documents/brochure-bachelor-dms-2027.pdf" target="_blank" rel="noopener noreferrer">Consulter la brochure de la promotion 2027–2028 ↗</a></p> :
      registry ? <p>La fiche France compétences décrit les activités, les {detail.units.length} blocs de compétences, les épreuves et les emplois accessibles. {course.status === 'SEPTEMBRE 2027' && 'La préparation à Intégrale Academy débute à partir de septembre 2027.'}</p> :
        <p>{course.certificationStatus} Le niveau est celui visé par le projet. L’école communiquera les suites de la démarche d’enregistrement. <a href={contactInfo.phoneHref}>Appeler l’école au {contactInfo.phone}</a></p>} />;
}

export async function AnnouncedCoursePage({ family, course }: { family: UpcomingFamily; course: UpcomingCourse }) {
  const detail = announcedCourseContent[course.anchorId];
  const name = upcomingCourseName(family, course);
  const venue = detail.venue ?? 'Lieu à préciser';
  const project = detail.project;
  const jobNames = [...new Set([...(course.jobs ?? []), ...detail.jobs].map(job => job.replace(/\.$/, '')))];
  const tp = family.id === 'titres-professionnels';
  const curriculum = detail.curriculum;
  const planned = curriculum?.plannedDelivery;
  const images = announcedCourseArt[course.anchorId];
  const reviews = await listPublicGoogleReviews();
  const references = <References family={family} course={course} detail={detail} />;
  if (family.id === 'bachelors') return <BachelorReferencePage course={course} detail={detail} images={images} jobs={jobNames}
    campus={<Campus detail={detail} />} references={references} reviews={<GoogleReviewsSection reviews={reviews} copy={academicReviews} />} />;
  const action = planned ? { href: '#admission', label: 'Contacter les admissions', mobileLabel: 'Me renseigner' }
    : tp ? { href: professionalTitleApplicationUrl(name), label: 'Candidater', mobileLabel: 'Je candidate' } : higherStudyAdmissionAction(course.anchorId);
  const shortName = tp ? ({ PAIE: 'Gestionnaire de paie', RH: 'Assistant RH', SAMA: 'Secrétariat médical', CAGA: 'Accueil administratif', OVT: 'Vidéoprotection', FPA: 'Formateur d’adultes' } as Record<string, string>)[detail.mark] || name : `Mastère ${course.tabLabel}`;
  return <TrainingReferencePage theme={detail.theme} className={styles.course}>
    <div className={academic.page}><TrainingReferenceHero id={course.anchorId} badge={`${family.singular} · ${detail.level}`} extendedCopy={name.length > 44}
      heading={course.shortTitle} accent={course.title}
      title={family.singular} tagline={detail.tagline} description={<><p>{course.description}</p>
        {course.certificationStatus && <p className={styles.instruction}>{course.certificationStatus}</p>}</>}
      illustration={images.hero} caption={planned ? 'Animer une séance' : detail.missions[0][0]}
      primaryAction={{ href: action.href, label: action.label, newTab: action.href.startsWith('https://') }}
      secondaryAction={{ href: '#programme', label: 'Découvrir le programme' }}>
      {planned ? <AcademicSummary name={name} lead={detail.mark} caption={<>Prochainement<br />chez Intégrale Academy</>}
        facts={[['Le parcours', 'Formation continue', 'ou apprentissage'], ['Le lieu', venue, 'Au centre de formation et à distance'],
          ['Le programme', `${curriculum.units.length} blocs`, `RNCP${detail.rncp}`]]}>
        <p>Calendrier en préparation.</p><a href="#dates-tarifs">Voir les modalités ↓</a>
      </AcademicSummary> : <AcademicSummary name={name} lead="0 €" caption={<>de frais de scolarité<br />pour l’apprenti</>}
        facts={[['La rentrée', SEPTEMBER_INTAKE, 'en alternance'], ['Le lieu', venue, tp ? 'En présentiel sur la Côte d’Azur' : 'Deux campus au choix'],
          ['Le programme', `${detail.units.length} blocs`, detail.rncp ? `RNCP${detail.rncp}` : detail.level]]}>
        <p>Dans le cadre d’un contrat d’apprentissage.</p><a href="#dates-tarifs">Voir les modalités de la rentrée ↓</a>
      </AcademicSummary>}
    </TrainingReferenceHero></div>

    <TrainingSectionNavigation mark={detail.mark} title={shortName}
      items={planned ? plannedChapters : chapters} theme={detail.theme} registrationHref="#admission" registrationLabel={tp ? action.mobileLabel : 'Admission'} />
    <TrainingPresentationFilm film={course.anchorId} />
    <AnnouncedCourseJourney course={course} detail={detail} images={images}>
      <Section id="metier" eyebrow="01 — Le métier" title="Les missions au quotidien">
        <TrainingMissionCards items={detail.missions.map(([title, description], index) => ({ title, description, illustration: images.missions[index] }))} />
      </Section>
    </AnnouncedCourseJourney>
    {curriculum && detail.rncp ? <ProfessionalTitleProgram curriculum={curriculum} rncp={detail.rncp} slug={upcomingCourseSlug(course)} illustrations={programmeIllustrations[course.anchorId]} />
      : <HigherStudyProgram course={course} detail={detail} name={`Mastère ${name}`} />}
    <TrainingCourseSections
      admission={null}
      immersion={<AnnouncedCoursePractice course={course} detail={detail} images={images} />}
      campus={<Campus detail={detail} />}
      brochure={null}
      program={null}
      pack={null}
      exam={curriculum && detail.rncp ? <ProfessionalTitleExam curriculum={curriculum} rncp={detail.rncp} image={images.exam} /> : <HigherStudyExam detail={detail} image={images.exam} />}
      dates={planned && curriculum ? <PlannedTitleDelivery curriculum={curriculum} delivery={planned} /> : <section id="dates-tarifs" className={`${academic.page} ${academic.section} ${academic.tinted}`}>
        <div className={academic.container}>
          <Heading label="Votre rentrée" title={<>Septembre 2027<br /><span>En alternance</span></>}
            text={tp ? 'Les cours ont lieu en présentiel à Puget-sur-Argens. Entre les cours, vous travaillez chez votre employeur.' : 'Vous suivez les cours sur le campus de votre choix, à Paris ou à Puget-sur-Argens, et vous mettez vos compétences en pratique en entreprise.'} />
          <div className={academic.fundingGrid}>
            {curriculum ? <ProfessionalTitleAlternance curriculum={curriculum} name={name} security={detail.mark === 'OVT'} /> :
              <HigherStudyAlternance course={course} detail={detail} name={`Mastère ${name}`} />}
            <ApprenticeshipFundingCard />
          </div>
        </div>
      </section>}
      enrollment={<AnnouncedCourseAdmissions course={course} detail={detail} name={name} />}
      outcomes={<Section id="debouches" eyebrow="08 — Débouchés & emploi" title="Quels métiers après la formation ?" tone="paper">
        <div className={styles.outcomes}><article><h3>Exemples de métiers visés</h3><ul>{jobNames.map(job => <li key={job}>{job}</li>)}</ul></article><article><h3>Les environnements de travail</h3><p>{detail.settings}</p>
          {project && <Link href={`/certifications/${project.slug}`}>Explorer le projet de certification {project.acronym} ↗</Link>}
        </article></div>
      </Section>}
      references={references} />
    <GoogleReviewsSection reviews={reviews} copy={academicReviews} />
    <FaqDirectoryLink embedded id="questions-frequentes" topicId={project?.slug} theme={detail.theme === 'violet' ? 'violet' : 'blue'} />
    <div className={academic.page}>
      <AcademicAdmissionMobileActions phone={titleAdmissionsContact.phoneHref} adviserLabel="Appeler Aurélie Bayard-Chaussez, service admissions" applicationUrl={action.href} actionLabel={action.mobileLabel} />
    </div>
  </TrainingReferencePage>;
}
