import { RNCP_REVIEW_STATUS } from '../certification-status';
import { espAd } from '../esp-ad';

export const espAdFaq = [
  {
    q: 'Le titre ESP-AD est-il déjà enregistré au RNCP ?',
    a: `Non. Le projet « ${espAd.title} » vise le niveau 4. ${RNCP_REVIEW_STATUS} La décision sur l’enregistrement et le niveau reste à venir.`,
    links: [{ href: espAd.path, label: 'Découvrir le projet ESP-AD' }],
  },
  {
    q: 'Quelle est la différence entre l’APS et l’ESP-AD ?',
    a: 'Les deux parcours abordent la surveillance humaine et le gardiennage. L’ESP-AD prévoit aussi les missions armées de catégorie D. Le projet cite les matraques, les tonfas et les aérosols incapacitants ou lacrymogènes. Il exclut les armes à feu.',
    links: [{ href: `${espAd.path}#metier`, label: 'Découvrir les missions de sécurité privée armée' }],
  },
  {
    q: 'Faut-il déjà avoir le TFP APS pour suivre le parcours ESP-AD ?',
    a: 'Le projet ne prévoit pas de diplôme préalable en sécurité. Il inclut les bases de la surveillance humaine et du gardiennage. L’accès reste soumis aux conditions administratives du CNAPS.',
    links: [{ href: `${espAd.path}#acces`, label: 'Consulter les prérequis envisagés' }],
  },
  {
    q: 'Combien de temps durerait la formation ESP-AD ?',
    a: 'Le programme prévoit 252 heures hors examen, dont 174 heures au centre de formation et 78 heures à distance. Les 6 heures de cas pratiques complémentaires sont comprises dans ce total.',
    links: [{ href: `${espAd.path}#competences`, label: 'Explorer les six domaines d’activité' }],
  },
  {
    q: 'Comment se déroulerait l’examen ESP-AD ?',
    a: 'Le projet prévoit une étude de cas avec soutenance, deux mises en situation et un questionnaire individuel. Chaque candidat doit valider les six domaines et obtenir la mention « apte » aux quatre épreuves.',
    links: [{ href: `${espAd.path}#evaluation`, label: 'Voir les quatre épreuves' }],
  },
  {
    q: 'Le titre ESP-AD autoriserait-il à lui seul une mission armée ?',
    a: 'Non. La qualification professionnelle, la carte professionnelle et l’autorisation administrative liée à la mission sont distinctes. Le projet concerne uniquement la catégorie D.',
    links: [{ href: `${espAd.path}#debouches`, label: 'Découvrir les métiers visés' }],
  },
  {
    q: 'Peut-on déjà s’inscrire à l’ESP-AD ou connaître les dates et le tarif ?',
    a: 'La fiche présente le projet en cours d’instruction. Les inscriptions ne sont pas ouvertes sur cette fiche. L’école n’annonce encore ni date ni tarif pour ce projet.',
    links: [{ href: `${espAd.path}#contact`, label: 'Contacter l’équipe au sujet de l’ESP-AD' }],
  },
];

