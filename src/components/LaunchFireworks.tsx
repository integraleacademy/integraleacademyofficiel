'use client';

import { useEffect, useRef, type RefObject } from 'react';

const palette = ['#ffc571', '#a8d7ff', '#ffdbaa', '#ff9988', '#c4b8ff', '#ffd49a'];

export type FireworkControls = { cascade: () => void };
type Spark = {
  x: number; y: number; vx: number; vy: number; color: string;
  age: number; duration: number; tail: number; gravity: number; width: number; glitter: boolean;
};
type Glow = { x: number; y: number; age: number; size: number; color: string };

// Drag slows the outward motion while gravity turns each sparkling trail downwards.
function travel(age: number) { return (1 - Math.exp(-.86 * age)) / .86; }

export function LaunchFireworks({ className, controls }: { className: string; controls: RefObject<FireworkControls | null> }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sparks: Spark[] = [], glows: Glow[] = [];
    let width = 0, height = 0, frame = 0, last = 0, sequence = 0;
    let cascadeAt: number | null = null;
    let cue = 0;
    let lastGesture = -Infinity;

    function burst(x: number, y: number, color: string, age = 0, scale = 1, durationScale = 1) {
      const narrow = width < 600;
      const count = narrow ? 74 : 108;
      const capacity = narrow ? 460 : 780;
      const excess = sparks.length + count - capacity;
      if (excess > 0) sparks.splice(0, excess);
      const spread = Math.min(width, height) * (narrow ? .34 : .23) * scale;
      glows.push({ x, y, age, size: spread * .8, color });
      for (let i = 0; i < count; i++) {
        const angle = 2 * Math.PI * i / count + Math.random() * .075;
        const depth = Math.sqrt(1 - Math.random() ** 2);
        const speed = spread * depth * (i % 5 === 0 ? .57 : 1 + .34 * Math.random());
        sparks.push({
          x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed,
          age, duration: (1.75 + Math.random() * 1.05) * durationScale,
          tail: .68 + Math.random() * .75,
          gravity: spread * (.24 + Math.random() * .18),
          width: .75 + Math.random() * 1.05,
          color: i % 5 === 0 ? '#fff1c4' : color, glitter: i % 3 === 0,
        });
      }
    }

    function wake() {
      if (frame || !width || motion.matches || document.hidden) return;
      last = 0;
      frame = requestAnimationFrame(draw);
    }

    function userBurst(event: PointerEvent) {
      if (!canvas || !width || motion.matches || document.hidden || performance.now() - lastGesture < 360) return;
      lastGesture = performance.now();
      const bounds = canvas.getBoundingClientRect();
      burst(event.clientX - bounds.left, event.clientY - bounds.top, palette[sequence++ % palette.length]);
      wake();
    }

    function goldenRain() {
      const count = width < 600 ? 70 : 140;
      const speed = Math.min(height * .24, 185);
      for (let i = 0; i < count; i++) {
        sparks.push({
          x: width * (.04 + Math.random() * .92), y: height * (.05 + Math.random() * .46),
          vx: speed * (.025 + .08 * Math.random()), vy: speed * (.42 + Math.random()),
          age: -Math.random() * .30, duration: .65 + Math.random() * .55, tail: .09 + Math.random() * .15,
          gravity: speed * .42, width: .6 + Math.random(), color: i % 4 === 0 ? '#fff1c8' : '#f8bf71', glitter: true,
        });
      }
    }

    function playCues(now: number) {
      if (cascadeAt === null) return;
      const elapsed = now - cascadeAt;
      if (cue === 0) { burst(width * .16, height * .29, '#ffcb79', .05, 1.18, .68); cue++; }
      if (cue === 1 && elapsed >= 290) { burst(width * .84, height * .22, '#a8d7ff', .04, 1.1, .67); cue++; }
      if (cue === 2 && elapsed >= 640) { goldenRain(); cascadeAt = null; }
    }

    function draw(now: number) {
      if (!ctx) return;
      if (now - last < 1000 / 32) { frame = requestAnimationFrame(draw); return; }
      const dt = last ? Math.min((now - last) / 1000, .065) : .016;
      last = now;
      ctx.clearRect(0, 0, width, height);
      ctx.globalCompositeOperation = 'lighter';
      playCues(now);
      for (let i = glows.length - 1; i >= 0; i--) {
        const g = glows[i];
        g.age += dt;
        if (g.age > 1.1) { glows.splice(i, 1); continue; }
        const radius = g.size * (.35 + g.age);
        const glow = ctx.createRadialGradient(g.x, g.y, 0, g.x, g.y, radius);
        glow.addColorStop(0, '#fff1c0'); glow.addColorStop(.12, g.color + 'a0'); glow.addColorStop(1, g.color + '00');
        ctx.fillStyle = glow; ctx.globalAlpha = .47 * (1 - g.age / 1.1) ** 2;
        ctx.fillRect(g.x - radius, g.y - radius, 2 * radius, 2 * radius);
      }
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.age += dt;
        if (s.age <= 0) continue;
        const life = s.duration - s.age;
        if (life <= 0) { sparks.splice(i, 1); continue; }
        const end = s.age, start = Math.max(0, end - s.tail), mid = (start + end) / 2;
        const forward = travel(end), back = travel(start), middle = travel(mid);
        const x = s.x + s.vx * forward, y = s.y + s.vy * forward + .5 * s.gravity * end ** 2;
        const tx = s.x + s.vx * back, ty = s.y + s.vy * back + .5 * s.gravity * start ** 2;
        const mx = s.x + s.vx * middle, my = s.y + s.vy * middle + .5 * s.gravity * mid ** 2;
        const trail = ctx.createLinearGradient(tx, ty, x, y);
        trail.addColorStop(0, s.color + '00'); trail.addColorStop(.45, s.color + '50'); trail.addColorStop(1, s.color);
        const alpha = Math.min(1, life * 1.4);
        ctx.globalAlpha = alpha; ctx.strokeStyle = trail; ctx.lineWidth = s.width;
        ctx.beginPath(); ctx.moveTo(tx, ty); ctx.quadraticCurveTo(2 * mx - (tx + x) / 2, 2 * my - (ty + y) / 2, x, y); ctx.stroke();
        ctx.fillStyle = s.color; ctx.fillRect(x - .8, y - .8, 1.6, 1.6);
        if (s.glitter) {
          ctx.globalAlpha = alpha * (.5 + .35 * Math.cos(i + end * 4));
          ctx.fillStyle = '#ffefc8'; ctx.fillRect(mx - .65, my - .65, 1.3, 1.3);
        }
      }
      ctx.globalAlpha = 1;
      frame = sparks.length || glows.length || cascadeAt !== null ? requestAnimationFrame(draw) : 0;
    }

    function stopIfHidden() {
      if (!motion.matches && !document.hidden) return;
      cancelAnimationFrame(frame);
      frame = 0; cascadeAt = null;
      sparks.length = 0; glows.length = 0;
      ctx?.clearRect(0, 0, width, height);
    }
    function resize() {
      if (!canvas || !ctx) return;
      const bounds = canvas.getBoundingClientRect();
      if (!bounds.width || !bounds.height || (width === bounds.width && height === bounds.height)) return;
      width = bounds.width; height = bounds.height;
      const scale = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * scale); canvas.height = Math.round(height * scale);
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
    }

    resize();
    controls.current = { cascade() {
      if (motion.matches || document.hidden) return;
      cascadeAt = performance.now(); cue = 0;
      wake();
    } };
    canvas.addEventListener('pointerdown', userBurst);
    const observer = new ResizeObserver(resize); observer.observe(canvas);
    motion.addEventListener('change', stopIfHidden);
    document.addEventListener('visibilitychange', stopIfHidden);
    return () => {
      controls.current = null;
      canvas.removeEventListener('pointerdown', userBurst);
      cancelAnimationFrame(frame); observer.disconnect();
      motion.removeEventListener('change', stopIfHidden);
      document.removeEventListener('visibilitychange', stopIfHidden);
    };
  }, [controls]);

  return <canvas aria-hidden="true" ref={ref} className={className} />;
}
