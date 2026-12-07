'use client';

import { confirmSiteRequest } from '@/components/SiteAudience';

import Link from 'next/link';
import { useRef, useState, type FormEvent } from 'react';
import { PlanningIcon } from '@/components/PlanningIcon';
import { clubActivities, membershipErrorMessage, membershipErrors } from './membership';
import styles from './club.module.css';

export function MembershipForm({ requestId, received, initialError }: {
  requestId: string; received: boolean; initialError: string;
}) {
  const [sent, setSent] = useState(received);
  const [error, setError] = useState(initialError);
  const [pending, setPending] = useState(false);
  const inFlight = useRef(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (inFlight.current) return;
    inFlight.current = true;
    setPending(true);
    setError('');
    const form = event.currentTarget;
    try {
      const response = await fetch(form.action, {
        method: 'POST', headers: { Accept: 'application/json' }, body: new FormData(form),
      });
      const result = await response.json();
      if (response.ok && result.ok) {
        confirmSiteRequest('partnership');
        setSent(true);
      } else setError(membershipErrorMessage(result.error) || membershipErrors.unavailable);
    } catch {
      setError(membershipErrors.unavailable);
    } finally {
      inFlight.current = false;
      setPending(false);
    }
  }

  if (sent) {
    return (
      <div className={styles.receipt} role="status">
        <PlanningIcon name="check" />
        <h3>Merci pour votre demande&nbsp;!</h3>
        <p>L’équipe d’Intégrale Academy a bien reçu vos coordonnées et vous recontactera pour échanger sur votre participation au club.</p>
      </div>
    );
  }

  return (
    <form className={styles.form} method="post" action="/api/club-partenaires" onSubmit={submit}>
      <input type="hidden" name="requestId" value={requestId} />
      <label className={styles.fullField}>Entreprise
        <input name="company" autoComplete="organization" required maxLength={150} />
      </label>
      <label>Prénom
        <input name="firstName" autoComplete="given-name" required maxLength={80} />
      </label>
      <label>Nom
        <input name="lastName" autoComplete="family-name" required maxLength={80} />
      </label>
      <label>E-mail professionnel
        <input name="email" type="email" autoComplete="email" required maxLength={150} />
      </label>
      <label>Téléphone (facultatif)
        <input name="phone" type="tel" autoComplete="tel" maxLength={35} />
      </label>
      <label className={styles.fullField}>Quelle première action vous intéresse&nbsp;?
        <select name="activity" required defaultValue="">
          <option value="" disabled>Choisir une action</option>
          {clubActivities.map(activity => <option key={activity}>{activity}</option>)}
        </select>
      </label>
      <label hidden aria-hidden="true">Site web<input name="website" tabIndex={-1} autoComplete="off" /></label>
      <p className={styles.privacy}>L’école utilise ces informations pour répondre à votre demande de partenariat. <Link href="/politique-confidentialite">Vos données personnelles</Link></p>
      {error && <p className={styles.error} role="alert">{error}</p>}
      <button className={styles.sendButton} type="submit" disabled={pending}>
        {pending ? 'Envoi en cours…' : 'Envoyer ma demande'} <PlanningIcon name="arrow" />
      </button>
    </form>
  );
}
