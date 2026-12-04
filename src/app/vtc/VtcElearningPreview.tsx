'use client';

import Image from 'next/image';
import { useState } from 'react';
import experience from '@/components/ApsExperience.module.css';
import styles from './vtc.module.css';

// Captures du lecteur stagiaire de Gestion Stagiaires (7773f0c7), avec un profil de démonstration.
// Le catalogue correspondant est administré dans /admin/elearning/vtc.
const screens = {
  parcours: {
    src: '/images/vtc/experience/parcours.webp',
    title: 'Votre parcours stagiaire',
    description: 'Retrouvez vos modules, votre progression et le bouton pour reprendre la formation.',
    alt: 'Accueil de l’espace stagiaire VTC avec le bouton de démarrage du parcours et le suivi des modules.',
  },
  cours: {
    src: '/images/vtc/experience/plateforme.webp',
    title: 'Dans le cours « Préparer un itinéraire »',
    description: 'Dans le module H, vous apprenez à choisir un trajet et à expliquer ce choix au passager.',
    alt: 'Lecteur de cours VTC ouvert sur la leçon H.02 « Préparer un itinéraire », avec son illustration et son objectif.',
  },
} as const;

const views = [
  ['video', 'Extrait vidéo'],
  ['cours', 'Leçon illustrée'],
  ['parcours', 'Espace stagiaire'],
] as const;

type View = typeof views[number][0];

export function VtcElearningPreview() {
  const [view, setView] = useState<View>('video');
  const screen = view === 'video' ? null : screens[view];

  return <div id="extrait-vtc" className={experience.demoPreview} role="region" aria-label="Aperçu du parcours e-learning VTC">
    <div className={`${experience.browserBar} ${styles.previewBar}`}><span aria-hidden="true">● ● ●</span><span>Votre espace e-learning VTC</span></div>
    <div className={experience.slideChoices} role="group" aria-label="Choisir un aperçu du parcours VTC">
      {views.map(([key, label]) => <button key={key} type="button" aria-pressed={view === key} aria-controls="vtc-elearning-panel" onClick={() => setView(key)}>{label}</button>)}
    </div>
    <div id="vtc-elearning-panel">
      {screen ? <figure>
        <a href={screen.src} target="_blank" rel="noopener noreferrer" aria-label={`${screen.title} · agrandir la capture dans un nouvel onglet`}>
          <Image src={screen.src} width={1280} height={800} sizes="(max-width: 800px) 92vw, 780px" alt={screen.alt} />
        </a>
        <figcaption className={experience.slideCaption}>
          <h4>{screen.title}</h4><p>{screen.description}</p>
          <a href={screen.src} className={styles.textLink} target="_blank" rel="noopener noreferrer">Agrandir la capture ↗</a>
        </figcaption>
      </figure> : <figure className={styles.lessonFilm}>
        <video controls preload="none" playsInline poster="/videos/vtc/preparer-un-itineraire.webp" aria-label="Extrait du cours Préparer un itinéraire">
          <source src="/videos/vtc/preparer-un-itineraire.mp4" type="video/mp4" />
          <track kind="captions" src="/videos/vtc/preparer-un-itineraire.vtt" srcLang="fr" label="Français" default />
        </video>
        <figcaption className={experience.slideCaption}><h4>Préparer un itinéraire</h4><p>Un extrait de 45 secondes du module H.</p></figcaption>
      </figure>}
    </div>
  </div>;
}
