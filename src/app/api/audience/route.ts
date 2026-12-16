import { randomBytes } from 'node:crypto';
import { actions, audienceExcluded, confirmations, courseConfirmations, isCoursePage, placements, publicOrigins, sources } from '@/lib/audience';
import { audiencePage } from '@/lib/audience-pages';
import { isAllowedAdminOrigin } from '@/lib/admin/request-origin';

const receiver = 'https://plateformegestion.onrender.com/api/integrations/audience-site';
const visitorCookie = 'ia_audience_visitor';
const cookieOptions = '; Path=/api/audience; HttpOnly; Secure; SameSite=Strict; Max-Age=';
function finish(status: number, cookie?: string) {
  const headers = new Headers({ 'Cache-Control': 'no-store' });
  if (cookie) headers.set('Set-Cookie', cookie);
  return new Response(null, { status, headers });
}
function officialRequest(request: Request) {
  return publicOrigins.includes(request.headers.get('origin') || '') && isAllowedAdminOrigin(request);
}
function member<T extends string>(choices: readonly T[], value: unknown): value is T {
  return choices.some(choice => choice === value);
}

function safeEvent(raw: Record<string, unknown>, agent: string) {
  const { kind, page, action, zone, target, source } = raw;
  const label = audiencePage(page);
  if (!label || typeof page !== 'string') return;
  if (kind === 'presence') return { kind, page };
  if (kind === 'view' && member(sources, source)) {
    const device = /iPad|Tablet|Android(?!.*Mobile)/i.test(agent) ? 'tablet' : /Mobile|iPhone|Android/i.test(agent) ? 'mobile' : 'desktop';
    return { kind, page, label, device, source };
  }
  if ((kind === 'lead' && member(confirmations, action)) || (kind === 'start' && member(courseConfirmations, action))) {
    const course = typeof target === 'string' && audiencePage(target) && isCoursePage(target)
      && (action === 'planning' || (action === 'bts_brochure' && target.startsWith('/bts/'))) ? target : '';
    return { kind, page, label, action, target: course };
  }
  if (kind === 'click' && member(actions, action) && member(placements, zone)) {
    const targetLabel = audiencePage(target);
    return { kind, page, label, action, zone, target: targetLabel ? target : '', targetLabel: targetLabel || '' };
  }
}

async function smallJson(request: Request) {
  const reader = request.body?.getReader();
  if (!reader) return null;
  let length = 0;
  let text = '';
  const decoder = new TextDecoder();
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    length += value.length;
    if (length > 1600) { await reader.cancel(); return null; }
    text += decoder.decode(value, { stream: true });
  }
  return JSON.parse(text + decoder.decode());
}

export async function POST(request: Request) {
  if (!officialRequest(request)) return finish(403);
  const agent = request.headers.get('user-agent') || '';
  if (audienceExcluded(request.headers)) return finish(204);
  if (!request.headers.get('content-type')?.startsWith('application/json')) return finish(415);
  if (Number(request.headers.get('content-length')) > 1600) return finish(413);
  let raw;
  try { raw = await smallJson(request); } catch { return finish(400); }
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return finish(400);
  const event = safeEvent(raw, agent);
  if (!event) return finish(400);
  const key = process.env.SITE_AUDIENCE_INGEST_KEY;
  if (!key) return finish(503);
  let payload: object = event;
  if (event.kind === 'presence') {
    const cookie = (request.headers.get('cookie') || '').split(';')
      .map(value => value.trim()).find(value => value.startsWith(visitorCookie + '='));
    const visitor = cookie?.slice(visitorCookie.length + 1);
    if (!visitor || !/^[0-9a-f]{32}$/.test(visitor)) {
      // Count only after the browser returns the cookie. Blocked storage must not inflate the figures.
      return finish(201, visitorCookie + '=' + randomBytes(16).toString('hex') + cookieOptions + 31536000);
    }
    payload = { ...event, visitor };
  }
  try {
    const delivery = await fetch(receiver, { method: 'POST', cache: 'no-store', redirect: 'error',
      headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + key },
      body: JSON.stringify(payload), signal: AbortSignal.timeout(6000),
    });
    return finish(delivery.status === 204 ? 204 : 503);
  } catch { return finish(503); }
}

export async function DELETE(request: Request) {
  if (!officialRequest(request)) return finish(403);
  return finish(204, visitorCookie + '=' + cookieOptions + '0');
}
