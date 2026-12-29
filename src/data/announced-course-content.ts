import { MASTER_CAMPUSES } from './locations';
import { professionalCurricula, type ProfessionalCurriculum } from './professional-title-curricula';
import { certificationProjects, type CertificationProject } from './certification-projects';
import type { TrainingProgramUnit } from '@/components/TrainingProgramExplorer';

type Entry = readonly [string, string];
type CaseStudy = { title: string; text: string; document: string; rows: readonly Entry[] };
export type CourseContent = {
  theme: 'blue' | 'violet' | 'orange' | 'green' | 'turquoise';
  mark: string;
  tagline: string;
  level: string;
  venue?: typeof MASTER_CAMPUSES | 'Puget-sur-Argens';
  missions: readonly Entry[];
  practice: readonly CaseStudy[];

  units: readonly TrainingProgramUnit[];
  prerequisites?: readonly [string, string];
  admission: readonly Entry[];
  exam: { metric: string; label: string; parts: readonly [Entry, Entry]; validation: string };
  jobs: readonly string[];
  settings: string;
  rncp?: string;
  project?: CertificationProject;
  curriculum?: ProfessionalCurriculum;
};

function example(title: string, text: string, document: string, ...rows: Entry[]): CaseStudy {
  return { title, text, document, rows };
}
function unit(number: string, title: string, description: string, items: string[], delivery: string, duration?: string): TrainingProgramUnit {
  return { number, title, description, items, delivery, duration };
}

const eirc: CourseContent = {
  theme: 'blue', mark: 'EIRC', level: 'Niveau 7 visé', tagline: 'De l’indice numérique à la décision de sécurité',
  missions: [
    ['Vérifier un signalement', 'L’analyste distingue les faits observés, la qualité de leurs sources et les points qui demandent encore une vérification.'],
    ['Éclairer l’équipe de défense', 'Il remet les événements dans l’ordre et explique leur portée aux personnes chargées de protéger l’organisation.'],
    ['Organiser la veille', 'Définir les sujets à suivre avec les équipes de sécurité, choisir les sources pertinentes et tenir la veille à jour.'],
    ['Rédiger une note de situation', 'Présenter aux responsables les faits établis, les incertitudes et les points à surveiller pour éclairer leurs décisions.'],
  ],
  practice: [
    example('Recouper deux sources', 'Deux signalements décrivent le même événement. Quelles informations permettent de les rapprocher ?', 'Fiche de veille', ['Source A', 'Alerte horodatée'], ['Source B', 'Compte rendu interne'], ['Conclusion', 'Faits corroborés']),
    example('Préparer une relève', 'Une autre équipe reprend le dossier. Composez une synthèse qui lui permette de distinguer les faits des hypothèses.', 'Note de situation', ['Chronologie', 'Événements confirmés'], ['Incertitudes', 'Questions en suspens'], ['Destinataire', 'Équipe de défense']),
    example("Présenter une chronologie", "Deux équipes donnent des horaires différents pour le même incident. Construisez une frise et indiquez les points qui restent à vérifier.", "Chronologie commentée", ["Écart", "Horaires des signalements"], ["Vérification", "Source de chaque heure"], ["Livrable", "Frise annotée"]),
  ],
  units: [
    unit('01', 'Organiser la collecte et vérifier la fiabilité des alertes', 'Un réseau de transport doit décider si sa billetterie peut rester ouverte.', ['Vérifier l’origine des alertes en français et en anglais.', 'Mesurer les erreurs du classement automatisé et définir les contrôles humains.'], 'Épreuve envisagée de 4 h 30 · Plan de collecte et carte des sources révisée', '140 h'),
    unit('02', 'Évaluer une menace et fixer les priorités de surveillance', 'Deux hôtels signalent des incidents. Un groupe en revendique la responsabilité.', ['Comparer les faits à deux explications possibles.', 'Préciser le degré de confiance et les conséquences d’une erreur.'], 'Épreuve envisagée de 4 h 30 · Avis argumenté sur la menace et priorités de surveillance', '154 h'),
    unit('03', 'Conduire une investigation numérique et préserver les éléments de preuve', 'Une organisation doit évaluer le montant de paiements contestés.', ['Vérifier le mandat et l’intégrité des copies.', 'Recouper les relevés, reconstituer les faits et expliquer les incertitudes.'], 'Épreuve envisagée de 4 h 20 · Rapport d’investigation et chiffrage des paiements contestés', '182 h'),
    unit('04', 'Conseiller la cellule de crise sur les alertes et la continuité des services', 'Un réseau de soins doit revoir ses priorités après une baisse de sa capacité d’accueil.', ['Examiner les obligations de signalement.', 'Comparer les options de continuité et adapter les messages aux destinataires.'], 'Épreuve envisagée de 3 h 20 · Note de décision et messages adaptés aux équipes', '98 h'),
    unit('05', 'Piloter une veille partagée entre plusieurs organisations', 'Plusieurs industriels souhaitent mettre en commun leurs alertes.', ['Négocier les règles de partage et protéger les informations sensibles.', 'Évaluer les résultats du dispositif et arbitrer les dépenses.'], 'Épreuve envisagée de 4 h 20 · Plan de déploiement révisé et règles de partage', '126 h'),
  ],
  admission: [
    ['Parcours antérieur', 'Le projet prévoit une certification de niveau 6 en informatique, systèmes et réseaux, cybersécurité, investigation numérique, renseignement, sécurité ou défense, ou une expérience professionnelle significative de niveau équivalent dans ces domaines.'],
    ['Évaluation des acquis à l’entrée', 'Sur dossier, test de positionnement et entretien, la commission vérifierait les acquis en informatique et réseaux et la capacité à exploiter une documentation technique en anglais.'],
    ['Validation des acquis de l’expérience', 'Le projet prévoit une voie distincte pour la VAE, sans les conditions d’entrée en formation. Le jury examinerait les preuves apportées pour chaque bloc demandé.'],
  ],
  exam: { metric: '7', label: 'Niveau visé', parts: [['Les épreuves prévues', 'Chaque bloc ferait l’objet d’une épreuve individuelle sur un cas fictif indépendant, en présentiel et hors ligne. Les cinq épreuves totaliseraient 19 heures de production et 2 heures de soutenance.'], ['L’évaluation des travaux', 'Deux professionnels extérieurs examineraient chaque travail. Un jury distinct se prononcerait sur les blocs présentés.']], validation: 'Les cinq blocs doivent être validés séparément. Chaque compétence est évaluée sur deux critères, A et B. Le critère A est obligatoire pour les 30 compétences. Pour les 18 compétences critiques, les deux critères sont obligatoires. Il faut aussi atteindre 80 % des points du bloc, arrondis au point supérieur, sans faute éliminatoire.' },
  jobs: [], settings: 'Cellules de veille, équipes de réponse aux incidents et services chargés de la sécurité des systèmes d’information.',
};

