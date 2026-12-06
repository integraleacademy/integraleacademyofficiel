import Image from 'next/image';
import Link from 'next/link';
import { BtsQuestionsPanel } from '@/components/AdviserContactPanel';
import { BtsBrochureButton } from '@/components/BtsBrochureButton';
import adviser from '@/components/BtsMosExperience.module.css';
import { BtsTrainingComparisonModal } from '@/components/BtsTrainingComparisonModal';
import { CatalogueHero } from '@/components/CatalogueHero';
import { CourseJourney } from '@/components/CourseJourney';
import { PlanningIcon } from '@/components/PlanningIcon';
import { TrainingReferenceCampus } from '@/components/TrainingReferenceLayout';
import { btsApplicationUrl } from '@/data/admissions';
import { btsHighlights } from '@/data/bts-highlights';
import { btsExpandedCourses } from '@/data/btsExpanded';
import { btsArtwork } from '@/data/btsIllustrations';
import { btsRhythms, type BtsCode } from '@/data/btsRhythms';
import { originalArtwork } from '@/data/originalArtwork';
import { createPageMetadata } from '@/lib/seo';
import identity from '@/components/BtsIdentity.module.css';
import styles from './bts.module.css';

export const metadata = createPageMetadata('/bts');

export default function BtsPage() {
  return <>
    <CatalogueHero
      id="bts-title"
      title={<>Choisissez votre BTS <em>en alternance</em></>}
      description="De la sécurité au commerce, de l’immobilier à la gestion de PME, préparez un diplôme d’État de niveau bac +2 en deux ans. Suivez les cours à Puget-sur-Argens ou en visioconférence selon le parcours."
      artwork={originalArtwork['bts-ndrc-parcours']}
      actions={[{ label: 'Découvrir les sept BTS', href: '#formations-bts' }, { label: 'Candidater', href: btsApplicationUrl() }]}
    />
    <section id="formations-bts" aria-labelledby="catalogue-bts-title" className={styles.catalogue} tabIndex={-1}>
      <div className={`page-container ${styles.directory}`}>
        <header className={styles.catalogueHeading}>
          <h2 id="catalogue-bts-title">Quel BTS <em>vous correspond&nbsp;?</em></h2>
          <BtsTrainingComparisonModal items={btsHighlights} className={styles.compare} />
        </header>
        <nav className={styles.directoryLinks} aria-label="Accès aux BTS par domaine">
          {btsHighlights.map((bts) => (
            <Link key={bts.visual} href={`#bts-${bts.visual}`} className={identity.identity} data-bts={bts.visual}>
              <span className={styles.directoryCode}>{bts.shortTitle}<span aria-hidden="true">↓</span></span>
              <span className={styles.domain}>{bts.category}</span>
            </Link>
          ))}
        </nav>
      </div>
      {btsHighlights.map((bts) => {
        const artwork = btsArtwork[bts.visual];
        const rhythm = btsRhythms[bts.visual.toUpperCase() as BtsCode];
        return (
          <article key={bts.slug} id={`bts-${bts.visual}`} aria-labelledby={`titre-${bts.visual}`}
            className={`${styles.band} ${identity.identity}`} data-bts={bts.visual} tabIndex={-1}>
            <div className={`page-container ${styles.bandInner}`}>
              <div className={styles.bandCopy}>
                <h3 id={`titre-${bts.visual}`}>
                  <span className={styles.bandCode}>{bts.shortTitle}</span>
                  <span className={styles.degreeName}>{bts.title}</span>
                </h3>
                <p className={styles.description}>{bts.description}</p>
                <dl className={styles.facts}>
                  <div><dt>Rythme d’alternance</dt><dd>{rhythm.description}</dd></div>
                  <div>
                    <dt>Exemples de métiers</dt>
                    <dd><ul>{btsExpandedCourses[bts.visual].jobs.slice(0, 2).map(job => <li key={job}>{job}</li>)}</ul></dd>
                  </div>
                </dl>
                <div className={styles.bandActions}>
                  <Link href={bts.slug} className={styles.discover} data-academy-action="training">
                    Découvrir le {bts.shortTitle} <PlanningIcon name="arrow" />
                  </Link>
                  <BtsBrochureButton code={bts.visual} title={bts.title} className={styles.requestBrochure}>
                    <PlanningIcon name="book" />Recevoir la brochure<span className="sr-only"> du {bts.shortTitle}</span>
                  </BtsBrochureButton>
                  <Link href="#formations-bts" className={styles.back}>Tous les BTS <span aria-hidden="true">↑</span></Link>
                </div>
              </div>
              <Link href={bts.slug} className={styles.bandArt} aria-label={`Voir la fiche du ${bts.shortTitle}`}>
                <Image src={artwork.src} alt={artwork.alt} width={960} height={640}
                  sizes="(max-width: 700px) 26vw, (max-width: 1520px) 43vw, 620px" />
              </Link>
            </div>
          </article>
        );
      })}
    </section>
    <CourseJourney course="bts-overview">
      <section id="alternance-bts" className={styles.alternance} aria-labelledby="alternance-title">
        <div className="page-container">
          <h2 id="alternance-title">Entre l’école <em>et l’entreprise</em></h2>
          <div className={styles.rhythms}>
            <article><h3>BTS MOS</h3><p>{btsRhythms.MOS.description}</p></article>
            <article><h3>BTS MCO, NDRC, CI, PI, CG et GPME</h3><p>{btsRhythms.MCO.description}</p></article>
            <article><h3>Votre candidature</h3><p>Vous pouvez candidater même si vous cherchez encore une entreprise. Si l’école accepte votre dossier, vous recevrez un e-mail pour confirmer votre place.</p><Link href={btsApplicationUrl()}>Je candidate <span aria-hidden="true">→</span></Link></article>
          </div>
          <Link className={styles.funding} href="/financements#alternance">Financer mon BTS <span aria-hidden="true">→</span></Link>
        </div>
      </section>
    </CourseJourney>
    <TrainingReferenceCampus compact />
    <div className={adviser.page}>
      <section id="contact-bts" className={`${adviser.section} ${adviser.admission}`} aria-labelledby="contact-bts-title">
        <div className={`${adviser.container} ${styles.contactInner}`}>
          <BtsQuestionsPanel titleId="contact-bts-title" emailHref="mailto:aurelie@integraleacademy.com?subject=Question%20sur%20un%20BTS">
            Vous hésitez entre deux BTS&nbsp;? Aurélie BAYARD-CHAUSSEZ, responsable des BTS, vous aide à choisir une spécialité et un rythme adaptés à votre projet. Vous pouvez aussi la contacter pour préparer votre candidature et votre recherche d’entreprise.
          </BtsQuestionsPanel>
        </div>
      </section>
    </div>
  </>;
}
