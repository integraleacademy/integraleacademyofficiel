import { testOrigin } from '@/lib/qualification/environment';
import { isCourse } from '@/lib/qualification/model';
import { prune, record, totals, validEvent, type Visits } from '@/lib/qualification/progress';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

// One TEST instance only. Short-lived counters deliberately independent of the production database.
// Next may reload route modules independently. Reuse the same store for this process.
const runtimeState = globalThis as typeof globalThis & { iaTrialVisits?: Visits };
const visits = runtimeState.iaTrialVisits ??= {};
const headers = { 'Cache-Control': 'private, no-store', 'X-Robots-Tag': 'noindex, nofollow' };

export function GET(request: Request) {
  if (!testOrigin(request.headers.get('host'))) return new Response(null, { status: 404 });
  const course = new URL(request.url).searchParams.get('formation');
  if (course && !isCourse(course)) return new Response(null, { status: 400 });
  const now = Date.now();
  prune(visits, now);
  return Response.json(totals(visits, now, isCourse(course) ? course : undefined), { headers });
}

export async function POST(request: Request) {
  const origin = testOrigin(request.headers.get('host'));
  if (!origin || request.headers.get('origin') !== origin) return new Response(null, { status: 403 });
  if (request.headers.get('content-type')?.split(';')[0] !== 'application/json' ||
      Number(request.headers.get('content-length') ?? 0) > 512) return new Response(null, { status: 400 });
  const data = await request.json().catch(() => null);
  if (!validEvent(data)) return new Response(null, { status: 400 });
  const now = Date.now();
  prune(visits, now);
  record(visits, data, now);
  return new Response(null, { status: 204, headers });
}
