import { btsLearningArtwork as workshop, type BtsArtworkCode } from './btsIllustrations';
import { originalArtwork } from './originalArtwork';
import type { ManualIllustration } from './manualIllustrations';

type Exercise = { title: string; text: string; illustration: ManualIllustration };

export const btsImmersion = {
  mos: [
    { title: 'Faire une visite de site', text: 'Repérez les points de vigilance pendant une visite et restituez vos observations au responsable du site.', illustration: workshop.supervision },
    { title: 'Animer une prise de poste', text: 'À partir d’un planning, répartissez les missions et préparez le briefing de votre équipe.', illustration: workshop.management },
    { title: 'Rendre compte au client', text: 'Présentez le bilan de la prestation et proposez une amélioration à partir des événements consignés.', illustration: workshop.direction },
  ],
  mco: [
    { title: 'Conseiller un client en magasin', text: 'Un camarade joue le client. Découvrez son besoin et argumentez votre proposition.', illustration: originalArtwork['bts-mco-ventes'] },
    { title: 'Préparer une animation commerciale', text: 'Fixez un objectif, sélectionnez les produits et présentez votre projet d’animation à l’équipe.', illustration: workshop.projet },
    { title: 'Décider d’un réassort', text: 'Comparez les ventes, le stock et le budget pour proposer les quantités à commander.', illustration: workshop.finances },
  ],
  ndrc: [
    { title: 'Préparer une négociation', text: 'À partir d’une demande client, construisez une offre et défendez-la lors d’un rendez-vous simulé.', illustration: originalArtwork['bts-ndrc-negociation'] },
    { title: 'Relancer un prospect', text: 'Préparez votre appel, échangez avec le prospect joué par un camarade et consignez la prochaine action.', illustration: workshop.pilotage },
    { title: 'Animer un réseau de partenaires', text: 'Préparez une action commune et présentez aux partenaires les outils et le suivi prévus.', illustration: workshop.direction },
  ],
  ci: [
    { title: 'Répondre à un prospect étranger', text: 'Analysez une demande reçue de l’étranger et rédigez une réponse commerciale adaptée.', illustration: originalArtwork['bts-ci-prospection'] },
    { title: 'Organiser une expédition', text: 'Comparez deux offres de transport et préparez les documents de l’expédition.', illustration: originalArtwork['bts-ci-logistique'] },
    { title: 'Comparer deux marchés', text: 'Sélectionnez des indicateurs de marché et argumentez le choix du pays à prospecter.', illustration: workshop.finances },
  ],
  pi: [
    { title: 'Préparer une visite', text: 'À partir d’une fiche de bien, préparez les questions à poser et accueillez votre client pour une visite simulée.', illustration: originalArtwork['bts-pi-client'] },
    { title: 'Étudier un dossier de location', text: 'Vérifiez les pièces du dossier et préparez une réponse claire au candidat locataire.', illustration: workshop.conformite },
    { title: 'Préparer une assemblée de copropriété', text: 'À partir des demandes reçues, préparez les points à inscrire à l’ordre du jour.', illustration: workshop.direction },
  ],
  cg: [
    { title: 'Contrôler une facture', text: 'Rapprochez la facture, le bon de commande et la livraison, puis proposez l’écriture comptable.', illustration: workshop.conformite },
    { title: 'Réaliser un rapprochement bancaire', text: 'Comparez un relevé de banque au journal et expliquez les écarts constatés.', illustration: workshop.finances },
    { title: 'Présenter un budget', text: 'Calculez les écarts entre prévisions et réalisations et commentez-les pour le responsable.', illustration: originalArtwork['bts-cg-budget'] },
  ],
  gpme: [
    { title: 'Suivre une commande client', text: 'Vérifiez le devis, enregistrez la commande et préparez la confirmation au client.', illustration: workshop.client },
    { title: 'Organiser une réunion', text: 'Croisez les disponibilités de l’équipe, préparez l’ordre du jour et envoyez une convocation simulée.', illustration: workshop.pilotage },
    { title: 'Comparer des devis fournisseurs', text: 'Analysez les prix, les délais et les conditions, puis justifiez votre choix auprès du dirigeant.', illustration: workshop.finances },
  ],
} satisfies Record<BtsArtworkCode, [Exercise, Exercise, Exercise]>;
