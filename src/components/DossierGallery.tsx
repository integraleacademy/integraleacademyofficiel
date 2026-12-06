'use client';

import Image from 'next/image';
import { useRef, useState } from 'react';
import type { PresentationDossier } from '@/data/presentation-dossiers';
import { BtsBrochureButton } from './BtsBrochureButton';
import identity from './BtsIdentity.module.css';
import { PlanningIcon } from './PlanningIcon';
import styles from './PresentationDossiers.module.css';

function DossierCard({ dossier }: { dossier: PresentationDossier }) {
  const { id, label, title, description, image, href, btsCode } = dossier;
  const isPdf = href.split('#')[0].endsWith('.pdf');
  return <article id={id} data-dossier-card data-bts={btsCode} className={`${styles.card} ${btsCode ? identity.identity : ''}`}>
    <div className={styles.coverWell}>
      <Image src={image} alt="" width={560} height={795} loading="lazy" sizes="(max-width: 520px) 76px, 138px" className={styles.cover} />
    </div>
    <div className={styles.cardCopy}>
      <div className={styles.cardHeading}>
        <p className={styles.cardLabel}>{label}</p>
        <h3>{title}</h3>
      </div>
      <p className={styles.summary}>{description}</p>
      {btsCode
        ? <BtsBrochureButton gallery code={btsCode} title={title} className={styles.cardAction}>Recevoir la brochure <PlanningIcon name="arrow" /></BtsBrochureButton>
        : <a className={styles.cardAction} href={href} target="_blank" rel="noopener noreferrer"
            aria-label={`${isPdf ? 'Consulter le dossier de présentation' : 'Consulter la fiche'} ${title} (${isPdf ? 'PDF, ' : ''}nouvel onglet)`}>
            {isPdf ? 'Lire le PDF' : 'Consulter la fiche'} <PlanningIcon name="arrow" className={styles.external} />
          </a>}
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
