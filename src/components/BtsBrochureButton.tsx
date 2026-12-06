'use client';

import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { btsBrochureCover } from '@/data/course-brochures';
import type { BtsCode } from '@/data/btsRhythms';
import styles from './BtsBrochure.module.css';

const admissions = 'https://inscriptionsbts.onrender.com';
type Props = {
  code: Lowercase<BtsCode>;
  title: string;
  className: string;
  children: ReactNode;
  gallery?: boolean;
};

export function BtsBrochureButton({ code, title, className, children, gallery = false }: Props) {
  const name = `BTS ${code.toUpperCase()}`;
  const storageKey = `brochure-bts-2027-${code}`;
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const pending = useRef(false);
  const heading = useId();
  const [open, setOpen] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const [ticket, setTicket] = useState('');

  useEffect(() => {
    if (!gallery) return;
    try {
      const stored = sessionStorage.getItem(storageKey);
      if (stored && /^[a-f0-9]{32}$/.test(stored)) setTicket(stored);
    } catch { /* The e-mail link also works with browser storage disabled. */ }
  }, [gallery, storageKey]);

  useEffect(() => {
    if (!open) return;
    const element = dialog.current;
    element?.showModal();
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      element?.close();
      document.body.style.overflow = previous;
      trigger.current?.focus({ preventScroll: true });
    };
  }, [open]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending.current) return;
    pending.current = true;
    setSending(true);
    setError('');
    const form = Object.fromEntries(new FormData(event.currentTarget));
    try {
      const response = await fetch(`${admissions}/api/bts/demande-brochure`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, bts: code.toUpperCase() }),
        credentials: 'omit', signal: AbortSignal.timeout(25000),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || !/^[a-f0-9]{32}$/.test(result.token || '')) {
        throw new Error(result.error || 'Votre demande n’a pas pu être confirmée. Réessayez dans un instant.');
      }
      try { sessionStorage.setItem(storageKey, result.token); } catch { /* Optional gallery shortcut. */ }
      window.location.assign(`/bts/brochure/merci?bts=${code}`);
    } catch (reason) {
      setError(reason instanceof Error && reason.name === 'Error' ? reason.message :
        'La connexion a été interrompue. Vérifiez votre connexion puis réessayez.');
      pending.current = false;
      setSending(false);
    }
  }

  if (gallery && ticket) {
    return <a className={className} href={`${admissions}/brochures/bts/${ticket}`} aria-label={`Télécharger la brochure ${name} en PDF`}>Télécharger le PDF <span aria-hidden="true">↓</span></a>;
  }

  return <>
    <button className={className} ref={trigger} type="button" aria-haspopup="dialog"
      aria-label={gallery ? `Recevoir la brochure ${name}` : undefined} data-academy-action="brochure"
      onClick={() => { setError(''); setOpen(true); }}>{children}</button>
    {open && createPortal(<dialog className={styles.dialog} ref={dialog} aria-labelledby={heading}
      onCancel={event => { if (pending.current) event.preventDefault(); else setOpen(false); }}
      onClick={event => { if (event.target === dialog.current && !pending.current) setOpen(false); }}>
      <div className={styles.sheet}>
        <button type="button" aria-label="Fermer" className={styles.close} disabled={sending} onClick={() => setOpen(false)}>×</button>
        <div className={styles.editorial}>
          <div className={styles.edition}>INTÉGRALE <b>ACADEMY</b></div>
          <div className={styles.book}><img src={btsBrochureCover(code)} width="280" height="396" alt="" /></div>
          <div className={styles.caption}><span>{name}</span><small>Brochure PDF · 12 pages</small></div>
        </div>
        <div className={styles.body}>
          <p className={styles.kicker}>{name} · Rentrée 2027</p>
          <h2 id={heading}>Recevoir <em>la brochure</em></h2>
          <p className={styles.intro}>Retrouvez le programme du BTS {title}, le rythme d’alternance et les débouchés dans votre boîte mail.</p>
          <form onSubmit={submit} aria-busy={sending}>
            <div className={styles.fields}>
              <label>Nom<input autoComplete="family-name" name="nom" required maxLength={80} placeholder="Votre nom" /></label>
              <label>Prénom<input autoComplete="given-name" name="prenom" required maxLength={80} placeholder="Votre prénom" /></label>
              <label className={styles.full}>Mail<input type="email" autoComplete="email" name="email" required maxLength={254} placeholder="vous@exemple.fr" /></label>
              <label className={styles.full}>Téléphone<input type="tel" autoComplete="tel" name="tel" required maxLength={30} placeholder="06 00 00 00 00" /></label>
            </div>
            {error && <p className={styles.error} role="alert">{error}</p>}
            <button type="submit" className={styles.submit} disabled={sending}>{sending ? 'Envoi en cours…' : 'Envoyer'} <span aria-hidden="true">→</span></button>
            <p className={styles.privacy}>Vos coordonnées permettent à l’équipe BTS de vous envoyer la brochure et de suivre votre demande. <a href="/politique-confidentialite" target="_blank" rel="noopener noreferrer">Confidentialité</a></p>
          </form>
        </div>
      </div>
    </dialog>, document.body)}
  </>;
}
