import assert from 'node:assert/strict';
import test from 'node:test';
import { unstable_getResponseFromNextConfig } from 'next/experimental/testing/server';
import config from '../next.config';
import sitemap from '../src/app/sitemap';
import { allFormations } from '../src/data/formations';
import { coreTrainingNavigation } from '../src/data/navigation';
import { locations } from '../src/data/locations';
import { courseBrochures } from '../src/data/course-brochures';
import { faqTopics } from '../src/data/faq/topics';
import { questionsByTopic } from '../src/data/faq/catalogue';
import { isPublicUpcomingSession } from '../src/lib/public-sessions';

test('le catalogue, les centres, les brochures et les questions ne proposent plus le CPSP', () => {
  const sources = [allFormations, locations, courseBrochures, faqTopics, questionsByTopic, sitemap()];
  for (const source of sources) assert.equal(/\bcpsp\b/i.test(JSON.stringify(source)), false);
  assert.ok(allFormations.some(item => item.slug === '/formations-securite/aps'));
});

test('les anciennes adresses CPSP rejoignent directement le catalogue sécurité et gardent les paramètres', async () => {
  const origin = 'https://test-integrale-academy-officiel.onrender.com';
  for (const path of ['/cpsp', '/formations-securite/cpsp']) {
    const query = '?utm_source=local&gclid=controle';
    const response = await unstable_getResponseFromNextConfig({ nextConfig: config, url: origin + path + query });
    assert.equal(response.status, 308);
    assert.equal(new URL(response.headers.get('location')!, origin).href, origin + '/formations-securite' + query);
  }
});

test('une session CPSP encore active en gestion ne remonte pas dans le planning public', () => {
  const session = { startDate: '2099-01-01', status: 'OPEN', location: 'Puget-sur-Argens' };
  const visible = (slug: string) => isPublicUpcomingSession({ ...session, training: { slug, isActive: true } });
  assert.equal(visible('cpsp'), false);
  assert.equal(visible('CPSP'), false);
  assert.equal(visible('aps'), true);
});

test('chaque spécialité du menu commence par une majuscule', () => {
  for (const family of coreTrainingNavigation) {
    for (const course of family.courses) assert.match(course.shortLabel ?? course.label, /^\p{Lu}/u);
  }
});