const dms: CourseContent = {
  theme: 'orange', mark: 'DMS', level: 'Niveau 6 (Bac +3) · DESP', venue: 'Puget-sur-Argens', rncp: '40552',
  tagline: 'Deux diplômes à préparer en un an d’alternance',
  missions: [
    ['Diriger une prestation de sécurité privée', 'Dimensionner l’équipe, calculer le coût des heures et du matériel, puis défendre une offre compatible avec le budget du client.'],
    ['Conseiller l’exploitant en sécurité incendie', 'Lire un plan, étudier les risques et organiser le travail du service de sécurité dans un ERP ou un IGH.'],
    ['Organiser le travail des équipes', 'Répartir les postes, planifier les remplacements et transmettre aux responsables de site les consignes propres à la prestation.'],
    ['Suivre la qualité d’une prestation', 'Examiner les comptes rendus avec le client, identifier les écarts au contrat et suivre les actions correctives.'],
  ],
  practice: [
    example('Chiffrer une ronde de nuit', 'Le client ajoute une ronde au contrat. Comment calculer les heures supplémentaires et protéger la marge de la prestation ?', 'Révision du devis', ['Demande', 'Une ronde de nuit'], ['Calcul', 'Heures et coût de revient'], ['Livrable', 'Devis ajusté']),
    example('Étudier le cloisonnement d’une salle', 'L’exploitant souhaite modifier un local. À partir du plan, examinez les sorties, la circulation et l’accès aux équipements.', 'Avis du service incendie', ['Projet', 'Nouvelle cloison'], ['Contrôles', 'Dégagements et équipements'], ['Livrable', 'Avis à l’exploitant']),
    example("Réorganiser une vacation", "Un agent est absent pour la prochaine vacation. Répartissez les postes et préparez les consignes à transmettre au chef d’équipe.", "Feuille de service", ["Donnée", "Effectif disponible"], ["Contrôle", "Couverture des postes"], ["Livrable", "Planning corrigé"]),
  ],
  units: [
    unit('DESP', 'Directeur d’entreprise de sécurité privée', 'Piloter une entreprise de sécurité, du devis au suivi du contrat.', ['Cadre juridique, création d’agence et responsabilités.', 'Budget, prix de vente, marges et appels d’offres.', 'Suivi des contrats, planification et management.'], 'Titre à finalité professionnelle de niveau 6 (Bac +3) · RNCP40552', '245 h'),
    unit('SSIAP 3', 'Chef de service de sécurité incendie', 'Prévenir les risques incendie et conseiller l’exploitant d’un établissement.', ['Comportement du feu, construction et lecture de plans.', 'Réglementation incendie et analyse des risques.', 'Conseil, management du service et budget.'], 'Diplôme de chef de service de sécurité incendie et d’assistance à personnes', '216 h'),
  ],
  prerequisites: [
    'Diplôme ou certification de niveau 5 (bac +2)',
    'Diplôme ou certification de niveau 4 (bac) et au moins 3 ans d’expérience dans le secteur de la sécurité privée',
  ],
  admission: [
    ['Justificatifs d’admission', 'Joignez la copie de votre diplôme ou de votre certification. Si vous candidatez avec un niveau 4, ajoutez les certificats de travail ou attestations d’employeur couvrant au moins 3 ans en sécurité privée.'],
    ['Accès au DESP · Démarches auprès du CNAPS', 'Si une autorisation préalable est nécessaire, Intégrale Academy dépose la demande auprès du CNAPS pour vous. Vous avez déjà une carte professionnelle ou une autorisation en cours de validité ? Signalez-le à l’équipe.'],
    ['Secourisme pour le SSIAP 3', 'Présenter un AFPS ou un PSC de moins de deux ans, ou un SST ou un PSE 1 en cours de validité.'],
  ],
  exam: { metric: '2', label: 'Examens distincts', parts: [['DESP · 13 et 14 avril 2028', 'Un QCM de réglementation, une étude de cas écrite et un entretien oral devant le jury.'], ['SSIAP 3 · 22 et 23 juin 2028', 'Un QCM de 40 questions en 40 minutes, la rédaction d’une notice technique en 2 h 30 et un oral de 15 minutes.']], validation: 'Dates prévisionnelles à confirmer avec les jurys. Chaque diplôme est délivré séparément, après réussite à ses épreuves.' },
  jobs: ['Assistant d’exploitation', 'Adjoint au responsable de site', 'Chef de service de sécurité incendie', 'Responsable d’agence', 'Directeur d’entreprise de sécurité privée'],
  settings: 'Agences de sécurité privée, services internes, établissements recevant du public (ERP) et immeubles de grande hauteur (IGH). Diriger une entreprise de sécurité privée demande également un agrément dirigeant du CNAPS.',
};

