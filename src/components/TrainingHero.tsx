import { SessionKickoffNotice } from '@/components/SessionKickoffNotice';
import { INFORMATION_REQUEST_URL } from '@/lib/contact-request';
import { TrainingActionLink } from '@/components/TrainingActionLink';
import viewportStyles from './TrainingHeroViewport.module.css';
import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { OrientationAssistant, type FormationKey } from '@/components/OrientationAssistant';
import type { TrainingDatesPricingSession } from '@/components/TrainingDatesPricingSection';
import { getSessionSeatAvailability } from '@/lib/session-seat-availability';
import { trainingSessionAction } from '@/lib/training-session-action';
import { formatTrainingPrice } from '@/lib/training-price';
import styles from './TrainingHero.module.css';
import { ManualArtwork } from '@/components/ManualArtwork';
import { TrainingSessionSummary, type TrainingSessionFact } from '@/components/TrainingSessionSummary';

type HeroTheme = 'orange' | 'red' | 'green' | 'violet';
type HeroFacts = ReadonlyArray<ReadonlyArray<string>>;

export const trainingRegistrationUrl = INFORMATION_REQUEST_URL;

const formatMonthDayYearParis = new Intl.DateTimeFormat('fr-FR', { timeZone: 'Europe/Paris', day: '2-digit', month: 'short', year: 'numeric' });

export function TrainingHero({
  theme, imageSrc, badge, title, tagline, taglineAccent, description,
  primaryAction, highlights = [], facts, children, additionalAction, illustrationAlt, compact = false, factsWithArtwork = false,
}: {
  theme: HeroTheme;
  imageSrc: string;
  badge: string;
  title: string;
  tagline: string;
  taglineAccent: string;
  description: ReactNode;
  primaryAction: { href: string; label: string };
  highlights?: string[];
  facts: HeroFacts;
  children: ReactNode;
  additionalAction?: ReactNode;
  illustrationAlt?: string;
  compact?: boolean;
  factsWithArtwork?: boolean;
}) {
  const heroFacts = (
    <div data-hero-facts className={`page-container ${styles.heroFacts} grid grid-cols-2 overflow-hidden rounded-[1.6rem] border border-white/20 bg-white/[.07] lg:grid-cols-6`}>
      {facts.map(([label, value, detail]) => <div key={label} className="min-w-0 border-b border-r border-white/15 p-4 last:border-r-0 lg:border-b-0">
        <p className="text-[.58rem] font-black uppercase tracking-[.18em] text-white/65">{label}</p>
        <p className="mt-1 font-black text-white">{value}</p>
        {detail && <p className="mt-1 text-[.68rem] font-semibold leading-4 text-white/65">{detail}</p>}
      </div>)}
    </div>
  );
  return <section className={`${styles.hero} ${viewportStyles.hero} ${illustrationAlt ? styles.illustratedHero : ''} px-4 text-white`} data-theme={theme} data-hero-density={compact ? 'compact' : undefined}>
    {!illustrationAlt && <Image src={imageSrc} alt="" fill priority sizes="100vw" className={styles.heroPhoto} />}
    <div className={styles.heroOverlay} />
    <div data-hero-content className={`page-container ${styles.heroContent}`}>
      <div data-hero-copy className="max-w-4xl">
        <span className={styles.heroBadge}><span aria-hidden="true" />{badge}</span>
        <h1 className={`${styles.heroTitle} mt-7 max-w-4xl text-[2.65rem] font-black leading-[.98] tracking-[-.055em] sm:text-[3.75rem] lg:text-[4.75rem] xl:text-[5.15rem]`}>{title}</h1>
        <p className={`${styles.heroTagline} mt-5 max-w-3xl text-2xl font-black tracking-[-.035em] sm:text-3xl`}>{tagline} <span className={styles.heroTitleAccent}>{taglineAccent}</span></p>
        <div className="mt-5 max-w-2xl space-y-4 text-lg font-medium leading-8 text-white/80 sm:text-xl">{description}</div>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <TrainingActionLink href={primaryAction.href} className={`${styles.action} ${styles.primaryAction}`}>{primaryAction.label}</TrainingActionLink>
          <Link href="tel:0422470768" className={`${styles.action} ${styles.secondaryAction}`}>Parler à un conseiller formation Intégrale Academy</Link>
          {additionalAction}
        </div>
        {highlights.length > 0 && <div className="mt-7 flex flex-wrap gap-2 text-xs font-bold text-white/80">{highlights.map(label => <span key={label} className={styles.highlight}>✓ {label}</span>)}</div>}
      </div>
      {illustrationAlt ? <div data-hero-aside={factsWithArtwork ? "facts" : undefined}>
        <div data-hero-artwork className={styles.heroArtwork}><ManualArtwork illustration={{ src: imageSrc, alt: illustrationAlt }} priority /></div>
        {factsWithArtwork && heroFacts}
      </div> : children}
    </div>
    {illustrationAlt && <div data-hero-booking className={`page-container ${styles.heroBooking}`}>{children}</div>}
    {(!factsWithArtwork || !illustrationAlt) && heroFacts}
  </section>;
}

