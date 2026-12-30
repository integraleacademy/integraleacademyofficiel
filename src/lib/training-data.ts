import { sessionKickoff } from './session-kickoff';
import { isPublishedCampus } from '@/lib/session-location-filter';
import { formatVtcExamDate, vtcRegistrationMessage, vtcCourse } from '@/data/vtc';
import { getVtcPlanningSessions } from '@/lib/planning-data';
import { PARIS_SESSION_LOCATION } from '@/data/locations';
import 'server-only';
import { mergeManagedSessions, readManagedSessions } from './managed-sessions';
import { getSessionSeatAvailability, resolveSessionSeatCapacity } from '@/lib/session-seat-availability';
import { getPrisma } from '@/lib/db';
import { canonicalSiteHref } from '@/lib/site-urls';
import { formatSplitInPersonPeriod, isWithdrawnTraining } from '@/lib/public-sessions';
import { toPublicSession } from '@/lib/public-session-data';
import { stagingPublicContent } from './staging-public-content';

export const sessionStatuses = ['OPEN','FULL','COMING_SOON','HIDDEN'] as const;
export type SessionStatus = typeof sessionStatuses[number];

const baseTrainings = [
 {id:'seed-aps',slug:'aps',name:'APS',title:'Agent de Prévention et de Sécurité',category:'sécurité',description:'',pageUrl:'/formations-securite/aps',isActive:true,createdAt:new Date(),updatedAt:new Date()},
 {id:'seed-ssiap-1',slug:'ssiap-1',name:'SSIAP 1',title:'Service de Sécurité Incendie et d’Assistance à Personnes',category:'sécurité',description:'',pageUrl:'/formations-securite/ssiap-1',isActive:true,createdAt:new Date(),updatedAt:new Date()},
 {id:'seed-a3p-apr',slug:'a3p-apr',name:'A3P',title:'Agent de protection physique des personnes',category:'sécurité privée',description:'',pageUrl:'/formations-securite/a3p-apr',isActive:true,createdAt:new Date(),updatedAt:new Date()},
 {id:'seed-bts-mos',slug:'bts-mos',name:'BTS MOS',title:'Management Opérationnel de la Sécurité',category:'bts',description:'',pageUrl:'/bts/mos',isActive:true,createdAt:new Date(),updatedAt:new Date()},
 {id:'seed-bts-mco',slug:'bts-mco',name:'BTS MCO',title:'Management Commercial Opérationnel',category:'bts',description:'',pageUrl:'/bts/mco',isActive:true,createdAt:new Date(),updatedAt:new Date()},
 {id:'seed-vtc',slug:'vtc',name:'VTC',title:'Chauffeur VTC',category:'vtc',description:'',pageUrl:'/vtc',isActive:true,createdAt:new Date(),updatedAt:new Date()},
 {id:'seed-desp-dssp',slug:'desp-dssp',name:'DESP / DSSP',title:'Dirigeant d’entreprise de sécurité privée',category:'direction',description:'',pageUrl:'/despvaeouinitial',isActive:true,createdAt:new Date(),updatedAt:new Date()},
 {id:'seed-desp-initial',slug:'desp-initial',name:'DESP initial',title:'Formation DESP initial',category:'direction',description:'',pageUrl:'/dirigeant',isActive:true,createdAt:new Date(),updatedAt:new Date()},
];
const baseSessions = [{id:'seed-a3p-septembre-2026',trainingId:'seed-a3p-apr',training:baseTrainings[2],title:'Session A3P septembre 2026',startDate:new Date('2026-09-01'),endDate:new Date('2026-10-27'),examDate:new Date('2026-10-28'),priceCents:420000,priceLabel:'4 200 €',location:'Puget-sur-Argens / Côte d’Azur',status:'OPEN',seatsTotal:null,seatsLeft:4,showSeatsLeft:true,durationLabel:'328 heures hors examen',registrationUrl:'/formations-securite/a3p-apr',fundingNotes:'Financement possible selon votre situation : CPF, France Travail ou financement personnel à vérifier avec l’équipe.',publicNotes:'Formation de 328 heures hors examen, dont 92 heures et 50 minutes de pratique ; hébergement collectif possible sur réservation.',internalNotes:'',sortOrder:0,isHighlighted:true,createdAt:new Date(),updatedAt:new Date()},
{id:'seed-a3p-novembre-2026',trainingId:'seed-a3p-apr',training:baseTrainings[2],title:'Session A3P novembre 2026',startDate:new Date('2026-11-09'),endDate:new Date('2027-01-19'),examDate:new Date('2027-01-20'),priceCents:420000,priceLabel:'4 200 €',location:'Puget-sur-Argens / Côte d’Azur',status:'OPEN',seatsTotal:null,seatsLeft:null,showSeatsLeft:true,durationLabel:'328 heures hors examen',registrationUrl:'/formations-securite/a3p-apr',fundingNotes:'Financement possible selon votre situation : CPF, France Travail ou financement personnel à vérifier avec l’équipe.',publicNotes:'Formation de 328 heures hors examen, dont 92 heures et 50 minutes de pratique ; hébergement collectif possible sur réservation.',internalNotes:'',sortOrder:1,isHighlighted:false,createdAt:new Date(),updatedAt:new Date()},
{id:'seed-ssiap-octobre-2026',trainingId:'seed-ssiap-1',training:baseTrainings[1],title:'Session SSIAP 1 octobre 2026',startDate:new Date('2026-10-12'),endDate:new Date('2026-10-27'),examDate:new Date('2026-10-28'),priceCents:98000,priceLabel:'980 €',location:'Puget-sur-Argens',status:'OPEN',seatsTotal:12,seatsLeft:12,showSeatsLeft:true,durationLabel:'67 heures minimum hors examen et déplacements',registrationUrl:'/contact',fundingNotes:'Financement à étudier selon votre situation : CPF si offre active publiée, France Travail, employeur/OPCO ou financement personnel.',publicNotes:'Option SST administrable selon votre secourisme détenu.',internalNotes:'optionSST: disponible',sortOrder:0,isHighlighted:true,createdAt:new Date(),updatedAt:new Date()},
{id:'seed-aps-septembre-2026',trainingId:'seed-aps',training:baseTrainings[0],title:'Session APS septembre 2026',startDate:new Date('2026-09-07'),endDate:new Date('2026-10-09'),examDate:new Date('2026-10-12'),priceCents:165000,priceLabel:'1 650 €',location:'Puget-sur-Argens / Côte d’Azur',status:'OPEN',seatsTotal:null,seatsLeft:8,showSeatsLeft:true,durationLabel:'175 heures',registrationUrl:'/formations-securite/aps',fundingNotes:'Financement possible selon votre situation : CPF, France Travail ou financement personnel à vérifier avec l’équipe.',publicNotes:'Formation de 5 semaines, soit 175 heures.',internalNotes:'',sortOrder:0,isHighlighted:true,createdAt:new Date(),updatedAt:new Date()}];


