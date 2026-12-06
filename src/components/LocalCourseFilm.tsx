'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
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
  transcriptId: string;
  action?: { href: string; label: string };
  children: ReactNode;
};

const sessionAction = { href: '#dates-tarifs', label: 'Voir les prochaines sessions' };

export function LocalCourseFilm({ film, label, title, duration, assetVersion, transcriptId, action = sessionAction, children }: Props) {
  const asset = (filename: string) => `/videos/${film}/${filename}?v=${assetVersion}`;
  const wide = asset('paysage.mp4');
  const portrait = asset('portrait.mp4');
  const openLabel = `Ouvrir le film ${label} (MP4)`;
  const ref = useRef<HTMLVideoElement>(null);
  const [file, setFile] = useState(wide);
  const [muted, setMuted] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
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
    video.muted = !enable;
    if (enable && video.paused && video.played.length === 0) {
      void video.play().catch(() => { /* The native play control remains available. */ });
    }
  }

  return (
    <CourseFilmSection film={film} title={title} credit={`Intégrale Academy · ${label}`} duration={duration}
      actions={<>
        {!failed && (
          <button type="button" data-film-control="sound" className={styles.soundButton} aria-pressed={!muted} onClick={toggleSound}>
            {muted ? 'Activer le son' : 'Couper le son'}
          </button>
        )}
        <a href={action.href}>{action.label} <span aria-hidden="true">↓</span></a>
      </>}>
      <div className={`${styles.stage} ${styles.localStage}`}>
        <ViewportVideo defer videoRef={ref} controls loop tabIndex={failed ? -1 : 0} poster={asset(file === portrait ? 'portrait.webp' : 'paysage.webp')} preload="none" aria-label={title} aria-describedby={transcriptId}
          className={styles.localVideo} onError={() => setFailed(true)}
          onVolumeChange={event => setMuted(event.currentTarget.muted || event.currentTarget.volume === 0)}>
          <source media={mobile} src={portrait} type="video/mp4" />
          <source src={wide} type="video/mp4" />
          <a href={wide}>{openLabel}</a>
        </ViewportVideo>
        <noscript><a className={styles.poster} href={wide}>{openLabel}</a></noscript>
        {failed && (
          <a className={styles.poster} href={file} aria-label={openLabel}>
            <picture>
              <source media={mobile} srcSet={asset('portrait.webp')} />
              <img src={asset('paysage.webp')} width="1280" height="720" alt="" loading="lazy" decoding="async" />
            </picture>
            <span className={styles.play}><svg aria-hidden="true" width="18" height="18" viewBox="0 0 20 20" fill="currentColor"><path d="M5 3.5v13L16 10z" /></svg>
              Ouvrir le film (MP4)
            </span>
          </a>
        )}
        <p id={transcriptId} className="sr-only">{children}</p>
      </div>
    </CourseFilmSection>
  );
}
