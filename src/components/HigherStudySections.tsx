import type { ReactNode } from 'react';
import type { ManualIllustration } from '@/data/manualIllustrations';
import type { CourseContent } from '@/data/announced-course-content';
import { titleAdmissionsEmail } from '@/data/admissions';
import { higherStudyGuide, higherStudyUnits } from '@/data/higher-study-programmes';
import { programmeIllustrations } from '@/data/programme-illustrations';
import { upcomingCourseSlug, type UpcomingCourse } from '@/data/upcoming-trainings';
import { AcademicExamDetails } from './AcademicExamDetails';
import { AcademicProgramCards } from './AcademicProgramCards';
import { AcademicAlternanceDetails } from './ProfessionalTitleSections';

type Props = { course: UpcomingCourse; detail: CourseContent; name: string };

export function HigherStudyProgram({ course, detail, name }: Props) {
  const guide = higherStudyGuide(course.anchorId);
  if (!guide) return null;
  const dms = course.anchorId === 'bachelor-dms';
  const family = detail.project ? 'masteres' : 'bachelors';
  const qualifications = dms ? 'Deux qualifications · 461 heures de cours' : detail.project ? 'Les quatre blocs du projet de certification' : 'Les trois axes du parcours envisagé';
  return <AcademicProgramCards heading={<>Le programme du <em>{detail.project ? `Mastère ${detail.mark}` : name}</em></>} navLabel={`Accéder aux enseignements du ${name}`} outline={qualifications}
    units={higherStudyUnits(detail, guide).map((unit, index) => ({
      ...unit, id: `${course.anchorId}-panel-${index}`, linkId: `${course.anchorId}-tab-${index}`,
      outcome: dms ? detail.exam.parts[index][1] : unit.delivery.replace(/^Livrable illustratif · /, ''),
      illustration: programmeIllustrations[course.anchorId][index],
    }))}
    note={dms ? 'Les heures de cours sont indiquées hors examens et déplacements. Le maître d’apprentissage assure le relais en entreprise.' : detail.project?.objective}
    outcomeLabel={dms ? 'Épreuves' : detail.project ? 'Évaluation envisagée' : 'Exemple de livrable'}
    resources={<>
      <a href="#examen">Voir le détail des épreuves ↓</a>
      {dms ? <a href="/documents/brochure-bachelor-dms-2027.pdf" target="_blank" rel="noopener noreferrer">Consulter la brochure du Bachelor DMS (PDF)</a>
        : <a href={`/api/programmes/${family}/${upcomingCourseSlug(course)}`}>Télécharger la fiche programme (PDF)</a>}
      <a href="#reperes-officiels">Consulter les références du parcours ↓</a>
    </>} />;
}

export function HigherStudyExam({ detail, image, children }: { detail: CourseContent; image: ManualIllustration; children?: ReactNode }) {
  const dms = detail.mark === 'DMS';
  const project = detail.project;
  const items = project ? project.blocks.map((block, index) => ({ title: block.title, detail: block.code, text: project.assessments[index] }))
    : detail.exam.parts.map(([title, text]) => ({ title, text }));
  return <AcademicExamDetails eyebrow={dms ? 'Les deux diplômes' : 'Les évaluations du parcours'}
    heading={dms ? <>Deux examens, <em>deux diplômes</em></> : <>Comment se dérouleront <em>les évaluations ?</em></>}
    intro={dms ? 'Chaque qualification a ses propres épreuves et son jury.' : project ? 'Le projet associe un travail distinct à chacun des quatre blocs. Voici les évaluations envisagées.' : 'La formation prévoit des travaux d’analyse et de restitution. Les épreuves définitives seront précisées à l’ouverture.'}
    image={image} label={detail.exam.label} metric={detail.exam.metric} items={items} validation={detail.exam.validation}>
    {children}
  </AcademicExamDetails>;
}

export function HigherStudyAlternance({ course, detail, name }: Props) {
  const guide = higherStudyGuide(course.anchorId);
  return guide && <AcademicAlternanceDetails atSchool={guide.atSchool} inCompany={guide.inCompany}
    calendar={course.anchorId === 'bachelor-dms' ? 'Le parcours comprend 245 heures de DESP et 216 heures de SSIAP 3 au centre de formation de Puget-sur-Argens. Retrouvez les périodes de cours et les dates prévisionnelles des épreuves sur cette fiche.'
      : detail.venue ? 'La rentrée est prévue en septembre 2027 à Paris et à Puget-sur-Argens. La durée, les heures au centre de formation et le rythme en entreprise restent à confirmer.'
      : 'La rentrée est prévue en septembre 2027. Le lieu, la durée, le nombre d’heures au centre de formation et le rythme en entreprise restent à confirmer.'}
    contact={titleAdmissionsEmail(`Calendrier de l’alternance – ${name}`)} />;
}
