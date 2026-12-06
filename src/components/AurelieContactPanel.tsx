import type { ReactNode } from 'react';
import { contactInfo } from '@/data/locations';
import { Arrow } from './AcademicCourseLayout';
import { TeamPortrait } from './TeamPortrait';
import styles from './BtsMosExperience.module.css';

type Props = {
  id?: string;
  audience: 'bts' | 'club';
  emailHref: string;
  children: ReactNode;
};

export function AurelieContactPanel({ id, audience, emailHref, children }: Props) {
  const bts = audience === 'bts';
  return (
    <div id={id} className={styles.adviser}>
      <div className={styles.adviserCopy}>{children}</div>
      <div className={styles.adviserCard}>
        <div className={styles.adviserIdentity}>
          <TeamPortrait person="aurelie" size={180} className={styles.portrait}
            alt={bts ? 'Memoji d’Aurélie BAYARD-CHAUSSEZ, Responsable des BTS' : 'Portrait d’Aurélie BAYARD-CHAUSSEZ'}
            sizes="(max-width: 600px) 120px, 160px" />
          <div>
            <p className={styles.eyebrow}>{bts ? 'Votre contact BTS' : 'Votre contact entreprises'}</p>
            <h3>Aurélie <span>BAYARD-CHAUSSEZ</span></h3>
            <p>Chargée des relations clients{bts && <><br />Responsable des BTS</>}</p>
          </div>
        </div>
        <div className={styles.contactLinks}>
          <a href="tel:+33487830615">04 87 83 06 15 <span>Ligne directe <Arrow /></span></a>
          <a href="tel:+33769390457">07 69 39 04 57 <span>Portable <Arrow /></span></a>
          <a href={emailHref}>aurelie@integraleacademy.com <Arrow /></a>
          <a href={contactInfo.whatsappHref} target="_blank" rel="noopener noreferrer">{bts ? 'Échanger sur WhatsApp' : 'WhatsApp de l’école'} <Arrow /></a>
        </div>
        <a href={emailHref} className={`${styles.button} ${styles.secondaryButton}`}>
          {bts ? 'Écrire à Aurélie BAYARD-CHAUSSEZ, Responsable des BTS' : 'Écrire à Aurélie BAYARD-CHAUSSEZ'} <Arrow />
        </a>
        <p className={styles.small}>Un premier échange gratuit et sans engagement.</p>
      </div>
    </div>
  );
}
