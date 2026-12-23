import { test } from 'node:test';
import assert from 'node:assert/strict';
import { areas, other, courseForPlanning, optionsFor, questionsComplete, resolveSession, routeFor, summary, correctContact, cleanPhone } from '../src/lib/rdv/model.ts';
import { addTicket, freeSlots, publicReceipt, prune } from '../src/lib/rdv/desk.ts';
import { slotsAfter } from '../src/lib/rdv/timetable.ts';

const course={code:'DESP_INIT',places:[areas.paris,areas.puget],agent:'cassandre',label:'Dirigeant'};
const project={course:course.code,place:areas.paris,when:'next',funding:'unknown',reason:'apply',france:''};
const paris={id:'P1',code:course.code,start:'2027-01-04',place:areas.paris,label:'Janvier',full:false};
const calendar=[{...paris,id:'V',place:areas.puget},{...paris,id:'FULL',full:true},paris,{...paris,id:'P2',start:'2027-03-08'}];
const first=slotsAfter('cassandre','2026-12-23')[0];

test('La fiche DESP / DSSP du planning pointe sur la comparaison sans masquer les sessions initiales',()=>{
  const courses=[{code:'DESP',path:'/despvaeouinitial'},{code:'DESP_INIT',path:'/dirigeant'},{code:'DESP_VAE',path:'/vaedirigeant'}];
  assert.equal(courseForPlanning(courses,'DESP_INIT','/despvaeouinitial','desp-dssp').code,'DESP_INIT');
  assert.equal(courseForPlanning(courses,'','/despvaeouinitial','desp').code,'DESP_INIT');
  assert.equal(courseForPlanning(courses,'DESP_VAE','/despvaeouinitial','desp-vae').code,'DESP_VAE');
});
test('Initial à Paris, aucune confusion avec le Var ou la VAE',()=>{
  assert.equal(questionsComplete(course,project,calendar),true);
  assert.deepEqual(optionsFor(course,areas.paris,calendar).map(d=>d.id),['FULL','P1','P2']);
  assert.equal(resolveSession(course,project,calendar).id,'P1');
  const data=summary(course,project,paris);
  assert.deepEqual([data.lieu,data.dates,data.parcours,data.conseillere],['Paris 2ᵉ','Janvier','Initial','Cassandre']);
  for(const when of ['V','FULL','bad'])assert.equal(questionsComplete(course,{...project,when},calendar),false);
});
test('Rappel prioritaire avant le premier créneau et respect de la fermeture',()=>{
  assert.equal(first,'2027-01-05T15:45');
  assert.ok(slotsAfter('aurelie','2026-12-23')[0]>='2027-01-05');
  assert.equal(routeFor(project,paris,first),'priority');
  assert.equal(routeFor(project,calendar[3],first),'calendar');
  assert.equal(routeFor(project,undefined,undefined),'callback');
});
test('Renseignements simples, suivi et lieux non proposés',()=>{
  for(const reason of ['info','support']){
    assert.equal(routeFor({...project,reason},paris,first),reason);
    assert.equal(questionsComplete(course,{...project,reason},calendar),false);
  }
  assert.equal(routeFor({...project,place:other},undefined,first),'locations');
  assert.equal(questionsComplete(course,{...project,place:other},calendar),false);
});
test('Échéance lointaine et financement',()=>{
  const later={...project,when:'later'};
  assert.equal(routeFor(later,undefined,first),'later');
  for(const funding of ['cpf','perso','mixed'])assert.equal(routeFor({...later,funding},undefined,first),'calendar');
  for(const reason of ['compare','money','advice'])assert.equal(routeFor({...later,reason},undefined,first),'calendar');
  const ft={...project,funding:'ft'};
  assert.equal(questionsComplete(course,ft,calendar),false);
  assert.equal(questionsComplete(course,{...ft,france:'quote'},calendar),true);
});
test('Téléphone français avec ou sans indicatif et vérification des coordonnées',()=>{
  assert.equal(cleanPhone('0033 6 39 98 00 01'),cleanPhone('06.39.98.00.01'));
  assert.ok(correctContact('Essai','test@example.org','+33 (0)6 39 98 00 01'));
  assert.equal(correctContact('Essai','test','123'),false);
});
test('Une seule demande, créneaux par conseillère, annulation et expiration',()=>{
  const entries=new Map();
  const r={ref:'one',created:0,agent:'cassandre',slot:first,phoneKey:'p',emailKey:'m'};
  assert.equal(addTicket(entries,r),'created');
  assert.equal(addTicket(entries,{...r,ref:'two',emailKey:'new',slot:''}),'duplicate');
  assert.equal(addTicket(entries,{...r,ref:'two',phoneKey:'new',agent:'aurelie'}),'duplicate');
  assert.equal(addTicket(entries,{...r,ref:'two',phoneKey:'p2',emailKey:'m2'}),'busy');
  assert.deepEqual(freeSlots(entries,'cassandre',[first]),[]);
  assert.deepEqual(freeSlots(entries,'aurelie',[first]),[first]);
  assert.ok(!('emailKey' in publicReceipt(r)) && !('phoneKey' in publicReceipt(r)));
  entries.delete('one');
  assert.deepEqual(freeSlots(entries,'cassandre',[first]),[first]);
  addTicket(entries,r);prune(entries,4*3600000+1);assert.equal(entries.size,0);
});

import { track, counts } from '../src/lib/rdv/progress.ts';

test('Un compteur par étape et par essai, sans données de contact',()=>{
  const visits=new Map();
  const id='22222222-2222-4222-8222-222222222222';
  for(const step of ['project','info','slots','contact','slots','contact','calendar','cancelled'])track(visits,id,'sms',step,1);
  track(visits,'bad','web','project',1);
  const v=counts(visits,10);
  assert.deepEqual([v.sms,v.opened,v.web,v.slots,v.contact,v.booked,v.cancelled],[1,1,0,1,1,1,1]);
  assert.ok(!JSON.stringify(v).includes(id));
  assert.equal(counts(visits,5*3600_000).opened,0);
  track(visits,id,'sms','calendar',5*3600_001);
  const completed=counts(visits,5*3600_002);
  assert.deepEqual([completed.sms,completed.slots,completed.contact,completed.booked],[1,1,1,1]);
});
