import assert from 'node:assert/strict';
import test from 'node:test';
import { existsSync } from 'node:fs';
import { espAd, espAdAssessments, espAdDomains } from '../src/data/esp-ad';
import { journey, missions, situations } from '../src/app/certifications/esp-ad/parcours';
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

test('la fiche ESP-AD distingue la surveillance armée de catégorie D dès sa présentation', () => {
  assert.match(espAd.scope, /port d’une arme de catégorie D.*autorisé/);
  assert.match(espAdDomains[0].title, /mission armée/);
  assert.match(espAdDomains[3].title, /armes de catégorie D/i);
  assert.equal(espAdDomains[3].duration, '52 h');
  for (const word of ['matraques', 'tonfas', 'aérosols']) {
    assert.ok(espAd.equipment.toLowerCase().includes(word));
    assert.ok(espAdDomains[3].description.includes(word));
    assert.equal(findFaqGroups(questionsByTopic, undefined, word)[0]?.topic.id, espAd.slug);
  }
  assert.match(missions[0].illustration.src, /esp-ad-ronde\.webp$/);
  assert.match(situations[0].illustration.src, /esp-ad-atelier\.webp$/);
});

test('les six missions armées présentent chacune une scène ESP-AD distincte', () => {
  assert.equal(missions.length, 6);
  assert.equal(new Set(missions.map(mission => mission.title)).size, missions.length);
  for (const { description, illustration } of missions) {
    assert.match(description, /armé/i);
    assert.match(illustration.src, /^\/images\/formation-scenes-manuel\/esp-ad-[a-z-]+\.webp$/);
    assert.ok(existsSync(new URL('../public' + illustration.src, import.meta.url)), illustration.src);
    assert.match(illustration.alt, /armé/i);
  }
});

test('la FAQ ESP-AD est accessible depuis la fiche et par recherche avec ou sans tiret', () => {
  assert.equal(faqTopics.find(topic => topic.path === espAd.path)?.id, espAd.slug);
  for (const q of ['ESP-AD', 'esp ad', 'ESPAD', 'catégorie D']) {
    assert.equal(findFaqGroups(questionsByTopic, undefined, q)[0]?.topic.id, espAd.slug);
  }
  assert.ok(questionsByTopic[espAd.slug].every(item => item.links?.some(link => link.href.startsWith(espAd.path))));
});

test('le parcours illustré ESP-AD reprend les quatre étapes APS et propose un contact sans inscription', () => {
  assert.equal(journey.name, espAd.acronym);
  assert.deepEqual(journey.steps.map(step => step.href), ['#acces', '#hybride', '#pratique', '#debouches']);
  assert.deepEqual(journey.outcome.links.map(link => link[3]), ['#evaluation', '#debouches']);
  assert.equal(journey.outcome.action.href, '#contact');
  assert.doesNotMatch(JSON.stringify(journey), /inscription-financement|dates-tarifs|moncompteformation/i);
  assert.equal(situations.length, 3);
  const images = [journey.opening.image, journey.practice.image, ...[...missions, ...situations].map(item => item.illustration)];
  assert.equal(new Set(images.map(image => image.src)).size, images.length);
  assert.ok(images.every(image => image.alt.trim()));
});
