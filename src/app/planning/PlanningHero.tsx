'use client';

import Image from 'next/image';
import { PlanningIcon as Icon } from '@/components/PlanningIcon';
import styles from './planning.module.css';

export type PlanningFormationKey = 'aps' | 'a3p' | 'director' | 'ssiap' | 'vtc' | 'sst' | 'bts' | 'bachelors' | 'masteres' | 'titres-professionnels' | 'parcoursalternance' | 'poei' | 'cpsp';
export type PlanningFormationOption = {
  key: PlanningFormationKey;
  label: string;
  card?: { image: string; eyebrow: string; description: string };
};

type FormationChoice = PlanningFormationOption & { themeClass: string; count: number };

function cardAction({ key, count }: FormationChoice) {
  if (key === 'director') return 'Choisir mon centre';
  if (key === 'ssiap') return 'Choisir mon parcours';
  if (!count) return 'Créer une alerte';
  return `${count} ${count === 1 ? 'session' : 'sessions'}`;
}

export function PlanningHero({ formations, activeFormation, onChoose }: {
  formations: FormationChoice[];
  activeFormation: PlanningFormationKey | 'all';
  onChoose: (key: PlanningFormationKey | 'all') => void;
}) {
  return <>
    <section className={`${styles.hero} relative isolate overflow-hidden border-b border-academy-line/70 bg-[#f7f1e7] px-4 py-9 text-[#141820] sm:py-12`} data-page-hero>
      <div aria-hidden="true" className="absolute -right-40 -top-48 -z-10 h-[34rem] w-[34rem] rounded-full bg-academy-gold/20" />
      <div aria-hidden="true" className="absolute -bottom-48 left-[38%] -z-10 h-[28rem] w-[28rem] rounded-full border border-academy-gold/20" />
      <div className="page-container flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-[#d9b548] bg-white/60 px-4 py-2 text-[10px] font-black uppercase tracking-[.2em] text-[#8f6810]">
            <Icon name="calendar" className="h-4 w-4" />Planning des formations
          </span>
          <h1 className={`mt-4 font-black tracking-[-.045em] ${styles.heroTitle}`}>
            Consultez les dates,<br />{' '}<em className="text-[#926400]">trouvez votre formation</em>
          </h1>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <a href="#choisir-formation" className="inline-flex items-center justify-center gap-2 rounded-full bg-[#111b2a] px-6 py-4 text-sm font-black text-white transition hover:-translate-y-0.5">
            Choisir ma formation <Icon name="arrow" className="h-4 w-4 text-academy-gold" />
          </a>
          <form action="/planning#sessions" method="get" onSubmit={event => { event.preventDefault(); onChoose('all'); }}>
            <button type="submit" name="dates" value="toutes" className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#cfc3ae] bg-white/70 px-6 py-4 text-sm font-black text-[#141820] transition hover:-translate-y-0.5 hover:border-academy-gold">
              Voir toutes les dates <Icon name="calendar" className="h-4 w-4 text-[#926400]" />
            </button>
          </form>
        </div>
      </div>
    </section>

    <section id="choisir-formation" aria-labelledby="choisir-formation-titre" className="relative overflow-hidden bg-[#101a29] py-14 text-white sm:py-16">
      <div aria-hidden="true" className="absolute -left-40 -top-40 h-80 w-80 rounded-full bg-academy-gold/[.07]" />
      <div className="page-container relative">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-[11px] font-black uppercase tracking-[.2em] text-academy-gold">Accès direct</p>
            <h2 id="choisir-formation-titre" className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">Quelle formation vous intéresse ?</h2>
            <p className="mt-3 max-w-3xl text-sm font-semibold leading-6 text-white/70 sm:text-base">Cliquez sur votre parcours pour afficher les dates correspondantes.</p>
          </div>
          <form action="/planning#sessions" method="get" onSubmit={event => { event.preventDefault(); onChoose('all'); }}>
            <button type="submit" name="dates" value="toutes" aria-pressed={activeFormation === 'all'} className={'rounded-full px-5 py-3 text-xs font-black transition ' + (activeFormation === 'all' ? 'bg-academy-gold text-academy-gold-text' : 'border border-white/15 bg-white/5 text-white hover:bg-white/10')}>
              Toutes les formations
            </button>
          </form>
        </div>
        <form action="/planning#sessions" method="get" className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          <input type="hidden" name="dates" value="toutes" />
          {formations.map(formation => {
            if (!formation.card) return null;
            const { image, eyebrow, description } = formation.card;
            const selected = activeFormation === formation.key;
            return <button key={formation.key} type="submit" name="formation" value={formation.key} aria-pressed={selected} aria-controls="sessions"
              onClick={event => { event.preventDefault(); onChoose(formation.key); }}
              className={`${styles.formationCard} ${formation.themeClass} planning-formation-card group flex min-h-[13.5rem] flex-col rounded-[1.45rem] border p-5 text-left transition duration-300 hover:-translate-y-1 ${selected ? 'planning-formation-card-selected' : ''}`}>
              <span className={styles.formationImage}>
                <Image src={image} alt="" width={300} height={190} sizes="(max-width: 640px) 90vw, (max-width: 1280px) 33vw, 240px" />
                <span className={styles.formationCheck} aria-hidden="true"><Icon name="check" className="h-4 w-4" /></span>
              </span>
              <span className="flex items-center gap-2 text-[11px] font-black uppercase tracking-[.14em] text-white/70">
                <span aria-hidden="true" className="planning-accent-indicator h-2 w-2 shrink-0 rounded-full" />{eyebrow}
              </span>
              <span className="mt-5 block text-xl font-black tracking-tight">{formation.label}</span>
              <span className="mt-2 block text-xs font-semibold leading-5 text-white/70">{description}</span>
              <span className="mt-auto flex items-center justify-between border-t border-white/10 pt-4 text-[11px] font-black uppercase tracking-[.08em]">
                {cardAction(formation)}
                <span className={'grid h-7 w-7 place-items-center rounded-full transition group-hover:translate-x-1 ' + (selected ? 'bg-academy-gold text-academy-gold-text' : 'bg-white/10 text-white')}><Icon name="arrow" className="h-3.5 w-3.5" /></span>
              </span>
            </button>;
          })}
        </form>
        <details className={styles.otherFormations}>
          <summary>Autres formations</summary>
          <div>{formations.filter(formation => !formation.card).map(formation =>
            <a key={formation.key} href={`/planning?formation=${formation.key}&dates=toutes#sessions`} onClick={event => {
              if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
              event.preventDefault();
              onChoose(formation.key);
            }}>{formation.label}</a>
          )}</div>
        </details>
      </div>
    </section>
  </>;
}
