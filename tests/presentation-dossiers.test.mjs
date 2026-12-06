import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { PDFDocument } from 'pdf-lib';
import { existsSync, readFileSync } from 'node:fs';
import test from 'node:test';

const data = readFileSync('src/data/presentation-dossiers.ts', 'utf8');
const component = readFileSync('src/components/PresentationDossiersPage.tsx', 'utf8');
const gallery = readFileSync('src/components/DossierGallery.tsx', 'utf8');
const styles = readFileSync('src/components/PresentationDossiers.module.css', 'utf8');
const fcPage = readFileSync('src/app/dossiersfc/page.tsx', 'utf8');
const btsPage = readFileSync('src/app/dossiersbts/page.tsx', 'utf8');
const footer = readFileSync('src/components/ui.tsx', 'utf8');
const contactCta = readFileSync('src/components/GlobalContactCTA.tsx', 'utf8');

test('les deux routes utilisent la galerie de dossiers adaptée', () => {
  assert.match(component, /<DossierGallery dossiers=\{dossiers\}/);
  assert.match(fcPage, /variant="professional"/);
  assert.match(fcPage, /professionalPresentationDossiers/);
  assert.match(btsPage, /variant="bts"/);
  assert.match(btsPage, /btsPresentationDossiers/);
});

test('les six parcours professionnels et les sept BTS ouvrent les PDF publics 2027', () => {
  const [professional, bts] = data.split('export const btsPresentationDossiers');
  const files = [...professional.matchAll(/href: '(\/documents\/[^'#]+\.pdf)(?:#[^']+)?'/g)].map(match => match[1]);
  assert.equal(files.length, 6);
  assert.equal(new Set(files).size, 5);
  for (const file of files) assert.equal(readFileSync(`public${file}`, {encoding: 'latin1'}).slice(0,5), '%PDF-');
  assert.match(professional, /brochure-desp-2027\.pdf#page=20/);
  assert.match(bts, /btsHighlights.map/);
  for (const code of ['mos','mco','ndrc','ci','pi','cg','gpme']) {
    assert.ok(existsSync(`public/images/dossiers/bts-${code}-2027.webp`));
    assert.equal(readFileSync(`public/documents/bts/bts-${code}-2027.pdf`).subarray(0, 5).toString(), '%PDF-');
  }
  assert.ok(bts.includes('href: `/documents/bts/bts-${course.visual}-2027.pdf`'));
  assert.doesNotMatch(gallery, /BtsBrochureButton|Recevoir la brochure|sessionStorage/);
  assert.doesNotMatch(component, /recevez|par e-mail/i);
  for (const match of data.matchAll(/image: '(\/images\/[^']+)'/g)) assert.ok(existsSync(`public${match[1]}`));
});

test('la galerie est accessible, responsive et ouvre les documents dans un nouvel onglet', () => {
  assert.match(styles, /\.grid\s*\{[^}]*grid-template-columns: repeat\(2, minmax\(0, 1fr\)\)/);
  assert.match(styles, /@media \(max-width: 960px\)[\s\S]*?\.grid\s*\{ grid-template-columns: minmax\(0, 1fr\)/);
  assert.match(gallery, /target="_blank"/);
  assert.match(gallery, /rel="noopener noreferrer"/);
  assert.match(gallery, /<a [^>]*href=\{brochureSpreadHref\(href\)\} target="_blank"/);
  assert.match(gallery, /btsCode && <a [^>]*href=\{href\} download\b/);
  assert.match(gallery, /Consulter la brochure/);
  assert.match(gallery, /loading="lazy"/);
  assert.match(component, /<BtsQuestionsPanel/);
  assert.match(component, /<AdviserContactPanel audience="professional">/);
  assert.doesNotMatch(component, /Brochures pro|Consultez les brochures de nos BTS|Retrouvez les programmes, les prérequis et les financements/);
  assert.match(component, /!isBts && <Link[^>]+href="\/bts#formations-bts"/);
});

test('les boutons brochure ouvrent le formulaire CRM et les dossiers sont retirés du pied de page', () => {
  assert.doesNotMatch(footer, /\['Dossiers formations','\/dossiersfc'\]/);
  assert.doesNotMatch(footer, /\['Dossiers BTS','\/dossiersbts'\]/);
  const brochureCard = readFileSync('src/components/CourseBrochureCard.tsx', 'utf8');
  const catalogue = readFileSync('src/app/bts/page.tsx', 'utf8');
  assert.match(catalogue, /<BtsBrochureButton code=\{bts\.visual\}/);
  assert.match(brochureCard, /<BtsBrochureButton code=\{btsCode\}/);
  for (const entry of [component, catalogue, brochureCard]) {
    assert.doesNotMatch(entry, /href="(?:\/dossiersbts|\/documents\/(?:doubles-pages\/)?bts\/)/);
  }
  const contact = readFileSync('src/lib/contact-request.ts', 'utf8');
  assert.ok(contact.includes("INFORMATION_REQUEST_URL = 'https://assistance-alw9.onrender.com/demande-informations-formations'"));
  assert.match(brochureCard, /<a href=\{INFORMATION_REQUEST_URL\}/);
  for (const route of ['/dossiersbts', '/dossiersfc']) assert.ok(contactCta.includes(`'${route}'`));
});

test('les doubles pages réunissent les pages intérieures, avec les couvertures et les liens d’origine', async () => {
  execFileSync(process.execPath, ['--import', 'tsx', 'scripts/build-brochure-spreads.ts']);
  const files = [
    ...['mos', 'mco', 'ndrc', 'ci', 'pi', 'cg', 'gpme'].map(code => `bts/bts-${code}-2027.pdf`),
    ...['a3p', 'ssiap-1', 'aps', 'desp', 'vtc'].map(code => `brochure-${code}-2027.pdf`),
  ];
  for (const file of files) {
    const source = await PDFDocument.load(readFileSync(`public/documents/${file}`));
    const reading = await PDFDocument.load(readFileSync(`public/documents/doubles-pages/${file}`));
    const pages = source.getPages();
    const sheets = reading.getPages();
    assert.equal(sheets.length, pages.length / 2 + 1, file);
    for (const [index, sheet] of sheets.entries()) {
      const pair = index === 0 ? pages.slice(0, 1) : pages.slice(2 * index - 1, 2 * index + 1);
      const width = pair.reduce((total, page) => total + page.getCropBox().width, 0);
      assert.ok(Math.abs(sheet.getWidth() - width) < 0.01, file);
      assert.ok(Math.abs(sheet.getHeight() - pair[0].getCropBox().height) < 0.01, file);
      const links = pair.reduce((count, page) => count + (page.node.Annots()?.size() ?? 0), 0);
      assert.equal(sheet.node.Annots()?.size() ?? 0, links, file);
    }
  }
});
