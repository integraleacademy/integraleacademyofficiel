import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import postcss from 'postcss';

const globals = readFileSync('src/app/globals.css', 'utf8');
const layout = readFileSync('src/app/layout.tsx', 'utf8');
const mobileCta = readFileSync('src/components/GlobalMobileCTA.tsx', 'utf8');
const header = readFileSync('src/components/ui.tsx', 'utf8');
const mobileMenu = readFileSync('src/components/MobileHeaderMenu.tsx', 'utf8');
const popup = readFileSync('src/components/ProjectTrainingPopup.tsx', 'utf8');
const rating = readFileSync('src/components/GoogleRatingBadge.tsx', 'utf8');
const assistant = readFileSync('src/components/OrientationAssistant.tsx', 'utf8');
const contactCta = readFileSync('src/components/GlobalContactCTA.tsx', 'utf8');
const homeCss = readFileSync('src/app/home.module.css', 'utf8');
const vtcCss = readFileSync('src/app/vtc/vtc.module.css', 'utf8');

// Chercher les propriétés sur le bon sélecteur, sans imposer l’ordre des déclarations.
function rule(css, selector, media = '') {
  const values = {};
  postcss.parse(css).walkRules(block => {
    if (!block.selectors.includes(selector)) return;
    if ((block.parent.name === 'media' ? block.parent.params : '') !== media) return;
    block.walkDecls(declaration => { values[declaration.prop] = declaration.value; });
  });
  return values;
}

