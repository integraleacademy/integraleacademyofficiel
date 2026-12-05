'use client';

import { useEffect, useRef, useState, type ComponentPropsWithoutRef, type RefObject } from 'react';

type Props = ComponentPropsWithoutRef<'video'> & { videoRef?: RefObject<HTMLVideoElement | null>; defer?: boolean };

/** Start a visible film muted. Leaving the page pauses it without losing a viewer's manual pause. */
export function ViewportVideo({ videoRef, defer = false, poster, children, ...props }: Props) {
  const localRef = useRef<HTMLVideoElement>(null);
  const ref = videoRef ?? localRef;
  const [approaching, setApproaching] = useState(false);
  const attachMedia = !defer || approaching;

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
    if (defer && approaching) ref.current?.load();
  }, [defer, approaching, ref]);


  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const element = video;
    let visible = false;
    let manualPause = false;
    let pending = false;
    let stoppedByViewport = false;
    let disposed = false;

    function sync() {
      if (disposed) return;
      if (!visible || document.hidden) {
        element.autoplay = false;
        if (!element.paused) {
          stoppedByViewport = true;
          element.pause();
        }
        return;
      }
      if (manualPause || element.ended || pending) return;
      element.autoplay = true;
      if (element.paused) {
        pending = true;
        void element.play().catch(() => {
          // A restrictive browser can still be started using the native controls.
        }).finally(() => { pending = false; });
      }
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
    }
    function measure() {
      const rect = element.getBoundingClientRect();
      visible = rect.height > 0 && rect.width > 0 && rect.bottom > 0 && rect.top < innerHeight && rect.right > 0 && rect.left < innerWidth;
      sync();
    }

    element.defaultMuted = true;
    element.muted = true;
    const observer = typeof IntersectionObserver === 'undefined' ? null : new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    }, { threshold: 0 });
    observer?.observe(element);
    if (!observer) window.addEventListener('scroll', measure, { passive: true });
    element.addEventListener('pause', onPause);
    element.addEventListener('play', onPlay);
    element.addEventListener('canplay', sync);
    document.addEventListener('visibilitychange', sync);
    window.addEventListener('pageshow', measure);
    measure();
    return () => {
      disposed = true;
      observer?.disconnect();
      window.removeEventListener('scroll', measure);
      window.removeEventListener('pageshow', measure);
      document.removeEventListener('visibilitychange', sync);
      element.removeEventListener('canplay', sync);
      element.removeEventListener('pause', onPause);
      element.removeEventListener('play', onPlay);
      element.pause();
    };
  }, [ref]);

  return <video {...props} poster={attachMedia ? poster : undefined} ref={ref} autoPlay muted playsInline>{attachMedia ? children : null}</video>;
}
