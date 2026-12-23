import { createHmac, randomBytes, randomUUID } from 'node:crypto';
import { testOrigin } from '@/lib/qualification/environment';
import { catalogue, publishedDates } from '@/lib/rdv/catalogue';
import { cleanPhone, correctContact, dateInParis, questionsComplete, resolveSession, routeFor, summary, type Agent, type RequestData } from '@/lib/rdv/model';
import { addTicket, freeSlots, prune, publicReceipt, type Register } from '@/lib/rdv/desk';
import { counts, steps, track, validVisit, type Visits } from '@/lib/rdv/progress';
import { slotsAfter } from '@/lib/rdv/timetable';

export const runtime='nodejs';
export const dynamic='force-dynamic';

// Temporary single-instance test store. Do not retain names, raw phone numbers or e-mail addresses.
const scope=globalThis as typeof globalThis & {iaTestRdv?:{tickets:Register,key:Buffer};iaRdvStats?:Visits};
const trial=scope.iaTestRdv??={tickets:new Map(),key:randomBytes(32)};
const desk: Register = trial.tickets;
const visits:Visits=scope.iaRdvStats??=new Map();
function digest(value:string){return createHmac('sha256',trial.key).update(value).digest('hex')}
const options={ 'Cache-Control':'private, no-store', 'X-Robots-Tag':'noindex, nofollow' };
function json(value:unknown,status=200){return Response.json(value,{status,headers:options})}
function available(agent:Agent){
  prune(desk,Date.now());
  return freeSlots(desk,agent,slotsAfter(agent,dateInParis(new Date())));
}
export function GET(req:Request) {
  if(!testOrigin(req.headers.get('host'))) return json({},404);
  if(new URL(req.url).searchParams.get('stats')==='1')return json(counts(visits,Date.now()));
  return json({cassandre:available('cassandre'),aurelie:available('aurelie')});
}
export async function POST(req:Request){
  const origin=testOrigin(req.headers.get('host'));
  if(!origin || req.headers.get('origin')!==origin) return json({},403);
  if(req.headers.get('content-type')?.split(';')[0]!=='application/json' || Number(req.headers.get('content-length'))>4096) return json({},400);
  const body=await req.json().catch(()=>null);
  if(!body || typeof body!=='object')return json({},400);
  prune(desk,Date.now());
  const visit=validVisit(body.visit)?body.visit:undefined;
  const source=body.source==='sms'?'sms':'web';
  if(body.action==='track'){
    if(!visit||!steps.includes(body.step))return json({},400);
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
  const {name,email,phone,slot,project:p}=body as {name:string;email:string;phone:string;slot:string;project:RequestData};
  if(body.action!=='reserve'||body.consent!==true||!p||
    [name,email,phone,slot,p.course,p.reason,p.place,p.when,p.funding,p.france].some(v=>typeof v!=='string'||v.length>180)||
    !correctContact(name,email,phone))return json({error:'contact'},400);
  const item=catalogue.find(c=>c.code===p.course);
  const sessions=await publishedDates();
  if(!item||!questionsComplete(item,p,sessions))return json({error:'project'},422);
  const session=resolveSession(item,p,sessions);
  const slots=available(item.agent);
  const route=routeFor(p,session,slots[0]);
  const mode=route==='later'?'calendar':route;
  if(mode!=='calendar'&&mode!=='priority'&&mode!=='callback')return json({error:'project'},422);
  if((mode==='calendar'&&(!slots.includes(slot)||(session && slot.slice(0,10)>=session.start)))||(mode!=='calendar'&&slot))return json({error:'busy'},409);
  const row:Parameters<typeof addTicket>[1]={
    ref:randomUUID(),created:Date.now(),agent:item.agent,source,visit,
    slot,mode,emailKey:digest(email.trim().toLowerCase()),phoneKey:digest(cleanPhone(phone)),
    data:summary(item,p,session),
  };
  const status=addTicket(desk,row);
  if(status!=='created')return json({error:status},409);
  if(visit)track(visits,visit,source,row.mode,Date.now());
  return json({receipt:publicReceipt(row)},201);
}
