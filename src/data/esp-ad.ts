import { RNCP_REVIEW_STATUS } from './certification-status';

const slug = 'esp-ad';
const heading = 'Équipier de sécurité privée';
const accent = 'armé de catégorie D';

export const espAd = {
  slug,
  path: `/certifications/${slug}`,
  acronym: 'ESP-AD',
  heading,
  accent,
  title: `${heading} ${accent}`,
  description: `ESP-AD, projet de titre en sécurité privée armée de catégorie D. Niveau 4 visé. ${RNCP_REVIEW_STATUS}`,
  equipment: 'Matraques, tonfas et aérosols',
  scope: 'Le projet ESP-AD concerne les missions de surveillance et de gardiennage pour lesquelles le port d’une arme de catégorie D est expressément autorisé.',
  logo: `/images/certifications/${slug}.webp`,
} as const;

// Le référentiel prévoit six domaines évalués ensemble, sans blocs capitalisables.
export const espAdDomains = [
  {
    number: 'DA 1', title: 'Préparation d’une mission armée', duration: '17 h',
    description: 'À partir de la demande d’un client, vous précisez le cadre de la mission de surveillance armée, le rôle de l’équipe et les besoins des personnes accueillies.',
    items: ['Lire une consigne de mission', 'Repérer les risques professionnels', 'Répartir les responsabilités au sein de l’équipe'],
    delivery: 'Étude de cas et présentation du dossier de mission.',
  },
  {
    number: 'DA 2', title: 'Surveillance et accueil', duration: '63 h',
    description: 'Vous accueillez les visiteurs et veillez au bon déroulement des activités sur un site ou lors d’un événement.',
    items: ['Accueillir et orienter le public', 'Assurer le contrôle des accès et les rondes', 'Tenir un poste de sécurité'],
    delivery: 'Mise en situation sur trois postes différents.',
  },
  {
    number: 'DA 3', title: 'Prévention des conflits', duration: '58 h',
    description: 'Un désaccord avec un visiteur, un malaise ou un incident sur le site peuvent interrompre une journée de travail. Vous apprenez à garder le dialogue et à solliciter une aide adaptée.',
    items: ['Reconnaître les signes de tension', 'Apaiser un échange difficile', 'Alerter et porter assistance'],
    delivery: 'Évaluation au cours des deux mises en situation.',
  },
  {
    number: 'DA 4', title: 'Armes de catégorie D et cadre d’intervention', duration: '52 h',
    description: 'Ce domaine couvre les équipements professionnels, les moyens de défense et les limites d’intervention. Le projet prévoit notamment les matraques, les tonfas et les aérosols incapacitants ou lacrymogènes.',
    items: ['Respecter les limites de la mission', 'Veiller à la sécurité des personnes', 'Justifier le caractère nécessaire et proportionné de ses décisions'],
    delivery: 'Mise en situation et justification individuelle devant le jury.',
  },
  {
    number: 'DA 5', title: 'Communication et comptes rendus', duration: '10 h',
    description: 'Votre collègue prend la relève. À partir de votre compte rendu, il doit comprendre ce qui s’est passé et ce qui reste à faire.',
    items: ['Distinguer les faits des témoignages', 'Rédiger une entrée de main courante', 'Transmettre les informations utiles aux partenaires et aux secours'],
    delivery: 'Évaluation des écrits et des échanges au fil des trois premières épreuves.',
  },
  {
    number: 'DA 6', title: 'Droit et déontologie', duration: '46 h',
    description: 'Vous situez les responsabilités de l’agent de sécurité privée et les droits des personnes dans des situations professionnelles courantes.',
    items: ['Connaître le cadre de la sécurité privée', 'Respecter les libertés individuelles', 'Préserver la confidentialité des informations'],
    delivery: 'Questionnaire individuel et observation du respect du droit pendant les mises en situation.',
  },
] as const;

export const espAdAssessments = [
  ['Étude de cas', 'Vous disposez de 60 minutes pour rédiger votre dossier de mission. La soutenance dure ensuite 15 minutes par groupe d’un à trois candidats.'],
  ['Surveillance d’un site', 'Vous passez successivement par l’accueil et le contrôle des accès, la ronde et le poste de sécurité. Le groupe dispose de 30 minutes.'],
  ['Gestion d’un incident', 'Vous participez à une mise en situation de 40 minutes par groupe. Vous avez ensuite 15 minutes pour rédiger votre propre compte rendu.'],
  ['Questionnaire individuel', 'Vous répondez à 40 questions en 40 minutes. Il faut au moins 24 bonnes réponses et avoir respecté le cadre juridique lors des trois premières épreuves.'],
] as const;
