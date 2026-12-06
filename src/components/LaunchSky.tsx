'use client';

import { useEffect, useRef } from 'react';
import styles from './LaunchWelcome.module.css';

// Each strand follows a different cubic curve. Where the curves cross, the ribbon twists.
function strand(t: number, fold: number, gold: boolean) {
  const u = 1 - t;
  const start = gold ? .42 + .24 * fold : .97 - .18 * fold;
  const controlOne = gold ? 1.26 - .16 * fold : .44 + .16 * fold;
  const controlTwo = gold ? .99 + .22 * fold : 1.16 - .22 * fold;
  const end = gold ? .60 - .16 * fold : .77 + .26 * fold;
  return u ** 3 * start + 3 * u ** 2 * t * controlOne + 3 * u * t ** 2 * controlTwo + t ** 3 * end;
}

function paintSky(canvas: HTMLCanvasElement, blue: HTMLCanvasElement, amber: HTMLCanvasElement, reduced: boolean) {
  const context = canvas.getContext('2d');
  const blueInk = blue.getContext('2d'), amberInk = amber.getContext('2d');
  if (!context || !blueInk || !amberInk) return;
  const { width, height } = canvas.getBoundingClientRect();
  if (!width || !height) return;
  const scale = Math.min(window.devicePixelRatio || 1, 1.5, Math.sqrt(2_400_000 / (width * height)));
  for (const layer of [context, blueInk, amberInk]) {
    layer.canvas.width = Math.round(width * scale);
    layer.canvas.height = Math.round(height * scale);
    layer.setTransform(scale, 0, 0, scale, 0, 0);
  }

  // A fixed seed keeps the same sky when the phone turns or the address bar moves.
  let seed = 1206;
  function random() {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  }
  const stars = Math.min(1150, Math.round(width * height / 1150));
  for (let i = 0; i < stars; i++) {
    const x = random() * width, y = random() * height;
    const radius = .32 + random() ** 3 * 1.05;
    context.globalAlpha = .14 + random() * .62;
    context.fillStyle = i % 4 === 0 ? '#ffd6a8' : '#cdd9f6';
    context.beginPath(); context.arc(x, y, radius, 0, Math.PI * 2); context.fill();
    if (i % 41 === 0) {
      context.globalAlpha = .52;
      context.beginPath();
      context.moveTo(x, y - 4.7); context.quadraticCurveTo(x + .45, y - .55, x + 3.2, y);
      context.quadraticCurveTo(x + .45, y + .55, x, y + 4.7);
      context.quadraticCurveTo(x - .45, y + .55, x - 3.2, y);
      context.quadraticCurveTo(x - .45, y - .55, x, y - 4.7);
      context.fill();
    }
  }
  for (const gold of [false, true]) {
    const context = gold ? amberInk : blueInk;
    const light = context.createLinearGradient(0, 0, width, height * .16);
    const tones = gold
      ? ['#d98d51', '#ffe4ac', '#b77648', '#694b45', '#d2a167', '#fff1be']
      : ['#a1bef1', '#617eae', '#5a567d', '#a98283', '#849ee3', '#5d8bbd'];
    tones.forEach((tone, index) => light.addColorStop(index / (tones.length - 1), tone));
    context.strokeStyle = light;
    const strands = gold ? 48 : 36;
    for (let row = 0; row < strands; row++) {
      const fold = row / (strands - 1) - .5;
      context.globalAlpha = (gold ? .2 : .1) + .28 * Math.cos(fold * 13) ** 6;
      context.lineWidth = row % 13 === 0 ? 1.15 : .55;
      context.beginPath();
      for (let col = 0; col <= 120; col++) {
        const t = col / 120, x = width * (t * 1.12 - .06), y = height * strand(t, fold, gold);
        if (col === 0) context.moveTo(x, y); else context.lineTo(x, y);
      }
      context.stroke();
    }
    context.fillStyle = gold ? '#ffe4b2' : '#bfd8ff';
    for (let i = 0; i < stars * (gold ? .95 : .45); i++) {
      const t = random(), fold = random() - .5;
      const dust = (random() - .5) * random() ** 2 * height * .14;
      const x = width * (t * 1.12 - .06), y = height * strand(t, fold, gold) + dust;
      const radius = .3 + random() ** 4 * 1.2;
      context.globalAlpha = .12 + .7 * random();
      context.beginPath(); context.arc(x, y, radius, 0, Math.PI * 2); context.fill();
    }
  }
  // Leave two fully opened bouquets in the still version of the invitation.
  if (reduced) {
    for (const [cx, cy, size] of [[.14, .26, .15], [.85, .19, .12]]) {
      const radius = size * Math.min(width, height);
      for (let i = 0; i < 80; i++) {
        const angle = i * 2.4, length = radius * (.37 + .63 * random());
        const dx = Math.cos(angle) * length, dy = Math.sin(angle) * length;
        const x = cx * width, y = cy * height;
        context.globalAlpha = .23 + random() * .55;
        context.strokeStyle = cx < .5 ? '#ffd799' : '#bddcff';
        context.lineWidth = .55 + random();
        context.beginPath(); context.moveTo(x + dx * .35, y + dy * .35);
        context.quadraticCurveTo(x + dx * .8, y + dy * .8, x + dx, y + dy + length * .09);
        context.stroke();
      }
    }
  }
  context.globalAlpha = 1;
}

export function LaunchSky() {
  const ref = useRef<HTMLCanvasElement>(null);
  const blue = useRef<HTMLCanvasElement>(null);
  const amber = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current, cool = blue.current, warm = amber.current;
    if (!canvas || !cool || !warm) return;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const paint = () => paintSky(canvas, cool, warm, motion.matches);
    paint();
    const observer = new ResizeObserver(paint);
    observer.observe(canvas);
    motion.addEventListener('change', paint);
    return () => { observer.disconnect(); motion.removeEventListener('change', paint); };
  }, []);
  return <>
    <canvas ref={ref} className={styles.skyArt} aria-hidden="true" />
    <canvas ref={blue} className={styles.blueRibbon} aria-hidden="true" />
    <canvas ref={amber} className={styles.goldRibbon} aria-hidden="true" />
  </>;
}
