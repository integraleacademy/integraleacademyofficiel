'use client';

import Image from 'next/image';
import { useRef, useState } from 'react';
import { brochureSpreadHref, type PresentationDossier } from '@/data/presentation-dossiers';
import identity from './BtsIdentity.module.css';
import { PlanningIcon } from './PlanningIcon';
import styles from './PresentationDossiers.module.css';

function DossierCard({ dossier }: { dossier: PresentationDossier }) {
  const { id, label, title, description, image, href, btsCode, coverCalendar } = dossier;
  return <article id={id} data-dossier-card data-bts={btsCode} className={`${styles.card} ${btsCode ? identity.identity : ''}`}>
    <div className={styles.coverWell}>
      <span className={styles.cover}>
        <Image src={image} alt="" width={560} height={795} loading="lazy" sizes="(max-width: 520px) 76px, 138px" />
        {coverCalendar && <svg viewBox="0 0 540 766" aria-hidden="true">
          <rect x="194" y="641" width="149" height="58" fill="#08162f" />
          <text x="202" y="666" fontSize="21" fontWeight="bold" fill="#fff">
            {coverCalendar.count ? coverCalendar.count + (coverCalendar.count === 1 ? ' session' : ' sessions') : 'Calendrier'}
          </text>
          <text x="202" y="689" fontSize="12" fill="#d6e4ef">{coverCalendar.count ? 'en ' + coverCalendar.years : 'en page 6'}</text>
        </svg>}
      </span>
    </div>
    <div className={styles.cardCopy}>
      <div className={styles.cardHeading}>
        <p className={styles.cardLabel}>{label}</p>
        <h3 id={dossier.alternateId}>{title}</h3>
      </div>
      <p className={styles.summary}>{description}</p>
      <div className={styles.cardLinks}>
        <a className={styles.cardAction} href={brochureSpreadHref(href)} target="_blank" rel="noopener noreferrer"
          aria-label={`Consulter la brochure ${label}, ${title} en doubles pages (PDF, nouvel onglet)`}>
          Consulter la brochure <PlanningIcon name="arrow" className={styles.external} />
        </a>
        {btsCode && <a className={styles.download} href={href} download aria-label={`Télécharger le PDF original du ${label}`}>
          Télécharger le PDF original
        </a>}
      </div>
    </div>
  </article>;
}

function searchable(text: string) {
  return text.toLocaleLowerCase('fr').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/œ/g, 'oe').replace(/[^a-z0-9]+/g, ' ').trim();
}

export function DossierGallery({ dossiers, isBts }: { dossiers: readonly PresentationDossier[]; isBts: boolean }) {
  const [query, setQuery] = useState('');
  const input = useRef<HTMLInputElement>(null);
  const terms = searchable(query).split(' ').filter(Boolean);
  const visible = dossiers.filter(({ label, title, description }) => {
    const text = searchable(`${label} ${title} ${description}`);
    const compactLabel = searchable(label).replace(/ /g, '');
    return terms.every(term => text.includes(term) || compactLabel.includes(term));
  });

  function clearSearch() {
    setQuery('');
    input.current?.focus({ preventScroll: true });
  }

  return <section id="dossiers" className={styles.catalogue} aria-labelledby="catalogue-title">
    <div className="page-container">
      <div className={styles.toolbar}>
        <div>
          <h2 id="catalogue-title">{isBts ? 'Quel BTS vous intéresse ?' : 'Quelle formation vous intéresse ?'}</h2>
          <p className={styles.resultCount} role="status" aria-atomic="true">{visible.length} {visible.length > 1 ? 'brochures' : 'brochure'}{terms.length > 0 && ` sur ${dossiers.length}`}</p>
        </div>
        <div className={styles.search} role="search" aria-label="Recherche de brochures">
          <PlanningIcon name="search" />
          <input type="search" ref={input} value={query} onChange={event => setQuery(event.target.value)} aria-label="Rechercher une brochure" placeholder={isBts ? 'Rechercher un BTS…' : 'Rechercher une formation…'} aria-controls="brochures" />
          {query && <button type="button" className={styles.clear} onClick={clearSearch} aria-label="Effacer la recherche">×</button>}
        </div>
      </div>
      <div id="brochures" className={styles.grid}>
        {visible.map(dossier => <DossierCard key={dossier.id} dossier={dossier} />)}
      </div>
      {visible.length === 0 && <div className={styles.empty}>
        <p>Aucune brochure ne correspond à votre recherche.</p>
        <button type="button" onClick={clearSearch}>Afficher toutes les brochures <PlanningIcon name="arrow" /></button>
      </div>}
    </div>
  </section>;
}
