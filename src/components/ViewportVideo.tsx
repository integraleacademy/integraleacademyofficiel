'use client';

import { useEffect, useRef, useState, type ComponentPropsWithoutRef, type RefObject } from 'react';
import { PlayWithSound } from './PlayWithSound';
import { onFilmActivation, playVisibleFilm, prefersMutedFilms, rememberFilmMute } from '@/lib/course-film-sound';

type Props = ComponentPropsWithoutRef<'video'> & {
  videoRef?: RefObject<HTMLVideoElement | null>;
  defer?: boolean;
  onAutoplayBlockedChange?: (blocked: boolean) => void;
};

/** Start each visible film with sound when permitted, preserving manual pauses and mutes. */
export function ViewportVideo({ videoRef, defer = false, onAutoplayBlockedChange, poster, children, ...props }: Props) {
  const localRef = useRef<HTMLVideoElement>(null);
  const ref = videoRef ?? localRef;
  const [approaching, setApproaching] = useState(false);
  const [blocked, setBlocked] = useState(false);
  const startWithSound = useRef<(() => void) | null>(null);

  useEffect(() => {
    const element = ref.current;
    if (!defer || !element) return;
    if (typeof IntersectionObserver === 'undefined') {
      setApproaching(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setApproaching(true);
        observer.disconnect();
      }
    }, { rootMargin: '220px 0px' });
    observer.observe(element);
    return () => observer.disconnect();
  }, [defer, ref]);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const element = video;
    let visible = false;
    let manualPause = false;
    let yieldedToOtherFilm = false;
    let waitingForInput = false;
    let mutedByPolicy = false;
    let expectedMute = element.muted || element.volume === 0;
    let pending = false;
    let attempt = 0;
    let measurementFrame = 0;
    let stoppedByViewport = false;
    let disposed = false;

    function shouldPlay() {
      return !disposed && visible && !document.hidden && !manualPause && !yieldedToOtherFilm && !element.ended;
    }

    function setWaiting(value: boolean) {
      waitingForInput = value;
      setBlocked(value);
      onAutoplayBlockedChange?.(value);
    }
    setWaiting(false);

    function setAutomaticMute(muted: boolean) {
      expectedMute = muted || element.volume === 0;
      if (element.muted !== muted) element.muted = muted;
    }

    async function play(fromGesture = false) {
      if (!shouldPlay() || (pending && !fromGesture)) return;
      const currentAttempt = ++attempt;
      pending = true;
      setAutomaticMute(prefersMutedFilms() || mutedByPolicy);
      try {
        await playVisibleFilm(element, () => currentAttempt === attempt && shouldPlay(), () => {
          mutedByPolicy = true;
          setAutomaticMute(true);
        });
      } catch (error) {
        if (currentAttempt === attempt && shouldPlay() && error instanceof DOMException && error.name === 'NotAllowedError') {
          element.autoplay = false;
          setWaiting(true);
        }
      } finally {
        if (currentAttempt === attempt) pending = false;
      }
    }

    function sync(entering = false) {
      if (disposed) return;
      element.autoplay = shouldPlay() && !waitingForInput;
      if (!visible || document.hidden) {
        if (!element.paused) {
          stoppedByViewport = true;
          element.pause();
        }
      } else if (shouldPlay() && !waitingForInput && (element.paused || entering)) {
        void play();
      }
    }

    function syncPlayback() { sync(); }

    startWithSound.current = () => {
      if (document.hidden || disposed) return;
      rememberFilmMute(false);
      if (element.volume === 0) element.volume = 1;
      mutedByPolicy = false;
      manualPause = false;
      yieldedToOtherFilm = false;
      setWaiting(false);
      void play(true);
    };

    const stopListeningForActivation = onFilmActivation(() => {
      if ((!mutedByPolicy && !waitingForInput) || prefersMutedFilms()) return;
      mutedByPolicy = false;
      setWaiting(false);
      if (shouldPlay()) void play(true);
    });

    function onVolumeChange() {
      const muted = element.muted || element.volume === 0;
      if (expectedMute === muted) return;
      expectedMute = muted;
      mutedByPolicy = false;
      rememberFilmMute(muted);
    }

    function clearBlocked() { setWaiting(false); }

    function onPlaying() {
      setWaiting(false);
      element.autoplay = shouldPlay();
    }
    function onPause() {
      const automatic = stoppedByViewport;
      stoppedByViewport = false;
      if (pending || !element.paused || !shouldPlay() || element.error || element.readyState === 0) return;
      // A late pause from the initial muted autoplay can arrive after the film has entered view.
      if (automatic || navigator.userActivation?.hasBeenActive === false) {
        sync();
      } else {
        manualPause = true;
        element.autoplay = false;
      }
    }
    function onPlay() {
      manualPause = false;
      yieldedToOtherFilm = false;
      if (!visible || document.hidden) sync();
      else element.dispatchEvent(new Event('course-film-playing', { bubbles: true }));
    }
    function pauseForOtherFilm(event: Event) {
      if (event.target === element || element.paused) return;
      yieldedToOtherFilm = true;
      stoppedByViewport = true;
      element.pause();
    }
    function measure() {
      const rect = element.getBoundingClientRect();
      const inView = rect.height > 0 && rect.width > 0 && rect.bottom > 0 && rect.top < innerHeight && rect.right > 0 && rect.left < innerWidth;
      const entering = inView && !visible;
      visible = inView;
      if (entering) {
        yieldedToOtherFilm = false;
        if (defer) setApproaching(true);
      }
      sync(entering);
    }

    function scheduleMeasurement() {
      if (measurementFrame) return;
      measurementFrame = window.requestAnimationFrame(() => {
        measurementFrame = 0;
        measure();
      });
    }

    const observer = typeof IntersectionObserver === 'undefined' ? null : new IntersectionObserver(measure, { threshold: 0 });
    observer?.observe(element);
    document.addEventListener('course-film-playing', pauseForOtherFilm);
    document.addEventListener('scroll', scheduleMeasurement, { passive: true, capture: true });
    window.addEventListener('resize', scheduleMeasurement);
    element.addEventListener('playing', onPlaying);
    element.addEventListener('error', clearBlocked);
    element.addEventListener('pause', onPause);
    element.addEventListener('play', onPlay);
    element.addEventListener('loadstart', syncPlayback);
    element.addEventListener('canplay', measure);
    element.addEventListener('volumechange', onVolumeChange);
    document.addEventListener('visibilitychange', measure);
    window.addEventListener('pageshow', measure);
    measure();
    return () => {
      disposed = true;
      stopListeningForActivation();
      startWithSound.current = null;
      observer?.disconnect();
      document.removeEventListener('course-film-playing', pauseForOtherFilm);
      document.removeEventListener('scroll', scheduleMeasurement, true);
      window.removeEventListener('resize', scheduleMeasurement);
      window.cancelAnimationFrame(measurementFrame);
      window.removeEventListener('pageshow', measure);
      document.removeEventListener('visibilitychange', measure);
      element.removeEventListener('loadstart', syncPlayback);
      element.removeEventListener('volumechange', onVolumeChange);
      element.removeEventListener('canplay', measure);
      element.removeEventListener('playing', onPlaying);
      element.removeEventListener('error', clearBlocked);
      element.removeEventListener('pause', onPause);
      element.removeEventListener('play', onPlay);
      element.pause();
    };
  }, [ref, defer, onAutoplayBlockedChange]);

  return <>
    <video {...props} poster={!defer || approaching ? poster : undefined} ref={ref} autoPlay muted playsInline>{children}</video>
    {blocked && <PlayWithSound onClick={() => startWithSound.current?.()} />}
  </>;
}
