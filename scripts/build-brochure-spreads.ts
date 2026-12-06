import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { PDFArray, PDFContext, PDFDict, PDFDocument, PDFHexString, PDFName, PDFNumber, PDFObject, PDFPage, PDFRef, PDFStream } from 'pdf-lib';
import { brochureSpreadHref, btsPresentationDossiers, professionalPresentationDossiers, type PresentationDossier } from '../src/data/presentation-dossiers';

const name = PDFName.of;
type Placement = { sheet: PDFRef; form: PDFRef };

// Keep links clickable in their new positions, including on pages with print bleed.
function moveAnnotations(page: PDFPage, sheet: PDFPage, dx: number, dy: number) {
  for (const ref of page.node.Annots()?.asArray() ?? []) {
    const annotation = page.doc.context.lookup(ref, PDFDict);
    for (const key of ['Rect', 'QuadPoints']) {
      const coords = annotation.lookupMaybe(name(key), PDFArray);
      if (!coords) continue;
      for (let i = 0; i < coords.size(); i++) {
        coords.set(i, PDFNumber.of(coords.lookup(i, PDFNumber).asNumber() + (i % 2 ? dy : dx)));
      }
    }
    annotation.set(name('P'), sheet.ref);
    sheet.node.normalizedEntries().Annots.push(ref);
  }
}

// Tagged text now belongs to a Form XObject on the sheet. Preserve its reading order
// and distinguish MCIDs on the left and right, which both start at zero.
function moveTaggedContent(dict: PDFDict, placement: Placement, context: PDFContext) {
  if (dict.get(name('Type')) === name('MCR') && !dict.has(name('Stm'))) dict.set(name('Stm'), placement.form);
  if (dict.get(name('Type')) !== name('StructElem')) return;
  const markedContent = (mcid: PDFNumber) => context.obj({
    Type: 'MCR', MCID: mcid, Pg: placement.sheet, Stm: placement.form,
  });
  const kids = dict.lookup(name('K'));
  if (kids instanceof PDFNumber) dict.set(name('K'), markedContent(kids));
  if (kids instanceof PDFArray) {
    for (let i = 0; i < kids.size(); i++) {
      const kid = kids.get(i);
      if (kid instanceof PDFNumber) kids.set(i, markedContent(kid));
    }
  }
}

// Follow the reachable object graph so bookmarks, link destinations and tagged
// structure reference the new sheets, and unused source pages are not serialized.
function retargetPages(context: PDFContext, placements: Map<PDFObject, Placement>) {
  const reachable = new Set<PDFRef>();
  function visit(value: PDFObject): PDFObject {
    if (value instanceof PDFRef) {
      const ref = placements.get(value)?.sheet ?? value;
      if (!reachable.has(ref)) {
        reachable.add(ref);
        const object = context.lookup(ref);
        if (object) visit(object);
      }
      return ref;
    }
    if (value instanceof PDFStream) visit(value.dict);
    if (value instanceof PDFDict) {
      const source = value.get(name('Pg'));
      const placement = source && placements.get(source);
      if (placement) moveTaggedContent(value, placement, context);
      for (const [key, child] of value.entries()) value.set(key, visit(child));
    }
    if (value instanceof PDFArray) {
      for (let i = 0; i < value.size(); i++) value.set(i, visit(value.get(i)));
    }
    return value;
  }
  for (const root of Object.values(context.trailerInfo)) if (root) visit(root);
  for (const [ref] of context.enumerateIndirectObjects()) if (!reachable.has(ref)) context.delete(ref);
}

// A C2PA signature applies to the original bytes. Keep the other attachments,
// including training authorizations, in the reading edition.
function removeSourceSignatures(doc: PDFDocument) {
  const isManifest = (ref: PDFObject) => doc.context.lookup(ref, PDFDict).get(name('AFRelationship')) === name('C2PA_Manifest');
  const files = doc.catalog.lookupMaybe(name('AF'), PDFArray);
  if (files) for (let i = files.size() - 1; i >= 0; i--) if (isManifest(files.get(i))) files.remove(i);
  const names = doc.catalog.lookupMaybe(name('Names'), PDFDict)?.lookupMaybe(name('EmbeddedFiles'), PDFDict)?.lookupMaybe(name('Names'), PDFArray);
  if (names) for (let i = names.size() - 2; i >= 0; i -= 2) {
    if (isManifest(names.get(i + 1))) {
      names.remove(i + 1);
      names.remove(i);
    }
  }
}

async function makeSpreads(bytes: Uint8Array) {
  const doc = await PDFDocument.load(bytes, { updateMetadata: false });
  const pages = doc.getPages();
  const [cover, ...interior] = pages.map(page => page.getCropBox());
  // The supplied professional PDFs already have a single cover followed by full spreads.
  // Preserve the original file, including its links and attachments.
  if (interior.length > 0 && interior.every(({ width, height }) =>
    Math.abs(width - cover.width * 2) < 1 && Math.abs(height - cover.height) < 1
  )) return bytes;

  const placements = new Map<PDFObject, Placement>();
  const labels = doc.context.obj([]);
  for (let index = 0; index < pages.length;) {
    const group = pages.slice(index, index + (index === 0 ? 1 : 2));
    const boxes = group.map(page => page.getCropBox());
    const height = Math.max(...boxes.map(box => box.height));
    const sheet = doc.addPage([boxes.reduce((width, box) => width + box.width, 0), height]);
    const label = group.length === 1 ? String(index + 1) : `${index + 1}–${index + 2}`;
    labels.push(PDFNumber.of(labels.size() / 2));
    labels.push(doc.context.obj({ P: PDFHexString.fromText(label) }));
    let left = 0;
    for (const [side, page] of group.entries()) {
      const { x, y, width, height: pageHeight } = boxes[side];
      const bottom = height - pageHeight;
      const form = await doc.embedPage(page, { left: x, bottom: y, right: x + width, top: y + pageHeight });
      await form.embed();
      sheet.drawPage(form, { x: left, y: bottom });
      const parent = page.node.get(name('StructParents'));
      if (parent) doc.context.lookup(form.ref, PDFStream).dict.set(name('StructParents'), parent);
      moveAnnotations(page, sheet, left - x, bottom - y);
      placements.set(page.ref, { sheet: sheet.ref, form: form.ref });
      left += width;
    }
    index += group.length;
  }
  for (let i = pages.length - 1; i >= 0; i--) doc.removePage(i);
  doc.catalog.set(name('PageLayout'), name('OneColumn'));
  doc.catalog.set(name('PageMode'), name('UseNone'));
  doc.catalog.set(name('PageLabels'), doc.context.obj({ Nums: labels }));
  removeSourceSignatures(doc);
  await doc.flush();
  retargetPages(doc.context, placements);
  return doc.save();
}

async function build() {
  const dossiers: PresentationDossier[] = [...btsPresentationDossiers, ...professionalPresentationDossiers];
  const written = new Set<string>();
  for (const { href } of dossiers) {
    const source = join('public', href.split('#')[0]);
    if (written.has(source)) continue;
    const target = join('public', brochureSpreadHref(href).split('#')[0]);
    const pdf = await makeSpreads(await readFile(source));
    await mkdir(dirname(target), { recursive: true });
    await writeFile(target, pdf);
    written.add(source);
  }
  console.log(`${written.size} brochures disponibles en doubles pages.`);
}

build().catch(error => { console.error(error); process.exitCode = 1; });