export const cpiaaFaq = [
  {
    q: 'La certification est-elle déjà enregistrée au RNCP ?',
    a: 'La demande d’enregistrement au Répertoire national des certifications professionnelles pour le projet « Chef de produit en intelligence artificielle et automatisation » est en cours d’instruction par France compétences. L’enregistrement et le niveau visé dépendent d’une décision de France compétences. Aucun numéro RNCP n’est annoncé pour ce projet.\n\n' +
      'La fiche de l’école permet déjà d’examiner le métier préparé. Il s’agit de transformer un besoin utilisateur en produit, de décider des priorités, de coordonner sa réalisation puis d’en mesurer les résultats. Pour un dossier professionnel ou de financement, vérifiez le statut de la certification au moment de votre démarche.',
  },
  {
    q: 'Quel est le niveau demandé ?',
    a: 'Intégrale Academy vise le niveau 7 (Bac +5) pour la qualification à la sortie du parcours CPIAA. Ce niveau est demandé pour des responsabilités de pilotage d’un produit d’IA, du choix d’un cas d’usage à l’arbitrage de ses évolutions. France compétences se prononce sur le niveau en cas d’enregistrement.\n\n' +
      'Pour l’entrée dans le parcours, la fiche prévoit une certification de niveau 6 (Bac +3) dans l’un des domaines indiqués ou des acquis professionnels équivalents. Si vous avez déjà piloté un projet numérique, vous pouvez présenter une réalisation qui montre comment vous avez identifié le besoin, pris une décision et évalué les résultats.',
  },
  {
    q: 'Quels sont les prérequis ?',
    a: 'Le projet prévoit un accès avec une certification de niveau 6 (Bac +3) en numérique, management, commerce, marketing ou gestion de projet. Une expérience équivalente peut aussi être étudiée si elle démontre des compétences en conduite de projet, en analyse de besoins et en traitement de données.\n\n' +
      'L’admission envisagée associe un dossier, un entretien de positionnement et une étude de cas. Pour préparer votre dossier, choisissez un projet où vous pouvez expliquer le besoin utilisateur, interpréter un indicateur et justifier une priorité. La lecture d’une documentation technique en anglais figure aussi parmi les acquis attendus.',
  },
  {
    q: 'Combien de temps durera la formation ?',
    a: 'La rentrée du mastère est annoncée pour septembre 2027, à Paris et à Puget-sur-Argens. Le volume total d’heures et le calendrier détaillé restent à préciser. Le positionnement prévu servira à examiner les acquis en gestion de projet, en produit numérique et en exploitation des données. L’école communiquera les modalités et le calendrier avant tout engagement.\n\n' +
      'Si vous devez concilier le parcours avec un emploi, indiquez vos contraintes et votre objectif lors du premier échange. Vous pourrez ensuite comparer le calendrier proposé à vos disponibilités et au temps à consacrer aux dossiers de stratégie, de conception, de déploiement et de suivi du produit.',
  },
  {
    q: 'Les blocs pourront-ils être validés séparément ?',
    a: 'Dans le dispositif prévu, chaque bloc acquis pourrait être conservé et les quatre seraient nécessaires pour obtenir le titre complet. Ils couvrent la stratégie du produit, la validation de sa valeur auprès des utilisateurs, le pilotage du déploiement et le suivi de ses performances. Le projet ne prévoit aucune compensation entre ces acquis.\n\n' +
      'Les évaluations envisagées reposent sur des dossiers et des soutenances individuelles. Un candidat pourrait par exemple défendre le choix d’un prototype pour le bloc de conception, puis montrer comment il mesure l’adoption du produit dans le bloc consacré à la performance. Ces modalités restent celles du projet présenté par l’école.',
  },
  {
    q: 'Peut-on déjà s’inscrire ou utiliser son CPF ?',
    a: 'Vous pouvez dès maintenant demander des informations sur le projet CPIAA et faire le point sur votre profil. Le mastère est annoncé en alternance. Sa fiche permet de demander les modalités de candidature. Aucune offre CPF n’est annoncée pour ce projet.\n\n' +
      'Dans votre demande, indiquez le produit ou le projet numérique sur lequel vous avez travaillé, les responsabilités que vous souhaitez prendre et votre disponibilité. L’équipe pourra vous renseigner sur les prérequis prévus. Le calendrier, le statut de la certification et les financements effectivement disponibles seront à vérifier avant toute inscription.',
  },
];

