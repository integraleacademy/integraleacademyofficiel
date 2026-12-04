'use client';

import { useState } from 'react';
import styles from './vtc.module.css';

// Examen blanc de Gestion Stagiaires, module H, question vtc-h-independent-04 (leçon H.02).
const answers = [
  ['faster', 'Choisir A et annoncer les 8 € seulement à l’arrivée, car A est plus rapide.'],
  ['certain', 'Choisir B en affirmant qu’aucun retard n’est possible puisqu’il reste onze minutes.'],
  ['agree', 'Présenter les deux temps et le supplément éventuel, puis confirmer le choix avant le départ.'],
] as const;

// Gestion Stagiaires, module H, atelier H.02 « Préparer un itinéraire », question q1.
const departureTimes = ['8 h 15', '8 h 35', '8 h 25'];
const correctTime = '8 h 15';

function RouteExercise() {
  const [submitted, setSubmitted] = useState<string | null>(null);

  return <form className={styles.quiz} onSubmit={event => {
    event.preventDefault();
    setSubmitted(String(new FormData(event.currentTarget).get('departure')));
  }} onChange={() => setSubmitted(null)} onReset={() => setSubmitted(null)}>
    <p className={styles.label}>Atelier H.02 · Préparer un itinéraire</p>
    <fieldset>
      <legend>Arrivée souhaitée 9 h, trajet 35 min et marge 10 min. Quel départ au plus tard selon ces hypothèses&nbsp;?</legend>
      {departureTimes.map(time => <label key={time}>
        <input type="radio" name="departure" value={time} required />{time}
      </label>)}
    </fieldset>
    <button type="submit" className={styles.checkAnswer}>Vérifier ma réponse</button>
    <div className={styles.feedback} role="status">{submitted !== null && <>
      <strong>{submitted === correctTime ? 'Bonne réponse !' : 'La réponse attendue est 8 h 15.'}</strong>
      <p>On remonte depuis l’arrivée. 9 h − 35 min − 10 min = 8 h 15, avant de compter le temps d’installation.</p>
    </>}</div>
    {submitted !== null && <button type="reset" className={styles.textLink}>Recommencer l’exercice</button>}
  </form>;
}

export function VtcLessonSample() {
  const [result, setResult] = useState('');
  return <div className={styles.quizPair}>
    <RouteExercise />
    <form className={styles.sampleQuestion} onSubmit={event => {
      event.preventDefault();
      setResult(String(new FormData(event.currentTarget).get('choix')));
    }} onChange={() => setResult('')} onReset={() => setResult('')}>
      <fieldset><legend><span className={styles.label}>Question d’examen blanc</span>
        Deux itinéraires sont possibles. Le premier prend 32 minutes avec 8 € de péage. Le second prend 39 minutes sans péage. Il reste 50 minutes avant l’arrivée demandée et le devis exclut les péages. Que proposez-vous&nbsp;?</legend>
        {answers.map(([key, label]) => <label key={key}><input type="radio" name="choix" value={key} required />{label}</label>)}
      </fieldset>
      <button className={styles.checkAnswer} type="submit">Vérifier ma réponse</button>
      <div role="status" className={styles.feedback}>{result && <>
        <strong>{result === 'agree' ? 'Bonne réponse.' : 'Le bon réflexe est de présenter les deux itinéraires au client.'}</strong>
        <p>Les deux trajets respectent le délai estimé. Annoncez le temps et le coût de chacun, puis convenez du trajet avant le départ. La circulation peut évoluer.</p>
      </>}</div>
      {result && <button className={styles.textLink} type="reset">Recommencer</button>}
    </form>
  </div>;
}
