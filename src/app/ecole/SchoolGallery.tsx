'use client';

import Image from 'next/image';
import { useEffect, useId, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { campusPhotos } from '@/data/campus-photos';
import { PARIS_ADDRESS, PUGET_ADDRESS } from '@/data/locations';
import { schoolVisitCampuses, type SchoolVisitCampus } from '@/lib/school-visit';
import school from './ecole.module.css';
import styles from './school-gallery.module.css';

export function GalleryIcon({ kind }: { kind: 'expand' | 'next' | 'previous' | 'close' }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={kind === 'expand' ? 'M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5' : kind === 'next' ? 'm9 5 7 7-7 7' : kind === 'previous' ? 'm15 5-7 7 7 7' : 'm6 6 12 12M6 18 18 6'} /></svg>;
}

type GalleryPhoto = { src: string; width: number; height: number; title: string; alt: string };

export function usePhotoViewer(campus: SchoolVisitCampus, photos: readonly GalleryPhoto[] = campusPhotos[campus]) {
  const [selected, setSelected] = useState<number | null>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  function open(index: number, button: HTMLButtonElement) { opener.current = button; setSelected(index); }
  function close() { setSelected(null); requestAnimationFrame(() => opener.current?.focus({ preventScroll: true })); }

  const viewer = selected !== null && createPortal(
    <PhotoDialog campus={campus} photos={photos} selected={selected} onSelect={setSelected} onClose={close} />, document.body,
  );
  return { open, viewer };
}

export function SchoolCampusCover({ campus, title, description }: {
  campus: SchoolVisitCampus;
  title: string;
  description: string;
}) {
  const { open, viewer } = usePhotoViewer(campus);
  const photos = campusPhotos[campus];
  const photo = photos[0];

  return <article className={styles.cover}>
    <button type="button" className={styles.coverPhoto} onClick={event => open(0, event.currentTarget)}
      aria-label={`Voir les ${photos.length} photos du centre de ${schoolVisitCampuses[campus]}`}>
      <Image src={photo.src} alt={photo.alt} width={photo.width} height={photo.height}
        sizes="(max-width: 700px) 94vw, (min-width: 1500px) 680px, 46vw" />
      <span><GalleryIcon kind="expand" />Voir les {photos.length} photos</span>
    </button>
    <div className={styles.coverCopy}>
      <h3>{title}</h3>
      <address>{campus === 'paris' ? PARIS_ADDRESS : PUGET_ADDRESS}</address>
      <p>{description}</p>
    </div>
    {viewer}
  </article>;
}

export function SchoolGallery({ campus, id = 'photos', compact = false }: { campus: SchoolVisitCampus; id?: string; compact?: boolean }) {
  const photos = campusPhotos[campus];
  const previews = compact ? photos : photos.slice(0, 5);
  const address = campus === 'paris' ? PARIS_ADDRESS : PUGET_ADDRESS;
  const thumbnailSizes = compact
    ? '(max-width: 520px) 94vw, (max-width: 899px) 48vw, (min-width: 1600px) 340px, 24vw'
    : '(max-width: 800px) 50vw, 25vw';
  const { open, viewer } = usePhotoViewer(campus);

  return <section id={id} className={compact ? styles.compact : `${school.page} ${school.section} ${styles.gallery}`} aria-labelledby={`${id}-title`}>
    <div className={compact ? undefined : school.container}>
      {compact ? <h3 id={`${id}-title`} className={styles.campusName}>{schoolVisitCampuses[campus]}</h3> : <div className={school.sectionHeading}>
        {campus === 'paris' ? (
          <h2 id={`${id}-title`}>Le centre de <em>Paris</em> en images</h2>
        ) : <>
          <div><p className={school.eyebrow}>À l’intérieur du centre · Puget-sur-Argens</p><h2 id={`${id}-title`}>Votre quotidien,<br /><em>à l’école</em></h2></div>
          <p>Des salles pour apprendre, des espaces pour échanger et un coin pour souffler. Découvrez les lieux qui vous accueillent pendant votre formation.</p>
        </>}
      </div>}
      <div className={styles.mosaic}>
        {previews.map((photo, index) => <button key={photo.src} type="button" className={styles.photo} onClick={event => open(index, event.currentTarget)} aria-label={`Agrandir : ${photo.title}`}>
          <Image src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} sizes={!compact && index === 0 ? '(max-width: 800px) 100vw, 50vw' : thumbnailSizes} />
          <span className={styles.photoCaption}>{photo.title}<GalleryIcon kind="expand" /></span>
        </button>)}
      </div>
      <div className={styles.galleryFooter}><p>{address}</p><button type="button" onClick={event => open(0, event.currentTarget)}>Voir les {photos.length} photos <GalleryIcon kind="expand" /></button></div>
    </div>
    {viewer}
  </section>;
}

function PhotoDialog({ campus, photos, selected, onSelect, onClose }: { campus: SchoolVisitCampus; photos: readonly GalleryPhoto[]; selected: number; onSelect: (index: number) => void; onClose: () => void }) {
  const titleId = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const photo = photos[selected];
  const previous = () => onSelect((selected - 1 + photos.length) % photos.length);
  const next = () => onSelect((selected + 1) % photos.length);
  useEffect(() => {
    const node = dialog.current;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    node?.showModal();
    return () => { node?.close(); document.body.style.overflow = overflow; };
  }, []);
  return <dialog ref={dialog} className={styles.dialog} aria-labelledby={titleId} onCancel={event => { event.preventDefault(); onClose(); }} onClick={event => { if (event.target === event.currentTarget) onClose(); }} onKeyDown={event => {
    if (event.key === 'ArrowRight') { event.preventDefault(); next(); }
    if (event.key === 'ArrowLeft') { event.preventDefault(); previous(); }
  }}>
    <div className={styles.dialogHeader}><div><p>Intégrale Academy · {schoolVisitCampuses[campus]}</p><h2 id={titleId}>Le centre en images</h2></div><button type="button" onClick={onClose} aria-label="Fermer les photos" autoFocus><GalleryIcon kind="close" /></button></div>
    <figure>
      <div className={styles.fullPhoto}
        onPointerDown={event => {
          touchStart.current = event.isPrimary && event.pointerType === 'touch' ? { x: event.clientX, y: event.clientY } : null;
        }}
        onPointerCancel={() => { touchStart.current = null; }}
        onPointerUp={event => {
          const start = touchStart.current;
          touchStart.current = null;
          if (!start) return;
          const distance = event.clientX - start.x;
          if (Math.abs(distance) < 45 || Math.abs(distance) <= Math.abs(event.clientY - start.y)) return;
          if (distance < 0) next(); else previous();
        }}>
        <Image key={photo.src} src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} sizes="(max-width: 1120px) 95vw, 1080px" draggable={false} />
      </div>
      <figcaption className={styles.dialogFooter}>
        <div aria-live="polite" aria-atomic="true"><strong>{photo.title}</strong><span>Photo {selected + 1} sur {photos.length}</span></div>
        <div className={styles.photoNavigation}><button type="button" onClick={previous} aria-label="Photo précédente"><GalleryIcon kind="previous" /></button><button type="button" onClick={next} aria-label="Photo suivante"><GalleryIcon kind="next" /></button></div>
      </figcaption>
    </figure>
  </dialog>;
}
