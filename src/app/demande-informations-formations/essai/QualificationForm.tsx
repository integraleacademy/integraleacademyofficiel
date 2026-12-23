'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { courses, groups, isCourse, problem, questions, stepsFor, withAnswer,
  type Answers, type Field } from '@/lib/qualification/model';
import type { Course, Session } from '@/lib/rdv/model';
import type { Receipt } from '@/lib/rdv/desk';
import { campuses, placesFor, sessionOptions, type Appointment, type Entry } from '@/lib/rdv/qualification';
import { lastReceipt, post, remember } from '@/app/rdv/client';
import { CallJourney } from '@/app/rdv/CallJourney';
import { useProgress } from './useProgress';
import styles from './trial.module.css';

type Props = {
  initial: Answers; dates: Session[]; programs: Course[]; formula?: string; unavailable: boolean;
  booking:boolean; source:Entry; initialPurpose:string;
};
const textInputs: Partial<Record<Field, { type: 'text' | 'tel' | 'email'; auto: string }>> = {
  nom: { type: 'text', auto: 'family-name' },
  prenom: { type: 'text', auto: 'given-name' },
  mail: { type: 'email', auto: 'email' },
  mail_confirm: { type: 'email', auto: 'off' },
  telephone: { type: 'tel', auto: 'tel' },
  cpf_montant: { type: 'text', auto: 'off' },
};

export function QualificationForm(props: Props) {
  const [reset,setReset]=useState({id:0,message:''});
  return <FormSession key={reset.id} {...props} reset={reset}
    restart={message=>setReset({id:reset.id+1,message})} />;
}

