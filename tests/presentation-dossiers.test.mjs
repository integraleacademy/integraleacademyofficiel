import assert from 'node:assert/strict';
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
  assert.match(gallery, /<a id=\{id\} data-dossier-card[\s\S]*?href=\{href\} target="_blank"/);
  assert.match(gallery, /Consulter la brochure/);
  assert.match(gallery, /loading="lazy"/);
  assert.match(component, /https:\/\/admissions\.integraleconnect\.com\//);
});

test('les boutons brochure ouvrent le formulaire CRM et les dossiers sont retirés du pied de page', () => {
  assert.doesNotMatch(footer, /\['Dossiers formations','\/dossiersfc'\]/);
  assert.doesNotMatch(footer, /\['Dossiers BTS','\/dossiersbts'\]/);
  const brochureCard = readFileSync('src/components/CourseBrochureCard.tsx', 'utf8');
  const contact = readFileSync('src/lib/contact-request.ts', 'utf8');
  assert.ok(contact.includes("INFORMATION_REQUEST_URL = 'https://assistance-alw9.onrender.com/demande-informations-formations'"));
  assert.match(brochureCard, /<a href=\{INFORMATION_REQUEST_URL\}/);
  assert.match(contactCta, /pathname === '\/dossiersbts'/);
});
