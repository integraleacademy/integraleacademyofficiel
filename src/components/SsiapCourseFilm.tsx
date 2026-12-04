'use client';

import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { CourseFilmSection } from './CourseFilmSection';
import styles from './CourseFilm.module.css';

function filmAsset(filename: string) {
  return `/videos/ssiap-1/${filename}?v=2`;
}

const wide = filmAsset('paysage.mp4');
const portrait = filmAsset('portrait.mp4');
const mobile = '(max-width: 760px)';
const title = 'Devenir agent de sécurité incendie';

export function SsiapCourseFilm() {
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
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const { connection } = navigator as Navigator & { connection?: { saveData?: boolean } };
    let ratio = 0;
    let observed = false;
    let firstPlay = true;
    let resume = false;
    let savedTime = 0;
    let continueAfterResize = false;

    const tryPlay = () => { void video.play().catch(() => { /* The poster or native controls allow a manual start. */ }); };
    function sync() {
      if (document.hidden || (observed && ratio === 0)) {
        if (!video.paused) {
          resume = true;
          video.pause();
        }
      } else if (ratio > .5 && (resume || (firstPlay && !motion.matches && !connection?.saveData))) {
        firstPlay = false;
        resume = false;
        tryPlay();
      }
    }
    function onPlay() {
      firstPlay = false;
      sync();
    }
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
      if (continueAfterResize && !document.hidden && ratio > 0) tryPlay();
      continueAfterResize = false;
    }

    setFile(viewport.matches ? portrait : wide);
    const observer = typeof IntersectionObserver === 'undefined' ? null : new IntersectionObserver(([entry]) => {
      ratio = entry.intersectionRatio;
      observed = true;
      sync();
    }, { threshold: [0, .51, 1] });
    observer?.observe(video);
    video.addEventListener('play', onPlay);
    video.addEventListener('loadedmetadata', onMetadata);
    viewport.addEventListener('change', onLayoutChange);
    document.addEventListener('visibilitychange', sync);
    return () => {
      observer?.disconnect();
      video.removeEventListener('play', onPlay);
      video.removeEventListener('loadedmetadata', onMetadata);
      viewport.removeEventListener('change', onLayoutChange);
      document.removeEventListener('visibilitychange', sync);
    };
  }, []);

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
    <CourseFilmSection film="ssiap-1" title={title} credit="Intégrale Academy · SSIAP 1" duration="30 s"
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
        <a href="#dates-tarifs">Voir les prochaines sessions <span aria-hidden="true">↓</span></a>
      </>}>
      <div className={styles.stage}>
        <video ref={ref} controls playsInline muted tabIndex={started && !failed ? 0 : -1} preload="none" aria-label={title} aria-describedby="ssiap-film-transcript"
          className={styles.localVideo} onPlaying={() => setStarted(true)} onError={() => setFailed(true)}
          onVolumeChange={event => setMuted(event.currentTarget.muted || event.currentTarget.volume === 0)}>
          <source media={mobile} src={portrait} type="video/mp4" />
          <source src={wide} type="video/mp4" />
          <a href={wide}>Ouvrir le film SSIAP 1 (MP4)</a>
        </video>
        {(!started || failed) && (
          <a className={styles.poster} href={file} onClick={playFromPoster} aria-label={failed ? 'Ouvrir le film SSIAP 1 (MP4)' : 'Lire « Devenir agent de sécurité incendie »'}>
            <picture>
              <source media={mobile} srcSet={filmAsset('portrait.webp')} />
              <img src={filmAsset('paysage.webp')} width="1280" height="720" alt="" loading="lazy" decoding="async" />
            </picture>
            <span className={styles.play}><svg aria-hidden="true" width="18" height="18" viewBox="0 0 20 20" fill="currentColor"><path d="M5 3.5v13L16 10z" /></svg>
              {failed ? 'Ouvrir le film (MP4)' : 'Lire la vidéo'}
            </span>
          </a>
        )}
        <p id="ssiap-film-transcript" className="sr-only">À Puget-sur-Argens, la formation SSIAP 1 prépare au métier d’agent de sécurité incendie.
          Vous vérifiez les issues de secours en ronde et localisez les alarmes au poste de sécurité. En exercice, vous intervenez sur un départ de feu.
          Vous apprenez à guider l’évacuation et à accueillir les secours. Contactez Intégrale Academy au 04 22 47 07 68.</p>
      </div>
    </CourseFilmSection>
  );
}
