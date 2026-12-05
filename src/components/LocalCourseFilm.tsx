'use client';

import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from 'react';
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
  const [started, setStarted] = useState(false);
  const [muted, setMuted] = useState(true);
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

  function playFromPoster(event: MouseEvent<HTMLAnchorElement>) {
    const video = ref.current;
    if (!video || failed || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    video.muted = false;
    video.focus({ preventScroll: true });
    void video.play().catch(error => {
      if (error.name !== 'AbortError') setFailed(true);
    });
  }

  return (
    <CourseFilmSection film={film} title={title} credit={`Intégrale Academy · ${label}`} duration={duration}
      actions={<>
        {started && !failed && (
          <button type="button" className={styles.soundButton} aria-pressed={!muted} onClick={() => {
            const video = ref.current;
            if (video) {
              if (video.volume === 0) video.volume = 1;
              video.muted = !muted;
            }
          }}>{muted ? 'Activer le son' : 'Couper le son'}</button>
        )}
        <a href={action.href}>{action.label} <span aria-hidden="true">↓</span></a>
      </>}>
      <div className={`${styles.stage} ${styles.localStage}`}>
        <ViewportVideo videoRef={ref} controls loop tabIndex={started && !failed ? 0 : -1} preload="none" aria-label={title} aria-describedby={transcriptId}
          className={styles.localVideo} onPlaying={() => setStarted(true)} onError={() => setFailed(true)}
          onVolumeChange={event => setMuted(event.currentTarget.muted || event.currentTarget.volume === 0)}>
          <source media={mobile} src={portrait} type="video/mp4" />
          <source src={wide} type="video/mp4" />
          <a href={wide}>{openLabel}</a>
        </ViewportVideo>
        {(!started || failed) && (
          <a className={styles.poster} href={file} onClick={playFromPoster} aria-label={failed ? openLabel : `Lire « ${title} »`}>
            <picture>
              <source media={mobile} srcSet={asset('portrait.webp')} />
              <img src={asset('paysage.webp')} width="1280" height="720" alt="" loading="lazy" decoding="async" />
            </picture>
            <span className={styles.play}><svg aria-hidden="true" width="18" height="18" viewBox="0 0 20 20" fill="currentColor"><path d="M5 3.5v13L16 10z" /></svg>
              {failed ? 'Ouvrir le film (MP4)' : 'Lire la vidéo'}
            </span>
          </a>
        )}
        <p id={transcriptId} className="sr-only">{children}</p>
      </div>
    </CourseFilmSection>
  );
}
