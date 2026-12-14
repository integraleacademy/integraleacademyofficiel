import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import {
  decodePDFRawStream, PDFArray, PDFDict, PDFDocument, PDFHexString, PDFName,
  PDFRawStream, PDFRef, PDFString,
} from 'pdf-lib';
import { removeSourceSignatures } from '@/lib/pdf-edition';
import { SITE_ORIGIN } from '@/lib/site-urls';
import type { Code } from './calendar';

const name = PDFName.of;

// The six original 2027 layouts use separate left and right content streams.
// Rewrite only the specified half. Keep the existing object reference so all
// other page resources, bookmarks, embedded authorisations and links survive.
function edit(doc: PDFDocument, page: number, side: 0 | 1, transform: (s: string) => string) {
  const node = doc.getPage(page).node;
  const contents = node.Contents();
  const ref = contents instanceof PDFArray ? contents.get(side) : node.get(name('Contents'));
  if (!(ref instanceof PDFRef)) throw new Error('Unsupported brochure layout');
  const stream = doc.context.lookup(ref);
  if (!(stream instanceof PDFRawStream)) throw new Error("Missing FC content stream");
  const original = Buffer.from(decodePDFRawStream(stream).decode()).toString('latin1');
  const modified = transform(original);
  if (modified !== original) doc.context.assign(ref, doc.context.flateStream(Buffer.from(modified, 'latin1')));
}

// Static layouts use one text matrix per BT/ET block. Clear the old glyphs
// from the stream, including the dated side notes, not just from view.
// The calendar body uses y=84..420 in the two layouts (with / without bleed).
function clearCalendar(input: string) {
  let cleared = 0;
  const output = input.replace(/^BT\s*$[\s\S]*?^ET\s*$/gm, block => {
    const matrix = /([\d.]+) ([\d.]+) Tm/.exec(block);
    if (!matrix || !block.includes(' Tj')) return block;
    const y = Number(matrix[2]);
    if (y < 82 || y > 421) return block;
    cleared++;
    return block.replace(/^\(.*\) Tj$/gm, '() Tj');
  });
  if (cleared < 12) throw new Error('Unrecognised calendar region');
  return output;
}

function updateLinks(doc: PDFDocument, count: number, years: string) {
  for (const [, object] of doc.context.enumerateIndirectObjects()) {
    if (!(object instanceof PDFDict)) continue;
    for (const field of ['Alt', 'Contents']) {
      const value = object.get(name(field));
      if (!(value instanceof PDFString || value instanceof PDFHexString)) continue;
      const before = value.decodeText();
      const after = before.replace(/^\d+ dates?\b/, count + (count <= 1 ? ' date' : ' dates'))
        .replace(/(calendrier|dates|rentrée en|écrit en) 2027/i, '$1 ' + years);
      if (before !== after) object.set(name(field), PDFHexString.fromText(after));
    }
    if (object.get(name('Subtype')) !== name('Link')) continue;
    const action = object.lookupMaybe(name('A'), PDFDict);
    if (!action) continue;
    const uri = action.get(name('URI'));
    if (!(uri instanceof PDFString || uri instanceof PDFHexString)) continue;
    const url = uri.decodeText();
    if (!url.startsWith('https://integraleacademyofficiel-1.onrender.com/') ||
        !(url.includes('/planning?') || url.endsWith('#dates-tarifs'))) continue;
    const canonical = url.replace('https://integraleacademyofficiel-1.onrender.com', SITE_ORIGIN)
      .replace('/planning?formation=a3p-apr#sessions', '/planning?formation=a3p&dates=toutes#sessions');
    action.set(name('URI'), PDFString.of(canonical));
  }
}

export async function prepareLayout(code: Code, count: number, years: string) {
  const bytes = await readFile(join(process.cwd(), 'public', 'documents', 'brochure-' + code + '-2027.pdf'));
  const doc = await PDFDocument.load(bytes, { updateMetadata: false });
  if (doc.getPageCount() !== 7) throw new Error('Unexpected FC template');
  const hasMonths = code !== 'vtc' && code !== 'desp';
  const tally = (s: string) => s.replace(/\(\d+ (session|date)s\) Tj/g, (_, word) =>
    '(' + count + ' ' + word + (count <= 1 ? '' : 's') + ') Tj')
    .replace(/en 2027\) Tj/g, 'en ' + years + ') Tj');
  if (hasMonths) edit(doc, 0, 0, tally);
  if (code !== 'desp' && code !== 'a3p') edit(doc, 1, 0, tally);
  edit(doc, 3, 0, content => clearCalendar(content)
    .replace('(Les six dates d', '(Les dates d')
    .replace('(CALENDRIER 2027)', '(CALENDRIER ' + years + ')')
    .replace(/en 2027\) Tj/g, 'en ' + years + ') Tj'));
  edit(doc, 6, 1, content => content.replace(/^BT\s*$[\s\S]*?^ET\s*$/gm, block =>
    (block.includes('Mise ') || (hasMonths && /98\.35 71\.27\d* Tm/.test(block)))
      ? block.replace(/^\(.*\) Tj$/gm, '() Tj') : block));
  updateLinks(doc, count, years);
  removeSourceSignatures(doc);
  return doc;
}
