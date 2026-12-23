'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { campuses, courses, groups, isCourse, problem, questions, stepsFor, withAnswer,
  type Answers, type Campus, type Course, type DateChoice, type Field } from '@/lib/qualification/model';
import { useProgress } from './useProgress';
import styles from './trial.module.css';

type Props = { initial: Answers; dates: DateChoice[]; formula?: string; unavailable: boolean };
const textInputs: Partial<Record<Field, { type: 'text' | 'tel' | 'email'; auto: string }>> = {
  nom: { type: 'text', auto: 'family-name' },
  prenom: { type: 'text', auto: 'given-name' },
  mail: { type: 'email', auto: 'email' },
  mail_confirm: { type: 'email', auto: 'off' },
  telephone: { type: 'tel', auto: 'tel' },
  cpf_montant: { type: 'text', auto: 'off' },
};

export function QualificationForm({ initial, dates, formula, unavailable }: Props) {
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
  const course = isCourse(answers.formation) ? answers.formation : undefined;
  const session = dates.find(row => row.id === answers.dates && row.course === course);
  const areas = course === 'DESP_INIT' ? ['paris', 'cote_azur'] as const : ['cote_azur'] as const;
  const byCampus = dates.filter(row => row.course === course && row.campus === answers.centre);
  const options = byCampus.filter(row => !filter || !row.formula || filter === row.formula);
  const rdvParams = new URLSearchParams();
  if (course) rdvParams.set('formation', course);
  if (session) rdvParams.set('session', session.id);
  if (answers.centre) rdvParams.set('lieu', answers.centre.replace('_','-'));
  const rdvLink = rdvParams.size ? '/rdv?' + rdvParams.toString() : '/rdv';
  const groupSteps = steps.filter(s => s.group === step.group);
  const position = groupSteps.indexOf(step);
  const visibleGroups = [...new Set(steps.map(item => item.group))];
  const number = visibleGroups.indexOf(step.group) + 1;
  const fraction = (position + 1) / (groupSteps.length + (step.group === 4 ? 1 : 0));
  const progress = complete ? 100 : Math.round(100 * (number - 1 + fraction) / visibleGroups.length);

  useProgress(field, course, complete);
  useEffect(() => {
    if (!navigated.current) return;
    if (window.matchMedia('(max-width: 820px)').matches) {
      card.current?.scrollIntoView({ block: 'start', behavior: 'instant' });
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
    title.current?.focus({ preventScroll: true });
  }, [step.key, complete]);

  function visit(key: Field) {
    navigated.current = true;
    setError(undefined);
    setField(key);
  }

  function advance(next: Answers) {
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
      setComplete(true);
      // Discard all input data. Only the course code is needed on the confirmation screen.
      setAnswers({ formation: course });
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
    if (key === 'formation' && course) return courses[course][0] + (course === 'DESP_VAE' ? ' · À distance, en continu' : '');
    if (key === 'centre') return campuses[value as Campus];
    if (key === 'dates') return session ? [session.period, session.detail].filter(Boolean).join(' · ') : 'Recevoir les prochaines dates';
    if (key === 'cpf_montant') return value + ' €';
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
          onChange={event => { setAnswers(withAnswer(answers, key, event.target.value)); setError(undefined); }}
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
          <p className={styles.lead}>Prenons 2 minutes pour faire connaissance <span aria-hidden="true">🤝</span></p>
          <p className={styles.purpose}>Toutes ces informations vont nous permettre d’assurer un meilleur traitement et un meilleur suivi de votre demande.</p>
          {!complete && <a className={styles.link} href={rdvLink}>Vous préférez échanger par téléphone ? Choisir mon créneau →</a>}
        </div>

        <section ref={card} className={styles.card} aria-labelledby="question-title">
          <ol className={styles.steps} aria-label="Étapes de la demande">
            {visibleGroups.map((group, i) => <li key={group} aria-current={!complete && group === step.group ? 'step' : undefined}
              data-done={complete || group < step.group}>
              <span>{complete || group < step.group ? '✓' : (i + 1) + '.'}</span>{groups[group]}
            </li>)}
          </ol>
          <progress aria-label="Progression de la demande" max={100} value={progress} />
          {complete ? <div className={styles.success}>
            <div aria-hidden="true">✓</div>
            <h2 id="question-title" tabIndex={-1} ref={title}>Simulation terminée</h2>
            <p>Votre demande {course && courses[course][0]} a été vérifiée. Aucune fiche n’a été créée dans le CRM. Aucun message ni aucune conversion publicitaire n’ont été envoyés.</p>
            <a className={styles.primary} href={rdvLink}>Choisir mon RDV téléphonique →</a>
            <a className={styles.link} href="/statistiques-formulaire">Consulter les statistiques du formulaire →</a>
            <a className={styles.link} href="/demande-informations-formations">Recommencer un essai</a>
          </div> : <div key={step.key} data-question={step.key}>
            <div className={styles.panel}>
              <h2 id="question-title" tabIndex={-1} ref={title} aria-label={step.title}>
                <span aria-hidden="true">{number}</span>{heading}
              </h2>
              {first ? <>
                {inputs()}
                <p className={styles.note}>
                  {course && <strong>{courses[course][0]}{session && ' · ' + session.period} · Choix modifiable à l’étape suivante.<br /></strong>}
                  Essai sans envoi. Utilisez des informations fictives. Seule votre progression est mesurée. Vos réponses restent dans cet onglet.
                </p>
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
                  {(Object.keys(courses) as Course[]).filter(code => code !== 'SSIAP2' || code === initial.formation || dates.some(date => date.course === code))
                    .map(code => <option key={code} value={code}>{courses[code][0]} · {courses[code][1]}</option>)}
                </select>
                {course === 'DESP_VAE' && <p className={styles.note}>Le parcours VAE se déroule entièrement à distance, avec une entrée en continu.</p>}
              </> : step.key === 'centre' ? <>
                <div className={styles.locations} data-single={areas.length === 1}>
                  {areas.map(area => {
                    const paris = area === 'paris';
                    const count = dates.filter(row => row.course === course && row.campus === area).length;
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
                          {paris ? 'Centre de Paris' : 'Puget-sur-Argens'}
                        </small>
                        <span className={styles.action}>{count ? 'Voir les dates' : 'Me renseigner'}<span aria-hidden="true">→</span></span>
                      </span>
                    </button>;
                  })}
                </div>
                <details className={styles.addresses}>
                  <summary>Informations pratiques</summary>
                  {course === 'DESP_INIT' && <p><strong>Paris</strong><br />34 rue Poissonnière, 75002 Paris</p>}
                  <p><strong>Côte d’Azur</strong><br />54 chemin du Carreou, 83480 Puget-sur-Argens</p>
                </details>
              </> : step.key === 'dates' ? <>
                <p className={styles.subtitle}>{course && courses[course][0]} · {campuses[answers.centre as Campus]}</p>
                {course === 'VTC' && <p className={styles.note}>Vous pouvez commencer la théorie en ligne dès votre inscription.</p>}
                {session && <p className={styles.note}>Confirmez votre session présélectionnée ou choisissez une autre date.</p>}
                {unavailable && course === initial.formation && !session && <p className={styles.note} role="status">La session demandée est indisponible pour cette sélection.</p>}
                {course === 'SSIAP' && filter && <p className={styles.note}>{filter === 'ssiap-1-sst' ? 'Avec SST' : 'Sans SST'} · <button className={styles.link} type="button" onClick={() => setFilter(undefined)}>Voir les deux formules</button></p>}
                <div className={styles.dates}>
                  {displayedDates.map(row => <button key={row.id} type="button" name="dates" value={row.id}
                    aria-pressed={answers.dates === row.id} onClick={() => choose(row.id)}>
                    <span>{row.period}{row.detail && <small>{row.detail}</small>}</span>
                    <span aria-hidden="true">{answers.dates === row.id ? '✓' : '→'}</span>
                  </button>)}
                  {!options.length && <>
                    <p className={styles.note}>Aucune session ouverte pour cette sélection.</p>
                    {!byCampus.length && <button type="button" name="dates" value="rappel" onClick={() => choose('rappel')}>Recevoir les prochaines dates →</button>}
                  </>}
                </div>
              </> : review ? <>
                <p className={styles.subtitle}>Vérifiez votre demande avant de terminer l’essai. Cliquez sur une réponse pour la modifier.</p>
                <div className={styles.review}>{steps.slice(0, -1).map(item =>
                  <button type="button" key={item.key} onClick={() => {
                    setEditing(true); setAnswers({ ...answers, accord_transmission: undefined }); visit(item.key);
                  }}>
                    <span>{item.fields.map(key => <span key={key}>{questions[key]}<strong>{display(key)}</strong></span>)}</span>
                    <span>Modifier</span>
                  </button>)}</div>
                <label className={styles.consent}>
                  <input type="checkbox" required name="accord_transmission" id="accord_transmission" checked={!!answers.accord_transmission}
                    onChange={event => { setAnswers({ ...answers, accord_transmission: event.target.checked ? 'OUI' : undefined }); setError(undefined); }} />
                  <span>Je consens à transmettre mes informations à Intégrale Academy pour le traitement de ma demande. <strong>Simulation uniquement, sans envoi ni suivi publicitaire.</strong></span>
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
              <button className={styles.back} type="button" disabled={index === 0} onClick={() => { setEditing(false); visit(steps[index - 1].key); }}>Retour</button>
              {showContinue ? <button className={styles.primary} type="button" onClick={() => advance(answers)}>
                {review ? 'Valider la simulation' : editing ? 'Enregistrer la modification' : 'Continuer ma demande'} <span aria-hidden="true">→</span>
              </button> : <span className={styles.hint}>{step.group === 4 ? 'Question ' + (position + 1) + ' sur ' + (groupSteps.length - 1) : 'Sélectionnez une option pour continuer'}</span>}
            </div>
          </div>}
        </section>
      </div>
    </div>
  </div>;
}
