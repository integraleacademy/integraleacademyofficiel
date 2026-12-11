import assert from 'node:assert/strict';
import test from 'node:test';
import { PDFDocument } from 'pdf-lib';
import { GET } from '../src/app/api/programmes/titres-professionnels/[slug]/route';
import { announcedCourseContent } from '../src/data/announced-course-content';
import { questionsByTopic } from '../src/data/faq/catalogue';
import { faqTopics } from '../src/data/faq/topics';
import { scheduledIntakes } from '../src/data/intakes';
import { announcedTrainingNavigation } from '../src/data/navigation';
import { seoPages } from '../src/data/seo-pages';
import { upcomingCoursePages } from '../src/data/upcoming-trainings';
import { findFaqGroups } from '../src/lib/faq-search';

const slug = 'formateur-professionnel-adultes';
const path = '/titres-professionnels/' + slug;
const page = upcomingCoursePages.find(entry => entry.path === path)!;

test('le FPA se trouve dans le catalogue, le menu et la FAQ, sans fausse rentrée', () => {
  const { course } = page;
  assert.equal(course.tabLabel, 'FPA');
  assert.equal(course.status, 'PROCHAINEMENT');
  const links = announcedTrainingNavigation.flatMap(group => group.courses).filter(link => link.href === path);
  assert.equal(links.length, 1);
  assert.match(links[0].label, /Formateur professionnel d’adultes/);
  assert.equal(faqTopics.find(topic => topic.id === 'tp-fpa')?.path, path);
  for (const search of ['FPA', 'formateurs d’adultes', 'formatrice pour adultes']) {
    assert.equal(findFaqGroups(questionsByTopic, undefined, search)[0]?.topic.id, 'tp-fpa');
  }
  assert.doesNotMatch(JSON.stringify([seoPages[path], questionsByTopic['tp-fpa']]), /septembre 2027/i);
  assert.ok(!scheduledIntakes.some(intake => intake.training.pageUrl === path));
  assert.ok(scheduledIntakes.some(intake => intake.training.pageUrl === '/titres-professionnels/gestionnaire-de-paie'));
});

test('le programme FPA présente les quatre CCP de la fiche RNCP37275 et les épreuves du titre complet', () => {
  const detail = announcedCourseContent[page.course.anchorId];
  assert.equal(detail.rncp, '37275');
  assert.equal(detail.level, 'Niveau 5 (Bac +2)');
  assert.deepEqual(detail.units.map(unit => unit.number), ['CCP 1', 'CCP 2', 'CCP 3', 'CCP 4']);
  assert.equal(detail.curriculum?.duration, '3 h');
  assert.deepEqual(detail.curriculum?.exam.map(part => part[1]), ['55 min', '20 min', '1 h 35', '10 min']);
  assert.ok(detail.curriculum?.plannedDelivery);
  for (const unit of detail.units) assert.ok(questionsByTopic['tp-fpa'].some(item => item.a.includes(unit.title)));
});

test('le PDF réserve une page pour deux CCP et une dernière page pour les épreuves', async () => {
  for (const [id, pages] of [[slug, 3], ['gestionnaire-de-paie', 2]] as const) {
    const response = await GET(new Request('https://example.org/'), { params: Promise.resolve({ slug: id }) });
    assert.equal(response.status, 200);
    assert.equal(response.headers.get('Content-Type'), 'application/pdf');
    const pdf = await PDFDocument.load(await response.arrayBuffer());
    assert.equal(pdf.getPageCount(), pages);
  }
});
