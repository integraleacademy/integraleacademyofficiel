'use client';

import { useEffect, useRef, type CSSProperties, type RefObject } from 'react';
import { birdContours, birdCrop } from './launch-bird';
import styles from './LaunchWelcome.module.css';

const drawMs = 1350;
const holdMs = 1200;
const glideMs = 1600;
const dockMs = 240;
const takeoffMs = drawMs + holdMs;
const arrivalMs = takeoffMs + glideMs;

// Share the bird's cues with the title reveal and the logo crossfade.
export const flightTimingStyle = {
  '--bird-takeoff': `${takeoffMs}ms`,
  '--bird-glide': `${glideMs}ms`,
  '--bird-landing': `${arrivalMs}ms`,
  '--bird-dock': `${dockMs}ms`,
} as CSSProperties;

export function LandingCover() {
  const { x, y, width, imageWidth, imageHeight } = birdCrop;
  return <svg className={styles.landingCover} viewBox={`0 0 ${imageWidth} ${imageHeight}`} aria-hidden="true">
    <g transform={`translate(${x} ${y}) scale(${width / 100})`} fill="#272725" stroke="#272725" strokeWidth=".55">
      {birdContours.map(path => <path key={path} d={path} />)}
    </g>
  </svg>;
}

type FlightProps = {
  brand: RefObject<HTMLDivElement | null>;
  word: RefObject<HTMLSpanElement | null>;
  openedAt: RefObject<number>;
};

const clamp = (n: number) => Math.max(0, Math.min(1, n));

