import { PDFArray, PDFDict, PDFDocument, PDFName, PDFObject } from 'pdf-lib';

const name = PDFName.of;

// A C2PA signature applies to the original bytes. Keep the other attachments,
// including training authorizations, in the reading edition.
export function removeSourceSignatures(doc: PDFDocument) {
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
