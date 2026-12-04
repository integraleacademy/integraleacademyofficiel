import { createPageMetadata } from '@/lib/seo';
import Link from 'next/link';
import { OrientationAssistant } from '@/components/OrientationAssistant';
import { HomeHeroIllustrations } from '@/components/HomeHeroIllustrations';
import { AcademyJourney } from '@/components/AcademyExperience';
import { BtsTrainingGrid } from '@/components/BtsTrainingGrid';
import { BtsTrainingComparisonModal } from '@/components/BtsTrainingComparisonModal';
import { TrainingCarousel } from '@/components/TrainingCarousel';
import { upcomingFamilies, upcomingCoursePath, upcomingDiscoveryLabel } from '@/data/upcoming-trainings';
import { btsCommon, btsHighlights } from '@/data/bts-highlights';
import { locations } from '@/data/locations';
import { CampusSection } from '@/components/CampusSection';
import { GoogleReviewsSection } from '@/components/GoogleReviewsSection';
import { listPublicGoogleReviews } from '@/lib/google-reviews-data';
import { HomePageAnimations } from '@/components/HomePageAnimations';
import { SecurityTrainingComparisonModal } from '@/components/SecurityTrainingComparisonModal';
import { SecurityTrainingGrid } from '@/components/SecurityTrainingGrid';
import { VtcTrainingCard } from '@/components/VtcTrainingCard';
import { FaqDirectoryLink } from '@/components/FaqDirectoryLink';
import { createHomeSecurityHighlights } from '@/lib/home-security-trainings';
import { listPublicSessions as listSessions } from '@/lib/training-data';
import { vtcFormation } from '@/data/site';
import styles from './home.module.css';
import heroStyles from './HomeHero.module.css';
import carouselStyles from '@/components/TrainingCarousel.module.css';

export const dynamic = 'force-dynamic';

export const metadata = createPageMetadata('/');

const proofItems = [
  ['Depuis 2018', 'Expérience terrain'],
  ['400 m²', 'École principale'],
  ['Qualiopi', 'Certification qualité'],
  ['CNAPS · ADEF', 'Agréments métiers'],
  ['2 centres', 'Côte d’Azur · Paris'],
] as const;

