import type { AnnouncedCourseArt } from '@/data/announced-course-art';
import type { CourseContent } from '@/data/announced-course-content';
import type { UpcomingCourse } from '@/data/upcoming-trainings';
import { PlanningIcon } from './PlanningIcon';
import { TrainingPracticeArtwork, TrainingPracticeCards } from './TrainingPracticeCards';
import { TrainingReferenceSection } from './TrainingReferenceLayout';
import styles from './AnnouncedCoursePage.module.css';

export function AnnouncedCoursePractice({ course, detail, images }: {
  course: UpcomingCourse; detail: CourseContent; images: AnnouncedCourseArt;
}) {
  const illustrations = [...images.practice, { src: course.imageSrc, alt: course.imageAlt }];
  const icons = ['search', 'people', 'briefcase'] as const;
  return <TrainingReferenceSection id="pratique" eyebrow="03 — Immersion terrain" title="Trois exemples de mises en situation"
    intro="Découvrez trois situations du métier. Pour chaque exercice, ouvrez la fiche pour voir les informations à vérifier et le travail à remettre." tone="dark">
    <TrainingPracticeCards columns={3} items={detail.practice.map((item, index) => ({
      icon: <PlanningIcon name={icons[index]} />, title: item.title, text: item.text,
      visuals: [{ kind: 'atelier', illustration: <TrainingPracticeArtwork illustration={illustrations[index]} /> }],
      afterVisuals: <details className={styles.caseSheet}>
        <summary className={styles.sheetHead}>{item.document}<span aria-hidden="true">＋</span></summary>
        <dl>{item.rows.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
      </details>,
    }))} />
  </TrainingReferenceSection>;
}
