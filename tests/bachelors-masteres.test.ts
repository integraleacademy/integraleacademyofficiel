import assert from 'node:assert/strict';
import test from 'node:test';
import { higherStudyAdmissionAction } from '../src/data/admissions';
import { announcedCourseContent } from '../src/data/announced-course-content';
import { higherStudyGuide, higherStudyUnits } from '../src/data/higher-study-programmes';
import { upcomingCoursePages } from '../src/data/upcoming-trainings';

test('le Bachelor DMS propose Candidater et Parcoursup avant et après l’ouverture du portail', () => {
  const opening = Date.parse('2026-12-10T23:00:00Z');
  const before = higherStudyAdmissionAction('bachelor-dms', opening - 1);
  const after = higherStudyAdmissionAction('bachelor-dms', opening);
  assert.equal(before.status, 'scheduled');
  assert.equal(after.status, 'open');
  assert.equal(before.href, 'https://admissions.integraleconnect.com/bachelor-dms');
  assert.equal(after.href, before.href);
  for (const action of [before, after]) {
    assert.equal(action.label, 'Candidater');
    assert.equal(action.mobileLabel, 'Candidater');
    assert.equal(action.parcoursup?.searchUrl, 'https://dossier.parcoursup.fr/Candidat/carte');
    assert.equal(action.parcoursup?.calendarUrl, 'https://www.parcoursup.gouv.fr/calendrier');
  }
});

test('le Bachelor DMS demande le justificatif d’expérience uniquement pour le niveau 4', () => {
  const { prerequisites } = announcedCourseContent['bachelor-dms'];
  assert.ok(prerequisites);
  assert.equal(prerequisites[0], 'Diplôme ou certification de niveau 5 (bac +2)');
  assert.match(prerequisites[1], /Diplôme ou certification de niveau 4 \(bac\).*au moins 3 ans.*sécurité privée/);
  const documents = higherStudyGuide('bachelor-dms')!.prepare;
  assert.ok(documents.some(item => item.includes('Copie du diplôme ou de la certification')));
  assert.ok(documents.some(item => /niveau 4 uniquement.*3 ans.*sécurité privée/.test(item)));
  assert.equal(announcedCourseContent['bachelor-eirc'].prerequisites, undefined);
});

test('l’école dépose la demande CNAPS pour le Bachelor DMS', () => {
  const dms = announcedCourseContent['bachelor-dms'];
  assert.ok(dms.admission.some(([, text]) => text.includes('Intégrale Academy dépose la demande auprès du CNAPS pour vous')));
  assert.ok(!higherStudyGuide('bachelor-dms')!.prepare.some(item => item.includes('CNAPS')));
});

test('chaque formation en projet a des exemples par enseignement et son propre contact', () => {
  const courses = upcomingCoursePages.filter(entry => entry.family.id !== 'titres-professionnels');
  assert.equal(courses.length, 4);
  for (const { course } of courses) {
    const guide = higherStudyGuide(course.anchorId);
    assert.ok(guide);
    const detail = announcedCourseContent[course.anchorId];
    assert.equal(guide.workshops.length, detail.units.length);
    assert.ok(higherStudyUnits(detail, guide).every(unit => unit.items.length >= 2 && unit.exercise));
    if (course.anchorId === 'bachelor-dms') continue;
    const action = higherStudyAdmissionAction(course.anchorId);
    assert.equal(action.status, 'information');
    assert.equal(action.parcoursup, undefined);
    assert.equal(action.href, `/contact?formation=${course.anchorId}#demande`);
  }
});
