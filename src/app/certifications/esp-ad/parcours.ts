import type { IllustratedJourneyContent } from '@/components/ApsJourney';
import { espAd } from '@/data/esp-ad';
import { originalArtwork } from '@/data/originalArtwork';

export const journey = {
  id: 'parcours-esp-ad', name: espAd.acronym, theme: 'blue',
  eyebrow: 'Votre parcours · Projet ESP-AD',
  heading: ['Votre parcours en', 'sécurité privée armée'],
  steps: [
    {
      label: 'Votre projet', title: 'Je débute dans la sécurité. Puis-je suivre ce parcours ?',
      description: 'Oui. Le projet associe les bases de la surveillance humaine et du gardiennage aux responsabilités propres aux missions armées de catégorie D. Aucun diplôme en sécurité n’est exigé au départ.',
      link: 'Vérifier les prérequis', href: '#acces',
    },
    {
      label: 'Votre formation', title: 'Comment se répartissent les 252 heures ?',
      description: 'Le parcours alterne des cours en ligne et des séances au centre de formation. Les heures d’examen s’ajoutent à ce total.',
      link: 'Voir la répartition des heures', href: '#hybride',
    },
    {
      label: 'L’immersion terrain', title: 'Comment rendre compte d’un incident ?',
      description: 'Pendant un exercice, vous décrivez la situation à un collègue. À la fin de la séance, vous comparez ce qu’il a compris avec ce que vous avez observé.',
      link: 'Découvrir les mises en situation', href: '#pratique',
    },
    {
      label: 'Votre prochain chapitre', title: 'Que permettrait ce titre ?',
      description: 'La demande d’enregistrement au RNCP est en cours d’instruction. L’exercice du métier restera soumis aux autorisations propres à chaque mission.',
      link: 'Découvrir les débouchés', href: '#debouches',
    },
  ],
  opening: {
    image: { ...originalArtwork['aps-arrivee'], alt: 'Un formateur accueille une future stagiaire à l’entrée du centre de formation.' },
    heading: ['Vos débuts', 'dans la sécurité privée'],
    note: 'Un parcours envisagé pour les débutants et les personnes en reconversion.',
  },
  study: {
    value: '6', label: ['domaines', 'd’activité'],
    panels: [['À distance', '78 heures de cours en ligne.'], ['En présentiel', '174 heures au centre de formation.']],
  },
  practice: {
    heading: ['Un message', 'à transmettre'],
    image: { ...originalArtwork['aps-atelier-radio'], alt: 'Des stagiaires échangent par radio pendant un atelier.' },
    note: 'Quelles informations votre collègue a-t-il retenues ?',
  },
  outcome: {
    code: espAd.acronym, role: [espAd.heading, espAd.accent],
    heading: ['Du projet', 'au métier'],
    links: [
      ['01 · L’examen', 'Les quatre épreuves', 'Découvrir l’évaluation', '#evaluation'],
      ['02 · Le métier', 'Les emplois visés', 'Où exercer ?', '#debouches'],
    ],
    action: { href: '#contact', label: 'Poser une question sur le projet' },
  },
} as const satisfies IllustratedJourneyContent;

export const missions = [
  {
    title: 'Effectuer une ronde en mission armée',
    description: 'Sur un site où le port d’une arme de catégorie D est autorisé pour la mission, les équipiers effectuent leur ronde et signalent les anomalies au poste de sécurité.',
    illustration: { src: '/images/formation-scenes-manuel/esp-ad-ronde.webp', alt: 'Deux équipiers de sécurité privée armés de catégorie D en ronde sur le parvis d’une entreprise.' },
  },
  {
    title: 'Accueillir les visiteurs',
    description: 'À l’entrée d’un site, l’équipier vérifie les accès et indique à chaque visiteur où se rendre.',
    illustration: originalArtwork['aps-mission-acces'],
  },
  {
    title: 'Prévenir les accidents',
    description: 'Une fuite d’eau peut rendre une allée glissante. L’équipier prévient les personnes qui circulent et avertit le service concerné.',
    illustration: originalArtwork['aps-mission-prevention'],
  },
  {
    title: 'Travailler au poste de sécurité',
    description: 'Le collègue en ronde communique ses observations. Au poste, l’équipier consigne les faits et les horaires dans la main courante.',
    illustration: originalArtwork['aps-pc-pedagogique'],
  },
  {
    title: 'Apaiser les tensions',
    description: 'Quand un visiteur conteste une décision, l’équipier prend le temps de l’écouter et lui explique les règles du site.',
    illustration: { src: '/images/aps/experience/atelier-conflit.webp', alt: 'Une agente de sécurité discute avec un visiteur dans un hall.' },
  },
  {
    title: 'Passer le relais',
    description: 'À la fin de son service, l’équipier transmet à la relève les événements de la journée et les demandes encore en attente.',
    illustration: { src: '/images/aps/manuel/equipe.webp', alt: 'Deux agents échangent des consignes devant un bâtiment.' },
  },
] as const;

export const situations = [
  {
    icon: '§', title: 'Un client demande une présence armée',
    text: 'En groupe, vous étudiez la demande du client. Vous expliquez au formateur pourquoi cette demande ne suffit pas à autoriser le port d’une arme de catégorie D.',
    illustration: { src: '/images/formation-scenes-manuel/esp-ad-atelier.webp', alt: 'Un formateur et deux stagiaires discutent d’une mission armée au centre de formation. Le matériel pédagogique est posé sur la table.' },
  },
  {
    icon: '⇥', title: 'Un visiteur conteste un refus d’accès',
    text: 'À l’entrée d’une salle de spectacle, un visiteur s’impatiente. L’agente écoute sa demande, lui explique la règle d’accès et l’oriente vers l’accueil de l’organisateur.',
    illustration: { src: '/images/formation-scenes-manuel/aps-mission-incident.webp', alt: 'Une agente de sécurité échange avec un visiteur à l’entrée d’une salle de spectacle.' },
  },
  {
    icon: '✚', title: 'Une personne fait un malaise',
    text: 'Dans le hall d’une entreprise, une personne a besoin d’aide. L’équipe prévient les secours et les accueille sur place. L’agent consigne ensuite les faits et les horaires dans la main courante.',
    illustration: { src: '/images/formation-scenes-manuel/aps-mission-secours.webp', alt: 'Un agent accueille les secours dans le hall d’une entreprise.' },
  },
] as const;
