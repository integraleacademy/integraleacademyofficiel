import { connection } from 'next/server';
import { loadPlanningSessions } from '@/lib/planning-sessions';
import { sessionCalendar } from '@/lib/session-calendar';
import { PlanningIcon } from './PlanningIcon';
import styles from './BtsMosApsSessions.module.css';

// Sessions sélectionnées pour les futurs BTS MOS de la rentrée 2027.
// Les dates et les périodes restent celles des calendriers PDF publics.
const mosSessionIds = new Set(['cmtofltd4000qr9292ku29hox', 'cmtofltd6000sr929836x2pjg']);
const frenchDate = new Intl.DateTimeFormat('fr-FR', {
  day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC',
});

function day(key: string) {
  return frenchDate.format(new Date(key)).replace(/^1 /, '1er ');
}

function period(start: string, end: string) {
  if (start === end) return day(start);
  const first = day(start);
  const from = start.slice(0, 7) === end.slice(0, 7) ? first.split(' ')[0]
    : start.slice(0, 4) === end.slice(0, 4) ? first.replace(/ \d{4}$/, '') : first;
  return `Du ${from} au ${day(end)}`;
}

export async function BtsMosApsSessions({ contactHref }: { contactHref: string }) {
  // Ne pas figer le planning lors de la génération des autres fiches BTS.
  await connection();
  const sessions = await loadPlanningSessions({ includeBts: false }).catch(() => {
    console.error('[BTS MOS] Planning APS indisponible');
    return [];
  });
  const dates = sessions
    .filter(session => session.training?.slug === 'aps' && mosSessionIds.has(session.id))
    .map(session => ({ id: session.id, full: session.status === 'FULL', ...sessionCalendar(session) }))
    .filter(calendar => calendar.course === 'aps' && calendar.start && calendar.end)
    .sort((a, b) => a.start.localeCompare(b.start));

  return <section className={styles.sessions} aria-labelledby="titre-aps-mos">
    <h4 id="titre-aps-mos">Sessions APS réservées aux futurs étudiants du BTS MOS</h4>
    {!dates.length && <p><a href={contactHref}>Contactez Aurélie</a> pour connaître les prochaines dates de formation APS.</p>}
    <div className={styles.grid}>
      {dates.map(calendar => <article key={calendar.id} className={styles.card}>
        <h5><PlanningIcon name="calendar" />{period(calendar.start, calendar.end)}</h5>
        {calendar.full && <strong>Session complète</strong>}
        <dl>
          {calendar.kickoff && <div>
            <dt>Réunion de démarrage au centre de formation</dt>
            <dd>{day(calendar.kickoff.date)} · {calendar.location}</dd>
          </div>}
          {calendar.phases.map(phase => <div key={phase.kind + phase.start}>
            <dt>{phase.label}</dt>
            <dd>{period(phase.start, phase.end)}</dd>
          </div>)}
        </dl>
        <a href={`/api/calendriers/${encodeURIComponent(calendar.id)}`} target="_blank" rel="noopener noreferrer"
          aria-label={`Calendrier APS du ${day(calendar.start)} (PDF, nouvel onglet)`}>
          Voir le calendrier (PDF) <PlanningIcon name="arrow" />
        </a>
      </article>)}
    </div>
    {dates.some(calendar => calendar.end >= '2027-09-01') && <p>
      Si votre formation APS se termine après la rentrée de septembre,{' '}
      <a href={contactHref}>vérifiez avec Aurélie</a> quand vous pourrez rejoindre le BTS après l’obtention de votre carte professionnelle.
    </p>}
  </section>;
}
