import assert from 'node:assert/strict';
import test from 'node:test';
import { formatSplitInPersonPeriod, inPersonPeriods, validateInPersonSplit } from '../src/lib/public-sessions';
import { getSessionSeatAvailability } from '../src/lib/session-seat-availability';
import { toPublicSession } from '../src/lib/public-session-data';
import { planningMonths, sessionMatchesMonth } from '../src/lib/planning-filters';
import { isTrainingLinkVisible, isVisibleOnPlanning } from '../src/lib/planning-visibility';
import { scheduledIntakes } from '../src/data/intakes';
import { alternanceSessions, poeiSessions } from '../src/data/employer-intakes';
import { planningRegistrationAction, validatePlanningRequest } from '../src/lib/planning-registration';
import { getVtcPlanningSessions, isBtsTraining, planningSsiapCourse } from '../src/lib/planning-data';
import { ssiapPlanningCourses, ssiapPlanningContactHref } from '../src/lib/planning-ssiap';
import { directorPlanningLocations, sessionMatchesLocation } from '../src/lib/session-location-filter';

import { formatVtcExamDate, vtcRegistrationMessage } from '../src/data/vtc';

test('le planning exclut la POEI et le parcours sécurité en alternance, sans masquer les autres formations', () => {
  const slugs = ['aps', 'poei', 'a3p-apr', 'parcoursalternance', 'ssiap-1', 'bts-mos', 'bachelor-dms'];
  assert.deepEqual(slugs.filter(slug => isVisibleOnPlanning({ slug })), ['aps', 'a3p-apr', 'ssiap-1', 'bts-mos', 'bachelor-dms']);
  for (const href of ['/entreprises#poei', '/parcoursalternance']) {
    assert.equal(isTrainingLinkVisible('/planning', href), false);
    assert.equal(isTrainingLinkVisible('/planning/', href), false);
    assert.equal(isTrainingLinkVisible('/', href), true);
    assert.equal(isTrainingLinkVisible('/entreprises', href), true);
  }
  assert.equal(isTrainingLinkVisible('/planning', '/entreprises'), true);
  assert.equal(isTrainingLinkVisible('/planning', '/bts'), true);
  const hidden = scheduledIntakes.filter(({ training }) => !isVisibleOnPlanning(training));
  assert.deepEqual(hidden.map(s => s.id).sort(), [...alternanceSessions, ...poeiSessions].map(s => s.id).sort());
  assert.equal(isVisibleOnPlanning({ slug: 'aps', pageUrl: '/formations-securite/aps' }), true);
});

test('la date limite de formation VTC correspond à la semaine de la théorie, y compris au changement d’année', () => {
  const [session] = getVtcPlanningSessions(new Date('2026-11-18T09:15:00Z'));
  assert.equal(session.title, 'Chauffeur VTC · Examen théorique la semaine du 8 décembre 2026');
  assert.equal(vtcRegistrationMessage(session.startDate, session.endDate), 'Pour passer l’examen théorique la semaine du 8 décembre 2026, inscrivez-vous en formation avant le 20 novembre 2026 à 12 h.');
  assert.equal(formatVtcExamDate(session.examDate), 'Semaine du 4 janvier 2027');
  assert.equal(formatVtcExamDate(null), 'À confirmer');
});

test('le planning public propose Paris et la Côte d’Azur et masque les anciennes sessions', () => {
  assert.deepEqual(directorPlanningLocations.map(item => item.key), ['paris', 'cote-azur']);
  for (const location of ['Aurillac · 14 avenue du Garric', 'Terres d’Auvergne']) {
    assert.equal(sessionMatchesLocation({ location }, 'all'), false);
  }
});

