import { bookingTrial } from '@/lib/rdv/link';
import { CallbackLink } from '@/components/CallbackLink';
import { FirstStep } from '@/components/FirstStep';
import { TrainingActionLink } from '@/components/TrainingActionLink';
import { TrainingSchoolWelcome } from './TrainingCampusVisit';
import { CourseTeamBanner } from './CourseTeamBanner';
import editorial from './ApsEditorial.module.css';
import type { ReactNode } from 'react';
import type { ManualIllustration } from '@/data/manualIllustrations';
import Image from 'next/image';
import Link from 'next/link';

import { ManualArtwork } from '@/components/ManualArtwork';
import { TeamPortrait, type TeamMemberId } from '@/components/TeamPortrait';

import reference from './SsiapReferencePage.module.css';
import styles from './TrainingReferenceLayout.module.css';

type CourseTheme = 'red' | 'blue' | 'green' | 'orange' | 'turquoise' | 'violet';
type Action = { href: string; label: ReactNode; newTab?: boolean };

/** The SSIAP 1 visual language, with each course's own content and accent. */
export function TrainingReferencePage({ children, theme, enabled = true, className = '' }: { children: ReactNode; theme: CourseTheme; enabled?: boolean; className?: string }) {
  if (!enabled) return <div className="relative overflow-x-clip">{children}</div>;
  return <div className={[reference.page, styles.page, className].filter(Boolean).join(' ')} data-course-design="ssiap-reference" data-course-theme={theme}>{children}</div>;
}

/** The editorial sequence used by the APS course. Each course supplies its own copy and actions. */
export function TrainingCourseSections(sections: {
  admission: ReactNode;
  immersion: ReactNode;
  campus: ReactNode;
  brochure: ReactNode;
  program: ReactNode;
  format?: ReactNode;
  pack: ReactNode;
  exam: ReactNode;
  dates: ReactNode;
  enrollment: ReactNode;
  outcomes: ReactNode;
  references: ReactNode;
}) {
  return <>
    {sections.admission}
    {sections.immersion}
    {sections.campus}
    {sections.brochure}
    {sections.program}
    {sections.format}
    {sections.pack}
    {sections.exam}
    {sections.dates}
    {sections.enrollment}
    {sections.outcomes}
    {sections.references}
  </>;
}

export function TrainingReferenceAction({ href, children, outline = false, newTab = false }: { href: string; children: ReactNode; outline?: boolean; newTab?: boolean }) {
  const className = `${styles.action} ${outline ? styles.outline : styles.primary}`;
  if (newTab) return <a href={href} target="_blank" rel="noopener noreferrer" className={className}>{children}</a>;
  return <TrainingActionLink href={href} className={className}>{children}</TrainingActionLink>;
}