export default async function Home() {
  const [sessions, googleReviews] = await Promise.all([listSessions(), listPublicGoogleReviews()]);
  const securityHighlights = createHomeSecurityHighlights(sessions);

  return (
    <div className={styles.home} data-home-page>
      <HomePageAnimations />
      <section className={heroStyles.hero} data-page-hero aria-labelledby="home-hero-title">
        <div className={heroStyles.container}>
          <div className={heroStyles.heroComposition}>
            <div className={heroStyles.heroCopy}>
              <nav className={heroStyles.heroCentres} aria-label="Nos centres de formation" data-home-hero-item>
                {locations.map(centre => (
                  <a key={centre.id} href={`#centre-${centre.planningKey}`}>{centre.shortName}</a>
                ))}
              </nav>
              <h1 id="home-hero-title" data-home-hero-item>Votre futur métier mérite une formation <em>à la hauteur</em></h1>
              <p data-home-hero-item>Formez-vous aux métiers de la sécurité ou du VTC, ou préparez un BTS, un bachelor, un mastère ou un titre professionnel avec notre équipe.</p>
              <div className={heroStyles.heroActions} data-home-hero-item>
                <Link href="/formations-securite" className={heroStyles.primaryButton}>Sécurité</Link>
                <Link href="/vtc" className={heroStyles.secondaryButton}>Chauffeur VTC</Link>
                <Link href="/bts" className={heroStyles.secondaryButton}>BTS en alternance</Link>
                {upcomingFamilies.map(family => <Link key={family.id} href={`#${family.id}`} className={heroStyles.secondaryButton}>{family.label}</Link>)}

              </div>
              <div className={heroStyles.heroProofs} data-home-hero-item aria-label="Points forts d’Intégrale Academy">
                <span>Formations réglementées</span>
                <span>Financements possibles</span>
                <span>École fondée en 2018</span>
              </div>
            </div>
            <HomeHeroIllustrations />
          </div>

          <div id="assistant-orientation" data-home-assistant className={heroStyles.assistantDock}>
            <OrientationAssistant variant="homeDock" />
          </div>
        </div>
      </section>

      <div id="formations" className="scroll-mt-[var(--site-header-height)]" aria-label="Catalogue des formations" role="region">
        <section id="formations-securite" aria-labelledby="security-heading" className={carouselStyles.section}>
          <div className="page-container">
            <div className={carouselStyles.heading}>
              <h2 id="security-heading">Les métiers de la sécurité</h2>
              <p>5 formations et un parcours en alternance</p>
            </div>
            <SecurityTrainingGrid items={securityHighlights} />
            <div className={carouselStyles.footer}>
              <p className={carouselStyles.formats}>Un projet à préciser ? <Link href="#assistant-orientation">Être orienté <span aria-hidden="true">→</span></Link></p>
              <div className={carouselStyles.actions}>
                <Link href="/parcoursalternance" className={carouselStyles.secondary}>Parcours sécurité en alternance <span aria-hidden="true">→</span></Link>
                <SecurityTrainingComparisonModal items={securityHighlights} className={carouselStyles.secondary} />
                <Link href="/planning" className={carouselStyles.secondary}>Voir le planning <span aria-hidden="true">→</span></Link>
              </div>
            </div>
          </div>
        </section>

        <section id="formation-vtc" aria-labelledby="formation-vtc-title" className={`${carouselStyles.section} ${carouselStyles.sectionAlternate}`}>
          <div className="page-container">
            <div className={carouselStyles.heading}>
              <h2 id="formation-vtc-title">{vtcFormation.title}</h2>
              <p>Théorie, pratique et examen · Une formule tout inclus</p>
            </div>
            <VtcTrainingCard
              description="Apprenez la théorie à votre rythme, entraînez-vous au volant et préparez l’examen avec une formule tout inclus."
              duration={vtcFormation.duration}
              price={vtcFormation.price ?? '1 500 € tout inclus'}
              href={vtcFormation.slug}
            />
          </div>
        </section>

        <section id="bts" aria-labelledby="bts-heading" className={carouselStyles.section}>
          <div className="page-container">
            <div className={carouselStyles.heading}>
              <h2 id="bts-heading">BTS en alternance</h2>
              <p>7 diplômes d’État · Bac +2 · 2 ans</p>
            </div>
            <BtsTrainingGrid items={btsHighlights} />
            <div className={carouselStyles.footer}>
              <p className={carouselStyles.formats}>Sur notre campus à <strong>{btsCommon.onsiteLocation}</strong> ou <strong>en visioconférence</strong>.</p>
              <div className={carouselStyles.actions}>
                <BtsTrainingComparisonModal items={btsHighlights} className={carouselStyles.secondary} />
                <Link href="/bts#formations-bts" className={carouselStyles.secondary}>Découvrir les sept BTS <span aria-hidden="true">→</span></Link>
              </div>
            </div>
          </div>
        </section>

        {upcomingFamilies.map(family => (
          <section key={family.id} id={family.id} aria-labelledby={`${family.id}-heading`}
            className={`${carouselStyles.section} ${family.id === 'masteres' ? '' : carouselStyles.sectionAlternate}`}>
            <div className="page-container">
              <div className={carouselStyles.heading}>
                <h2 id={`${family.id}-heading`}>{family.label}</h2>
                <p>{[family.level, family.location].filter(Boolean).join(' · ')}</p>
              </div>
              <TrainingCarousel
                visualFirst={family.id === 'bachelors' || family.id === 'titres-professionnels'}
                label={`Découvrir nos ${family.label.toLowerCase()}`}
                tabListLabel={`Choisir un ${family.singular.toLowerCase()}`}
                previousLabel={`${family.singular} précédent`}
                nextLabel={`${family.singular} suivant`}
                items={family.items.map(course => ({
                  ...course,
                  ctaLabel: upcomingDiscoveryLabel(family, course),
                  slug: upcomingCoursePath(family, course),
                }))}
              />
            </div>
          </section>
        ))}
      </div>

      <AcademyJourney />

      <section className={styles.proofBar} data-home-proof aria-label="Chiffres et reconnaissances">
        <div className={styles.container}><div className={styles.proofGrid}>{proofItems.map(([value, label]) => <div key={value} data-home-proof-item><strong>{value}</strong><span>{label}</span></div>)}</div></div>
      </section>

      <CampusSection />
      <GoogleReviewsSection reviews={googleReviews} />
      <FaqDirectoryLink embedded id="questions-frequentes" theme="gold" />
    </div>
  );
}
