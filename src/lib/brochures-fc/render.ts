import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import fontkit from '@pdf-lib/fontkit';
import { rgb, type PDFFont, type PDFPage } from 'pdf-lib';
import { formatSessionDate } from '@/lib/public-sessions';
import { calendarYears, formattedRow, monthList, type Code, type Row } from './calendar';
import { prepareLayout } from './template';

const ink = 0x10253d, navy = 0x08162f, white = 0xffffff, paper = 0xeff2f6;
const accent = { a3p: 0x117768, aps: 0x215d8e, 'ssiap-1': 0xb64249, 'ssiap-3': 0xb64249, desp: 0x875423, vtc: 0x705490 };
const tint = { a3p: 0xdff0ec, aps: 0xe1edf6, 'ssiap-1': 0xf7e9e9, 'ssiap-3': 0xf7e9e9, desp: 0xf3ebdf, vtc: 0xeeeaf5 };
const colour = (n: number) => rgb((n >> 16) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255);
const left = 42.5, width = 348.68;
const labels = {
  aps: 'APS', a3p: 'A3P', 'ssiap-1': 'SSIAP 1', 'ssiap-3': 'SSIAP 3', desp: 'DESP', vtc: 'VTC',
};
const captions = {
  aps: ['Les cours commencent à distance et se poursuivent au centre de formation.', 'La dernière colonne indique la date de l’examen.'],
  a3p: ['Les sessions ont lieu à Puget-sur-Argens. Prévoyez d’être disponible', 'jusqu’à la date de l’examen final.'],
  'ssiap-1': ['Choisissez votre date de début selon votre formule, avec ou sans SST.', 'La dernière colonne indique la date de l’examen SSIAP 1.'],
  'ssiap-3': ['Comptez 216 heures de cours au centre de formation de Puget-sur-Argens,', 'puis une journée pour l’examen.'],
  desp: ['Choisissez votre campus avant de réserver. Chaque session commence', 'à distance et se poursuit au centre de formation.'],
  vtc: ['Choisissez la date d’examen écrit avec votre conseiller formation Intégrale', 'Academy. La CMA doit recevoir votre dossier avant midi le jour de la clôture.'],
};
const notes = {
  aps: ['VOTRE CONVOCATION', 'Vérifiez les dates de cours à distance et au centre de formation.', 'Votre convocation précise l’heure d’arrivée.'],
  a3p: ['VOTRE CONVOCATION', 'La formation compte 328 heures en présentiel. La convocation précise', 'les horaires et les pièces à présenter le jour de l’examen.'],
  'ssiap-1': ['AVEC OU SANS SST ?', 'Si votre secourisme est à jour, retenez la date « SSIAP 1 seul ».', 'Un tiret indique que cette formule n’est pas proposée à cette date.'],
  'ssiap-3': ['PRÉPARER VOTRE VENUE', 'Le planning de la session précise les jours de cours. Votre', 'convocation indique le lieu, l’heure et les pièces à présenter au jury.'],
  desp: ['ET POUR LA VAE ?', 'Le parcours VAE suit un calendrier individuel. Le certificateur précise', 'la date et les modalités de votre jury.'],
  vtc: ['CALENDRIER PRÉVISIONNEL DE LA CMA', 'La CMA peut ajuster les dates. Votre convocation précise le lieu,', 'le jour et l’heure de passage de chaque épreuve.'],
};
const columns: Record<Code, [string, number][]> = {
  a3p: [['SESSION',78], ['DÉBUT',74], ['FIN DES COURS',88], ['EXAMEN',108]],
  aps: [['SESSION',72], ['À DISTANCE',91], ['AU CENTRE DE FORMATION',116], ['EXAMEN',69]],
  desp: [['CAMPUS',65], ['À DISTANCE',94], ['AU CENTRE DE FORMATION',118], ['EXAMEN',71]],
  'ssiap-1': [['SESSION',68], ['DÉBUT\nAvec SST',71], ['DÉBUT\nSSIAP 1 seul',72], ['FIN DES\ncours',68], ['EXAMEN\nSSIAP 1',69]],
  'ssiap-3': [['SESSION',75], ['DÉBUT',88], ['FIN DES COURS',87], ['EXAMEN',98]],
  vtc: [['SESSION',61], ['DÉPÔT ÉCRIT\navant 12 h',70], ['ÉCRIT\nà partir du',68], ['DÉPÔT PRATIQUE\navant 12 h',81], ['PRATIQUE\nà partir du',68]],
};

function box(page: PDFPage, x: number, top: number, w: number, h: number, fill: number, radius = 0) {
  const color = colour(fill);
  if (!radius) {
    page.drawRectangle({ x, y: page.getHeight() - top - h, width: w, height: h, color });
    return;
  }
  const r = radius;
  const path = ['M', r, 0, 'H', w-r, 'Q', w, 0, w, r, 'V', h-r, 'Q', w, h, w-r, h, 'H', r,
    'Q', 0, h, 0, h-r, 'V', r, 'Q', 0, 0, r, 0, 'Z'].join(' ');
  page.drawSvgPath(path, { x, y: page.getHeight() - top, color });
}

function line(page: PDFPage, text: string, x: number, baseline: number, font: PDFFont, size: number, fill: number, max: number) {
  const scaled = Math.min(size, max * size / font.widthOfTextAtSize(text, size));
  page.drawText(text, { x, y: page.getHeight() - baseline, size: scaled, font, color: colour(fill) });
}

