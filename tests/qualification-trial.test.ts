import test from 'node:test';
import assert from 'node:assert/strict';
import { NextRequest } from 'next/server';
import { GET as entry } from '../src/app/demande-informations-formations/route';
import { GET, POST } from '../src/app/api/parcours-formation/route';
import { courseRequestHref } from '../src/lib/contact-request';
import { isCampaignRequest } from '../src/lib/qualification/entry';
import { courses, initialSelection, problem, stepsFor, withAnswer, type DateChoice } from '../src/lib/qualification/model';
import { idleLimit, record, totals, validEvent, type VisitEvent, type Visits } from '../src/lib/qualification/progress';
import { availableDates } from '../src/lib/qualification/catalogue';

const host = 'test-integrale-academy-officiel.onrender.com';
const url = 'https://' + host;
const source = '/demande-informations-formations?formation=a3p-apr&session=janvier&gclid=fiction&utm_campaign=exemple&nom=Test';
const id = '00000000-0000-4000-8000-000000000001';
const event: VisitEvent = { id, seq: 1, field: 'centre', state: 'view', course: 'A3P' };

test('seul le domaine TEST intercepte le formulaire et seuls les paramètres de formation sont transmis', () => {
  const jump = (host: string) => entry(new NextRequest('https://' + host + source, { headers: { host } })).headers.get('location')!;
  assert.equal(jump(host), url + '/demande-informations-formations/essai?formation=A3P&session=janvier');
  assert.equal(new URL(jump('integraleacademy.com')).hostname, 'assistance-alw9.onrender.com');
  assert.equal(GET(new Request(url, { headers: { host: 'integraleacademy.com' } })).status, 404);
  assert.equal(courseRequestHref('/formations-securite/a3p-apr/'), '/demande-informations-formations?formation=A3P');
  assert.equal(courseRequestHref('/dirigeant'), '/demande-informations-formations?formation=DESP_INIT');
  assert.equal(courseRequestHref('/vaedirigeant'), '/demande-informations-formations?formation=DESP_VAE');
  assert.equal(courseRequestHref('/formations-securite/ssiap'), undefined);
  assert.equal(courseRequestHref('/bts'), undefined);
  assert.equal(isCampaignRequest({ gclid: 'ad', formation: 'a3p-apr' }), true);
  assert.equal(isCampaignRequest({ utm_source: 'Google', utm_medium: 'cpc', formation: 'vtc' }), true);
  assert.equal(isCampaignRequest({ formation: 'a3p-apr' }), false);
  assert.equal(isCampaignRequest({ gclid: 'ad', formation: 'bts' }), false);
  assert.equal(isCampaignRequest({ gclid: 'ad', formation: 'aps', objet: 'handicap' }), false);
});

test('toutes les branches CPF, France Travail, CNAPS et secourisme conservent leurs questions', () => {
  for (const formation of Object.keys(courses)) for (const cpf_consulte of ['OUI', 'NON']) for (const france_travail of ['OUI', 'NON']) {
    const steps = stepsFor({ formation, cpf_consulte, france_travail });
    assert.deepEqual(steps[0].fields, ['nom', 'prenom', 'mail', 'mail_confirm', 'telephone']);
    assert.deepEqual([...new Set(steps.map(step => step.group))], formation === 'DESP_VAE' ? [0, 1, 4] : [0, 1, 2, 3, 4]);
    assert.deepEqual(steps.flatMap(step => step.fields), [
      'nom', 'prenom', 'mail', 'mail_confirm', 'telephone',
      'formation', ...(formation === 'DESP_VAE' ? [] : ['centre', 'dates']),
      'cpf_consulte', ...(cpf_consulte === 'OUI' ? ['cpf_montant'] : []),
      'france_travail', france_travail === 'OUI' ? 'ft_refus_ok' : 'financement_perso', 'identite_numerique',
      ...(['A3P', 'APS'].includes(formation) ? ['cnaps_ok', 'garde_vue', 'titre_sejour'] : []),
      ...(['SSIAP', 'SSIAP3'].includes(formation) ? ['ssiap_secourisme_valide'] : []),
      'souhaite_devis', 'accord_transmission',
    ]);
  }
  assert.match(stepsFor({ formation: 'SSIAP3' }).find(s => s.key === 'ssiap_secourisme_valide')!.title, /PSE 1/);
  assert.match(stepsFor({ formation: 'SSIAP' }).find(s => s.key === 'ssiap_secourisme_valide')!.title, /PSC1/);
});

