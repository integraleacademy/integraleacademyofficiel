import { actions, confirmations, placements, publicOrigins, sources } from '@/lib/audience';
import { audiencePage } from '@/lib/audience-pages';
import { isAllowedAdminOrigin } from '@/lib/admin/request-origin';

const receiver = 'https://plateformegestion.onrender.com/api/integrations/audience-site';
const finish = (status: number) => new Response(null, { status, headers: { 'Cache-Control': 'no-store' } });
function member<T extends string>(choices: readonly T[], value: unknown): value is T {
  return choices.some(choice => choice === value);
}

function safeEvent(raw: Record<string, unknown>, agent: string) {
  const { kind, page, action, zone, target, source } = raw;
  const label = audiencePage(page);
  if (!label || typeof page !== 'string') return;
  if (kind === 'view' && member(sources, source)) {
    const device = /iPad|Tablet|Android(?!.*Mobile)/i.test(agent) ? 'tablet' : /Mobile|iPhone|Android/i.test(agent) ? 'mobile' : 'desktop';
    return { kind, page, label, device, source };
  }
  if (kind === 'lead' && member(confirmations, action)) return { kind, page, label, action };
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
  const origin = request.headers.get('origin') || '';
  if (!publicOrigins.includes(origin) || !isAllowedAdminOrigin(request)) return finish(403);
  const agent = request.headers.get('user-agent') || '';
  if (request.headers.get('sec-gpc') === '1' || request.headers.get('dnt') === '1' || /bot\b|crawler|spider|preview|lighthouse|headless/i.test(agent)) return finish(204);
  if (!request.headers.get('content-type')?.startsWith('application/json')) return finish(415);
  if (Number(request.headers.get('content-length')) > 1600) return finish(413);
  let raw;
  try { raw = await smallJson(request); } catch { return finish(400); }
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return finish(400);
  const event = safeEvent(raw, agent);
  if (!event) return finish(400);
  const key = process.env.SITE_AUDIENCE_INGEST_KEY;
  if (!key) return finish(503);
  try {
    const delivery = await fetch(receiver, { method: 'POST', cache: 'no-store', redirect: 'error',
      headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + key },
      body: JSON.stringify(event), signal: AbortSignal.timeout(6000),
    });
    return finish(delivery.status === 204 ? 204 : 503);
  } catch { return finish(503); }
}
