import assert from 'node:assert/strict';
import test from 'node:test';
import { higherStudyAdmissionAction } from '../src/data/admissions';
import { announcedCourseContent } from '../src/data/announced-course-content';
import { higherStudyGuide, higherStudyUnits } from '../src/data/higher-study-programmes';
import { upcomingCoursePages } from '../src/data/upcoming-trainings';

test('le Bachelor DMS propose Candidater et Parcoursup avant et après l’ouverture du portail', () => {
  const opening = Date.parse('2027-01-09T23:00:00Z');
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
