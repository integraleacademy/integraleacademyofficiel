import { announcedCourseContent } from './announced-course-content';
import { upcomingCourseName, upcomingCoursePath, upcomingCourseSlug, type UpcomingFamily, type UpcomingCourse } from './upcoming-trainings';

export function professionalTitleQuestions(family: UpcomingFamily, course: UpcomingCourse) {
  const title = upcomingCourseName(family, course);
  const path = upcomingCoursePath(family, course);
  const detail = announcedCourseContent[course.anchorId];
  const curriculum = detail.curriculum!;
  const questions = [
    { q: `Que vais-je apprendre en titre professionnel ${title} ?`, a: `Vous préparez deux certificats de compétences professionnelles. ${curriculum.units[0].title}. ${curriculum.units[1].title}. ${curriculum.tools}`, links: [{ href: path + '#programme', label: 'Explorer le programme et les exercices' }] },
    { q: 'Où se déroulent les cours et que fait-on en entreprise ?', a: `Les cours ont lieu à Puget-sur-Argens. ${curriculum.company}`, links: [{ href: path + '#dates-tarifs', label: 'Retrouver les modalités de l’alternance' }] },
    { q: 'Puis-je candidater avant de trouver mon employeur ?', a: 'Oui. Vous pouvez déposer votre dossier pour septembre 2027 et poursuivre vos recherches. La place et le calendrier sont confirmés avec l’école et l’employeur.', links: [{ href: path + '#admission', label: 'Préparer ma candidature à ce titre' }] },
    { q: `Comment est évalué le titre ${title} ?`, a: `L’examen du titre complet dure ${curriculum.duration}. ${curriculum.exam.map(([label, duration]) => `${label} (${duration})`).join(', ')}. Le jury prend également en compte votre dossier professionnel.`, links: [{ href: path + '#examen', label: 'Voir les épreuves en détail' }] },
  ];
  if (upcomingCourseSlug(course) === 'operateur-videoprotection-telesurveillance') {
    questions.push({ q: 'Quelle démarche faire auprès du CNAPS avant la formation ?', a: detail.admission.find(([label]) => label === 'Les démarches CNAPS')![1], links: [{ href: path + '#admission', label: 'Vérifier mes conditions d’entrée' }] });
  }
  return questions;
}