export function LaunchFlight({ brand, word, openedAt }: FlightProps) {
  const stage = useRef<SVGSVGElement>(null);
  const bird = useRef<SVGGElement>(null);
  const light = useRef<SVGGElement>(null);
  const trail = useRef<SVGPathElement>(null);
  const dust = useRef<SVGGElement>(null);

  useEffect(() => {
    const svg = stage.current, figure = bird.current, nib = light.current, route = trail.current;
    const mark = brand.current, title = word.current, motes = dust.current?.querySelectorAll('circle');
    if (!svg || !figure || !nib || !route || !mark || !title || !motes) return;
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (preference.matches) return;
    const outline = Array.from(figure.querySelectorAll('path'));
    const landing = mark.querySelector('svg')?.getAnimations()[0];
    const lengths = outline.map(path => path.getTotalLength());
    const total = lengths.reduce((sum, length) => sum + length, 0);
    const { x, y, width: cropWidth, height: cropHeight, imageWidth, imageHeight } = birdCrop;
    let startSize = 1, endSize = 1, distance = 0, frame = 0;

    function measure() {
      if (!svg || !title || !mark || !route) return;
      const bounds = svg.getBoundingClientRect(), logo = mark.getBoundingClientRect(), text = title.getBoundingClientRect();
      if (!bounds.width || !bounds.height) return;
      const sx = text.left - bounds.left + text.width / 2, sy = text.top - bounds.top + text.height * .45;
      const ex = logo.left - bounds.left + logo.width * (x + cropWidth / 2) / imageWidth;
      const ey = logo.top - bounds.top + logo.height * (y + cropHeight / 2) / imageHeight;
      startSize = Math.min(190, bounds.width * .32, bounds.height * .265) / 100;
      endSize = logo.width * cropWidth / imageWidth / 100;
      svg.setAttribute('viewBox', `0 0 ${bounds.width} ${bounds.height}`);
      route.setAttribute('d', `M${sx} ${sy} C${sx + bounds.width * .23} ${sy - bounds.height * .16}, ${ex + bounds.width * .30} ${ey - bounds.height * .012}, ${ex} ${ey}`);
      distance = route.getTotalLength();
    }

    function draw(now: number) {
      if (!svg || !figure || !route || !nib || !motes) return;
      const start = typeof landing?.startTime === 'number' ? landing.startTime : openedAt.current;
      const ms = Math.max(0, now - start);
      if (ms > arrivalMs + dockMs || preference.matches || document.hidden) { svg.style.opacity = '0'; return; }
      const trace = clamp(ms / drawMs);
      const traced = trace * total;
      let consumed = 0;
      for (let i = 0; i < outline.length; i++) {
        const part = clamp((traced - consumed) / lengths[i]);
        outline[i].style.strokeDashoffset = String(1 - part);
        if (part > 0 && part < 1) {
          const tip = outline[i].getPointAtLength(lengths[i] * part);
          nib.setAttribute('transform', `translate(${tip.x} ${tip.y})`);
        }
        consumed += lengths[i];
      }
      const t = clamp((ms - takeoffMs) / glideMs);
      const flight = t * t * (3 - 2 * t);
      const pos = route.getPointAtLength(distance * flight);
      const size = startSize + (endSize - startSize) * flight;
      figure.setAttribute('transform', `translate(${pos.x} ${pos.y}) rotate(${-23 * Math.sin(Math.PI * flight)}) scale(${size}) translate(-50 -${50 * cropHeight / cropWidth})`);
      figure.setAttribute('fill-opacity', String(clamp((trace - .55) / .4)));
      nib.style.opacity = String(clamp(ms / 85) * (1 - clamp((ms - (drawMs - 65)) / 140)));
      const tail = Math.min(flight, .19 * Math.sin(Math.PI * t));
      route.style.strokeDasharray = `${tail} 1`;
      route.style.strokeDashoffset = String(tail - flight);
      route.style.opacity = String(clamp(tail * 12));
      motes.forEach((star, i) => {
        const p = route.getPointAtLength(Math.max(0, flight - tail * (i + 1) / motes.length) * distance);
        const scatter = Math.sin(i * 5 + t * 9) * (i + 1) * .75;
        star.setAttribute('cx', String(p.x + scatter));
        star.setAttribute('cy', String(p.y + Math.cos(i * 3) * scatter));
      });
      if (dust.current) dust.current.style.opacity = String(clamp(tail * 7));
      svg.style.opacity = String(1 - clamp((ms - arrivalMs) / dockMs));
      frame = requestAnimationFrame(draw);
    }
    function resume() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(draw);
    }
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(svg); observer.observe(mark); observer.observe(title);
    resume();
    preference.addEventListener('change', resume);
    document.addEventListener('visibilitychange', resume);
    return () => {
      cancelAnimationFrame(frame); observer.disconnect();
      preference.removeEventListener('change', resume);
      document.removeEventListener('visibilitychange', resume);
    };
  }, [brand, word, openedAt]);

  return <svg ref={stage} className={styles.flight} aria-hidden="true" focusable="false">
    <defs>
      <linearGradient id="ia-flight-gold" x2=".8" y2="1" gradientUnits="objectBoundingBox">
        <stop stopColor="#fff8d9" /><stop offset=".48" stopColor="#ffde9a" /><stop offset="1" stopColor="#d5924a" />
      </linearGradient>
      <radialGradient id="ia-flight-light"><stop stopColor="#fff7d6" /><stop offset=".23" stopColor="#ffd780" stopOpacity=".94" /><stop offset="1" stopColor="#ffaa48" stopOpacity="0" /></radialGradient>
    </defs>
    <path ref={trail} pathLength="1" fill="none" stroke="#ffdfa1" strokeWidth="1.25" strokeLinecap="round" opacity="0" />
    <g ref={dust} fill="#ffdc9b" opacity="0">{Array.from({ length: 10 }, (_, i) => <circle key={i} r={i % 3 === 0 ? 1.75 : .8} />)}</g>
    <g ref={bird} fill="url(#ia-flight-gold)" fillOpacity="0">
      {birdContours.map(path => <path key={path} d={path} pathLength="1" stroke="#ffe0a2" strokeWidth="1.15" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="1" strokeDashoffset="1" />)}
      <g ref={light} opacity="0" fillOpacity="1"><circle r="8" fill="url(#ia-flight-light)" /><circle r="1.35" fill="#fffbea" /></g>
    </g>
  </svg>;
}
