import { TrainingActionLink } from '@/components/TrainingActionLink';
import { CampusFormationTags } from '@/components/CampusFormationTags';
import { PageSectionNavigation } from '@/components/PageSectionNavigation';
import navigation from '@/components/PageSectionNavigation.module.css';
import Image from 'next/image';
import { SsiapContactChoice } from '@/components/SsiapContactChoice';
import Link from 'next/link';
import { createPageMetadata } from '@/lib/seo';
import { informationRequestHref } from '@/lib/contact-request';
import { campusPhotos } from '@/data/campus-photos';
import { ADMISSIONS_URL } from '@/data/admissions';
import { contact, securityFormations } from '@/data/site';
import { PARIS_LANDMARK } from '@/data/locations';
import { schoolVisitCampuses } from '@/lib/school-visit';
import { ContactExperience, type ContactInterest } from '@/components/ContactExperience';
import { ContactMotion } from '@/components/ContactMotion';
import { SchoolVisitButton } from '../ecole/SchoolExperience';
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
    hero: { src: '/images/campus/campus-accueil.jpg', alt: 'L’accueil de Puget-sur-Argens avec les fauteuils jaunes et le logo Intégrale Academy' },
    cover: campusPhotos.puget[3],
    description: 'Notre école principale dispose de quatre salles de cours et d’espaces de mise en situation pour les formations en sécurité, VTC et en alternance.',
    access: 'À 500 m de l’A8 · Parking gratuit',
    transport: 'Bus 4, arrêt Général de Gaulle',
  },
  paris: {
    region: 'Paris 2ᵉ · Île-de-France',
    hero: campusPhotos.paris[1],
    cover: campusPhotos.paris[0],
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

function ContactIcon({ name }: { name: 'phone' | 'mail' | 'chat' | 'pin' | 'photo' | 'chevron' }) {
  const paths = {
    phone: 'M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.9.33 1.78.62 2.63a2 2 0 0 1-.45 2.11L8 9.73a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.85.29 1.73.5 2.63.62A2 2 0 0 1 22 16.92Z',
    mail: 'M3 5h18v14H3z M3 6l9 7 9-7',
    chat: 'M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v8Z M8 10h8 M8 14h5',
    pin: 'M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z M15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
    photo: 'M3 5h18v14H3z M3 16l5-5 4 4 3-3 6 6 M16 9h.01',
    chevron: 'm6 9 6 6 6-6',
  };
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[name]} /></svg>;
}

function CampusCards() {
  return <section id="venir" className={`${school.section} ${school.campusSection} ${styles.campuses}`} aria-labelledby="visit-title">
    <div className={school.container}>
      <div className={school.sectionHeading} data-contact-reveal>
        <h2 id="visit-title">Visitez <em>nos centres</em></h2>
        <p>Choisissez votre centre pour préparer votre trajet ou demander une visite. L’équipe vous rappellera pour convenir d’une date.</p>
      </div>
      <div className={styles.campusGrid}>
        {contact.locations.map(({ id, address, tags, planningKey }) => {
          const city = schoolVisitCampuses[id];
          const { region, cover, description, access, transport } = campusPresentation[id];
          return <article key={id} id={`centre-${id}`} aria-labelledby={`titre-${id}`} className={styles.campusCard} data-contact-reveal>
            <Link href={`/centres#photos-${planningKey}`} className={styles.campusPhoto} aria-label={`Voir les photos du centre de ${city}`}>
              <Image src={cover.src} alt={cover.alt} fill sizes="(max-width: 760px) 94vw, (min-width: 1500px) 620px, 46vw" />
              <span><ContactIcon name="photo" />Voir les {campusPhotos[id].length} photos</span>
            </Link>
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
              <div className={styles.campusActions}>
                <SchoolVisitButton campus={id} className={school.button} label="Demander une visite" />
                <a className={styles.directions} href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(address)}`} target="_blank" rel="noopener noreferrer" aria-label={`Itinéraire vers le centre de ${city} sur Google Maps`}>Itinéraire <Arrow diagonal /></a>
              </div>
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
  if (new URL(requestHref).searchParams.has('formation') || formation.includes('ssiap') || securityFormations.some(item => item.slug === `/formations-securite/${formation}`)) return 'security';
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
  const actions = {
    undecided: information,
    security: { ...information, href: ssiapChoice ? '#choix-ssiap' : initialInterest === 'security' ? requestHref : generalHref },
    vtc: { ...information, href: informationRequestHref({ ...params, formation: 'vtc' }) },
    bts: admissions,
    bachelors: formation === 'bachelor-dms' ? admissions : { href: `mailto:${email}?subject=Informations%20sur%20les%20bachelors`, label: 'Écrire au sujet des bachelors' },
    masteres: { href: `mailto:${email}?subject=Informations%20sur%20les%20mast%C3%A8res%20IA`, label: 'Écrire au sujet des mastères' },
    'titres-professionnels': admissions,
    parcoursalternance: admissions,
  };
  const heroAction = actions[initialInterest];
  const HeroLink = ssiapChoice ? 'a' : TrainingActionLink;

  return (
    <ContactMotion className={`${school.page} ${styles.page} ${navigation.scope}`}>
      <section className={`${school.hero} ${styles.hero}`} data-page-hero aria-labelledby="contact-title">
        <div className={`${school.container} ${school.heroGrid} ${styles.heroGrid}`}>
          <div className={school.heroCopy} data-contact-reveal>
            <p className={school.eyebrow}><span className={school.smallLine} /> Contact & admissions</p>
            <h1 id="contact-title">Contactez<br /><em>notre équipe</em></h1>
            <p className={school.intro}>Une question sur une formation, un financement ou votre inscription ? Échangez avec nous ou préparez votre visite à Puget-sur-Argens ou à Paris.</p>
            <div className={school.heroActions}>
              <HeroLink href={ssiapChoice ? '#demande' : heroAction.href} className={school.button}>{heroAction.label} <Arrow /></HeroLink>
              <a href={phoneHref} className={school.textLink}>{contact.phone} <Arrow diagonal /></a>
            </div>
          </div>
          <div className={styles.heroCenters} data-contact-reveal>
            {contact.locations.map(({ id }) => {
              const { hero } = campusPresentation[id];
              return <a key={id} href={`#centre-${id}`} className={styles.heroCenter} aria-label={`Accès et visites du centre de ${schoolVisitCampuses[id]}`}>
                <Image src={hero.src} alt={hero.alt} fill priority sizes="(max-width: 800px) 46vw, (min-width: 1500px) 340px, 25vw" />
                <span>{schoolVisitCampuses[id]}<Arrow /></span>
              </a>;
            })}
          </div>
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
