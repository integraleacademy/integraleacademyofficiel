import Image from 'next/image';
import type { ReactNode } from 'react';
import type { ManualIllustration } from '@/data/manualIllustrations';
import { TrainingEditorialSection as Section } from './TrainingEditorialSection';
import styles from './ProfessionalTitleSections.module.css';

type ExamItem = { title: string; detail?: string; text: string };

export function AcademicExamDetails({ eyebrow, heading, intro, image, label, metric, items, validation, children }: {
  eyebrow: string; heading: ReactNode; intro: string; image: ManualIllustration; label: string; metric: string;
  items: readonly ExamItem[]; validation: ReactNode; children?: ReactNode;
}) {
  return <Section id="examen" eyebrow={eyebrow} title={heading} intro={intro} tone="dark">
    <div className={styles.examLayout}>
      <div className={styles.examIntro}>
        <Image src={image.src} alt={image.alt} width={700} height={467} sizes="(max-width: 720px) 90vw, 360px" />
        <p>{label}<strong>{metric}</strong></p>
      </div>
      <ol className={styles.examList}>{items.map(item => <li key={item.title}>
        <div><h3>{item.title}</h3>{item.detail && <span>{item.detail}</span>}</div><p>{item.text}</p>
      </li>)}</ol>
    </div>
    <p className={styles.validation}>{validation}</p>
    {children}
  </Section>;
}
