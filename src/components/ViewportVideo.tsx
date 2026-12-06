'use client';

import { useEffect, useRef, useState, type ComponentPropsWithoutRef, type RefObject } from 'react';
import { PlayWithSound } from './PlayWithSound';
import { courseFilmSound } from '@/lib/course-film-sound';

type Props = ComponentPropsWithoutRef<'video'> & {
  videoRef?: RefObject<HTMLVideoElement | null>;
  defer?: boolean;
  followPageSound?: boolean;
  onAutoplayBlockedChange?: (blocked: boolean) => void;
};

/** Play visible films with sound when allowed and respect the viewer's pause and mute controls. */
export function ViewportVideo({ videoRef, defer = false, followPageSound = false, onAutoplayBlockedChange, poster, children, ...props }: Props) {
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
    const preference = followPageSound ? courseFilmSound(element) : undefined;
    const page = followPageSound ? element.closest('[data-course-design]') : null;
    if (preference?.muted) element.muted = true;
    let visible = false;
    let manualPause = false;
    let waitingForSound = false;
    let pending = false;
    let stoppedByViewport = false;
    let disposed = false;

    function shouldPlay() {
      return !disposed && visible && !document.hidden && !manualPause && !element.ended;
    }

    function setWaiting(value: boolean) {
      waitingForSound = value;
      setBlocked(value);
      onAutoplayBlockedChange?.(value);
    }
    setWaiting(false);

    async function play() {
      if (pending) return;
      pending = true;
      try {
        await element.play();
      } catch (error) {
        if (error instanceof DOMException && error.name === 'NotAllowedError' && shouldPlay()) {
          element.autoplay = false;
          setWaiting(true);
        }
      } finally {
        pending = false;
      }
    }

    function sync() {
      if (disposed) return;
      if (!visible || document.hidden) {
        element.autoplay = false;
        if (!element.paused) {
          stoppedByViewport = true;
          element.pause();
        }
      } else if (shouldPlay() && element.paused && !waitingForSound) {
        void play();
      }
    }

    startWithSound.current = () => {
      if (document.hidden || disposed) return;
      if (preference) preference.muted = false;
      if (element.volume === 0) element.volume = 1;
      element.muted = false;
      manualPause = false;
      void play();
    };

    function retrySound(event: Event) {
      if (!waitingForSound || manualPause || document.hidden || !event.isTrusted) return;
      if (event.target instanceof Element && event.target.closest('video, [data-film-control]')) return;
      if (event instanceof KeyboardEvent && (event.repeat || !['Enter', ' '].includes(event.key))) return;
      if (!visible) setWaiting(false);
      else if (shouldPlay()) void play();
    }

    function onVolumeChange() {
      if (preference) preference.muted = element.muted || element.volume === 0;
    }

    function clearBlocked() { setWaiting(false); }

    function onPlaying() {
      setWaiting(false);
      element.autoplay = shouldPlay();
    }
    function onPause() {
      if (!stoppedByViewport && visible && !document.hidden && !element.ended && element.readyState > 0) {
        manualPause = true;
        element.autoplay = false;
      }
      stoppedByViewport = false;
    }
    function onPlay() {
      manualPause = false;
      if (!visible || document.hidden) sync();
      else if (page) element.dispatchEvent(new Event('course-film-playing', { bubbles: true }));
    }
    function pauseForOtherFilm(event: Event) {
      if (event.target === element || element.paused) return;
      stoppedByViewport = true;
      element.pause();
    }
    function measure() {
      const rect = element.getBoundingClientRect();
      visible = rect.height > 0 && rect.width > 0 && rect.bottom > 0 && rect.top < innerHeight && rect.right > 0 && rect.left < innerWidth;
      sync();
    }

    const observer = typeof IntersectionObserver === 'undefined' ? null : new IntersectionObserver(([entry]) => {
      if (!visible && entry.isIntersecting && preference) element.muted = preference.muted;
      visible = entry.isIntersecting;
      sync();
    }, { threshold: 0 });
    observer?.observe(element);
    page?.addEventListener('course-film-playing', pauseForOtherFilm);
    if (!observer) window.addEventListener('scroll', measure, { passive: true });
    element.addEventListener('playing', onPlaying);
    element.addEventListener('error', clearBlocked);
    element.addEventListener('pause', onPause);
    element.addEventListener('play', onPlay);
    element.addEventListener('loadstart', sync);
    element.addEventListener('canplay', sync);
    element.addEventListener('volumechange', onVolumeChange);
    document.addEventListener('click', retrySound);
    document.addEventListener('keydown', retrySound);
    document.addEventListener('visibilitychange', sync);
    window.addEventListener('pageshow', measure);
    measure();
    return () => {
      disposed = true;
      startWithSound.current = null;
      observer?.disconnect();
      page?.removeEventListener('course-film-playing', pauseForOtherFilm);
      window.removeEventListener('scroll', measure);
      window.removeEventListener('pageshow', measure);
      document.removeEventListener('visibilitychange', sync);
      document.removeEventListener('click', retrySound);
      document.removeEventListener('keydown', retrySound);
      element.removeEventListener('loadstart', sync);
      element.removeEventListener('volumechange', onVolumeChange);
      element.removeEventListener('canplay', sync);
      element.removeEventListener('playing', onPlaying);
      element.removeEventListener('error', clearBlocked);
      element.removeEventListener('pause', onPause);
      element.removeEventListener('play', onPlay);
      element.pause();
    };
  }, [ref, followPageSound, onAutoplayBlockedChange]);

  // Keep the sources in the initial markup. With preload="none", play() starts
  // the request on visibility without racing a second render or a later load().
  return <>
    <video {...props} poster={!defer || approaching ? poster : undefined} ref={ref} playsInline>{children}</video>
    {blocked && <PlayWithSound onClick={() => startWithSound.current?.()} />}
  </>;
}