export const eiagFaq = [
  {
    q: 'La certification est-elle déjà enregistrée au RNCP ?',
    a: 'Le parcours « Expert en ingénierie de l’intelligence artificielle générative » est un projet d’Intégrale Academy. Sa demande d’enregistrement au Répertoire national des certifications professionnelles est en cours d’instruction par France compétences. L’école n’annonce actuellement ni enregistrement acquis ni numéro RNCP pour ce projet.\n\n' +
      'Vous pouvez déjà consulter les compétences envisagées, de la conception d’une architecture à l’exploitation d’un système génératif. Si vous devez justifier d’une qualification reconnue auprès d’un employeur ou d’un financeur, vérifiez le statut sur la fiche de l’école et dans le répertoire de France compétences au moment de constituer votre dossier.',
  },
  {
    q: 'Quel est le niveau demandé ?',
    a: 'Le projet EIAG vise une qualification de niveau 7 (Bac +5) à l’issue du parcours. Elle correspond aux responsabilités techniques décrites dans la fiche, comme choisir une architecture, justifier sa fiabilité et organiser son exploitation. Le niveau reconnu dépendra de la décision de France compétences.\n\n' +
      'Le niveau envisagé pour candidater est le niveau 6 (Bac +3) dans un domaine technique pertinent, avec une possibilité d’accès sur réalisations professionnelles équivalentes. Le projet prépare à des fonctions d’ingénierie en intelligence artificielle générative. Le titre protégé d’ingénieur diplômé relève d’un autre diplôme.',
  },
  {
    q: 'Quels sont les prérequis ?',
    a: 'La fiche prévoit une certification de niveau 6 (Bac +3) en informatique, développement logiciel, science des données ou mathématiques appliquées. Des réalisations techniques peuvent également établir des acquis équivalents. Les bases attendues comprennent Python, les API, la manipulation de données, les probabilités, les statistiques et l’apprentissage automatique.\n\n' +
      'L’admission envisagée comprend un dossier, un entretien et une étude de cas technique. Préparez un projet dont vous pouvez expliquer le code, les données utilisées, la gestion des versions et la manière de reproduire les essais. La capacité à lire une documentation technique en anglais fait aussi partie des prérequis annoncés.',
  },
  {
    q: 'Combien de temps durera la formation ?',
    a: 'La rentrée du mastère est annoncée pour septembre 2027, à Paris et à Puget-sur-Argens. Le volume horaire et les dates détaillées restent à préciser. Le positionnement prévu examinera vos acquis en développement, en données et en apprentissage automatique. L’organisation définitive sera communiquée avant toute contractualisation.\n\n' +
      'Pour estimer la place que le parcours pourrait prendre dans votre agenda, signalez votre disponibilité pour les travaux techniques individuels. Le projet prévoit notamment de réaliser un système, d’en présenter une démonstration, d’en évaluer la fiabilité et d’expliquer comment il serait maintenu après son déploiement.',
  },
  {
    q: 'Les blocs pourront-ils être validés séparément ?',
    a: 'Le dispositif envisagé distingue quatre blocs capitalisables. Ils couvrent l’architecture et les données, le développement des composants génératifs, l’évaluation de la fiabilité et de la sécurité, puis le déploiement et le suivi en exploitation. Pour obtenir le titre complet, le projet prévoit de valider chacun des quatre blocs, sans compensation.\n\n' +
      'Les évaluations prévues portent sur des réalisations identifiables. Une étude d’architecture permettrait de défendre les choix de conception, tandis qu’une démonstration et des résultats d’essais permettraient d’étayer le fonctionnement du système. Les conditions définitives seront à vérifier lors de la publication de l’offre.',
  },
  {
    q: 'Peut-on déjà s’inscrire ou utiliser son CPF ?',
    a: 'Vous pouvez prendre contact avec l’école au sujet du projet EIAG et de l’adéquation de votre profil. Le mastère est annoncé en alternance. Vous pouvez demander les modalités de candidature depuis sa fiche. Aucune offre CPF n’est annoncée pour ce projet.\n\n' +
      'Pour obtenir une réponse adaptée, indiquez votre formation, les outils que vous utilisez et un projet que vous avez développé ou évalué. L’équipe pourra vous préciser les acquis attendus pour le positionnement. Vous pourrez examiner le calendrier et les options de financement lorsque l’offre sera publiée.',
  },
];
