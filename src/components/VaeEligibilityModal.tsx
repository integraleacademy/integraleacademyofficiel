'use client';

import Link from 'next/link';
import { useEffect, useId, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import styles from './VaeEligibilityModal.module.css';

const questions = [
  'Avez-vous participé à la création ou à la reprise d’une entreprise ?',
  'Avez-vous rédigé ou utilisé un business plan ?',
  'Avez-vous géré un budget ou une trésorerie ?',
  'Avez-vous suivi des contrats, la facturation ou la comptabilité ?',
  'Connaissez-vous le Livre VI du Code de la sécurité intérieure ?',
  'Avez-vous réalisé ou suivi des démarches CNAPS ?',
  'Avez-vous recruté ou managé des collaborateurs ?',
  'Avez-vous planifié des équipes ou organisé des prestations ?',
  'Avez-vous mené de la prospection commerciale ?',
  'Avez-vous préparé des devis ou répondu à des appels d’offres ?',
  'Avez-vous assuré le suivi de clients ?',
  'Disposez-vous de preuves professionnelles exploitables ?',
];

function resultFor(score: number) {
  if (score >= 9) return {
    title: 'Profil fortement compatible',
    description: 'Votre expérience semble couvrir plusieurs domaines essentiels du DESP. Une étude de faisabilité reste nécessaire.',
  };
  if (score >= 5) return {
    title: 'Profil à étudier',
    description: 'Votre expérience couvre une partie du référentiel. Un conseiller formation Intégrale Academy peut examiner vos missions et vos preuves avec vous.',
  };
  return {
    title: 'Formation initiale probablement plus adaptée',
    description: 'Vos réponses suggèrent que la formation initiale vous aiderait à acquérir les compétences de direction attendues.',
  };
}

export function VaeEligibilityModal({ label = 'Tester mon éligibilité à la VAE', className = styles.trigger }: {
  label?: string;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<boolean[]>([]);
  const dialog = useRef<HTMLDialogElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const dialogId = useId();
  const finished = step === questions.length;
  const score = answers.filter(Boolean).length;
  const result = resultFor(score);

  useEffect(() => {
    if (open && !dialog.current?.open) dialog.current?.showModal();
  }, [open]);

  useEffect(() => {
    if (open) heading.current?.focus({ preventScroll: true });
  }, [open, step]);

  function answer(value: boolean) {
    const next = [...answers];
    next[step] = value;
    setAnswers(next);
    setStep(step + 1);
  }

  return <>
    <button type="button" className={className} aria-haspopup="dialog" onClick={() => setOpen(true)}>{label}</button>
    {open && createPortal(
      <dialog ref={dialog} className={styles.dialog} aria-labelledby={dialogId} onClose={() => setOpen(false)}>
        <div className={styles.top}>
          <p id={dialogId}>Simulateur d’éligibilité VAE DESP</p>
          <button type="button" className={styles.close} aria-label="Fermer le simulateur" onClick={() => dialog.current?.close()}>×</button>
        </div>
        <div className={styles.body}>
          <progress value={step} max={questions.length} aria-label="Questions complétées" />
          <p className={styles.step} id={`${dialogId}-step`}>
            {finished ? 'Résultat indicatif' : `Question ${step + 1} sur ${questions.length}`}
          </p>
          <h2 tabIndex={-1} ref={heading} aria-describedby={`${dialogId}-step`}>
            {finished ? result.title : questions[step]}
          </h2>
          {finished ? <>
            <p className={styles.result}>{result.description}</p>
            <p className={styles.note}>Cette orientation est indicative. La recevabilité du dossier et la validation par le jury font l’objet d’une évaluation distincte.</p>
            <Link href={score < 5 ? '/dirigeant' : '/vaedirigeant'} className={styles.trigger} onClick={() => dialog.current?.close()}>
              {score < 5 ? 'Découvrir la formation initiale' : 'Découvrir le parcours VAE'}
            </Link>
            <button type="button" className={styles.previous} onClick={() => { setAnswers([]); setStep(0); }}>Recommencer le simulateur</button>
          </> : <>
            <div className={styles.answers}>
              <button type="button" aria-pressed={answers[step] === true} onClick={() => answer(true)}>Oui</button>
              <button type="button" aria-pressed={answers[step] === false} onClick={() => answer(false)}>Non</button>
            </div>
            {step > 0 && <button type="button" className={styles.previous} onClick={() => setStep(step - 1)}>Question précédente</button>}
          </>}
        </div>
      </dialog>, document.body)}
  </>;
}
