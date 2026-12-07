import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createHmac } from 'node:crypto';
import { NextRequest } from 'next/server';
import { isVtcFormLink } from '../src/lib/audience';
import { GET } from '../src/app/demande-informations-formations/route';

const form = 'https://integraleacademy.com/demande-informations-formations?formation=VTC';

test('attributes only deliberate VTC handoffs on the official site', t => {
  const before = process.env.VTC_FUNNEL_KEY;
  process.env.VTC_FUNNEL_KEY = 'test-fixture';
  t.after(() => { if (before === undefined) delete process.env.VTC_FUNNEL_KEY; else process.env.VTC_FUNNEL_KEY = before; });
  const redirect = (url: string, headers: Record<string, string> = {}) =>
    new URL(GET(new NextRequest(url, { headers })).headers.get('location')!);
  assert.ok(isVtcFormLink('/vtc', new URL(form)));
  assert.ok(!isVtcFormLink('/planning', new URL(form)));
  assert.ok(!isVtcFormLink('/vtc', new URL(form.replace('VTC', 'APS'))));
  const tagged = form + '&suivi_vtc=1';
  const target = redirect(tagged + '&gclid=discarded&session=janvier');
  const [stamp, nonce, signature] = target.hash.slice('#vtc_form='.length).split('.');
  assert.match(nonce, /^[0-9a-f]{32}$/);
  assert.equal(signature, createHmac('sha256', 'test-fixture').update(`vtc-form-v1:${stamp}.${nonce}`).digest('hex'));
  assert.deepEqual(Object.fromEntries(target.searchParams), { formation: 'VTC', session: 'janvier', ia_ads: 'off' });
  for (const url of [form, tagged.replace('integraleacademy.com', 'test.onrender.com'), tagged.replace('VTC','APS')]) assert.equal(redirect(url).hash, '');
  for (const headers of [{DNT:'1'}, {'Sec-GPC':'1'}, {'User-Agent':'facebookexternalhit/1.1'}] as Record<string,string>[]) assert.equal(redirect(tagged, headers).hash, '');
});
