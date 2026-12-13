import { formationCode } from '@/lib/contact-request';
import { getVtcPlanningSessions } from '@/lib/planning-data';
import { computedSeats, formatSessionNumericDate, formatSessionPeriod, isPublicUpcomingSession } from '@/lib/public-sessions';
import { sessionMatchesLocation } from '@/lib/session-location-filter';
import { ssiapSessionFormula } from '@/lib/ssiap-registration';
import { isCourse, type DateChoice } from './model';

export function availableDates(sessions: Parameters<typeof getVtcPlanningSessions>[1] = []): DateChoice[] {
  const exams = getVtcPlanningSessions(new Date(), sessions.filter(row => row.training?.slug === 'vtc'));
  const upcoming = sessions.filter(row => row.training?.slug !== 'vtc' && isPublicUpcomingSession(row));
  const result: DateChoice[] = [];
  for (const row of [...upcoming, ...exams].sort((a, b) => +new Date(a.startDate) - +new Date(b.startDate))) {
    const course = formationCode(row.training?.slug);
    if (!isCourse(course) || course === 'DESP_VAE' || !row.id || computedSeats(row) === 0 || row.status === 'COMING_SOON') continue;
    const paris = sessionMatchesLocation(row, 'paris');
    if (paris ? course !== 'DESP_INIT' : !sessionMatchesLocation(row, 'cote-azur')) continue;
    const formula = course === 'SSIAP' ? ssiapSessionFormula(row.title) : undefined;
    const exam = formatSessionNumericDate(row.examDate);
    const vtc = course === 'VTC';
    const details = vtc
      ? ['Inscription avant le ' + formatSessionNumericDate(row.startDate), exam && 'Pratique la semaine du ' + exam]
      : [formula && (formula === 'ssiap-1-sst' ? 'Avec SST' : 'Sans SST'), exam && 'Examen le ' + exam];
    result.push({
      id: String(row.id), course, campus: paris ? 'paris' : 'cote_azur',
      period: vtc ? 'Théorie le ' + formatSessionNumericDate(row.endDate) : formatSessionPeriod(row.startDate, row.endDate),
      detail: details.filter(Boolean).join(' · '), formula,
    });
  }
  return result;
}
