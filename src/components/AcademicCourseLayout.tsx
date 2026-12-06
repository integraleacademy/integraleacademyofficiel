import Image from 'next/image';
import { ADMISSIONS_URL } from '@/data/admissions';
import type { ReactNode } from 'react';
import styles from './BtsMosExperience.module.css';
import timeline from './AdmissionTimeline.module.css';

export function Arrow() {
  return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 12h15m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}
export function Apply({ children = 'Candidater', className = '', href = '#admission' }: { children?: ReactNode; className?: string; href?: string }) {
  const external = href.startsWith('https://');
  return <a href={href} target={external ? '_blank' : undefined} rel={external ? 'noopener noreferrer' : undefined} className={`${styles.button} ${className}`}>{children}<Arrow /></a>;
}
export function List({ items }: { items: readonly string[] }) {
  return <ul className={styles.list}>{items.map(item => <li key={item}><span aria-hidden="true">✓</span>{item}</li>)}</ul>;
}
export function Disclosure({ title, children, id }: { title: ReactNode; children: ReactNode; id?: string }) {
  return <details id={id} className={styles.disclosure}><summary>{title}<span aria-hidden="true">+</span></summary><div className={styles.disclosureBody}>{children}</div></details>;
}
export function Heading({ label, title, text }: { label: string; title: ReactNode; text?: string }) {
  return <div className={styles.sectionHeading}><div><p className={styles.eyebrow}>{label}</p><h2>{title}</h2></div>{text && <p>{text}</p>}</div>;
}

export function AcademicSummary({ name, lead, caption, facts, children }: {
  name: string; lead: ReactNode; caption: ReactNode; facts: readonly (readonly [string, string, string])[]; children: ReactNode;
}) {
  return <aside className={styles.studySummary} aria-label={`La formation en bref – ${name}`}>
    <div className={styles.summaryFunding}><strong>{lead}</strong><span>{caption}</span></div>
    {facts.map(([label, value, note]) => <div key={label} className={styles.summaryFact}><span>{label}</span><strong>{value}</strong><small>{note}</small></div>)}
    <div className={styles.summaryFooter}>{children}</div>
  </aside>;
}

export function ParcoursupLogo() {
  return <Image src="/images/parcoursup-logo.png" alt="Parcoursup" width={1000} height={150} className={styles.parcoursupLogo} />;
}

export function DirectAdmissionsCard({ label, description, note = 'L’équipe admissions vous accompagne pour la suite.', title = <>Votre dossier<br />de candidature en ligne</>, applicationUrl = ADMISSIONS_URL, action = 'Candidater' }: {
  label: string; description: string; note?: string; title?: ReactNode; applicationUrl?: string; action?: string;
}) {
  return <article className={styles.applicationCard}>
    <p className={styles.eyebrow}>{label}</p>
    <h3>{title}</h3>
    <p>{description}</p><Apply href={applicationUrl}>{action}</Apply>{note && <p className={styles.small}>{note}</p>}
  </article>;
}

export function AcademicAdmissionSteps({ steps, firstAction, timelineArtwork }: {
  steps: readonly (readonly string[])[];
  firstAction?: ReactNode;
  timelineArtwork?: { src: string; alt: string };
}) {
  const StepHeading = timelineArtwork ? 'h4' : 'h3';
  const endOfTitle = 'à votre rentrée';
  const intro = <>
    <p className={timelineArtwork ? timeline.eyebrow : styles.eyebrow}>Et ensuite ?</p>
    <h3 id={timelineArtwork ? 'titre-etapes-candidature' : undefined}>De votre candidature {timelineArtwork ? <span>{endOfTitle}</span> : endOfTitle}</h3>
  </>;
  const list = <ol className={timelineArtwork ? timeline.steps : styles.admissionSteps} role={timelineArtwork ? 'list' : undefined}>
    {steps.map(([title, text], index) => <li key={title}>
      <span className={timelineArtwork ? timeline.number : styles.admissionStepNumber} aria-hidden={timelineArtwork ? true : undefined}>0{index + 1}</span>
      <StepHeading>{title}</StepHeading><p>{text}</p>{index === 0 && firstAction}
    </li>)}
  </ol>;
  if (!timelineArtwork) return <><div className={styles.admissionIntro}>{intro}</div>{list}</>;
  return <section id="etapes-candidature" aria-labelledby="titre-etapes-candidature" className={timeline.journey}>
    <header className={timeline.cover}>
      <div className={timeline.coverText}>{intro}</div>
      <div className={timeline.art}>
        <Image src={timelineArtwork.src} alt={timelineArtwork.alt} fill sizes="(max-width: 599px) 31vw, (max-width: 1099px) 38vw, 29vw" />
      </div>
    </header>
    {list}
  </section>;
}

export function ApprenticeshipFundingCard({ children, note }: { children?: ReactNode; note?: ReactNode }) {
  return <div className={styles.fundingCard}>
    <p className={styles.eyebrow}>Côté budget</p>
    <p className={styles.fundingAmount}>0 €</p><h3>de frais de scolarité pour l’apprenti</h3>
    <p>En contrat d’apprentissage, vos frais de formation sont pris en charge. Vous êtes rémunéré pendant les cours et les périodes en entreprise.</p>
    {children}{note && <p className={styles.small}>{note}</p>}
  </div>;
}
