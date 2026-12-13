'use client';

import Image from 'next/image';
import { createContext, useContext, useEffect, useRef, useState, type Dispatch, type ReactNode, type SetStateAction } from 'react';
import type { TrainingMenuFamily } from '@/data/navigation';
import { FamilyIcon } from './FamilyIcon';
import heroStyles from '@/app/HomeHero.module.css';
import { upcomingFamilies } from '@/data/upcoming-trainings';
import styles from './HomeHeroIllustrations.module.css';

const familyScenes = {
  bachelors: { image: '/images/bts/mos-unifie-2026/manager.webp', alt: 'Un responsable de sécurité organise le travail de son équipe.' },
  masteres: { image: '/images/accueil-formations/masteres-ia.webp', alt: 'Deux spécialistes testent un assistant documentaire dans un atelier d’intelligence artificielle.' },
  'titres-professionnels': { image: '/images/accueil-formations/titres-professionnels.webp', alt: 'Une chargée d’accueil reçoit un visiteur pendant qu’une collègue traite les dossiers du service.' },
};

type HeroScene = {
  icon: TrainingMenuFamily['icon'];
  label: string;
  buttonLabel?: string;
  href: `#${string}`;
  title: string;
  description: string;
  action: string;
  image: string;
  alt: string;
};

const scenes: HeroScene[] = [
  {
    icon: 'security', label: 'Sécurité privée', buttonLabel: 'Sécurité', href: '#formations-securite',
    title: 'Protéger, intervenir et évoluer',
    description: 'Sécurité privée, sécurité incendie, protection rapprochée, direction d’une entreprise de sécurité.',
    action: 'Découvrez nos formations métiers de la sécurité privée',
    image: '/images/formation-scenes-manuel/aps-atelier-radio.webp', alt: 'Des stagiaires en sécurité privée s’entraînent à communiquer par radio.',
  },
  {
    icon: 'vtc', label: 'Chauffeur VTC', href: '#formation-vtc',
    title: 'Prenez le volant de votre avenir',
    description: 'De la théorie à la conduite, préparez votre examen VTC avec notre formation tout inclus.',
    action: 'Découvrir la formation chauffeur VTC',
    image: '/images/formation-scenes-manuel/vtc-parcours.webp', alt: 'Une stagiaire prépare son véhicule avec son formateur VTC.',
  },
  {
    icon: 'bts', label: 'BTS en alternance', href: '#bts',
    title: 'Un diplôme officiel et de l’expérience',
    description: 'Découvrez nos sept BTS en alternance et construisez votre avenir.',
    action: 'Découvrir nos BTS en alternance',
    image: '/images/formation-scenes-manuel/bts-campus-mixte.webp?v=manuel-aps-4', alt: 'Une étudiante et un étudiant en BTS préparent ensemble un projet en classe.',
  },
  ...upcomingFamilies.map<HeroScene>(family => ({
    icon: family.id, label: family.label, href: `#${family.id}`,
    title: { bachelors: 'Enquêter ou diriger une équipe de sécurité', masteres: 'Concevoir des produits et des applications IA', 'titres-professionnels': 'Apprendre un métier en alternance' }[family.id],
    description: { bachelors: 'Deux bachelors pour travailler dans le renseignement sur les cybermenaces ou le management de la sécurité.', masteres: 'Deux parcours à Paris et à Puget-sur-Argens, du pilotage de produit à l’ingénierie de l’IA générative.', 'titres-professionnels': 'Paie, ressources humaines, secrétariat médical, accueil, vidéoprotection et formation d’adultes.' }[family.id],
    action: `Découvrir nos ${family.label.toLowerCase()}`,
    ...familyScenes[family.id],
  })),
];

type HeroPlayback = {
  current: number;
  setCurrent: Dispatch<SetStateAction<number>>;
  preview: boolean;
  setPreview: (value: boolean) => void;
  paused: boolean;
  setPaused: Dispatch<SetStateAction<boolean>>;
};

const HeroPlaybackContext = createContext<HeroPlayback | null>(null);

function useHeroPlayback() {
  const playback = useContext(HeroPlaybackContext);
  if (!playback) throw new Error('Home hero controls require HomeHeroComposition');
  return playback;
}

