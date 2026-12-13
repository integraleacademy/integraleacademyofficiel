import { NextRequest, NextResponse } from 'next/server';
import { AD_SESSION_COOKIE, crmFormDestination } from '@/lib/google-ad-click';
import { testOrigin } from '@/lib/qualification/environment';
import { informationRequestHref } from '@/lib/contact-request';

export const dynamic = 'force-dynamic';

export function GET(request: NextRequest) {
  const origin = testOrigin(request.headers.get('host'));
  const params = request.nextUrl.searchParams;
  // No CRM handoff, ad identifiers or arbitrary return URLs during a test.
  const destination = origin
    ? new URL(informationRequestHref({
        formation: params.get('formation') ?? undefined, session: params.get('session') ?? undefined,
        formule: params.get('formule') ?? undefined, periode: params.get('periode') ?? undefined,
      }), origin)
    : crmFormDestination(params, request.cookies.get(AD_SESSION_COOKIE)?.value);
  if (origin) destination.pathname += '/essai';
  return NextResponse.redirect(destination, {
    status: 302,
    headers: { 'Cache-Control': 'private, no-store', 'Referrer-Policy': 'no-referrer', 'X-Robots-Tag': 'noindex' },
  });
}
