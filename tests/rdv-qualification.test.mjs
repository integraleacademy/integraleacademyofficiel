// Run with node --import tsx --test tests/rdv-qualification.test.mjs
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {stepsFor,withAnswer} from '../src/lib/qualification/model.ts';
import {checkQualification,invalidAnswer} from '../src/lib/rdv/qualification.ts';

const dir={code:'DESP_INIT',places:['Paris 2ᵉ','Puget-sur-Argens'],label:'Dirigeant',agent:'cassandre'};
const sessions=[{id:'p1',code:dir.code,place:dir.places[0],start:'2027-03-05',label:'Mars 2027',full:false}];
const valid={nom:'Martin',prenom:'Camille',mail:'test@example.com',mail_confirm:'test@example.com',telephone:'06 39 98 00 01',
  formation:dir.code,centre:'paris',dates:'p1',cpf_consulte:'OUI',cpf_montant:'2300',france_travail:'NON',
  financement_perso:'OUI',identite_numerique:'NON',souhaite_devis:'OUI',accord_transmission:'OUI'};
const verify=(changes={})=>checkQualification({...valid,...changes},[dir],sessions);

test('Exiger toutes les réponses du formulaire et la validation finale',()=>{
  assert.equal(verify().data.lieu,'Paris 2ᵉ');
  for(const field of stepsFor(valid).flatMap(s=>s.fields))assert.equal(verify({[field]:''}),undefined,field);
  assert.equal(verify({accord_transmission:'NON'}),undefined);
  assert.equal(verify({centre:'cote_azur'}),undefined);
  assert.equal(verify({dates:'rappel'}),undefined);
  assert.equal(verify({mail_confirm:'other@example.com'}),undefined);
});
test('Montant CPF obligatoire si consulté et effacé lors d’un changement de réponse',()=>{
  for(const value of ['','-1','1,50','100000','NON'])assert.equal(invalidAnswer({...valid,cpf_montant:value}),'cpf_montant');
  assert.ok(verify({cpf_montant:'0'}));
  const non=withAnswer(valid,'cpf_consulte','NON');
  assert.equal(non.cpf_montant,undefined);
  assert.equal(invalidAnswer(non),'accord_transmission');
  assert.equal(invalidAnswer({...non,accord_transmission:'OUI'}),undefined);
  assert.equal(verify({cpf_consulte:'NON'}),undefined);
});
test('France Travail, APS, A3P et SSIAP conservent leurs questions conditionnelles',()=>{
  const ft={...withAnswer(valid,'france_travail','OUI'),accord_transmission:'OUI'};
  assert.equal(invalidAnswer(ft),'ft_refus_ok');
  assert.equal(invalidAnswer({...ft,ft_refus_ok:'NON'}),undefined);
  for(const formation of ['APS','A3P']){
    const a={...valid,formation,cnaps_ok:'NON',garde_vue:'NON',titre_sejour:'NON'};
    assert.equal(invalidAnswer(a),undefined);
    for(const field of ['cnaps_ok','garde_vue','titre_sejour'])assert.equal(invalidAnswer({...a,[field]:''}),field);
  }
  for(const formation of ['SSIAP','SSIAP3'])assert.equal(invalidAnswer({...valid,formation}),'ssiap_secourisme_valide');
});
test('VAE sans choix de date, qualification obligatoire et montant absent des données conservées',()=>{
  const vae={...valid,formation:'DESP_VAE'};
  delete vae.centre;delete vae.dates;
  const item={...dir,code:'DESP_VAE',places:['À distance']};
  const result=checkQualification(vae,[item],[]);
  assert.equal(result.data.lieu,'À distance');
  assert.ok(!JSON.stringify(result).includes('2300'));
  assert.equal(checkQualification({...vae,cpf_montant:''},[item],[]),undefined);
});
