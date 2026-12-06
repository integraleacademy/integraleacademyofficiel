import Image from 'next/image';
import Link from 'next/link';
import type { PresentationDossier } from '@/data/presentation-dossiers';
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
    description: 'Consultez les brochures de nos BTS pour comparer les programmes, le rythme d’alternance et les débouchés de chaque formation.',
    image: '/images/formation-scenes-manuel/bts-campus-mixte.webp',
    otherLabel: 'Brochures pro', otherHref: '/dossiersfc',
  } : {
    edition: 'Brochures · Édition 2027',
    title: 'Les formations', emphasis: 'professionnelles',
    description: 'Sécurité privée, sécurité incendie ou conduite VTC. Retrouvez les programmes, les prérequis et les financements dans nos brochures en libre accès.',
    image: '/images/formation-scenes-manuel/aps-atelier-radio.webp',
    otherLabel: 'Brochures BTS', otherHref: '/dossiersbts',
  };

  return <div className={styles.page} data-collection={variant}>
    <section className={styles.hero} aria-labelledby="collection-title">
      <div className={`page-container ${styles.heroInner}`}>
        <div className={styles.heroCopy}>
          <p className={styles.edition}>{hero.edition}</p>
          <h1 id="collection-title">{hero.title} <em>{hero.emphasis}</em></h1>
          <p className={styles.intro}>{hero.description}</p>
          <div className={styles.actions}>
            <a className={styles.primary} href="#dossiers">Voir les brochures <PlanningIcon name="arrow" className={styles.down} /></a>
            <Link className={styles.secondary} href={hero.otherHref}>{hero.otherLabel} <PlanningIcon name="arrow" /></Link>
          </div>
        </div>
        <div className={styles.heroArt}>
          <Image src={hero.image} alt="" width={1536} height={1024} priority sizes="(max-width: 720px) 94vw, (min-width: 1520px) 660px, 44vw" />
        </div>
      </div>
    </section>

    <DossierGallery dossiers={dossiers} isBts={isBts} />

    <section className={styles.nextStep} aria-labelledby="next-step-title">
      <div className={`page-container ${styles.nextInner}`}>
        <div>
          <p className={styles.kicker}>{isBts ? 'Admissions BTS' : 'Votre projet de formation'}</p>
          <h2 id="next-step-title">{isBts ? <>Préparez votre <em>candidature.</em></> : <>Besoin d’aide pour <em>choisir&nbsp;?</em></>}</h2>
          <p className={styles.nextCopy}>{isBts
            ? 'Retrouvez les dates et le dossier de candidature pour la rentrée 2027. Pour une entrée tardive en 2026, contactez l’équipe BTS.'
            : 'Vérifiez les prochaines dates ou échangez avec notre équipe pour choisir la formation qui correspond à votre projet.'}</p>
        </div>
        <div className={styles.actions}>
          {isBts
            ? <a className={styles.primary} href="https://admissions.integraleconnect.com/" target="_blank" rel="noopener noreferrer">Accéder aux admissions 2027 <PlanningIcon name="arrow" className={styles.external} /></a>
            : <>
              <Link className={styles.primary} href="/planning">Voir le planning <PlanningIcon name="calendar" /></Link>
              <Link className={styles.secondary} href="/contact">Être conseillé <PlanningIcon name="arrow" /></Link>
            </>}
        </div>
      </div>
    </section>
  </div>;
}