export function HomeHeroComposition({ children }: { children: ReactNode }) {
  const [current, setCurrent] = useState(0);
  const [preview, setPreview] = useState(false);
  const [paused, setPaused] = useState(false);
  return (
    <HeroPlaybackContext.Provider value={{ current, setCurrent, paused, setPaused, preview, setPreview }}>
      <div className={heroStyles.heroComposition}>{children}</div>
    </HeroPlaybackContext.Provider>
  );
}

export function HomeHeroFamilyLinks() {
  const { current, setCurrent, setPaused, setPreview } = useHeroPlayback();
  const hoverTimer = useRef<number | undefined>(undefined);
  useEffect(() => () => clearTimeout(hoverTimer.current), []);
  function previewScene(index: number) {
    clearTimeout(hoverTimer.current);
    setPreview(true);
    setCurrent(index);
  }
  return (
    <nav className={heroStyles.heroActions} aria-label="Accès direct aux formations" data-home-hero-item
      onPointerLeave={() => { clearTimeout(hoverTimer.current); setPreview(false); }}
      onBlur={() => setPreview(false)}>
      {scenes.map((scene, index) => (
        <a
          key={scene.href}
          href={scene.href}
          className={heroStyles.familyLink}
          aria-current={current === index ? 'true' : undefined}
          onPointerEnter={event => {
            if (event.pointerType !== 'mouse') return;
            clearTimeout(hoverTimer.current);
            hoverTimer.current = window.setTimeout(() => previewScene(index), 110);
          }}
          onFocus={event => { if (event.currentTarget.matches(':focus-visible')) previewScene(index); }}
          onClick={() => { clearTimeout(hoverTimer.current); setCurrent(index); setPaused(true); }}
        >
          <FamilyIcon icon={scene.icon} />
          <span>{scene.buttonLabel ?? scene.label}</span>
          <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
      ))}
    </nav>
  );
}

