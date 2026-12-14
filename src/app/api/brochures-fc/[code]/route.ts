import { calendarRows, isCode, type Code } from '@/lib/brochures-fc/calendar';
import { renderBrochure } from '@/lib/brochures-fc/render';
import { loadPlanningSessions } from '@/lib/planning-sessions';
import { parisDateKey } from '@/lib/public-sessions';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

// Read the planning on each request. Share in-flight renders, keeping at most
// one edition per course. Never serve yesterday's PDF after a schedule change.
const editions = new Map<Code, { key: string; pdf: Promise<Uint8Array> }>();
const noCache = 'private, no-store, max-age=0, must-revalidate';

export async function GET(_request: Request, { params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;
  if (!isCode(code)) return new Response(null, { status: 404 });
  try {
    const sessions = await loadPlanningSessions({ includeBts: false });
    const now = new Date();
    const today = parisDateKey(now);
    const rows = calendarRows(code, sessions, now);
    const key = JSON.stringify([today, rows]);
    let edition = editions.get(code);
    if (!edition || edition.key !== key) {
      const pdf = renderBrochure(code, rows, today).catch(error => {
        if (editions.get(code)?.pdf === pdf) editions.delete(code);
        throw error;
      });
      edition = { key, pdf };
      editions.set(code, edition);
    }
    const bytes = await edition.pdf;
    return new Response(bytes, { headers: {
      'Content-Type': 'application/pdf',
      'Content-Disposition': 'inline; filename="brochure-' + code + '-2027.pdf"',
      'Content-Length': String(bytes.byteLength),
      'Cache-Control': noCache,
      'X-Content-Type-Options': 'nosniff',
      'X-Brochure-Sessions': String(rows.length),
    } });
  } catch (error) {
    console.error('FC brochure unavailable', code, error instanceof Error ? error.name : 'unknown');
    return new Response('Brochure temporairement indisponible. Merci de réessayer dans un instant.', {
      status: 503, headers: { 'Retry-After': '30', 'Cache-Control': noCache },
    });
  }
}
