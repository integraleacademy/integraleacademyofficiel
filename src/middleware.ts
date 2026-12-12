import { NextRequest, NextResponse } from 'next/server';
import { AD_CHOICE_COOKIE, adSessionForRequest, AD_SESSION_COOKIE, grantedAdSession, readAdClick, readAdSession } from './lib/google-ad-click';

const ADMIN_SESSION_COOKIE='ia_admin_session';
const protectedAdminPaths=new Set(['/admin/ia','/admin/ia/formations','/admin/ia/sessions','/admin/ia/leads']);
const publicPrefixes=['/_next','/static'];
const publicAdminApiPaths=new Set(['/api/admin/login','/api/admin/logout','/api/admin/auth-health']);

function isStaticFile(pathname:string){return pathname==='/favicon.ico' || /\.[\w-]+$/.test(pathname);}

export function middleware(request:NextRequest){
  const {pathname}=request.nextUrl;
  if(publicPrefixes.some(prefix=>pathname.startsWith(prefix)) || isStaticFile(pathname) || publicAdminApiPaths.has(pathname) || pathname==='/admin/ia/login'){
    return NextResponse.next();
  }
  if(protectedAdminPaths.has(pathname) && !request.cookies.has(ADMIN_SESSION_COOKIE)){
    return NextResponse.redirect(new URL('/admin/ia/login',request.url));
  }
  const response = NextResponse.next();
  const click = readAdClick(request.nextUrl.searchParams);
  const session = adSessionForRequest(request.headers, request.cookies.get(AD_SESSION_COOKIE)?.value, request.cookies.get(AD_CHOICE_COOKIE)?.value);
  if (click && readAdSession(session).choice === 'granted') {
    response.cookies.set(AD_SESSION_COOKIE, grantedAdSession(click), { path: '/', sameSite: 'lax', secure: request.nextUrl.protocol === 'https:' });
    response.headers.set('Cache-Control', 'private, no-store');
  }
  return response;
}

export const config = {
  matcher: [
    '/admin/ia/:path*', '/api/admin/:path*', '/_next/:path*', '/favicon.ico',
    {
      source: '/((?!api/|admin/|_next/|.*\\.).*)',
      has: [{ type: 'cookie', key: 'ia_ads_session' }],
      missing: [{ type: 'header', key: 'next-router-prefetch' }, { type: 'header', key: 'purpose', value: 'prefetch' }],
    },
  ],
};
