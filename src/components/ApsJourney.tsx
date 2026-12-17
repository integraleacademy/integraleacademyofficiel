'use client';

import { originalArtwork } from '@/data/originalArtwork';

import Link from 'next/link';
import type { ReactNode } from 'react';
import { TrainingJourney, type TrainingJourneyStep, type TrainingJourneyTheme } from './TrainingJourney';
import styles from './ApsJourney.module.css';

const steps = [
  {
    label: 'Votre projet',
    title: 'Puis-je entrer en formation APS ?',
    description: 'Avant de choisir une session, faites le point sur les conditions d’admission et les pièces à réunir pour votre dossier.',
    link: 'Vérifier les prérequis', href: '#admission',
  },
  {
    label: 'Votre formation',
    title: 'Comment organiser ma formation ?',
    description: 'Le calendrier de chaque session précise les jours à réserver pour votre présence à l’école.',
    link: 'Voir la répartition des heures', href: '#hybride',
  },
  {
    label: 'L’immersion terrain',
    title: 'Comment se déroule un exercice ?',
    description: 'Le formateur vous donne une consigne. Vous faites un premier essai, puis vous reprenez l’exercice en tenant compte de ses observations.',
    link: 'Découvrir les mises en situation', href: '#pratique',
  },
  {
    label: 'Votre prochain chapitre',
    title: 'Et après l’examen ?',
    description: 'Une fois votre titre obtenu, vous pouvez demander votre carte professionnelle auprès du Ministère de l’Intérieur (CNAPS).',
    link: 'Découvrir les débouchés', href: '#debouches',
  },
] as const;

function Icon({ kind = 'arrow' }: { kind?: 'arrow' | 'rise' | 'screen' | 'school' }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {kind === 'rise' ? <path d="M5 19 19 5M5 5h14v14" /> : kind === 'screen' ? <><rect x="3" y="4" width="18" height="12" rx="2" /><path d="M8 21h8m-4-5v5" /></> : kind === 'school' ? <><path d="m3 9 9-6 9 6M5 10v10h14V10M10 20v-6h4v6M2 21h20" /><path d="M8 10h.01M16 10h.01" /></> : <path d="M4 12h15m-6-6 6 6-6 6" />}
  </svg>;
}

function CardHeader({ label }: { label: string }) {
  return <div className={styles.cardHeader}><span className={styles.brand}>INTÉGRALE<span>ACADEMY</span></span><span className={styles.cardLabel}>{label}</span></div>;
}

function CardAction({ href, children }: { href: string; children: ReactNode }) {
  return <Link href={href} className={styles.cardAction}><span>{children}</span><span className={styles.actionArrow}><Icon /></span></Link>;
}

function CardNextAction({ onNext, label }: { onNext: () => void; label: string }) {
  return <button type="button" onClick={onNext} className={`${styles.cardAction} ${styles.cardNextAction}`} aria-label={`Étape suivante : ${label}`}><span className={styles.actionArrow}><Icon /></span></button>;
}

type Pair = readonly [string, string];
type JourneyStep = Omit<TrainingJourneyStep, 'visual'>;
export type IllustratedJourneyContent = {
  id: string; name: string; eyebrow: string; theme: TrainingJourneyTheme; heading: Pair;
  steps: readonly [JourneyStep, JourneyStep, JourneyStep, JourneyStep];
  opening: { image: { src: string; alt: string }; heading: Pair; note: string };
  study: { value: string; label: Pair; panels: readonly [Pair, Pair] };
  practice: { heading: Pair; image: { src: string; alt: string }; note: string };
  outcome: {
    code: string; role: Pair;
    links: readonly [readonly [string, string, string, string], readonly [string, string, string, string]];
    heading?: Pair;
    action?: { href: string; label: string };
  };
};

const aps: IllustratedJourneyContent = {
  id: 'parcours-aps', name: 'APS', eyebrow: 'DEVENIR AGENT DE SÉCURITÉ · APS', theme: 'blue',
  heading: ['De votre projet au métier d’APS,', 'passez à l’action'], steps,
  opening: { image: originalArtwork['aps-arrivee'], heading: ['Votre premier poste', 'dans la sécurité privée'], note: 'Vous pouvez intégrer la formation sans expérience préalable dans le secteur.' },
  study: { value: '5', label: ['semaines', 'de formation'], panels: [['À distance', 'Des cours à suivre depuis votre espace personnel.'], ['À l’école', 'Des séances en groupe avec vos formateurs.']] },
  practice: { heading: ['En binôme,', 'à la radio'], image: originalArtwork['aps-atelier-radio'], note: 'Votre collègue a-t-il compris votre message dès la première écoute ?' },
  outcome: { code: 'APS', role: ['Agent de prévention', 'et de sécurité'], links: [['01 · LE TITRE', 'Le TFP APS', 'Réussir votre examen', '#examen'], ['02 · LA CARTE', 'La carte professionnelle', 'Ministère de l’Intérieur (CNAPS)', '#debouches']] },
};