export function HomeHeroIllustrations() {
  const root = useRef<HTMLDivElement>(null);
  const { current, setCurrent, paused, setPaused, preview } = useHeroPlayback();
  const swipe = useRef<{ id: number; x: number; y: number } | null>(null);
  const swiped = useRef(false);
  const [revealed, setRevealed] = useState(false);
  useEffect(() => {
    // The modal hides the carousel, even when IntersectionObserver sees the stage.
    const copy = root.current?.previousElementSibling;
    if (!copy) { setRevealed(true); return; }
    const sync = () => setRevealed(!copy.querySelector('[data-home-welcome-pending]'));
    const observer = new MutationObserver(sync);
    observer.observe(copy, { subtree: true, attributes: true, attributeFilter: ['data-home-welcome-pending'] });
    sync();
    return () => observer.disconnect();
  }, []);
  const [visible, setVisible] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [quietMode, setQuietMode] = useState(true);

  useEffect(() => {
    const element = root.current;
    if (!element) return;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const connection = (navigator as Navigator & { connection?: EventTarget & { saveData?: boolean } }).connection;
    const syncPreferences = () => setQuietMode(motion.matches || Boolean(connection?.saveData));
    const syncVisibility = () => setPageVisible(!document.hidden);
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting && entry.intersectionRatio >= .35), { threshold: [0, .35] });
    observer.observe(element);
    syncPreferences();
    syncVisibility();
    motion.addEventListener('change', syncPreferences);
    connection?.addEventListener('change', syncPreferences);
    document.addEventListener('visibilitychange', syncVisibility);
    return () => {
      observer.disconnect();
      motion.removeEventListener('change', syncPreferences);
      connection?.removeEventListener('change', syncPreferences);
      document.removeEventListener('visibilitychange', syncVisibility);
    };
  }, []);

  const [visited, setVisited] = useState<number[]>([0]);
  useEffect(() => {
    setVisited(previous => previous.includes(current) ? previous : [...previous, current]);
  }, [current]);

  const running = revealed && visible && pageVisible && !paused && !hovered && !quietMode && !preview;
  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => setCurrent(index => (index + 1) % scenes.length), 6000);
    return () => window.clearTimeout(timer);
  }, [current, running, setCurrent]);

  function moveScene(direction: number) {
    setPaused(true);
    setCurrent(index => (index + direction + scenes.length) % scenes.length);
  }

  return (
    <div
      ref={root}
      className={styles.carousel}
      role="region"
      aria-roledescription="carrousel"
      aria-label="Nos univers de formation"
      data-motion={quietMode ? 'reduced' : 'full'}
      onPointerEnter={event => { if (event.pointerType === 'mouse') setHovered(true); }}
      onPointerLeave={() => setHovered(false)}
      onFocusCapture={event => { if (!(event.target as Element).closest('[data-rotation-control]')) setPaused(true); }}
    >
      <div className={styles.stage}>
        <div className={styles.scenes} aria-live={running ? 'off' : 'polite'}
          onPointerDown={event => {
            swiped.current = false;
            swipe.current = event.isPrimary && event.pointerType !== 'mouse'
              ? { id: event.pointerId, x: event.clientX, y: event.clientY } : null;
          }}
          onPointerCancel={() => { swipe.current = null; }}
          onPointerUp={event => {
            const start = swipe.current;
            swipe.current = null;
            if (start?.id !== event.pointerId) return;
            const dx = event.clientX - start.x;
            if (Math.abs(dx) < 48 || Math.abs(dx) < 1.4 * Math.abs(event.clientY - start.y)) return;
            swiped.current = true;
            moveScene(dx < 0 ? 1 : -1);
          }}
          onClickCapture={event => {
            if (swiped.current && event.detail) { event.preventDefault(); event.stopPropagation(); }
            swiped.current = false;
          }}>
          {scenes.map((scene, index) => (
            <article
              key={scene.label}
              role="group"
              aria-roledescription="diapositive"
              aria-label={`${index + 1} sur ${scenes.length} : ${scene.label}`}
              aria-hidden={index !== current}
              inert={index !== current}
              data-current={index === current}
              className={styles.scene}
            >
              <a href={scene.href} className={styles.sceneLink} aria-label={scene.action} onClick={() => setPaused(true)}>
                {(index === current || visited.includes(index)) && <Image
                  src={scene.image}
                  alt={scene.alt}
                  width={1536}
                  height={1024}
                  sizes="(min-width: 1520px) 690px, (min-width: 1024px) 46vw, (min-width: 501px) 92vw, calc(100vw - 40px)"
                  priority={index === 0}
                  loading={index === 0 ? undefined : 'lazy'}
                  draggable={false}
                />}
                <div className={styles.sceneContent}>
                  <span className={styles.sceneLabel}>{scene.label}</span>
                  <h2>{scene.title}</h2>
                  <p>{scene.description}</p>
                  <span className={styles.sceneAction}>{scene.action} <span aria-hidden="true">→</span></span>
                </div>
              </a>
            </article>
          ))}
        </div>
        <div className={styles.timeline} aria-hidden="true">
          {scenes.map((scene, index) => <span key={scene.href} data-position={index < current ? 'past' : index === current ? 'now' : 'next'}>
            {index === current && running && <i />}
          </span>)}
        </div>
        <div className={styles.controls} aria-label="Parcourir les univers de formation" role="group">
          <span className={styles.counter} aria-hidden="true">{String(current + 1).padStart(2, '0')} / {String(scenes.length).padStart(2, '0')}</span>
          <button type="button" aria-label="Univers précédent" onClick={() => moveScene(-1)}><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M19 12H5m6-6-6 6 6 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg></button>
          <button type="button" aria-label="Univers suivant" onClick={() => moveScene(1)}><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg></button>
          {!quietMode && <button
            type="button"
            data-rotation-control
            aria-label={paused ? 'Reprendre le défilement des univers' : 'Mettre le défilement des univers en pause'}
            title={paused ? 'Reprendre le défilement' : 'Mettre en pause'}
            onClick={() => setPaused(value => !value)}
          >
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">{paused
              ? <path d="m9 5 10 7-10 7V5Z" fill="currentColor" />
              : <path d="M9 6v12M15 6v12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />}</svg>
          </button>}
        </div>
      </div>
    </div>
  );
}
