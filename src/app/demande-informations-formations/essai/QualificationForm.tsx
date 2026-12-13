'use client';

import { useEffect, useRef, useState } from 'react';
import { campuses, courses, groups, isCourse, problem, questions, stepsFor, withAnswer,
  type Answers, type Campus, type Course, type DateChoice, type Field } from '@/lib/qualification/model';
import { useProgress } from './useProgress';
import styles from './trial.module.css';

type Props = { initial: Answers; dates: DateChoice[]; formula?: string; unavailable: boolean };
type Choice = { value: string; label: string; detail?: string };
const textInputs: Partial<Record<Field, { type: 'text' | 'tel' | 'email'; auto: string; sample?: string }>> = {
  nom: { type: 'text', auto: 'family-name' },
  prenom: { type: 'text', auto: 'given-name' },
  mail: { type: 'email', auto: 'email', sample: 'camille@example.com' },
  mail_confirm: { type: 'email', auto: 'off' },
  telephone: { type: 'tel', auto: 'tel', sample: '06 00 00 00 00' },
  cpf_montant: { type: 'text', auto: 'off', sample: 'Ex. 2500' },
};

export function QualificationForm({ initial, dates, formula, unavailable }: Props) {
  const [answers, setAnswers] = useState(initial);
  const [field, setField] = useState<Field>(initial.dates ? 'dates' : initial.formation && initial.formation !== 'DESP_VAE' ? 'centre' : 'formation');
  const [error, setError] = useState<Field>();
  const [editing, setEditing] = useState(false);
  const [complete, setComplete] = useState(false);
  const [filter, setFilter] = useState(formula);
  const title = useRef<HTMLHeadingElement>(null);
  const steps = stepsFor(answers);
  const index = steps.findIndex(step => step.fields.includes(field));
  const step = steps[index];
  const course = isCourse(answers.formation) ? answers.formation : undefined;
  const session = dates.find(row => row.id === answers.dates && row.course === course);
  const areas = course === 'DESP_INIT' ? ['paris', 'cote_azur'] as const : ['cote_azur'] as const;
  const byCampus = dates.filter(row => row.course === course && row.campus === answers.centre);
  const options = byCampus.filter(row => !filter || !row.formula || filter === row.formula);
  const groupSteps = steps.filter(s => s.group === step.group);
  const position = groupSteps.indexOf(step);
  const progress = complete ? 100 : Math.round(100 * (step.group + position / groupSteps.length) / groups.length);

  useProgress(field, course, complete);
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    title.current?.focus({ preventScroll: true });
  }, [step.key, complete]);

  function visit(key: Field) {
    setError(undefined);
    setField(key);
  }

  function advance(next: Answers) {
    const path = stepsFor(next);
    const review = step.key === 'accord_transmission';
    const invalid = (review || editing ? path : [step]).flatMap(s => s.fields)
      .find(key => (!editing || key !== 'accord_transmission') && problem(key, next));
    if (invalid) {
      setField(invalid);
      if (step.fields.includes(invalid)) {
        setError(invalid);
        document.getElementById(invalid)?.focus();
      } else setError(undefined);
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
    if (step.key === 'formation' && value !== course) setFilter(undefined);
    const next = withAnswer(answers, step.key, value);
    setAnswers(next);
    advance(next);
  }

  function choices(): Choice[] {
    if (step.key === 'formation') return (Object.keys(courses) as Course[])
      .filter(code => code !== 'SSIAP2' || code === course || dates.some(date => date.course === code))
      .map(code => ({ value: code, label: courses[code][0], detail: courses[code][1] }));
    if (step.key === 'centre') return areas.map(area => ({
      value: area, label: campuses[area],
      detail: area === 'paris' ? '34 rue Poissonnière · 75002 Paris' : course === 'VTC' ? 'Théorie en ligne et pratique sur la Côte d’Azur' : '54 chemin du Carreou · 83480 Puget-sur-Argens',
    }));
    if (step.key === 'dates') {
      if (!byCampus.length) return [{ value: 'rappel', label: 'Recevoir les prochaines dates' }];
      return options.map(row => ({ value: row.id, label: row.period, detail: row.detail }));
    }
    return [{ value: 'OUI', label: 'Oui' }, { value: 'NON', label: 'Non' }];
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
  const inputStep = !!textInputs[step.key];
  const isProject = step.group === 0;
  const optionsList = choices();
  const selected = optionsList.find(option => option.value === answers[step.key]);
  const back = () => { setEditing(false); visit(steps[index - 1].key); };
  return <div data-qualification className={styles.shell}>
    <header className={styles.header}>
      <div>
        <a href="/" className={styles.brand}><span aria-hidden="true" />Intégrale Academy</a>
        <span className={styles.test}>Site test</span>
      </div>
    </header>
    <div className={styles.wrap}>
      <aside className={styles.side}>
        <div className={styles.eyebrow}>Ma demande de formation</div>
        <h2>{course ? courses[course][0] : 'Mon projet'}</h2>
        <p>{course ? courses[course][1] : 'Votre projet, vos coordonnées et les solutions de financement.'}</p>
        <ol>{groups.map((label, i) => <li key={label} aria-current={!complete && step.group === i ? 'step' : undefined}
          data-past={complete || i < step.group}><span>{complete || i < step.group ? '✓' : i + 1}</span>{label}</li>)}</ol>
        <p className={styles.privacy}>Seule la progression est mesurée. Vos réponses restent dans cet onglet.</p>
      </aside>

      <section className={styles.card} aria-labelledby="question-title">
        <div className={styles.meta}><span>{complete ? 'Demande terminée' : 'Étape ' + (step.group + 1) + ' sur 5 · ' + groups[step.group]}</span><span>{progress} %</span></div>
        <progress aria-label="Progression de la demande" max={100} value={progress} />
        {complete ? <div className={styles.success}>
          <div aria-hidden="true">✓</div>
          <h1 id="question-title" tabIndex={-1} ref={title}>Simulation terminée</h1>
          <p>Votre demande {course && courses[course][0]} a été vérifiée. Aucune fiche n’a été créée dans le CRM. Aucun message ni aucune conversion publicitaire n’ont été envoyés.</p>
          <a className={styles.primary} href="/statistiques-formulaire">Consulter les statistiques →</a>
          <a className={styles.link} href="/demande-informations-formations">Recommencer un essai</a>
        </div> : <>
          <div className={styles.context}>
            {index > 0 && <button className={styles.link} type="button" onClick={back}>← Retour</button>}
            {course && step.key !== 'formation' && !review &&
              <button className={styles.change} type="button" onClick={() => { setEditing(false); visit('formation'); }} aria-label="Modifier ma formation">{courses[course][0]} · Modifier</button>}
          </div>
          <div key={step.key} className={styles.question} data-question={step.key}>
            <h1 id="question-title" tabIndex={-1} ref={title}>{step.title}</h1>
            {step.key === 'formation' && <p>Choisissez le parcours pour lequel vous souhaitez être renseigné.</p>}
            {step.key === 'centre' && <p>{areas.length > 1 ? 'Sélectionnez un centre pour voir ses prochaines sessions.' : 'Confirmez votre lieu de formation pour voir les dates disponibles.'}</p>}
            {step.key === 'dates' && <>
              <p>{campuses[answers.centre as Campus]}{course === 'VTC' && ' · Début de formation possible en continu.'}</p>
              {session && <p><strong>Session sélectionnée</strong> · {session.period}. Confirmez-la ou choisissez une autre date.</p>}
              {unavailable && course === initial.formation && !session && <p role="status">La session demandée est indisponible pour cette sélection.</p>}
              {course === 'SSIAP' && filter && <p>{filter === 'ssiap-1-sst' ? 'Avec SST' : 'Sans SST'} · <button className={styles.link} onClick={() => setFilter(undefined)}>Voir les deux formules</button></p>}
              {!options.length && <p>Aucune session ouverte pour cette sélection.</p>}
            </>}
            {step.key === 'nom' && course === 'DESP_VAE' && <p>Le parcours VAE se déroule à distance, avec une entrée en continu.</p>}
            {step.key === 'cpf_montant' && <p>Indiquez le montant en euros entiers. Saisissez 0 si votre solde est nul.</p>}
            {step.key === 'ssiap_secourisme_valide' && course === 'SSIAP3' && <p>La validité des justificatifs sera vérifiée avant l’inscription.</p>}

            {review ? <>
              <p>Vérifiez votre demande avant de terminer l’essai. Cliquez sur une réponse pour la modifier.</p>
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
            </> : inputStep ? <div className={styles.inputs}>
              {step.fields.map(key => {
                const input = textInputs[key]!;
                return <label key={key} htmlFor={key}>{questions[key]}{key === 'cpf_montant' && ' (€)'}
                  <input id={key} name={key} type={input.type} autoComplete={input.auto} placeholder={input.sample} required
                    inputMode={key === 'cpf_montant' ? 'numeric' : undefined}
                    maxLength={key === 'cpf_montant' ? 5 : key === 'telephone' ? 26 : 250}
                    value={answers[key] || ''} aria-invalid={error === key} aria-describedby={error === key ? 'trial-error' : undefined}
                    onChange={event => { setAnswers(withAnswer(answers, key, event.target.value)); setError(undefined); }}
                    onFocus={() => setField(key)}
                    onKeyDown={event => {
                      if (event.key !== 'Enter' || event.nativeEvent.isComposing) return;
                      event.preventDefault();
                      if (step.fields[1] && key === step.key && !problem(key, answers)) document.getElementById(step.fields[1])?.focus();
                      else advance(answers);
                    }} />
                </label>;
              })}
            </div> : <div role="group" aria-labelledby="question-title" className={isProject ? styles.list : styles.binary}>
              {(selected && isProject ? [selected, ...optionsList.filter(o => o !== selected)] : optionsList).map(({ value, label, detail }) => <button key={value} type="button" name={step.key} value={value}
                aria-pressed={answers[step.key] === value} onClick={() => choose(value)}>
                <span>{label}{detail && <small>{detail}</small>}</span>
                {isProject && <span aria-hidden="true">{answers[step.key] === value ? '✓' : '→'}</span>}
              </button>)}
            </div>}
            {step.key === 'cpf_consulte' && <a className={styles.link} href="https://www.moncompteformation.gouv.fr/" target="_blank" rel="noopener noreferrer">Consulter mon CPF ↗</a>}
            {step.key === 'identite_numerique' && <a className={styles.link} href="https://lidentitenumerique.laposte.fr/" target="_blank" rel="noopener noreferrer">Découvrir l’Identité Numérique ↗</a>}
            {error && <p className={styles.error} role="alert" id="trial-error">{problem(error, answers)}</p>}
            {(inputStep || review) && <button className={styles.primary} type="button" onClick={() => advance(answers)}>
              {review ? 'Valider la simulation' : editing ? 'Enregistrer la modification' : 'Continuer'} →</button>}
          </div>
          <div className={styles.notice}><strong>Essai sans envoi.</strong> Utilisez des informations fictives. Seules les étapes du parcours sont comptabilisées.</div>
        </>}
      </section>
    </div>
  </div>;
}
