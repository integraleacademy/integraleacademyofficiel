import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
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

const professionalFiles = ['a3p', 'aps', 'ssiap-1', 'ssiap-3', 'desp', 'vtc']
  .map(code => `brochure-${code}-2027.pdf`);

const originalBts2027 = {
  mos: 'e32e06f2ee350270ada4dfcfdab8f2afa74fa4b5e81d29cce4c2f4572f3a8c95',
  mco: '86bdb677fabab1f8f9f094dbce6849718d6ccd70e750c59482d2a5dba60b76ce',
  ndrc: '42bb35b1db6c723194589ac9ebfc6804eea0cd54bb5829912147622fee2b6bb4',
  ci: '30d1ff0f67948489d54acbf1f823b12f8966d0934f7ce2211a67badaa83fef89',
  pi: 'c8880d461d77549a3daafe92337d81a38875f253b07cde63ddd4b09f1ced22be',
  cg: '7f49bb61b98699eb601d86aa5c213e4301db3eea12b76fb7533a3c01e5a242c6',
  gpme: 'e6d7f9c83db7908285c8fe0a13d433c2fa7add5ef5e795e087ad01ee084c58cf',
};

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
  assert.deepEqual(files.sort(), professionalFiles.map(file => `/documents/${file}`).sort());
  for (const file of files) assert.equal(readFileSync(`public${file}`, {encoding: 'latin1'}).slice(0,5), '%PDF-');
  assert.match(professional, /id: 'desp-initial', alternateId: 'desp-vae', label: 'DESP · Formation initiale et VAE'/);
  assert.match(gallery, /<h3 id=\{dossier\.alternateId\}/);
  assert.match(bts, /btsHighlights.map/);
  for (const [code, hash] of Object.entries(originalBts2027)) {
    assert.ok(existsSync(`public/images/dossiers/bts-${code}-2027.webp`));
    const pdf = readFileSync(`public/documents/originaux/bts/bts-${code}-2027.pdf`);
    assert.equal(createHash('sha256').update(pdf).digest('hex'), hash, code);
  }
  assert.ok(bts.includes('href: `/documents/originaux/bts/bts-${course.visual}-2027.pdf`'));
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
  assert.ok(contact.includes("INFORMATION_REQUEST_URL = '/demande-informations-formations'"));
  assert.match(brochureCard, /requestHref = INFORMATION_REQUEST_URL/);
  assert.match(brochureCard, /<a href=\{requestHref\} target="_blank" rel="noopener noreferrer"/);
  for (const [page, code] of [['A3pReferencePage', 'a3p-apr'], ['ApsReferencePage', 'aps']]) {
    const source = readFileSync('src/components/' + page + '.tsx', 'utf8');
    assert.ok(source.includes('<CourseBrochureCard course="' + code + '" requestHref={'));
  }
  for (const route of ['/dossiersbts', '/dossiersfc']) assert.ok(contactCta.includes(`'${route}'`));
});

test('les doubles pages réunissent les pages intérieures, avec les couvertures et les liens d’origine', async () => {
  execFileSync(process.execPath, ['--import', 'tsx', 'scripts/build-brochure-spreads.ts']);
  for (const file of professionalFiles) {
    const source = readFileSync(`public/documents/${file}`);
    const reading = readFileSync(`public/documents/doubles-pages/${file}`);
    assert.ok(reading.equals(source), `La brochure en doubles pages doit rester identique au PDF fourni : ${file}`);
  }
  for (const code of Object.keys(originalBts2027)) {
    const file = `bts/bts-${code}-2027.pdf`;
    const source = await PDFDocument.load(readFileSync(`public/documents/originaux/${file}`));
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
