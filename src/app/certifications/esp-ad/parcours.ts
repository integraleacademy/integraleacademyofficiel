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
    title: 'Patrouiller en binôme dans un parc de bureaux',
    description: 'Après plusieurs intrusions, deux équipiers armés patrouillent sur le parvis et dans les espaces communs. Ils recueillent les signalements des salariés et alertent le poste de sécurité en cas d’incident.',
    illustration: { src: '/images/formation-scenes-manuel/esp-ad-ronde.webp', alt: 'Deux équipiers de sécurité privée armés de catégorie D en ronde sur le parvis d’une entreprise.' },
  },
  {
    title: 'Contrôler les accès à une plateforme logistique',
    description: 'L’entrepôt reçoit des marchandises de valeur. À l’entrée du site, une agente armée vérifie que les chauffeurs et les prestataires sont autorisés à accéder aux quais.',
    illustration: { src: '/images/formation-scenes-manuel/esp-ad-logistique.webp', alt: 'Une agente de sécurité armée échange avec un chauffeur devant une plateforme logistique.' },
  },
  {
    title: 'Veiller sur le public d’un concert',
    description: 'Un binôme armé veille sur le public pendant le spectacle. Une spectatrice signale des menaces dans la foule. L’un des équipiers reste auprès d’elle et prévient le responsable de la sécurité.',
    illustration: { src: '/images/formation-scenes-manuel/esp-ad-concert.webp', alt: 'Un équipier de sécurité armé de catégorie D écoute une spectatrice dans une salle de concert.' },
  },
  {
    title: 'Garder un site industriel de nuit',
    description: 'À la suite de dégradations, l’usine renforce sa surveillance de nuit. L’agent armé assure la garde des bâtiments et rend compte des incidents au poste de sécurité.',
    illustration: { src: '/images/formation-scenes-manuel/esp-ad-industrie.webp', alt: 'Un agent de sécurité armé communique par radio devant les bâtiments d’une usine à la tombée de la nuit.' },
  },
  {
    title: 'Apaiser un conflit dans un grand magasin',
    description: 'Un client menace une vendeuse après un refus de remboursement. L’agente armée engage le dialogue pour apaiser la tension et s’assure que la vendeuse est en sécurité.',
    illustration: { src: '/images/formation-scenes-manuel/esp-ad-commerce.webp', alt: 'Une agente de sécurité armée dialogue avec un client et une vendeuse dans un grand magasin.' },
  },
  {
    title: 'Protéger les visiteurs et les œuvres d’une exposition',
    description: 'Pour une exposition de pièces rares, le musée confie la surveillance des salles à des équipiers armés. Ils veillent à la sécurité des visiteurs et préviennent les dégradations.',
    illustration: { src: '/images/formation-scenes-manuel/esp-ad-exposition.webp', alt: 'Un agent de sécurité armé de catégorie D surveille une salle d’exposition en présence de visiteurs.' },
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
