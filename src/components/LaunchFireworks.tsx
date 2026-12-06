'use client';

import { useEffect, useRef, type RefObject } from 'react';

const palette = ['#ffc571', '#a8d7ff', '#ffdbaa', '#ff9988', '#c4b8ff', '#ffd49a'];

export type FireworkControls = { bouquet: () => void };
type Spark = {
  x: number; y: number; vx: number; vy: number; color: string;
  age: number; duration: number; tail: number; gravity: number; width: number; glitter: boolean;
};
type Rocket = { x: number; y: number; targetX: number; targetY: number; age: number; duration: number; color: string };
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
    const sparks: Spark[] = [], rockets: Rocket[] = [], glows: Glow[] = [];
    let width = 0, height = 0, frame = 0, last = 0, nextLaunch = 0, sequence = 0;
    let lastGesture = -Infinity;

    function burst(x: number, y: number, color: string, age = 0, scale = 1) {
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
          age, duration: 1.75 + Math.random() * 1.05,
          tail: .68 + Math.random() * .75,
          gravity: spread * (.24 + Math.random() * .18),
          width: .75 + Math.random() * 1.05,
          color: i % 5 === 0 ? '#fff1c4' : color, glitter: i % 3 === 0,
        });
      }
    }

    function userBurst(event?: PointerEvent) {
      if (!canvas || !width || motion.matches || document.hidden || performance.now() - lastGesture < 360) return;
      lastGesture = performance.now();
      if (event) {
        const bounds = canvas.getBoundingClientRect();
        burst(event.clientX - bounds.left, event.clientY - bounds.top, palette[sequence++ % palette.length]);
      } else {
        burst(width * .16, height * .32, '#ffc26c', .12, 1.15);
        burst(width * .83, height * .20, '#a8d7ff', .07, 1.05);
        burst(width * .77, height * .57, '#ffab92', .04, .85);
      }
    }

    function draw(now: number) {
      if (!ctx) return;
      if (now - last < 1000 / 32) { frame = requestAnimationFrame(draw); return; }
      const dt = last ? Math.min((now - last) / 1000, .065) : .016;
      last = now;
      ctx.clearRect(0, 0, width, height);
      ctx.globalCompositeOperation = 'lighter';
      if (now >= nextLaunch) {
        const left = sequence % 2 === 0;
        const outer = .055 + Math.random() * .21;
        const targetX = width * (left ? outer : 1 - outer);
        rockets.push({
          x: targetX + width * (left ? .10 : -.10), y: height * .99,
          targetX, targetY: height * (.10 + Math.random() * .50), age: 0,
          duration: .54 + Math.random() * .26, color: palette[sequence++ % palette.length],
        });
        nextLaunch = now + 490 + Math.random() * 290;
      }
      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.age += dt;
        const t = Math.min(1, r.age / r.duration);
        const tail = Math.max(0, t - .17);
        const x = r.x + (r.targetX - r.x) * t, y = r.y + (r.targetY - r.y) * t;
        const tx = r.x + (r.targetX - r.x) * tail, ty = r.y + (r.targetY - r.y) * tail;
        const streak = ctx.createLinearGradient(tx, ty, x, y);
        streak.addColorStop(0, r.color + '00'); streak.addColorStop(1, r.color);
        ctx.strokeStyle = streak; ctx.lineWidth = 1.45; ctx.globalAlpha = .8;
        ctx.beginPath(); ctx.moveTo(tx, ty); ctx.lineTo(x, y); ctx.stroke();
        if (t === 1) { burst(r.targetX, r.targetY, r.color); rockets.splice(i, 1); }
      }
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
      frame = requestAnimationFrame(draw);
    }

    function restart() {
      cancelAnimationFrame(frame);
      ctx?.clearRect(0, 0, width, height);
      sparks.length = 0; rockets.length = 0; glows.length = 0;
      if (!width || !height || motion.matches || document.hidden) return;
      last = 0; nextLaunch = 0;
      burst(width * .15, height * .23, palette[0], .60);
      burst(width * .86, height * .23, palette[1], .43);
      burst(width * .90, height * .57, '#ffab88', .3, .67);
      burst(width * .07, height * .64, '#ffdc9b', .18, .58);
      frame = requestAnimationFrame(draw);
    }
    function resize() {
      if (!canvas || !ctx) return;
      const bounds = canvas.getBoundingClientRect();
      if (!bounds.width || !bounds.height || (width === bounds.width && height === bounds.height)) return;
      width = bounds.width; height = bounds.height;
      const scale = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * scale); canvas.height = Math.round(height * scale);
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
      restart();
    }

    resize();
    controls.current = { bouquet: () => userBurst() };
    canvas.addEventListener('pointerdown', userBurst);
    const observer = new ResizeObserver(resize); observer.observe(canvas);
    motion.addEventListener('change', restart);
    document.addEventListener('visibilitychange', restart);
    return () => {
      controls.current = null;
      canvas.removeEventListener('pointerdown', userBurst);
      cancelAnimationFrame(frame); observer.disconnect();
      motion.removeEventListener('change', restart);
      document.removeEventListener('visibilitychange', restart);
    };
  }, [controls]);

  return <canvas aria-hidden="true" ref={ref} className={className} />;
}