export function TrainingReferenceHero({ id, badge, heading, accent, title, tagline, description, illustration, caption, primaryAction, secondaryAction = { href: 'tel:0422470768', label: 'Parler à un conseiller formation Intégrale Academy' }, additionalAction, highlights = [], facts = [], children, extendedCopy = false, className = '' }: {
  id: string; badge: string; heading: string; accent: string; title: string;
  tagline: string; description: ReactNode; illustration: ManualIllustration; caption: string;
  primaryAction: Action; secondaryAction?: Action; additionalAction?: ReactNode; highlights?: readonly string[];
  facts?: ReadonlyArray<ReadonlyArray<string | undefined>>; children: ReactNode; extendedCopy?: boolean; className?: string;
}) {
  return <section className={`${reference.hero} ${styles.hero} ${className}`} data-page-hero aria-labelledby={`${id}-title`} data-extended-copy={extendedCopy || undefined}>
    <div className={reference.container}>
      <div className={reference.heroGrid}>
        <div className={reference.heroCopy}>
          <p className={reference.heroBadge}><span aria-hidden="true" />{badge}</p>
          <h1 id={`${id}-title`}>{heading}<br /><em>{accent}</em></h1>
          <p className={reference.heroTagline}>{tagline}</p>
          <div className={`${reference.heroDescription} ${styles.description}`}>{description}</div>
          <div className={reference.actions} data-course-actions><TrainingReferenceAction href={primaryAction.href} newTab={primaryAction.newTab}>{primaryAction.label}</TrainingReferenceAction>{bookingTrial && /^(tel:|https:\/\/calendly\.com\/|\/demande-informations-formations)/.test(secondaryAction.href) ? <CallbackLink className={`${styles.action} ${styles.outline}`}>Être rappelé gratuitement</CallbackLink> : <TrainingReferenceAction href={secondaryAction.href} newTab={secondaryAction.newTab} outline>{secondaryAction.label}</TrainingReferenceAction>}{additionalAction}</div>
          {highlights.length > 0 && <div className={reference.heroHighlights}>{highlights.map(item => <span key={item}>✓ {item}</span>)}</div>}
        </div>
        <figure className={reference.heroArtwork}>
          <ManualArtwork illustration={illustration} priority natural sizes="(max-width: 700px) 94vw, (max-width: 1600px) 46vw, 760px" />
          <figcaption><span>INTÉGRALE ACADEMY</span><strong>{caption}</strong><span>{title}</span></figcaption>
        </figure>
      </div>
      <div className={`${reference.heroBooking} ${styles.booking}`}>{children}</div>
      {facts.length > 0 && <div className={reference.facts}>{facts.map(([label, value, detail]) => <div key={label}><span>{label}</span><strong>{value}</strong>{detail && <small>{detail}</small>}</div>)}</div>}
    </div>
  </section>;
}

export function TrainingReferenceSection({ id, eyebrow, label, title, intro, tone = 'cream', children, fullWidthFooter, className = '' }: {
  id?: string; eyebrow?: string; label?: string; title: ReactNode; intro?: ReactNode;
  tone?: 'cream' | 'paper' | 'stone' | 'dark'; children?: ReactNode; fullWidthFooter?: ReactNode; className?: string;
}) {
  return <section id={id} className={`${styles.section} ${styles[tone]} ${className}`}>
    <div className={reference.container}>
      <div className={reference.sectionHead}><div>{(eyebrow || label) && <p className={styles.eyebrow}>{eyebrow || label}</p>}<h2 className={reference.sectionTitle}>{title}</h2></div>{intro && <div className={styles.intro}>{intro}</div>}</div>
      {children}
    </div>
    {fullWidthFooter}
  </section>;
}

export function TrainingReferenceMissions({ items, label = 'Mission' }: { items: ReadonlyArray<{ title: string; description: string; illustration?: ManualIllustration; visual?: ReactNode; body?: ReactNode; landscapeFocus?: string }>; label?: string }) {
  return <div className={reference.missions}>{items.map((item, index) => <article key={item.title} className={`${reference.mission} ${styles.mission}`}>
    <div className={`${reference.missionImage} ${styles.missionImage}`}>{item.visual || (item.illustration && (item.landscapeFocus
      ? <div className={styles.framedMission}><Image {...item.illustration} fill style={{ objectFit: 'cover', objectPosition: item.landscapeFocus }} sizes="(max-width: 700px) 92vw, 590px" /></div>
      : <ManualArtwork illustration={item.illustration} natural sizes="(max-width: 700px) 92vw, 590px" />))}</div>
    <div className={reference.missionCopy}><span className={reference.missionNumber}>{label} {String(index + 1).padStart(2, '0')}</span><h3>{item.title}</h3>{item.description && <p>{item.description}</p>}{item.body && <div className={styles.missionDetails}>{item.body}</div>}</div>
  </article>)}</div>;
}

const campusPhotos = [
  { id: 'salle-formation', src: '/images/campus/salle-formation.webp', alt: 'Salle de formation du centre Intégrale Academy à Puget-sur-Argens', caption: 'La salle de formation' },
  { id: 'accueil-centre', src: '/images/campus/accueil-centre.webp', alt: 'Accueil du centre de formation', caption: 'L’accueil du centre' },
  { id: 'espace-detente', src: '/images/campus/espace-detente.webp', alt: 'Espace de détente à Puget-sur-Argens', caption: 'Les espaces de pause' },
] as const;