function master(project: CertificationProject): CourseContent {
  const product = project.slug === 'cpiaa';
  return {
    theme: product ? 'turquoise' : 'violet', mark: project.acronym, level: 'Niveau 7 visé (Bac +5)', venue: MASTER_CAMPUSES, project,
    tagline: product ? 'Du besoin utilisateur à la feuille de route produit' : 'Du premier essai au suivi d’une application en production',
    missions: product ? [
      ['Comprendre les usages', 'Observer le travail des utilisateurs et déterminer où l’automatisation peut réellement leur faire gagner du temps.'],
      ['Piloter les choix produit', 'Arbitrer entre valeur, faisabilité, risques et effort de réalisation avec les équipes métier et techniques.'],
    ['Valider un prototype', 'Faire essayer la solution à des utilisateurs, relever les difficultés et traduire leurs retours en améliorations concrètes.'],
    ['Mesurer l’adoption du produit', 'Définir des indicateurs d’usage et de satisfaction, puis décider des prochaines évolutions avec les équipes.'],
    ] : [
      ['Concevoir une application générative', 'Traduire les besoins du métier en architecture, choisir les composants et documenter les données nécessaires.'],
      ['Tester la fiabilité des réponses', 'Comparer les résultats à une référence, étudier les erreurs puis suivre la qualité après la mise en service.'],
    ['Préparer les données du projet', 'Sélectionner avec les métiers les documents de référence, vérifier leur qualité et documenter les conditions de leur utilisation.'],
    ['Suivre l’application en production', 'Observer la qualité des réponses, les délais et les coûts au fil des versions pour planifier les ajustements nécessaires.'],
    ],
    practice: product ? [
      example('Tester un prototype avec un utilisateur', 'Un service client veut trier ses demandes. Qu’observer pendant le test pour savoir si le prototype l’aide vraiment ?', 'Protocole de test', ['Tâche', 'Classer une demande'], ['Observation', 'Temps et erreurs'], ['Décision', 'Adapter le prototype']),
      example('Arbitrer une priorité', 'Deux fonctionnalités sont demandées. Comparez leur utilité, leur coût et le risque avant de proposer la prochaine livraison.', 'Feuille de route', ['Bénéfice', 'Besoin utilisateur'], ['Effort', 'Données et équipe'], ['Décision', 'Priorité motivée']),
      example("Présenter les résultats d’un essai", "Après un premier essai, le temps de traitement diminue mais les reprises augmentent. Présentez les deux indicateurs et proposez la suite à l’équipe.", "Bilan de l’essai", ["Sources", "Mesures et retours"], ["Décision", "Poursuivre ou ajuster"], ["Livrable", "Note à l’équipe produit"]),
    ] : [
      example('Évaluer un assistant documentaire', 'Comparez les réponses d’un assistant aux documents sources et repérez les affirmations insuffisamment étayées.', 'Grille d’évaluation', ['Question', 'Demande métier'], ['Référence', 'Document validé'], ['Analyse', 'Écart constaté']),
      example('Suivre une nouvelle version', 'Un changement de modèle améliore certains résultats. Définissez les contrôles qui éclaireront la mise en service.', 'Fiche de version', ['Avant', 'Jeu de référence'], ['Après', 'Qualité et délai'], ['Suivi', 'Seuil de réexamen']),
      example("Documenter une limite du modèle", "Une question reste sans réponse dans les documents fournis. Rédigez le message à afficher et ajoutez ce cas à la grille de tests.", "Fiche de test", ["Entrée", "Question sans source"], ["Attendu", "Limite signalée"], ["Livrable", "Test documenté"]),
    ],
    units: project.blocks.map((block, index) => ({ number: block.code, title: block.title, description: block.summary, delivery: project.assessments[index] })),
    admission: [['Prérequis envisagés', project.entryRequirement], ['Positionnement', project.admission], ['Compétences d’entrée', project.entrySkills.join(' ')]],
    exam: { metric: '4', label: 'Blocs prévus', parts: [['Travaux attendus', project.assessments.slice(0, 2).join(' · ')], ['Évaluations de fin de parcours', project.assessments.slice(2).join(' · ')]], validation: 'Le projet prévoit la validation des quatre blocs. Les modalités définitives seront précisées avant l’ouverture.' },
    jobs: project.jobs, settings: project.employmentNote || 'Éditeurs de logiciels, services numériques, cabinets de conseil et directions produit ou transformation.',
  };
}

