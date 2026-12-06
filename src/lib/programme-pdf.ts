import { PDFDocument, StandardFonts, rgb, type PDFFont } from 'pdf-lib';

const navy = rgb(.075, .14, .22);
const teal = rgb(.10, .33, .39);
const gold = rgb(.92, .72, .29);
const body = rgb(.17, .22, .26);

export async function createProgrammePdf(title: string, footer: string, pages: number) {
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
    page.drawText(footer, { x: margin, y: 26, font: normal, size: 8.5, color: body });
    page.drawText(`${number} / ${pages}`, { x: width - margin - 17, y: 26, font: bold, size: 9, color: teal });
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
  async function download(slug: string) {
    const bytes = await pdf.save();
    return new Response(new Uint8Array(bytes), { headers: {
      'Content-Type': 'application/pdf',
      'Content-Disposition': `attachment; filename="programme-${slug}.pdf"`,
      'Cache-Control': 'public, max-age=300',
    } });
  }
  return { sheet, download, bold, normal, navy, teal, body };
}
