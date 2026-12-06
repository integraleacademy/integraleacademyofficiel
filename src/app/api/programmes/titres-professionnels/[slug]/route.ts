import { announcedCourseContent } from '@/data/announced-course-content';
import { upcomingCourseName, upcomingCoursePages, upcomingCourseSlug } from '@/data/upcoming-trainings';
import { titleAdmissionsContact } from '@/data/admissions';

import { createProgrammePdf } from '@/lib/programme-pdf';

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const entry = upcomingCoursePages.find(({ family, course }) => family.id === 'titres-professionnels' && upcomingCourseSlug(course) === slug);
  if (!entry) return new Response(null, { status: 404 });
  const detail = announcedCourseContent[entry.course.anchorId];
  const curriculum = detail.curriculum!;
  const title = upcomingCourseName(entry.family, entry.course);
  const { sheet, download, bold, normal, navy, teal, body } = await createProgrammePdf(title, `Intégrale Academy   |   RNCP ${detail.rncp}   |   Puget-sur-Argens`, 2);
  const first = sheet('PROGRAMME DE FORMATION', 1);
  first.text('TITRE PROFESSIONNEL EN ALTERNANCE', 10, bold, teal);
  first.gap(5);
  first.text(title, 23, bold, navy);
  first.gap(5);
  first.text(`${detail.level}    |    À partir de septembre 2027    |    Présentiel à Puget-sur-Argens`, 10, bold, teal);
  first.gap(11);
  first.text(entry.course.description);
  for (const unit of curriculum.units) {
    first.gap(15);
    first.text(`${unit.number}  /  ${unit.title}`, 15, bold, navy);
    first.gap(3);
    for (const item of unit.items) { first.text('•  ' + item, 10.4, normal, body, 6); first.gap(3); }
    first.gap(2);
    first.text('En pratique', 10.3, bold, teal);
    first.text(unit.exercise);
    first.gap(3);
    first.text('Ce que le jury évalue', 10.3, bold, teal);
    first.text(unit.assessment);
  }
  const second = sheet('EXAMEN ET ADMISSION', 2);
  second.text('Passer l’examen', 23, bold, navy);
  second.text(`Durée totale pour le titre complet : ${curriculum.duration}`, 11.5, bold, teal);
  for (const [label, duration, task] of curriculum.exam) {
    second.gap(8);
    second.text(`${label}  ·  ${duration}`, 12, bold, navy);
    second.text(task);
  }
  second.gap(13);
  second.text('Votre alternance', 16, bold, navy);
  second.text(curriculum.company);
  second.gap(4);
  second.text('Les frais de scolarité sont pris en charge en contrat d’apprentissage. Contactez les admissions pour le nombre d’heures au centre de formation et le calendrier école/entreprise de votre promotion.');
  second.gap(11);
  second.text('Préparer votre candidature', 16, bold, navy);
  second.text('Vous pouvez déposer le dossier avant d’avoir trouvé une entreprise. Préparez votre pièce d’identité, une photo, votre carte Vitale, votre CV et votre lettre de motivation.');
  if (detail.mark === 'OVT') { second.gap(3); second.text(detail.admission.find(([label]) => label === 'Les démarches CNAPS')![1]); }
  second.gap(7);
  second.text(`${titleAdmissionsContact.name}   |   ${titleAdmissionsContact.phone}   |   ${titleAdmissionsContact.email}`, 9.5, bold, teal);
  second.text(`Référentiel : https://www.francecompetences.fr/recherche/rncp/${detail.rncp}/`, 9.5);
  return download(slug);
}
