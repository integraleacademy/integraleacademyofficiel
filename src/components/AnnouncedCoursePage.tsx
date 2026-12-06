import { BachelorReferencePage } from './BachelorReferencePage';
import { TrainingPresentationFilm } from './TrainingPresentationFilm';
import Image from 'next/image';
import Link from 'next/link';
import { professionalTitleApplicationUrl, SEPTEMBER_INTAKE, titleAdmissionsContact } from '@/data/admissions';
import { contactInfo, MASTER_CAMPUSES, PARIS_ADDRESS, PARIS_LANDMARK, PUGET_ADDRESS } from '@/data/locations';
import { upcomingCourseName, upcomingCourseSlug, type UpcomingCourse, type UpcomingFamily } from '@/data/upcoming-trainings';
import { announcedCourseContent, type CourseContent } from '@/data/announced-course-content';
import { announcedCourseArt } from '@/data/announced-course-art';
import { programmeIllustrations } from '@/data/programme-illustrations';
import { AnnouncedCourseJourney } from './AnnouncedCourseJourney';
import { listPublicGoogleReviews } from '@/lib/google-reviews-data';
import { TrainingReferencePage, TrainingReferenceHero, TrainingCourseSections, TrainingReferenceCampus, TrainingReferenceContact, TrainingReferenceMobileBar } from './TrainingReferenceLayout';
import { TrainingEditorialSection as Section } from './TrainingEditorialSection';
import { TrainingSectionNavigation, type TrainingSectionNavigationItem } from './TrainingSectionNavigation';
import { TrainingMissionCards } from './TrainingMissionCards';
import { AnnouncedCoursePractice } from './AnnouncedCoursePractice';
import { TrainingExamExperience, TrainingOfficialReferences } from './ApsExperienceSections';
import { TrainingProgramExplorer } from './TrainingProgramExplorer';
import { AcademicSummary, ApprenticeshipFundingCard, Heading } from './AcademicCourseLayout';
import { AnnouncedCourseAdmissions } from './AnnouncedCourseAdmissions';
import { AcademicAdmissionMobileActions } from './AcademicAdmissionsSection';
import { ProfessionalTitleProgram, ProfessionalTitleExam, ProfessionalTitleAlternance } from './ProfessionalTitleSections';
import { INFORMATION_REQUEST_URL } from '@/lib/contact-request';
import academic from './BtsMosExperience.module.css';
import { CourseTeamBanner } from './CourseTeamBanner';
import { GoogleReviewsSection } from './GoogleReviewsSection';
import { FaqDirectoryLink } from './FaqDirectoryLink';
import styles from './AnnouncedCoursePage.module.css';
import experience from './ApsExperience.module.css';

const chapters: readonly TrainingSectionNavigationItem[] = [
  { label: 'Métier', href: '#metier' },
  { label: 'Immersion', href: '#pratique' },
  { label: 'Programme', href: '#programme' },
  { label: 'Examen', href: '#examen' },
  { label: 'La rentrée', href: '#dates-tarifs' },
  { label: 'Candidature', href: '#admission' },
  { label: 'Débouchés', href: '#debouches' },
  { label: 'FAQ', href: '#questions-frequentes' },
];
const titleChapters = [chapters[0], chapters[2], chapters[1], ...chapters.slice(3)];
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
    facts={dms ? [['Certificateurs du DESP', 'ADEF et CPNEFP de la Prévention Sécurité'], ['SSIAP 3', 'Arrêté du 2 mai 2005 modifié']] : registry ? [['Certificateur', 'Ministère chargé de l’emploi'], ['Organisation', 'Deux certificats de compétences professionnelles']] : [['Niveau visé', detail.level], ['Rentrée', SEPTEMBER_INTAKE]]}
    url={url} sourceLabel={registry ? 'Consulter la fiche France compétences' : detail.project ? 'Consulter le projet détaillé de l’école' : 'Voir l’annonce au catalogue'}
    conditionsLabel={dms ? 'Les deux qualifications' : 'Les compétences visées'} profession={dms ? 'Deux validations distinctes' : 'Ce que vous apprendrez'}
    conditions={course.topics} professionNote={dms ? 'Les qualifications correspondent à deux fonctions distinctes, la direction en sécurité privée et la gestion d’un service de sécurité incendie.' : detail.settings}
    detailsTitle={dms ? 'Les textes et la brochure du Bachelor' : registry ? 'Que précise le référentiel national ?' : 'Où en est la certification ?'}
    details={dms ? <p><a href={fireRegulation} target="_blank" rel="noopener noreferrer">Consulter l’article 6 de l’arrêté du 2 mai 2005 pour le SSIAP 3 ↗</a><br /><a href="/documents/brochure-bachelor-dms-2027.pdf" target="_blank" rel="noopener noreferrer">Consulter la brochure de la promotion 2027–2028 ↗</a></p> :
      registry ? <p>La fiche France compétences décrit les activités, les deux blocs de compétences, les épreuves et les emplois accessibles. La préparation à Intégrale Academy débute à partir de septembre 2027.</p> :
        <p>{course.certificationStatus} Le niveau est celui visé par le projet. L’école communiquera les suites de la démarche d’enregistrement. <a href={contactInfo.phoneHref}>Appeler l’école au {contactInfo.phone}</a></p>} />;
}