function JourneyVisual({ content, index, onNext }: { content: IllustratedJourneyContent; index: number; onNext: () => void }) {
  const { opening, study, practice, outcome, steps } = content;
  if (index === 0) return <div className={`${styles.card} ${styles.ambitionCard}`}>
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img className={styles.coverPhoto} src={opening.image.src} alt={opening.image.alt} width="1536" height="1024" loading="lazy" decoding="async" />
    <div className={styles.coverOrbit} aria-hidden="true" />
    <CardHeader label="Le déclic" />
    <div className={styles.ambitionBody}>
      <p className={styles.ambitionTitle}>{opening.heading[0]}<br /><span>{opening.heading[1]}</span></p>
      <p className={styles.subtitle}>{opening.note}</p>
      <span className={styles.openingArrow} aria-hidden="true"><Icon kind="rise" /></span>
    </div>
    <CardNextAction onNext={onNext} label={steps[1].label} />
  </div>;

  if (index === 1) return <div className={`${styles.card} ${styles.trainingCard}`}>
    <CardHeader label="Votre formation" />
    <p className={styles.durationHeadline}><strong>{study.value}</strong><span>{study.label[0]}<br />{study.label[1]}</span></p>
    <div className={styles.studyPlan}>
      <div className={styles.remoteStudy}><div className={styles.studyTop}><span>{study.panels[0][0]}</span><Icon kind="screen" /></div><p>{study.panels[0][1]}</p></div>
      <div className={styles.schoolStudy}><div className={styles.studyTop}><span>{study.panels[1][0]}</span><Icon kind="school" /></div><p>{study.panels[1][1]}</p></div>
    </div>
    <CardNextAction onNext={onNext} label={steps[2].label} />
  </div>;

  if (index === 2) return <div className={`${styles.card} ${styles.practiceCard}`}>
    <CardHeader label="Immersion terrain" />
    <div className={styles.practiceBody}>
      <p className={styles.practiceTitle}>{practice.heading[0]}<br /><span>{practice.heading[1]}</span></p>
      <figure className={styles.practicePhoto}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={practice.image.src} alt={practice.image.alt} width="1536" height="1024" loading="lazy" decoding="async" />
      </figure>
      <p className={styles.practiceNote}>{practice.note}</p>
    </div>
    <CardNextAction onNext={onNext} label={steps[3].label} />
  </div>;

  const [start, end] = outcome.heading ?? ['Du titre', 'au premier poste'];
  const action = outcome.action ?? { href: '#inscription-financement', label: 'Préparer mon inscription' };
  return <div className={`${styles.card} ${styles.futureCard}`}>
    <div className={styles.futureOrbit} aria-hidden="true" />
    <CardHeader label="Votre prochain chapitre" />
    <p className={styles.futureHeading}>{start}<br /><span>{end}</span></p>
    <div className={styles.destination}><strong data-long={outcome.code.length > 3 || undefined}>{outcome.code}<span><Icon kind="rise" /></span></strong><p>{outcome.role[0]}<br />{outcome.role[1]}</p></div>
    <div className={styles.futureSteps}>
      {outcome.links.map(([label, title, text, href]) => <Link key={href} href={href}><span>{label}<Icon kind="rise" /></span><strong>{title}</strong><small>{text}</small></Link>)}
    </div>
    <CardAction href={action.href}>{action.label}</CardAction>
  </div>;
}

export function IllustratedTrainingJourney({ content, children }: { content: IllustratedJourneyContent; children: ReactNode }) {
  return <TrainingJourney id={content.id} continuationHref="#metier" name={content.name} theme={content.theme} eyebrow={content.eyebrow}
    title={<>{content.heading[0]}<br /><span>{content.heading[1]}</span></>}
    steps={content.steps.map((step, index) => ({ ...step, visual: (onNext: () => void) => <JourneyVisual content={content} index={index} onNext={onNext} /> }))}>
    {children}
  </TrainingJourney>;
}

export function ApsJourney({ children }: { children: ReactNode }) {
  return <IllustratedTrainingJourney content={aps}>{children}</IllustratedTrainingJourney>;
}
