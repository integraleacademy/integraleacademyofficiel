'use client';

import Link from 'next/link';
import { useActionState } from 'react';
import { PlanningIcon } from '@/components/PlanningIcon';
import { requestMembership } from './actions';
import { clubActivities, type MembershipState } from './membership';
import styles from './club.module.css';

export function MembershipForm({ requestId }: { requestId: string }) {
  const [state, submit, pending] = useActionState(
    requestMembership.bind(null, requestId),
    { status: 'ready' } as MembershipState,
    '/club-partenaires#rejoindre',
  );
  const fields = state.status === 'error' ? state.fields : undefined;

  if (state.status === 'sent') {
    return (
      <div className={styles.receipt} role="status">
        <PlanningIcon name="check" />
        <h3>Merci pour votre demande&nbsp;!</h3>
        <p>L’équipe d’Intégrale Academy a bien reçu vos coordonnées et vous recontactera pour échanger sur votre participation au club.</p>
      </div>
    );
  }

  return (
    <form className={styles.form} action={submit}>
      <label className={styles.fullField}>Entreprise
        <input name="company" autoComplete="organization" required maxLength={150} defaultValue={fields?.company} />
      </label>
      <label>Prénom
        <input name="firstName" autoComplete="given-name" required maxLength={80} defaultValue={fields?.firstName} />
      </label>
      <label>Nom
        <input name="lastName" autoComplete="family-name" required maxLength={80} defaultValue={fields?.lastName} />
      </label>
      <label>E-mail professionnel
        <input name="email" type="email" autoComplete="email" required maxLength={150} defaultValue={fields?.email} />
      </label>
      <label>Téléphone (facultatif)
        <input name="phone" type="tel" autoComplete="tel" maxLength={35} defaultValue={fields?.phone} />
      </label>
      <label className={styles.fullField}>Quelle première action vous intéresse&nbsp;?
        <select key={fields?.activity ?? ''} name="activity" required defaultValue={fields?.activity ?? ''}>
          <option value="" disabled>Choisir une action</option>
          {clubActivities.map(activity => <option key={activity}>{activity}</option>)}
        </select>
      </label>
      <label hidden aria-hidden="true">Site web<input name="website" tabIndex={-1} autoComplete="off" /></label>
      <p className={styles.privacy}>L’école utilise ces informations pour répondre à votre demande de partenariat. <Link href="/politique-confidentialite">Vos données personnelles</Link></p>
      {state.status === 'error' && <p className={styles.error} role="alert">{state.message}</p>}
      <button className={styles.sendButton} type="submit" disabled={pending}>
        {pending ? 'Envoi en cours…' : 'Envoyer ma demande'} <PlanningIcon name="arrow" />
      </button>
    </form>
  );
}
