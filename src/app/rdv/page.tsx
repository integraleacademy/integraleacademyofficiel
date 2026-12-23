import { headers } from 'next/headers';
import { notFound } from 'next/navigation';
import { testOrigin } from '@/lib/qualification/environment';
import { catalogue, publishedDates, selectCourse } from '@/lib/rdv/catalogue';
import { emptyProject, flexible } from '@/lib/rdv/model';
import { CallJourney } from './CallJourney';

export const dynamic='force-dynamic';
export const metadata={ title:'Être rappelé gratuitement', robots:{index:false,follow:false},referrer:'no-referrer' };

type Query=Record<string,string|string[]|undefined>;
export default async function Page({searchParams}:{searchParams:Promise<Query>}) {
  if(!testOrigin((await headers()).get('host')))notFound();
  const query=await searchParams;
  const get=(k:string):string=>{const value=query[k];return typeof value==='string'?value:''};
  const dates=await publishedDates();
  const input=get('formation');
  const code=selectCourse(input);
  const requested=get('session');
  const selected=requested?dates.find(d=>d.id===requested && !d.full && (!code||d.code===code)):undefined;
  const c=catalogue.find(entry=>entry.code===(selected?.code || code));
  const place=get('lieu')==='paris'?'Paris 2ᵉ':get('lieu')==='cote-azur'?'Puget-sur-Argens':'';
  const initial={...emptyProject,course:c?.code||'',
    reason:get('motif')==='money'?'money':get('motif')==='support'?'support':code==='DESP'?'compare':'',
    place:selected?.place || (c?.places.includes(place)?place:c?.places.length===1 && c.places[0]===flexible?flexible:''),
    when:selected?.id||'',funding:'unknown'};
  const cur=c?.code||input;
  const group=cur==='bts'?'BTS en alternance':cur==='INCENDIE'?'Sécurité privée et incendie':
    ['bachelors','masteres','titres-professionnels'].includes(cur) ? catalogue.find(entry=>entry.path.startsWith('/'+cur+'/'))?.group||'' : '';
  return <CallJourney key={[cur,requested,initial.reason,place,get('source')].join('|')} initial={initial}
    source={get('source')==='sms'?'sms':'web'} courses={catalogue} dates={dates}
    group={group} missing={!!requested&&!selected}/>;
}
