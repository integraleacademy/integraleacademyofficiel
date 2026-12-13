import assert from 'node:assert/strict';
import test from 'node:test';
import { NextRequest } from 'next/server';
import { GET } from '../src/app/demande-informations-formations/route';
import { isCampaignRequest } from '../src/lib/qualification/entry';
import { courseRequestHref, informationRequestHref } from '../src/lib/contact-request';

const base = 'https://integraleacademy.com';
function handoff(headers:Record<string,string> = {}, params:Record<string,string> = {}) {
  const path = informationRequestHref({formation:'a3p-apr',session:'janvier',gclid:'Clic_1+2=',...params});
  const u = new URL(path,base);
  u.searchParams.set('entree','contact');
  const response = GET(new NextRequest(u, {headers:{host:'integraleacademy.com','User-Agent':'Mozilla/5.0',...headers}}));
  assert.equal(response.status,302);
  assert.equal(response.headers.get('referrer-policy'),'no-referrer');
  assert.equal(response.headers.get('set-cookie'),null);
  const target = new URL(response.headers.get('location')!);
  assert.equal(target.origin+target.pathname,'https://assistance-alw9.onrender.com/demande-informations-formations');
  assert.equal(target.searchParams.get('session'),'janvier');
  assert.equal(target.searchParams.get('formation'),'A3P');
  return target;
}
test('les anciennes campagnes de formation ouvrent la demande et préservent les autres motifs',()=>{
  for(const [path,key] of Object.entries({'/dirigeant':'DESP_INIT','/vaedirigeant':'DESP_VAE','/vtc':'VTC',
    '/formations-securite/a3p-apr':'A3P','/formations-securite/aps':'APS','/formations-securite/ssiap-1':'SSIAP',
    '/formations-securite/ssiap-2':'SSIAP2','/formations-securite/ssiap-3':'SSIAP3'}))
    assert.equal(courseRequestHref(path),'/demande-informations-formations?formation='+key);
  assert.ok(isCampaignRequest({gclid:'click',formation:'a3p-apr'}));
  assert.ok(isCampaignRequest({utm_source:'Google',utm_medium:'cpc',formation:'vtc'}));
  for (const other of [{formation:'bts'}, {formation:'aps',objet:'handicap'}, {type:'entreprises'}])
    assert.equal(isCampaignRequest({...other, gclid:'click'}),false);
  assert.equal(isCampaignRequest({formation:'aps'}),false);
  assert.equal(courseRequestHref('/bts'),undefined);
});
test('le clic en attente de choix reste dans le navigateur et disparaît entièrement en cas de refus',()=>{
  const pending=handoff();
  assert.ok(!pending.search.includes('Clic_1'));
  assert.equal(pending.searchParams.get('ia_ads'),'ask');
  assert.equal(new URLSearchParams(pending.hash.slice(1)).get('ia_pending'),'gclid.Clic_1+2=');
  for(const headers of [{DNT:'1'},{'Sec-GPC':'1'},{cookie:'ia_ads_choice_v2=denied; ia_ads_session=granted'},
      {cookie:'ia_ads_session=denied'}] as Record<string,string>[]) {
    const denied=handoff(headers);
    assert.equal(denied.hash,'');
    assert.equal(denied.searchParams.get('ia_ads'),'off');
    assert.ok(!denied.href.includes('Clic_1'));
  }
  const allowed=handoff({cookie:'ia_ads_choice_v2=granted'});
  assert.equal(allowed.searchParams.get('gclid'),'Clic_1+2=');
  assert.equal(allowed.hash,'');
});
