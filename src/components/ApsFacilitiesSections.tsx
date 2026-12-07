import { PlanningIcon } from './PlanningIcon';
import { campusPhotos } from '@/data/campus-photos';
import { TrainingSchoolWelcome } from './TrainingCampusVisit';
import { CourseTeamBanner } from './CourseTeamBanner';
import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { listApsPhotos } from '@/lib/aps-gallery-data';
import type { BtsArtworkCode } from '@/data/btsIllustrations';
import type { ApsPhoto } from '@/lib/aps-gallery';
import styles from './ApsFacilitiesSections.module.css';

const equipment = [
  ['video', 'Vidéoprotection', 'Consulter les images et observer les accès.'],
  ['alarm', 'SSI & alarme intrusion', 'Recevoir une alerte et appliquer la procédure.'],
  ['radio', 'Radios & téléphone', 'Transmettre une consigne claire et coordonner.'],
  ['screen', 'Main courante électronique', 'Tracer les événements et rendre compte.'],
  ['shield', 'PTI / DATI', 'Prendre en main la protection du travailleur isolé.'],
  ['route', 'Parcours de ronde', 'Contrôler les points sensibles et lever le doute.'],
] as const;

function EquipmentIcon({ kind }: { kind: typeof equipment[number][0] }) {
  return <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {kind === 'video' ? <><rect x="5" y="7" width="30" height="23" rx="3"/><path d="M20 7v23M5 18h30M14 35h12M20 30v5"/></>
      : kind === 'alarm' ? <><rect x="8" y="4" width="24" height="32" rx="3"/><path d="M13 10h14v8H13zM14 24h2m8 0h2m-12 5h2m8 0h2"/></>
      : kind === 'radio' ? <><rect x="11" y="14" width="18" height="23" rx="3"/><path d="M14 14V3m10 11V9M16 20h8m-8 5h8m-8 5h4"/><path d="M21 3c5 0 9 4 9 8"/></>
      : kind === 'screen' ? <><rect x="4" y="6" width="32" height="24" rx="3"/><path d="M14 36h12m-6-6v6M10 13h5m5 0h9M10 19h5m5 0h9M10 25h5m5 0h9"/></>
      : kind === 'shield' ? <><path d="m20 3 14 6v10c0 9-14 18-14 18S6 28 6 19V9Z"/><path d="M20 12v9m0 5h.01"/></>
      : <><circle cx="9" cy="9" r="4"/><circle cx="31" cy="31" r="4"/><path d="M13 9h12c12 0 12 13 0 13H15c-12 0-12 9 0 9h12"/></>}
  </svg>;
}

const securityPhotos = [
  { src: '/images/aps/experience/pc-centre.webp', alt: 'Le véritable poste central de sécurité d’Intégrale Academy : poste informatique, écran de surveillance, SSI, alarme et moyens de communication', title: 'Votre PC sécurité, au centre de formation.' },
  { src: '/images/aps/experience/pc-alarme.webp', alt: 'Déclencheur manuel d’alarme incendie dans le centre Intégrale Academy', title: 'Des équipements à manipuler.' },
  { src: '/images/aps/experience/pc-extincteurs.webp', alt: 'Extincteurs pédagogiques du centre de formation Intégrale Academy', title: 'Du matériel pour pratiquer.' },
];
const workshopPhotos = [campusPhotos.puget[1], campusPhotos.puget[4], campusPhotos.puget[5]];
const workshopActivities = [
  ['screen', 'Travail sur écran', 'Présenter un dossier et commenter les documents avec la promotion.'],
  ['people', 'Travail en équipe', 'Répartir les rôles et construire une réponse commune.'],
  ['search', 'Études de cas', 'Analyser les pièces d’un dossier et repérer les informations utiles.'],
  ['calendar', 'Organisation', 'Planifier un projet et suivre ses échéances.'],
  ['clock', 'Préparation orale', 'S’entraîner à présenter ses choix dans le temps imparti.'],
  ['check', 'Bilan de pratique', 'Relire un travail avec le formateur et identifier les progrès à faire.'],
] as const;


