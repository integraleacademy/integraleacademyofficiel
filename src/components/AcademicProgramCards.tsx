import Image from 'next/image';
import type { ReactNode } from 'react';
import type { ManualIllustration } from '@/data/manualIllustrations';
import { TrainingEditorialSection as Section } from './TrainingEditorialSection';
import styles from './ProfessionalTitleSections.module.css';

type Card = {
  id: string; linkId?: string; number: string; shortTitle: string; title: string; duration?: string;
  description?: string; items: readonly string[]; exercise: string; outcome: string; illustration: ManualIllustration;
};

export function AcademicProgramCards({ heading, navLabel, outline, units, outcomeLabel, resources, note }: {
  heading: ReactNode; navLabel: string; outline: string; units: readonly Card[]; outcomeLabel: string; resources: ReactNode; note?: ReactNode;
}) {
  const contents = <nav aria-label={navLabel}>
    <p className={styles.jumpHeading}>{outline}</p>
    <div className={styles.jumpLinks}>{units.map(unit => <a id={unit.linkId} href={`#${unit.id}`} key={unit.id} aria-label={`${unit.number} · ${unit.title}`}><b>{unit.number}</b> {unit.shortTitle}</a>)}</div>
  </nav>;
  return <Section id="programme" eyebrow="Programme de formation" title={heading} intro={contents} className={styles.programSection} tone="paper">
    <div className={styles.units}>{units.map(unit => <article id={unit.id} className={styles.unit} key={unit.id}>
      <header><span className={styles.marker}>{unit.number}</span><div><h3>{unit.title}</h3>{unit.duration && <p>{unit.duration}</p>}</div></header>
      <ul className={styles.skills}>{unit.items.map(item => <li key={item}>{item}</li>)}</ul>
      {unit.description && <p className={styles.unitSummary}>{unit.description}</p>}
      <div className={styles.workshop}><div><h4>En pratique</h4><p>{unit.exercise}</p></div>
        <Image src={unit.illustration.src} alt={unit.illustration.alt} width={460} height={260} sizes="(max-width: 430px) 80vw, 155px" />
      </div>
      <div className={styles.expectation}><h4>{outcomeLabel}</h4><p>{unit.outcome}</p></div>
    </article>)}</div>
    {note && <p className={styles.programNote}>{note}</p>}
    <div className={styles.resources}>{resources}</div>
  </Section>;
}
