import styles from './CourseFilm.module.css';

export function PlayWithSound({ onClick }: { onClick: () => void }) {
  return (
    <button className={styles.playWithSound} type="button" onClick={onClick} data-film-control="play">
      <svg aria-hidden="true" width="17" height="17" viewBox="0 0 20 20" fill="currentColor"><path d="M5 3.5v13L16 10z" /></svg>
      Lire avec le son
    </button>
  );
}
