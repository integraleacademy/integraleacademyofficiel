import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import test from 'node:test';
import { require as load } from 'tsx/cjs/api';

const { btsHighlights } = load('../src/data/bts-highlights.ts', import.meta.url);
const { btsExpandedCourses } = load('../src/data/btsExpanded.ts', import.meta.url);
const { btsSpecialtyContent } = load('../src/data/btsSpecialtyContent.ts', import.meta.url);
const { btsProgrammeIllustrations } = load('../src/data/programme-illustrations.ts', import.meta.url);
const { btsRhythms } = load('../src/data/btsRhythms.ts', import.meta.url);
const { faqTopics } = load('../src/data/faq/topics.ts', import.meta.url);
const { seoPages } = load('../src/data/seo-pages.ts', import.meta.url);
const { questionsByTopic } = load('../src/data/faq/catalogue.ts', import.meta.url);
const route = readFileSync('src/app/bts/[slug]/page.tsx', 'utf8');
const page = readFileSync('src/components/BtsReferencePage.tsx', 'utf8');

test('chaque entrée du catalogue dispose du gabarit MOS, de ses métadonnées et de sa FAQ', () => {
  assert.deepEqual(btsHighlights.map(item => item.visual), ['mos', 'mco', 'ndrc', 'ci', 'pi', 'cg', 'gpme']);
  assert.match(route, /<BtsReferencePage training=/);
  for (const { visual, slug, shortTitle } of btsHighlights) {
    const course = btsExpandedCourses[visual];
    assert.equal(course.shortName, shortTitle);
    assert.ok(seoPages[slug]);
    assert.ok(faqTopics.some(topic => topic.path === slug && topic.id === `bts-${visual}`));
    assert.ok(questionsByTopic[`bts-${visual}`].length);
    assert.equal(course.rncpUrl, `https://www.francecompetences.fr/recherche/rncp/${course.rncp}/`);
    for (const field of ['objective', 'profile', 'missions', 'competencyBlocks', 'examUnits', 'admission', 'employers', 'jobs', 'furtherStudies']) {
      assert.ok(course[field].length, `${shortTitle} · ${field}`);
      assert.ok(page.includes(`course.${field}`));
    }
    const rhythm = btsRhythms[visual.toUpperCase()];
    assert.deepEqual([rhythm.schoolDays, rhythm.companyDays], visual === 'mos' ? [15, 15] : [2, 3]);
    const art = btsProgrammeIllustrations[visual];
    if (visual !== 'mos') {
      assert.equal(btsSpecialtyContent[visual].missions.length, 4);
      assert.equal(art.length, btsSpecialtyContent[visual].subjects.length);
    }
    for (const image of art) assert.ok(existsSync('public' + image.src.split('?')[0]), image.src);
  }
  assert.match(page, /<BtsIllustratedBenefits courseName=\{shortName\}/);
});

test('la promotion GPME de septembre 2027 prépare les épreuves de la session 2029', () => {
  const { examUnits, examReference } = btsExpandedCourses.gpme;
  assert.equal(examUnits.length, 7);
  assert.deepEqual(examUnits.map(unit => unit.coefficient), ['3', '2', '4', '4', '4', '5', '4']);
  assert.match(examReference.url, /JORFTEXT000055058068$/);
});


test('la fiche BTS assure elle-même le contact en bas de page et sur mobile', () => {
  const { isBtsCoursePath } = load('../src/lib/bts-paths.ts', import.meta.url);
  for (const { slug } of btsHighlights) {
    assert.equal(isBtsCoursePath(slug), true);
    assert.equal(isBtsCoursePath(`${slug}/`), true);
  }
  for (const path of ['/', '/bts', '/bts/', '/dossiersbts', '/bts/mos/avis', null]) {
    assert.equal(isBtsCoursePath(path), false);
  }
  for (const component of ['GlobalContactCTA', 'GlobalMobileCTA', 'ProjectTrainingPopup', 'FaqDirectoryLink']) {
    const source = readFileSync(`src/components/${component}.tsx`, 'utf8');
    assert.match(source, /isBtsCoursePath\((?:pathname|normalizedPath|path)\)/);
  }
});

test('l’illustration GPME du carrousel est distincte des six autres et de son visuel de parcours', () => {
  const { btsArtwork } = load('../src/data/btsIllustrations.ts', import.meta.url);
  const { originalArtwork } = load('../src/data/originalArtwork.ts', import.meta.url);
  const sources = Object.values(btsArtwork).map(art => art.src.split('?')[0]);
  assert.equal(new Set(sources).size, btsHighlights.length);
  assert.equal(btsArtwork.gpme.src, '/images/bts/tenues-2026/atelier-pilotage.webp');
  assert.notEqual(btsArtwork.gpme.src, originalArtwork['bts-gpme-parcours'].src);
});


test('la sélection commune des BTS conserve les catégories des témoignages publiés', () => {
  const { selectBtsReviews } = load('../src/lib/google-reviews.ts', import.meta.url);
  const mos = { id: '1', excerpt: 'Une promotion à taille humaine.', categories: ['APS', 'BTS MOS'] };
  const gpme = { id: '2', excerpt: 'Des cours appliqués à mon entreprise.', categories: ['BTS GPME'] };
  const reviews = [mos, { id: '3', excerpt: 'Merci !', categories: ['APS'] }, gpme, { id: '4', excerpt: '  ', categories: ['BTS PI'] }];
  assert.deepEqual(selectBtsReviews(reviews), [mos, gpme]);
  assert.ok(page.includes('<BtsStudentReviews />'));
});