test('une correction invalide seulement les réponses dépendantes et exige une nouvelle confirmation', () => {
  const old = { formation: 'A3P', nom: 'Exemple', dates: 'a', centre: 'cote_azur', garde_vue: 'NON', accord_transmission: 'OUI' };
  assert.deepEqual(withAnswer(old, 'formation', 'VTC'), { formation: 'VTC', nom: 'Exemple' });
  assert.equal(withAnswer(old, 'centre', 'paris').dates, undefined);
  assert.equal(withAnswer({ cpf_consulte: 'OUI', cpf_montant: '123' }, 'cpf_consulte', 'NON').cpf_montant, undefined);
  assert.equal(withAnswer({ france_travail: 'OUI', ft_refus_ok: 'NON' }, 'france_travail', 'NON').ft_refus_ok, undefined);
  assert.ok(problem('mail_confirm', { mail: 'a@example.com', mail_confirm: 'b@example.com' }));
  assert.ok(problem('cpf_montant', { cpf_montant: '1.0' }));
  assert.equal(problem('cpf_montant', { cpf_montant: '0' }), undefined);
  assert.ok(problem('accord_transmission', {}));
});

test('pas de date complète, masquée ou périmée, et pas de sélection d’une autre formation par URL', () => {
  const base = { training: { slug: 'desp-dssp', isActive: true }, startDate: '2098-01-03', endDate: '2098-01-31', status: 'OPEN', location: 'Paris' };
  const choices = availableDates([{ ...base, id: 'ouvert' }, { ...base, id: 'complet', status: 'FULL' },
    { ...base, id: 'cache', status: 'HIDDEN' }, { ...base, id: 'passe', startDate: '2010-01-01' }]).filter(item => item.course === 'DESP_INIT');
  assert.deepEqual(choices.map(c => c.id), ['ouvert']);
  assert.deepEqual(initialSelection({ formation: 'DESP_INIT', session: 'ouvert' }, choices), { formation: 'DESP_INIT', centre: 'paris', dates: 'ouvert' });
  assert.deepEqual(initialSelection({ formation: 'A3P', session: 'ouvert' }, choices), { formation: 'A3P' });
  const sst: DateChoice = { ...choices[0], course: 'SSIAP', formula: 'ssiap-1-sst' };
  assert.equal(initialSelection({ formation: 'SSIAP', session: 'ouvert', formule: 'ssiap-1' }, [sst]).dates, undefined);
});

test('retours, messages retardés, sorties et reprises ne gonflent pas les chiffres', () => {
  const visits: Visits = {};
  record(visits, event, 0);
  record(visits, { ...event, seq: 3, field: 'mail_confirm' }, 100);
  record(visits, { ...event, seq: 2, field: 'mail', state: 'leave' }, 200);
  assert.equal(totals(visits, 201).active, 1);
  assert.equal(totals(visits, idleLimit + 100).rows.find(r => r.field === 'mail_confirm')!.exits, 1);
  record(visits, { ...event, seq: 4, state: 'leave' }, idleLimit + 101);
  assert.equal(totals(visits, idleLimit + 102).exits, 1);
  record(visits, { ...event, seq: 5 }, idleLimit + 103);
  assert.equal(totals(visits, idleLimit + 104).exits, 0);
  record(visits, { ...event, seq: 6, field: 'accord_transmission', state: 'finish' }, idleLimit + 105);
  record(visits, { ...event, seq: 7, state: 'leave' }, idleLimit + 106);
  const report = totals(visits, idleLimit + 107, 'A3P');
  assert.equal(report.rows.find(r => r.field === 'centre')!.views, 1);
  assert.equal(report.exits, 0);
  assert.equal(report.finished, 1);
  assert.equal(totals(visits, idleLimit + 107, 'VTC').opened, 0);
  assert.equal(totals(visits, 8 * 86400000).opened, 0);
});

test('le compteur refuse les données libres, les réponses et les origines externes, et ne publie que des totaux', async () => {
  const send = async (data: unknown, origin = url) => POST(new Request(url, {
    method: 'POST', headers: { host, origin, 'content-type': 'application/json' }, body: JSON.stringify(data),
  }));
  assert.equal((await send({ ...event, mail: 'test@example.com' })).status, 400);
  assert.equal((await send({ ...event, answer: 'NON' })).status, 400);
  assert.equal((await send(event, 'https://example.com')).status, 403);
  assert.equal(validEvent({ ...event, field: 'inconnu' }), false);
  assert.equal(validEvent({ ...event, course: 'constructor' }), false);
  assert.equal((await send(event)).status, 204);
  const summary = await GET(new Request(url, { headers: { host } })).text();
  assert.ok(!summary.includes(id));
  assert.equal(JSON.parse(summary).active, 1);
});

test('un changement de formation ne mélange pas les questions spécifiques des deux parcours', () => {
  const visits: Visits = {};
  record(visits, event, 0);
  record(visits, { ...event, seq: 2, field: 'mail' }, 1);
  record(visits, { ...event, seq: 3, field: 'cnaps_ok' }, 2);
  record(visits, { ...event, seq: 5, course: 'VTC', field: 'centre' }, 3);
  record(visits, { ...event, seq: 4, field: 'garde_vue' }, 4);
  const vtc = totals(visits, 5, 'VTC');
  assert.equal(vtc.opened, 1);
  assert.deepEqual(vtc.rows.filter(row => row.views).map(row => row.field), ['mail', 'centre']);
  assert.equal(totals(visits, 5, 'A3P').opened, 0);
});
