import Image from 'next/image';
import { ADMISSIONS_URL } from '@/data/admissions';
import type { ReactNode } from 'react';
import styles from './BtsMosExperience.module.css';

export function Arrow() {
  return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 12h15m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}
export function Apply({ children = 'Je m’inscris', className = '', href = '#admission' }: { children?: ReactNode; className?: string; href?: string }) {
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
  return <aside className={styles.studySummary} aria-label={`L’essentiel du ${name}`}>
    <div className={styles.summaryFunding}><strong>{lead}</strong><span>{caption}</span></div>
    {facts.map(([label, value, note]) => <div key={label} className={styles.summaryFact}><span>{label}</span><strong>{value}</strong><small>{note}</small></div>)}
    <div className={styles.summaryFooter}>{children}</div>
  </aside>;
}

export function ParcoursupLogo() {
  return <Image src="/images/parcoursup-logo.png" alt="Parcoursup" width={1000} height={150} className={styles.parcoursupLogo} />;
}

export function DirectAdmissionsCard({ label, description, note = 'L’équipe admissions vous accompagne pour la suite.', applicationUrl }: {
  label: string; description: string; note?: string; applicationUrl?: string;
}) {
  return <article className={styles.applicationCard}>
    <p className={styles.eyebrow}>{label}</p>
    <h3>Votre dossier<br />de {applicationUrl ? 'candidature' : 'pré-inscription'} en ligne</h3>
    <p>{description}</p><Apply href={applicationUrl ?? ADMISSIONS_URL}>{applicationUrl ? 'Candidater' : 'S’inscrire en ligne'}</Apply><p className={styles.small}>{note}</p>
  </article>;
}
