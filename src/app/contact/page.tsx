import { SITE_ORIGIN } from '@/lib/site-urls';
import { TrainingActionLink } from '@/components/TrainingActionLink';
import { CampusFormationTags } from '@/components/CampusFormationTags';
import { PageSectionNavigation } from '@/components/PageSectionNavigation';
import navigation from '@/components/PageSectionNavigation.module.css';
import { SsiapContactChoice } from '@/components/SsiapContactChoice';
import Link from 'next/link';
import { createPageMetadata } from '@/lib/seo';
import { informationRequestHref } from '@/lib/contact-request';
import { ADMISSIONS_URL, dmsApplicationUrl, titleAdmissionsEmail } from '@/data/admissions';
import { upcomingCourseName, upcomingCoursePages } from '@/data/upcoming-trainings';
import { contact, securityFormations } from '@/data/site';
import { PARIS_LANDMARK } from '@/data/locations';
import { schoolVisitCampuses } from '@/lib/school-visit';
import { ContactExperience, type ContactInterest } from '@/components/ContactExperience';
import { ContactMotion } from '@/components/ContactMotion';
import { TeamPortrait } from '@/components/TeamPortrait';
import { CampusPhotoCarousel, ContactCampusGallery } from './CampusPhotoCarousel';
import school from '../ecole/ecole.module.css';
import styles from './contact.module.css';

export const metadata = createPageMetadata('/contact');

const email = 'ecole@integraleacademy.com';
const phoneHref = contact.phoneHref;
const emailHref = `mailto:${email}?subject=Contact%20site%20internet`;

const contactChapters = [
  ['coordonnees', 'Nous joindre'], ['venir', 'Nos centres'],
  ['demande', 'Votre demande'], ['reperes', 'Liens utiles'],
] as const;

const campusPresentation = {
  puget: {
    region: 'Var · Côte d’Azur',
    description: 'Notre école principale dispose de quatre salles de cours et d’espaces de mise en situation pour les formations en sécurité, VTC et en alternance.',
    access: 'À 500 m de l’A8 · Parking gratuit',
    transport: 'Bus 4, arrêt Général de Gaulle',
  },
  paris: {
    region: 'Paris 2ᵉ · Île-de-France',
    description: 'Le centre parisien accueille le DESP (dirigeant d’entreprise de sécurité privée) et proposera les deux mastères en intelligence artificielle dès septembre 2027.',
    access: PARIS_LANDMARK,
    transport: 'Métro Bonne Nouvelle, lignes 8 et 9',
  },
} as const;

const projectLinks = [
  { title: 'Les formations', text: 'Sécurité, VTC, BTS, bachelors, mastères et titres professionnels.', href: '/#formations' },
  { title: 'Les prochaines dates', text: 'Sessions, lieux et disponibilités.', href: '/planning' },
  { title: 'Les financements', text: 'Les solutions selon votre situation.', href: '/financements' },
  { title: 'Les entreprises', text: 'Recrutement, alternance et formation.', href: '/entreprises' },
];

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={diagonal ? 'M6 18 18 6M6 6h12v12' : 'M4 12h16m-6-6 6 6-6 6'} /></svg>;
}

function ContactIcon({ name }: { name: 'phone' | 'mail' | 'chat' | 'pin' | 'chevron' }) {
  const paths = {
    phone: 'M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.9.33 1.78.62 2.63a2 2 0 0 1-.45 2.11L8 9.73a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.85.29 1.73.5 2.63.62A2 2 0 0 1 22 16.92Z',
    mail: 'M3 5h18v14H3z M3 6l9 7 9-7',
    chat: 'M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v8Z M8 10h8 M8 14h5',
    pin: 'M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z M15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
    chevron: 'm6 9 6 6 6-6',
  };
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[name]} /></svg>;
}