const despFallbackSessions = [
 ['seed-desp-paris-aout-2026','DESP initial Paris · août 2026','2026-08-10','2026-09-24','2026-09-25',PARIS_SESSION_LOCATION,'FULL',0,0,'Période complète : 10 août au 24 septembre 2026 · À distance : période administrée à confirmer · Présentiel : période administrée à confirmer.'],
 ['seed-desp-paris-septembre-2026','DESP initial Paris · septembre 2026','2026-09-07','2026-10-22','2026-10-23',PARIS_SESSION_LOCATION,'OPEN',null,1,'Période complète : 7 septembre au 22 octobre 2026 · À distance : période administrée à confirmer · Présentiel : période administrée à confirmer.'],
 ['seed-desp-paris-septembre-2-2026','DESP initial Paris · septembre / novembre 2026','2026-09-24','2026-11-09','2026-11-10',PARIS_SESSION_LOCATION,'OPEN',null,2,'Période complète : 24 septembre au 9 novembre 2026 · À distance : période administrée à confirmer · Présentiel : période administrée à confirmer.'],
 ['seed-desp-paris-octobre-2026','DESP initial Paris · octobre 2026','2026-10-26','2026-12-10','2026-12-11',PARIS_SESSION_LOCATION,'OPEN',null,3,'Période complète : 26 octobre au 10 décembre 2026 · À distance : période administrée à confirmer · Présentiel : période administrée à confirmer.'],
 ['seed-desp-cote-azur-septembre-2026','DESP initial Côte d’Azur · septembre 2026','2026-09-07','2026-10-23','2026-10-26','Puget-sur-Argens / Côte d’Azur','OPEN',null,4,'Période complète : 7 septembre au 23 octobre 2026 · À distance : période administrée à confirmer · Présentiel : période administrée à confirmer.'],
 ['seed-desp-cote-azur-novembre-2026','DESP initial Côte d’Azur · novembre 2026','2026-11-02','2026-12-21','2026-12-22','Puget-sur-Argens / Côte d’Azur','OPEN',null,5,'Période complète : 2 novembre au 21 décembre 2026 · À distance : période administrée à confirmer · Présentiel : période administrée à confirmer.'],
].map(([id,title,startDate,endDate,examDate,location,status,seatsLeft,sortOrder,publicNotes]:any)=>({id,trainingId:'seed-desp-initial',training:baseTrainings.find(t=>t.slug==='desp-initial'),title,startDate:new Date(startDate),endDate:new Date(endDate),examDate:new Date(examDate),priceCents:430000,priceLabel:'4 300 €',location,status,seatsTotal:null,seatsLeft,showSeatsLeft:true,durationLabel:'245 heures · 175 h à distance + 70 h en présentiel',registrationUrl:'/contact?formation=desp-initial',fundingNotes:'Financement à étudier selon votre situation : CPF si l’offre active est éligible, aide après accord de votre conseiller France Travail, employeur/OPCO, financement personnel ou paiement échelonné selon les solutions proposées.',publicNotes,internalNotes:'',sortOrder,isHighlighted:sortOrder===0,createdAt:new Date(),updatedAt:new Date()}));

