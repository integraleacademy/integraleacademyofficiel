'use client';

import Image from 'next/image';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { birdContours } from '@/components/launch-bird';
import { campusPhotos } from '@/data/campus-photos';
import { locations } from '@/data/locations';
import home from '@/app/HomeHero.module.css';
import hero from '@/components/CatalogueHero.module.css';
import { franceOutline } from './centres-map';
import styles from './centres.module.css';

const stops = {
  paris: { x: 138.6, y: 68, label: 'Paris' },
  puget: { x: 208, y: 192.5, label: 'Puget-sur-Argens' },
} as const;
type Campus = keyof typeof stops;
const journey = 'M138.6 68 C180 73 179 148 208 192.5';

export function CampusExplorer() {
  const [selected, setSelected] = useState<Campus | null>(null);
  const [arrived, setArrived] = useState<Campus | null>(null);
  const choices = useRef<HTMLFieldSetElement>(null);
  const route = useRef<SVGPathElement>(null);
  const trail = useRef<SVGPathElement>(null);
  const bird = useRef<SVGGElement>(null);
  const progress = useRef<number | null>(null);

  // Native radios remember a choice made before the interactive map has hydrated.
  useLayoutEffect(() => {
    const picked = choices.current?.querySelector<HTMLInputElement>('input:checked')?.value;
    if (picked === 'puget' || picked === 'paris') setSelected(picked);
  }, []);

  useEffect(() => {
    const path = route.current, mark = bird.current, ink = trail.current;
    if (!selected || !path || !mark || !ink) return;
    const target = selected === 'paris' ? 0 : 1;
    const from = progress.current ?? 1 - target;
    const length = path.getTotalLength();
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const start = performance.now();
    const duration = 1450 * Math.abs(target - from);
    let frame = 0;

    function paint(t: number) {
      const p = from + (target - from) * t;
      progress.current = p;
      const pos = path!.getPointAtLength(p * length);
      const lift = Math.sin(Math.PI * t);
      const size = .24 + .13 * lift;
      const facing = target === 0 ? -1 : 1;
      mark!.setAttribute('transform', `translate(${pos.x} ${pos.y}) rotate(${facing * 12 * lift}) scale(${facing * size} ${size}) translate(-50 -80)`);
      ink!.style.strokeDasharray = `${Math.abs(p - from)} 1`;
      ink!.style.strokeDashoffset = String(-Math.min(from, p));
    }
    function finish() {
      cancelAnimationFrame(frame);
      paint(1);
      mark!.setAttribute('opacity', '0');
      setArrived(selected);
    }
    function fly(now: number) {
      const t = Math.min(1, (now - start) / duration);
      if (t >= 1) { finish(); return; }
      paint(t * t * (3 - 2 * t));
      frame = requestAnimationFrame(fly);
    }
    function onPreference() { if (motion.matches) finish(); }
    if (motion.matches || duration < 1) finish();
    else {
      mark.setAttribute('opacity', '1');
      paint(0);
      frame = requestAnimationFrame(fly);
    }
    motion.addEventListener('change', onPreference);
    return () => { cancelAnimationFrame(frame); motion.removeEventListener('change', onPreference); };
  }, [selected]);

  const photo = arrived ? campusPhotos[arrived][0] : campusPhotos.puget[3];
  const detail = arrived ?? 'puget';
  const planningKey = detail === 'paris' ? 'paris' : 'cote-azur';
  return <section className={hero.hero} data-page-hero data-size="compact" aria-labelledby="centres-title">
    <div className={`${home.container} ${styles.explorer}`}>
      <div className={home.heroCopy}>
        <h1 id="centres-title">Nos centres sur la Côte d’Azur <em>et à Paris</em></h1>
        <p>Retrouvez les formations, les dates et les informations d’accès de chaque centre. Notre école principale se situe à Puget-sur-Argens. Le DESP et les deux mastères en intelligence artificielle sont proposés à Paris et à Puget-sur-Argens.</p>
        <fieldset ref={choices} className={styles.choices} aria-label="Choisir un centre sur la carte">
          {locations.map(({ id }) => <label key={id}>
            <input id={`campus-map-${id}`} type="radio" name="campus-map" value={id} aria-label={stops[id].label} aria-controls="apercu-centre" onChange={() => setSelected(id)} />
            <span>{stops[id].label}</span>
          </label>)}
        </fieldset>
        <noscript><p><a href="#centre-cote-azur">Centre Côte d’Azur</a> · <a href="#centre-paris">Centre de Paris</a></p></noscript>
      </div>
      <div className={styles.scene}>
        <svg className={styles.map} viewBox="0 0 270 255" role="group" aria-label="Carte de France, Paris et Puget-sur-Argens">
          <defs>
            <pattern id="campus-grid" width="21" height="21" patternUnits="userSpaceOnUse"><path d="M21 0H0V21" fill="none" stroke="#92afc0" strokeOpacity=".12" strokeWidth=".7" /></pattern>
            <linearGradient id="campus-land" x2="1" y2="1"><stop stopColor="#35516a" /><stop offset="1" stopColor="#1f354a" /></linearGradient>
          </defs>
          <rect width="270" height="255" fill="url(#campus-grid)" />
          <path d={franceOutline} fill="url(#campus-land)" stroke="#92a8ac" strokeWidth=".8" />
          <path ref={route} d={journey} fill="none" stroke="#e0c58d" strokeDasharray="2 4.5" strokeLinecap="round" />
          <path ref={trail} d={journey} pathLength="1" fill="none" stroke="#eecb83" strokeWidth="1.7" strokeDasharray="0 1" />
          {locations.map(({ id }) => {
            const { x, y, label } = stops[id];
            return <g key={id} className={styles.pin} data-current={selected === id || undefined}>
              <circle className={styles.pinHalo} cx={x} cy={y} r="7" />
              <circle cx={x} cy={y} r="2.8" fill="#ffdd96" />
              <text x={id === 'paris' ? x - 12 : x + 7} y={id === 'paris' ? y + 3 : y + 17} textAnchor="end">{label}</text>
              <foreignObject x={x - (id === 'paris' ? 53 : 132)} y={y - 18} width={id === 'paris' ? 72 : 150} height="44">
                <label htmlFor={`campus-map-${id}`} title={`Voir ${label} sur la carte`} aria-hidden="true" />
              </foreignObject>
            </g>;
          })}
          <g ref={bird} className={styles.mapBird} fill="#ffdc91" opacity="0" aria-hidden="true">
            {birdContours.map(d => <path key={d} d={d} />)}
          </g>
        </svg>
        <figure className={styles.preview} id="apercu-centre">
          {[campusPhotos.puget[3], campusPhotos.puget[0], campusPhotos.paris[0]].map(room =>
            <Image key={room.src} src={room.src} alt={room === photo ? room.alt : ''} aria-hidden={room !== photo}
              width={room.width} height={room.height} sizes="(max-width: 800px) 48vw, 28vw" loading="eager"
              data-visible={room === photo || undefined} />)}
          <figcaption className={styles.photoLabel} aria-live="polite" aria-atomic="true">
            <span>{arrived ? 'Salle de formation' : 'Accueil du centre'}</span>
            <strong>{stops[detail].label}</strong>
            <a href={`#centre-${planningKey}`} aria-label={`Formations et accès à ${stops[detail].label}`}>Formations et accès <span aria-hidden="true">↓</span></a>
          </figcaption>
        </figure>
      </div>
    </div>
  </section>;
}
