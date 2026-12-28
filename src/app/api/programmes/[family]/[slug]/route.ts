import { titleAdmissionsContact } from '@/data/admissions';
import { announcedCourseContent } from '@/data/announced-course-content';
import { higherStudyGuide, higherStudyUnits } from '@/data/higher-study-programmes';
import { upcomingCourseName, upcomingCoursePages } from '@/data/upcoming-trainings';
import { createProgrammePdf } from '@/lib/programme-pdf';

export async function GET(request: Request, { params }: { params: Promise<{ family: string; slug: string }> }) {
  const { family, slug } = await params;
  if (family !== 'bachelors' && family !== 'masteres') return new Response(null, { status: 404 });
  const entry = upcomingCoursePages.find(entry => entry.path === `/${family}/${slug}`);
  if (!entry) return new Response(null, { status: 404 });
  if (entry.course.anchorId === 'bachelor-dms') return Response.redirect(new URL('/documents/brochure-bachelor-dms-2027.pdf', request.url), 307);
  const detail = announcedCourseContent[entry.course.anchorId];
  const guide = higherStudyGuide(entry.course.anchorId);
  if (!guide) return new Response(null, { status: 404 });
  const eirc = entry.course.anchorId === 'bachelor-eirc';
  const name = eirc ? `Projet ${upcomingCourseName(entry.family, entry.course)}` : `${entry.family.singular} ${upcomingCourseName(entry.family, entry.course)}`;
  const units = higherStudyUnits(detail, guide);
  const groups = eirc ? [units.slice(0, 2), units.slice(2, 4), units.slice(4)] : detail.project ? [units.slice(0, 2), units.slice(2)] : [units];
  const { sheet, download, bold, normal, navy, teal, body } = await createProgrammePdf(name, eirc ? 'Intégrale Academy   |   Projet EIRC   |   Titre non enregistré au RNCP' : `Intégrale Academy   |   ${detail.mark}   |   Rentrée prévue en septembre 2027`, groups.length + 1);
  groups.forEach((group, index) => {
    const page = sheet(eirc ? 'PROJET DE PROGRAMME' : 'PROGRAMME DE FORMATION', index + 1);
    page.text(`${detail.mark}   /   ${detail.level}`, 10, bold, teal);
    page.gap(5);
    page.text(index === 0 ? name : 'Suite du programme', 21, bold, navy);
    page.gap(6);
    if (index === 0) { page.text(entry.course.description); page.gap(5); }
    page.text(entry.course.certificationStatus ?? '', 10, bold, teal);
    for (const unit of group) {
      page.gap(12);
      page.text(`${unit.number}   /   ${unit.title}${eirc ? ' · ' + unit.duration : ''}`, 14, bold, navy);
      page.gap(3); page.text(unit.description ?? '');
      for (const item of unit.items) { page.text('•  ' + item, 10.1, normal, body, 6); }
      page.gap(3); page.text('En pratique', 10, bold, teal); page.text(unit.exercise);
      page.gap(3); page.text(eirc || detail.project ? 'Évaluation envisagée' : 'Exemple de livrable', 10, bold, teal);
      page.text(unit.delivery.replace(/^Livrable illustratif · /, ''));
    }
  });
  if (eirc) {
    const last = sheet('CONDITIONS ENVISAGÉES', groups.length + 1);
    last.text('Projet EIRC', 21, bold, navy);
    last.gap(8); last.text(entry.course.certificationStatus ?? '', 11, bold, teal);
    last.gap(8); last.text(guide.atSchool);
    for (const [label, text] of [...detail.admission, ...detail.exam.parts]) {
      last.gap(10); last.text(label, 12, bold, navy); last.gap(3); last.text(text);
    }
    last.gap(10); last.text(detail.exam.validation);
    last.gap(12); last.text(`Renseignements   |   ${titleAdmissionsContact.phone}   |   ${titleAdmissionsContact.email}`, 10, bold, teal);
    return download(slug);
  }
  const last = sheet('ALTERNANCE ET ADMISSION', groups.length + 1);
  last.text('Préparer votre parcours', 22, bold, navy);
  last.gap(10); last.text('Au centre de formation', 13, bold, teal); last.text(guide.atSchool);
  last.gap(8); last.text('En entreprise', 13, bold, teal); last.text(guide.inCompany);
  last.gap(8); last.text('Rentrée et financement', 13, bold, teal);
  last.text(`Rentrée envisagée en septembre 2027. ${detail.venue ?? 'Lieu à préciser'}. Les heures au centre de formation et le rythme en entreprise restent à confirmer. Les frais de scolarité sont pris en charge dans le cadre du contrat d’apprentissage.`);
  last.gap(10); last.text('Préparer sa candidature', 15, bold, navy);
  for (const [label, text] of detail.admission) { last.gap(5); last.text(label, 10.5, bold, teal); last.text(text); }
  last.gap(8); last.text('Le dépôt des candidatures ouvrira ultérieurement. Rassemblez ces éléments pour votre premier échange avec les admissions.');
  for (const item of guide.prepare) last.text('•  ' + item, 10.1, normal, body, 6);
  last.gap(9); last.text(`${titleAdmissionsContact.name}   |   ${titleAdmissionsContact.phone}   |   ${titleAdmissionsContact.email}`, 10, bold, teal);
  last.gap(5); last.text(detail.exam.validation, 9.5);
  return download(slug);
}
