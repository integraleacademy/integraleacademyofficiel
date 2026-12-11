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
  const delivery = curriculum.blendedDelivery;
  const bodySize = delivery ? 11.6 : 10.4;
  const pageCount = Math.ceil(curriculum.units.length / 2) + 1;
  const { sheet, download, bold, normal, navy, teal, body } = await createProgrammePdf(title, `Intégrale Academy   |   RNCP ${detail.rncp}   |   Puget-sur-Argens`, pageCount);
  let program = sheet('PROGRAMME DE FORMATION', 1);
  program.text(delivery ? 'TITRE PROFESSIONNEL · APPRENTISSAGE OU FORMATION CONTINUE' : 'TITRE PROFESSIONNEL EN ALTERNANCE', 10, bold, teal);
  program.gap(delivery ? 14 : 5);
  program.text(title, 23, bold, navy);
  program.gap(5);
  program.text(delivery ? `${detail.level}    |    Septembre 2027    |    Puget-sur-Argens et à distance` : `${detail.level}    |    À partir de septembre 2027    |    Présentiel à Puget-sur-Argens`, 10, bold, teal);
  program.gap(11);
  program.text(entry.course.description, bodySize);
  for (const [index, unit] of curriculum.units.entries()) {
    if (index > 0 && index % 2 === 0) {
      program = sheet('PROGRAMME DE FORMATION', index / 2 + 1);
      program.text(title, 19, bold, navy);
      program.gap(5);
      program.text(curriculum.heading, 12, bold, teal);
    }
    program.gap(delivery ? 27 : 15);
    program.text(`${unit.number}  /  ${unit.title}`, 15, bold, navy);
    program.gap(delivery ? 9 : 3);
    for (const item of unit.items) { program.text('•  ' + item, bodySize, normal, body, 6); program.gap(delivery ? 5 : 3); }
    program.gap(delivery ? 7 : 2);
    program.text('En pratique', bodySize, bold, teal);
    program.text(unit.exercise, bodySize);
    program.gap(delivery ? 10 : 3);
    program.text('Ce que le jury évalue', bodySize, bold, teal);
    program.text(unit.assessment, bodySize);
  }
  const exam = sheet('EXAMEN ET ADMISSION', pageCount);
  exam.text('Passer l’examen', 23, bold, navy);
  exam.text(`Durée totale pour le titre complet · ${curriculum.duration}`, 11.5, bold, teal);
  for (const [label, duration, task] of curriculum.exam) {
    exam.gap(delivery ? 15 : 8);
    exam.text(`${label}  ·  ${duration}`, 12, bold, navy);
    exam.text(task, bodySize);
  }
  exam.gap(13);
  exam.text(delivery ? 'Votre rentrée de septembre 2027' : 'Votre alternance', 16, bold, navy);
  if (delivery) { exam.text(delivery.format, bodySize); exam.gap(6); }
  exam.text(curriculum.company, bodySize);
  exam.gap(4);
  exam.text(delivery?.calendar ?? 'Les frais de scolarité sont pris en charge en contrat d’apprentissage. Contactez les admissions pour le nombre d’heures au centre de formation et le calendrier école/entreprise de votre promotion.', bodySize);
  exam.gap(11);
  exam.text('Préparer votre candidature', 16, bold, navy);
  if (delivery) {
    exam.text(curriculum.profile, bodySize);
    exam.gap(5);
    exam.text('Pour septembre 2027, déposez votre candidature en alternance sur admissions.integraleconnect.com en choisissant le titre Formateur professionnel d’adultes (FPA).', bodySize);
  }
  exam.text('Vous pouvez déposer le dossier avant d’avoir trouvé une entreprise. Préparez votre pièce d’identité, une photo, votre carte Vitale, votre CV et votre lettre de motivation.', bodySize);
  if (detail.mark === 'OVT') { exam.gap(3); exam.text(detail.admission.find(([label]) => label === 'Les démarches CNAPS')![1]); }
  exam.gap(7);
  exam.text(`${titleAdmissionsContact.name}   |   ${titleAdmissionsContact.phone}   |   ${titleAdmissionsContact.email}`, 9.5, bold, teal);
  exam.text(`Référentiel : https://www.francecompetences.fr/recherche/rncp/${detail.rncp}/`, 9.5);
  return download(slug);
}
