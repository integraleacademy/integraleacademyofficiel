import 'server-only';
import { btsHighlights } from '@/data/bts-highlights';
import { upcomingCourseName, upcomingCoursePages } from '@/data/upcoming-trainings';
import { despVaeAdmin } from '@/data/despVae';
import { despInitialAdminData } from '@/data/despInitial';
import { a3pConfig } from '@/data/a3p';
import { vtcCourse } from '@/data/vtc';
import { formationCode } from '@/lib/contact-request';
import { loadPlanningSessions } from '@/lib/planning-sessions';
import { computedSeats, formatSessionNumericDate, formatSessionPeriod, parisDateKey } from '@/lib/public-sessions';
import { sessionMatchesLocation } from '@/lib/session-location-filter';
import { ssiapSessionFormula } from '@/lib/ssiap-registration';
import { areas, courseForPlanning, flexible, type Course, type Session } from './model';

const security = 'Sécurité privée et incendie';
const hybrid = '5 semaines à distance, puis 2 semaines au centre de formation à Paris 2ᵉ ou à Puget-sur-Argens.';
const remote = 'Accompagnement à distance après étude de votre expérience. Jury selon convocation.';
const regular = (code:string, label:string, path:string, note?:string, price?:string): Course => ({
  code, label, path, group:security, places:[areas.puget], agent:'cassandre', note, price,
});
const initial: Course = {
  ...regular('DESP_INIT','Dirigeant en sécurité privée · Formation initiale','/dirigeant',hybrid,despInitialAdminData.priceLabel),
  places:[areas.paris,areas.puget],
};
export const catalogue: Course[] = [
  {...initial,code:'DESP',label:'Dirigeant · Initial ou VAE à définir',path:'/despvaeouinitial',note:'Formation initiale ou validation des acquis de l’expérience (VAE). Votre conseillère vous aidera à choisir.',price:undefined,places:[areas.paris,areas.puget,areas.remote]},
  initial,
  {...regular('DESP_VAE','Dirigeant en sécurité privée · VAE','/vaedirigeant',remote,despVaeAdmin.price),places:[areas.remote]},
  regular('APS','Agent de sécurité · APS','/formations-securite/aps','Une partie de la formation se déroule à Puget-sur-Argens.'),
  regular('A3P','Protection rapprochée · A3P','/formations-securite/a3p-apr','Formation en présentiel à Puget-sur-Argens.',a3pConfig.priceLabel),
  regular('SSIAP','Sécurité incendie · SSIAP 1','/formations-securite/ssiap-1'),
  regular('SSIAP2','Chef d’équipe · SSIAP 2','/formations-securite/ssiap-2'),
  regular('SSIAP3','Chef de service · SSIAP 3','/formations-securite/ssiap-3'),
  regular('RECYCLAGE','Recyclage ou remise à niveau SSIAP','/formations-securite/recyclage-remise-a-niveau-ssiap'),
  regular('SST','Sauveteur secouriste du travail · SST','/formations-securite/sst'),
  {...regular('VTC','Chauffeur VTC','/vtc','Théorie à distance et pratique sur la Côte d’Azur.',vtcCourse.priceLabel),places:[areas.coast],group:'Transport'},
  {code:'ALTERNANCE',label:'Parcours sécurité en alternance',path:'/parcoursalternance',places:[areas.puget],group:'Alternance',agent:'aurelie'},
  ...btsHighlights.map((item):Course=>({
    code:item.slug.slice(1),label:item.shortTitle+' · '+item.title,group:'BTS en alternance',agent:'aurelie',path:item.slug,
    places:[areas.puget,areas.video],note:'En alternance à Puget-sur-Argens ou en visioconférence.',
  })),
  ...upcomingCoursePages.map(({family,course,path}):Course=>({
    code:path.slice(1),label:family.singular+' · '+upcomingCourseName(family,course),group:family.label,path,agent:'aurelie',
    places:family.id==='masteres'?[areas.paris,areas.puget]:course.anchorId==='bachelor-dms'?[areas.puget]:[flexible],
    note:course.status==='PROCHAINEMENT'?'Calendrier à préciser avec les admissions.':undefined,
  })),
  {code:'ORIENTATION',label:'Je ne sais pas encore',group:'Orientation',path:'/#formations',places:[areas.paris,areas.puget,areas.remote],agent:'cassandre'},
];

export function selectCourse(value?:string) {
  const match = catalogue.find(c=>c.code===value || c.path==='/'+value || c.code===formationCode(value));
  return match?.code ?? '';
}

function price(label:unknown,cents:unknown) {
  if(typeof label==='string' && label.trim()) return label.trim();
  return typeof cents==='number' && cents>0 ? (cents/100).toLocaleString('fr-FR',{style:'currency',currency:'EUR'}):'';
}
export async function publishedDates():Promise<Session[]> {
  const rows=await loadPlanningSessions();
  const result:Session[]=[];
  for(const s of rows){
    if (!s.id || !s.startDate || !s.training || ['HIDDEN','COMING_SOON'].includes(s.status)) continue;
    const slug=String(s.training.slug || '');
    const key=slug==='ssiap1'?'SSIAP':slug==='apr'?'A3P':formationCode(slug) || (slug.includes('recyclage') || slug.includes('remise-a-niveau')?'RECYCLAGE':'');
    const item=courseForPlanning(catalogue,key,String(s.training.pageUrl||''),slug);
    if(!item || ['DESP_VAE','DESP','ORIENTATION'].includes(item.code))continue;
    const start=parisDateKey(new Date(s.startDate));
    if(start<parisDateKey())continue;
    const place=item.places.length===1 ? item.places[0] :
      s.datePrecision==='month'? flexible : sessionMatchesLocation(s,'paris')? areas.paris :
      sessionMatchesLocation(s,'cote-azur')?areas.puget:flexible;
    const formula = item.code==='SSIAP' ? ssiapSessionFormula(s.title):undefined;
    const vtc=item.code==='VTC';
    const month=s.datePrecision==='month';
    const period=month?new Date(s.startDate).toLocaleDateString('fr-FR',{month:'long',year:'numeric',timeZone:'Europe/Paris'}):
      vtc?'Théorie le '+formatSessionNumericDate(s.endDate):s.endDate?formatSessionPeriod(s.startDate,s.endDate):'Le '+formatSessionNumericDate(s.startDate);
    const label=period+(formula ? (formula==='ssiap-1-sst'?' · avec SST':' · sans SST'):'');
    const detail=vtc?'Inscription avant le '+formatSessionNumericDate(s.startDate):[
      item.code==='DESP_INIT' && s.inPersonStartDate && s.inPersonEndDate ?
        'Au centre du '+formatSessionNumericDate(s.inPersonStartDate)+' au '+formatSessionNumericDate(s.inPersonEndDate) : '',
      s.examDate?'Examen le '+formatSessionNumericDate(s.examDate):'',
    ].filter(Boolean).join(' · ');
    const row={id:String(s.id),code:item.code,place,start,label,price:price(s.priceLabel,s.priceCents)||item.price||'',detail,formula,full:computedSeats(s)===0};
    result.push(row);
    if(item.code==='DESP_INIT')result.push({...row,code:'DESP',label:'Initial · '+label});
  }
  return result.sort((a,b)=>a.start.localeCompare(b.start));
}
