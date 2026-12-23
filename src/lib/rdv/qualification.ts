import { problem, stepsFor, type Answers, type Field } from '../qualification/model';
import { areas, flexible, optionsFor, summary, type Course, type Session, type Agent } from './model';

export type Entry = 'web' | 'sms';
export type Appointment = {
  token: string;
  mode: 'calendar' | 'priority' | 'callback';
  slots: string[];
  agent: Agent;
  data: ReturnType<typeof summary>;
};
export const campuses: Record<string,string> = {
  paris: 'Paris 2ᵉ', cote_azur:'Puget-sur-Argens · Côte d’Azur', visio:areas.video,
  distance:areas.remote, ensemble:flexible,
};
export function campusFor(place:string):string {
  return place===areas.paris?'paris':place===areas.puget || place===areas.coast?'cote_azur':
    place===areas.video?'visio':place===areas.remote?'distance':'ensemble';
}
export function placesFor(item?:Course) {
  return item ? [...new Set(item.places.map(campusFor))] : [];
}
export function sessionOptions(item:Course | undefined, centre:string | undefined, sessions:Session[]) {
  const place=item?.places.find(p=>campusFor(p)===centre);
  if(!item||!place||item.code==='DESP_VAE')return [];
  return optionsFor(item,place,sessions).filter(s=>!s.full);
}
const freeText=new Set<Field>(['nom','prenom','mail','mail_confirm','telephone','formation','centre','dates','cpf_montant']);
export function invalidAnswer(raw:unknown): Field | undefined {
  if(!raw||typeof raw!=='object'||Array.isArray(raw))return 'nom';
  const a=raw as Answers;
  const fields=stepsFor(a).flatMap(step=>step.fields);
  for(const key of fields) {
    const value=a[key];
    if(!Object.hasOwn(a,key)||typeof value!=='string'||value.length>250||problem(key,a))return key;
    if(!freeText.has(key)&&value!=='OUI'&&value!=='NON')return key;
    if(key==='accord_transmission'&&value!=='OUI')return key;
  }
  // Reject data for hidden branches even if a stale browser submits it.
  if(Object.keys(a).some(key=>!fields.includes(key as Field)))return 'accord_transmission';
}
export function checkQualification(raw:unknown,courses:Course[],dates:Session[],purpose?:unknown) {
  if(invalidAnswer(raw))return;
  const a=raw as Answers;
  const item=courses.find(c=>c.code===a.formation);
  if(!item)return;
  const vae=item.code==='DESP_VAE';
  const place=vae?areas.remote:item.places.find(p=>campusFor(p)===a.centre);
  if(!place)return;
  const options=sessionOptions(item,a.centre,dates);
  const session=options.find(s=>s.id===a.dates);
  if(!vae&&!session&&!(a.dates==='rappel'&&options.length===0))return;
  const reason=item.code==='DESP'?'compare':purpose==='money'?'money':purpose==='advice'||item.code==='ORIENTATION'?'advice':'apply';
  const project={course:item.code,place,when:session?.id||'unsure',reason,
    funding:item.agent==='aurelie'?'alternance':'unknown',france:''};
  const data=summary(item,project,session);
  if(!session)data.dates=vae?'Entrée en continu':'Recevoir les prochaines dates';
  return {item,session,data};
}
