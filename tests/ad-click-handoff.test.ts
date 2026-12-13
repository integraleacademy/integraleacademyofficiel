import assert from 'node:assert/strict';
import test from 'node:test';
import { NextRequest } from 'next/server';
import { GET } from '../src/app/demande-informations-formations/route';
import { middleware } from '../src/middleware';
import { AD_SESSION_COOKIE, grantedAdSession, readAdClick } from '../src/lib/google-ad-click';
import { CRM_INFORMATION_REQUEST_URL, DESP_VAE_REQUEST_URL, informationRequestHref } from '../src/lib/contact-request';

const origin = 'https://integraleacademyofficiel-1.onrender.com';
function request(path: string, value?: string) {
  const request = new NextRequest(new URL(path, origin));
  if (value) request.cookies.set(AD_SESSION_COOKIE, value);
  return request;
}
function destination(path: string, cookie?: string) {
  const response = GET(request(path, cookie));
  assert.equal(response.status, 302);
  assert.match(response.headers.get('cache-control')!, /private, no-store/);
  const target = new URL(response.headers.get('location')!);
  assert.equal(target.origin + target.pathname, CRM_INFORMATION_REQUEST_URL);
  return target.searchParams;
}

test('le clic accepté sur une page arrive au CRM après plusieurs pages et garde la session choisie', () => {
  const landing = request('/?gclid=AbC%2Bz%3D-12', 'granted');
  const cookie = middleware(landing).cookies.get(AD_SESSION_COOKIE)!.value;
  for (const page of ['/faq', '/formations-securite/aps', '/contact']) {
    assert.equal(middleware(request(page, cookie)).cookies.get(AD_SESSION_COOKIE), undefined);
  }
  const action = informationRequestHref({ formation: 'aps', session: 'janvier' });
  assert.deepEqual(Object.fromEntries(destination(action, cookie)), { formation: 'APS', session: 'janvier', gclid: 'AbC+z=-12' });
  const later = middleware(request('/vtc?gclid=Second', cookie)).cookies.get(AD_SESSION_COOKIE)!.value;
  assert.equal(destination(action, later).get('gclid'), 'Second');
});

test('acceptation, refus et absence de clic restent distincts et les liens ne transmettent que les paramètres prévus', () => {
  const params = new URLSearchParams('gclid=Case_A-9');
  assert.equal(middleware(request('/?gclid=Case_A-9')).cookies.getAll().length, 0);
  assert.equal(destination('/demande-informations-formations', grantedAdSession(readAdClick(params))).get('gclid'), 'Case_A-9');
  assert.deepEqual(Object.fromEntries(destination('/demande-informations-formations')), { ia_ads: 'off' });
  assert.deepEqual(Object.fromEntries(destination('/demande-informations-formations?gclid=Unapproved&formation=APS')), { formation: 'APS', ia_ads: 'off' });
  assert.equal(middleware(request('/vtc?gclid=Ignored', 'denied')).cookies.getAll().length, 0);
  assert.deepEqual(Object.fromEntries(destination('/demande-informations-formations?gclid=ABC&mail=test&redirect=https://example.com', 'denied')), { ia_ads: 'off' });
  assert.equal(destination('/demande-informations-formations?wbraid=Another', grantedAdSession(readAdClick(params))).has('gclid'), false);
});

test('le CRM reçoit le choix DESP VAE sans session et ne reçoit le clic publicitaire qu’avec accord', () => {
  const click = readAdClick(new URLSearchParams('gclid=TestConsentement'));
  assert.deepEqual(Object.fromEntries(destination(DESP_VAE_REQUEST_URL, grantedAdSession(click))),
    { formation: 'DESP_VAE', gclid: 'TestConsentement' });
  for (const choice of [undefined, 'denied']) {
    assert.deepEqual(Object.fromEntries(destination(DESP_VAE_REQUEST_URL, choice)),
      { formation: 'DESP_VAE', ia_ads: 'off' });
  }
});
