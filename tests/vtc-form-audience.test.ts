import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createHmac } from 'node:crypto';
import { NextRequest } from 'next/server';
import { audiencePages } from '../src/lib/audience-pages';
import { courseRequestHref } from '../src/lib/contact-request';
import { isCoursePage, matchesCourseForm, isVtcFormLink } from '../src/lib/audience';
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

test('signed handoffs for each detail page preserve the form selection and never forward the marker', t => {
  const prior = process.env.VTC_FUNNEL_KEY;
  process.env.VTC_FUNNEL_KEY = 'test-fixture';
  t.after(() => { if (prior === undefined) delete process.env.VTC_FUNNEL_KEY; else process.env.VTC_FUNNEL_KEY = prior; });
  const origin = 'https://integraleacademy.com';
  const base = '/demande-informations-formations';
  const redirect = (url: URL, headers: Record<string, string> = {}) =>
    new URL(GET(new NextRequest(url, { headers })).headers.get('location')!);
  const pages = audiencePages.filter(isCoursePage);
  assert.ok(pages.length >= 28);
  for (const page of pages.filter(page => page !== '/vtc')) {
    const link = new URL(courseRequestHref(page) || base, origin);
    assert.ok(matchesCourseForm(page, link), page);
    assert.equal(redirect(link).hash, '');
    link.searchParams.set('suivi_formation', page);
    const target = redirect(link);
    const [path, stamp, nonce, signature] = new URLSearchParams(target.hash.slice(1)).get('course_form')!.split('.');
    assert.equal(path, page);
    assert.match(nonce, /^[0-9a-f]{32}$/);
    assert.equal(signature, createHmac('sha256', 'test-fixture').update(`course-form-v1:${page}:${stamp}.${nonce}`).digest('hex'));
    assert.equal(target.searchParams.get('formation'), link.searchParams.get('formation'));
    assert.equal(target.searchParams.has('suivi_formation'), false);
  }
  const link = new URL(base + '?formation=APS&session=test', origin);
  for (const page of ['/dirigeant', '/formations-securite/ssiap', '/bts', '/vtc', '/bts/unknown', '/contact']) {
    link.searchParams.set('suivi_formation', page);
    assert.equal(redirect(link).hash, '');
  }
  link.searchParams.set('suivi_formation', '/formations-securite/aps');
  assert.equal(redirect(link).searchParams.get('session'), 'test');
  for (const headers of [{DNT:'1'}, {'Sec-GPC':'1'}, {'User-Agent':'ExampleBot'}] as Record<string,string>[]) {
    assert.equal(redirect(link, headers).hash, '');
  }
  link.host = 'preview.example.org';
  assert.equal(redirect(link).hash, '');
  assert.match(redirect(link, {host: 'integraleacademy.com'}).hash, /^#course_form=/);
});
