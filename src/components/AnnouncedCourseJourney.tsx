import type { ReactNode } from 'react';
import type { UpcomingCourse } from '@/data/upcoming-trainings';
import type { CourseContent } from '@/data/announced-course-content';
import type { AnnouncedCourseArt } from '@/data/announced-course-art';
import { IllustratedTrainingJourney, type IllustratedJourneyContent } from './ApsJourney';

export function AnnouncedCourseJourney({ course, detail, images, children }: {
  course: UpcomingCourse; detail: CourseContent; images: AnnouncedCourseArt; children: ReactNode;
}) {
  const dms = course.shortTitle === 'DMS';
  const [workshop] = detail.practice;
  const [first, second] = detail.units;
  const job = course.jobs?.[0] ?? detail.jobs[0];
  const content: IllustratedJourneyContent = {
    id: 'parcours', name: detail.mark, eyebrow: `Votre parcours · ${detail.mark}`,
    theme: course.anchorId.startsWith('bachelor-') || detail.theme === 'turquoise' ? 'blue' : detail.theme,
    heading: ['De votre projet au métier,', 'passez à l’action'],
    steps: [
      { label: 'Votre projet', title: 'Comment entrer en formation ?', description: detail.admission[0][1], href: '#admission', link: detail.curriculum?.plannedDelivery ? 'Contacter les admissions' : 'Voir les conditions d’entrée' },
      { label: 'Votre formation', title: 'Que vais-je apprendre ?', description: detail.tagline, href: '#programme', link: 'Explorer le programme' },
      { label: 'L’immersion terrain', title: workshop.title, description: workshop.text, href: '#pratique', link: 'Découvrir les mises en situation' },
      { label: 'Votre prochain chapitre', title: 'Quels métiers après la formation ?', description: detail.settings, href: '#debouches', link: 'Découvrir les débouchés' },
    ],
    opening: { image: images.hero, heading: ['Votre projet', detail.mark], note: course.description },
    study: { value: dms ? '1' : String(detail.units.length), label: dms ? ['an', 'en alternance'] : ['axes', 'de formation'],
      panels: dms ? [['DESP', '245 heures pour préparer la direction d’entreprise.'], ['SSIAP 3', '216 heures pour préparer la direction d’un service incendie.']]
        : detail.mark === 'FPA' ? [['CCP 1 et 2', 'Concevoir, animer et évaluer une séance.'], ['CCP 3 et 4', 'Accompagner les apprenants et améliorer ses pratiques.']]
        : [[first.number, first.title], [second.number, second.title]] },
    practice: { heading: ['En atelier,', workshop.title.charAt(0).toLowerCase() + workshop.title.slice(1)], image: images.practice[0], note: workshop.document },
    outcome: { code: detail.mark, role: [job, ''], links: [['01 · ÉVALUATION', 'Les épreuves', 'Découvrir les modalités', '#examen'], ['02 · MÉTIER', 'Les débouchés', 'Explorer les postes visés', '#debouches']] },
  };
  return <IllustratedTrainingJourney content={content}>{children}</IllustratedTrainingJourney>;
}
