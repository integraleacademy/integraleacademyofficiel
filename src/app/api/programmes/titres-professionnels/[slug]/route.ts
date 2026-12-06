import { PDFDocument, StandardFonts, rgb, type PDFFont } from 'pdf-lib';
import { announcedCourseContent } from '@/data/announced-course-content';
import { upcomingCourseName, upcomingCoursePages, upcomingCourseSlug } from '@/data/upcoming-trainings';
import { titleAdmissionsContact } from '@/data/admissions';

const navy = rgb(.075, .14, .22);
const teal = rgb(.10, .33, .39);
const gold = rgb(.92, .72, .29);
const body = rgb(.17, .22, .26);

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const entry = upcomingCoursePages.find(({ family, course }) => family.id === 'titres-professionnels' && upcomingCourseSlug(course) === slug);
  if (!entry) return new Response(null, { status: 404 });
  const detail = announcedCourseContent[entry.course.anchorId];
  const curriculum = detail.curriculum!;
  const title = upcomingCourseName(entry.family, entry.course);
  const pdf = await PDFDocument.create();
  pdf.setTitle(`Programme – ${title}`);
  pdf.setAuthor('Intégrale Academy');
  pdf.setLanguage('fr-FR');
  const normal = await pdf.embedFont(StandardFonts.Helvetica);
  const bold = await pdf.embedFont(StandardFonts.HelveticaBold);
  const width = 595, height = 842, margin = 44;
  function sheet(section: string, number: number) {
    const page = pdf.addPage([width, height]);
    page.drawRectangle({ x: 0, y: height - 57, width, height: 57, color: navy });
    page.drawText('INTÉGRALE ACADEMY', { x: margin, y: height - 34, font: bold, size: 15, color: rgb(1,1,1) });
    page.drawText(section, { x: width - margin - bold.widthOfTextAtSize(section, 10), y: height - 32, font: bold, size: 10, color: gold });
    page.drawLine({ start: { x: margin, y: 42 }, end: { x: width - margin, y: 42 }, thickness: .7, color: teal });
    page.drawText(`Intégrale Academy   |   RNCP ${detail.rncp}   |   Puget-sur-Argens`, { x: margin, y: 26, font: normal, size: 8.5, color: body });
    page.drawText(`${number} / 2`, { x: width - margin - 17, y: 26, font: bold, size: 9, color: teal });
    let y = height - 86;
    return {
      gap(points: number) { y -= points; },
      text(value: string, size = 10.4, font: PDFFont = normal, color = body, indent = 0) {
        const words = value.replace(/[\u00a0\u202f]/g, ' ').split(/\s+/);
        let line = '';
        function renderLine() {
          page.drawText(line, { x: margin + indent, y, font, size, color });
          y -= size * 1.33;
        }
        for (const word of words) {
          const candidate = line ? line + ' ' + word : word;
          if (line && font.widthOfTextAtSize(candidate, size) > width - 2 * margin - indent) {
            renderLine();
            line = word;
          } else line = candidate;
        }
        if (line) renderLine();
      },
    };
  }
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
  const bytes = await pdf.save();
  return new Response(new Uint8Array(bytes), { headers: {
    'Content-Type': 'application/pdf',
    'Content-Disposition': `attachment; filename="programme-${slug}.pdf"`,
    'Cache-Control': 'public, max-age=300',
  } });
}
