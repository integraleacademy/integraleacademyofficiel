import { detailedCalendarCourse, type CalendarCandidate } from './detailed-calendar-eligibility';
import { formatSessionDate, parisDateKey } from './public-sessions';

export type KickoffSession = CalendarCandidate & {
  startDate?: string | Date | null;
  datePrecision?: string | null;
};

// A first-day appointment can overlap the remote period. It does not move
// the dates of the remote course or the subsequent classroom sessions.
export function sessionKickoff(session: KickoffSession) {
  if (!session.startDate || session.datePrecision === 'month') return null;
  const course = detailedCalendarCourse(session);
  if (course !== 'aps' && course !== 'desp-initial') return null;
  const start = new Date(session.startDate);
  if (!Number.isFinite(+start)) return null;
  return {
    date: parisDateKey(start),
    label: '1er jour · ' + formatSessionDate(start),
    title: course === 'aps'
      ? 'Réunion de démarrage en présentiel au centre de formation'
      : 'Réunion de démarrage en visioconférence sur Zoom',
    icon: course === 'aps' ? 'location' as const : 'screen' as const,
  };
}
