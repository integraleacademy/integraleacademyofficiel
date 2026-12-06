'use client';

import { useEffect, useRef, useState } from 'react';
import { Fireworks } from './Fireworks';
import styles from './merci.module.css';

export function Confirmation({ programme }: { programme: string }) {
  const ref = useRef<HTMLDialogElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const [remaining, setRemaining] = useState(10);
  useEffect(() => {
    const dialog = ref.current;
    dialog?.showModal();
    title.current?.focus({ preventScroll: true });
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const end = Date.now() + 10000;
    const countdown = window.setInterval(() => setRemaining(Math.max(0, Math.ceil((end - Date.now()) / 1000))), 250);
    const redirect = window.setTimeout(() => window.location.replace('/dossiersbts'), 10000);
    return () => {
      window.clearInterval(countdown); window.clearTimeout(redirect);
      document.body.style.overflow = overflow; dialog?.close();
    };
  }, []);

  return <dialog ref={ref} className={styles.screen} aria-labelledby="brochure-thanks" onCancel={event => {
    event.preventDefault(); window.location.replace('/dossiersbts');
  }}>
    <Fireworks className={styles.fireworks} />
    <div className={styles.brand}>INTÉGRALE <b>ACADEMY</b></div>
    <div className={styles.content}>
      <div className={styles.seal} aria-hidden="true"><svg viewBox="0 0 32 32" width="32" height="32" fill="none"><path d="m7 16 6 6 13-14" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></svg></div>
      <p className={styles.kicker}>{programme} · Brochure 2027</p>
      <h1 id="brochure-thanks" tabIndex={-1} ref={title}>Merci <em>!</em></h1>
      <h2>Nous avons bien reçu votre demande.</h2>
      <p>Vous allez recevoir un e-mail d’Aurélie avec votre brochure et les informations pour préparer votre rentrée.</p>
      <a href="/dossiersbts" className={styles.button}>Accéder aux brochures <span aria-hidden="true">→</span></a>
    </div>
    <p className={styles.timer}>Ouverture de la galerie dans <b>{remaining} s</b></p>
  </dialog>;
}
