import Image from 'next/image';
import type { ReactNode } from 'react';
import { homeEditorialArtwork } from '@/data/siteIllustrations';
import type { ManualIllustration } from '@/data/manualIllustrations';
import styles from './AdmissionTimeline.module.css';

export type AdmissionStep = {
  title: string;
  description?: ReactNode;
  action?: ReactNode;
};

type Props = {
  steps: readonly AdmissionStep[];
  firstAction?: ReactNode;
  id?: string;
  eyebrow?: string;
  title?: string;
  accent?: string;
  artwork?: ManualIllustration;
  headingLevel?: 2 | 3;
};

export function AdmissionTimeline({
  steps, firstAction, id = 'etapes-inscription', eyebrow = 'Et ensuite ?',
  title = 'Votre inscription', accent = 'étape par étape', artwork = homeEditorialArtwork.campus, headingLevel = 3,
}: Props) {
  const Heading = headingLevel === 2 ? 'h2' : 'h3';
  const StepHeading = headingLevel === 2 ? 'h3' : 'h4';
  const headingId = `titre-${id}`;

  return <section id={id} aria-labelledby={headingId} data-admission-timeline className={styles.journey}>
    <header className={styles.cover}>
      <div className={styles.coverText}>
        <p className={styles.eyebrow}>{eyebrow}</p>
        <Heading id={headingId} className={styles.heading}>{title} <span>{accent}</span></Heading>
      </div>
      <div className={styles.art}>
        <Image {...artwork} fill sizes="(max-width: 599px) 31vw, (max-width: 1099px) 38vw, 29vw" />
      </div>
    </header>
    <ol className={styles.steps} role="list">
      {steps.map(({ title, description, action }, index) => (
        <li key={title}>
          <span className={styles.number} aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
          <StepHeading className={styles.stepTitle}>{title}</StepHeading>
          {description && <p>{description}</p>}
          {(action || (index === 0 && firstAction)) && <div className={styles.actions}>
            {index === 0 && firstAction}
            {action}
          </div>}
        </li>
      ))}
    </ol>
  </section>;
}
