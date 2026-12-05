'use client';

import Image from 'next/image';
import { useRef, useState, type ReactNode } from 'react';
import type { toPublicSession } from '@/lib/public-session-data';
import { planningSsiapCourse, ssiapPlanningCourses, type SsiapPlanningCourse } from '@/lib/planning-ssiap';
import { directorPlanningLocations, nextSessionForLocation, type DirectorLocationFilterKey } from '@/lib/session-location-filter';
import { PlanningIcon as Icon } from '@/components/PlanningIcon';
import { destinationArtwork } from '@/data/siteIllustrations';
import { DirectorLocationChoices } from './DirectorLocationChoices';
import { SsiapCourseChoices } from './SsiapCourseChoices';
import styles from './planning.module.css';

export type PlanningFormationKey = 'aps' | 'a3p' | 'director' | 'ssiap' | 'vtc' | 'sst' | 'bts' | 'bachelors' | 'masteres' | 'titres-professionnels' | 'parcoursalternance' | 'poei' | 'cpsp';
type PreviewSession = ReturnType<typeof toPublicSession>;
type PreviewFormation = {
  key: PlanningFormationKey;
  label: string;
  previewDetail?: string;
  image: string;
  sessions: PreviewSession[];
};

const mainFormations = new Set<PlanningFormationKey>(['aps', 'a3p', 'director', 'ssiap', 'vtc']);

function isMainPlanningFormation(formation: { key: PlanningFormationKey }) {
  return mainFormations.has(formation.key);
}

function OtherPlanningFormations({ formations, onChoose }: {
  formations: readonly { key: PlanningFormationKey; label: string }[];
  onChoose: (key: PlanningFormationKey) => void;
}) {
  return <details className={styles.otherFormations}>
    <summary>Autres formations</summary>
    <div>{formations.filter(formation => !isMainPlanningFormation(formation)).map(formation =>
      <a key={formation.key} href={`/planning?formation=${formation.key}&dates=toutes#sessions`}
        onClick={event => { if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return; event.preventDefault(); onChoose(formation.key); }}>
        {formation.label}
      </a>)}</div>
  </details>;
}

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={diagonal ? 'M6 18 18 6M6 6h12v12' : 'M5 12h14m-6-6 6 6-6 6'} /></svg>;
}