export function TrainingReferenceCampus({
  title = 'Découvrez votre cadre de formation',
  description = 'Les espaces de l’école à Puget-sur-Argens accompagnent les cours, les échanges et la vie de votre groupe.',
  compact = false,
  editorialId,
  groupLabel = 'Par session',
  groupSize = '12 maximum',
}: { title?: string; description?: string; compact?: boolean; editorialId?: string; groupLabel?: string; groupSize?: string }) {
  if (editorialId) return <>
    <CourseTeamBanner />
    <TrainingSchoolWelcome id={editorialId} photos={campusPhotos}
      description={<><strong>{title}</strong><br />{description}</>} groupLabel={groupLabel} groupSize={groupSize}
      extraFooter={<p className={styles.galleryCredit}>Photos du centre Intégrale Academy · Puget-sur-Argens <Link href="/ecole#photos">Découvrir tous les espaces ↗</Link></p>} />
  </>;
  return <>
    <CourseTeamBanner />
    <section className={compact ? styles.campusWelcome : reference.terrain} aria-label="L’école de Puget-sur-Argens">
      <div className={reference.container}>
        <div className={compact ? styles.campusWelcomeHead : reference.sectionHead}>
          <div>
            {!compact && <p className={reference.eyebrow}>Bienvenue chez Intégrale Academy</p>}
            <h2 className={reference.sectionTitle}>{compact ? 'Bienvenue chez Intégrale Academy' : title}</h2>
          </div>
          <div>
            <p className={reference.intro}>{description}</p>
            {compact && <Link href="/ecole" className={styles.campusWelcomeLink}>Découvrir l’école <span aria-hidden="true">→</span></Link>}
          </div>
        </div>
        {!compact && <>
          <div className={reference.campusPhotos}>
            <figure><Image src={campusPhotos[0].src} alt={campusPhotos[0].alt} width={1000} height={700} sizes="(max-width: 700px) 92vw, 720px" /><figcaption>{campusPhotos[0].caption}</figcaption></figure>
            <div>
              <figure><Image src={campusPhotos[1].src} alt={campusPhotos[1].alt} width={700} height={500} sizes="(max-width: 700px) 44vw, 450px" /><figcaption>{campusPhotos[1].caption}</figcaption></figure>
              <figure><Image src={campusPhotos[2].src} alt={campusPhotos[2].alt} width={700} height={500} sizes="(max-width: 700px) 44vw, 450px" /><figcaption>{campusPhotos[2].caption}</figcaption></figure>
            </div>
          </div>
          <div className={reference.campusFooter}><span>Photos du centre Intégrale Academy · Puget-sur-Argens</span><Link href="/ecole#photos">Découvrir tous les espaces ↗</Link></div>
        </>}
      </div>
    </section>
  </>;
}

type CourseAdviser = { person: TeamMemberId; name: string; role: string; phone: string; phoneHref: string };
const defaultAdviser: CourseAdviser = { person: 'cassandre', name: 'Cassandre MENARD', role: 'Responsable commerciale', phone: '04 22 47 07 68', phoneHref: 'tel:0422470768' };

