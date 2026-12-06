import assert from 'node:assert/strict';
import test from 'node:test';
import { questionsByTopic } from '../src/data/faq/catalogue';
import { faqHref } from '../src/data/faq/topics';
import { findFaqGroups } from '../src/lib/faq-search';

test('la recherche porte sur les réponses et tolère accents et majuscules', () => {
  const results = findFaqGroups(questionsByTopic, 'a3p', 'HEBERGEMENT');
  assert.equal(results[0].topic.id, 'a3p');
  assert.ok(results.some(group => group.topic.id === 'campus'));
  assert.deepEqual(results, findFaqGroups(questionsByTopic, 'a3p', 'hébergement'));
  assert.ok(results[0].items.length);
  const answerWord = questionsByTopic.aps[0].a.split(/\W+/).find(word => word.length > 5 && !questionsByTopic.aps[0].q.includes(word));
  assert.ok(answerWord);
  assert.ok(findFaqGroups(questionsByTopic, 'aps', answerWord).find(group => group.topic.id === 'aps')?.items.includes(questionsByTopic.aps[0]));
});

test('les filtres se combinent, se partagent et acceptent zéro résultat', () => {
  assert.deepEqual(findFaqGroups(questionsByTopic, 'aps', 'xyzznoresults'), []);
  assert.equal(findFaqGroups(questionsByTopic, undefined, '').length, Object.keys(questionsByTopic).length);
  assert.deepEqual(findFaqGroups(questionsByTopic, 'aps', '').map(group => group.items), [questionsByTopic.aps]);
  const href = new URL(faqHref('aps', 'cpf & examen'), 'https://example.test');
  assert.equal(href.searchParams.get('formation'), 'aps');
  assert.equal(href.searchParams.get('q'), 'cpf & examen');
});

test('les formulations des visiteurs privilégient le prix, le logement et les démarches demandées', () => {
  const first = (term: string) => findFaqGroups(questionsByTopic, undefined, term)[0];
  assert.match(first('Combien coûte la formation APS ?').items[0].a, /1 700/);
  assert.match(first('où est-ce que je peux me garer à Puget ?').items[0].q, /parking/i);
  assert.match(first('logement').items[0].a, /dortoir/i);
  assert.ok(findFaqGroups(questionsByTopic, 'candidature', 'candidater sans entreprise').length);
  assert.deepEqual(findFaqGroups(questionsByTopic, 'financements', 'Pôle emploi'), findFaqGroups(questionsByTopic, 'financements', 'France Travail'));
});

test('la recherche conserve les contextes distincts et ne répète pas les réponses communes aux mastères', () => {
  const results = findFaqGroups(questionsByTopic, undefined, 'quel mastère choisir').flatMap(group => group.items);
  assert.equal(results.filter(item => item.q.startsWith('Quel mastère choisir')).length, 1);
  for (const id of ['cpiaa', 'eiag'] as const) {
    assert.ok(findFaqGroups(questionsByTopic, id, 'quel mastère choisir').flatMap(group => group.items).some(item => item.q.startsWith('Quel mastère choisir')));
  }
});

test('le logement en BTS présente d’abord la résidence et conserve les réponses des autres rubriques', () => {
  for (const query of ['logement', 'logements', 'Où me loger ?', 'internat', 'hébergement']) {
    const groups = findFaqGroups(questionsByTopic, 'bts', query);
    assert.equal(groups[0].topic.id, 'bts');
    assert.match(groups[0].items[0].a, /Maison des Étudiants.*Fréjus/);
    assert.ok(groups[0].items[0].links?.some(link => link.href === 'tel:+33483086290'));
    assert.ok(groups.some(group => group.topic.id === 'campus'));
    const questions = groups.flatMap(group => group.items.map(item => item.q));
    assert.equal(questions.filter(q => q.includes('APL')).length, 1);
  }
  assert.match(findFaqGroups(questionsByTopic, 'bts-mco', 'où trouver un logement pour mon BTS MCO ?')[0].items[0].a, /Fac-Habitat/);
  assert.match(findFaqGroups(questionsByTopic, 'bts-mos', 'aides au logement')[0].items[0].a, /simulateur de la Caf/);
  for (const query of ['me loger près de l’école', 'logement proche du centre', 'j’ai besoin d’un logement', 'où habiter pendant mon BTS']) {
    assert.match(findFaqGroups(questionsByTopic, 'bts', query)[0].items[0].a, /Fac-Habitat/);
  }
});

test('un sujet absent de la rubrique sélectionnée affiche les réponses utiles du reste de la FAQ', () => {
  const groups = findFaqGroups(questionsByTopic, 'bts', 'parking');
  assert.equal(groups[0].topic.id, 'campus');
  assert.match(groups[0].items[0].q, /parking/);
  assert.match(findFaqGroups(questionsByTopic, 'bts', 'où manger')[0].items[0].q, /repas/);
  assert.deepEqual(findFaqGroups(questionsByTopic, 'bts', '???'), []);
});