type TitleContent = Omit<CourseContent, 'venue' | 'admission' | 'units' | 'exam' | 'curriculum'> & {
  curriculum: ProfessionalCurriculum;
};

function professionalTitle({ curriculum, ...detail }: TitleContent): CourseContent {
  const admission: Entry[] = [
    ['Votre projet professionnel', curriculum.profile],
    ['Les pièces du dossier', 'Préparez une pièce d’identité, une photo, votre carte Vitale, votre CV et votre lettre de motivation. Le portail vous guide pour joindre chaque document.'],
    ['L’entreprise d’accueil', 'Vous pouvez déposer votre dossier avant d’avoir trouvé un employeur. Si vous avez déjà une piste, indiquez-la pour préparer le contrat avec l’école.'],
  ];
  if (detail.mark === 'OVT') {
    admission.push(['Les démarches CNAPS', 'Pour entrer en formation, vous devez présenter une autorisation préalable ou provisoire du CNAPS, ou une carte professionnelle en cours de validité. Pour exercer ensuite en sécurité privée, la carte doit couvrir votre activité. L’école peut vérifier votre situation avant le début des cours.']);
  }
  return {
    ...detail, curriculum, venue: 'Puget-sur-Argens', admission, units: curriculum.units,
    exam: { metric: curriculum.duration, label: 'Durée totale pour le titre complet',
      parts: [[curriculum.exam[0][0], curriculum.exam[0][2]], ['Entretien final', curriculum.exam[curriculum.exam.length - 1][2]]],
      validation: 'Le jury examine vos épreuves et votre dossier professionnel pour se prononcer sur l’attribution du titre ou des certificats de compétences professionnelles.' },
  };
}