export async function ApsFacilitiesSections({ course = 'aps', children }: { course?: 'aps' | `bts-${BtsArtworkCode}`; children?: ReactNode } = {}) {
  const isMos = course === 'bts-mos';
  const btsCode = course === 'aps' ? undefined : course.slice(4);
  const isWorkshop = course !== 'aps' && !isMos;
  const practiceId = isWorkshop ? `ateliers-${btsCode}` : 'pc-securite';
  const practicePhotos = isWorkshop ? workshopPhotos : securityPhotos;
  const schoolId = `ecole-${btsCode ?? 'aps'}`;
  const mosEquipmentDescriptions = [
    'Analyser une situation et organiser la surveillance des accès.',
    'Préparer les consignes et coordonner la réponse à une alerte.',
    'Transmettre les consignes et accompagner les équipes sur le terrain.',
    'Exploiter les événements pour suivre la qualité d’une prestation.',
    'Intégrer la protection des agents dans l’organisation du service.',
    'Préparer les contrôles, analyser les anomalies et proposer des améliorations.',
  ];
  const { photos } = await listApsPhotos();
  const uploadedSchoolPhotos = photos.filter(photo => photo.gallery === 'ecole');
  const schoolPhotos: ApsPhoto[] = uploadedSchoolPhotos.length ? uploadedSchoolPhotos : [
    { id: 'salle-aps', gallery: 'ecole', slot: 1, src: btsCode ? '/images/campus/salle-lumineuse.webp' : '/images/campus/salle-formation.webp', caption: 'Des espaces pour apprendre ensemble.' },
    { id: 'accueil-aps', gallery: 'ecole', slot: 2, src: '/images/campus/accueil-centre.webp', caption: 'Un accueil, une équipe.' },
    { id: 'pause-aps', gallery: 'ecole', slot: 3, src: '/images/campus/espace-detente.webp', caption: 'Une pause entre deux ateliers.' },
  ];
  return <>
    <section id={practiceId} aria-labelledby={`${practiceId}-title`} className={`${styles.section} ${styles.security}`}>
      <div className="page-container">
        <div className={styles.heading}>
          <div><p className={styles.eyebrow}>Au cœur de votre centre de formation</p><h2 id={`${practiceId}-title`}>{isWorkshop ? 'Vos ateliers de BTS.' : 'Un PC sécurité équipé.'}<br /><em>Chez Intégrale Academy</em></h2></div>
          <p>{isWorkshop ? `Sur le campus de Puget-sur-Argens, les salles de cours et de réunion accueillent les travaux du BTS ${btsCode?.toUpperCase()}. Vous y analysez des dossiers, préparez vos présentations et mettez en commun vos expériences en entreprise.` : isMos ? 'Sur le campus de Puget-sur-Argens, le poste central de sécurité permet de relier les outils du terrain au management : préparer les consignes, organiser les moyens, coordonner les agents et analyser les événements. Ces équipements accompagnent les mises en situation du parcours en présentiel.' : 'À Puget-sur-Argens, notre centre dispose de son propre poste central de sécurité et de matériel pédagogique dédié. Vous vous entraînerez à observer, donner l’alerte et coordonner une intervention, avec les outils de vos futures missions.'}</p>
        </div>
        <div className={styles.pcGallery} role="group" aria-label={isWorkshop ? 'Les espaces de travail du campus de Puget-sur-Argens' : 'Photos du PC sécurité et du matériel Intégrale Academy'}>
          {practicePhotos.map((photo, index) => <figure key={photo.src} className={index === 0 ? `${styles.pcPhoto} ${styles.pcMainPhoto}` : styles.pcPhoto}>
            <Image src={photo.src} alt={photo.alt} fill sizes={index === 0 ? '(max-width: 700px) 92vw, 65vw' : '(max-width: 700px) 44vw, 35vw'} />
            <figcaption>{index === 0 ? <><span>{photo.title}</span><small>Intégrale Academy · Puget-sur-Argens</small></> : photo.title}</figcaption>
          </figure>)}
        </div>
        <div className={styles.equipment}>
          {(isWorkshop
            ? workshopActivities.map(([kind, title, description]) => ({ title, description, icon: <PlanningIcon name={kind} /> }))
            : equipment.map(([kind, title, description], i) => ({ title, description: isMos ? mosEquipmentDescriptions[i] : description, icon: <EquipmentIcon kind={kind} /> }))
          ).map(({ title, description, icon }) => <article key={title}><span className={styles.equipmentIcon}>{icon}</span><div><h3>{title}</h3><p>{description}</p></div></article>)}
        </div>
        {course === 'aps' && <details className={styles.regulationNote}><summary>Les équipements pédagogiques prévus pour la formation APS <span aria-hidden="true">+</span></summary><p>Le poste central de sécurité et les moyens de surveillance font partie des équipements prévus par l’<a href="https://www.legifrance.gouv.fr/loda/id/JORFTEXT000050398597" target="_blank" rel="noopener noreferrer">article 12 de l’arrêté du 23 octobre 2024</a>.</p></details>}
        {children}
      </div>
    </section>
    <CourseTeamBanner />
    <TrainingSchoolWelcome id={schoolId} photos={schoolPhotos} description={btsCode ? `Depuis 2018, notre équipe vous accueille à Puget-sur-Argens. En BTS ${btsCode.toUpperCase()}, vous retrouvez votre promotion dans une école à taille humaine : des salles de cours, des espaces pour travailler ensemble et une équipe qui suit votre projet pendant les deux années. Le parcours 100 % en ligne conserve ses cours en direct en visioconférence.` : 'Depuis 2018, notre équipe vous accueille à Puget-sur-Argens. Des salles de cours aux espaces de pratique, vous apprenez dans une école à taille humaine.'}
      groupLabel={btsCode ? 'Votre parcours BTS' : 'Par session APS'} groupSize={btsCode ? '2 ans' : '12 maximum'}
      extraFooter={btsCode && <a href="#experience">L’iPad et Londres <span aria-hidden="true">↓</span></a>} />
  </>;
}
