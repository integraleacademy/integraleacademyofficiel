'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Fragment, useId } from 'react';
import { isTrainingLinkVisible } from '@/lib/planning-visibility';
import { announcedTrainingNavigation, coreTrainingNavigation, trainingNavigation, type TrainingMenuFamily } from '@/data/navigation';
import { TrainingStatusBadge } from './TrainingStatusBadge';
import styles from './TrainingFamilyMenu.module.css';

import { FamilyIcon } from './FamilyIcon';

function Arrow() {
  return <svg className={styles.arrow} aria-hidden="true" viewBox="0 0 20 20" fill="none"><path d="M4 10h12m-5-5 5 5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

function Pictogram({ family }: { family: TrainingMenuFamily }) {
  return <span className={styles.icon} data-family={family.icon} aria-hidden="true"><FamilyIcon icon={family.icon} /></span>;
}

function FamilyCard({ family }: { family: TrainingMenuFamily }) {
  return <><Pictogram family={family} /><span className={styles.cardCopy}><strong>{family.label}</strong><small>{family.description}</small></span><Arrow /></>;
}

function CourseList({ family, onNavigate }: { family: TrainingMenuFamily; onNavigate: () => void }) {
  return <>
    <ul className={styles.courses}>
      {family.courses.map(course => {
        const content = <><span>{course.label}</span>{course.status && <TrainingStatusBadge status={course.status} />}<Arrow /></>;
        return <li key={course.href}>
          {course.href.startsWith('/#')
            ? <a href={course.href} onClick={onNavigate} className={styles.course}>{content}</a>
            : <Link href={course.href} onClick={onNavigate} className={styles.course}>{content}</Link>}
        </li>;
      })}
    </ul>
    <a href={family.href} onClick={onNavigate} className={styles.seeFamily}>Voir la rubrique sur l’accueil <Arrow /></a>
  </>;
}

type FamilyProps = { family: TrainingMenuFamily; onNavigate: () => void };

function PrimaryFamily({ family, onNavigate }: FamilyProps) {
  const href = family.icon === 'vtc' ? family.courses[0].href : family.href;
  return (
    <div className={styles.primaryFamily}>
      <a href={href} onClick={onNavigate} className={styles.primaryHeading}>
        <span className={styles.primaryIcon} aria-hidden="true"><FamilyIcon icon={family.icon} /></span>
        <strong>{family.label}</strong>
        <Arrow />
      </a>
      <p className={styles.primaryDescription}>
        {family.courses.map((course, index) => (
          <Fragment key={course.href}>
            {index > 0 && (index === family.courses.length - 1 ? ' et ' : ', ')}
            <Link href={course.href} onClick={onNavigate} aria-label={course.label}>{course.shortLabel ?? course.label}</Link>
          </Fragment>
        ))}.
      </p>
    </div>
  );
}

function AnnouncedFamily({ family, onNavigate }: FamilyProps) {
  const isDegree = family.icon !== 'titres-professionnels';
  return (
    <section data-family={family.icon} className={styles.announced}>
      <h2>
        <a href={family.href} onClick={onNavigate}>{family.label}{isDegree && <Arrow />}</a>
      </h2>
      <ul>
        {family.courses.map(course => (
          <li key={course.href}>
            <a href={course.href} onClick={onNavigate}>
              <span>{course.label}</span>
              {course.status && <TrainingStatusBadge status={course.status} />}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function TrainingFamilyMenu({ mobile = false, onNavigate }: { mobile?: boolean; onNavigate: () => void }) {
  const id = useId();
  const pathname = usePathname();
  const families = (mobile ? trainingNavigation : coreTrainingNavigation).map(family => ({
    ...family,
    courses: family.courses.filter(course => isTrainingLinkVisible(pathname, course.href)),
  }));

  if (mobile) return <div className={styles.mobileFamilies}>
    {families.map(family => <details key={family.href} name={id}>
      <summary className={styles.family}><FamilyCard family={family} /></summary>
      <div className={styles.mobileList}><CourseList family={family} onNavigate={onNavigate} /></div>
    </details>)}
  </div>;

  return (
    <div role="group" aria-label="Familles de formations" className={styles.overview}>
      <div className={styles.primary}>
        {families.map(family => <PrimaryFamily key={family.href} family={family} onNavigate={onNavigate} />)}
      </div>
      {announcedTrainingNavigation.map(family => <AnnouncedFamily key={family.href} family={family} onNavigate={onNavigate} />)}
    </div>
  );
}
