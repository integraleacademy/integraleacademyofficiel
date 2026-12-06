'use client';

import { useEffect, useRef } from 'react';

const colors = ['#ffc879', '#9ce7ef', '#dbb1f5', '#ffb2a1', '#d2e7ff'];

export function Fireworks({ className }: { className: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    let width = 0, height = 0;
    let launch = 0, nextLaunch = 0, last = 0;
    type Spark = { x: number; y: number; vx: number; vy: number; life: number; color: string };
    type Rocket = { x: number; y: number; target: number; color: string };
    const sparks: Spark[] = [], rockets: Rocket[] = [];

    function resize() {
      if (!canvas || !ctx) return;
      const bounds = canvas.getBoundingClientRect();
      if (!bounds.width || !bounds.height || (width === bounds.width && height === bounds.height)) return;
      width = bounds.width; height = bounds.height;
      const scale = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * scale); canvas.height = Math.round(height * scale);
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
      restart();
    }
    function burst(x: number, y: number, color: string) {
      const n = width < 600 ? 54 : 76;
      const size = Math.min(width, height) * (width < 600 ? .3 : .21);
      for (let i = 0; i < n; i++) {
        const angle = 2 * Math.PI * i / n + Math.random() * .08;
        const speed = (i % 3 === 0 ? .54 : .97 + Math.random() * .18) * size;
        sparks.push({ x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed, life: 1.15 + Math.random() * .65, color: i % 3 === 0 ? '#ffdfaa' : color });
      }
    }
    function draw(now: number) {
      if (!ctx) return;
      const dt = last ? Math.min((now - last) / 1000, .04) : .016;
      last = now;
      ctx.clearRect(0, 0, width, height);
      if (now >= nextLaunch) {
        const side = launch % 2 === 0;
        const x = width * (side ? .09 + Math.random() * .23 : .68 + Math.random() * .23);
        rockets.push({ x, y: height * .98, target: height * (.08 + Math.random() * .46), color: colors[launch % colors.length] });
        nextLaunch = now + 470 + Math.random() * 300;
        launch++;
      }
      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.y -= height * .92 * dt;
        ctx.strokeStyle = r.color; ctx.globalAlpha = .68; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(r.x, r.y + 16); ctx.lineTo(r.x, r.y); ctx.stroke();
        if (r.y <= r.target) { burst(r.x, r.y, r.color); rockets.splice(i, 1); }
      }
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.x += s.vx * dt; s.y += s.vy * dt;
        s.vx *= 1 - .75 * dt; s.vy = s.vy * (1 - .7 * dt) + 52 * dt; s.life -= dt;
        if (s.life <= 0) { sparks.splice(i, 1); continue; }
        const tail = Math.min(.24, s.life * .26);
        const tx = s.x - s.vx * tail, ty = s.y - s.vy * tail;
        const trail = ctx.createLinearGradient(tx, ty, s.x, s.y);
        trail.addColorStop(0, s.color + '00'); trail.addColorStop(.7, s.color + 'a8'); trail.addColorStop(1, s.color);
        ctx.globalAlpha = Math.min(1, s.life * 1.5); ctx.strokeStyle = trail; ctx.lineWidth = 1.8;
        ctx.beginPath(); ctx.moveTo(tx, ty); ctx.lineTo(s.x, s.y); ctx.stroke();
        ctx.fillStyle = s.color; ctx.fillRect(s.x - 1, s.y - 1, 2, 2);
      }
      ctx.globalAlpha = 1;
      frame = requestAnimationFrame(draw);
    }
    function restart() {
      cancelAnimationFrame(frame);
      ctx?.clearRect(0, 0, width, height); sparks.length = 0; rockets.length = 0;
      if (!width || !height || motion.matches || document.hidden) return;
      last = 0; nextLaunch = 0;
      burst(width * .2, height * .29, colors[0]);
      burst(width * .82, height * .18, colors[1]);
      frame = requestAnimationFrame(draw);
    }
    resize();
    const observer = new ResizeObserver(resize); observer.observe(canvas);
    motion.addEventListener('change', restart);
    document.addEventListener('visibilitychange', restart);
    return () => {
      cancelAnimationFrame(frame); observer.disconnect();
      motion.removeEventListener('change', restart);
      document.removeEventListener('visibilitychange', restart);
    };
  }, []);

  return <canvas aria-hidden="true" ref={ref} className={className} />;
}
