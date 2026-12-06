import type { BtsArtworkCode } from './btsIllustrations';
import type { SceneKind } from '@/components/TrainingMotionGallery';

type Specialty = Exclude<BtsArtworkCode, 'mos'>;
type Mission = {
  label: string; title: string; text: string; scene: SceneKind; result: string; items: readonly string[];
};
type CourseContent = {
  subjects: readonly { title: string; description: string; blocks?: readonly number[]; workshop?: boolean }[];
  missions: readonly Mission[];
  studentTitle: string; studentDetails: readonly string[];
  parentTitle: string; parentDetails: readonly string[];
};

export const btsSpecialtyContent: Record<Specialty, CourseContent> = {
  mco: {
    studentTitle: "Vous aimez convaincre, créer et relever des défis",
    studentDetails: ["Le BTS MCO transforme votre énergie en compétences : vente, digital, gestion, animation commerciale et management d’équipe.", "Des missions commerciales dès la formation", "Un quotidien vivant, humain et concret", "Des compétences pour évoluer rapidement"],
    parentTitle: "Vous cherchez un diplôme solide et un cadre sérieux",
    parentDetails: ["Le parcours associe un diplôme national, deux années d’expérience professionnelle et le suivi d’une équipe identifiée.", "Diplôme d’État de niveau 5 (Bac +2) — RNCP 38362", "Sans frais de scolarité pour l’apprenti*", "Accompagnement de la candidature jusqu’au contrat"],
    missions: [
      {
        label: "Vendre", title: "Conseiller et fidéliser", scene: "profile-review",
        text: "Comprendre le besoin, vendre dans un contexte omnicanal et entretenir durablement la relation client.",
        result: "Une vente adaptée", items: ["Le besoin du client", "Le conseil produit", "Le suivi après la vente"],
      },
      {
        label: "Animer", title: "Dynamiser l’offre", scene: "commercial",
        text: "Mettre en valeur les produits et services, créer des animations et concevoir la communication commerciale.",
        result: "Votre animation commerciale", items: ["Les produits retenus", "La présentation en rayon", "Les supports de communication"],
      },
      {
        label: "Gérer", title: "Piloter les résultats", scene: "evidence",
        text: "Suivre les stocks, les budgets, les objectifs et analyser les performances de l’unité commerciale.",
        result: "Votre tableau de bord", items: ["Les ventes réalisées", "Les stocks disponibles", "Le budget prévisionnel"],
      },
      {
        label: "Manager", title: "Faire grandir l’équipe", scene: "team",
        text: "Organiser le travail, recruter, motiver et évaluer les collaborateurs.",
        result: "Votre plan d’équipe", items: ["Les rôles à répartir", "Les objectifs individuels", "Les points de suivi"],
      },
    ],
    subjects: [
      { title: "Culture générale et expression", description: "Développer votre capacité à comprendre, argumenter, synthétiser et communiquer avec précision." },
      { title: "Langue vivante étrangère", description: "Communiquer dans un contexte professionnel et mobiliser le vocabulaire utile aux situations de travail." },
      { title: "Culture économique, juridique et managériale", description: "Comprendre l’environnement économique, le droit et les décisions de management qui structurent une organisation." },
      { blocks: [0], title: "Développement de la relation client et vente conseil", description: "Assurer la veille, réaliser des études commerciales, vendre en omnicanal et fidéliser la clientèle." },
      { blocks: [1], title: "Animation et dynamisation de l’offre commerciale", description: "Adapter l’offre, organiser l’espace commercial, développer sa performance et concevoir la communication." },
      { blocks: [2], title: "Gestion opérationnelle", description: "Gérer les opérations courantes, prévoir les budgets et analyser les performances commerciales." },
      { blocks: [3], title: "Management de l’équipe commerciale", description: "Organiser le travail, recruter, animer l’équipe et évaluer les performances individuelles et collectives." },
    ],
  },
  ndrc: {
    studentTitle: "Vous aimez convaincre, créer du lien et bouger",
    studentDetails: ["Le BTS NDRC transforme votre énergie en compétences commerciales : prospecter, négocier, vendre, communiquer en ligne et développer un réseau.", "Des missions concrètes dès l’alternance", "Du terrain, de la visio et des réseaux sociaux", "Un diplôme qui ouvre de nombreux secteurs"],
    parentTitle: "Vous cherchez un diplôme reconnu et une équipe disponible",
    parentDetails: ["Le parcours associe un diplôme national, deux années d’expérience professionnelle et le suivi d’une équipe identifiée.", "Diplôme d’État de niveau 5 (Bac +2) — RNCP 38368", "Sans frais de scolarité pour l’apprenti*", "Accompagnement de la candidature jusqu’au contrat"],
    missions: [
      {
        label: "Prospecter", title: "Créer des opportunités", scene: "risk-radar",
        text: "Cibler les bons prospects, préparer une démarche commerciale et obtenir des rendez-vous.",
        result: "Une liste de prospects", items: ["La cible commerciale", "Les contacts qualifiés", "Le premier message"],
      },
      {
        label: "Négocier", title: "Transformer le besoin en solution", scene: "commercial",
        text: "Découvrir, argumenter, traiter les objections, conclure et construire une relation durable.",
        result: "Une proposition négociée", items: ["Les besoins du client", "Les arguments de vente", "Les conditions retenues"],
      },
      {
        label: "Digitaliser", title: "Vendre sur tous les canaux", scene: "profile-review",
        text: "Maîtriser la relation à distance, les réseaux sociaux, le e-commerce et les outils CRM.",
        result: "Un suivi omnicanal", items: ["Les demandes en ligne", "La mise à jour du CRM", "Les relances prévues"],
      },
      {
        label: "Animer", title: "Faire vivre un réseau", scene: "competencies",
        text: "Développer des partenaires, des distributeurs ou une communauté de vendeurs.",
        result: "Un réseau actif", items: ["Les partenaires", "Les actions communes", "Le suivi des résultats"],
      },
    ],
    subjects: [
      { title: "Culture générale et expression", description: "Développer votre capacité à comprendre, argumenter, synthétiser et communiquer avec précision." },
      { title: "Langue vivante étrangère", description: "Communiquer dans un contexte professionnel et commercial avec une clientèle variée." },
      { title: "Culture économique, juridique et managériale", description: "Comprendre l’environnement des organisations et analyser leurs décisions économiques, juridiques et managériales." },
      { blocks: [0], title: "Relation client et négociation-vente", description: "Cibler, prospecter, négocier, accompagner le client, organiser un événement et exploiter l’information commerciale." },
      { blocks: [1], title: "Relation client à distance et digitalisation", description: "Maîtriser la relation omnicanale, animer la relation client digitale et développer le e-commerce." },
      { blocks: [2], title: "Relation client et animation de réseaux", description: "Promouvoir une offre chez des distributeurs et développer des réseaux de partenaires ou de vente directe." },
      { workshop: true, title: "Atelier de professionnalisation", description: "Préparer les situations professionnelles, les dossiers, les outils numériques et les épreuves du BTS." },
    ],
  },
  ci: {
    studentTitle: "Vous êtes curieux, à l’aise avec les langues et attiré par l’ailleurs",
    studentDetails: ["Le BTS CI transforme cette ouverture en compétences concrètes : négociation, import-export, logistique, langues et communication interculturelle.", "De vraies missions à dimension internationale", "L’anglais professionnel au quotidien", "Des compétences utiles dans tous les secteurs"],
    parentTitle: "Vous cherchez un diplôme solide et un cadre sérieux",
    parentDetails: ["Le parcours associe un diplôme national, deux années d’expérience professionnelle et le suivi d’une équipe BTS clairement identifiée.", "Diplôme d’État de niveau 5 (Bac +2) — RNCP 41759", "Sans frais de scolarité pour l’apprenti*", "Accompagnement de la candidature jusqu’au contrat"],
    missions: [
      {
        label: "Relier", title: "Créer la relation", scene: "mission-map",
        text: "Prospecter, négocier et fidéliser dans un environnement interculturel.",
        result: "Une relation commerciale internationale", items: ["Les interlocuteurs", "Les usages du pays", "Le suivi de la relation"],
      },
      {
        label: "Coordonner", title: "Gérer les opérations", scene: "secure-vehicle",
        text: "Organiser les flux, les documents, les risques et le suivi import-export.",
        result: "Un dossier import-export", items: ["La commande", "Les documents de transport", "Les délais"],
      },
      {
        label: "Développer", title: "Conquérir des marchés", scene: "risk-radar",
        text: "Analyser les opportunités et construire un développement commercial international.",
        result: "Un plan de développement", items: ["Le marché cible", "Les prospects", "Les actions à engager"],
      },
      {
        label: "Communiquer", title: "Travailler entre cultures", scene: "briefing",
        text: "Mobiliser l’anglais, une seconde langue vivante et les bons codes professionnels.",
        result: "Un échange adapté au partenaire", items: ["La langue de travail", "Le message commercial", "Les prochaines étapes"],
      },
    ],
    subjects: [
      { title: "Culture générale et expression", description: "Développer votre capacité à comprendre, synthétiser, argumenter et communiquer avec précision." },
      { title: "Anglais et seconde langue vivante", description: "Communiquer avec des clients, fournisseurs et partenaires dans un contexte professionnel international." },
      { title: "Culture économique, juridique et managériale", description: "Comprendre l’environnement économique, le droit et les décisions qui structurent les organisations." },
      { blocks: [0], title: "Relation commerciale dans un environnement interculturel", description: "Prospecter, négocier, exploiter les données clients et entretenir une relation commerciale internationale." },
      { blocks: [1], title: "Mise en œuvre des opérations internationales", description: "Organiser, sécuriser et suivre les opérations import-export, de la commande jusqu’à la livraison." },
      { blocks: [2], title: "Développement commercial international", description: "Étudier les marchés, repérer des opportunités et contribuer au développement de l’entreprise à l’étranger." },
    ],
  },
  pi: {
    studentTitle: "Vous aimez convaincre, conseiller et voir les projets prendre vie",
    studentDetails: ["Le BTS PI transforme cette énergie en compétences concrètes : prospection, estimation, visite, négociation, location et gestion.", "Des missions concrètes dès l’alternance", "Un métier de relation et de terrain", "Plusieurs voies : vente, location ou syndic"],
    parentTitle: "Vous cherchez un diplôme solide et un cadre sérieux",
    parentDetails: ["Le parcours associe un diplôme national, deux années d’expérience professionnelle et le suivi d’une équipe BTS clairement identifiée.", "Diplôme d’État de niveau 5 (Bac +2) — RNCP 38380", "Sans frais de scolarité pour l’apprenti*", "Accompagnement de la candidature jusqu’au contrat"],
    missions: [
      {
        label: "Vendre", title: "Conduire le projet client", scene: "profile-review",
        text: "Prospecter, estimer, négocier et accompagner une vente ou une location.",
        result: "Un dossier de transaction", items: ["Le projet du client", "Le bien recherché", "Les documents du mandat"],
      },
      {
        label: "Gérer", title: "Administrer les biens", scene: "evidence",
        text: "Suivre les locations, les dossiers, les loyers et la relation entre bailleurs et locataires.",
        result: "Un dossier locatif", items: ["Le bail", "Les loyers", "Le suivi du locataire"],
      },
      {
        label: "Copropriété", title: "Faire vivre les immeubles", scene: "team",
        text: "Préparer les décisions, suivre les budgets, les travaux, les sinistres et les contentieux.",
        result: "Un dossier de copropriété", items: ["Les demandes des résidents", "Les travaux", "Les décisions à suivre"],
      },
      {
        label: "Conseiller", title: "Valoriser le patrimoine", scene: "site-check",
        text: "Intégrer le droit, l’urbanisme, le bâti, le climat et les outils numériques au conseil.",
        result: "Un conseil documenté", items: ["Les caractéristiques du bien", "Les règles applicables", "La proposition au client"],
      },
    ],
    subjects: [
      { title: "Culture générale et expression", description: "Développer votre capacité à comprendre, synthétiser, argumenter et communiquer avec précision." },
      { title: "Anglais professionnel", description: "Communiquer avec les clients et les partenaires dans les principales situations des métiers immobiliers." },
      { title: "Environnement juridique et économique des activités immobilières", description: "Comprendre le droit, l’économie et la réglementation qui encadrent les opérations immobilières." },
      { blocks: [0], title: "Conduite du projet immobilier du client en vente ou location", description: "Prospecter, conseiller, constituer les dossiers, négocier et accompagner le client jusqu’à la conclusion de son projet." },
      { blocks: [1], title: "Administration des copropriétés et de l’habitat social", description: "Préparer les décisions, suivre la gestion administrative et financière et accompagner les occupants." },
      { blocks: [2, 3], title: "Professionnalité immobilière et gestion du bâti", description: "Construire votre identité professionnelle et conseiller sur le bâti, les travaux, les risques et les enjeux climatiques." },
    ],
  },
  cg: {
    studentTitle: "Vous aimez comprendre comment une entreprise fonctionne vraiment",
    studentDetails: ["Le BTS CG transforme votre rigueur et votre goût des chiffres en compétences concrètes : comptabilité, paie, fiscalité, budgets et analyse financière.", "Des missions concrètes dès l’alternance", "Des outils numériques et des cas réels", "Un métier présent dans tous les secteurs"],
    parentTitle: "Vous cherchez un diplôme reconnu et un cadre sérieux",
    parentDetails: ["Le parcours associe un diplôme national, deux années d’expérience professionnelle et le suivi d’une équipe BTS clairement identifiée.", "Diplôme d’État de niveau 5 (Bac +2) — RNCP 39159", "Sans frais de scolarité pour l’apprenti*", "Accompagnement de la candidature jusqu’au contrat"],
    missions: [
      {
        label: "Comptabiliser", title: "Fiabiliser les opérations", scene: "evidence",
        text: "Clients, fournisseurs, trésorerie, rapprochements bancaires et clôture.",
        result: "Des écritures justifiées", items: ["Les pièces comptables", "Le rapprochement", "Les écarts à vérifier"],
      },
      {
        label: "Déclarer", title: "Maîtriser fiscalité et social", scene: "compliance",
        text: "TVA, impôts, paie, obligations sociales et veille réglementaire.",
        result: "Un dossier fiscal ou social", items: ["Les données à collecter", "Les règles applicables", "Les échéances"],
      },
      {
        label: "Analyser", title: "Mesurer la performance", scene: "finance",
        text: "Coûts, budgets, trésorerie, rentabilité et diagnostic financier.",
        result: "Une analyse de gestion", items: ["Les coûts", "Le budget", "Les écarts de résultat"],
      },
      {
        label: "Piloter", title: "Éclairer les décisions", scene: "approval",
        text: "Tableaux de bord, reporting, données fiables et outils numériques.",
        result: "Une information fiable", items: ["Les données sources", "Les contrôles", "Le suivi des corrections"],
      },
    ],
    subjects: [
      { title: "Culture générale et expression", description: "Comprendre, synthétiser, argumenter et communiquer avec précision dans les situations professionnelles." },
      { title: "Anglais professionnel", description: "Communiquer dans les principales situations de travail et exploiter une documentation professionnelle." },
      { title: "Mathématiques appliquées", description: "Mobiliser les outils mathématiques utiles à l’analyse, à la gestion et à la prise de décision." },
      { title: "Culture économique, juridique et managériale", description: "Comprendre l’environnement des organisations et analyser les décisions économiques, juridiques et managériales." },
      { blocks: [0], title: "Analyse comptable, fiscale et sociale", description: "Traiter et justifier les obligations comptables, fiscales et sociales dans le respect des normes en vigueur." },
      { blocks: [0], title: "Pratiques comptables, fiscales et sociales", description: "Utiliser le système d’information comptable pour produire, contrôler et présenter une information fiable." },
      { blocks: [1], title: "Analyse de gestion et analyse financière", description: "Analyser les coûts, les budgets, la rentabilité, la trésorerie et la situation financière de l’organisation." },
      { blocks: [2], title: "Système d’information et outils numériques", description: "Structurer les données, utiliser un PGI, automatiser les contrôles et sécuriser l’information comptable." },
    ],
  },
  gpme: {
    studentTitle: "Le goût de l’organisation et du contact",
    studentDetails: ["Suivre un dossier jusqu’à sa conclusion.", "Travailler avec des clients, des fournisseurs et des collègues."],
    parentTitle: "Un diplôme et une expérience en entreprise",
    parentDetails: ["Un diplôme d’État de niveau bac +2.", "Une équipe qui suit le projet et les démarches d’alternance."],
    missions: [
      {
        label: "Suivre", title: "Traiter une commande", scene: "commercial",
        text: "Un client demande un devis. Vérifiez le besoin, le tarif et la disponibilité avant de confirmer la commande.",
        result: "Le dossier de commande", items: ["Le devis accepté", "La commande enregistrée", "La date de livraison"],
      },
      {
        label: "Vérifier", title: "Résoudre un écart de livraison", scene: "compliance",
        text: "Le bon de livraison diffère de la commande. Identifiez l’écart, contactez le fournisseur et proposez une action corrective.",
        result: "Une action corrective", items: ["Les pièces à comparer", "Le fournisseur à contacter", "La solution retenue"],
      },
      {
        label: "Analyser", title: "Préparer le point de gestion", scene: "finance",
        text: "Mettez à jour les encaissements et les décaissements pour signaler à la direction les échéances à venir.",
        result: "Un tableau de trésorerie", items: ["Les factures à régler", "Les recettes attendues", "Les échéances à signaler"],
      },
      {
        label: "Accueillir", title: "Préparer une arrivée", scene: "team",
        text: "Une nouvelle recrue rejoint la PME. Réunissez ses documents, planifiez son accueil et transmettez les informations à l’équipe.",
        result: "Un parcours d’intégration", items: ["Le dossier administratif", "Les accès à préparer", "Les rendez-vous de la première semaine"],
      },
    ],
    subjects: [
      { title: "Culture générale et expression", description: "Lire des documents, construire un raisonnement et rédiger une réponse argumentée." },
      { title: "Langue vivante étrangère", description: "Échanger avec un client ou un fournisseur et traiter une correspondance professionnelle." },
      { title: "Culture économique, juridique et managériale", description: "Comprendre le contexte économique et juridique des décisions prises en PME." },
      { blocks: [0], title: "Relations clients et fournisseurs", description: "Du devis au règlement, traiter les dossiers de vente et d’achat." },
      { blocks: [1], title: "Démarche qualité et gestion des risques", description: "Étudier un dysfonctionnement et conduire un projet pour le corriger." },
      { blocks: [2], title: "Fonctionnement et développement de la PME", description: "Organiser l’information, suivre les indicateurs et accompagner le développement de l’activité." },
      { blocks: [3], title: "Gestion des ressources humaines", description: "Suivre les dossiers des salariés et contribuer à leur intégration et à la formation." },
    ],
  },
};
