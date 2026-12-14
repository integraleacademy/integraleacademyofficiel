import { isVtcRegistrationOpen } from '@/data/vtc';
import { practicalFilingDate } from '@/lib/planning-data';
import { planningSsiapCourse } from '@/lib/planning-ssiap';
import { inPersonPeriods, parisDateKey, type PublicSessionLike } from '@/lib/public-sessions';
import { isPublishedCampus, sessionMatchesLocation } from '@/lib/session-location-filter';

export const codes = ['aps', 'a3p', 'ssiap-1', 'ssiap-3', 'desp', 'vtc'] as const;
export type Code = (typeof codes)[number];
export function isCode(value: string): value is Code {
  return codes.some(code => code === value);
}

type Day = string | Date | null;
export type Session = PublicSessionLike & {
  title?: string;
  examDate?: Day;
  vtcDates?: { deadline?: Day; theory?: Day; practical?: Day; practicalDeadline?: Day };
};
export type Row = {
  start: string; end: string; exam: string; campus: string;
  remote: string[]; site: string[][];
  withSst: string; withoutSst: string;
  deadline: string; practicalDeadline: string;
};

function key(date?: Day) {
  if (!date) return '';
  const value = new Date(date);
  return Number.isNaN(+value) ? '' : parisDateKey(value);
}

function matches(code: Code, session: Session) {
  const slug = session.training?.slug || '';
  if (code === 'ssiap-1' || code === 'ssiap-3') return planningSsiapCourse(session) === code;
  if (code === 'desp') return ['desp', 'desp-dssp', 'desp-initial'].includes(slug) && !/\bVAE\b/i.test(session.title || '');
  if (code === 'a3p') return ['a3p', 'apr', 'a3p-apr'].includes(slug);
  return slug === code;
}

// Consume the very same public rows as /planning. Keep full sessions, which
// still accept a waiting list. Do not copy any free text from the catalogue.
export function calendarRows(code: Code, sessions: readonly Session[], now: Date): Row[] {
  const rows: Row[] = [];
  const today = parisDateKey(now);
  for (const s of sessions) {
    if (!s.training?.isActive || s.status === 'HIDDEN' || !isPublishedCampus(s) || !matches(code, s)) continue;
    const vtc = code === 'vtc';
    const start = key(vtc ? s.vtcDates?.theory ?? s.endDate : s.startDate);
    const deadline = vtc ? key(s.vtcDates?.deadline ?? s.startDate) : '';
    if (vtc ? !deadline || !isVtcRegistrationOpen(deadline, now) : !start || start < today) continue;
    const end = key(s.endDate), exam = key(vtc ? s.vtcDates?.practical ?? s.examDate : s.examDate);
    const campus = sessionMatchesLocation(s, 'paris') ? 'Paris'
      : sessionMatchesLocation(s, 'cote-azur') ? 'Puget' : 'À préciser';
    const row: Row = {
      start, end, exam, campus, deadline,
      practicalDeadline: vtc ? key(s.vtcDates?.practicalDeadline ?? practicalFilingDate(start, exam)) : '',
      remote: [key(s.remoteStartDate), key(s.remoteEndDate)],
      site: inPersonPeriods(s).map(period => [key(period.start), key(period.end)]),
      withSst: '', withoutSst: '',
    };
    if (code === 'ssiap-1') {
      const field = /\bavec\s+SST\b/i.test(s.title || '') ? 'withSst' : 'withoutSst';
      // Two separate start dates, one class. Never pair different campuses,
      // exam dates, or two offers of the same formula.
      const partner = end && rows.find(r => !r[field] && r.campus === campus && r.end === end && r.exam === exam);
      if (partner) {
        partner[field] = start;
        if (start < partner.start) partner.start = start;
        continue;
      }
      row[field] = start;
    }
    rows.push(row);
  }
  return rows.sort((a, b) => (a.start || a.deadline).localeCompare(b.start || b.deadline)
    || a.campus.localeCompare(b.campus) || a.end.localeCompare(b.end));
}

const monthName = new Intl.DateTimeFormat('fr-FR', { timeZone: 'Europe/Paris', month: 'long' });
const capital = (value: string) => value[0].toUpperCase() + value.slice(1);
export function month(date: string) {
  return monthName.format(new Date(date));
}

export function calendarYears(rows: readonly Row[]) {
  const first = rows[0], last = rows[rows.length-1];
  const from = (first?.start || first?.deadline || '2027').slice(0, 4);
  const to = (last?.start || last?.deadline || from).slice(0, 4);
  return from === to ? from : from + '-' + to;
}

export function monthList(rows: Row[]) {
  if (!rows.length) return 'Consultez le planning pour les prochaines dates';
  const byYear = new Map<string, Set<string>>();
  for (const row of rows) {
    const date = row.start || row.deadline;
    const year = date.slice(0, 4);
    if (!byYear.has(year)) byYear.set(year, new Set());
    byYear.get(year)!.add(month(date));
  }
  const list = new Intl.ListFormat('fr-FR', { type: 'conjunction' });
  const label = [...byYear].map(([year, months]) =>
    capital(list.format([...months])) + (byYear.size > 1 ? ' ' + year : '')).join(' · ');
  return label.length > 78 ? 'Toutes les dates figurent dans le calendrier en page 6' : label;
}

export function formattedRow(code: Code, row: Row, year: string) {
  const { start, end, exam, remote, site } = row;
  const numeric = (date: string, full = false) => !date ? 'À préciser' :
    date.slice(8) + '/' + date.slice(5, 7) + (full || !date.startsWith(year + '-') ? '/' + date.slice(0, 4) : '');
  const literal = (date: string) => !date || !date.startsWith(year + '-') ? numeric(date)
    : (date.slice(8) === '01' ? '1er' : Number(date.slice(8))) + ' ' + month(date);
  const period = ([a, b]: string[]) => a && b ? numeric(a) + ' – ' + numeric(b) : 'À préciser';
  const label = start ? capital(month(start)) : 'À préciser';
  if (code === 'vtc') return [label, numeric(row.deadline, true), numeric(start, true),
    row.practicalDeadline ? numeric(row.practicalDeadline, true) : 'À confirmer', numeric(exam, true)];
  if (code === 'ssiap-1') return [label, row.withSst ? numeric(row.withSst, true) : '—',
    row.withoutSst ? numeric(row.withoutSst, true) : '—', numeric(end, true), numeric(exam, true)];
  if (code === 'a3p' || code === 'ssiap-3') return [label, literal(start), literal(end), literal(exam)];
  const location = code === 'desp' ? row.campus : label;
  // A new cohort may be published before the two delivery periods are set.
  // Show its actual overall dates, without inventing a split.
  const total = 'Du ' + numeric(start) + ' au ' + numeric(end);
  if (!remote.every(Boolean) && !site.length) return [location, '', total + ' · répartition à préciser', numeric(exam)];
  const dates = remote.every(Boolean) && site.length ? '' : '\n' + total;
  return [location + dates, period(remote), site.map(period).join('\n') || 'À préciser', numeric(exam)];
}