function formatDate(value?: string | Date | null) {
  if (!value) return 'À confirmer';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return 'À confirmer';
  return formatMonthDayYearParis.format(date);
}

export function TrainingHeroSessionCard({
  session, sessionCount, theme, facts, defaultPrice, defaultLocation = 'Puget-sur-Argens',
  capacity = 12, assistantKey, label = 'Prochaine session',
  emptyTitle = 'Prochaines dates à confirmer',
  emptyDescription = 'Contactez-nous pour recevoir les prochaines dates et préparer votre inscription.',
  emptyActionLabel = 'Recevoir les prochaines dates →', sessionActionLabel = 'Réserver ma place →', examLabel = 'Examen le', registrationHref, priceNote,
  approval, locationNote, overviewControls, timing, emptyBadgeLabel = 'Dates à confirmer',
}: {
  session?: TrainingDatesPricingSession | null;
  sessionCount: number;
  theme: HeroTheme;
  facts: readonly TrainingSessionFact[];
  defaultPrice: string;
  defaultLocation?: string;
  capacity?: number;
  assistantKey: FormationKey;
  label?: string;
  emptyTitle?: string;
  emptyDescription?: string;
  emptyActionLabel?: string;
  sessionActionLabel?: string;
  examLabel?: string;
  registrationHref?: string;
  priceNote?: string;
  approval?: string;
  locationNote?: string;
  overviewControls?: ReactNode;
  timing?: { title: string; description: ReactNode };
  emptyBadgeLabel?: string;
}) {
  const availability = session ? getSessionSeatAvailability(session, capacity) : null;
  const full = availability?.tone === 'full';
  const action = trainingSessionAction(full, sessionCount, {
    href: registrationHref || trainingRegistrationUrl,
    label: session ? sessionActionLabel : emptyActionLabel,
  }, assistantKey === 'vtc' ? 'exam' : 'session');
  return <aside className={`${styles.sessionCard} rounded-[2rem] border border-white/80 bg-[#FFFDF8] p-5 text-academy-ink sm:p-6 lg:p-7`} data-theme={theme} data-layout="summary" aria-label="Dates et inscription">
    <div data-session-overview className={styles.sessionOverview}>
    {!timing && <div className="flex flex-wrap items-center gap-2">
      <span className={styles.sessionLabel}>{label}</span>
      <span className={`rounded-full border px-3 py-1.5 text-[.68rem] font-black ${availability?.badgeClassName || 'border-stone-200 bg-stone-100 text-stone-700'}`}>{availability?.label ?? emptyBadgeLabel}</span>
    </div>}
    {overviewControls}
    <h2 className="mt-5 text-3xl font-black tracking-[-.04em] sm:text-4xl">{timing?.title ?? (session ? <>{formatDate(session.startDate)} <span className={styles.sessionAccent}>→</span><br />{formatDate(session.endDate)}</> : emptyTitle)}</h2>
    {session && !timing && <SessionKickoffNotice session={session} />}
    <p className="mt-2 text-sm font-extrabold text-academy-muted">{timing?.description ?? (session?.examDate ? `${examLabel} ${formatDate(session.examDate)}` : emptyDescription)}</p>
    {approval && <p className={styles.sessionApproval}>{approval}</p>}
    </div>
    <TrainingSessionSummary facts={facts} location={session?.location || defaultLocation} locationNote={locationNote} />
    <div data-session-actions className={styles.sessionActions}>
    <p className={styles.sessionPrice}><span>{assistantKey === 'vtc' ? 'Tarif de la formation' : label === 'Votre parcours VAE' ? 'Tarif de l’accompagnement' : 'Tarif de la session'}</span><strong>{formatTrainingPrice(session, defaultPrice)}</strong>{priceNote && <small>{priceNote}</small>}</p>
    <TrainingActionLink href={action.href} className={`${styles.action} ${full ? styles.waitingAction : styles.primaryAction} mt-5 w-full`}>{action.label}</TrainingActionLink>
    <p className="mt-3 text-center text-xs font-semibold leading-5 text-academy-muted">Un conseiller formation Intégrale Academy vérifie votre dossier avant validation.</p>
    <div className="mt-3"><OrientationAssistant initialFormationKey={assistantKey} hideInfoAction variant="modalTrigger" /></div>
    </div>
  </aside>;
}