export async function AnnouncedCoursePage({ family, course }: { family: UpcomingFamily; course: UpcomingCourse }) {
  const detail = announcedCourseContent[course.anchorId];
  const name = upcomingCourseName(family, course);
  const venue = detail.venue ?? 'Lieu à préciser';
  const project = detail.project;
  const jobNames = [...new Set([...(course.jobs ?? []), ...detail.jobs].map(job => job.replace(/\.$/, '')))];
  const tp = family.id === 'titres-professionnels';
  const applicationUrl = tp ? professionalTitleApplicationUrl(name) : undefined;
  const curriculum = detail.curriculum;
  const images = announcedCourseArt[course.anchorId];
  const reviews = await listPublicGoogleReviews();
  const references = <References family={family} course={course} detail={detail} />;
  if (family.id === 'bachelors') return <BachelorReferencePage course={course} detail={detail} images={images} jobs={jobNames}
    campus={<Campus detail={detail} />} references={references} reviews={<GoogleReviewsSection reviews={reviews} copy={academicReviews} />} />;
  const shortName = tp ? ({ PAIE: 'Gestionnaire de paie', RH: 'Assistant RH', SAMA: 'Secrétariat médical', CAGA: 'Accueil administratif', OVT: 'Vidéoprotection' } as Record<string, string>)[detail.mark] || name : `Mastère ${course.tabLabel}`;
  return <TrainingReferencePage theme={detail.theme} className={styles.course}>
    <div className={academic.page}><TrainingReferenceHero id={course.anchorId} badge={`${family.singular} · ${detail.level}`} extendedCopy={name.length > 44}
      heading={course.shortTitle} accent={course.title}
      title={family.singular} tagline={detail.tagline} description={<><p>{course.description}</p>
        {course.certificationStatus && <p className={styles.instruction}>{course.certificationStatus}</p>}</>}
      illustration={images.hero} caption={detail.missions[0][0]}
      primaryAction={applicationUrl ? { href: applicationUrl, label: 'Candidater', newTab: true } : { href: '#admission', label: 'Candidature en alternance' }}
      secondaryAction={tp ? { href: '#programme', label: 'Découvrir le programme' } : { href: contactInfo.phoneHref, label: `Appeler le ${contactInfo.phone}` }}>
      <AcademicSummary name={name} lead="0 €" caption={<>de frais de scolarité<br />pour l’apprenti</>}
        facts={[['La rentrée', SEPTEMBER_INTAKE, 'en alternance'], ['Le lieu', venue, tp ? 'En présentiel sur la Côte d’Azur' : 'Deux campus au choix'],
          ['Le programme', `${detail.units.length} blocs`, detail.rncp ? `RNCP${detail.rncp}` : detail.level]]}>
        <p>Dans le cadre d’un contrat d’apprentissage.</p><a href="#dates-tarifs">Voir les modalités de la rentrée ↓</a>
      </AcademicSummary>
    </TrainingReferenceHero></div>

    <TrainingSectionNavigation mark={detail.mark} title={shortName}
      items={curriculum ? titleChapters : chapters} theme={detail.theme} registrationHref="#admission" registrationLabel={tp ? 'Je candidate' : 'Candidater'} />
    <TrainingPresentationFilm film={course.anchorId} />
    <AnnouncedCourseJourney course={course} detail={detail} images={images}>
      <Section id="metier" eyebrow="01 — Le métier" title="Les missions au quotidien">
        <TrainingMissionCards items={detail.missions.map(([title, description], index) => ({ title, description, illustration: images.missions[index] }))} />
      </Section>
    </AnnouncedCourseJourney>
    {curriculum && detail.rncp && <ProfessionalTitleProgram curriculum={curriculum} rncp={detail.rncp} slug={upcomingCourseSlug(course)} illustrations={programmeIllustrations[course.anchorId]} />}
    <TrainingCourseSections
      admission={null}
      immersion={<AnnouncedCoursePractice course={course} detail={detail} images={images} />}
      campus={<Campus detail={detail} />}
      brochure={null}
      program={curriculum ? null : <Section id="programme" eyebrow="04 — Compétences & programme" title="Ce que vous apprendrez" intro={project?.objective ?? 'Explorez chaque partie du programme et ses applications professionnelles.'} tone="paper">
        <TrainingProgramExplorer idPrefix={course.anchorId} units={detail.units} menuTitle="Explorer le programme" tabListLabel={`Programme · ${detail.mark}`} nextLabel="Partie suivante" restartLabel="Revenir au début"
          hours={String(detail.units.length)} unitLabel="" overview={project || detail.rncp ? 'blocs de compétences' : 'axes de formation'} subtitle={name}
          facts={[['Qualification', detail.level], ['Lieu', venue]]} />
      </Section>}
      pack={null}
      exam={curriculum && detail.rncp ? <ProfessionalTitleExam curriculum={curriculum} rncp={detail.rncp} image={images.exam} /> : <Section id="examen" eyebrow="05 — Examen" title={project ? 'Les évaluations prévues' : detail.rncp ? 'Comment se déroule l’examen ?' : 'Les modalités de validation'} tone="dark">
        <TrainingExamExperience metric={detail.exam.metric} label={detail.exam.label} description={detail.rncp ? `Référentiel national RNCP${detail.rncp}` : 'Projet de certification'}
          theory={<><p className={experience.kicker}>Évaluation</p>
            <h3 className={styles.examHeading}>{detail.exam.parts[0][0]}</h3>
            {project ? <ul>{project.assessments.slice(0, 2).map(item => <li key={item}>{item}</li>)}</ul> : <p>{detail.exam.parts[0][1]}</p>}

          </>}
          practice={<><Image {...images.exam} width={700} height={467} sizes="(max-width: 700px) 90vw, 450px" />
            <div><p className={experience.kicker}>Validation</p>
              <h3>{detail.exam.parts[1][0]}</h3>
              {project ? <ul className={styles.examItems}>{project.assessments.slice(2).map(item => <li key={item}>{item}</li>)}</ul> : <p className={styles.examText}>{detail.exam.parts[1][1]}</p>}
            </div></>}
          validation={<div><p>{detail.exam.validation}</p></div>} />
      </Section>}
      dates={<section id="dates-tarifs" className={`${academic.page} ${academic.section} ${academic.tinted}`}>
        <div className={academic.container}>
          <Heading label="Votre rentrée" title={<>Septembre 2027<br /><span>En alternance</span></>}
            text={tp ? 'Les cours ont lieu en présentiel à Puget-sur-Argens. Entre les cours, vous travaillez chez votre employeur.' : 'Vous suivez les cours sur le campus de votre choix, à Paris ou à Puget-sur-Argens, et vous mettez vos compétences en pratique en entreprise.'} />
          <div className={academic.fundingGrid}>
            {curriculum ? <ProfessionalTitleAlternance curriculum={curriculum} name={name} security={detail.mark === 'OVT'} /> :
              <article className={academic.alternanceBenefits}><p className={academic.eyebrow}>École et entreprise</p>
                <h3>Votre calendrier d’alternance</h3><p>L’école vous communiquera le jour de la rentrée, les périodes de cours et les dates d’examen.</p></article>}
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
    <FaqDirectoryLink embedded id="questions-frequentes" theme={detail.theme === 'violet' ? 'violet' : 'blue'} />
    {!tp && <div id="contact-formation"><TrainingReferenceContact schoolStyle href={INFORMATION_REQUEST_URL} appointmentLabel="Parlons de votre projet"
      description={<p>Appelez l’équipe au {contactInfo.phone} pour échanger sur les conditions d’entrée et les prochaines étapes du parcours {name}.</p>} /></div>}
    {applicationUrl ? <div className={academic.page}>
      <AcademicAdmissionMobileActions phone={titleAdmissionsContact.phoneHref} adviserLabel="Appeler Aurélie Bayard-Chaussez, service admissions" applicationUrl={applicationUrl} />
    </div> : <TrainingReferenceMobileBar href="#admission" label="Candidater" phoneHref={contactInfo.phoneHref} phoneLabel="Appeler l’école" />}
  </TrainingReferencePage>;
}
