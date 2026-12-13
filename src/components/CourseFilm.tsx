'use client';

import Image from 'next/image';
import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { loadYouTubePlayer, type YouTubePlayer } from '@/lib/youtube-player';
import { onFilmActivation, prefersMutedFilms, rememberFilmMute } from '@/lib/course-film-sound';
import { CourseFilmSection } from './CourseFilmSection';
import { LocalCourseFilm } from './LocalCourseFilm';
import { PlayWithSound } from './PlayWithSound';
import styles from './CourseFilm.module.css';
import reportage from './NeoReportage.module.css';

const videos = {
  aps: { id: 'E3Kni6Z5xvc', duration: '30 s', credit: 'Intégrale Academy · APS' },
  a3p: { id: 'huGhqeTQ2_c', duration: '32 s', credit: 'Intégrale Academy · A3P' },
  desp: { id: 'SOWfqWXRLuw', duration: '1 min 03', credit: 'Intégrale Academy · DESP' },
  alternance: { id: 'NuGVO7Gfzo4', duration: '1 min 04', credit: 'Intégrale Academy · CFA', poster: '/images/illustrations-2026/parcours-pratique.webp' },
  neo: { id: 'sGZbgi0unGY', duration: '1 min 14', credit: 'Néo · Sacrés Français' },
} as const;

type Props = { film: keyof typeof videos; title: string; titleAccent?: string; description?: string };
let activePlayer: YouTubePlayer | null = null;

function claimPlayer(player: YouTubePlayer) {
  if (activePlayer && activePlayer !== player && [1, 3].includes(activePlayer.getPlayerState())) activePlayer.pauseVideo();
  activePlayer = player;
}

function enableSound(player: YouTubePlayer) {
  if (player.getVolume() === 0) player.setVolume(70);
  player.unMute();
}

export function CourseFilm(props: Props) {
  const { film, title, description } = props;
  const [unavailable, setUnavailable] = useState<Props['film'] | null>(null);
  if (film === 'neo' || film === 'alternance' || unavailable === film) return <YouTubeCourseFilm {...props} />;

  const video = film === 'desp' ? '/videos/desp/initiale-ou-vae.mp4?v=2' : `/videos/${film}/presentation.mp4?v=1`;
  return <LocalCourseFilm film={film} label={film.toUpperCase()} title={title} duration={videos[film].duration}
    description={description} assetVersion={1}
    singleSource={{ video, poster: `/images/course-videos/${film}.webp` }}
    action={{ href: video, label: 'Ouvrir le film en grand', newTab: true }}
    onMediaError={() => setUnavailable(film)} />;
}

