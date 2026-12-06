import type { ReactNode } from 'react';
import styles from './CourseFilm.module.css';

type Props = {
  film: string;
  credit: string;
  duration: string;
  title: string;
  description?: string;
  actions: ReactNode;
  children: ReactNode;
};

export function CourseFilmSection({ film, credit, duration, title, description, actions, children }: Props) {
  return (
    <section id="presentation-video" data-film={film} aria-labelledby="presentation-video-titre" className={styles.section}>
      <div className={styles.layout} data-course-content>
        {children}
        <header className={styles.heading}>
          <p className={styles.credit}>{credit}<span>{duration}</span></p>
          <h2 id="presentation-video-titre" className={styles.title}>{title}</h2>
          <div className={styles.summary}>
            {description && <p>{description}</p>}
            <div className={styles.actions}>{actions}</div>
          </div>
        </header>
      </div>
    </section>
  );
}
