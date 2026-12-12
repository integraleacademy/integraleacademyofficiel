import test from 'node:test';
import assert from 'node:assert/strict';
import { NextRequest } from 'next/server';
import { GET } from '../src/app/demande-informations-formations/route';
import { middleware } from '../src/middleware';
import { AD_SESSION_COOKIE, AD_CHOICE_COOKIE, googleAdLanding } from '../src/lib/google-ad-click';
import { actionForLink } from '../src/lib/google-ads-browser';
import { professionalPresentationDossiers, btsPresentationDossiers, brochureSpreadHref } from '../src/data/presentation-dossiers';

const origin = 'https://integraleacademy.com';
test('invite uniquement les visiteurs arrivant par une publicité Google', () => {
  for (const q of ['gclid=Ad_1', 'wbraid=t1', 'gbraid=t2', 'gad_source=1', 'gad_campaignid=456',
    'utm_source=google&utm_medium=cpc', 'utm_source=Google_Ads']) assert.ok(googleAdLanding(new URLSearchParams(q)), q);
  for (const q of ['', 'gclid=', 'gclid=test@example.com', 'utm_source=google&utm_medium=organic', 'utm_source=google',
    'utm_source=facebook&utm_medium=cpc', 'fbclid=id', 'gad_source=0', 'gad_campaignid=x']) {
    assert.equal(googleAdLanding(new URLSearchParams(q)), false, q);
  }
});

test('refus, choix non exprimé et préférences du navigateur bloquent le suivi', () => {
  const ad = '/demande-informations-formations?formation=A3P&gclid=new&gad_source=1&utm_source=google&utm_medium=cpc';
  for (const headers of [{}, {cookie: AD_CHOICE_COOKIE+'=denied; '+AD_SESSION_COOKIE+'=granted'},
    {DNT: '1', cookie: AD_SESSION_COOKIE+'=granted'}, {'Sec-GPC':'1', cookie: AD_SESSION_COOKIE+'=granted'}] as Record<string,string>[]) {
    const req = new NextRequest(origin+ad, {headers});
    assert.equal(middleware(req).cookies.get(AD_SESSION_COOKIE), undefined);
    const target = new URL(GET(req).headers.get('location')!);
    assert.deepEqual(Object.fromEntries(target.searchParams), {formation:'A3P', ia_ads:'off'});
  }
});

test('une nouvelle campagne consentie remplace le clic et préserve le choix de formation', () => {
  for (const key of ['gclid', 'wbraid', 'gbraid']) {
    const req = new NextRequest(origin + '/vtc?' + key + '=NEXT_1', {headers:{
      cookie: AD_CHOICE_COOKIE+'=granted; '+AD_SESSION_COOKIE+'=gclid%3Dold'}});
    const result = middleware(req).cookies.get(AD_SESSION_COOKIE)!;
    assert.equal(result.value, key+'=NEXT_1');
    const handoff = new NextRequest(origin + '/demande-informations-formations?formation=VTC&session=abc');
    handoff.cookies.set(AD_SESSION_COOKIE, result.value);
    const url = new URL(GET(handoff).headers.get('location')!);
    assert.deepEqual(Object.fromEntries(url.searchParams), {formation:'VTC', session:'abc', [key]:'NEXT_1'});
  }
});

test('les conversions de contact et PDF utilisent les liens réels, jamais une ouverture de formulaire ou du calendrier', () => {
  const detect = (value:string) => actionForLink(new URL(value, origin));
  assert.equal(detect('tel:0422470768'), 'phone');
  assert.equal(detect('mailto:ecole@example.com'), 'email');
  assert.equal(detect('https://wa.me/33000000000'), 'whatsapp');
  for (const dossier of professionalPresentationDossiers) {
    assert.equal(detect(brochureSpreadHref(dossier.href)), dossier.id.split('-')[0]);
  }
  for (const dossier of btsPresentationDossiers) {
    const code = dossier.btsCode!;
    const expected = ['mos','ci','mco','ndrc','pi'].includes(code) ? code : undefined;
    assert.equal(detect(dossier.href), expected);
    assert.equal(detect(brochureSpreadHref(dossier.href)), expected);
  }
  for (const url of ['/dossiersfc','/demande-informations-formations','https://calendly.com/integraleacademy/dirigeant',
      'https://another.example/documents/brochure-aps-2027.pdf', '/planning']) assert.equal(detect(url), undefined);
});
