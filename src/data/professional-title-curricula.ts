import type { TrainingProgramUnit } from '@/components/TrainingProgramExplorer';

export type ProfessionalUnit = TrainingProgramUnit & {
  shortTitle: string;
  items: readonly string[];
  exercise: string;
  assessment: string;
};

export type ProfessionalCurriculum = {
  heading: string;
  tools: string;
  company: string;
  profile: string;
  units: readonly [ProfessionalUnit, ProfessionalUnit, ...ProfessionalUnit[]];
  plannedDelivery?: { format: string; calendar: string };
  duration: string;
  exam: readonly (readonly [name: string, duration: string, task: string])[];
};

export const professionalCurricula = {
  fpa: {
    heading: 'De la conception d’un atelier au suivi des apprenants',
    tools: 'Vous préparez un déroulé de séance, un support vidéo et une grille d’évaluation. Vous testez vos consignes avec un groupe et reprenez les étapes qui ont posé problème.',
    company: 'Dans un organisme de formation ou le service formation d’une entreprise, vous préparez et animez des séances avec un tuteur. Vous conservez des exemples de travaux et de retours pour votre dossier technique.',
    profile: 'Quel savoir-faire souhaitez-vous transmettre et à quel public ? Préparez un exemple tiré de votre métier. L’équipe fera le point avec vous sur votre expérience, votre projet et votre aisance avec les outils numériques.',
    plannedDelivery: {
      format: 'Le parcours prévu associe des séances au centre de formation à Puget-sur-Argens, du tutorat à distance et des mises en pratique en entreprise.',
      calendar: 'Les dates, le rythme et le tarif en formation continue restent à confirmer. Les candidatures en ligne ne sont pas encore ouvertes. Le service admissions peut déjà étudier votre projet avec vous.',
    },
    units: [
      { number: 'CCP 1', shortTitle: 'Conception', title: 'Concevoir et préparer une formation', delivery: 'Progression et scénario pédagogiques',
        items: ['Clarifier la demande, le niveau de départ et les compétences à acquérir.', 'Organiser les étapes du parcours entre ateliers, travail à distance et accompagnement.', 'Créer les supports, les exercices et les critères de réussite.'],
        exercise: 'Un service veut former ses nouvelles recrues à l’accueil téléphonique. Prévoyez une démonstration, un jeu de rôle et un exercice à distance.',
        assessment: 'Vous justifiez la progression choisie et montrez comment chaque activité répond au besoin de départ.' },
      { number: 'CCP 2', shortTitle: 'Animation', title: 'Animer une séance et évaluer les acquis', delivery: 'Animation et évaluation',
        items: ['Faire participer le groupe en variant les méthodes et les supports.', 'Observer les réalisations et expliquer les résultats à chaque participant.', 'Repérer une difficulté et proposer une autre façon de s’exercer.'],
        exercise: 'Après une démonstration, deux participants sautent une étape. Faites-leur expliquer leur raisonnement, adaptez la consigne et observez le nouvel essai.',
        assessment: 'Le jury examine vos choix d’animation, vos critères d’évaluation et la réponse apportée à une difficulté réelle.' },
      { number: 'CCP 3', shortTitle: 'Accompagnement', title: 'Accompagner les apprenants tout au long du parcours', delivery: 'Entretiens et tutorat à distance',
        items: ['Accueillir chaque adulte et définir avec lui ses objectifs de progression.', 'Organiser des points de suivi, y compris à distance, et mobiliser les bons interlocuteurs.', 'Relier les compétences acquises au projet professionnel de la personne.'],
        exercise: 'Une participante ne rend plus ses exercices en ligne. Préparez un entretien, convenez ensemble d’une étape de reprise et fixez un point de suivi.',
        assessment: 'Vous expliquez comment vous avez adapté le parcours et vérifié les progrès de la personne accompagnée.' },
      { number: 'CCP 4', shortTitle: 'Qualité et RSE', title: 'Améliorer ses pratiques et agir en formateur responsable', delivery: 'Qualité et responsabilité sociale des entreprises',
        items: ['Appliquer les règles de la formation et du métier enseigné, en tenant compte des besoins d’accessibilité.', 'Suivre les évolutions du métier et actualiser les ressources pédagogiques.', 'Analyser une séance vécue et évaluer les effets des changements apportés.'],
        exercise: 'Plusieurs stagiaires ont eu du mal à lire une fiche. Revoyez sa présentation, faites-la tester et notez ce qui a changé.',
        assessment: 'Le jury s’appuie sur vos exemples de veille et d’analyse de pratique pour apprécier la qualité et la responsabilité de vos choix.' },
    ],
    duration: '3 h',
    exam: [
      ['Mise en situation professionnelle', '55 min', 'À partir d’un sujet tiré au sort, vous préparez pendant 45 minutes l’analyse d’une situation que vous avez vécue. Vous la présentez ensuite au jury en 10 minutes.'],
      ['Entretien technique', '20 min', 'Vous répondez aux questions du jury sur votre manière d’accompagner les apprenants, notamment à distance.'],
      ['Présentation du dossier technique et questions', '1 h 35', 'Pour chacun des quatre chapitres, vous présentez vos travaux et expliquez vos choix. Le jury vous interroge après chaque présentation.'],
      ['Entretien final', '10 min', 'Vous échangez avec le jury sur votre pratique du métier, notamment à partir de votre dossier professionnel.'],
    ],
  },
  payroll: {
    heading: 'Du relevé d’heures au bulletin de paie',
    tools: 'Vous rapprochez un contrat, un relevé de temps et un bulletin. Un tableau de contrôle vous permet de retrouver l’origine d’un écart.',
    company: 'Dans un service paie ou un cabinet comptable, vous pouvez collecter les variables du mois et préparer les contrôles avec votre tuteur.',
    profile: 'Vous aimez travailler avec des chiffres et vérifier un résultat. Décrivez, par exemple, une situation où vous avez repéré une erreur ou suivi un dossier confidentiel.',
    units: [
      { number: 'CCP 1', shortTitle: 'Bulletin', title: 'Construire et vérifier un bulletin de paie', delivery: 'Gestion administrative et juridique de la paie',
        items: ['Reconstituer le salaire brut à partir du contrat, des heures, des primes et des absences.', 'Vérifier les assiettes, les taux et les plafonds utilisés pour calculer les cotisations.', 'Passer du brut au net en intégrant les retenues, les remboursements et le prélèvement à la source.'],
        exercise: 'Un salarié a effectué des heures supplémentaires et reçu une prime. À partir du relevé validé, préparez son bulletin et expliquez le montant versé.',
        assessment: 'Des calculs justifiés, des règles à jour et un bulletin cohérent avec les pièces fournies.' },
      { number: 'CCP 2', shortTitle: 'Événements de paie', title: 'Traiter les événements du contrat et contrôler la paie', delivery: 'Temps de travail, départs et contrôles',
        items: ['Mesurer l’effet d’un arrêt, d’un congé ou d’un changement d’horaire sur la paie.', 'Préparer le dernier bulletin et les éléments de fin de contrat à partir du motif et de la date de départ.', 'Rapprocher les bulletins, les états de paie et les données déclaratives pour corriger les écarts.'],
        exercise: 'Une salariée quitte l’entreprise en cours de mois. Calculez les éléments de son dernier bulletin et contrôlez-les sur l’état de paie.',
        assessment: 'Un traitement conforme à la situation du salarié et des contrôles permettant de retrouver chaque montant.' },
    ],
    duration: '5 h 05',
    exam: [
      ['Étude de cas sur poste informatique', '4 h 15', 'Vous disposez de 15 minutes pour prendre en main le poste, puis de 4 heures pour traiter un dossier de paie et produire les documents demandés.'],
      ['Entretien technique', '30 min', 'Vous expliquez vos choix pendant 10 minutes. Le jury approfondit ensuite une ou plusieurs compétences pendant 20 minutes.'],
      ['Entretien final', '20 min', 'À partir notamment de votre dossier professionnel, vous échangez sur le rôle du gestionnaire de paie et ses responsabilités.'],
    ],
  },
  hr: {
    heading: 'Du dossier salarié au recrutement',
    tools: 'Vous manipulez des dossiers du personnel fictifs, un tableau de suivi des absences, des candidatures et un calendrier de formation.',
    company: 'Dans un service RH, une association ou une agence d’emploi, vous pouvez préparer une intégration, vérifier les variables de paie ou suivre une action de formation.',
    profile: 'Vous appréciez les échanges avec les salariés autant que le suivi des dossiers. Dans votre candidature, donnez un exemple d’organisation ou de travail en équipe.',
    units: [
      { number: 'CCP 1', shortTitle: 'Salariés', title: 'Gérer le quotidien administratif des salariés', delivery: 'Administration du personnel',
        items: ['Tenir les dossiers à jour de l’embauche au départ et répondre aux demandes dans le respect de la confidentialité.', 'Collecter les congés, absences et autres variables, puis vérifier les données à transmettre au service paie.', 'Construire et actualiser les indicateurs RH, par exemple les effectifs et les absences, pour éclairer le responsable.'],
        exercise: 'À la clôture du mois, rapprochez le planning des justificatifs reçus. Préparez le relevé pour la paie et signalez les pièces manquantes.',
        assessment: 'Un dossier fiable, des échéances respectées et des données transmises au bon interlocuteur.' },
      { number: 'CCP 2', shortTitle: 'Recrutement', title: 'Recruter, intégrer et accompagner les parcours', delivery: 'Développement des ressources humaines',
        items: ['Suivre les emplois et les carrières en préparant notamment les entretiens et les tableaux de suivi.', 'Participer à la rédaction d’une offre, au suivi des candidatures et à l’accueil d’un nouveau salarié.', 'Recueillir les besoins de formation, organiser les inscriptions et suivre les actions de développement des compétences.'],
        exercise: 'Une nouvelle recrue arrive lundi. Préparez son parcours d’accueil, les rendez-vous et les documents à remettre à son responsable.',
        assessment: 'Des décisions argumentées et un suivi utilisable par le responsable RH comme par le salarié.' },
    ],
    duration: '4 h 20',
    exam: [
      ['Étude de cas RH', '3 h 30', 'Vous traitez plusieurs demandes d’un service RH avec sa documentation. Une prise en main du poste de 15 minutes précède l’épreuve, en plus de la durée annoncée.'],
      ['Entretien technique', '30 min', 'Le jury revient sur vos choix pendant 10 minutes, puis aborde pendant 20 minutes l’administration du personnel, le recrutement et l’intégration.'],
      ['Entretien final', '20 min', 'Vous présentez votre compréhension du métier et échangez avec le jury sur votre dossier professionnel.'],
    ],
  },
  medical: {
    heading: 'De l’accueil du patient au suivi de son dossier',
    tools: 'Vous travaillez sur des agendas de consultation, des dossiers patients fictifs, des courriers et des comptes rendus à transcrire.',
    company: 'Dans un cabinet, un centre de santé ou un établissement de soins, vous pouvez organiser des rendez-vous et préparer des transmissions pour le secrétariat.',
    profile: 'Vous souhaitez accueillir des patients, écrire avec précision et travailler avec des soignants. Présentez ce qui vous attire dans ce rôle administratif et confidentiel.',
    units: [
      { number: 'CCP 1', shortTitle: 'Accueil patient', title: 'Accueillir les patients et organiser les consultations', delivery: 'Secrétariat d’une structure médicale',
        items: ['Écouter la demande au guichet ou au téléphone et orienter le patient vers le bon service.', 'Organiser les agendas des professionnels et reprogrammer un rendez-vous en fonction des disponibilités.', 'Vérifier l’identité, les pièces et les éléments de prise en charge administrative et financière.', 'Rédiger et transmettre les informations utiles aux seuls destinataires habilités.'],
        exercise: 'Une consultation est déplacée. Recherchez un créneau, préparez le message au patient et actualisez le planning du praticien.',
        assessment: 'Une orientation adaptée, des informations exactes et une transmission qui préserve le secret professionnel.' },
      { number: 'CCP 2', shortTitle: 'Dossier patient', title: 'Tenir le dossier et coordonner le parcours du patient', delivery: 'Suivi médico-administratif',
        items: ['Rattacher les pièces au bon patient, vérifier le dossier et suivre les documents attendus.', 'Transcrire, relire et mettre en forme les écrits médicaux pour validation par le professionnel.', 'Renseigner le patient sur les démarches d’accès à son dossier et préparer les éléments communicables selon la procédure.'],
        exercise: 'Avant une consultation de suivi, repérez la pièce manquante et mettez en forme le compte rendu destiné au praticien.',
        assessment: 'Un dossier traçable, des documents fidèles et le respect des règles d’accès aux informations médicales.' },
    ],
    duration: '4 h 20',
    exam: [
      ['Étude de cas écrite', '3 h', 'Dans une structure médicale fictive, vous traitez les demandes et produisez les documents associés aux dossiers patients.'],
      ['Accueil en face à face et au téléphone', '45 min', 'Après 15 minutes de préparation, vous réalisez un accueil physique de 10 minutes puis un appel de 5 minutes. Les 15 dernières minutes servent aux transmissions et à la mise à jour de l’agenda.'],
      ['Entretien technique', '20 min', 'Vous expliquez vos travaux écrits et certains aspects de la prise en charge administrative et financière.'],
      ['Entretien final', '15 min', 'Le jury échange avec vous sur votre dossier professionnel et votre compréhension du métier.'],
    ],
  },
  reception: {
    heading: 'De la première demande au dossier traité',
    tools: 'Vous utilisez un agenda partagé, une messagerie, un traitement de texte et un tableau de suivi pour traiter les demandes dans les délais.',
    company: 'À l’accueil d’une entreprise, d’une collectivité ou d’une association, vous pouvez orienter les visiteurs, distribuer le courrier et assurer le suivi des demandes.',
    profile: 'Vous aimez renseigner le public et passer d’un appel à un dossier écrit. Expliquez comment vous vous organisez lorsque plusieurs demandes arrivent en même temps.',
    units: [
      { number: 'CCP 1', shortTitle: 'Accueil', title: 'Accueillir, renseigner et orienter le public', delivery: 'Accueil physique et à distance',
        items: ['Identifier le besoin d’un visiteur ou d’un interlocuteur au téléphone et vérifier à qui l’adresser.', 'Gérer une attente, une incompréhension ou plusieurs sollicitations simultanées en adaptant votre réponse.', 'Trier les informations entrantes et sortantes, prendre un message et le transmettre sur le bon canal.'],
        exercise: 'Un visiteur se présente pendant un appel. Organisez l’attente, notez les deux demandes et remettez un message exploitable à chaque service.',
        assessment: 'Un accueil professionnel, des priorités expliquées et des messages exacts, y compris face à une situation difficile.' },
      { number: 'CCP 2', shortTitle: 'Dossiers', title: 'Suivre les dossiers, les écrits et les réclamations', delivery: 'Gestion administrative',
        items: ['Préparer les courriers, tableaux, rendez-vous et autres documents courants d’une équipe.', 'Constituer, classer et actualiser un dossier en contrôlant les pièces et les échéances.', 'Enregistrer une réclamation courante, préparer la réponse et suivre sa résolution.'],
        exercise: 'Un usager attend une réponse à son courrier. Retrouvez son dossier, vérifiez l’échéance et rédigez la réponse à faire valider.',
        assessment: 'Des documents clairs, un dossier à jour et une réponse adaptée à la demande et aux procédures.' },
    ],
    duration: '3 h',
    exam: [
      ['Traitement de dossiers à l’écrit', '1 h 45', 'Vous organisez votre travail et produisez les documents demandés. Un message simple reçu en anglais est à transmettre en français.'],
      ['Mise en situation à l’accueil', '40 min', 'Vous disposez de 10 minutes de préparation, puis accueillez un visiteur et un collaborateur, traitez deux appels et transmettez les messages.'],
      ['Entretien technique', '10 min', 'Le jury vous interroge sur la gestion de situations complexes à l’accueil.'],
      ['Échange sur une production écrite', '10 min', 'Vous expliquez un travail préparé avant la session sur le traitement administratif d’un dossier.'],
      ['Entretien final', '15 min', 'Vous échangez sur votre dossier professionnel et la façon dont vous envisagez l’emploi.'],
    ],
  },
  monitoring: {
    heading: 'De la ronde vidéo au traitement d’une alarme',
    tools: 'Au poste central de sécurité de Puget-sur-Argens, les écrans de vidéoprotection, l’alarme intrusion, la radio et la main courante électronique permettent de travailler l’observation et les transmissions.',
    company: 'Dans un poste de sécurité, un centre de supervision ou une station de télésurveillance, vous découvrez comment les opérateurs priorisent les alertes et transmettent les consignes à la relève.',
    profile: 'Le métier demande de rester attentif devant des écrans, de décrire des faits avec précision et de communiquer calmement. Expliquez si votre projet vous oriente vers la vidéoprotection, la télésurveillance ou les deux.',
    units: [
      { number: 'CCP 1', shortTitle: 'Vidéo', title: 'Surveiller un site par vidéoprotection', delivery: 'Poste de vidéoprotection',
        items: ['Prendre le poste, contrôler les images et les équipements, puis signaler un dysfonctionnement.', 'Effectuer une ronde vidéo, repérer une situation à risque et suivre son évolution dans le respect des règles d’utilisation des images.', 'Analyser une image ou une alarme, distinguer les faits des suppositions et consigner les observations dans la main courante.'],
        exercise: 'Pendant une ronde vidéo, une caméra cesse de transmettre. Notez le secteur, l’heure et les faits observés, puis préparez le signalement et la consigne de relève.',
        assessment: 'Le jury observe votre prise de poste, votre capacité à repérer les anomalies et la précision de votre compte rendu horodaté.' },
      { number: 'CCP 2', shortTitle: 'Télésurveillance', title: 'Traiter les alarmes et coordonner une intervention', delivery: 'Station de télésurveillance',
        items: ['Vérifier le fonctionnement et la sécurité de la station à la prise de service.', 'Réceptionner et hiérarchiser les signaux, puis vérifier la cause d’une alarme selon les consignes du site.', 'Écouter un client, reformuler sa demande et lui apporter un premier niveau de conseil.', 'Alerter les interlocuteurs habilités et coordonner à distance le suivi de leur intervention.', 'Contrôler le retour à la normale des équipements et tracer les actions dans le logiciel métier.'],
        exercise: 'Une alarme se déclenche pendant qu’un client appelle. Évaluez les priorités, appliquez les consignes et laissez une trace de chaque décision.',
        assessment: 'Le jury vérifie le traitement des alertes, le choix des interlocuteurs, la qualité du conseil au client et la traçabilité du suivi.' },
    ],
    duration: '2 h 40',
    exam: [
      ['Mises en situation au poste', '1 h 10', 'Vous traitez un scénario vidéo pendant 20 minutes, puis une succession d’alarmes pendant 30 minutes. Vous avez ensuite 10 minutes pour préparer un appel client et 10 minutes pour le traiter.'],
      ['Entretien technique', '30 min', 'Deux échanges de 15 minutes permettent d’expliquer vos décisions au poste de vidéoprotection puis en télésurveillance.'],
      ['Questionnaire professionnel', '45 min', 'Vous répondez à des questions à choix multiples sur le cadre juridique et les connaissances techniques du métier.'],
      ['Entretien final', '15 min', 'À partir notamment de votre dossier professionnel, le jury vérifie comment vous distinguez et articulez les deux activités.'],
    ],
  },
} satisfies Record<string, ProfessionalCurriculum>;