function norm(s:string){return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')}
export function detectTrainingSlugs(q:string){const n=norm(q); const slugs:string[]=[]; if(/\baps\b|agent de securite|agent de prevention/.test(n)) slugs.push('aps'); if(/ssiap|incendie|securite incendie/.test(n)) slugs.push('ssiap-1'); if(/a3p|apr|protection rapprochee|garde du corps|bodyguard/.test(n)) slugs.push('a3p-apr'); if(/bts|\bmos\b|\bmco\b|ndrc|alternance/.test(n)) slugs.push('bts-mos','bts-mco'); if(/vtc|chauffeur vtc|carte vtc/.test(n)) slugs.push('vtc'); if(/desp|dssp|dirigeant/.test(n)) slugs.push('desp-dssp'); return [...new Set(slugs)];}
function normalizeTrainingUrl<T extends { pageUrl: string }>(training: T): T {
  return { ...training, pageUrl: canonicalSiteHref(training.pageUrl) };
}

export async function listTrainings() {
  const p = await getPrisma();
  const trainings = p ? await p.training.findMany({ orderBy: [{ category: 'asc' }, { name: 'asc' }] }) : baseTrainings;
  return trainings.map(normalizeTrainingUrl);
}

export async function listStoredSessions() {
  const p = await getPrisma();
  const sessions = p ? await p.trainingSession.findMany({ include: { training: true }, orderBy: [{ sortOrder: 'asc' }, { startDate: 'asc' }] }) : [...baseSessions, ...despFallbackSessions];
  return sessions.map((session) => ({
    ...session,
    training: session.training ? normalizeTrainingUrl(session.training) : session.training,
    registrationUrl: session.registrationUrl ? canonicalSiteHref(session.registrationUrl) : session.registrationUrl,
  }));
}
export async function listSessions() {
  const staging = stagingPublicContent();
  if (staging) return staging.sessions;
  const [stored, catalogue] = await Promise.all([listStoredSessions(), readManagedSessions()]);
  const trainings = catalogue?.some(row => row.visibility === 'public' || (row.edited && row.visibility === 'match')) ? await listTrainings() : [];
  return mergeManagedSessions(stored, trainings, catalogue);
}
export async function listLeads(){const p=await getPrisma(); return p? p.chatLead.findMany({orderBy:{createdAt:'desc'}}) : [];}
export async function listPublicSessions() {
  return (await listSessions())
    .filter(session => isPublishedCampus(session) && !isWithdrawnTraining(session.training?.slug))
    .map(toPublicSession);
}
export async function dashboardStats(){const [t,s,l]=await Promise.all([listTrainings(),listStoredSessions(),listLeads()]); return {activeTrainings:t.filter((x:any)=>x.isActive).length,openSessions:s.filter((x:any)=>x.status==='OPEN').length,leadCount:l.length,lastLead:l[0]||null};}
export async function getRelevantDynamicTrainingData(question:string){
  const slugs=detectTrainingSlugs(question);
  const allSessions = (await listSessions()).filter(session => !isWithdrawnTraining(session.training?.slug));
  const vtc = getVtcPlanningSessions(new Date(), allSessions.filter(s => s.training?.slug === 'vtc'));
  const sessions=[...allSessions.filter(s => s.training?.slug !== 'vtc'), ...vtc].filter((s:any)=>isPublishedCampus(s) && s.status!=='HIDDEN' && (!slugs.length || slugs.includes(s.training?.slug))).sort((a:any,b:any)=> (a.status==='OPEN'?-2:a.status==='COMING_SOON'?-1:0) - (b.status==='OPEN'?-2:b.status==='COMING_SOON'?-1:0) || +new Date(a.startDate)- +new Date(b.startDate));
  const trainings = (await listTrainings()).filter(t => !isWithdrawnTraining(t.slug) && (!slugs.length || slugs.includes(t.slug)));
  const formatDate=(value:any)=>value?new Date(value).toLocaleDateString('fr-FR'):'non précisée';
  const formatPeriod=(start:any,end:any)=>start&&end?`du ${formatDate(start)} au ${formatDate(end)}`:start?`à partir du ${formatDate(start)}`:end?`jusqu’au ${formatDate(end)}`:'non précisée';
  const context=sessions.map((s:any)=>{
    const slug=String(s.training?.slug||'');
    if (s.scheduleKind === 'vtc-exam') {
      return [
        'Formation: Chauffeur VTC', 'Page: /vtc', `Session: ${s.title}`,
        'Échéance VTC: ' + vtcRegistrationMessage(s.startDate, s.endDate), `Examen pratique: ${formatVtcExamDate(s.examDate)}`,
        vtcCourse.startDescription, vtcCourse.examNotice, `Tarif: ${s.priceLabel || vtcCourse.priceLabel}`, `Lieu: ${s.location || vtcCourse.location}`,
      ].join('\n');
    }
    const meeting = sessionKickoff(s);
    const kickoff = meeting ? '\n' + meeting.label + ' · ' + meeting.title : '';
    const hasDeliveryPeriods=slug==='aps'||slug.startsWith('desp-');
    const deliveryPeriods=hasDeliveryPeriods?`\nPrésentiel: ${formatSplitInPersonPeriod(s) ?? formatPeriod(s.inPersonStartDate,s.inPersonEndDate)}\nDistanciel: ${formatPeriod(s.remoteStartDate,s.remoteEndDate)}`:'';
    return `Formation: ${s.training?.name} (${s.training?.title})\nPage: ${s.training?.pageUrl}\nSession: ${s.title}\nDates: du ${formatDate(s.startDate)} au ${formatDate(s.endDate)}${kickoff}${deliveryPeriods}\nExamen: ${s.examDate?formatDate(s.examDate):'non précisé'}\nTarif: ${s.priceLabel} (${s.priceCents} centimes)\nLieu: ${s.location}\nStatut: ${s.status}\nPlaces restantes: ${getSessionSeatAvailability(s).label}\nCapacité maximale de la session: ${resolveSessionSeatCapacity(s)}\nInscription: ${s.registrationUrl}\nFinancement: ${s.fundingNotes||'à vérifier avec l’équipe'}\nNotes publiques: ${s.publicNotes}`;
  }).join('\n\n---\n\n');
  return {trainings,sessions,context,selectedDynamicTrainings:trainings.map((t:any)=>t.slug),selectedSessions:sessions.map((s:any)=>s.id)};
}