test('each SSIAP level keeps initial, refresher and reinstatement sessions separate', () => {
  for (const level of [1, 2, 3]) {
    for (const slug of [`ssiap-${level}`, `ssiap${level}`]) {
      assert.equal(planningSsiapCourse({ training: { slug } }), `ssiap-${level}`);
      assert.equal(planningSsiapCourse({ training: { slug }, title: `Recyclage SSIAP ${level}` }), `recyclage-ssiap-${level}`);
      assert.equal(planningSsiapCourse({ training: { slug }, title: `Remise à niveau SSIAP ${level}` }), `remise-a-niveau-ssiap-${level}`);
    }
  }
  assert.equal(planningSsiapCourse({ training: { slug: 'recyclage-ssiap-2' } }), 'recyclage-ssiap-2');
  assert.equal(planningSsiapCourse({ training: { slug: 'ssiap-3-ran' } }), 'remise-a-niveau-ssiap-3');
  assert.equal(planningSsiapCourse({ training: { slug: 'recyclage-remise-a-niveau-ssiap' } }), null);
  assert.equal(planningSsiapCourse({ training: { slug: 'recyclage-remise-a-niveau-ssiap' }, title: 'Recyclage SSIAP 2' }), 'recyclage-ssiap-2');
  assert.equal(planningSsiapCourse({ training: { slug: 'ssiap' }, title: 'Recyclage SSIAP 1, 2 et 3' }), null);
  assert.equal(planningSsiapCourse({ training: { slug: 'aps' } }), null);
});

test('all nine SSIAP choices select only their own sessions and retain the exact request subject', () => {
  const sessions = ssiapPlanningCourses.map(course => ({ id: course.key, title: course.label, training: { slug: course.key } }));
  assert.equal(sessions.length, 9);
  for (const course of ssiapPlanningCourses) {
    assert.deepEqual(sessions.filter(session => planningSsiapCourse(session) === course.key).map(session => session.id), [course.key]);
    assert.match(decodeURIComponent(ssiapPlanningContactHref(course.key)), new RegExp(course.label));
  }
});

test('public sessions expose only approved fields, including nested training and VTC dates', () => {
  const session = toPublicSession({ id: 's1', title: 'APS', internalNotes: 'PRIVATE_SESSION', privateFutureField: 'PRIVATE_FUTURE', createdAt: 'private', training: { slug: 'aps', name: 'APS', isActive: true, internalNotes: 'PRIVATE_TRAINING' }, vtcDates: { deadline: '2026-11-20', theory: '2026-12-08', internalNotes: 'PRIVATE_VTC' } });
  assert.equal(session.id, 's1');
  assert.equal(session.training?.slug, 'aps');
  assert.doesNotMatch(JSON.stringify(session), /PRIVATE|internalNotes|privateFutureField|createdAt/);
});

test('month filtering includes every month of a course and its separate exam', () => {
  const session = { startDate: '2026-11-09', endDate: '2027-01-19', examDate: '2027-02-01' };
  assert.deepEqual(planningMonths([session]), ['2026-11', '2026-12', '2027-01', '2027-02']);
  assert.equal(sessionMatchesMonth(session, '2026-12'), true);
  assert.equal(sessionMatchesMonth(session, '2027-02'), true);
  assert.equal(sessionMatchesMonth(session, '2026-10'), false);
  assert.equal(sessionMatchesMonth(session, 'all'), true);
});

test('recognises BTS sessions from the catalogue, historic slugs and managed categories', () => {
  for (const slug of ['bts', 'bts-pi', 'mco', 'commerce-international', 'comptabilite-gestion', 'professions-immobilieres']) {
    assert.equal(isBtsTraining(slug), true, slug);
  }
  assert.equal(isBtsTraining('nouveau-parcours', 'BTS'), true);
  for (const slug of ['aps', 'ssiap-3', 'desp-initial', 'vtc']) assert.equal(isBtsTraining(slug), false, slug);
});

test('full and upcoming sessions cannot be counted as registrations', () => {
  assert.equal(planningRegistrationAction({ status: 'FULL', seatsLeft: 12 }).kind, 'waiting-list');
  assert.equal(planningRegistrationAction({ status: 'OPEN', seatsLeft: 0 }).kind, 'waiting-list');
  assert.equal(planningRegistrationAction({ status: 'COMING_SOON', seatsLeft: 12 }).kind, 'opening');
  assert.equal(planningRegistrationAction({ status: 'OPEN', seatsLeft: 4 }).kind, 'registration');
  assert.equal(planningRegistrationAction({ status: 'OPEN', scheduleKind: 'vtc-exam', seatsLeft: 0 }).kind, 'registration');
});