const fpa = professionalTitle({
  theme: 'turquoise', mark: 'FPA', level: 'Niveau 5 (Bac +2)', rncp: '37275', tagline: 'Comment transmettre ce que vous savez faire ?',
  missions: [
    ['Préparer un atelier', 'Partir d’une situation de travail et décider ce que les participants devront savoir faire seuls à la fin de la séance.'],
    ['Faire participer le groupe', 'Montrer un exemple, faire essayer chaque participant et repérer ce qui mérite une nouvelle explication.'],
    ['Suivre les progrès de chacun', 'Recevoir un apprenant en entretien, identifier son point de blocage et choisir ensemble la prochaine étape.'],
    ['Améliorer la séance suivante', 'Comparer les résultats aux objectifs, relire les retours du groupe et adapter les supports.'],
  ],
  practice: [
    example('Expliquer une formule de calcul', 'Vous connaissez votre tableur par cœur. Préparez un exercice pour un collègue qui l’ouvre pour la première fois.', 'Déroulé de l’atelier', ['Public', 'Débutant'], ['Objectif', 'Calculer un total'], ['Vérification', 'Refaire le calcul sur un autre tableau']),
    example('Comprendre une erreur', 'Un stagiaire réussit avec votre aide puis se trompe seul. Comment repérer l’étape à retravailler ?', 'Grille d’observation', ['Observation', 'Faire décrire le geste'], ['Adaptation', 'Décomposer la consigne'], ['Suivi', 'Observer un nouvel essai sans aide']),
    example('Vérifier la compréhension du groupe', 'Vous venez de présenter un graphique. Préparez une question qui permette à chacun d’expliquer ce qu’il en retient.', 'Évaluation de fin de séance', ['Support', 'Graphique projeté'], ['Consigne', 'Expliquer une évolution'], ['Critère', 'Justifier sa réponse avec deux valeurs']),
  ],
  curriculum: professionalCurricula.fpa,
  jobs: ['Formateur d’adultes', 'Formateur en entreprise', 'Formateur technique', 'Formateur consultant'],
  settings: 'Organismes de formation, centres de formation d’apprentis et services formation des entreprises. Selon votre spécialité, vous pouvez exercer comme salarié ou indépendant.',
});

const payroll = professionalTitle({
  theme: 'green', mark: 'PAIE', level: 'Niveau 5 (Bac +2)', rncp: '37948', tagline: 'Des heures travaillées au bulletin de salaire',
  missions: [
    ['Collecter les variables du mois', 'Réunir les relevés d’heures, les absences et les primes avant la clôture.'],
    ['Contrôler la paie', 'Rapprocher les pièces, expliquer les écarts et vérifier les montants à transmettre.'],
    ['Préparer les déclarations sociales', 'Vérifier la cohérence des données issues de la paie et préparer les éléments déclaratifs dans les délais du mois.'],
    ['Expliquer un bulletin de salaire', 'Répondre aux questions sur les heures, les congés et les retenues en s’appuyant sur les pièces du dossier.'],
  ],
  practice: [
    example('Intégrer une absence', 'Un relevé d’heures et une absence arrivent avant la clôture. Identifiez le justificatif et la période concernés.', 'Variables du mois', ['Pièce', 'Relevé de présence'], ['Événement', 'Absence à justifier'], ['Contrôle', 'Période de paie']),
    example('Expliquer un écart de net', 'Un salarié constate un écart entre deux bulletins. Repérez la ligne et le justificatif qui l’expliquent.', 'Contrôle du bulletin', ['Comparer', 'Deux périodes'], ['Identifier', 'Rubrique modifiée'], ['Répondre', 'Explication au salarié']),
    example("Préparer la clôture du mois", "Une prime figure dans le tableau de suivi mais son justificatif manque. Identifiez la pièce à demander et consignez le point à vérifier avant la clôture.", "Liste de contrôle", ["Entrée", "Variables du mois"], ["Contrôle", "Prime à justifier"], ["Livrable", "Liste des pièces en attente"]),
  ],
  curriculum: professionalCurricula.payroll,
  jobs: ['Gestionnaire de paie', 'Collaborateur paie', 'Gestionnaire paie et administration du personnel'], settings: 'Services paie d’entreprises, cabinets d’expertise comptable et prestataires spécialisés.',
});