function YouTubeCourseFilm({ film, title, titleAccent, description }: Props) {
  const video = videos[film];
  const portrait = film === 'neo';
  const fullTitle = titleAccent ? `${title} ${titleAccent}` : title;
  const anchor = portrait ? 'reportage-neo' : 'presentation-video';
  const watchUrl = portrait ? `https://www.youtube.com/shorts/${video.id}` : `https://www.youtube.com/watch?v=${video.id}`;
  const stage = useRef<HTMLDivElement>(null);
  const mount = useRef<HTMLDivElement>(null);
  const startManually = useRef<(() => void) | null>(null);
  const changeSound = useRef<((enable: boolean) => void) | null>(null);
  const [display, setDisplay] = useState<'poster' | 'player' | 'unavailable'>('poster');
  const [sound, setSound] = useState<'off' | 'on' | null>(null);
  const [blocked, setBlocked] = useState(false);

  useEffect(() => {
    if (!mount.current || !stage.current) return;
    const host = mount.current;
    const screen = stage.current;
    let waitingForSound = false;
    let mutedByPolicy = false;
    let lastMuted: boolean | undefined;
    let requestedMute: boolean | undefined;
    let frame: HTMLIFrameElement | undefined;
    let player: YouTubePlayer | undefined;
    let ready = false;
    let disposed = false;
    let failed = false;
    let visibleRatio = 0;
    let manual = false;
    let resume = true;
    let pausedOffscreen = false;
    let playRequested = false;
    let needsPlayGesture = true;
    let volumeTimer: number | undefined;
    setDisplay('poster');
    setSound(null);
    setBlocked(false);

    function requireGesture(target: YouTubePlayer) {
      waitingForSound = true;
      needsPlayGesture = true;
      playRequested = false;
      setBlocked(true);
      setSound(null);
      if ([1, 3].includes(target.getPlayerState())) target.pauseVideo();
    }

    function setPlayerMute(target: YouTubePlayer, muted: boolean) {
      requestedMute = muted;
      if (muted) target.mute();
      else enableSound(target);
    }

    function updateSoundControl() {
      if (!player || !ready || disposed || failed) return;
      const muted = player.isMuted() || player.getVolume() === 0;
      if (player.getPlayerState() === 1) {
        if (requestedMute === undefined && lastMuted !== undefined && lastMuted !== muted) {
          // YouTube exposes its native volume controls through polling only.
          rememberFilmMute(muted);
          mutedByPolicy = false;
        }
        if (requestedMute === muted) requestedMute = undefined;
        lastMuted = muted;
        waitingForSound = false;
        setBlocked(false);
      }
      if (!waitingForSound) setSound(!needsPlayGesture && !muted ? 'on' : 'off');
    }

    function stopWatchingVolume() {
      window.clearInterval(volumeTimer);
      volumeTimer = undefined;
    }

    function requestPlayback(target: YouTubePlayer) {
      pausedOffscreen = false;
      playRequested = target.getPlayerState() !== 1;
      claimPlayer(target);
      target.playVideo();
    }

    function sync() {
      if (disposed || failed) return;
      if (document.hidden || (visibleRatio === 0 && !manual)) {
        stopWatchingVolume();
        if (frame && !ready) {
          frame.contentWindow?.postMessage(JSON.stringify({ event: 'command', func: 'pauseVideo', args: [] }), 'https://www.youtube-nocookie.com');
        }
        if (ready && player && (playRequested || [1, 3].includes(player.getPlayerState()))) {
          playRequested = false;
          pausedOffscreen = true;
          player.pauseVideo();
        }
        return;
      }
      if (ready && volumeTimer === undefined) {
        // YouTube's native volume controls do not emit a public volume-change event.
        updateSoundControl();
        volumeTimer = window.setInterval(updateSoundControl, 500);
      }
      if (waitingForSound || (!manual && (visibleRatio <= 0 || !resume))) return;
      if (!frame) {
        frame = document.createElement('iframe');
        const url = new URL(`https://www.youtube-nocookie.com/embed/${video.id}`);
        url.search = new URLSearchParams({
          autoplay: '1', mute: prefersMutedFilms() ? '1' : '0',
          enablejsapi: '1', origin: window.location.origin, playsinline: '1', controls: '1', rel: '0', hl: 'fr',
        }).toString();
        frame.title = fullTitle;
        frame.referrerPolicy = 'strict-origin-when-cross-origin';
        frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
        frame.allowFullscreen = true;
        frame.src = url.href;
        host.append(frame);
        setDisplay('player');
        loadYouTubePlayer().then(api => {
          if (disposed || !frame) return;
          player = new api.Player(frame, { events: {
            onReady: ({ target }) => {
              if (disposed) return;
              player = target;
              ready = true;
              setPlayerMute(target, prefersMutedFilms() || mutedByPolicy);
              sync();
            },
            onStateChange: ({ target, data }) => {
              if (disposed) return;
              if (data === 0 || data === 1 || data === 2) playRequested = false;
              if (data === 1 || data === 3) needsPlayGesture = false;
              updateSoundControl();
              if (waitingForSound) return;
              if (data === 1) {
                if (document.hidden || (visibleRatio === 0 && !manual)) {
                  pausedOffscreen = true;
                  target.pauseVideo();
                  return;
                }
                claimPlayer(target);
                screen.dispatchEvent(new Event('course-film-playing', { bubbles: true }));
                manual = false;
                pausedOffscreen = false;
                resume = true;
              } else if (data === 0 || (data === 2 && !pausedOffscreen)) {
                resume = false;
                if (!needsPlayGesture) waitingForSound = false;
              }
            },
            onAutoplayBlocked: ({ target }) => {
              if (disposed || failed || document.hidden || (visibleRatio === 0 && !manual)) return;
              if (!mutedByPolicy && !prefersMutedFilms()) {
                mutedByPolicy = true;
                setPlayerMute(target, true);
                requestPlayback(target);
                return;
              }
              requireGesture(target);
            },
            onError: () => {
              if (disposed) return;
              failed = true;
              stopWatchingVolume();
              setSound(null);
              if (activePlayer === player) activePlayer = null;
              setBlocked(false);
              setDisplay('unavailable');
            },
          } });
        }).catch(() => {
          // The native iframe still provides its own play, sound and fullscreen controls.
        });
      } else if (ready && player && !playRequested && ![1, 3].includes(player.getPlayerState())) {
        setPlayerMute(player, prefersMutedFilms() || mutedByPolicy);
        requestPlayback(player);
      }
    }

    changeSound.current = enable => {
      if (!player || !ready || failed) return;
      rememberFilmMute(!enable);
      waitingForSound = false;
      setBlocked(false);
      mutedByPolicy = false;
      if (enable) {
        manual = visibleRatio === 0 && player.getPlayerState() !== 1;
        resume = true;
        needsPlayGesture = false;
        setPlayerMute(player, false);
        setSound('on');
        requestPlayback(player);
      } else {
        setPlayerMute(player, true);
        setSound('off');
      }
    };
    startManually.current = () => { manual = true; resume = true; sync(); };
    const stopListeningForActivation = onFilmActivation(() => {
      if (prefersMutedFilms() || !ready || !player || failed) return;
      if (!mutedByPolicy && !waitingForSound && !(requestedMute === false && player.isMuted())) return;
      mutedByPolicy = false;
      waitingForSound = false;
      setBlocked(false);
      if (visibleRatio > 0 && resume) {
        setPlayerMute(player, false);
        requestPlayback(player);
      }
    });
    const observer = typeof IntersectionObserver === 'undefined' ? null : new IntersectionObserver(([entry]) => {
      visibleRatio = entry.isIntersecting ? Math.max(entry.intersectionRatio, Number.EPSILON) : 0;
      sync();
    }, { threshold: 0 });
    function measure() {
      const bounds = screen.getBoundingClientRect();
      visibleRatio = bounds.height > 0 && bounds.bottom > 0 && bounds.top < innerHeight ? 1 : 0;
      sync();
    }
    function pauseForOtherFilm(event: Event) {
      if (event.target === screen || !ready || !player || ![1, 3].includes(player.getPlayerState())) return;
      pausedOffscreen = true;
      player.pauseVideo();
    }
    observer?.observe(screen);
    if (!observer) {
      window.addEventListener('scroll', measure, { passive: true });
      measure();
    }
    document.addEventListener('visibilitychange', sync);
    document.addEventListener('course-film-playing', pauseForOtherFilm);
    return () => {
      disposed = true;
      startManually.current = null;
      changeSound.current = null;
      stopWatchingVolume();
      observer?.disconnect();
      window.removeEventListener('scroll', measure);
      document.removeEventListener('course-film-playing', pauseForOtherFilm);
      stopListeningForActivation();
      document.removeEventListener('visibilitychange', sync);
      if (activePlayer === player) activePlayer = null;
      player?.destroy();
      host.replaceChildren();
    };
  }, [video.id, fullTitle]);

  function playFromPoster(event: MouseEvent<HTMLAnchorElement>) {
    if (display === 'unavailable' || !startManually.current || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    startManually.current();
  }

  const playIcon = <svg aria-hidden="true" width="18" height="18" viewBox="0 0 20 20" fill="currentColor"><path d="M5 3.5v13L16 10z" /></svg>;
  const soundButton = !blocked && sound !== null && (
    <button type="button" data-film-control="sound" className={styles.soundButton} aria-pressed={sound === 'on'} onClick={() => changeSound.current?.(sound !== 'on')}>
      <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M11 5 6 9H3v6h3l5 4z" />
        {sound === 'on' ? <path d="M15 9a4 4 0 0 1 0 6m3-9a8 8 0 0 1 0 12" /> : <path d="m16 9 6 6m0-6-6 6" />}
      </svg>
      {sound === 'on' ? 'Couper le son' : 'Activer le son'}
    </button>
  );
  const soundHint = !blocked && sound === 'off' && <span className={styles.soundHint}>Vidéo sans son ? Vous pouvez l’activer ici.</span>;
  const playerStage = (
    <div ref={stage} className={portrait ? `${styles.stage} ${reportage.video}` : styles.stage}>
      {'poster' in video && (
        <div className={styles.poster} aria-hidden="true">
          <Image src={video.poster} alt="" fill sizes="(max-width: 760px) 94vw, (max-width: 1520px) 46vw, 680px" />
        </div>
      )}
      <div ref={mount} hidden={display !== 'player'} className={styles.player} />
      {display === 'player' && blocked && <PlayWithSound onClick={() => changeSound.current?.(true)} />}
      {display !== 'player' && (
        <a className={styles.poster} href={watchUrl} target="_blank" rel="noopener noreferrer" onClick={playFromPoster} aria-label={`Lire « ${fullTitle} »`}>
          {!portrait && !('poster' in video) && <Image src={`/images/course-videos/${film}.webp`} alt="" fill sizes="(max-width: 760px) 94vw, (max-width: 1520px) 46vw, 680px" />}
          <span className={styles.play}>{playIcon}{display === 'unavailable' ? 'Lire sur YouTube' : 'Lire la vidéo'}</span>
        </a>
      )}
    </div>
  );

  if (portrait) return (
    <section id={anchor} aria-labelledby={`${anchor}-titre`} className={reportage.band} data-film={film}>
      <div className={reportage.spread}>
        <header className={reportage.copy}>
          <p className={reportage.byline}>
            <strong>Reportage</strong>
            <span>{video.credit}</span>
            <span className={reportage.duration}>{video.duration}</span>
          </p>
          <h3 id={`${anchor}-titre`} className={reportage.headline}>{title}{titleAccent && <> <em>{titleAccent}</em></>}</h3>
          {description && <p className={reportage.description}>{description}</p>}
        </header>
        {playerStage}
        <div className={reportage.controls}>
          {soundButton}
          <a className={reportage.watch} href={watchUrl} target="_blank" rel="noopener noreferrer">
            Voir sur YouTube <span aria-hidden="true">↗︎</span>
          </a>
        </div>
      </div>
    </section>
  );

  return (
    <CourseFilmSection film={film} credit={video.credit} duration={video.duration} title={title} description={description}
      actions={<>
        {soundButton}
        {soundHint}
        <a href={watchUrl} target="_blank" rel="noopener noreferrer">Voir sur YouTube <span aria-hidden="true">↗︎</span></a>
      </>}>
      {playerStage}
    </CourseFilmSection>
  );
}
