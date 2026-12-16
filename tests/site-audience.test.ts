import { test } from 'node:test';
import assert from 'node:assert/strict';
import { arrivalSource, linkAction } from '../src/lib/audience';
import { DELETE, POST } from '../src/app/api/audience/route';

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

test('presence counts only a returned first-party cookie and never renews it', async t => {
  const prior = process.env.SITE_AUDIENCE_INGEST_KEY;
  process.env.SITE_AUDIENCE_INGEST_KEY = 'test-only';
  t.after(() => { if (prior === undefined) delete process.env.SITE_AUDIENCE_INGEST_KEY; else process.env.SITE_AUDIENCE_INGEST_KEY = prior; });
  const deliveries: object[] = [];
  t.mock.method(globalThis, 'fetch', async (_url: string, init: RequestInit) => {
    deliveries.push(JSON.parse(String(init.body))); return new Response(null, { status: 204 });
  });
  const ping = { page: '/bts/mos', kind: 'presence', visitor: 'ignore-body', email: 'ignore-body' };
  const excludedHeaders: Record<string, string>[] = [{ 'sec-gpc': '1' }, { dnt: '1' }, { 'user-agent': 'ExampleBot' }];
  for (const headers of excludedHeaders) {
    const ignored = await POST(event(ping, headers));
    assert.equal(ignored.status, 204);
    assert.equal(ignored.headers.get('set-cookie'), null);
  }
  assert.equal((await POST(event({ ...ping, page: '/admin' }))).status, 400);
  const issued = await POST(event(ping));
  assert.equal(issued.status, 201);
  const cookie = issued.headers.get('set-cookie')!;
  assert.match(cookie, /^ia_audience_visitor=[a-f0-9]{32}; Path=\/api\/audience; HttpOnly; Secure; SameSite=Strict; Max-Age=31536000$/);
  assert.equal((await POST(event(ping))).status, 201);
  assert.equal(deliveries.length, 0);
  const pair = cookie.split(';')[0];
  const counted = await POST(event(ping, { cookie: pair }));
  assert.equal(counted.status, 204);
  assert.equal(counted.headers.get('set-cookie'), null);
  assert.deepEqual(deliveries, [{ kind: 'presence', page: '/bts/mos', visitor: pair.split('=')[1] }]);
  const forget = await DELETE(new Request(origin + '/api/audience', { method: 'DELETE', headers: { origin } }));
  assert.match(forget.headers.get('set-cookie')!, /Max-Age=0$/);
});

test('native starts and confirmations are scoped to a public course without contact data', async t => {
  const prior = process.env.SITE_AUDIENCE_INGEST_KEY;
  process.env.SITE_AUDIENCE_INGEST_KEY = 'fixture';
  t.after(() => { if (prior === undefined) delete process.env.SITE_AUDIENCE_INGEST_KEY; else process.env.SITE_AUDIENCE_INGEST_KEY = prior; });
  const calls: object[] = [];
  t.mock.method(globalThis, 'fetch', async (_url: string, init: RequestInit) => {
    calls.push(JSON.parse(String(init.body))); return new Response(null, { status: 204 });
  });
  const raw = { kind: 'start', page: '/bts', target: '/bts/mco', action: 'bts_brochure' };
  assert.equal((await POST(event({ ...raw, email: 'never-forward' }))).status, 204);
  assert.deepEqual(calls[0], { ...raw, label: (calls[0] as {label: string}).label });
  assert.equal((await POST(event({ ...raw, kind: 'lead', target: '/bts/mco?private' }))).status, 204);
  assert.equal((calls[1] as {target: string}).target, '');
  for (const action of ['crm_course', 'crm_vtc', 'visit']) {
    assert.equal((await POST(event({ ...raw, action }))).status, 400);
  }
  assert.equal(calls.length, 2);
});
