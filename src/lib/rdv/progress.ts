// Anonymous journey counters on TEST. No cookies, stored contact details or course history.
export const steps=['project','info','support','locations','slots','contact'] as const;
type Step=typeof steps[number] | 'calendar' | 'priority' | 'callback' | 'cancelled';
type Source='sms'|'web';
export type Visits=Map<string,{since:number;source:Source;seen:Set<Step>}>;
const lifetime = 4*60*60*1000;
export function validVisit(id:unknown):id is string {
  return typeof id==='string' && /^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/.test(id);
}
function removeOld(visits:Visits,now:number) {
  for(const [key,visit] of visits) if(now-visit.since>lifetime)visits.delete(key);
}
export function track(visits:Visits,id:string,source:Source,step:Step,now:number) {
  if(!validVisit(id))return;
  removeOld(visits,now);
  let visit=visits.get(id);
  if(!visit){
    if(visits.size>=2000)return;
    visit={since:now,source,seen:new Set<Step>(['project'])};
    visits.set(id,visit);
  }
  if(step==='calendar')visit.seen.add('slots');
  if(step==='calendar'||step==='callback'||step==='priority')visit.seen.add('contact');
  visit.seen.add(step);
}
export function counts(visits:Visits,now:number){
  removeOld(visits,now);
  const items=[...visits.values()];
  const count=(step:Step)=>items.filter(v=>v.seen.has(step)).length;
  return {opened:items.length,web:items.filter(v=>v.source==='web').length,sms:items.filter(v=>v.source==='sms').length,
    info:count('info'),support:count('support'),locations:count('locations'),slots:count('slots'),
    contact:count('contact'),booked:count('calendar'),priority:count('priority'),callback:count('callback'),
    cancelled:count('cancelled')};
}
export type Stats=ReturnType<typeof counts>;