test('les conteneurs mobiles utilisent toute la largeur utile sans débordement horizontal', () => {
  assert.equal(rule(globals, 'body')['overflow-x'], 'clip');
  const root = rule(globals, ':root');
  assert.match(root['--site-content-width'], /min\(100%,.*-\s*2\s*\*\s*var\(--site-gutter\)/);
  assert.match(rule(globals, ':root', '(max-width: 900px)')['--site-gutter'], /^clamp\(20px,\s*4vw,\s*40px\)$/);
  for (const selector of ['.page-container', '.content-container', '.section-inner']) {
    const container = rule(globals, selector);
    assert.equal(container.width, 'var(--site-content-width)', selector);
    for (const prop of ['padding-left', 'padding-right', 'min-width']) assert.equal(container[prop], '0', selector);
  }
});

test('une seule barre mobile est affichée selon le gabarit de page', () => {
  assert.match(layout, /<GlobalMobileCTA\/>/);
  assert.doesNotMatch(layout, /StickyMobileCTA/);
  assert.match(mobileCta, /normalizedPath === '\/planning'/);
  assert.match(mobileCta, /'\/vtc'/);
  assert.match(mobileCta, /isBtsCoursePath\(normalizedPath\)/);
  for (const slug of ['aps', 'ssiap-1', 'sst', 'a3p-apr', 'recyclage-remise-a-niveau-ssiap']) {
    assert.match(mobileCta, new RegExp(`/formations-securite/${slug}`));
  }
  assert.match(mobileCta, /env\(safe-area-inset-bottom\)/);
});

test('les barres propres aux pages respectent aussi la zone sûre des téléphones', () => {
  const dedicatedPages = [
    'ApsReferencePage.tsx',
    'SsiapInitialSections.tsx',
    'SstReferencePage.tsx',
    'A3pReferencePage.tsx',
  ];

  for (const filename of dedicatedPages) {
    const source = readFileSync(`src/components/${filename}`, 'utf8');
    assert.match(source, /<TrainingReferenceMobileBar /, filename);
  }
  const ssiapPage = readFileSync('src/components/SsiapReferencePage.tsx', 'utf8');
  const referenceStyles = readFileSync('src/components/TrainingReferenceLayout.module.css', 'utf8');
  assert.match(ssiapPage, /<SsiapInitialContact /);
  assert.match(referenceStyles, /\.mobileBar \{[^}]*env\(safe-area-inset-bottom\)/);

  const btsPage = readFileSync('src/components/BtsReferencePage.tsx', 'utf8');
  const admissions = readFileSync('src/components/AcademicAdmissionsSection.tsx', 'utf8');
  const btsStyles = readFileSync('src/components/BtsMosExperience.module.css', 'utf8');
  assert.match(btsPage, /<AcademicAdmissionMobileActions /);
  assert.match(admissions, /data-fixed-actions="course" className=\{styles.mobileActions\}/);
  assert.match(btsStyles, /\.mobileActions \{[^}]*env\(safe-area-inset-bottom\)/);

  const planning = readFileSync('src/app/planning/PlanningClient.tsx', 'utf8');
  assert.match(planning, /bottom-\[calc\(\.75rem\+env\(safe-area-inset-bottom\)\)\]/);
});

test('le header et son menu restent compacts et lisibles sur téléphone', () => {
  const root = rule(globals, ':root');
  assert.equal(root['--site-header-logo-height'], '44px');
  assert.ok(root['--site-header-height'].includes('var(--site-header-logo-height)'));
  assert.ok(header.includes('h-[var(--site-header-logo-height)]'));
  assert.ok(header.includes('w-[calc(var(--site-header-logo-height)*1.05)]'));
  assert.match(header, /text-\[11px\]/);
  assert.match(mobileMenu, /text-academy-ink/);
  assert.ok(mobileMenu.includes('max-h-[calc(100dvh-var(--site-header-height)-1.5rem)]'));
  assert.match(mobileMenu, /overflow-y-auto/);
  assert.match(mobileMenu, /aria-expanded=\{isOpen\}/);
  assert.match(mobileMenu, /min-h-11/);
  assert.match(mobileMenu, /overscroll-contain/);
});

test('les éléments flottants ne se recouvrent plus et restent dans le viewport', () => {
  assert.doesNotMatch(popup, /calc\(100%-2rem\)/);
  assert.match(popup, /inset-x-3/);
  assert.match(popup, /max-h-\[calc\(100dvh-7rem\)\]/);
  assert.match(rating, /group hidden[^"]*lg:fixed lg:flex/);
  const home = readFileSync('src/app/page.tsx', 'utf8');
  assert.ok(home.indexOf('<CompactGoogleRating href="#avis-google"') > home.indexOf('<h1 '));
  assert.ok(home.indexOf('<CompactGoogleRating href="#avis-google"') < home.indexOf('<HomeHeroIllustrations />'));
  assert.match(rating, /getElementById\('avis-google'\)/);
  assert.doesNotMatch(rating, /group fixed/);
  assert.match(assistant, /lg:bottom-24 lg:right-6/);
});

test('les composants denses se réorganisent pour les petites largeurs', () => {
  const panel = readFileSync('src/components/OrientationAssistant.module.css', 'utf8');
  const contact = readFileSync('src/components/GlobalContactCTA.module.css', 'utf8');
  assert.ok(assistant.includes('styles.formationList'));
  assert.match(rule(panel, '.formationList')['grid-template-columns'], /^repeat\(2,/);
  assert.match(rule(panel, '.formationList', '(max-width: 700px)')['grid-template-columns'], /^minmax\(0,\s*1fr\)$/);
  assert.equal(rule(panel, '.actions', '(max-width: 700px)')['flex-direction'], 'column');
  assert.equal(rule(panel, '.session', '(max-width: 380px)')['grid-template-columns'], '1fr');
  for (const label of ['shortLabel', 'longLabel']) assert.ok(contactCta.includes('styles.' + label));
  assert.equal(rule(contact, '.primaryButton .shortLabel', '(max-width: 640px)').display, 'inline');
  assert.equal(rule(contact, '.primaryButton .longLabel', '(max-width: 640px)').display, 'none');
  assert.equal(rule(contact, '.primaryButton .shortLabel', '(min-width: 641px)').display, 'none');
  assert.match(homeCss, /font-size:clamp\(2\.35rem,12vw,47px\)/);
  assert.match(homeCss, /@media\(max-width:420px\)\{\.heroActions\{grid-template-columns:1fr\}/);
  assert.match(vtcCss, /font-size:clamp\(2\.45rem,12vw,47px\)/);
});
