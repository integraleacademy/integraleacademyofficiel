import assert from 'node:assert/strict';
import test from 'node:test';
import { trainingSessionAction } from '../src/lib/training-session-action';

const booking = { href: '/contact?formation=ssiap-1', label: 'Réserver ma place' };

test('a full session with published alternatives links to the dates on the current course page', () => {
  assert.deepEqual(trainingSessionAction(true, 2, booking), {
    href: '#dates-tarifs',
    label: 'Voir les prochaines sessions',
  });
});

test('a single full session offers an alert through the course contact', () => {
  assert.deepEqual(trainingSessionAction(true, 1, booking), {
    href: booking.href,
    label: 'Être alerté de la prochaine session',
  });
});

test('open sessions and courses awaiting dates keep their own actions', () => {
  assert.deepEqual(trainingSessionAction(false, 3, booking), booking);
  const enquire = { href: '/contact', label: 'Recevoir les prochaines dates' };
  assert.deepEqual(trainingSessionAction(false, 0, enquire), enquire);
});
