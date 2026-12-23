'use client';
import Link from 'next/link';
import { useState,useEffect } from 'react';
import { TeamPortrait } from '@/components/TeamPortrait';
import s from '../rdv.module.css';

const intro='Bienvenue chez Intégrale Academy. Vous avez une question sur une formation, son financement ou votre inscription ? Complétez notre formulaire pour choisir gratuitement le jour et l’heure de votre rendez-vous téléphonique. Pour recevoir le lien par SMS, tapez 1. Pour toute autre demande, restez en ligne.';
export function PhoneTrial(){
  const [sms,setSms]=useState(false);
  const [audio,setAudio]=useState(false);
  const [playing,setPlaying]=useState(false);
  const [failed,setFailed]=useState(false);
  useEffect(()=>{
    if(!('speechSynthesis' in window))return;
    setAudio(true);return ()=>window.speechSynthesis.cancel();
  },[]);
  function listen(){
    if(!audio)return;
    const player=window.speechSynthesis;
    if(playing){player.cancel();setPlaying(false);return}
    const line=new SpeechSynthesisUtterance(intro);
    line.lang='fr-FR';line.rate=.96;line.onend=()=>setPlaying(false);
    line.onerror=e=>{setPlaying(false);if(!['canceled','interrupted'].includes(e.error))setFailed(true)};
    setPlaying(true);player.speak(line);
  }
  return <section className={s.surface}><div className={s.wrap}>
    <div className={s.trial}><b>Site de test · Aucune modification du standard</b><Link href="/rdv">Retour aux RDV →</Link></div>
    <div className={s.layout}>
      <div className={s.intro}><div className={s.eyebrow}>Accueil téléphonique</div>
        <h1>Un SMS pour <em>choisir son heure</em></h1>
        <div className={s.person}><TeamPortrait person="cassandre" size={80} alt=""/><div><strong>15 minutes</strong><span>RDV téléphonique gratuit</span></div></div>
        <p>Simulation du choix proposé à une personne qui appelle le standard.</p>
      </div>
      <div className={s.card}><div className={s.form}>
        <h2>Message d’accueil</h2><p>{intro}</p>
        {audio&&!failed&&<button type="button" className={s.inline} onClick={listen}>{playing?'Arrêter la lecture':'Écouter le message'}</button>}
        {failed&&<div className={s.hint}>Lecture vocale indisponible sur cet appareil.</div>}
        <button type="button" className={s.primary} onClick={()=>{if(playing)listen();setSms(true)}}>Taper 1 · Recevoir le lien</button>
        {sms&&<div role="status" className={s.info}><small>SMS de démonstration · aucun envoi</small>
          <strong>Intégrale Academy</strong><p>Complétez le formulaire sur votre projet de formation, puis choisissez l’heure de votre RDV téléphonique gratuit.</p>
          <Link className={s.inline} href="/rdv?source=sms">Compléter le formulaire →</Link>
        </div>}
        <Link className={s.inline} href="/rdv/suivi">Voir les statistiques des essais →</Link>
        <Link className={s.subtle} href="/contact#coordonnees">Autre demande · coordonnées du secrétariat</Link>
      </div></div>
    </div>
  </div></section>;
}
