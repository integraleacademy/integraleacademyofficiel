import Image from 'next/image';
import type { ReactNode } from 'react';
import { SEPTEMBER_INTAKE, titleAdmissionsContact, type ParcoursupSearch } from '@/data/admissions';
import { Apply, Arrow, ParcoursupLogo } from './AcademicCourseLayout';
import { PlanningIcon, type PlanningIconName } from './PlanningIcon';
import { TeamPortrait } from './TeamPortrait';
import styles from './BtsAdmissionChoices.module.css';

const parcoursupBase = 'https://dossier.parcoursup.fr/Candidats/public/fiches/afficherFicheFormation?g_ta_cod=';

export type AdmissionChoicesProps = {
  code: string;
  shortName: string;
  applicationUrl: string;
  prerequisites?: readonly [string, string];
  parcoursup?: readonly [string, string] | ParcoursupSearch;
  phone: string;
  email: string;
  audience?: 'bts' | 'title' | 'bachelor' | 'mastere';
  schoolCard?: { intro: string; heading: string; copy?: ReactNode; copyId?: string; label: string; documents: readonly string[]; documentsTitle?: string };

};

export function candidatureHeadingId(audience: AdmissionChoicesProps['audience'] = 'bts') {
  return `titre-candidature-${audience === 'title' ? 'tp' : audience}`;
}

export function BtsAdmissionChoices({ code, shortName, applicationUrl, prerequisites, parcoursup, phone, email, schoolCard, audience = 'bts' }: AdmissionChoicesProps) {
  const title = audience === 'title';
  const academic = audience !== 'bts';
  const search = parcoursup && 'searchUrl' in parcoursup;
  const links: { href: string; icon: PlanningIconName; title: string; detail: string }[] = search ? [
    { href: parcoursup.searchUrl, icon: 'search', title: 'Ouvrir la carte des formations', detail: parcoursup.searchHint },
    { href: parcoursup.calendarUrl, icon: 'calendar', title: 'Consulter le calendrier Parcoursup', detail: parcoursup.calendarHint },
  ] : parcoursup ? [
    { href: parcoursupBase + parcoursup[0], icon: 'location', title: `${shortName} en présentiel`, detail: 'Intégrale Academy · Puget-sur-Argens' },
    { href: parcoursupBase + parcoursup[1], icon: 'screen', title: `${shortName} 100 % à distance`, detail: 'Intégrale Academy Paris · Cours en direct sur Zoom' },
  ] : [
    { href: phone, icon: 'phone', title: 'Appeler Aurélie', detail: 'Ligne directe · 04 87 83 06 15' },
    { href: email, icon: 'mail', title: 'Écrire à Aurélie', detail: 'aurelie@integraleacademy.com' },
  ];

  return <>
    <header className={`${styles.heading} ${academic ? styles.titleHeading : ''}`}>
      <div>
        <h2 id={candidatureHeadingId(audience)}>{title ? 'Candidature au titre professionnel' : 'Candidature en'} <em>{shortName}</em></h2>
        <p>{schoolCard?.intro ?? (title ? 'Déposez votre dossier auprès de l’école. Vous pouvez candidater même si vous cherchez encore une entreprise.' : parcoursup ? 'Candidatez auprès de l’école ou sur Parcoursup.' : 'Déposez votre dossier auprès de l’école. Aurélie peut vous aider à choisir votre format de cours.')}</p>
      </div>
      <p className={styles.intake}><PlanningIcon name="calendar" />Rentrée · {SEPTEMBER_INTAKE}</p>
    </header>

    {prerequisites && <div className={styles.prerequisites}>
      <h3>Prérequis pour candidater</h3>
      <p>{prerequisites[0]}</p>
      <strong>ou</strong>
      <p>{prerequisites[1]}</p>
    </div>}
    <div id={academic ? 'inscription' : undefined} className={styles.choices}>
      <article className={styles.school}>
        <div className={styles.schoolBody}>
          <p className={styles.schoolLabel}>Auprès de l’école</p>
          <h3>{schoolCard?.heading ?? 'Votre dossier de candidature en ligne'}</h3>
          <p id={schoolCard?.copyId} className={styles.schoolCopy}>{schoolCard?.copy ?? <>Déposez votre candidature directement sur notre site internet <a href={applicationUrl} target="_blank" rel="noopener noreferrer">admissions.<wbr />integraleconnect.com</a></>}</p>
          <Apply className={styles.schoolAction} href={applicationUrl}>{schoolCard?.label ?? 'Candidater'}</Apply>
          <div className={styles.art}>
            <Image src="/images/bts/dossier-candidature.webp" alt="Un candidat prépare son CV sur son ordinateur." fill sizes="(max-width: 579px) 200px, (max-width: 999px) 62vw, (max-width: 1250px) 45vw, 36vw" />
          </div>
        </div>
        <details className={styles.documents}>
          <summary><PlanningIcon name="book" />{schoolCard?.documentsTitle ?? 'Les pièces à préparer'}<span className={styles.toggle} aria-hidden="true" /></summary>
          <ul>{(schoolCard?.documents ?? ['Pièce d’identité', 'Photo d’identité', 'Copie de la carte Vitale', 'CV', 'Lettre de motivation']).map(document => <li key={document}><PlanningIcon name="check" />{document}</li>)}</ul>
        </details>
      </article>

      <article className={styles.alternative} id={parcoursup ? 'candidature-parcoursup' : `orientation-${code}`}>
        {parcoursup ? <div className={styles.brand}><ParcoursupLogo /></div> : <div className={styles.adviser}>
          <TeamPortrait person={titleAdmissionsContact.person} size={80} sizes="44px" />
          <span>
            <strong>{titleAdmissionsContact.firstName} <span className="inline-block">{titleAdmissionsContact.lastName}</span></strong>
            <small>{academic ? titleAdmissionsContact.role : 'Responsable des BTS'}</small>
          </span>
        </div>}
        <h3>{parcoursup ? 'Formulez votre vœu' : 'Parlez de votre projet avec Aurélie'}</h3>
        <div className={styles.links}>
          {links.map(link => <a key={link.href} href={link.href} target={parcoursup ? '_blank' : undefined} rel={parcoursup ? 'noopener noreferrer' : undefined}>
            <span className={styles.linkIcon}><PlanningIcon name={link.icon} /></span>
            <span className={styles.linkText}><strong>{link.title}</strong><small>{link.detail}</small></span>
            <Arrow />
          </a>)}
        </div>
        <p className={styles.note}>{search
          ? <>Besoin d’aide pour votre candidature ? <a href={phone}>Appelez Aurélie</a> ou <a href={email}>écrivez-lui</a>.</>
          : parcoursup ? <>Les vœux suivent le calendrier Parcoursup. En cours d’année, utilisez le dossier de l’école ou <a href={`#contact-${code}`}>contactez Aurélie</a>.</>
          : academic ? 'Aurélie vous renseigne sur les pièces à joindre, la recherche d’un employeur et les dates de la promotion.' : 'Aurélie vous conseille sur le choix du format et la recherche d’une entreprise pour votre alternance.'}</p>
        {!academic && code === 'mos' && <p className={styles.note}>
          <a href="#sessions-aps-mos"><strong>Voir les dates et le tarif de la formation APS pour le BTS MOS</strong></a>
        </p>}
      </article>
    </div>
  </>;
}
