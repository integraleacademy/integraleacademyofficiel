import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

const navigation = read('src/components/TrainingSectionNavigation.tsx');
const navigationStyles = read('src/components/TrainingSectionNavigation.module.css');
const responsive = read('src/components/ResponsiveSectionLinks.tsx');
const responsiveStyles = read('src/components/ResponsiveSectionLinks.module.css');
const btsPage = read('src/components/BtsReferencePage.tsx');

const pages = {
  a3p: read('src/components/A3pReferencePage.tsx'),
  vtc: read('src/app/vtc/page.tsx'),
  despInitial: read('src/app/formations-securite/desp-initial/page.tsx'),
  despVae: read('src/app/formations-securite/desp-vae/page.tsx'),
};

test('le nouveau sommaire reprend le comportement lisible et fixe de la page APS', () => {
  assert.match(navigation, /^'use client';/);
  assert.match(navigation, /IntersectionObserver/);
  assert.match(navigation, /const navStyle = window\.getComputedStyle\(nav\)/);
  assert.match(navigation, /parseFloat\(navStyle\.top\)/);
  assert.match(navigation, /navStyle\.position !== 'sticky'/);
  assert.match(navigationStyles, /max-height: 480px[\s\S]*?\.courseNav \{\s*position: relative/);
  assert.match(navigation, /nav\.offsetHeight \+ 20/);
  assert.match(navigation, /section\.style\.scrollMarginTop = scrollMarginTop/);
  assert.match(navigation, /new ResizeObserver/);
  assert.match(navigation, /alignInitialHash/);
  assert.match(navigation, /activeHref=\{activeHref\} onNavigate=\{setActiveHref\}/);
  assert.match(responsive, /aria-current=\{active \? 'location' : undefined\}/);
  assert.doesNotMatch(navigation, /index|padStart\(2/);
  assert.match(navigationStyles, /\.courseNav\s*\{[^}]*position:\s*sticky;[^}]*top:\s*55px;/s);
  assert.match(navigation, /<ResponsiveSectionLinks items=\{items\} allLinks/);
  assert.match(navigation, /<ResponsiveSectionLinks /);
  assert.doesNotMatch(navigation, /offsetLeft|scroller\.scrollTo/);
  assert.match(responsive, /shortcuts = allLinks \? items : items\.filter\(item => shortcutHrefs\.includes\(item\.href\)\)\.slice\(0, 3\)/);
  assert.match(responsive, /items\.map\(item => link\(item, true\)\)/);
  assert.match(responsiveStyles, /\.shortcuts\s*\{[^}]*white-space:\s*nowrap;/);
  assert.match(responsiveStyles, /\.panel\s*\{[^}]*position:\s*absolute;/);
  assert.match(responsive, /<details\b[\s\S]*<summary\b[^>]*data-section-toggle[\s\S]*data-section-panel[\s\S]*<\/details>/);
  assert.match(responsive, /event.key === 'Escape'/);
  assert.doesNotMatch(navigationStyles, /grid-row:\s*2/);
  assert.match(responsiveStyles, /@media \(max-width: 800px\)[\s\S]*\.shortcuts, \.desktopLabel\s*\{\s*display:\s*none/);
  assert.match(responsiveStyles, /@media \(max-width: 800px\)[\s\S]*\.panel > \[data-shortcut-copy\]\s*\{\s*display:\s*flex/);
  assert.doesNotMatch(navigationStyles, /\.courseNav\s*\{[^}]*display:\s*none;/s);
});

test('A3P, VTC et les deux parcours DESP utilisent le même sommaire thématisé', () => {
  assert.match(pages.a3p, /mark="A3P"[\s\S]*title="TFP A3P"[\s\S]*theme="green"/);
  assert.match(pages.vtc, /mark="VTC"[\s\S]*title="Chauffeur VTC"[\s\S]*theme="violet"/);
  assert.match(pages.despInitial, /mark="DESP"[\s\S]*title="DESP initial"[\s\S]*theme="orange"/);
  assert.match(pages.despVae, /mark="DESP"[\s\S]*title="DESP en VAE"[\s\S]*theme="orange"/);

  for (const page of Object.values(pages)) {
    assert.match(page, /<TrainingSectionNavigation/);
    assert.match(page, /overflow-x-clip|className=\{styles\.page\}/);
  }
});

test('les sommaires des formations courtes pointent vers des rubriques présentes', () => {
  for (const [name, page] of Object.entries(pages)) {
    const hrefs = [...page.matchAll(/href: '(#[^']+)'/g)].map((match) => match[1]);
    assert.ok(hrefs.length >= 8, `${name} doit proposer au moins huit rubriques`);
    for (const href of hrefs) {
      assert.ok(page.includes(`id="${href.slice(1)}"`) || href === '#dates-tarifs', `${name} : cible absente ${href}`);
    }
  }
});

test('les pages BTS utilisent le sommaire de la fiche MOS avec des ancres propres à la spécialité', () => {
  assert.match(btsPage, /<TrainingSectionNavigation mark=\{upperCode\} title=\{shortName\} items=\{navigation\}/);
  for (const id of ['metier', 'alternance', 'formats', 'programme', 'experience', 'admission']) {
    assert.ok(btsPage.includes(`href: '#${id}'`));
    const section = id === 'admission' ? read('src/components/AcademicAdmissionsSection.tsx') : btsPage;
    assert.ok(section.includes(`id="${id}"`));
  }
  assert.ok(btsPage.includes('id={`faq-${code}`}'));
  assert.ok(btsPage.includes('href: `#faq-${code}`'));
  assert.match(btsPage, /registrationHref="#admission"/);
});

test('les boutons des formations courtes ouvrent le formulaire de demande demandé', () => {
  for (const [name, page] of Object.entries(pages)) {
    assert.ok(
      page.includes("https://assistance-alw9.onrender.com/demande-informations-formations"),
      `${name} : formulaire d’inscription incorrect`,
    );
  }
});
