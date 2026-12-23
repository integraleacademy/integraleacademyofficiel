'use client';

import Link from 'next/link';
import { useState, useRef, useEffect } from 'react';
import { TeamPortrait } from '@/components/TeamPortrait';
import { agents, describeDate, describeSlot } from '@/lib/rdv/model';
import type { Appointment } from '@/lib/rdv/qualification';
import type { Receipt } from '@/lib/rdv/desk';
import { post, remember } from './client';
import s from './rdv.module.css';

type Props={
  approval?:Appointment;
  previous?:Receipt;
  answers:[string,string][];
  edit:()=>void;
  restart:(message:string)=>void;
};
function slotTime(key:string){return key.slice(11).replace(':',' h ')}

export function CallJourney({approval,previous,answers,edit,restart}:Props){
  const [agenda,setAgenda]=useState(approval);
  const [receipt,setReceipt]=useState(previous);
  const [slot,setSlot]=useState('');
  const [day,setDay]=useState('');
  const [more,setMore]=useState(false);
  const [error,setError]=useState('');
  const [busy,setBusy]=useState(false);
  const [expired,setExpired]=useState(false);
  const pending=useRef(false);
  const heading=useRef<HTMLHeadingElement>(null);
  useEffect(()=>{
    heading.current?.focus({preventScroll:true});
    window.scrollTo({top:0,behavior:'instant'});
  },[receipt]);
  const record=receipt||agenda;
  if(!record)return null;
  const {agent,data,mode}=record;
  const adviser=agents[agent];
  const slots=agenda?.slots||[];
  const days=[...new Set(slots.map(key=>key.slice(0,10)))];
  const activeDay=days.includes(day)?day:days[0];
  const priority=mode==='priority';
  const calendar=mode==='calendar';

  async function submit(){
    if(!agenda||pending.current||expired||(calendar&&!slot))return;
    pending.current=true;setBusy(true);setError('');
    try{
      const answer=await post({action:'reserve',token:agenda.token,slot,mode:agenda.mode});
      if(answer.receipt){
        remember(answer.receipt.ref);setReceipt(answer.receipt);setAgenda(undefined);
      }else if(answer.error==='busy'&&answer.appointment){
        setAgenda(answer.appointment);setDay('');setSlot('');setMore(false);
        setError('Les disponibilités ont changé. Vérifiez le nouvel horaire avant de confirmer.');
      }else if(answer.error==='qualification_required'||answer.error==='session'){
        setExpired(true);
        setError(answer.error==='session'?'Cette session a changé. Vérifiez la date de formation.':'Le délai de réservation est écoulé. Vérifiez à nouveau votre récapitulatif.');
      }else if(answer.error==='duplicate'){
        setError('Un RDV ou une demande de rappel existe déjà pour ces coordonnées d’essai.');
      }else setError('La réservation n’a pas pu être confirmée. Veuillez réessayer.');
    }catch{setError('Connexion interrompue. Vérifiez la confirmation avant de réessayer.')}
    finally{pending.current=false;setBusy(false)}
  }
  async function cancel(){
    if(!receipt||pending.current)return;
    pending.current=true;setBusy(true);setError('');
    try{
      const answer=await post({action:'cancel',ref:receipt.ref});
      if(answer.cancelled||answer.error==='expired'){
        remember('');restart(answer.cancelled?'Essai annulé. Vous pouvez commencer une nouvelle demande.':'Cet essai a expiré.');
      }else setError('Annulation impossible pour le moment. Veuillez réessayer.');
    }catch{setError('Connexion interrompue. Réessayez dans quelques instants.')}
    finally{pending.current=false;setBusy(false)}
  }
  return <section className={s.surface} aria-labelledby="titre-rdv">
    <div className={s.wrap}>
      <div className={s.trial}><span><b>Site de test</b> · Aucun appel, SMS ou RDV réel</span><div className={s.links}><Link href="/rdv/suivi">Suivi des essais</Link><Link href="/rdv/standard">Tester le standard →</Link></div></div>
      <div className={s.layout}>
        <aside className={s.intro}>
          <div className={s.eyebrow}>RDV téléphonique</div>
          <h1 id="titre-rdv">Être rappelé <em>gratuitement</em></h1>
          <p>{receipt?'Retrouvez ici le récapitulatif de votre essai.':priority?'Votre session approche. Demandez un rappel prioritaire à votre conseillère formation Intégrale Academy.':'Votre conseillère formation Intégrale Academy vous rappelle au numéro indiqué dans le formulaire.'}</p>
          <div className={s.person}>
            <TeamPortrait person={agent} size={80} alt="" />
            <div><strong>{adviser}</strong><span>{agent==='aurelie'?'Admissions et alternance':'Formations professionnelles'}</span></div>
          </div>
          <div className={s.duration}>15 min <i/> Sans engagement</div>
        </aside>
        <div className={s.card}>
          <div className={s.track} aria-label="Progression">
            <span data-done="true"><i>✓</i>Formulaire</span>
            <span data-done={!!receipt} aria-current={receipt?undefined:'step'}><i>2</i>{calendar?'Horaire':'Rappel'}</span>
            <span aria-current={receipt?'step':undefined}><i>3</i>Confirmation</span>
          </div>
          {receipt?<div className={s.form}>
            <h2 tabIndex={-1} ref={heading}>{receipt.slot?'RDV d’essai confirmé':'Demande d’essai enregistrée'}</h2>
            <div className={s.info}><h3>{receipt.slot?describeSlot(receipt.slot):priority?'Alerte de rappel prioritaire':'Rappel à organiser'}</h3>
              <p>{data.formation} · {adviser}</p><p>{data.lieu} · {data.dates}</p>
            </div>
            <p className={s.hint}>Aucun RDV réel ni aucune place en formation n’ont été réservés.</p>
            <details className={s.details}><summary>Aperçu de la fiche CRM et du suivi</summary>
              <dl>{[
                ['Statut',receipt.slot?'RDV programmé':priority?'Priorité · appeler avant la session':'À rappeler'],
                ['Origine',receipt.source==='sms'?'Standard → lien SMS':'Site internet'],
                ['Formation',data.formation],['Motif',data.objet],['Parcours',data.parcours],
                ['Lieu',data.lieu],['Période',data.dates],...answers,
                ['Conseillère',adviser],['Horaire',receipt.slot?describeSlot(receipt.slot):'À convenir'],
              ].filter(([,v])=>v).map(([k,v])=><div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
              <p className={s.hint}>{previous?'Les réponses et coordonnées ne sont pas conservées après avoir quitté le formulaire.':'Aperçu local de vos réponses fictives. Aucune fiche n’a été créée dans le CRM réel.'}</p>
            </details>
            <details className={s.details}><summary>Aperçu du SMS</summary><p>{receipt.slot?'Intégrale Academy · '+adviser+' vous appellera le '+describeSlot(receipt.slot)+' (heure de Paris) pour votre projet de formation.':'Intégrale Academy · Votre demande de rappel a été enregistrée. Nous vous contacterons pour faire le point sur votre projet.'}</p></details>
            <button type="button" className={s.secondary} disabled={busy} onClick={cancel}>Annuler cet essai</button>
            <button type="button" className={s.subtle} disabled={busy} onClick={()=>restart('')}>Tester un autre parcours →</button>
            <Link className={s.inline} href="/rdv/suivi">Suivre les essais de réservation →</Link>
          </div>:<div className={s.form}>
            <h2 tabIndex={-1} ref={heading}>{calendar?'Choisissez votre créneau':priority?'Votre rappel prioritaire':'Votre demande de rappel'}</h2>
            <div className={s.info}><strong>{data.formation}</strong><p>{data.lieu} · {data.dates}</p>
              <p>Formulaire validé · RDV téléphonique avec {adviser}</p></div>
            {calendar&&!expired&&<>
              <p className={s.hint}>Horaires d’essai, heure de Paris · 15 minutes</p>
              <div className={s.days} role="group" aria-label="Jour du RDV téléphonique">
                {days.slice(0,more?days.length:4).map(d=><button type="button" key={d} disabled={busy} aria-pressed={activeDay===d} onClick={()=>{setDay(d);setSlot('')}}>{describeDate(d,true)}</button>)}
              </div>
              {days.length>4&&<button type="button" disabled={busy} className={s.inline} onClick={()=>{if(more&&!days.slice(0,4).includes(activeDay)){setDay('');setSlot('')}setMore(!more)}}>{more?'Réduire les dates':'Afficher les autres jours'}</button>}
              {activeDay&&<h3>{describeDate(activeDay)}</h3>}
              <div className={s.hours} role="group" aria-label="Heure du RDV téléphonique">
                {slots.filter(v=>v.startsWith(activeDay)).map(v=><button key={v} disabled={busy} type="button" aria-pressed={slot===v} onClick={()=>setSlot(v)}>{slotTime(v)}</button>)}
              </div>
              {slot&&<p role="status" className={s.hint}>RDV téléphonique avec {adviser} le {describeSlot(slot)}.</p>}
            </>}
            {!calendar&&<p className={s.notice}>{priority?'Aucun horaire n’est disponible avant le début de la session. Votre demande sera signalée comme prioritaire. La place en formation reste à confirmer.':'Aucun créneau disponible. Vous pouvez demander à être rappelé.'}</p>}
            {!expired&&<button type="button" className={s.primary} disabled={busy||(calendar&&!slot)} onClick={submit}>{busy?'Validation…':calendar?'Confirmer mon RDV téléphonique':priority?'Demander un rappel prioritaire':'Valider ma demande de rappel'}</button>}
            <button type="button" className={s.subtle} disabled={busy} onClick={edit}>← Vérifier ou modifier mes réponses</button>
          </div>}
          {error&&<p className={s.notice} role="alert">{error}</p>}
        </div>
      </div>
    </div>
  </section>;
}
