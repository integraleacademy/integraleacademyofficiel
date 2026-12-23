'use client';
import Link from 'next/link';
import { useState,useEffect } from 'react';
import type { Stats } from '@/lib/rdv/progress';
import s from '../rdv.module.css';

export function StatsPanel(){
  const [values,setValues]=useState<Stats>();
  const [failed,setFailed]=useState(false);
  const [loading,setLoading]=useState(false);
  async function load(){
    setLoading(true);setFailed(false);
    try {
      const res=await fetch('/api/rdv/essai?stats=1',{cache:'no-store'});
      const data:Stats=await res.json();
      if(!res.ok||!Number.isInteger(data.opened))throw Error();
      setValues(data);
    }catch{setFailed(true)}
    finally{setLoading(false)}
  }
  useEffect(()=>{void load()},[]);
  const v=values;
  const rate=v && v.slots?Math.round(v.booked/v.slots*100)+' %':'—';
  return <section className={s.surface}><div className={s.wrap}>
    <div className={s.trial}><b>Site de test · Statistiques anonymes</b><Link href="/rdv">Tester un RDV téléphonique →</Link></div>
    <div className={s.layout}>
      <div className={s.intro}>
        <div className={s.eyebrow}>Suivi des essais</div>
        <h1>De la visite <em>au RDV</em></h1>
        <p>Les compteurs couvrent les quatre dernières heures et repartent à zéro à chaque redémarrage du site de test.</p>
        <p className={s.hint}>Chaque ouverture du formulaire démarre un essai. Les retours sur une même étape comptent une seule fois par essai.</p>
        <Link className={s.inline} href="/rdv/standard">Essayer le parcours par SMS →</Link>
      </div>
      <div className={s.card}><div className={s.form}>
        <h2>Réservations en autonomie</h2>
        {v&&<>
          <div className={s.info}>
            <strong className="text-3xl">{rate}</strong>
            <p>{v.slots? v.booked+' RDV confirmé'+(v.booked>1?'s':'')+' sur '+v.slots+' essai'+(v.slots>1?'s':'')+' avec ouverture de l’agenda.':'Aucun agenda ouvert pour le moment.'}</p>
          </div>
          <div className={s.details}><dl>
            {Object.entries({
              'Formulaires ouverts':v.opened,'Depuis le site':v.web,'Depuis le SMS simulé':v.sms,
              'Dates et tarifs consultés':v.info,'Suivi d’un dossier':v.support,'Recherche d’un autre lieu':v.locations,
              'Formulaires validés avant RDV':v.contact,'Agenda ouvert':v.slots,'RDV confirmés avec horaire':v.booked,
              'Rappels prioritaires':v.priority,'Rappels sans créneau disponible':v.callback,'Essais annulés après confirmation':v.cancelled,
            }).map(([label,n])=><div key={label} style={{gridTemplateColumns:'minmax(0,1fr) auto'}}><dt>{label}</dt><dd>{n}</dd></div>)}
          </dl></div>
          <p className={s.hint}>Les confirmations incluent les essais annulés ensuite. Un rappel sans créneau reste distinct d’un RDV confirmé. Les appels réels, la présence et les inscriptions ne sont pas mesurés ici.</p>
        </>}
        {failed&&<p role="alert">Statistiques indisponibles. Réessayez dans quelques instants.</p>}
        <button type="button" className={s.secondary} onClick={load} disabled={loading}>{loading?'Chargement…':'Actualiser'}</button>
      </div></div>
    </div>
  </div></section>;
}
