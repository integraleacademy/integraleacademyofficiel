import { test } from 'node:test';
import assert from 'node:assert/strict';
import { arrivalSource, linkAction } from '../src/lib/audience';
import { POST } from '../src/app/api/audience/route';

const origin = 'https://integraleacademy.com';
function event(data: object, headers: Record<string, string> = {}) {
  return new Request(origin + '/api/audience', { method: 'POST', headers: {
    origin, host: 'integraleacademy.com', 'content-type': 'application/json', 'user-agent': 'iPhone Mobile', ...headers,
  }, body: JSON.stringify(data) });
}

test('sources and actions discard precise addresses', () => {
  assert.equal(arrivalSource('https://www.google.fr/search?q=personne'), 'google');
  assert.equal(arrivalSource('https://www.google.fr.other.example'), 'other');
  assert.equal(linkAction(new URL('tel:0123456789'), null, false), 'phone');
  assert.equal(linkAction(new URL(origin+'/demande-informations-formations?gclid=private'), null, false), 'information');
});

test('accepts only official pages and relays bounded aggregate dimensions', async t => {
  const prior = process.env.SITE_AUDIENCE_INGEST_KEY;
  process.env.SITE_AUDIENCE_INGEST_KEY = 'test-only';
  t.after(() => { if (prior === undefined) delete process.env.SITE_AUDIENCE_INGEST_KEY; else process.env.SITE_AUDIENCE_INGEST_KEY = prior; });
  const calls: RequestInit[] = [];
  t.mock.method(globalThis, 'fetch', async (_url: string, init: RequestInit) => {
    calls.push(init); return new Response(null, { status: 204 });
  });
  const view = { page: '/bts/mos', kind: 'view', source: 'google', email: 'never-forward', gclid: 'never-forward' };
  assert.equal((await POST(event(view, { origin: 'https://test-integrale-academy-officiel.onrender.com' }))).status, 403);
  assert.equal((await POST(event(view, { dnt: '1' }))).status, 204);
  assert.equal((await POST(event({ ...view, page: '/admin/ia' }))).status, 400);
  assert.equal(calls.length, 0);
  assert.equal((await POST(event(view))).status, 204);
  assert.deepEqual(JSON.parse(String(calls[0].body)), { page: '/bts/mos', label: 'BTS MOS', kind: 'view', device: 'mobile', source: 'google' });
  assert.equal((await POST(event({page:'/bts/mos', kind:'click', action:'phone', zone:'footer', target:'/arbitrary/token'}))).status, 204);
  assert.equal(JSON.parse(String(calls[1].body)).target, '');
  assert.equal((await POST(event({page:'/bts/mos', kind:'lead', action:'bts_brochure'}))).status, 204);
  assert.equal(JSON.parse(String(calls[2].body)).kind, 'lead');
});
