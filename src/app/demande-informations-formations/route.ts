import { createHmac, randomBytes } from 'node:crypto';
import { audiencePage } from '@/lib/audience-pages';
import { audienceExcluded, matchesCourseForm, publicOrigins } from '@/lib/audience';
import { NextRequest, NextResponse } from 'next/server';
import { AD_CHOICE_COOKIE, adSessionForRequest, AD_SESSION_COOKIE, crmFormDestination, readAdClick } from '@/lib/google-ad-click';

export const dynamic = 'force-dynamic';

export function GET(request: NextRequest) {
  const session = adSessionForRequest(request.headers, request.cookies.get(AD_SESSION_COOKIE)?.value, request.cookies.get(AD_CHOICE_COOKIE)?.value);
  const destination = crmFormDestination(request.nextUrl.searchParams, session);
  const key = process.env.VTC_FUNNEL_KEY;
  const host = request.headers.get('host') || request.nextUrl.host;
  const params = request.nextUrl.searchParams;
  const page = params.get('suivi_formation') || '';
  const vtc = params.get('suivi_vtc') === '1' && destination.searchParams.get('formation') === 'VTC';
  if (key && publicOrigins.includes(`https://${host.toLowerCase()}`) && !audienceExcluded(request.headers)
      && (vtc || (audiencePage(page) && matchesCourseForm(page, new URL(request.nextUrl.pathname + request.nextUrl.search, `https://${host}`))))) {
    const value = `${Math.floor(Date.now() / 1000)}.${randomBytes(16).toString('hex')}`;
    const purpose = vtc ? 'vtc-form-v1' : `course-form-v1:${page}`;
    const signature = createHmac('sha256', key).update(`${purpose}:${value}`).digest('hex');
    // Keep references out of CRM query strings and access logs.
    destination.hash = vtc ? `vtc_form=${value}.${signature}` : `course_form=${page}.${value}.${signature}`;
  }
  // A legacy ad can land on Contact before the candidate has seen the website banner.
  // Keep the click in this browser only until the explicit choice on the final screen.
  // No query parameter, server request to the CRM, tag or cookie contains this pending click.
  const incoming = readAdClick(params);
  if (session === undefined && incoming && params.get('entree') === 'contact' &&
      publicOrigins.includes(`https://${host.toLowerCase()}`) && !audienceExcluded(request.headers)) {
    destination.searchParams.set('ia_ads', 'ask');
    const fragment = new URLSearchParams(destination.hash.slice(1));
    fragment.set('ia_pending', incoming.key + '.' + incoming.value);
    destination.hash = fragment.toString();
  }
  return NextResponse.redirect(destination, {
    status: 302,
    headers: { 'Cache-Control': 'private, no-store', 'Referrer-Policy': 'no-referrer', 'X-Robots-Tag': 'noindex' },
  });
}
