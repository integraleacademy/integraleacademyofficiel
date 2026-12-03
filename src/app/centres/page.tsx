import { CampusSection } from '@/components/CampusSection';
import { SchoolGallery } from '@/app/ecole/SchoolGallery';
import { CatalogueHero } from '@/components/CatalogueHero';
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
      <CatalogueHero
        id="centres-title"
        title={<>Nos centres sur la Côte d’Azur <em>et à Paris</em></>}
        description="Retrouvez les formations, les dates et les informations d’accès de chaque centre. Notre école principale se situe à Puget-sur-Argens. Le DESP et les deux mastères en intelligence artificielle sont proposés à Paris et à Puget-sur-Argens."
        artwork={{ src: '/images/campus/accueil-centre.webp', alt: 'L’accueil du centre Intégrale Academy à Puget-sur-Argens.' }}
        actions={[{ label: 'Centre Côte d’Azur', href: '#centre-cote-azur' }, { label: 'Centre de Paris', href: '#centre-paris' }]}
      />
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
