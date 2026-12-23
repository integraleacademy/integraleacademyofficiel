import { createHmac, randomBytes, randomUUID } from 'node:crypto';
import { testOrigin } from '@/lib/qualification/environment';
import { catalogue, publishedDates } from '@/lib/rdv/catalogue';
import { cleanPhone, dateInParis, type Agent } from '@/lib/rdv/model';
import { addTicket, freeSlots, prune, publicReceipt, type Register } from '@/lib/rdv/desk';
import { counts, track, validVisit, type Visits } from '@/lib/rdv/progress';
import { slotsAfter } from '@/lib/rdv/timetable';
import { checkQualification, invalidAnswer, type Appointment } from '@/lib/rdv/qualification';

export const runtime='nodejs';
export const dynamic='force-dynamic';

// Only opaque, short-lived test authorizations and non-identifying booking details.
// Never persist the answers, CPF balance, name, email or raw telephone number.
type Permit=Omit<Parameters<typeof addTicket>[1],'ref'|'slot'|'mode'> & {course:string; cutoff?:string};
const scope=globalThis as typeof globalThis & {
  iaQualifiedTest?:{tickets:Register; permits:Map<string,Permit>; key:Buffer; visits:Visits};
};
const trial=scope.iaQualifiedTest??={tickets:new Map(),permits:new Map(),key:randomBytes(32),visits:new Map()};
const desk:Register=trial.tickets;
const permits:Map<string,Permit>=trial.permits;
const visits:Visits=trial.visits;
const digest=(v:string)=>createHmac('sha256',trial.key).update(v).digest('hex');
const options={'Cache-Control':'private, no-store','X-Robots-Tag':'noindex, nofollow'};
function json(value:unknown,status=200){return Response.json(value,{status,headers:options})}
function expire(){
  const now=Date.now();
  prune(desk,now);
  for(const [id,p] of permits)if(now-p.created>=30*60_000)permits.delete(id);
}
function agenda(token:string,p:Permit):Appointment{
  const open=freeSlots(desk,p.agent,slotsAfter(p.agent,dateInParis(new Date())));
  const slots=open.filter(v=>!p.cutoff||v.slice(0,10)<p.cutoff);
  return {token,slots,agent:p.agent,data:p.data,mode:slots.length?'calendar':p.cutoff?'priority':'callback'};
}
function duplicate(p:Permit){
  return [...desk.values()].some(t=>t.emailKey===p.emailKey||t.phoneKey===p.phoneKey);
}
export function GET(req:Request) {
  if(!testOrigin(req.headers.get('host')))return json({},404);
  if(new URL(req.url).searchParams.get('stats')==='1')return json(counts(visits,Date.now()));
  return json({error:'qualification_required'},403);
}
export async function POST(req:Request) {
  const origin=testOrigin(req.headers.get('host'));
  if(!origin||req.headers.get('origin')!==origin)return json({},403);
  if(req.headers.get('content-type')?.split(';')[0]!=='application/json'||Number(req.headers.get('content-length'))>8192)return json({},400);
  const body=await req.json().catch(()=>null);
  if(!body||typeof body!=='object'||Array.isArray(body))return json({},400);
  expire();
  const visit=validVisit(body.visit)?body.visit:undefined;
  const source=body.source==='sms'?'sms':'web';
  if(body.action==='track'){
    if(!visit||!['project','info','support','locations'].includes(body.step))return json({},400);
    track(visits,visit,source,body.step,Date.now());
    return json({ok:true});
  }
  if(body.action==='cancel'||body.action==='view'){
    const row=typeof body.ref==='string'?desk.get(body.ref):undefined;
    if(!row)return json({error:'expired'},404);
    if(body.action==='cancel'){
      if(row.visit)track(visits,row.visit,row.source,'cancelled',Date.now());
      desk.delete(row.ref);return json({cancelled:true});
    }
    return json({receipt:publicReceipt(row)});
  }
  if(body.action==='qualify'){
    const field=invalidAnswer(body.answers);
    if(field)return json({error:'incomplete',field},422);
    const checked=checkQualification(body.answers,catalogue,await publishedDates(),body.purpose);
    if(!checked)return json({error:'session'},422);
    const permit:Permit={
      agent:checked.item.agent,course:checked.item.code,cutoff:checked.session?.start,source,visit,
      created:Date.now(),data:checked.data,emailKey:digest(body.answers.mail.trim().toLowerCase()),
      phoneKey:digest(cleanPhone(body.answers.telephone)),
    };
    if(duplicate(permit))return json({error:'duplicate'},409);
    if(permits.size>=2000)return json({error:'full'},503);
    const token=randomUUID();
    permits.set(token,permit);
    const appointment=agenda(token,permit);
    if(visit) {
      track(visits,visit,source,'contact',Date.now());
      if(appointment.mode==='calendar')track(visits,visit,source,'slots',Date.now());
    }
    return json({appointment});
  }
  const token=body.token;
  const p=typeof token==='string'?permits.get(token):undefined;
  if(!p)return json({error:'qualification_required'},403);
  if(body.action==='discard'){permits.delete(token);return json({discarded:true})}
  if(body.action!=='reserve'||typeof body.slot!=='string'||typeof body.mode!=='string')return json({},400);
  // An old shortcut or a caller-provided project can never replace the validated selection.
  if(Object.keys(body).some(k=>!['action','token','slot','mode'].includes(k)))return json({error:'invalid'},400);
  if(p.data.session){
    const dates=await publishedDates();
    const selected=dates.find(d=>d.id===p.data.session&&d.code===p.course);
    if(!selected||selected.full||selected.start!==p.cutoff){
      permits.delete(token);return json({error:'session'},422);
    }
  }
  expire();
  if(permits.get(token)!==p)return json({error:'qualification_required'},403);
  if(duplicate(p))return json({error:'duplicate'},409);
  const current=agenda(token,p);
  if(body.mode!==current.mode||(current.mode==='calendar'?!current.slots.includes(body.slot):body.slot!=='')){
    return json({error:'busy',appointment:current},409);
  }
  const {course:unusedCourse,cutoff:unusedCutoff,...base}=p;
  const row={...base,ref:randomUUID(),created:Date.now(),slot:body.slot,mode:current.mode};
  const status=addTicket(desk,row);
  if(status!=='created')return json({error:status},409);
  permits.delete(token);
  if(row.visit)track(visits,row.visit,row.source,row.mode,Date.now());
  return json({receipt:publicReceipt(row)},201);
}