const hr = professionalTitle({
  theme: 'violet', mark: 'RH', level: 'Niveau 5 (Bac +2)', rncp: '41366', tagline: 'Accompagner les salariés tout au long de leur parcours',
  missions: [
    ['Suivre les dossiers du personnel', 'Fiabiliser les informations, les échéances et les éléments transmis au service paie.'],
    ['Accompagner les équipes', 'Préparer l’accueil, suivre les formations et contribuer au recrutement.'],
    ['Organiser les entretiens de recrutement', 'Programmer les échanges, transmettre les convocations et assurer le suivi administratif des candidatures.'],
    ['Suivre les actions de formation', 'Organiser les inscriptions, recueillir les justificatifs de présence et mettre à jour le suivi des compétences.'],
  ],
  practice: [
    example('Préparer une arrivée', 'Une salariée rejoint le service lundi. Coordonnez les pièces, les interlocuteurs et le premier rendez-vous.', 'Parcours d’intégration', ['Avant', 'Vérifier les pièces'], ['Jour J', 'Accueil de l’équipe'], ['Suivi', 'Entretien de prise de poste']),
    example('Suivre un besoin de formation', 'Une équipe demande une formation. Organisez le suivi de la demande jusqu’au retour du salarié.', 'Suivi des compétences', ['Demande', 'Besoin du service'], ['Action', 'Inscription et dates'], ['Bilan', 'Retour du salarié']),
    example("Programmer des entretiens", "Trois candidatures sont retenues. Croisez les disponibilités des candidats et du responsable, puis préparez les convocations.", "Planning de recrutement", ["Entrées", "Disponibilités"], ["Contrôle", "Créneaux validés"], ["Livrable", "Convocations"]),
  ],
  curriculum: professionalCurricula.hr,
  jobs: ['Assistant ressources humaines', 'Assistant formation', 'Assistant recrutement'], settings: 'Services RH d’entreprises ou d’associations, cabinets de recrutement et agences d’emploi.',
});

const medical = professionalTitle({
  theme: 'turquoise', mark: 'SAMA', level: 'Niveau 4 (Bac)', rncp: '40800', tagline: 'Accueillir le patient et coordonner son parcours administratif',
  missions: [
    ['Accueillir et orienter', 'Écouter la demande du patient, vérifier son rendez-vous et l’adresser au professionnel concerné.'],
    ['Coordonner les dossiers et les agendas', 'Organiser les rendez-vous, les documents et les transmissions en respectant le secret professionnel.'],
    ['Mettre en forme les comptes rendus', 'Transcrire et présenter les documents médicaux selon les consignes du service avant leur validation par le professionnel de santé.'],
    ['Assurer une transmission confidentielle', 'Vérifier le destinataire et transmettre les informations nécessaires à la continuité du parcours du patient.'],
  ],
  practice: [
    example('Réorganiser un rendez-vous', 'Une consultation est déplacée. Retrouvez le créneau disponible et transmettez les informations pratiques au patient.', 'Agenda de consultation', ['Demande', 'Déplacement de rendez-vous'], ['Vérification', 'Disponibilité du service'], ['Suivi', 'Confirmation au patient']),
    example('Préparer un dossier patient', 'Le praticien attend un document avant la consultation. Vérifiez son rattachement et le destinataire de la transmission.', 'Suivi du dossier', ['Identité', 'Vérification'], ['Pièce', 'Document attendu'], ['Transmission', 'Canal autorisé']),
    example("Orienter un patient", "Une patiente arrive pour deux rendez-vous le même jour. Vérifiez son horaire et préparez les indications pour la guider vers le bon service.", "Fiche d’accueil", ["Entrée", "Agenda du jour"], ["Contrôle", "Service et horaire"], ["Livrable", "Orientation du patient"]),
  ],
  curriculum: professionalCurricula.medical,
  jobs: ['Secrétaire médical', 'Secrétaire médico-administratif', 'Assistant médico-administratif'], settings: 'Cabinets médicaux, centres de santé et services administratifs d’établissements de soins.',
});

