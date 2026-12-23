import { headers } from 'next/headers';
import { notFound } from 'next/navigation';
import { testOrigin } from '@/lib/qualification/environment';
import type { Answers } from '@/lib/qualification/model';
import { catalogue, publishedDates, selectCourse } from '@/lib/rdv/catalogue';
import { campusFor, placesFor, sessionOptions } from '@/lib/rdv/qualification';
import { QualificationForm } from '../demande-informations-formations/essai/QualificationForm';

export type Query=Record<string,string|string[]|undefined>;
export async function BookingEntry({query,booking}:{query:Query;booking:boolean}) {
  if(!testOrigin((await headers()).get('host')))notFound();
  const get=(k:string)=>{const v=query[k];return typeof v==='string'?v:''};
  const dates=await publishedDates();
  const input=get('formation');
  const code=selectCourse(input);
  const requested=get('session');
  const period=get('periode');
  const formula=code==='SSIAP'&&['ssiap-1','ssiap-1-sst'].includes(get('formule'))?get('formule'):undefined;
  const selected=dates.find(d=>!d.full&&(!code||d.code===code)&&
    (requested?d.id===requested:!!code&&!!period&&d.label.split(' · ')[0]===period)&&
    (!formula||!d.formula||d.formula===formula));
  const item=catalogue.find(c=>c.code===(selected?.code||code));
  const initial:Answers={};
  if(item){
    initial.formation=item.code;
    const locations=placesFor(item);
    const requestedCampus=get('lieu').replace('-','_');
    const fixed=selected?campusFor(selected.place):'';
    const campus=locations.includes(fixed)?fixed:locations.includes(requestedCampus)?requestedCampus:
      selected?locations[0]:undefined;
    if(item.code!=='DESP_VAE'&&campus){
      initial.centre=campus;
      if(selected&&sessionOptions(item,campus,dates).some(s=>s.id===selected.id))initial.dates=selected.id;
    }
  }
  const group=input==='bts'?'BTS en alternance':input==='INCENDIE'?'Sécurité privée et incendie':
    ['bachelors','masteres','titres-professionnels'].includes(input)?catalogue.find(c=>c.path.startsWith('/'+input+'/'))?.group||'':'';
  const source=get('source')==='sms'?'sms':'web';
  const purpose=get('motif')==='money'?'money':item?.code==='ORIENTATION'?'advice':'apply';
  const programs=[...catalogue].sort((a,b)=>Number(b.group===group)-Number(a.group===group));
  return <QualificationForm key={[input,requested,period,formula,initial.centre,purpose,source].join('|')}
    initial={initial} dates={dates} programs={programs} formula={formula} unavailable={!!requested&&!initial.dates}
    booking={booking} source={source} initialPurpose={purpose}/>;
}
