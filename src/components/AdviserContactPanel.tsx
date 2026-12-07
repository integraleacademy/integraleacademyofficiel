import type { ReactNode } from 'react';
import { ADMISSIONS_URL } from '@/data/admissions';
import { contactInfo } from '@/data/locations';
import { INFORMATION_REQUEST_URL } from '@/lib/contact-request';
import { Apply, Arrow } from './AcademicCourseLayout';
import { TeamPortrait } from './TeamPortrait';
import styles from './BtsMosExperience.module.css';

type Props = { id?: string; children: ReactNode } & (
  | { audience: 'bts' | 'club' | 'title' | 'bachelor' | 'mastere'; emailHref: string }
  | { audience: 'professional'; emailHref?: never }
);

export function AdviserContactPanel({ id, audience, emailHref, children }: Props) {
  const bts = audience === 'bts';
  const professional = audience === 'professional';
  const firstName = professional ? 'Cassandre' : 'Aurélie';
  const surname = professional ? 'MENARD' : 'BAYARD-CHAUSSEZ';
  const label = { bts: 'Votre contact BTS', club: 'Votre contact entreprises', title: 'Votre contact admissions', bachelor: 'Votre contact bachelor', mastere: 'Votre contact mastère', professional: 'Votre contact formation' }[audience];
  const actionHref = professional ? INFORMATION_REQUEST_URL : emailHref;
  const actionLabel = professional ? 'Prendre rendez-vous avec Cassandre MENARD'
    : bts ? 'Écrire à Aurélie BAYARD-CHAUSSEZ, Responsable des BTS' : 'Écrire à Aurélie BAYARD-CHAUSSEZ';
  return (
    <div id={id} className={styles.adviser}>
      <div className={styles.adviserCopy}>{children}</div>
      <div className={styles.adviserCard}>
        <div className={styles.adviserIdentity}>
          <TeamPortrait person={professional ? 'cassandre' : 'aurelie'} size={180} className={styles.portrait}
            alt={bts ? 'Memoji d’Aurélie BAYARD-CHAUSSEZ, Responsable des BTS' : professional ? 'Portrait de Cassandre MENARD' : 'Portrait d’Aurélie BAYARD-CHAUSSEZ'}
            sizes="(max-width: 600px) 120px, 160px" />
          <div>
            <p className={styles.eyebrow}>{label}</p>
            <h3>{firstName} <span>{surname}</span></h3>
            <p>{professional ? 'Responsable commerciale' : 'Chargée des relations clients'}{bts && <><br />Responsable des BTS</>}</p>
          </div>
        </div>
        <div className={styles.contactLinks}>
          {professional ? <>
            <a href={contactInfo.phoneHref}>{contactInfo.phone} <span>Standard <Arrow /></span></a>
            <a href="/contact">Contacter l’équipe <Arrow /></a>
          </> : <>
            <a href="tel:+33487830615">04 87 83 06 15 <span>Ligne directe <Arrow /></span></a>
            <a href="tel:+33769390457">07 69 39 04 57 <span>Portable <Arrow /></span></a>
            <a href={emailHref}>aurelie@integraleacademy.com <Arrow /></a>
          </>}
          <a href={contactInfo.whatsappHref} target="_blank" rel="noopener noreferrer">{bts ? 'Échanger sur WhatsApp' : 'WhatsApp de l’école'} <Arrow /></a>
        </div>
        <a href={actionHref} className={`${styles.button} ${styles.secondaryButton}`}>
          {actionLabel} <Arrow />
        </a>
        <p className={styles.small}>Un premier échange gratuit et sans engagement.</p>
      </div>
    </div>
  );
}

export function BtsQuestionsPanel({ id, titleId, emailHref, children, audience = 'bts', applicationUrl = ADMISSIONS_URL, actionLabel = 'Déposer ma candidature' }: {
  id?: string; titleId?: string; emailHref: string; children?: ReactNode; audience?: 'bts' | 'title' | 'bachelor' | 'mastere'; applicationUrl?: string; actionLabel?: string;
}) {
  return (
    <AdviserContactPanel id={id} audience={audience} emailHref={emailHref}>
      <p className={styles.eyebrow}>Un interlocuteur pour vous et votre famille</p>
      <h2 id={titleId}>Vos questions ont<br /><span>un visage</span></h2>
      <p>{children ?? 'Votre projet, le choix du format, la candidature ou le contrat : Aurélie BAYARD-CHAUSSEZ, Responsable des BTS, vous aide à comprendre la suite, avant toute décision définitive.'}</p>
      <div className={styles.parentTrust}><span>{{ bts: 'Diplôme d’État', title: 'Titre professionnel', bachelor: 'Bachelor en alternance', mastere: 'Mastère en alternance' }[audience]}</span><span>Suivi pédagogique</span><span>Équipe identifiée</span></div>
      <Apply href={applicationUrl}>{actionLabel}</Apply>
    </AdviserContactPanel>
  );
}