type Fonts = { regular: PDFFont; bold: PDFFont };
function table(page: PDFPage, code: Code, rows: Row[], years: string, fonts: Fonts, more: boolean) {
  const { regular, bold } = fonts;
  const ss = code.startsWith('ssiap');
  const colored = ss || code === 'vtc';
  const theme = accent[code];
  // The text was removed in prepareLayout. Retain the original heading,
  // working link, footer and the whole facing page.
  box(page, 36, 171, 363, 354, paper);
  const copy = code === 'desp' && years !== '2027'
    ? ['Calendrier ' + years + ' · Choisissez votre campus avant de réserver.', 'Les cours commencent à distance puis se poursuivent au centre de formation.']
    : captions[code];
  copy.forEach((s, i) => line(page, s, left, 188 + 14 * i, regular, 11.25, ink, width));
  const top = 218, head = code === 'ssiap-1' || code === 'vtc' ? 39 : 32;
  const rowHeight = Math.min(code === 'ssiap-3' ? 75 : code === 'ssiap-1' ? 36 : 30, 180 / Math.max(1, rows.length));
  const cols = columns[code];
  box(page, left, top, width, head, navy, 4);
  let x = left;
  for (const [label, w] of cols) {
    const lines = label.split('\n');
    lines.forEach((s, i) => line(page, s, x+6, top + head/2 + 2.7 + (i-(lines.length-1)/2)*12,
      i ? bold : regular, i ? 8.7 : 7.9, i && ss ? 0xf6c0c3 : white, w-10));
    x += w;
  }
  let y = top + head;
  if (!rows.length) {
    box(page, left, y, width, 97, white, 3);
    line(page, 'Prochaines dates sur demande', left+13, y+34, bold, 14, theme, width-26);
    line(page, 'Consultez le planning en ligne ou appelez le 04 22 47 07 68', left+13, y+57, regular, 11, ink, width-26);
    line(page, 'pour connaître les prochaines disponibilités.', left+13, y+71, regular, 11, ink, width-26);
    y += 97;
  }
  rows.forEach((row, i) => {
    const cells = formattedRow(code, row, years);
    const gap = colored ? 2 : 0;
    box(page, left, y + gap, width, rowHeight - gap, i%2 ? tint[code] : white, colored ? 3 : 0);
    let pos = left;
    cells.forEach((cell, j) => {
      const w = cols[j][1];
      if (cell) {
        const strong = colored && (j === 0 || j === cells.length-1);
        const size = code === 'ssiap-3' ? 12.2 : colored ? 9.9 : 11.15;
        const span = j === 2 && !cells[1] ? cols[1][1] : 0;
        const lines = cell.split('\n');
        const pt = Math.min(size, (rowHeight-gap-2) / lines.length * 0.88);
        lines.forEach((s, k) => line(page, s, pos+6-span, y+(rowHeight+gap)/2 + pt*0.33 + (k-(lines.length-1)/2)*pt*1.07,
          strong ? bold : regular, pt, strong ? theme : ink, w+span-10));
      }
      pos += w;
    });
    y += rowHeight;
    if (!colored) box(page, left, y-0.6, width, 0.6, 0xc3d1db);
  });
  const noteY = Math.min(y+16, 458);
  const [heading, first, second] = notes[code];
  const dark = code === 'ssiap-1';
  box(page, left, noteY, width, 61, dark ? navy : tint[code], 5);
  line(page, more ? 'CALENDRIER · SUITE EN FIN DE BROCHURE' : heading, left+11, noteY+16, bold, 8.15, dark ? 0xf5c1c3 : theme, width-22);
  [first, second].forEach((s, i) => line(page, s, left+11, noteY+34+i*13.4, regular, 10.85, dark ? white : ink, width-22));
}

async function sourceSans(weight: number) {
  return readFile(join(process.cwd(), 'assets', 'brochures-fc', 'source-sans-3-latin-' + weight + '-normal.woff'));
}

export async function renderBrochure(code: Code, rows: Row[], today: string) {
  const years = calendarYears(rows);
  const doc = await prepareLayout(code, rows.length, years);
  doc.registerFontkit(fontkit);
  const [regular, bold] = await Promise.all([400, 700].map(async w => doc.embedFont(await sourceSans(w), { subset: true })));
  const date = formatSessionDate(today);
  const perPage = rows.some(r => r.site.length > 1) ? 7 : 9;
  table(doc.getPage(3), code, rows.slice(0, perPage), years, { regular, bold }, rows.length > perPage);
  const back = doc.getPage(6);
  if (code !== 'desp' && code !== 'vtc') line(back, monthList(rows), 517.88, 524, regular, 9.1, 0xc9d9e7, 279);
  line(back, 'Édition 2027 · Calendrier mis à jour le ' + date, 447.88, 578, regular, 8, 0xc9d9e7, 320);
  // Keep the original internal page links stable, and never truncate additions.
  for (let index = perPage; index < rows.length; index += perPage) {
    const page = doc.addPage([419.53, 595.28]);
    box(page, 0, 0, 419.53, 595.28, paper);
    box(page, 0, 0, 419.53, 8, accent[code]);
    line(page, 'INTÉGRALE ACADEMY   /   ' + labels[code], left, 55, bold, 11, accent[code], width);
    line(page, 'Calendrier ' + years, left, 118, bold, 27, ink, width);
    line(page, 'Suite des dates · ' + (index/perPage+1) + ' / ' + Math.ceil(rows.length/perPage), left, 148, regular, 16, accent[code], width);
    table(page, code, rows.slice(index, index+perPage), years, { regular, bold }, index+perPage < rows.length);
    line(page, 'INTÉGRALE ACADEMY · ' + date, left, 570, regular, 8, ink, width);
  }
  doc.setModificationDate(new Date(today+'T00:00:00Z'));
  return doc.save();
}
