import { formatVtcExamDate, vtcAppointmentHref, vtcRegistrationHref } from '@/data/vtc';
import { formatSessionDate, formatSessionNumericDate } from '@/lib/public-sessions';
import styles from './vtc.module.css';

type ExamDates = {
  sessionId: string;
  deadline: string | Date;
  theory?: string | Date | null;
  practical?: string | Date | null;
  full: boolean;
};

function ExamCard({ dates, next }: { dates: ExamDates; next?: boolean }) {
  const theory = dates.theory ? formatSessionDate(dates.theory) : 'Date à confirmer';
  const action = dates.full ? 'Liste d’attente' : 'Choisir cet examen';
  return <article className={styles.examDate} data-next-session={next || undefined}>
    <p className={styles.label}>{next ? 'Prochain examen théorique' : 'Examen théorique'}</p>
    <h3>{theory}</h3>
    <dl>
      <div><dt>Inscription avant le</dt><dd>{formatSessionNumericDate(dates.deadline)} à 12 h</dd></div>
      <div><dt>Examen pratique</dt><dd>{formatVtcExamDate(dates.practical)}</dd></div>
    </dl>
    <a className={styles.examAction} href={vtcRegistrationHref(dates.sessionId)}
      aria-label={action + ' · ' + theory}>{action} <span aria-hidden="true">→</span></a>
  </article>;
}

export function VtcExamCalendar({ dates }: { dates: readonly ExamDates[] }) {
  if (!dates.length) return <div className={styles.examDate}>
    <h3>Prochaines dates à confirmer</h3>
    <a className={styles.textLink} href={vtcAppointmentHref}>Demander les dates à Cassandre</a>
  </div>;
  return <>
    <div className={styles.dateGrid}>{dates.slice(0, 2).map((date, index) =>
      <ExamCard key={date.sessionId} dates={date} next={index === 0} />)}</div>
    {dates.length > 2 && <details className={styles.moreDates}>
      <summary aria-controls="autres-examens-vtc"><span>Afficher toutes les dates</span><span>Masquer les dates supplémentaires</span></summary>
      <div id="autres-examens-vtc" data-additional-sessions className={styles.dateGrid}>{dates.slice(2).map(date =>
        <ExamCard key={date.sessionId} dates={date} />)}</div>
    </details>}
  </>;
}