export function TrainingReferenceContact({
  description, title, href, headingEnd = 'vers votre futur métier',
  appointmentLabel = 'Réserver un RDV téléphonique →', appointmentNewTab, additionalActions,
  topics = ['Choisir son parcours', 'Préparer son dossier', 'Étudier son financement'], assurances = [],
  portraitMedallion = false, schoolStyle = false, adviser = defaultAdviser,
}: {
  description: ReactNode; title?: string; href: string; headingEnd?: string;
  appointmentLabel?: string; appointmentNewTab?: boolean; additionalActions?: ReactNode;
  topics?: readonly string[]; assurances?: readonly string[];
  portraitMedallion?: boolean; schoolStyle?: boolean; adviser?: CourseAdviser;
}) {
  const heading = <>
    <p className={schoolStyle ? editorial.schoolLabel : reference.eyebrow}>Une question sur votre projet ?</p>
    <h2 id="course-contact-title" className={schoolStyle ? editorial.schoolTitle : reference.sectionTitle}>
      Faites le <FirstStep /><br /><em>{headingEnd}</em>
    </h2>
  </>;
  const intro = <>
    <div className={schoolStyle ? editorial.description : reference.intro}>{title && <p className="mb-3 font-bold">{title}</p>}{description}</div>
    <p className={schoolStyle ? editorial.support : reference.small}>Notre équipe vous accompagne pour choisir la formation adaptée à votre projet et vous aider à concrétiser votre avenir professionnel.</p>
    <div className={schoolStyle ? editorial.assurances : reference.supportPills}>
      {[...topics, ...assurances].map(item => <span key={item}>{item}</span>)}
    </div>
    <Link href="/ecole#equipe" className={schoolStyle ? editorial.teamLink : reference.textLink}>Rencontrer les personnes qui vous accompagnent <span aria-hidden="true">↗︎</span></Link>
  </>;
  const portrait = <TeamPortrait person={adviser.person} size={240} alt={`Memoji de ${adviser.name}, ${adviser.role} d’Intégrale Academy`} className={schoolStyle ? editorial.adviserPortrait : `${reference.portrait} ${portraitMedallion ? styles.portraitMedallion : ''}`} />;
  const identity = <>
    <p className={schoolStyle ? editorial.adviserLabel : reference.eyebrow}>Votre interlocutrice</p>
    <h3>{adviser.name}</h3>
    <p className={schoolStyle ? editorial.adviserRole : undefined}>{adviser.role} — Intégrale Academy</p>
  </>;
  const appointment = bookingTrial && /rdv|rendez-vous/i.test(appointmentLabel)
    ? <CallbackLink className={`${styles.action} ${styles.primary}`}>Prendre un RDV téléphonique →</CallbackLink>
    : <TrainingReferenceAction href={href} newTab={appointmentNewTab}>{appointmentLabel}</TrainingReferenceAction>;
  const reassurance = <small>Échange gratuit et sans engagement</small>;

  if (schoolStyle) return (
    <section className={editorial.schoolContact} aria-labelledby="course-contact-title">
      <div className={editorial.schoolInner} data-course-content>
        <div className={editorial.schoolIntro}>
          <header>{heading}</header>
          <div>{intro}</div>
        </div>
        <div className={editorial.adviser}>
          <div className={editorial.person}>{portrait}{identity}</div>
          <a className={editorial.call} href={adviser.phoneHref}><span>Appeler {adviser.name}, {adviser.role}</span><strong>{adviser.phone}</strong></a>
          <div className={editorial.appointment}>{appointment}{additionalActions}{reassurance}</div>
        </div>
      </div>
    </section>
  );

  return <section className={`${reference.contact} ${styles.contact}`} aria-labelledby="course-contact-title">
    <div className={`${reference.container} ${reference.contactGrid}`}>
      <div>{heading}{intro}</div>
      <div className={reference.contactCard}>{portrait}{identity}<a className={reference.phone} href={adviser.phoneHref}>{adviser.phone}</a>{appointment}{additionalActions}<a className={reference.textLink} href={adviser.phoneHref}>Appeler {adviser.name}, {adviser.role}</a>{reassurance}</div>
    </div>
  </section>;
}

export function TrainingReferenceMobileBar({
  href = '#dates-tarifs', label = 'Voir les dates & tarifs', phoneHref = defaultAdviser.phoneHref, phoneLabel = 'Appeler', contactAction = { href: phoneHref, label: phoneLabel },
}: { href?: string; label?: string; phoneHref?: string; phoneLabel?: string; contactAction?: Pick<Action, 'href' | 'label'> }) {
  return <div data-fixed-actions="course" className={styles.mobileBar}>{bookingTrial && /^(tel:|https:\/\/calendly\.com\/|\/demande-informations-formations)/.test(contactAction.href) ? <CallbackLink className={styles.action}>Être rappelé</CallbackLink> : <a href={contactAction.href} className={styles.action}>{contactAction.label}</a>}<TrainingReferenceAction href={href}>{label}</TrainingReferenceAction></div>;
}
