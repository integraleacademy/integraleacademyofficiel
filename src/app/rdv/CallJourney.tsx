'use client';
import Link from 'next/link';
import { useState,useRef,useEffect,useCallback, type FormEvent } from 'react';
import { TeamPortrait } from '@/components/TeamPortrait';
import { agents,areas,cleanPhone,correctContact,describeDate,describeSlot,emptyProject,flexible,france,funding,horizons,optionsFor,other,reasons,resolveSession,routeFor,type Agent,type Course,type RequestData,type Session } from '@/lib/rdv/model';
import type { Receipt } from '@/lib/rdv/desk';
import s from './rdv.module.css';

type Props={courses:Course[];dates:Session[];initial:RequestData;source:'sms'|'web';missing:boolean;group:string};
type Agenda=Record<Agent,string[]>;
type Step='project'|'slots'|'contact'|'success';
const API='/api/rdv/essai';
const recordKey='ia-rdv-essai';
const readRef=()=>{try{return sessionStorage.getItem(recordKey)||''}catch{return ''}};
function keepRef(ref:string){try{if(ref)sessionStorage.setItem(recordKey,ref);else sessionStorage.removeItem(recordKey)}catch{/* storage is optional */}}
async function post(input:object){
  const res=await fetch(API,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(input)});
  return await res.json() as {receipt?:Receipt;error?:string;cancelled?:boolean};
}
const anonymous={name:'',phone:'',email:''};
function values(map:Record<string,string>) {
  return Object.entries(map).map(([v,label])=><option key={v} value={v}>{label}</option>);
}
function slotTime(key:string){return key.slice(11).replace(':',' h ')}
function Dates({item,dates}:{item:Course;dates:Session[]}){
  return <div className={s.info}>
    <h3>Dates et tarifs</h3>
    {item.note && <p>{item.note}</p>}
    {dates.length>0?<ul className={s.dates}>{dates.slice(0,8).map(d=><li key={d.id}>
      <div><strong>{d.label}</strong><small>{[d.place!==flexible?d.place:'',d.detail,d.full?'Complet':''].filter(Boolean).join(' · ')}</small></div>
      <b>{d.price || 'Tarif sur demande'}</b>
    </li>)}</ul>:<p>{item.code==='DESP_VAE'?'Calendrier individuel':item.agent==='aurelie'?'Rentrée à préciser':'Dates sur demande'} · {item.price||'Tarif à confirmer'}</p>}
    <div className={s.links}><Link href={item.path}>Voir la formation ↗</Link><Link href="/planning">Tout le planning ↗</Link></div>
  </div>
}
export function CallJourney({courses,dates,initial,source,missing,group}:Props) {
  const [p,setP]=useState(initial);
  const [step,setStep]=useState<Step>('project');
  const [agendas,setAgendas]=useState<Agenda>();
  const [day,setDay]=useState('');
  const [slot,setSlot]=useState('');
  const [contact,setContact]=useState(anonymous);
  const [receipt,setReceipt]=useState<Receipt>();
  const [known,setKnown]=useState('');
  const [consent,setConsent]=useState(false);
  const [error,setError]=useState('');
  const [busy,setBusy]=useState(false);
  const [loadError,setLoadError]=useState(false);
  const [more,setMore]=useState(false);
  const [byPass,setByPass]=useState(false);
  const anchor=useRef<HTMLDivElement>(null);
  const pending=useRef(false);
  const visit=useRef('');
  const [awaitingRestart,setAwaitingRestart]=useState(false);
  const item=courses.find(c=>c.code===p.course);
  const agent=item?.agent || courses.find(c=>c.group===group)?.agent || 'cassandre';
  const adviser=agents[agent];
  const options=item?optionsFor(item,p.place,dates):[];
  const session=item?resolveSession(item,p,dates):undefined;
  const allSlots=agendas?.[agent]||[];
  const slots=session?allSlots.filter(v=>v.slice(0,10)<session.start):allSlots;
  const days=[...new Set(slots.map(key=>key.slice(0,10)))];
  const activeDay=days.includes(day)?day:days[0];
  const route=routeFor(p,session,allSlots[0]);
  const urgent=route==='priority';
  const callback=urgent||route==='callback';
  const info=p.reason==='info', support=p.reason==='support';
  const groups=[...new Set(courses.map(c=>c.group))].sort((a,b)=>a===group?-1:b===group?1:0);
  const load=useCallback(async()=>{
    setLoadError(false);
    try {
      const r=await fetch(API,{cache:'no-store'});
      const v:Agenda=await r.json();
      if(!r.ok||!Array.isArray(v.cassandre)||!Array.isArray(v.aurelie))throw Error();
      setAgendas(v);
    }catch{setLoadError(true)}
  },[]);
  useEffect(()=>{setKnown(readRef());void load()},[load]);
  const phase=step!=='project'?step:support?'support':info&&item?'info':p.place===other?'locations':'project';
  useEffect(()=>{
    if(phase==='success'||awaitingRestart||!window.crypto?.randomUUID)return;
    visit.current ||= crypto.randomUUID();
    void post({action:'track',visit:visit.current,source,step:phase}).catch(()=>{});
  },[phase,source,awaitingRestart]);
  function go(to:Step) {
    setStep(to);setError('');setConsent(false);
    requestAnimationFrame(()=>{anchor.current?.focus({preventScroll:true});anchor.current?.scrollIntoView({block:'start'})});
  }
  function change(part:Partial<RequestData>){
    setAwaitingRestart(false);
    setError('');setMore(false);setByPass(false);setDay('');setSlot('');
    setP(prev=>({...prev,...part}));
  }
  function choose(code:string){
    const c=courses.find(x=>x.code===code);
    change({...emptyProject,course:code,reason:p.reason==='compare'&&!code.startsWith('DESP')?'':p.reason,
      place:c?.places.length===1&&c.places[0]===flexible?flexible:'',funding:'unknown'});
  }
  function start(){
    setAwaitingRestart(false);
    visit.current='';
    setSlot('');setDay('');setP(initial);setMore(false);setByPass(false);setContact(anonymous);
    go('project');void load();
  }
  function projectNext(e:FormEvent){
    e.preventDefault();
    if(support||info||!item||!agendas||p.place===other)return;
    setAwaitingRestart(false);
    if(route==='later'&&!byPass){setByPass(true);return}
    go(callback?'contact':'slots');
  }
  async function send(e:FormEvent) {
    e.preventDefault();
    if(!item||!consent||pending.current)return;
    const {name,phone,email}=contact;
    if(!correctContact(name,email,phone)){setError('Vérifiez votre nom, votre e-mail et votre numéro de téléphone avec son indicatif.');return}
    pending.current=true;setBusy(true);setError('');
    try{
      const answer=await post({action:'reserve',visit:visit.current,project:p,slot:callback?'':slot,source,consent,name:name.trim(),email:email.trim(),phone:cleanPhone(phone)});
      if(answer.receipt){
        setReceipt(answer.receipt);keepRef(answer.receipt.ref);setKnown(answer.receipt.ref);go('success');
      }else if(answer.error==='busy'){
        await load();setSlot('');go('project');setError('Les disponibilités ont changé. Vérifiez le prochain horaire proposé.');
      }else if(answer.error==='duplicate'){
        setError('Un RDV ou un rappel est déjà en cours pour ces coordonnées d’essai. Ouvrez votre essai précédent pour l’annuler ou utilisez un autre contact fictif.');
      }else if(answer.error==='project'){
        go('project');setError('Cette session ou cette demande doit être vérifiée. Choisissez à nouveau vos préférences.');
      }else setError('Impossible de valider cet essai. Vérifiez vos coordonnées ou réessayez.');
    }catch{setError('La confirmation n’a pas pu être vérifiée. Réessayez dans quelques instants.')}
    finally{pending.current=false;setBusy(false)}
  }
  async function manage(action:'view'|'cancel'){
    const ref=action==='cancel'?receipt?.ref:known;
    if(!ref||busy)return;
    setBusy(true);
    try {
      const result=await post({action,ref});
      if(result.receipt){
        if(receipt?.ref!==result.receipt.ref)setContact(anonymous);
        setReceipt(result.receipt);go('success');
      }else if(result.error==='expired'||result.cancelled){
        keepRef('');setKnown('');setReceipt(undefined);start();
        // Returning automatically after a cancellation is not a new visitor from the SMS.
        setAwaitingRestart(true);
        setError(result.cancelled?'Essai annulé. Le créneau est à nouveau libre.':'Cet essai a expiré.');
      }else setError('Cet essai est momentanément inaccessible.');
    }catch{setError('Connexion interrompue. Réessayez.')}
    finally{setBusy(false)}
  }
  function example(){
    const id=String(crypto.getRandomValues(new Uint32Array(1))[0]%10000).padStart(4,'0');
    setContact({name:'Camille Martin',email:'camille.'+id+'@example.com',phone:'06 39 98 '+id.slice(0,2)+' '+id.slice(2)});
    setConsent(false);setError('');
  }
  const showAdviser=step==='success'&&receipt?receipt.agent:agent;
  const advisoryOnly=step==='project'&&(support||info);
  const label=step==='success'?'Confirmation':step==='contact'?'Coordonnées':step==='slots'?'Horaire':'Projet';
  return <section className={s.surface} aria-labelledby="titre-rdv">
    <div className={s.wrap}>
      <div className={s.trial}><span><b>Site de test</b> · Aucun appel, SMS ou RDV réel</span><div className={s.links}><Link href="/rdv/suivi">Suivi des essais</Link><Link href="/rdv/standard">Tester le standard →</Link></div></div>
      <div className={s.layout}>
        <aside className={s.intro}>
          <div className={s.eyebrow}>RDV téléphonique</div>
          <h1 id="titre-rdv">Être rappelé <em>gratuitement</em></h1>
          <p>{agendas&&urgent&&step!=='success'?'Votre session approche. Demandez un rappel prioritaire à votre conseillère formation Intégrale Academy.':'Choisissez votre horaire. Votre conseillère formation Intégrale Academy vous appelle directement.'}</p>
          <div className={s.person}>
            <TeamPortrait person={showAdviser} size={80} alt="" />
            <div><strong>{agents[showAdviser]}</strong><span>{showAdviser==='aurelie'?'Admissions et alternance':'Formations professionnelles'}</span></div>
          </div>
          <div className={s.duration}>15 min <i/> Sans engagement</div>
        </aside>
        <div className={s.card} ref={anchor} tabIndex={-1}>
          <div className={s.track} aria-label={'Étape en cours · '+label}>
            {['Projet',...((step==='success'?receipt?.slot:!agendas||!callback)?['Horaire']:[]),'Coordonnées'].map((v,i)=>
              <span key={v} aria-current={label===v?'step':undefined} data-done={step==='success'||step==='contact'&&v!=='Coordonnées'||step==='slots'&&v==='Projet'}><i>{i+1}</i>{v}</span>)}
          </div>
          {known&&step!=='success'&&<button type="button" className={s.inline} disabled={busy} onClick={()=>manage('view')}>Retrouver mon dernier essai →</button>}
          {step==='project'&&<form className={s.form} onSubmit={projectNext}>
            <h2>Parlons de votre projet</h2>
            {!support&&<label>Quelle formation vous intéresse ?
              <select value={p.course} onChange={e=>choose(e.target.value)} required>
                <option value="">Choisir une formation</option>
                {groups.map(g=><optgroup key={g} label={g}>{courses.filter(c=>c.group===g).map(c=><option key={c.code} value={c.code}>{c.label}</option>)}</optgroup>)}
              </select>
            </label>}
            {missing&&p.course===initial.course&&!p.when&&<div className={s.notice}>Cette session n’est plus disponible. Choisissez une autre date.</div>}
            <label>Quel est votre besoin ?
              <select value={p.reason} required onChange={e=>{
                const reason=e.target.value;
                if(reason==='compare'&&p.course!=='DESP')change({course:'DESP',reason});
                else change({reason});
              }}>
                <option value="">Choisir un motif</option>
                {Object.entries(reasons).filter(([key])=>key!=='compare'||p.course.startsWith('DESP')).map(([v,t])=><option key={v} value={v}>{t}</option>)}
              </select>
            </label>
            {support&&<div className={s.info}><h3>Votre dossier en cours</h3>
              <p>Pour une convocation, un document ou vos accès, retrouvez les informations dans votre espace stagiaire ou contactez le secrétariat.</p>
              <div className={s.links}><Link href="/contact#coordonnees">Coordonnées du secrétariat →</Link></div>
            </div>}
            {info&&item&&<>
              {item.places.includes(areas.paris)&&item.places.includes(areas.puget)&&<label>Dans quel centre ?
                <select value={item.places.includes(p.place)?p.place:''} onChange={e=>change({place:e.target.value,when:''})}>
                  <option value="">Tous les centres</option>
                  {item.places.map(place=><option key={place}>{place}</option>)}
                </select>
              </label>}
              {p.place===areas.paris&&p.course.startsWith('DESP')&&<p className={s.campus}>Centre de Paris · 34 rue Poissonnière, 75002 Paris</p>}
              <Dates item={item} dates={options}/>
              <button type="button" className={s.secondary} onClick={()=>change({reason:'advice'})}>J’ai aussi une question</button>
            </>}
            {item&&!advisoryOnly&&<>
              {item.note&&<p className={s.hint}>{item.note}</p>}
              {p.place===areas.paris&&p.course.startsWith('DESP')&&<p className={s.campus}>Centre de Paris · 34 rue Poissonnière, 75002 Paris</p>}
              <div className={s.pair}>
                {!(item.places.length===1&&item.places[0]===flexible)&&<label>Où vous former ?
                  <select value={p.place} required onChange={e=>change({place:e.target.value,when:''})}>
                    <option value="">Choisir le lieu</option>
                    {[...item.places,flexible,...(item.code==='DESP_VAE'?[]:[other])].map(a=><option key={a}>{a}</option>)}
                  </select>
                </label>}
                {p.place!==other&&<label>Quand commencer ?
                  <select required value={p.when} onChange={e=>change({when:e.target.value})}>
                    <option value="">Choisir une période</option>
                    {options.some(d=>!d.full)&&<option value="next">{horizons.next}</option>}
                    {values({soon:horizons.soon,later:horizons.later,unsure:horizons.unsure})}
                    {options.length>0&&<optgroup label="Sessions du planning">{options.map(d=><option key={d.id} value={d.id} disabled={d.full}>{d.label}{options.some(t=>t.place!==d.place)?' · '+d.place:''}{d.full?' · complet':''}</option>)}</optgroup>}
                  </select>
                </label>}
              </div>
              {p.place===other?<div className={s.info}><h3>Les lieux possibles</h3>
                <p>{item.places.join(' · ')}</p>
                <p>Vous ne pouvez pas vous déplacer ? Une conseillère peut étudier les autres possibilités avec vous.</p>
                <button type="button" className={s.secondary} onClick={()=>change({place:flexible,when:'unsure',reason:'advice'})}>Étudier les alternatives</button>
                <Link className={s.inline} href="/contact#venir">Voir les accès aux centres →</Link>
              </div>:<>
                {session&&<div className={s.hint}>{[session.place===flexible?'':session.place,session.label,session.price,session.detail].filter(Boolean).join(' · ')}</div>}
                {item.code==='DESP'&&p.place===areas.remote&&<p className={s.hint}>La formation initiale nécessite une présence au centre. L’accompagnement VAE à distance dépend de votre expérience.</p>}
                <label>Quel financement envisagez-vous ?
                  <select value={p.funding} onChange={e=>change({funding:e.target.value,france:''})}>
                    {values(funding)}
                  </select>
                </label>
                {p.funding==='ft'&&<label>Où en êtes-vous avec France Travail ?
                  <select required value={p.france} onChange={e=>change({france:e.target.value})}>
                    <option value="">Choisir ma situation</option>{values(france)}
                  </select></label>}
                {agendas&&urgent&&<div className={s.notice} role="status"><strong>Rappel prioritaire</strong>
                  {allSlots.length>0?'Le premier créneau du '+describeDate(allSlots[0],true)+' arrive trop tard pour cette session. ':'Aucun horaire disponible avant cette session. '}
                  Votre demande sera signalée à {adviser}. Une place en formation reste à confirmer.</div>}
                {agendas&&route==='later'&&byPass&&<Dates item={item} dates={options}/>}
              </>}
            </>}
            {!advisoryOnly&&p.place!==other&&<>
              {loadError?<button type="button" className={s.secondary} onClick={load}>Recharger l’agenda</button>:
                <button type="submit" className={s.primary} disabled={!agendas}>{!agendas?'Chargement de l’agenda…':urgent?'Demander un rappel prioritaire':callback?'Demander un rappel':route==='later'&&!byPass?'Découvrir les dates et tarifs':'Choisir mon créneau'} <span aria-hidden="true">→</span></button>}
              {route==='later'&&!byPass&&agendas&&<button type="button" className={s.inline} onClick={()=>setByPass(true)}>J’ai besoin d’un RDV téléphonique</button>}
            </>}
            {!support&&<button type="button" className={s.subtle} onClick={()=>change({reason:'support'})}>Déjà inscrit ? Accéder au secrétariat</button>}
          </form>}
          {step==='slots'&&item&&<div className={s.form}>
            <h2>Choisissez votre créneau</h2>
            <p className={s.hint}>{item.label} · {adviser} vous appelle pendant 15 minutes. Horaires d’essai, heure de Paris.</p>
            <div className={s.days} role="group" aria-label="Jour du RDV téléphonique">
              {days.slice(0,more?days.length:4).map(d=><button type="button" key={d} aria-pressed={activeDay===d} onClick={()=>{setDay(d);setSlot('')}}>{describeDate(d,true)}</button>)}
            </div>
            {days.length>4&&<button type="button" className={s.inline} onClick={()=>{if(more&&!days.slice(0,4).includes(activeDay)){setDay('');setSlot('')}setMore(!more)}}>{more?'Réduire les dates':'Afficher les autres jours'}</button>}
            {activeDay&&<h3>{describeDate(activeDay)}</h3>}
            <div className={s.hours} role="group" aria-label="Heure du RDV téléphonique">
              {slots.filter(v=>v.startsWith(activeDay)).map(v=><button key={v} type="button" aria-pressed={slot===v} onClick={()=>setSlot(v)}>{slotTime(v)}</button>)}
            </div>
            <button type="button" disabled={!slot} className={s.primary} onClick={()=>go('contact')}>Continuer {slot?'à '+slotTime(slot):''} →</button>
            <button type="button" className={s.subtle} onClick={()=>go('project')}>← Modifier mon projet</button>
          </div>}
          {step==='contact'&&item&&<form className={s.form} onSubmit={send}>
            <h2>{urgent?'Votre rappel prioritaire':'Vos coordonnées'}</h2>
            <div className={s.info}><strong>{item.label}</strong><p>{slot?describeSlot(slot):'Demande de rappel sans horaire garanti'} · {adviser}</p>
              <p>{[p.place,session?.label||horizons[p.when],funding[p.funding]].join(' · ')}</p></div>
            <button type="button" className={s.inline} onClick={example}>Utiliser des coordonnées fictives →</button>
            <label>Prénom et nom<input required autoComplete="off" maxLength={100} value={contact.name} placeholder="Camille Martin" onChange={e=>setContact({...contact,name:e.target.value})}/></label>
            <label>Téléphone<input required maxLength={30} autoComplete="off" type="tel" value={contact.phone} placeholder="06 00 00 00 00" onChange={e=>setContact({...contact,phone:e.target.value})}/></label>
            <label>Adresse e-mail<input required maxLength={160} autoComplete="off" type="email" placeholder="camille@example.com" value={contact.email} onChange={e=>setContact({...contact,email:e.target.value})}/></label>
            <label className={s.agree}><input type="checkbox" checked={consent} required onChange={e=>setConsent(e.target.checked)}/>
              <span>Je valide cet essai avec des coordonnées fictives. Aucun SMS ni e-mail ne sera envoyé.</span></label>
            <button className={s.primary} disabled={busy} type="submit">{busy?'Validation…':callback?'Valider ma demande de rappel':'Confirmer mon RDV téléphonique'}</button>
            <button type="button" className={s.subtle} disabled={busy} onClick={()=>go(callback?'project':'slots')}>← Retour</button>
          </form>}
          {step==='success'&&receipt&&<div className={s.form}>
            <h2>{receipt.slot?'RDV d’essai confirmé':'Demande d’essai enregistrée'}</h2>
            <div className={s.info}><h3>{receipt.slot?describeSlot(receipt.slot):receipt.mode==='priority'?'Alerte de rappel prioritaire':'Rappel à organiser'}</h3>
              <p>{receipt.data.formation} · {receipt.data.conseillere}</p></div>
            <p className={s.hint}>Il s’agit d’un test. Aucun rendez-vous réel ni aucune place en formation n’ont été réservés.</p>
            <details className={s.details}><summary>Aperçu de la fiche CRM et du suivi</summary>
              <dl>{Object.entries({
                'Statut':receipt.slot?'RDV programmé':receipt.mode==='priority'?'Priorité · appeler avant la session':'À rappeler',
                'Origine':receipt.source==='sms'?'Standard → lien SMS':'Site internet',
                'Contact':contact.name, 'Téléphone':contact.phone, 'E-mail':contact.email,
                'Formation':receipt.data.formation,'Motif':receipt.data.objet,'Parcours':receipt.data.parcours,
                'Lieu':receipt.data.lieu,'Période':receipt.data.dates,'Financement':receipt.data.financement,
                'France Travail':receipt.data.franceTravail,'Conseillère':receipt.data.conseillere,
                'Horaire':receipt.slot?describeSlot(receipt.slot):'À convenir',
              }).filter(([,v])=>v).map(([k,v])=><div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
              <p className={s.hint}>Données d’essai temporaires, sans synchronisation avec le CRM réel. Le serveur ne conserve ni nom ni coordonnées en clair.</p>
            </details>
            <details className={s.details}><summary>Aperçu du SMS</summary><p>{receipt.slot?'Intégrale Academy · '+receipt.data.conseillere+' vous appellera le '+describeSlot(receipt.slot)+' (heure de Paris) pour votre projet de formation.':'Intégrale Academy · Votre demande de rappel a été enregistrée. Nous vous contacterons pour faire le point sur votre projet.'}</p></details>
            <button type="button" className={s.secondary} disabled={busy} onClick={()=>manage('cancel')}>Annuler cet essai</button>
            <button type="button" className={s.subtle} disabled={busy} onClick={start}>Tester un autre parcours →</button>
            <Link className={s.inline} href="/rdv/suivi">Suivre les essais de réservation →</Link>
          </div>}
          {error&&<p role="alert" className={s.notice}>{error}</p>}
        </div>
      </div>
    </div>
  </section>;
}
