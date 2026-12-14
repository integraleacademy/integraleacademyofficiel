import assert from 'node:assert/strict';
import test from 'node:test';
import { espAd, espAdAssessments, espAdDomains } from '../src/data/esp-ad';
import { questionsByTopic } from '../src/data/faq/catalogue';
import { faqTopics } from '../src/data/faq/topics';
import { coreTrainingNavigation } from '../src/data/navigation';
import { isCertificationProjectPath } from '../src/lib/certification-project-paths';
import { hasSessionRegistration } from '../src/lib/contact-request';
import { findFaqGroups } from '../src/lib/faq-search';
import { createHomeSecurityHighlights } from '../src/lib/home-security-trainings';

test('le projet ESP-AD est accessible depuis le menu sécurité sans inscription ni tarification', () => {
  const security = coreTrainingNavigation.find(family => family.icon === 'security');
  const link = security?.courses.find(course => course.href === espAd.path);
  assert.match(link?.label ?? '', /ESP-AD.*projet/i);
  assert.equal(espAd.path, '/certifications/esp-ad');
  assert.equal(espAd.title, 'Équipier de sécurité privée armé de catégorie D');
  assert.match(espAd.description, /Niveau 4 visé.*en cours d’instruction par France compétences/);
  assert.doesNotMatch(espAd.description, /RNCP\s*\d/);
  assert.ok(isCertificationProjectPath(espAd.path + '/'));
  assert.ok(!isCertificationProjectPath('/formations-securite/aps'));
  assert.ok(!hasSessionRegistration(espAd.slug));
  assert.ok(createHomeSecurityHighlights([]).every(item => item.slug !== espAd.path));
});

test('les six domaines et les six heures complémentaires totalisent 252 heures hors épreuves', () => {
  assert.equal(espAdDomains.length, 6);
  assert.equal(espAdDomains.reduce((total, domain) => total + parseInt(domain.duration, 10), 6), 174 + 78);
  assert.equal(espAdAssessments.length, 4);
});

test('la FAQ ESP-AD est accessible depuis la fiche et par recherche avec ou sans tiret', () => {
  assert.equal(faqTopics.find(topic => topic.path === espAd.path)?.id, espAd.slug);
  for (const q of ['ESP-AD', 'esp ad', 'ESPAD', 'catégorie D']) {
    assert.equal(findFaqGroups(questionsByTopic, undefined, q)[0]?.topic.id, espAd.slug);
  }
  assert.ok(questionsByTopic[espAd.slug].every(item => item.links?.some(link => link.href.startsWith(espAd.path))));
});
