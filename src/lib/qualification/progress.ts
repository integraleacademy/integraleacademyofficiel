import { courseFields, isCourse, isField, questions, type Course, type Field } from './model';

export const statsUrl = '/api/parcours-formation';
export type VisitEvent = {
  id: string; seq: number; field: Field; course: Course | null; state: 'view' | 'leave' | 'finish';
};
export type Visit = Omit<VisitEvent, 'id'> & { seen: Field[]; updated: number };
export type Visits = Record<string, Visit>;
export const idleLimit = 30 * 60 * 1000;
const lifetime = 7 * 24 * 60 * 60 * 1000;
const capacity = 2000;

export function validEvent(value: unknown): value is VisitEvent {
  if (!value || typeof value !== 'object') return false;
  const event = value as VisitEvent;
  return Object.keys(value).length === 5 &&
    typeof event.id === 'string' && /^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/.test(event.id) &&
    Number.isSafeInteger(event.seq) && event.seq > 0 && event.seq < 100000 &&
    (event.course === null || isCourse(event.course)) && isField(event.field) &&
    (event.state === 'view' || event.state === 'leave' ||
      (event.state === 'finish' && event.field === 'accord_transmission' && event.course !== null));
}

export function prune(visits: Visits, now: number) {
  for (const [id, visit] of Object.entries(visits)) {
    if (visit.updated <= now - lifetime) delete visits[id];
  }
}

export function record(visits: Visits, event: VisitEvent, now: number) {
  const { id, seq, field, state, course } = event;
  const old = visits[id];
  // Beacon and keepalive requests can arrive in either order. Never reopen a finished form.
  if (old && (old.state === 'finish' || seq <= old.seq)) {
    if (seq < old.seq && state === 'view' && (old.course === course || !courseFields.includes(field)) && !old.seen.includes(field)) old.seen.push(field);
    return;
  }
  if (!old && Object.keys(visits).length >= capacity) {
    const oldest = Object.keys(visits).reduce((a, b) => visits[a].updated <= visits[b].updated ? a : b);
    delete visits[oldest];
  }
  // A change of course must not attribute an earlier CNAPS question to VTC, for example.
  const seen = old && old.course !== course ? old.seen.filter(key => !courseFields.includes(key)) : old?.seen ?? [];
  if (!seen.includes(field)) seen.push(field);
  visits[id] = { seq, field, course, state, seen, updated: now };
}

export function totals(visits: Visits, now: number, course?: Course) {
  const rows = (Object.keys(questions) as Field[]).map(field => ({ field, views: 0, exits: 0, active: 0 }));
  let opened = 0, finished = 0, exits = 0, active = 0;
  for (const v of Object.values(visits)) {
    if (v.updated <= now - lifetime || (course && course !== v.course)) continue;
    opened++;
    const done = v.state === 'finish';
    const left = !done && (v.state === 'leave' || now - v.updated >= idleLimit);
    if (done) finished++;
    else if (left) exits++;
    else active++;
    for (const row of rows) {
      if (v.seen.includes(row.field)) row.views++;
      if (v.field === row.field && !done) {
        if (left) row.exits++;
        else row.active++;
      }
    }
  }
  return { opened, finished, exits, active, rows };
}
export type Summary = ReturnType<typeof totals>;