test('contact request requires valid contact details and a session identifier', () => {
  const input = { firstName: ' Test ', lastName: ' User ', email: 'user@example.com', phone: '0612345678', sessionId: 'session-1', requestId: 'e6169aec-c638-453c-a731-6a579b1bf91e', internalNotes: 'DO_NOT_ACCEPT', title: 'forged title' };
  assert.equal(validatePlanningRequest(input)?.firstName, 'Test');
  assert.equal(validatePlanningRequest({ ...input, email: 'invalid' }), null);
  assert.equal(validatePlanningRequest({ ...input, sessionId: '' }), null);
  assert.equal(validatePlanningRequest({ ...input, phone: '1' }), null);
  assert.doesNotMatch(JSON.stringify(validatePlanningRequest(input)), /DO_NOT_ACCEPT|forged/);
});

test('managed VTC dates override the legacy fallback and hidden sessions stay hidden', () => {
  const session = { id: 'managed-vtc', startDate: '2099-11-20', endDate: '2099-12-08', examDate: '2100-01-04', status: 'OPEN', training: { slug: 'vtc', isActive: true } };
  const rows = getVtcPlanningSessions(new Date(), [session]);
  assert.equal(rows.length, 1);
  assert.equal(rows[0].id, 'managed-vtc');
  assert.equal(rows[0].vtcDates.theory, '2099-12-08');
  assert.equal(rows[0].showSeatsLeft, false);
  assert.deepEqual(getVtcPlanningSessions(new Date(), [{ ...session, status: 'HIDDEN' }]), []);
});

test('the planning publishes all six CMA PACA 2027 sessions alongside December 2026', () => {
  const rows = getVtcPlanningSessions(new Date('2026-11-14T10:00:00Z'));
  assert.deepEqual(rows.map(({ vtcDates }) => [vtcDates.deadline, vtcDates.theory, vtcDates.practical]), [
    ['2026-11-20', '2026-12-08', '2027-01-04'],
    ['2027-01-08', '2027-01-26', '2027-02-22'],
    ['2027-03-05', '2027-03-30', '2027-04-26'],
    ['2027-05-04', '2027-05-25', '2027-06-23'],
    ['2027-07-02', '2027-07-20', '2027-08-23'],
    ['2027-09-10', '2027-09-28', '2027-10-25'],
    ['2027-11-19', '2027-12-07', '2028-01-03'],
  ]);
});

test('VTC registration closes at Paris noon in winter and summer on both planning sources', () => {
  for (const [deadline, lastMinute, noon] of [
    ['2027-01-08', '2027-01-08T10:59:59Z', '2027-01-08T11:00:00Z'],
    ['2027-07-02', '2027-07-02T09:59:59Z', '2027-07-02T10:00:00Z'],
  ]) {
    const session = { startDate: new Date(deadline), status: 'OPEN', training: { isActive: true } };
    assert.ok(getVtcPlanningSessions(new Date(lastMinute)).some(row => row.startDate === deadline));
    assert.ok(!getVtcPlanningSessions(new Date(noon)).some(row => row.startDate === deadline));
    assert.equal(getVtcPlanningSessions(new Date(lastMinute), [session]).length, 1);
    assert.equal(getVtcPlanningSessions(new Date(noon), [session]).length, 0);
  }
});


test('les deux périodes de présentiel restent distinctes sur le planning public', () => {
  const session = toPublicSession({
    inPersonStartDate: '2027-11-29', inPersonFirstEndDate: '2027-12-02',
    inPersonResumeDate: '2027-12-06', inPersonEndDate: '2027-12-10',
  });
  assert.deepEqual(inPersonPeriods(session), [
    { start: '2027-11-29', end: '2027-12-02' },
    { start: '2027-12-06', end: '2027-12-10' },
  ]);
  assert.equal(formatSplitInPersonPeriod(session), 'Du 29/11/2027 au 02/12/2027, puis du 06/12/2027 au 10/12/2027');
  assert.ok(validateInPersonSplit({ ...session, inPersonResumeDate: '2027-12-01' }));
  assert.ok(validateInPersonSplit({ ...session, inPersonFirstEndDate: null }));
  const continuous = { inPersonStartDate: '2027-02-08', inPersonEndDate: '2027-02-18' };
  assert.equal(formatSplitInPersonPeriod(continuous), null);
  assert.deepEqual(inPersonPeriods(continuous), [{ start: '2027-02-08', end: '2027-02-18' }]);
  assert.equal(getSessionSeatAvailability({ status: 'COMING_SOON', seatsTotal: 12 }).count, null);
  assert.equal(planningRegistrationAction({ status: 'COMING_SOON' }).kind, 'opening');
});
