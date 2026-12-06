'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { rememberFilmMute } from '@/lib/course-film-sound';
import { ViewportVideo } from './ViewportVideo';
import { CourseFilmSection } from './CourseFilmSection';
import styles from './CourseFilm.module.css';

const mobile = '(max-width: 760px)';

type Props = {
  film: string;
  label: string;
  title: string;
  duration: string;
  assetVersion: number;
  transcriptId?: string;
  action?: { href: string; label: string; newTab?: boolean };
  description?: string;
  singleSource?: { video: string; poster: string };
  onMediaError?: () => void;
  children?: ReactNode;
};

const sessionAction: NonNullable<Props['action']> = { href: '#dates-tarifs', label: 'Voir les prochaines sessions' };

export function LocalCourseFilm({ film, label, title, duration, assetVersion, transcriptId, action = sessionAction, description, singleSource, onMediaError, children }: Props) {
  const asset = (filename: string) => `/videos/${film}/${filename}?v=${assetVersion}`;
  const wide = singleSource?.video ?? asset('paysage.mp4');
  const portrait = singleSource?.video ?? asset('portrait.mp4');
  const widePoster = singleSource?.poster ?? asset('paysage.webp');
  const portraitPoster = singleSource?.poster ?? asset('portrait.webp');
  const openLabel = `Ouvrir le film ${label} (MP4)`;
  const ref = useRef<HTMLVideoElement>(null);
  const [file, setFile] = useState(wide);
  const [muted, setMuted] = useState(true);
  const [failed, setFailed] = useState(false);
  const [blocked, setBlocked] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (wide === portrait) {
      setFile(wide);
      setFailed(false);
      return;
    }
    const video = element;
    const viewport = window.matchMedia(mobile);
    let savedTime = 0;
    let continueAfterResize = false;

    function onLayoutChange() {
      setFile(viewport.matches ? portrait : wide);
      setFailed(false);
      // Re-select the matching MP4 when the phone rotates, retaining the current shot.
      if (video.readyState >= HTMLMediaElement.HAVE_METADATA) {
        savedTime = video.currentTime;
        continueAfterResize = !video.paused;
        video.preload = 'metadata';
      }
      video.load();
    }
    function onMetadata() {
      if (savedTime > 0) video.currentTime = Math.min(savedTime, video.duration);
      savedTime = 0;
      if (continueAfterResize && !document.hidden && video.autoplay) void video.play().catch(() => {});
      continueAfterResize = false;
    }

    setFile(viewport.matches ? portrait : wide);
    video.addEventListener('loadedmetadata', onMetadata);
    viewport.addEventListener('change', onLayoutChange);
    return () => {
      video.removeEventListener('loadedmetadata', onMetadata);
      viewport.removeEventListener('change', onLayoutChange);
    };
  }, [wide, portrait]);

  function toggleSound() {
    const video = ref.current;
    if (!video) return;
    const enable = video.muted || video.volume === 0;
    if (enable && video.volume === 0) video.volume = 1;
    rememberFilmMute(!enable);
    video.muted = !enable;
    if (enable && video.paused && video.played.length === 0) {
      void video.play().catch(() => { /* The native play control remains available. */ });
    }
  }

  return (
    <CourseFilmSection film={film} title={title} description={description} credit={`Intégrale Academy · ${label}`} duration={duration}
      actions={<>
        {!failed && !blocked && (
          <button type="button" data-film-control="sound" className={styles.soundButton} aria-pressed={!muted} onClick={toggleSound}>
            {muted ? 'Activer le son' : 'Couper le son'}
          </button>
        )}
        <a href={action.href} target={action.newTab ? '_blank' : undefined} rel={action.newTab ? 'noopener noreferrer' : undefined}>{action.label} <span aria-hidden="true">{action.newTab ? '↗' : '↓'}</span></a>
      </>}>
      <div className={singleSource ? styles.stage : `${styles.stage} ${styles.localStage}`}>
        <ViewportVideo defer onAutoplayBlockedChange={setBlocked} videoRef={ref} src={singleSource?.video} controls loop={!singleSource} tabIndex={failed ? -1 : 0} poster={file === portrait ? portraitPoster : widePoster} preload="none" aria-label={title} aria-describedby={transcriptId}
          className={styles.localVideo} onError={() => { setFailed(true); onMediaError?.(); }}
          onVolumeChange={event => setMuted(event.currentTarget.muted || event.currentTarget.volume === 0)}>
          {!singleSource && <source media={mobile} src={portrait} type="video/mp4" />}
          {!singleSource && <source src={wide} type="video/mp4" />}
          <a href={wide}>{openLabel}</a>
        </ViewportVideo>
        <noscript><a className={styles.poster} href={wide}>{openLabel}</a></noscript>
        {failed && (
          <a className={styles.poster} href={file} aria-label={openLabel}>
            <picture>
              {!singleSource && <source media={mobile} srcSet={portraitPoster} />}
              <img src={widePoster} width="1280" height="720" alt="" loading="lazy" decoding="async" />
            </picture>
            <span className={styles.play}><svg aria-hidden="true" width="18" height="18" viewBox="0 0 20 20" fill="currentColor"><path d="M5 3.5v13L16 10z" /></svg>
              Ouvrir le film (MP4)
            </span>
          </a>
        )}
        {children && <p id={transcriptId} className="sr-only">{children}</p>}
      </div>
    </CourseFilmSection>
  );
}