function CampusCards() {
  return <section id="venir" className={`${school.section} ${school.campusSection} ${styles.campuses}`} aria-labelledby="visit-title">
    <div className={school.container}>
      <div className={school.sectionHeading} data-contact-reveal>
        <h2 id="visit-title">Nos centres <em>de formation</em></h2>
      </div>
      <div className={styles.campusGrid}>
        {contact.locations.map(({ id, address, tags, planningKey }) => {
          const city = schoolVisitCampuses[id];
          const { region, description, access, transport } = campusPresentation[id];
          return <article key={id} id={`centre-${id}`} aria-labelledby={`titre-${id}`} className={styles.campusCard} data-contact-reveal>
            <CampusPhotoCarousel campus={id} />
            <div className={styles.campusBody}>
              <p className={styles.region}>{region}</p>
              <h3 id={`titre-${id}`}>{city}</h3>
              <p className={styles.campusIntro}>{description}</p>
              <div className={styles.access}>
                <ContactIcon name="pin" />
                <div><address>{address}</address><p>{access}<br />{transport}</p></div>
              </div>
              <div className={styles.campusCourses}>
                <details>
                  <summary>Formations proposées <ContactIcon name="chevron" /></summary>
                  <CampusFormationTags tags={tags} />
                </details>
                <Link href={`/planning?lieu=${planningKey}#sessions`} aria-label={`Voir les sessions à ${city}`}>Voir les sessions <Arrow /></Link>
              </div>
              <a className={styles.directions} href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(address)}`} target="_blank" rel="noopener noreferrer" aria-label={`Itinéraire vers le centre de ${city} sur Google Maps`}>Itinéraire <Arrow diagonal /></a>
            </div>
          </article>;
        })}
      </div>
    </div>
  </section>;
}

function contactInterest(formation: string, requestHref: string): ContactInterest {
  if (formation.startsWith('bachelor')) return 'bachelors';
  if (formation.startsWith('mastere')) return 'masteres';
  if (formation.startsWith('tp-') || formation === 'titres-professionnels') return 'titres-professionnels';
  if (formation === 'parcoursalternance') return 'parcoursalternance';
  if (formation === 'vtc') return 'vtc';
  if (formation.startsWith('bts')) return 'bts';
  if (new URL(requestHref, SITE_ORIGIN).searchParams.has('formation') || formation.includes('ssiap') || securityFormations.some(item => item.slug === `/formations-securite/${formation}`)) return 'security';
  return 'undecided';
}

export default async function Page({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const params = await searchParams;
  const requestHref = informationRequestHref(params);
  const formation = (Array.isArray(params.formation) ? params.formation[0] : params.formation)?.toLowerCase() ?? '';
  const generalHref = informationRequestHref({ ...params, formation: undefined });
  const initialInterest = contactInterest(formation, requestHref);
  const information = { href: generalHref, label: 'Demander des informations' };
  const admissions = { href: ADMISSIONS_URL, label: 'Accéder aux admissions' };
  const ssiapChoice = formation === 'ssiap-2' || formation === 'ssiap-3';
  const selectedCourse = upcomingCoursePages.find(({ course }) => course.anchorId === formation);
  const studyName = selectedCourse && ['bachelors', 'masteres'].includes(selectedCourse.family.id)
    ? `${selectedCourse.family.singular} ${upcomingCourseName(selectedCourse.family, selectedCourse.course)}` : undefined;
  const studyEnquiry = studyName ? { courseName: studyName, href: titleAdmissionsEmail(`Modalités de candidature – ${studyName}`), label: 'Écrire aux admissions' } : undefined;
  const actions = {
    undecided: information,
    security: { ...information, href: ssiapChoice ? '#choix-ssiap' : initialInterest === 'security' ? requestHref : generalHref },
    vtc: { ...information, href: informationRequestHref({ ...params, formation: 'vtc' }) },
    bts: admissions,
    bachelors: formation === 'bachelor-dms' ? { href: dmsApplicationUrl, label: 'Accéder aux admissions du Bachelor DMS', courseName: 'Bachelor DMS' } : (initialInterest === 'bachelors' && studyEnquiry) || { href: `mailto:${email}?subject=Informations%20sur%20les%20bachelors`, label: 'Écrire au sujet des bachelors' },
    masteres: (initialInterest === 'masteres' && studyEnquiry) || { href: `mailto:${email}?subject=Informations%20sur%20les%20mast%C3%A8res%20IA`, label: 'Écrire au sujet des mastères' },
    'titres-professionnels': admissions,
    parcoursalternance: admissions,
  };
  const heroAction = actions[initialInterest];
  const HeroLink = ssiapChoice ? 'a' : TrainingActionLink;

  return (
    <ContactMotion className={`${school.page} ${styles.page} ${navigation.scope}`}>
      <section className={`${school.hero} ${styles.hero}`} data-page-hero aria-labelledby="contact-title">
        <div className={`${school.container} ${school.heroGrid} ${styles.heroGrid}`}>
          <div className={styles.heroCopy} data-contact-reveal>
            <p className={school.eyebrow}><span className={school.smallLine} /> Contact & admissions</p>
            <h1 id="contact-title">Contactez<br /><em>notre équipe</em></h1>
            <p className={school.intro}>Notre équipe vous accompagne dans toutes vos démarches : du financement à l&apos;inscription !</p>
            <div className={styles.heroActions}>
              <HeroLink href={ssiapChoice ? '#demande' : heroAction.href} className={school.button}>{heroAction.label} <Arrow /></HeroLink>
              <a href={phoneHref} className={styles.heroPhone}>
                <ContactIcon name="phone" />
                <span><strong>{contact.phone}</strong><small>{contact.hours}</small></span>
              </a>
            </div>
            <a href="#demande" className={styles.heroTeam}>
              <span className={styles.teamPortraits} aria-hidden="true">
                <TeamPortrait person="cassandre" size={44} />
                <TeamPortrait person="aurelie" size={44} />
              </span>
              <span><strong>Cassandre et Aurélie</strong><span>Qui contacter pour ma formation ?</span></span>
              <Arrow />
            </a>
          </div>
          <ContactCampusGallery />
        </div>
      </section>

      <PageSectionNavigation actionLabel="Mon projet" actionId="demande" chapters={contactChapters} label="Contact" ariaLabel="Les rubriques de la page Contact" />

      <section id="coordonnees" className={styles.channels} aria-label="Nos coordonnées">
        <div className={`${school.container} ${styles.channelGrid}`}>
          <a href={phoneHref} className={styles.channel}>
            <span className={styles.channelIcon}><ContactIcon name="phone" /></span>
            <span className={styles.channelCopy}><span className={styles.channelLabel}>Appelez-nous</span><strong>{contact.phone}</strong><span>{contact.hours}</span></span>
            <Arrow diagonal />
          </a>
          <a href={contact.whatsappHref} target="_blank" rel="noopener noreferrer" className={styles.channel}>
            <span className={styles.channelIcon}><ContactIcon name="chat" /></span>
            <span className={styles.channelCopy}><span className={styles.channelLabel}>Sur WhatsApp</span><strong>{contact.whatsapp}</strong><span>Échangez avec notre équipe.</span></span>
            <Arrow diagonal />
          </a>
          <a href={emailHref} className={styles.channel}>
            <span className={styles.channelIcon}><ContactIcon name="mail" /></span>
            <span className={styles.channelCopy}><span className={styles.channelLabel}>Par e-mail</span><strong className={styles.email}>{email}</strong><span>Une question ou un document à transmettre.</span></span>
            <Arrow diagonal />
          </a>
        </div>
      </section>

      <CampusCards />

      <ContactExperience securityChoice={<SsiapContactChoice params={{ ...params, formation }} />} initialInterest={initialInterest} actions={actions} hours={contact.hours} />

      <section id="reperes" className={school.section} aria-labelledby="links-title">
        <div className={school.container}>
          <div className={school.sectionHeading} data-contact-reveal>
            <h2 id="links-title">Liens <em>utiles</em></h2>
            <p>Parcourez les formations, consultez les dates ou découvrez les solutions pour financer votre projet.</p>
          </div>
          <div className={styles.quickLinks} data-contact-reveal>
            {projectLinks.map(item => {
              const ProjectLink = item.href.includes('#') ? 'a' : Link;
              return <ProjectLink key={item.href} href={item.href} className={styles.quickLink}>
                <h3>{item.title}</h3><p>{item.text}</p>
                <span className={styles.linkAction}>Découvrir <Arrow diagonal /></span>
              </ProjectLink>;
            })}
          </div>
        </div>
      </section>
    </ContactMotion>
  );
}
