import { NextRequest, NextResponse } from 'next/server';
import { AD_SESSION_COOKIE, crmFormDestination } from '@/lib/google-ad-click';

export const dynamic = 'force-dynamic';

export function GET(request: NextRequest) {
  const destination = crmFormDestination(request.nextUrl.searchParams, request.cookies.get(AD_SESSION_COOKIE)?.value);
  return NextResponse.redirect(destination, {
    status: 302,
    headers: { 'Cache-Control': 'private, no-store', 'Referrer-Policy': 'no-referrer', 'X-Robots-Tag': 'noindex' },
  });
}
