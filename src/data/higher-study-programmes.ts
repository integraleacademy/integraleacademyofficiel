import type { CourseContent } from './announced-course-content';
import type { UpcomingCourse } from './upcoming-trainings';

type CourseId = Extract<UpcomingCourse['anchorId'], `bachelor-${string}` | `mastere-${string}`>;
type Workshop = { shortTitle: string; exercise: string; skills?: readonly string[] };
type StudyGuide = {
  atSchool: string; inCompany: string; employers: string; project: string;
  prepare: readonly string[]; workshops: readonly Workshop[];
};

const guides: Record<CourseId, StudyGuide> = {
  'bachelor-dms': {
    atSchool: 'Vous préparez le DESP et le SSIAP 3 à Puget-sur-Argens. Vous chiffrez une prestation de sécurité et étudiez, à partir de plans, la sécurité incendie d’un établissement.',
    inCompany: 'Avec votre maître d’apprentissage, vous pouvez suivre un contrat de sécurité, préparer le planning d’une équipe ou participer au suivi d’un service incendie.',
    employers: 'Agences de sécurité privée, services internes de sécurité, établissements recevant du public et immeubles de grande hauteur.',
    project: 'Présentez un projet qui associe l’organisation d’une prestation de sécurité et le suivi d’un service incendie.',
    prepare: [
      'Pièce d’identité', 'Photo d’identité', 'Copie de la carte Vitale', 'CV', 'Lettre de motivation',
      'Copie du diplôme ou de la certification de niveau 5 ou 4',
      'Pour le niveau 4 uniquement, justificatifs d’au moins 3 ans d’expérience en sécurité privée (certificats de travail ou attestations d’employeur)',
    ],
    workshops: [
      { shortTitle: 'Direction d’agence', exercise: 'Un client ajoute une ronde de nuit. Calculez les heures et le coût de revient, puis présentez un devis révisé en expliquant son incidence sur la marge.' },
      { shortTitle: 'Service incendie', exercise: 'L’exploitant souhaite modifier le cloisonnement d’une salle. Annotez le plan et préparez un avis sur les dégagements, la circulation et l’accès aux équipements.' },
    ],
  },
  'bachelor-eirc': {
    atSchool: 'Vous comparez des sources datées, ordonnez des observations et rédigez une note qui distingue les faits établis des questions encore ouvertes.',
    inCompany: 'Dans une équipe de veille ou de défense, vous pouvez préparer une revue de sources et mettre à jour une chronologie pour faciliter la relève.',
    employers: 'Cellules de veille, équipes de réponse aux incidents et services chargés de la sécurité des systèmes d’information.',
    project: 'Préparez un exemple de veille ou de synthèse et expliquez comment vous avez vérifié vos sources.',
    prepare: ['Un CV présentant votre parcours', 'Une courte présentation de votre projet', 'Un exemple de veille, de chronologie ou de synthèse'],
    workshops: [
      { shortTitle: 'Sources', exercise: 'Comparez deux signalements sur un même événement. Notez leur origine et leur date, puis consignez les faits corroborés dans une fiche de veille.' },
      { shortTitle: 'Chronologie', exercise: 'Deux comptes rendus donnent des horaires différents. Placez les observations sur une frise, attribuez chaque horaire à sa source et signalez les écarts.' },
      { shortTitle: 'Transmission', exercise: 'Une équipe prend la relève. Rédigez une note de situation qui précise les faits établis, ce qui reste incertain et les vérifications à poursuivre.' },
    ],
  },
  'mastere-chef-de-produit-ia': {
    atSchool: 'Vous partez d’un besoin utilisateur, préparez un prototype et présentez les choix de l’équipe produit à partir des retours d’essai.',
    inCompany: 'Au sein d’une équipe produit ou transformation, vous pouvez organiser des entretiens utilisateurs, suivre une expérimentation et proposer les prochaines priorités.',
    employers: 'Éditeurs de logiciels, cabinets de conseil et équipes produit ou transformation numérique.',
    project: 'Choisissez un besoin utilisateur que vous avez étudié. Expliquez le problème, les solutions envisagées et les indicateurs qui permettraient de les départager.',
    prepare: ['Un CV avec vos expériences en produit ou en gestion de projet', 'Le diplôme ou les expériences que vous souhaitez faire valoir', 'Une réalisation présentant un besoin utilisateur et vos décisions'],
    workshops: [
      { shortTitle: 'Stratégie', skills: ['Décrire un besoin utilisateur et le processus concerné.', 'Comparer les usages envisageables et leurs coûts.', 'Défendre les priorités d’une feuille de route.'], exercise: 'Un service client veut réduire le temps consacré au tri. Comparez deux possibilités d’automatisation et recommandez laquelle essayer en premier.' },
      { shortTitle: 'Conception', skills: ['Décrire le parcours utilisateur et les exigences.', 'Faire essayer un prototype et recueillir les retours.', 'Définir les critères permettant de valider la solution.'], exercise: 'Faites tester une maquette de classement des demandes. Relevez les hésitations et les erreurs, puis proposez une modification à expérimenter.' },
      { shortTitle: 'Déploiement', skills: ['Répartir le travail entre les équipes métier et techniques.', 'Arbitrer les priorités et les aléas de réalisation.', 'Organiser la mise en service et accompagner les utilisateurs.'], exercise: 'Une fonctionnalité prend du retard lors d’un lancement pilote. Présentez ce qui peut être livré, les dépendances et la façon de recueillir les retours.' },
      { shortTitle: 'Performance', skills: ['Suivre l’adoption, la valeur et la qualité du produit.', 'Analyser les écarts et les retours du support.', 'Argumenter une décision d’évolution ou de retrait.'], exercise: 'Le traitement des demandes s’accélère mais les reprises augmentent. Comparez ces deux indicateurs et proposez la suite de l’expérimentation.' },
    ],
  },
  'mastere-ingenierie-ia-generative': {
    atSchool: 'Vous concevez un assistant documentaire, comparez ses réponses aux sources et présentez les résultats de vos essais avant la mise en service.',
    inCompany: 'Avec une équipe logicielle ou données, vous pouvez documenter un corpus, comparer les résultats de plusieurs versions et suivre leur qualité en exploitation.',
    employers: 'Éditeurs de logiciels, équipes de développement et de données, directions numériques et sociétés de conseil.',
    project: 'Présentez une réalisation technique en précisant les données utilisées, vos choix de conception et la manière dont vous avez évalué le résultat.',
    prepare: ['Un CV présentant votre parcours technique', 'Le diplôme ou les réalisations techniques que vous souhaitez faire valoir', 'Un exemple de projet documenté et de résultats d’essai'],
    workshops: [
      { shortTitle: 'Architecture', skills: ['Traduire le besoin métier en exigences vérifiables.', 'Identifier les données utilisables et leurs limites.', 'Comparer des architectures en fonction du coût et des usages.'], exercise: 'Une équipe souhaite interroger sa documentation interne. Comparez deux architectures et justifiez vos choix à partir du corpus disponible et du délai de réponse attendu.' },
      { shortTitle: 'Développement', skills: ['Adapter les composants génératifs au besoin retenu.', 'Relier les documents de référence et les interfaces.', 'Documenter la configuration pour reproduire un essai.'], exercise: 'Présentez un assistant qui retrouve un document de référence. Montrez comment un collègue peut reproduire le même essai et comparer la réponse à sa source.' },
      { shortTitle: 'Qualification', skills: ['Établir un jeu de questions de référence.', 'Vérifier la justesse des réponses et documenter les limites.', 'Motiver une décision de mise en service.'], exercise: 'Comparez les réponses de l’assistant avec celles attendues. Identifiez les questions sans réponse dans le corpus et consignez les limites observées.' },
      { shortTitle: 'Exploitation', skills: ['Planifier une livraison et le retour à la version précédente.', 'Suivre la qualité, les délais de réponse et les coûts.', 'Transmettre les consignes de suivi à l’équipe.'], exercise: 'Une nouvelle version répond mieux à certaines questions, mais plus lentement. Préparez un bilan comparatif et les consignes de suivi.' },
    ],
  },
};

export function higherStudyGuide(id: UpcomingCourse['anchorId']) {
  return Object.prototype.hasOwnProperty.call(guides, id) ? guides[id as CourseId] : undefined;
}

export function higherStudyUnits(detail: CourseContent, guide: StudyGuide) {
  return detail.units.map((unit, index) => {
    const workshop = guide.workshops[index];
    return { ...unit, ...workshop, items: workshop.skills ?? unit.items ?? [] };
  });
}
