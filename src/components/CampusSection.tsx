import Image from 'next/image';
import Link from 'next/link';
import { CampusFormationTags } from './CampusFormationTags';
import { campusPhotos } from '@/data/campus-photos';
import { locations } from '@/data/locations';
import { destinationArtwork } from '@/data/siteIllustrations';
import { schoolVisitCampuses } from '@/lib/school-visit';
import styles from './CampusSection.module.css';

const coverSizes = '(max-width: 700px) 94vw, (min-width: 1600px) 710px, 47vw';

export function CampusSection({ showDirections = false }: { showDirections?: boolean } = {}) {
  return (
    <section className={styles.section} aria-labelledby="home-campus-title">
      <div className={styles.container}>
        <div className={styles.heading}>
          <h2 id="home-campus-title">{showDirections ? 'Préparer votre venue' : 'Nos centres de formation'}</h2>
          {showDirections && <Link href="/ecole">Découvrir notre école <span aria-hidden="true">↗︎</span></Link>}
        </div>
        <div className={styles.grid}>
          {locations.map(({ id, shortName, planningKey, address, detail, tags }) => {
            const artwork = destinationArtwork[planningKey];
            const photoCount = campusPhotos[id].length;
            const galleryHref = `#photos-${planningKey}`;
            const sessionsLabel = id === 'paris' ? 'Voir les sessions programmées à Paris' : 'Voir les dates sur la Côte d’Azur';
            return (
              <article key={id} id={`centre-${planningKey}`} className={styles.centre}>
                <Image {...artwork} width={1536} height={1024} sizes={coverSizes} className={id === 'paris' ? styles.parisArtwork : undefined} />
                <div className={styles.caption}>
                  <h3>{shortName}</h3>
                  <CampusFormationTags tags={tags} />
                  <p>{address}</p>
                  {showDirections && <p>{detail}</p>}
                  <Link href={showDirections ? galleryHref : '/ecole'} className={styles.photos} aria-label={showDirections ? `Voir les ${photoCount} photos du centre de ${schoolVisitCampuses[id]}` : undefined}>
                    {showDirections ? `Voir les ${photoCount} photos du centre` : 'Découvrir notre école'} <span aria-hidden="true">{showDirections ? '↓' : '→'}</span>
                  </Link>
                  <div className={styles.actions}>
                    <Link href={`/planning?lieu=${planningKey}#sessions`} aria-label={showDirections ? `Voir les sessions · ${shortName}` : undefined}>{showDirections ? 'Voir les sessions' : sessionsLabel} <span aria-hidden="true">→</span></Link>
                    {showDirections && <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`} target="_blank" rel="noopener noreferrer">Obtenir l’itinéraire <span aria-hidden="true">↗︎</span><span className="sr-only"> (nouvel onglet)</span></a>}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