export function PlanningHero({ formations, initialFormation, initialSsiapCourse = null, initialDirectorLocation = null, onChoose, renderSession }: {
  formations: PreviewFormation[];
  initialFormation: PlanningFormationKey | 'all';
  initialSsiapCourse?: SsiapPlanningCourse | null;
  initialDirectorLocation?: DirectorLocationFilterKey | null;
  onChoose: (key: PlanningFormationKey | 'all', course: SsiapPlanningCourse | null, location: DirectorLocationFilterKey | null) => void;
  renderSession: (session: PreviewSession) => ReactNode;
}) {
  const [formationKey, setFormationKey] = useState(initialFormation);
  const [courseKey, setCourseKey] = useState(initialSsiapCourse);
  const [locationKey, setLocationKey] = useState(initialDirectorLocation);
  const heading = useRef<HTMLHeadingElement>(null);
  const formation = formations.find(item => item.key === formationKey);
  const needsLocation = formationKey === 'director' && !locationKey;
  const needsCourse = formationKey === 'ssiap' && !courseKey;
  const location = directorPlanningLocations.find(item => item.key === locationKey);
  const course = ssiapPlanningCourses.find(item => item.key === courseKey);
  const sessions = course ? formation?.sessions.filter(session => planningSsiapCourse(session) === course.key) : formation?.sessions;
  const nextSession = nextSessionForLocation(sessions ?? [], locationKey ?? 'all');

  function focusHeading() {
    window.requestAnimationFrame(() => heading.current?.focus({ preventScroll: true }));
  }

  function restartSelection() {
    setFormationKey('all');
    setCourseKey(null);
    setLocationKey(null);
    focusHeading();
  }

  function goBack() {
    if (courseKey) setCourseKey(null);
    else if (locationKey) setLocationKey(null);
    else setFormationKey('all');
    focusHeading();
  }

  let title = 'Quelle formation vous intéresse ?';
  if (needsLocation) title = 'Dans quel centre souhaitez-vous vous former ?';
  else if (needsCourse) title = 'Quel parcours SSIAP souhaitez-vous suivre ?';
  else if (formation) title = course?.label || [formation.key === 'director' ? 'Dirigeant' : formation.label, location?.label].filter(Boolean).join(' · ');

  const showSession = formation && !needsLocation && !needsCourse;
  const openDates = () => formation && onChoose(formation.key, courseKey, locationKey);

  const picker = (
    <section id="choisir-formation" aria-labelledby="prochaine-session" className={styles.preview} data-summary={showSession || undefined}>
      <div className={styles.previewHeading}>
        {showSession && <div className={styles.summaryArt} data-course={locationKey ? undefined : formation.key} aria-hidden="true">
          <Image src={locationKey ? destinationArtwork[locationKey].src : formation.image} alt="" fill sizes="(max-width: 600px) 42vw, 290px" />
        </div>}
        <div>
          <p className={styles.eyebrow}>La formation</p>
          <h2 id="prochaine-session" ref={heading} tabIndex={-1}>{title}</h2>
        </div>
        {formation && <form action="/planning#prochaine-session" method="get" onSubmit={event => { event.preventDefault(); goBack(); }}>
          {(courseKey || locationKey) && <input type="hidden" name="formation" value={formation.key} />}
          <button type="submit" className={styles.previewBack}>
            <span aria-hidden="true">←</span> {courseKey ? 'Changer de parcours' : locationKey ? 'Changer de centre' : 'Toutes les formations'}
          </button>
        </form>}
      </div>
      <div className={styles.previewPanel}>
        {!formation ? (<>
          <form className={styles.previewChoices} action="/planning#prochaine-session" method="get">
            {formations.filter(isMainPlanningFormation).map(item => <button key={item.key} type="submit" name="formation" value={item.key} onClick={event => { event.preventDefault(); setFormationKey(item.key); focusHeading(); }}>
              <span><Image src={item.image} alt="" width={600} height={400} style={{ objectPosition: item.key === 'director' ? 'right center' : undefined }} sizes="(min-width: 1200px) 18vw, (min-width: 600px) 210px, 45vw" priority /></span>
              <strong>{item.label}{item.previewDetail && <small>{item.previewDetail}</small>}</strong>
              <i><Arrow diagonal /></i>
            </button>)}
          </form>
          <OtherPlanningFormations formations={formations} onChoose={key => { setFormationKey(key); focusHeading(); }} />
        </>) : needsLocation ? (
          <form action="/planning#prochaine-session" method="get">
            <input type="hidden" name="formation" value="director" />
            <DirectorLocationChoices compact sessions={formation.sessions} onChoose={key => { setLocationKey(key); focusHeading(); }} />
          </form>
        ) : needsCourse ? (
          <form action="/planning#prochaine-session" method="get">
            <input type="hidden" name="formation" value="ssiap" />
            <SsiapCourseChoices compact sessions={formation.sessions} onChoose={key => { setCourseKey(key); focusHeading(); }} />
          </form>
        ) : (
          <form className={styles.previewSummary} action="/planning#sessions" method="get" onSubmit={event => { event.preventDefault(); openDates(); }}>
            <input type="hidden" name="formation" value={formation.key} />
            {courseKey && <input type="hidden" name="parcours" value={courseKey} />}
            {locationKey && <input type="hidden" name="lieu" value={locationKey} />}
            <input type="hidden" name="dates" value="toutes" />
            {nextSession ? renderSession(nextSession) : <p>Aucune date publiée pour ce parcours pour le moment.</p>}
            <button type="submit" className={styles.previewAction} aria-controls="sessions">
              {nextSession ? 'Afficher toutes les dates' : 'Me renseigner sur ce parcours'} <Arrow />
            </button>
          </form>
        )}
      </div>
    </section>
  );

  return (
    <section className={`${styles.hero} relative isolate overflow-hidden border-b border-academy-line/70 bg-[#f7f1e7] px-4 py-14 text-[#141820] sm:py-16 lg:py-20`} data-page-hero>
      <div className="absolute -right-40 -top-48 -z-10 h-[34rem] w-[34rem] rounded-full bg-academy-gold/20" />
      <div className="absolute -bottom-48 left-[38%] -z-10 h-[28rem] w-[28rem] rounded-full border border-academy-gold/20" />

      <div className={`page-container ${styles.heroLayout}`}>
        <div className={`reveal ${styles.heroIntro}`}>
          <span className="inline-flex items-center gap-2 rounded-full border border-[#d9b548] bg-white/60 px-4 py-2 text-[10px] font-black uppercase tracking-[.2em] text-[#8f6810]">
            <Icon name="calendar" className="h-4 w-4" />
            Planning des formations
          </span>
          <h1 className={`mt-6 font-black tracking-[-.045em] ${styles.heroTitle}`}>
            Consultez les dates,<br />{' '}
            <em className="text-[#b9820a]">trouvez votre formation</em>
          </h1>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a href="/planning#choisir-formation" onClick={restartSelection} className="inline-flex items-center justify-center gap-2 rounded-full bg-[#111b2a] px-6 py-4 text-sm font-black text-white transition hover:-translate-y-0.5">
              Choisir ma formation
              <Icon name="arrow" className="h-4 w-4 text-academy-gold" />
            </a>
            <form action="/planning#sessions" method="get" onSubmit={event => { event.preventDefault(); onChoose('all', null, null); }}>
              <button type="submit" name="dates" value="toutes" className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#cfc3ae] bg-white/70 px-6 py-4 text-sm font-black text-[#141820] transition hover:-translate-y-0.5 hover:border-academy-gold">
                Voir toutes les dates
                <Icon name="calendar" className="h-4 w-4 text-[#b9820a]" />
              </button>
            </form>
          </div>
        </div>

        {picker}
      </div>
    </section>
  );
}
