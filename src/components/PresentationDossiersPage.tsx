import Image from 'next/image';
import Link from 'next/link';
import type { PresentationDossier } from '@/data/presentation-dossiers';
import { Apply } from './AcademicCourseLayout';
import { AdviserContactPanel, BtsQuestionsPanel } from './AdviserContactPanel';
import adviser from './BtsMosExperience.module.css';
import { DossierGallery } from './DossierGallery';
import { PlanningIcon } from './PlanningIcon';
import styles from './PresentationDossiers.module.css';

type Props = {
  variant: 'professional' | 'bts';
  dossiers: readonly PresentationDossier[];
};

export function PresentationDossiersPage({ variant, dossiers }: Props) {
  const isBts = variant === 'bts';
  const hero = isBts ? {
    edition: 'Brochures · Rentrée 2027',
    title: 'Les BTS', emphasis: 'en alternance',
    image: '/images/formation-scenes-manuel/bts-campus-mixte.webp',
  } : {
    edition: 'Brochures · Édition 2027',
    title: 'Les formations', emphasis: 'professionnelles',
    image: '/images/formation-scenes-manuel/aps-atelier-radio.webp',
  };

  return <div className={styles.page} data-collection={variant}>
    <section className={styles.hero} aria-labelledby="collection-title">
      <div className={`page-container ${styles.heroInner}`}>
        <div className={styles.heroCopy}>
          <p className={styles.edition}>{hero.edition}</p>
          <h1 id="collection-title">{hero.title} <em>{hero.emphasis}</em></h1>
          <div className={styles.actions}>
            <a className={styles.primary} href="#dossiers">Voir les brochures <PlanningIcon name="arrow" className={styles.down} /></a>
            {!isBts && <Link className={styles.secondary} href="/bts#formations-bts">Recevoir une brochure BTS <PlanningIcon name="arrow" /></Link>}
          </div>
        </div>
        <div className={styles.heroArt}>
          <Image src={hero.image} alt="" width={1536} height={1024} priority sizes="(max-width: 720px) 94vw, (min-width: 1520px) 660px, 44vw" />
        </div>
      </div>
    </section>

    <DossierGallery dossiers={dossiers} isBts={isBts} />

    <div className={adviser.page}>
      <section className={`${adviser.section} ${adviser.admission}`} aria-labelledby="dossier-contact-title">
        <div className={`${adviser.container} ${styles.adviserInner}`}>
          {isBts ? (
            <BtsQuestionsPanel titleId="dossier-contact-title" emailHref="mailto:aurelie@integraleacademy.com?subject=Question%20sur%20un%20BTS">
              Aurélie BAYARD-CHAUSSEZ, responsable des BTS, vous accompagne dans le choix de votre BTS et la préparation de votre candidature pour septembre 2027. Vous pouvez aussi la contacter pour une entrée tardive en 2026.
            </BtsQuestionsPanel>
          ) : (
            <AdviserContactPanel audience="professional">
              <p className={adviser.eyebrow}>Votre projet de formation</p>
              <h2 id="dossier-contact-title">Vos questions ont<br /><span>un visage</span></h2>
              <p>Cassandre MENARD, responsable commerciale, vous renseigne sur les prérequis, les dates de session et le financement de votre formation.</p>
              <Apply href="/planning">Voir le planning</Apply>
            </AdviserContactPanel>
          )}
        </div>
      </section>
    </div>
  </div>;
}