const reception = professionalTitle({
  theme: 'orange', mark: 'CAGA', level: 'Niveau 4 (Bac)', rncp: '41239', tagline: 'Le premier contact des visiteurs, le relais de l’équipe',
  missions: [
    ['Orienter une demande', 'Identifier le besoin en face à face ou au téléphone et trouver le bon interlocuteur.'],
    ['Assurer le suivi administratif', 'Tracer les demandes et préparer les documents utiles à leur traitement.'],
    ['Organiser les rendez-vous', 'Vérifier les disponibilités du service, coordonner les créneaux et confirmer les modalités de venue aux visiteurs.'],
    ['Distribuer le courrier', 'Enregistrer les plis et les documents entrants, les orienter vers les services concernés et suivre leur réception.'],
  ],
  practice: [
    example('Accueillir deux demandes', 'Un visiteur se présente pendant un appel. Comment traiter chaque demande et préserver la confidentialité ?', 'Registre d’accueil', ['Visiteur', 'Rendez-vous à vérifier'], ['Appel', 'Demande à noter'], ['Relais', 'Service compétent']),
    example('Suivre un courrier', 'Un document doit être transmis et traité avant une échéance. Organisez son parcours jusqu’à la réponse.', 'Suivi du courrier', ['Réception', 'Date de remise'], ['Attribution', 'Destinataire'], ['Clôture', 'Réponse consignée']),
    example("Planifier un rendez-vous collectif", "Un service reçoit trois partenaires le même jour. Croisez les agendas, réservez la salle et envoyez les indications de venue.", "Confirmation de rendez-vous", ["Demande", "Réunion avec trois partenaires"], ["Vérification", "Créneau et salle"], ["Livrable", "Invitation complète"]),
  ],
  curriculum: professionalCurricula.reception,
  jobs: ['Chargé d’accueil', 'Agent administratif', 'Employé d’accueil et de gestion administrative'], settings: 'Entreprises, associations, administrations et établissements qui accueillent du public.',
});

const monitoring = professionalTitle({
  theme: 'blue', mark: 'OVT', level: 'Niveau 4 (Bac)', rncp: '37879', tagline: 'Observer, vérifier et transmettre depuis le poste de surveillance',
  missions: [
    ['Observer les images', 'Qualifier une situation visible à l’écran et consigner les faits utiles.'],
    ['Coordonner la réponse à une alerte', 'Appliquer les consignes, informer l’interlocuteur habilité et assurer une traçabilité précise.'],
    ['Préparer la relève', 'Consigner les événements dans la main courante et transmettre au collègue de relève les observations à suivre.'],
    ['Signaler une anomalie technique', 'Repérer un défaut d’image ou de transmission et informer le service habilité pour que le matériel soit vérifié.'],
  ],
  practice: [
    example('Rédiger une main courante', 'Une situation inhabituelle apparaît à l’écran. Décrivez ce qui est observé et horodatez la transmission.', 'Main courante', ['Heure', 'Observation datée'], ['Faits', 'Description objective'], ['Transmission', 'Interlocuteur informé']),
    example('Passer une consigne', 'Une alerte est toujours en cours à la relève. Préparez les informations indispensables à la continuité du suivi.', 'Fiche de relève', ['État', 'Alerte en cours'], ['Action', 'Vérification consignée'], ['Relève', 'Suivi à poursuivre']),
    example("Transmettre une anomalie d’image", "Une caméra cesse de transmettre pendant la vacation. Consignez l’heure et le secteur concerné, puis préparez le signalement au service habilité.", "Main courante", ["Constat", "Image indisponible"], ["Données", "Heure et secteur"], ["Livrable", "Signalement technique"]),
  ],
  curriculum: professionalCurricula.monitoring,
  jobs: ['Opérateur en vidéoprotection', 'Opérateur en télésurveillance', 'Opérateur de station centrale de télésurveillance'], settings: 'Postes de sécurité, centres de supervision et stations de télésurveillance. Les conditions d’exercice dépendent du poste et de son cadre réglementaire.',
});

export const announcedCourseContent: Record<string, CourseContent> = {
  'bachelor-eirc': eirc, 'bachelor-dms': dms,
  'mastere-chef-de-produit-ia': master(certificationProjects.cpiaa),
  'mastere-ingenierie-ia-generative': master(certificationProjects.eiag),
  'tp-gestionnaire-de-paie': payroll, 'tp-assistant-ressources-humaines': hr,
  'tp-secretaire-assistant-medico-administratif': medical,
  'tp-charge-accueil-gestion-administrative': reception,
  'tp-operateur-videoprotection-telesurveillance': monitoring,
  'tp-formateur-professionnel-adultes': fpa,
};
