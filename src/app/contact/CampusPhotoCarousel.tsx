'use client';

import Image from 'next/image';
import { useId, useRef, useState, type KeyboardEvent } from 'react';
import { campusPhotos } from '@/data/campus-photos';
import { locations } from '@/data/locations';
import { schoolVisitCampuses, type SchoolVisitCampus } from '@/lib/school-visit';
import { GalleryIcon, usePhotoViewer } from '../ecole/SchoolGallery';
import styles from './contact.module.css';

const pugetReception = {
  src: '/images/campus/campus-accueil.jpg', width: 1600, height: 1200, title: 'L’accueil de l’école',
  alt: 'L’accueil de Puget-sur-Argens avec les fauteuils jaunes et le logo Intégrale Academy',
};
const centrePhotos = { puget: [pugetReception, ...campusPhotos.puget], paris: campusPhotos.paris };
const covers = {
  puget: { hero: pugetReception, card: campusPhotos.puget[3] },
  paris: { hero: campusPhotos.paris[1], card: campusPhotos.paris[0] },
};

export function ContactCampusGallery() {
  const [campus, setCampus] = useState<SchoolVisitCampus>('puget');
  const galleryId = useId();

  return <div className={styles.heroGallery} data-contact-reveal>
    <div className={styles.campusChooser} role="group" aria-label="Choisir le centre à découvrir">
      {locations.map(({ id }) => <button key={id} type="button" aria-controls={galleryId}
        aria-pressed={campus === id} onClick={() => setCampus(id)}>{schoolVisitCampuses[id]}</button>)}
    </div>
    <div id={galleryId}><CampusPhotoCarousel key={campus} campus={campus} hero /></div>
  </div>;
}

export function CampusPhotoCarousel({ campus, hero = false }: { campus: SchoolVisitCampus; hero?: boolean }) {
  const city = schoolVisitCampuses[campus];
  const cover = covers[campus][hero ? 'hero' : 'card'];
  const photos = [cover, ...centrePhotos[campus].filter(photo => photo.src !== cover.src)];
  const [active, setActive] = useState(0);
  const track = useRef<HTMLDivElement>(null);
  const trackId = useId();
  const { open, viewer } = usePhotoViewer(campus, photos);

  function show(index: number) {
    const node = track.current;
    if (!node) return;
    const next = (index + photos.length) % photos.length;
    const slide = node.children[next] as HTMLElement;
    node.scrollTo({ left: slide.offsetLeft, behavior: 'instant' });
    setActive(next);
  }

  function handleKey(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === 'ArrowLeft') show(active - 1);
    else if (event.key === 'ArrowRight') show(active + 1);
    else if (event.key === 'Home') show(0);
    else if (event.key === 'End') show(photos.length - 1);
    else return;
    event.preventDefault();
  }

  return <>
    <div className={hero ? styles.heroCenter : styles.campusPhoto} role="group" aria-roledescription="carrousel" aria-label={`Photos du centre de ${city}`} onKeyDown={handleKey}>
      <div id={trackId} className={styles.photoTrack} ref={track} tabIndex={0} role="group" aria-label={`Diaporama de ${city}`}
        onScroll={event => {
          const node = event.currentTarget;
          if (node.scrollWidth) setActive(Math.max(0, Math.min(photos.length - 1, Math.round(node.scrollLeft * photos.length / node.scrollWidth))));
        }}>
        {photos.map((photo, index) => <div key={photo.src} className={styles.photoSlide}>
          <Image src={photo.src} alt={photo.alt} fill draggable={false} priority={hero && index === 0}
            sizes={hero ? '(max-width: 860px) 94vw, (min-width: 1520px) 780px, 52vw' : '(max-width: 760px) 94vw, (min-width: 1520px) 680px, 46vw'} />
        </div>)}
      </div>
      <button type="button" className={styles.previousPhoto} aria-controls={trackId} aria-label={`Photo précédente du centre de ${city}`} onClick={() => show(active - 1)}><GalleryIcon kind="previous" /></button>
      <button type="button" className={styles.nextPhoto} aria-controls={trackId} aria-label={`Photo suivante du centre de ${city}`} onClick={() => show(active + 1)}><GalleryIcon kind="next" /></button>
      <div className={styles.photoCaption}>
        {hero ? <>
          <strong>{photos[active].title}</strong>
          <a href={`#centre-${campus}`} aria-label={`Accès et formations du centre de ${city}`}>Accès au centre <span aria-hidden="true">↓</span></a>
        </> : <strong>{photos[active].title}</strong>}
        <span className={hero ? 'sr-only' : styles.photoCount} aria-live="polite" aria-atomic="true"><span className="sr-only">Photo </span>{active + 1} / {photos.length}</span>
      </div>
      {!hero && <button type="button" className={styles.expandPhoto} aria-label={`Agrandir la photo de ${city}`} onClick={event => open(active, event.currentTarget)}><GalleryIcon kind="expand" /></button>}
    </div>
    {viewer}
  </>;
}