function FormSession({ initial, dates, programs, formula, unavailable, booking, source, initialPurpose, restart, reset }:
  Props & {restart:(message:string)=>void;reset:{id:number;message:string}}) {
  const [approval,setApproval]=useState<Appointment>();
  const [previous,setPrevious]=useState<Receipt>();
  const [known,setKnown]=useState('');
  const [busy,setBusy]=useState(false);
  const [notice,setNotice]=useState(reset.message);
  const [purpose,setPurpose]=useState(initialPurpose);
  const pending=useRef(false);
  const visitId=useRef('');
  const [started,setStarted]=useState(!reset.message);
  const [answers, setAnswers] = useState(initial);
  const [field, setField] = useState<Field>('nom');
  const [error, setError] = useState<Field>();
  const [editing, setEditing] = useState(false);
  const [complete, setComplete] = useState(false);
  const [filter, setFilter] = useState(formula);
  const title = useRef<HTMLHeadingElement>(null);
  const card = useRef<HTMLElement>(null);
  const navigated = useRef(false);
  const steps = stepsFor(answers);
  const index = steps.findIndex(step => step.fields.includes(field));
  const step = steps[index];
  const program = programs.find(p=>p.code===answers.formation);
  const course=program?.code;
  const courseLabel=course&&isCourse(course)?courses[course][0]:program?.label;
  const areas=placesFor(program);
  const byCampus=sessionOptions(program,answers.centre,dates);
  const options=byCampus.filter(row=>!filter||!row.formula||filter===row.formula);
  const session=options.find(row=>row.id===answers.dates);
  const groupSteps = steps.filter(s => s.group === step.group);
  const position = groupSteps.indexOf(step);
  const visibleGroups = [...new Set(steps.map(item => item.group))];
  const number = visibleGroups.indexOf(step.group) + 1;
  const fraction = (position + 1) / (groupSteps.length + (step.group === 4 ? 1 : 0));
  const progress = complete ? 100 : Math.round(100 * (number - 1 + fraction) / visibleGroups.length);

  useProgress(field, course, complete);
  useEffect(()=>{
    setKnown(lastReceipt());
    if(reset.id)window.scrollTo({top:0,behavior:'instant'});
  },[reset.id]);
  useEffect(()=>{
    if(!started||visitId.current)return;
    visitId.current=crypto.randomUUID();
    void post({action:'track',visit:visitId.current,source,step:'project'}).catch(()=>{});
  },[source,started]);
  function track(stepName:'info'|'support'|'locations'){
    if(visitId.current)void post({action:'track',visit:visitId.current,source,step:stepName}).catch(()=>{});
  }
  useEffect(() => {
    if (!navigated.current) return;
    if (window.matchMedia('(max-width: 820px)').matches) {
      card.current?.scrollIntoView({ block: 'start', behavior: 'instant' });
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
    title.current?.focus({ preventScroll: true });
  }, [step.key, complete,approval,previous]);

  function visit(key: Field) {
    setStarted(true);
    setNotice('');
    navigated.current = true;
    setError(undefined);
    setField(key);
  }

  async function openSchedule(next:Answers) {
    if(pending.current)return;
    pending.current=true;setBusy(true);setNotice('');
    try {
      const result=await post({action:'qualify',answers:next,purpose,source,visit:visitId.current});
      if(result.appointment){
        setComplete(true);
        setApproval(result.appointment);
      }else if(result.error==='duplicate'){
        setKnown(lastReceipt());
        setNotice('Une demande existe déjà pour ces coordonnées. Retrouvez votre dernier essai ou modifiez vos coordonnées fictives.');
      }else if(result.error==='session'){
        setComplete(false);setEditing(false);
        setAnswers({...next,dates:undefined,accord_transmission:undefined});
        visit(next.formation==='DESP_VAE'?'formation':'dates');
        setNotice('Cette date n’est plus disponible. Choisissez une autre session ou actualisez la page.');
      }else if(result.error==='incomplete'&&result.field){
        setComplete(false);setEditing(false);
        visit(result.field);setError(result.field);
        setNotice('Vérifiez votre réponse pour continuer.');
      }else setNotice('L’agenda est indisponible. Vos réponses sont préservées, vous pouvez réessayer.');
    }catch{setNotice('Connexion interrompue. Vérifiez votre connexion puis réessayez.')}
    finally{pending.current=false;setBusy(false)}
  }
  async function retrieve(){
    if(!known||pending.current)return;
    pending.current=true;setBusy(true);
    try{
      const answer=await post({action:'view',ref:known});
      if(answer.receipt)setPrevious(answer.receipt);
      else if(answer.error==='expired'){remember('');setKnown('');setNotice('Le dernier essai a expiré.')}
      else setNotice('Cet essai est temporairement inaccessible.');
    }catch{setNotice('Impossible d’afficher votre essai pour le moment.')}
    finally{pending.current=false;setBusy(false)}
  }
  function fillExample(){
    const id=String(crypto.getRandomValues(new Uint32Array(1))[0]%10000).padStart(4,'0');
    const email='camille.'+id+'@example.com';
    setAnswers({...answers,nom:'Martin',prenom:'Camille',mail:email,mail_confirm:email,
      telephone:'06 39 98 '+id.slice(0,2)+' '+id.slice(2),accord_transmission:undefined});
    setError(undefined);setStarted(true);setNotice('');
  }
  function advance(next: Answers) {
    if(pending.current)return;
    const path = stepsFor(next);
    const review = step.key === 'accord_transmission';
    const invalid = (review || editing ? path : [step]).flatMap(s => s.fields)
      .find(key => (!editing || key !== 'accord_transmission') && problem(key, next));
    if (invalid) {
      visit(invalid);
      if (step.fields.includes(invalid)) {
        setError(invalid);
        document.getElementById(invalid)?.focus();
      }
      return;
    }
    if (review) {
      if(booking)void openSchedule(next);
      else setComplete(true);
      return;
    }
    if (editing) {
      setEditing(false);
      visit('accord_transmission');
      return;
    }
    visit(path[path.findIndex(item => item.key === step.key) + 1].key);
  }

  function choose(value: string) {
    const next = withAnswer(answers, step.key, value);
    setAnswers(next);
    advance(next);
  }

  function display(key: Field) {
    const value = answers[key];
    if (key === 'formation' && course) return courseLabel + (course === 'DESP_VAE' ? ' · À distance, en continu' : '');
    if (key === 'centre') return campuses[value || ''];
    if (key === 'dates') return session ? [session.label, session.detail].filter(Boolean).join(' · ') : 'Recevoir les prochaines dates';
    if (key === 'cpf_montant') return value + ' €';
    if (key === 'cpf_consulte' && value === 'NON') return 'CPF non consulté';
    if (textInputs[key]) return value;
    return value === 'OUI' ? 'Oui' : 'Non';
  }

  const review = step.key === 'accord_transmission';
  const first = step.key === 'nom';
  const formation = step.key === 'formation';
  const showContinue = first || formation || step.key === 'cpf_montant' || review;
  const displayedDates = session && options.includes(session) ? [session, ...options.filter(row => row !== session)] : options;
  const heading = step.group < 4 || review ? step.title : step.key === 'souhaite_devis' ? 'Votre devis'
    : ['cnaps_ok', 'garde_vue', 'titre_sejour', 'ssiap_secourisme_valide'].includes(step.key) ? 'Votre profil' : 'Financement de votre formation';

  function inputs() {
    return <div className={styles.grid}>{step.fields.map((key, i) => {
      const input = textInputs[key]!;
      const amount = key === 'cpf_montant';
      const last = i === step.fields.length - 1;
      const invalid = error === key;
      return <div key={key} className={last ? styles.full : undefined}>
        <label htmlFor={key}>{amount ? 'Montant disponible sur mon CPF (en €)' : questions[key]}</label>
        <input id={key} name={key} type={input.type} autoComplete={input.auto} required
          inputMode={amount ? 'numeric' : undefined} enterKeyHint={last ? 'done' : 'next'} placeholder={amount ? 'Ex. 2500' : undefined}
          maxLength={amount ? 5 : key === 'telephone' ? 26 : 250} value={answers[key] || ''}
          aria-invalid={invalid} aria-describedby={invalid ? 'trial-error' : undefined}
          onChange={event => { setStarted(true);setNotice('');setAnswers(withAnswer(answers, key, event.target.value)); setError(undefined); }}
          onFocus={() => setField(key)}
          onKeyDown={event => {
            if (event.key !== 'Enter' || event.nativeEvent.isComposing) return;
            event.preventDefault();
            if (last || problem(key, answers)) advance(answers);
            else document.getElementById(step.fields[i + 1])?.focus();
          }} />
        {invalid && <p className={styles.error} role="alert" id="trial-error">{problem(key, answers)}</p>}
      </div>;
    })}</div>;
  }

  if(approval||previous) {
    const details:[string,string][]=previous?[]:steps.flatMap(s=>s.fields)
      .filter(k=>!['formation','mail_confirm','centre','dates','accord_transmission'].includes(k))
      .map((k):[string,string]=>[questions[k],display(k)||'']);
    return <CallJourney approval={approval} previous={previous} answers={details} restart={restart} edit={()=>{
      if(approval)void post({action:'discard',token:approval.token}).catch(()=>{});
      setApproval(undefined);setComplete(false);setEditing(false);
      setAnswers({...answers,accord_transmission:undefined});visit('accord_transmission');
    }}/>;
  }
  return <div data-qualification className={styles.shell + ' ' + styles.project}>
    <header className={styles.masthead}>
      <div>
        <a href="/"><Image src="/images/logo.png" width={5906} height={1772} priority unoptimized alt="Intégrale Academy" /></a>
        <span className={styles.test}>Site test</span>
      </div>
    </header>
    <div className={styles.canvas}>
      <div className={styles.wrap}>
        <div className={styles.intro}>
          <h1><span className={styles.sparkle} aria-hidden="true">✨</span> Parlez-nous de votre <span>projet de formation</span></h1>
          <p className={styles.lead}>{booking?'Un RDV téléphonique gratuit de 15 minutes': 'Prenons 2 minutes pour faire connaissance'}</p>
          <p className={styles.purpose}>Complétez ce formulaire pour que votre conseillère formation Intégrale Academy puisse préparer votre échange. Après validation, vous pourrez choisir votre créneau téléphonique.</p>
          <nav className={styles.formLinks} aria-label="Autres demandes">
            <a className={styles.link} href="/planning" onClick={()=>track('info')}>Consulter les dates et tarifs</a>
            <a className={styles.link} href="/contact#coordonnees" onClick={()=>track('support')}>Déjà inscrit ? Contacter le secrétariat</a>
          </nav>
        </div>

        <section ref={card} className={styles.card} aria-labelledby="question-title">
          <ol className={styles.steps} aria-label="Étapes de la demande">
            {visibleGroups.map((group, i) => <li key={group} aria-current={!complete && group === step.group ? 'step' : undefined}
              data-done={complete || group < step.group}>
              <span>{complete || group < step.group ? '✓' : (i + 1) + '.'}</span>{groups[group]}
            </li>)}
          </ol>
          <progress aria-label="Progression de la demande" max={100} value={progress} />
          {known&&<button type="button" className={styles.resume} disabled={busy} onClick={retrieve}>Retrouver mon dernier essai →</button>}
          {complete ? <div className={styles.success}>
            <div aria-hidden="true">✓</div>
            <h2 id="question-title" tabIndex={-1} ref={title}>Simulation terminée</h2>
            <p>Votre demande pour la formation {courseLabel} a été vérifiée. Aucune fiche n’a été créée dans le CRM. Aucun message ni aucune conversion publicitaire n’ont été envoyés.</p>
            <button type="button" className={styles.primary} disabled={busy} onClick={()=>void openSchedule(answers)}>{busy?'Vérification…':'Choisir mon RDV téléphonique →'}</button>
            <button type="button" className={styles.link} disabled={busy} onClick={()=>{setComplete(false);setAnswers({...answers,accord_transmission:undefined});visit('accord_transmission')}}>Revoir mes réponses</button>
            <a className={styles.link} href="/statistiques-formulaire">Consulter les statistiques du formulaire →</a>
            <a className={styles.link} href="/demande-informations-formations">Recommencer un essai</a>
          </div> : <div key={step.key} data-question={step.key}>
            <div className={styles.panel}>
              <h2 id="question-title" tabIndex={-1} ref={title} aria-label={step.title}>
                <span aria-hidden="true">{number}</span>{heading}
              </h2>
              {first ? <>
                {program&&<p className={styles.selection}><strong>{program.label}</strong>
                  {answers.centre&&<span>{answers.centre==='paris'?'Paris 2ᵉ · 34 rue Poissonnière':campuses[answers.centre]}</span>}
                  {session&&<span>{session.label}</span>}
                  <small>Choix modifiable aux étapes suivantes.</small></p>}
                <p className={styles.note}>Site de test · Utilisez uniquement des informations fictives. Aucune transmission au CRM ni aux conseillères.</p>
                <button type="button" className={styles.link} onClick={fillExample}>Utiliser des coordonnées fictives →</button>
                {inputs()}
              </> : formation ? <>
                <label htmlFor="formation">Au choix</label>
                <select id="formation" name="formation" required value={course || ''} aria-invalid={!!error}
                  aria-describedby={error ? 'trial-error' : undefined}
                  onChange={event => {
                    const value = event.target.value;
                    if (value !== course) setFilter(undefined);
                    setAnswers(withAnswer(answers, 'formation', value));
                    setError(undefined);
                  }}>
                  <option value="" disabled>— Sélectionnez —</option>
                  {[...new Set(programs.map(p=>p.group))].map(group=><optgroup key={group} label={group}>
                    {programs.filter(p=>p.group===group).map(p=><option key={p.code} value={p.code}>{isCourse(p.code)?courses[p.code][0]+' · '+courses[p.code][1]:p.label}</option>)}
                  </optgroup>)}
                </select>
                {program?.note&&course!=='DESP_VAE'&&<p className={styles.note}>{program.note}</p>}
                {course!=='DESP'&&<div className={styles.purposeField}><label htmlFor="motif">Motif de votre demande</label>
                  <select id="motif" value={purpose} onChange={event=>setPurpose(event.target.value)}>
                    <option value="apply">Je souhaite m’inscrire</option>
                    <option value="money">J’ai une question sur le financement</option>
                    <option value="advice">J’ai besoin de conseils</option>
                  </select></div>}
                {course === 'DESP_VAE' && <p className={styles.note}>Le parcours VAE se déroule entièrement à distance, avec une entrée en continu.</p>}
              </> : step.key === 'centre' ? <>
                <div className={styles.locations} data-single={areas.length === 1}>
                  {areas.map(area => {
                    const paris = area === 'paris';
                    const count = sessionOptions(program,area,dates).length;
                    if(!paris&&area!=='cote_azur')return <button type="button" className={styles.remote} key={area}
                      name="centre" value={area} aria-pressed={answers.centre===area} onClick={()=>choose(area)}>
                      <strong>{campuses[area]}</strong><span>Continuer →</span></button>;
                    return <button type="button" className={styles.location} key={area} name="centre" value={area}
                      aria-pressed={answers.centre === area} onClick={() => choose(area)}>
                      <span className={styles.art}>
                        <Image src={paris ? '/images/illustrations-2026/destination-paris.webp' : '/images/illustrations-2026/destination-cote-azur.webp'}
                          alt="" width={1536} height={1024} unoptimized />
                        <span className={styles.badge}>{course === 'VTC' ? 'Entrée en continu' : count ? count + (count > 1 ? ' sessions' : ' session') : 'Dates à venir'}</span>
                      </span>
                      <span className={styles.place}>
                        <span>Intégrale Academy</span>
                        <strong>{paris ? 'Paris' : 'Côte d’Azur'}</strong>
                        <small>
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></svg>
                          {paris ? '34 rue Poissonnière, 75002 Paris' : 'Puget-sur-Argens'}
                        </small>
                        <span className={styles.action}>{count ? 'Voir les dates' : 'Me renseigner'}<span aria-hidden="true">→</span></span>
                      </span>
                    </button>;
                  })}
                </div>
                {(areas.includes('paris')||areas.includes('cote_azur'))&&<details className={styles.addresses} onToggle={e=>{if(e.currentTarget.open)track('locations')}}>
                  <summary>Informations pratiques</summary>
                  {areas.includes('paris') && <p><strong>Paris</strong><br />34 rue Poissonnière, 75002 Paris</p>}
                  {areas.includes('cote_azur')&&<p><strong>Côte d’Azur</strong><br />54 chemin du Carreou, 83480 Puget-sur-Argens</p>}
                </details>}
              </> : step.key === 'dates' ? <>
                <p className={styles.subtitle}>{courseLabel} · {campuses[answers.centre||'']}</p>
                {course === 'VTC' && <p className={styles.note}>Vous pouvez commencer la théorie en ligne dès votre inscription.</p>}
                {session && <p className={styles.note}>Confirmez votre session présélectionnée ou choisissez une autre date.</p>}
                {unavailable && course === initial.formation && !session && <p className={styles.note} role="status">La session demandée est indisponible pour cette sélection.</p>}
                {course === 'SSIAP' && filter && <p className={styles.note}>{filter === 'ssiap-1-sst' ? 'Avec SST' : 'Sans SST'} · <button className={styles.link} type="button" onClick={() => setFilter(undefined)}>Voir les deux formules</button></p>}
                <div className={styles.dates}>
                  {displayedDates.map(row => <button key={row.id} type="button" name="dates" value={row.id}
                    aria-pressed={answers.dates === row.id} onClick={() => choose(row.id)}>
                    <span>{row.label}{row.detail && <small>{row.detail}</small>}{row.price&&<small>{row.price}</small>}</span>
                    <span aria-hidden="true">{answers.dates === row.id ? '✓' : '→'}</span>
                  </button>)}
                  {!options.length && <>
                    <p className={styles.note}>Aucune session ouverte pour cette sélection.</p>
                    {!byCampus.length && <button type="button" name="dates" value="rappel" onClick={() => choose('rappel')}>Recevoir les prochaines dates →</button>}
                  </>}
                </div>
              </> : review ? <>
                <p className={styles.subtitle}>Vérifiez vos réponses. Vous pouvez les modifier avant de valider le formulaire.</p>
                <div className={styles.review}>{steps.slice(0, -1).map(item =>
                  <button type="button" disabled={busy} key={item.key} onClick={() => {
                    setEditing(true); setAnswers({ ...answers, accord_transmission: undefined }); visit(item.key);
                  }}>
                    <span>{item.fields.map(key => <span key={key}>{questions[key]}<strong>{display(key)}</strong></span>)}</span>
                    <span>Modifier</span>
                  </button>)}</div>
                <label className={styles.consent}>
                  <input type="checkbox" required disabled={busy} name="accord_transmission" id="accord_transmission" checked={!!answers.accord_transmission}
                    onChange={event => { setAnswers({ ...answers, accord_transmission: event.target.checked ? 'OUI' : undefined }); setError(undefined); }} />
                  <span>Je valide mes réponses fictives et leur vérification sur le site de test. <strong>Simulation uniquement, sans envoi d’e-mail ou de SMS.</strong></span>
                </label>
              </> : <div className={styles.prompt}>
                <p id="question-text">{step.title}</p>
                {step.key === 'cpf_montant' ? <>
                  {inputs()}
                  <p className={styles.note}>Indiquez le montant en euros entiers. Saisissez 0 si votre solde est nul.</p>
                </> : <div role="group" aria-labelledby="question-text" className={styles.binary}>
                  {['OUI', 'NON'].map(value => <button key={value} type="button" name={step.key} value={value}
                    aria-pressed={answers[step.key] === value} onClick={() => choose(value)}>{value === 'OUI' ? 'Oui' : 'Non'}</button>)}
                </div>}
                {step.key === 'cpf_consulte' && <a className={styles.link} href="https://www.moncompteformation.gouv.fr/" target="_blank" rel="noopener noreferrer">Consulter mon CPF <span aria-hidden="true">→</span></a>}
                {step.key === 'identite_numerique' && <a className={styles.link} href="https://lidentitenumerique.laposte.fr/" target="_blank" rel="noopener noreferrer">Découvrir l’Identité Numérique <span aria-hidden="true">→</span></a>}
              </div>}
              {error && !textInputs[error] && <p className={styles.error} role="alert" id="trial-error">{problem(error, answers)}</p>}
            </div>
            <div className={styles.actions}>
              <button className={styles.back} type="button" disabled={busy||index===0} onClick={() => { setEditing(false); visit(steps[index - 1].key); }}>Retour</button>
              {showContinue ? <button className={styles.primary} type="button" disabled={busy} onClick={() => advance(answers)}>
                {busy?'Vérification…':review ? booking?'Valider et accéder aux créneaux':'Valider la simulation' : editing ? 'Enregistrer la modification' : 'Continuer ma demande'} <span aria-hidden="true">→</span>
              </button> : <span className={styles.hint}>{step.group === 4 ? 'Question ' + (position + 1) + ' sur ' + (groupSteps.length - 1) : 'Sélectionnez une option pour continuer'}</span>}
            </div>
          </div>}
          {notice&&<p className={styles.message} role="alert">{notice}</p>}
        </section>
      </div>
    </div>
  </div>;
}
