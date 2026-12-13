import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
const read = p => readFileSync(p, 'utf8');

test('Les noms de famille de l’équipe restent en majuscules dans les textes et les libellés accessibles', () => {
  const surname = /(?:Cassandre|Aurélie|Clément|Elsa|Yannice)\s+(M[ÉE]NARD|BAYARD-CHAUSSEZ|VAILLANT|DUQUESNE|LIBAULT)\b/giu;
  for (const file of readdirSync('src', { recursive: true })) {
    if (!/\.tsx?$/.test(file)) continue;
    for (const [, name] of read(`src/${file}`).matchAll(surname)) {
      assert.equal(name, name.toLocaleUpperCase('fr-FR'), `${file} — ${name}`);
    }
  }
  assert.match(read('src/data/team-contacts.ts'), /lastName: 'BAYARD-CHAUSSEZ'/);
});

test('School, Contact and Financements use the same chapter navigation', () => {
  for (const file of ['src/app/ecole/SchoolExperience.tsx', 'src/app/contact/page.tsx', 'src/app/financements/page.tsx']) {
    const source = read(file);
    assert.match(source, /<PageSectionNavigation\b/);
    assert.doesNotMatch(source, /<nav[^>]*chapterNav/);
  }
  for (const page of ['ecole', 'contact', 'financements']) assert.match(read(`src/app/${page}/page.tsx`), /navigation\.scope/);
  const contact = read('src/app/contact/page.tsx');
  assert.ok(contact.indexOf('</section>') < contact.indexOf('<PageSectionNavigation'));
});

test('Shared chapter navigation tracks scrolling, resizing and accessible anchor state', () => {
  assert.match(read('src/components/PageSectionNavigation.tsx'), /<TrainingSectionNavigation\b/);
  const source = read('src/components/TrainingSectionNavigation.tsx');
  for (const value of ['ResizeObserver', "addEventListener('scroll'", "addEventListener('hashchange'", 'cancelAnimationFrame', '--site-section-nav-height']) assert.ok(source.includes(value), value);
  assert.match(source, /<ResponsiveSectionLinks\b[\s\S]*activeHref=\{activeHref\}/);
  const links = read('src/components/ResponsiveSectionLinks.tsx');
  assert.match(links, /aria-current=\{active \? 'location' : undefined\}/);
  assert.match(links, /<details\b[\s\S]*<summary\b[^>]*data-section-toggle/);
  const css = read('src/components/TrainingSectionNavigation.module.css') + read('src/components/ResponsiveSectionLinks.module.css') + read('src/components/PageSectionNavigation.module.css');
  for (const value of ['position: sticky', 'scroll-margin-top:', 'prefers-reduced-motion', "[aria-current='location']"]) assert.ok(css.includes(value), value);
});

test('Only the FAQ directory renders the native question accordions', () => {
  const list = read('src/components/FAQ.tsx');
  for (const value of ['data-faq-list', '<details', '<summary', "padStart(2, '0')"]) assert.ok(list.includes(value), value);
  const directory = read('src/app/faq/FaqDirectory.tsx');
  assert.match(directory, /<FAQ\b/);
  assert.match(directory, /type="search"/);
  for (const file of ['src/app/page.tsx', 'src/app/financements/page.tsx', 'src/app/entreprises/page.tsx']) {
    const page = read(file);
    assert.match(page, /<FaqDirectoryLink embedded/);
    assert.doesNotMatch(page, /<FAQ\b|FAQPage/);
  }
});


test('La page de choix DESP compare les deux parcours et mène aux fiches et au simulateur', () => {
  const page = read('src/components/DespChoiceReferencePage.tsx');
  assert.match(page, /href: '\/dirigeant'/);
  assert.match(page, /href: '\/vaedirigeant'/);
  assert.match(page, /<VaeEligibilityModal label="Lancer le simulateur VAE"/);
  assert.match(page, /<section id="desp-comparatif"/);
  assert.match(page, /<article\b/);
  assert.match(page, /<dl className=\{styles.facts\}/);
  assert.match(page, /<Link href=\{path.href\} className=\{styles.planLink\}/);
  for (const label of ['Durée et format', 'Travail à préparer', 'Évaluation', 'Tarifs 2027']) {
    assert.ok(page.includes(label), label);
  }
  assert.match(page, /href="#presentation-video"/);
  assert.match(page, /<CourseFilmSection film="desp"/);
  assert.match(page, /src="\/videos\/desp\/initiale-ou-vae\.mp4\?v=2"/);
  assert.doesNotMatch(page, /CourseBrochureCard|TrainingDatesPricingSection|FaqDirectoryLink/);
});

test('Company brochure, contact form and contextual planning actions are retained', () => {
  const companies = read('src/app/entreprises/page.tsx');
  assert.match(companies, /id="brochure-entreprises"/);
  assert.match(companies, /href=\{INFORMATION_REQUEST_URL\}[^>]*>Recevoir la brochure/);
  const planning = read('src/app/planning/PlanningClient.tsx');
  assert.doesNotMatch(planning, /PlanningHelp|PremiumFAQSection|BtsIntakes|planning-advice/);
  assert.match(planning, /<SessionDetails /);
  assert.match(planning, /<PlanningRegistration /);
  assert.match(read('src/app/contact/page.tsx'), /<ContactExperience/);
});

test('FAQ typography is locally scoped; program accordions remain separate', () => {
  const css = read('src/components/FAQ.module.css');
  for (const value of ['.list .summary', '.list .answer', 'color-scheme: light', 'prefers-reduced-motion']) assert.ok(css.includes(value), value);
  assert.match(read('src/app/entreprises/entreprises.module.css'), /\.programBlock > summary/);
  assert.match(read('src/app/ecole/school-experience.module.css'), /\.biography/);
});
