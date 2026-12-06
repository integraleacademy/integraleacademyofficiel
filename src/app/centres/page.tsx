import { CampusSection } from '@/components/CampusSection';
import { SchoolGallery } from '@/app/ecole/SchoolGallery';
import { CampusExplorer } from './CampusExplorer';
import { FaqDirectoryLink } from '@/components/FaqDirectoryLink';
import { TrainingReferenceContact } from '@/components/TrainingReferenceLayout';
import { locations } from '@/data/locations';
import { INFORMATION_REQUEST_URL } from '@/lib/contact-request';
import { createPageMetadata } from '@/lib/seo';
import styles from './centres.module.css';

export const metadata = createPageMetadata('/centres');

export default function CentresPage() {
  return <>
    <div className={styles.overview}>
      <CampusExplorer />
      <CampusSection showDirections />
      <section className={styles.gallerySection} aria-labelledby="centres-photos-title">
        <div className={styles.galleryInner}>
          <h2 id="centres-photos-title">Nos centres <em>en images</em></h2>
          <div className={styles.galleries}>
            {locations.map(({ id, planningKey }) => (
              <SchoolGallery key={id} campus={id} id={`photos-${planningKey}`} compact />
            ))}
          </div>
        </div>
      </section>
    </div>
    <FaqDirectoryLink embedded compact theme="gold" id="questions-frequentes" />
    <TrainingReferenceContact
      schoolStyle
      description="Cassandre vous renseigne sur les formations proposées à Paris et à Puget-sur-Argens. Elle vous aide à choisir une session et à préparer votre venue."
      href={INFORMATION_REQUEST_URL}
    />
  </>;
}
