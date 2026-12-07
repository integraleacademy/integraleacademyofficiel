import { btsApplicationUrl } from '../admissions';
import { a3pConfig } from '../a3p';
import { parcoursAgeLimit } from '../parcours-alternance';
import { PARIS_ADDRESS, PUGET_ADDRESS, contactInfo } from '../locations';
import { INFORMATION_REQUEST_URL } from '../../lib/contact-request';
import { frejusStudentResidence } from './logement';

const contact = { href: '/contact#demande', label: 'Écrire à l’équipe' };
const dates = { href: '/planning', label: 'Voir les prochaines sessions' };
const bts = { href: btsApplicationUrl(), label: 'Candidater en BTS' };
const brochure = { href: '/bts#formations-bts', label: 'Choisir mon BTS et demander sa brochure' };
const devis = { href: INFORMATION_REQUEST_URL, label: 'Demander un devis à l’école' };
const apprentissage = { href: 'https://www.service-public.gouv.fr/particuliers/vosdroits/F2918', label: 'Les règles du contrat d’apprentissage sur Service Public' };
const aif = { href: 'https://www.francetravail.fr/candidat/en-formation/mes-aides-financieres/laide-individuelle-a-la-formatio.html', label: 'La demande d’AIF sur France Travail' };
const cpf = { href: 'https://www.moncompteformation.gouv.fr/', label: 'Ouvrir Mon Compte Formation' };
const cnaps = { href: 'https://espace-usagers.cnaps.interieur.gouv.fr/usager/app/accueil', label: 'Ouvrir mon espace usager CNAPS' };
const officialAccess = { href: 'https://www.cnaps.interieur.gouv.fr/Demarches-en-ligne/Vous-etes-un-particulier/Se-former-aux-metiers-de-la-securite-privee/Se-former-aux-metiers-de-la-securite-privee', label: 'Les conditions d’entrée en formation du CNAPS' };
const centres = { href: '/contact#venir', label: 'Voir les accès aux deux centres' };

export const applicationQuestions = [
  {
    q: 'Puis-je candidater en BTS si je n’ai pas encore d’entreprise ?',
    a: 'Oui. Choisissez votre BTS et déposez votre dossier dès maintenant. Vous pouvez chercher un employeur pendant que l’école étudie votre candidature. Dès qu’une entreprise souhaite vous recruter, transmettez ses coordonnées et les missions proposées à Aurélie, responsable des BTS, pour préparer le contrat.',
    links: [bts], featured: true,
  },
  {
    q: 'Par où commencer pour m’inscrire à une formation professionnelle ?',
    a: 'Choisissez la formation et la session qui vous conviennent. Depuis sa fiche, demandez un échange avec l’école. Nous vérifions avec vous les conditions d’entrée, les pièces à réunir et la façon dont vous comptez financer le parcours. Vous recevez ensuite les indications pour finaliser votre inscription.',
    links: [dates, devis],
  },
  {
    q: 'Quelles pièces préparer pour ma candidature en BTS ?',
    a: 'Préparez votre CV, les informations sur votre scolarité et les justificatifs demandés dans le formulaire du BTS choisi. Si vous êtes en terminale, indiquez le bac que vous préparez. Si vous avez déjà trouvé une entreprise, gardez aussi le nom et les coordonnées de la personne chargée du recrutement.',
    links: [bts],
  },
  {
    q: 'Dois-je passer par Parcoursup pour candidater en BTS ?',
    a: 'Vous pouvez candidater directement auprès d’Intégrale Academy sur le portail des admissions. Si vous souhaitez aussi formuler un vœu sur Parcoursup, ouvrez la rubrique « Candidature » de la fiche du BTS. Vous y trouverez l’accès à Parcoursup lorsqu’il est disponible pour la promotion concernée.',
    links: [bts, { href: '/bts#formations-bts', label: 'Voir les fiches des BTS' }],
  },
  {
    q: 'Je suis en terminale. Dois-je attendre les résultats du bac pour candidater ?',
    a: 'Vous pouvez préparer et déposer votre candidature en indiquant le bac que vous passez. L’accès au BTS est prévu après le bac ou un titre équivalent. Quand vous recevez vos résultats, transmettez le justificatif demandé pour compléter votre dossier.',
    links: [bts],
  },
  {
    q: 'J’ai un diplôme étranger. Comment faire vérifier mon niveau pour un BTS ?',
    a: 'Indiquez le pays, l’intitulé exact du diplôme et l’année d’obtention à l’équipe admissions. Préparez le diplôme et les relevés correspondants. Demandez quelles pièces ou traductions sont nécessaires pour l’étude de votre dossier avant d’engager des frais.',
    links: [{ href: '/bts#contact-bts', label: 'Contacter la responsable des BTS' }],
  },
  {
    q: 'Comment recevoir la brochure d’un BTS ?',
    a: 'Dans le catalogue BTS, repérez le diplôme qui vous intéresse, cliquez sur « Recevoir la brochure » et remplissez le formulaire. Le lien arrive par e-mail à l’adresse que vous avez indiquée. Vous pouvez demander une brochure avant de candidater.',
    links: [brochure],
  },
  {
    q: 'Je n’ai pas reçu le mail de la brochure BTS. Que faire ?',
    a: 'Recherchez « Intégrale Academy » dans votre messagerie, y compris dans les courriers indésirables. Si vous avez saisi une mauvaise adresse, renouvelez la demande avec la bonne. Si le message manque toujours, indiquez-nous le BTS et l’adresse utilisée.',
    links: [brochure, contact],
  },
  {
    q: 'Comment savoir si ma candidature a bien été reçue ?',
    a: 'Consultez le message de confirmation et, si vous avez reçu un accès, ouvrez votre espace candidat pour suivre le dossier. En cas de doute, indiquez-nous le nom utilisé, la formation, la date d’envoi et votre adresse e-mail. Nous pourrons retrouver votre candidature.',
    links: [contact],
  },
  {
    q: 'Comment corriger une erreur ou ajouter un justificatif à mon dossier ?',
    a: 'Reprenez le dernier e-mail concernant votre candidature et suivez le lien ou les consignes pour compléter votre dossier. Si la modification est impossible, répondez au message en précisant la rubrique concernée. L’équipe vous indiquera comment transmettre le document sans créer une seconde candidature.',
  },
  {
    q: 'Ma place est-elle réservée après une demande de renseignements ou un devis ?',
    a: 'Une demande de renseignements ouvre un échange et un devis indique le prix du parcours. Pour organiser votre venue, attendez la confirmation de l’école pour la session choisie. Elle tient compte des places disponibles, des conditions d’entrée et, selon votre situation, de votre financement ou de votre contrat.',
  },
  {
    q: 'Il manque une pièce et la session approche. Que faire ?',
    a: 'Indiquez à l’équipe la pièce manquante, la date prévue pour l’obtenir et la session visée. Nous vous dirons si votre dossier peut avancer ou s’il faut envisager une autre date. Pour une autorisation obligatoire avant la formation, attendez la décision avant de vous déplacer.',
    links: [contact, dates],
  },
  {
    q: 'Puis-je changer de date, de centre ou annuler ma venue ?',
    a: 'Prévenez l’école dès que possible en donnant votre formation et les dates concernées. Pour un report, il faut vérifier la disponibilité et, le cas échéant, modifier le dossier de financement. Pour une annulation, consultez votre contrat ou votre convention. Si vous avez réservé via le CPF, signalez aussi l’annulation depuis votre dossier Mon Compte Formation.',
    links: [contact, { href: 'https://www.moncompteformation.gouv.fr/espace-public/quelles-consequences-en-cas-dannulation-de-mon-inscription-a-une-formation', label: 'Vérifier mes conditions d’annulation sur Mon Compte Formation' }],
  },
  {
    q: 'À qui parler si j’hésite entre plusieurs parcours ?',
    a: 'Appelez le standard au ' + contactInfo.phone + ' du lundi au vendredi de 9 h à 17 h. Pour un BTS ou une recherche d’entreprise, demandez Aurélie, responsable des BTS. Pour une formation professionnelle ou un financement, Cassandre, responsable commerciale, pourra vous orienter. Précisez le métier que vous aimeriez exercer.',
    links: [{ href: '/contact#coordonnees', label: 'Téléphone, WhatsApp et e-mail' }],
  },
];

export const financeQuestions = [
  {
    q: 'Combien coûtent les formations APS, A3P, DESP et VTC en 2027 ?',
    a: 'Les tarifs 2027 sont de 1 700 € TTC pour l’APS, 4 250 € TTC pour l’A3P, 4 350 € TTC pour le DESP initial et 3 850 € TTC pour le DESP par la VAE. La formule VTC tout inclus coûte 1 500 €. Si vous demandez une prise en charge, faites établir un devis pour la formation et la session précises.',
    links: [dates, devis],
  },
  {
    q: 'Comment récupérer une facture pour mon entreprise ou ma comptabilité ?',
    a: 'Indiquez à l’école le nom du participant, la formation, la session et le nom du payeur figurant sur le dossier. Si vous avez déjà réglé une échéance, précisez laquelle. Ces informations permettent d’identifier la facture correspondant au bon dossier.',
    links: [contact],
  },
  {
    q: 'Comment obtenir un devis pour mon employeur ou France Travail ?',
    a: 'Indiquez à l’école la formation, la session, le lieu et l’organisme qui étudie votre demande. Nous pouvons établir le devis accompagné du programme. Pour une aide individuelle à la formation, vous devrez ensuite relire et valider le devis dans votre espace personnel afin que votre conseiller France Travail puisse l’étudier.',
    links: [devis, aif], featured: true,
  },
  {
    q: 'Où voir mon solde CPF et ce que je devrai payer ?',
    a: 'Connectez-vous à Mon Compte Formation, consultez vos droits puis ouvrez l’offre de la session choisie. La simulation distingue vos droits utilisables, les financements complémentaires et la somme à payer. Vérifiez ce dernier montant avant de valider, même si votre solde paraît suffisant.',
    links: [cpf],
  },
  {
    q: 'Comment utiliser le CPF si je n’ai pas l’Identité Numérique La Poste ?',
    a: 'Mon Compte Formation accepte aussi France Identité avec une identité numérique certifiée. Si vous ne remplissez les conditions d’aucune des deux solutions, une procédure de vérification d’identité alternative existe. Engagez la démarche assez tôt pour pouvoir confirmer votre dossier avant la session.',
    links: [{ href: 'https://www.moncompteformation.gouv.fr/espace-public/france-connect-comment-vous-inscrire-votre-formation', label: 'Choisir ma méthode d’identification' }, { href: 'https://www.moncompteformation.gouv.fr/espace-public/je-ne-remplis-pas-les-conditions-pour-utiliser-franceconnect', label: 'Suivre la procédure alternative' }],
  },
  {
    q: 'Mes droits CPF sont insuffisants. Qui peut compléter ?',
    a: 'Si vous êtes salarié, votre employeur peut participer. Si vous êtes inscrit à France Travail, vous pouvez demander une aide complémentaire depuis Mon Compte Formation lorsque cette option est proposée dans votre dossier. Le simulateur affiche la somme qui reste à votre charge après la décision du financeur.',
    links: [{ href: 'https://www.moncompteformation.gouv.fr/espace-public/je-suis-demandeur-demploi-comment-fonctionne-laide-france-travail', label: 'Demander un complément à France Travail' }, { href: 'https://www.moncompteformation.gouv.fr/espace-public/comment-obtenir-une-dotation-de-la-part-de-mon-employeur', label: 'Demander une participation à mon employeur' }],
  },
  {
    q: 'Dois-je prévenir mon employeur si j’utilise mon CPF ?',
    a: 'Si vous êtes salarié du privé et que les cours ont lieu entièrement en dehors de votre temps de travail, vous pouvez utiliser votre CPF sans demander l’accord de votre employeur. Si des heures de cours tombent sur votre temps de travail, demandez son accord pour vous absenter. Vérifiez aussi les dates de présence au centre de formation et d’examen.',
    links: [{ href: 'https://www.service-public.gouv.fr/particuliers/vosdroits/F14039', label: 'Vérifier les règles sur Service Public' }],
  },
  {
    q: 'Je suis demandeur d’emploi. Ma rémunération est-elle prévue pendant la formation ?',
    a: 'Le paiement des frais de formation et votre revenu pendant les cours font l’objet de deux décisions distinctes. Avant de vous engager, demandez à votre conseiller France Travail ce que vous percevrez pour les dates retenues, notamment si vos droits arrivent à leur terme en cours de session.',
    links: [aif],
  },
  {
    q: 'Puis-je payer personnellement ou échelonner le règlement ?',
    a: 'Oui, vous pouvez demander un devis en financement personnel. Indiquez la session et la somme que vous financez vous-même. Si un règlement en plusieurs fois est proposé pour votre parcours, demandez l’échéancier écrit avec le montant de chaque paiement et les dates de prélèvement.',
    links: [devis],
  },
  {
    q: 'Transport, repas et hébergement sont-ils compris dans le prix ?',
    a: 'Vérifiez les lignes de votre devis. Le tarif pédagogique couvre la formation indiquée. Pour l’A3P par exemple, le dortoir fait l’objet d’une réservation et d’un tarif distincts. Si ces frais vous posent difficulté, demandez à votre financeur quelles aides sont possibles avant de réserver.',
    links: [{ href: '/formations-securite/a3p-apr', label: 'Voir l’hébergement du parcours A3P' }],
  },
  {
    q: 'À quoi sert un OPCO et qui doit le contacter ?',
    a: 'L’opérateur de compétences, ou OPCO, est l’interlocuteur de l’entreprise pour la prise en charge de certaines formations, dont l’apprentissage. Donnez à votre employeur le programme, le devis ou le calendrier dont il a besoin. L’entreprise et l’école réunissent ensuite les éléments propres à votre contrat.',
    links: [{ href: '/entreprises', label: 'Les démarches côté entreprise' }],
  },
];

export const apprenticeshipQuestions = [
  {
    q: 'Qui paie les cours et qui me verse mon salaire en apprentissage ?',
    a: 'Vous avez 0 € de frais de scolarité pour le parcours couvert par votre contrat d’apprentissage. Vous êtes salarié de l’entreprise et c’est elle qui vous verse votre salaire à partir du début du contrat. Le temps passé en cours au CFA fait partie du temps de travail.',
    links: [apprentissage],
  },
  {
    q: 'Quel salaire vais-je toucher en alternance ?',
    a: 'Le salaire minimum en apprentissage dépend notamment de votre âge et de l’année du contrat. La convention collective et un précédent contrat peuvent modifier le calcul. Pour obtenir un montant adapté à votre cas, utilisez les règles et le simulateur indiqués sur Service Public avec la date de début envisagée.',
    links: [apprentissage],
  },
  {
    q: 'J’ai 29 ans ou plus. Puis-je faire un apprentissage ?',
    a: 'En règle générale, vous pouvez commencer un contrat jusqu’à la veille de vos 30 ans. Des dérogations existent, notamment en cas de reconnaissance de la qualité de travailleur handicapé. Chez Intégrale Academy, la promotion du parcours sécurité d’un an s’adresse aux candidats de moins de ' + parcoursAgeLimit + ' ans. Si vous avez déjà cet âge, le CFA peut étudier avec vous les autres parcours accessibles.',
    links: [apprentissage, { href: '/parcoursalternance', label: 'Vérifier les critères du parcours sécurité' }],
  },
  {
    q: 'L’école m’aide-t-elle à trouver un employeur ?',
    a: 'Oui. L’équipe peut vous aider à cibler les entreprises et à présenter votre candidature. Préparez un CV, votre zone de déplacement et deux ou trois exemples de missions qui vous intéressent. Poursuivez vos propres démarches en parallèle. L’entreprise choisit le candidat qu’elle recrute.',
    links: [{ href: '/bts#contact-bts', label: 'Parler de ma recherche avec la responsable des BTS' }],
  },
  {
    q: 'Une entreprise veut me recruter. Que dois-je lui envoyer ?',
    a: 'Transmettez-lui la fiche du parcours et le calendrier des cours. Demandez ensuite le nom de votre contact et une description de vos futures missions. Avec ces éléments, le CFA peut vérifier le lien avec le diplôme et préparer le contrat avec l’employeur.',
    links: [{ href: '/entreprises', label: 'Partager les informations pour l’employeur' }],
  },
  {
    q: 'Quels sont les jours de cours et les jours en entreprise pour un BTS ?',
    a: 'En BTS MOS, vous alternez 15 jours à l’école et 15 jours en entreprise. Pour les BTS MCO, NDRC, CI, PI, CG et GPME, comptez deux jours de cours et trois jours en entreprise par semaine. Communiquez le calendrier de votre promotion à l’employeur pour connaître les jours et les semaines exacts.',
    links: [{ href: '/bts#alternance-bts', label: 'Comparer les rythmes des BTS' }],
  },
  {
    q: 'Puis-je faire mon alternance dans une autre région ?',
    a: 'Oui, selon le parcours. Pour un BTS proposé en visioconférence, vous pouvez suivre les cours en direct et travailler chez un employeur de votre région. Si votre parcours comporte des exercices au centre de formation, vérifiez les déplacements à prévoir. Dans les deux cas, renseignez-vous aussi sur le lieu des examens.',
  },
  {
    q: 'À quoi sert le maître d’apprentissage ?',
    a: 'Dans l’entreprise, le maître d’apprentissage vous accompagne au quotidien. Il vous montre comment faire, suit votre progression et échange avec le CFA. Avant la signature, demandez qui tiendra ce rôle et quelles missions vous pourrez exercer au fil du contrat.',
    links: [apprentissage],
  },
  {
    q: 'Mon contrat d’apprentissage est rompu. Puis-je continuer les cours ?',
    a: 'Prévenez le CFA dès la rupture pour organiser la suite. Si vous recherchez un nouvel employeur, vous pouvez poursuivre la formation théorique au CFA pendant six mois après la rupture. L’équipe peut vous aider à chercher un nouveau contrat et à faire le point sur votre situation.',
    links: [apprentissage, contact],
  },
  {
    q: 'Quelle différence entre le parcours sécurité d’un an et le BTS MOS ?',
    a: 'Le parcours d’un an prépare trois qualifications de terrain, l’APS, l’A3P et le SSIAP 1. Le BTS MOS prépare en deux ans à organiser des prestations, encadrer une équipe et suivre la relation client. Si vous débutez et voulez exercer rapidement comme agent, regardez le premier. Si vous visez l’organisation et l’encadrement, comparez les missions du BTS.',
    links: [{ href: '/parcoursalternance', label: 'Découvrir le parcours d’un an' }, { href: '/bts/mos', label: 'Découvrir le BTS MOS' }],
  },
];

export const campusQuestions = [
  {
    q: 'Comment venir au centre de formation de Puget-sur-Argens ? Y a-t-il un parking ?',
    a: 'Le campus se trouve au ' + PUGET_ADDRESS + ', dans la zone du Carreou, à environ 500 mètres de l’A8. Le stationnement est gratuit. En bus, prenez la ligne 4 et descendez à l’arrêt Général de Gaulle. Vérifiez l’heure d’arrivée sur votre convocation.',
    links: [centres],
  },
  {
    q: 'Quelle est l’adresse du centre de Paris et quel métro prendre ?',
    a: 'Le centre se trouve au ' + PARIS_ADDRESS + ', à environ 50 mètres du Grand Rex. La station Bonne Nouvelle est desservie par les lignes 8 et 9. Regardez le lieu inscrit sur votre convocation avant de réserver votre trajet, notamment pour l’examen.',
    links: [centres],
  },
  {
    q: 'Puis-je visiter le centre avant de choisir ma formation ?',
    a: 'Oui. Sur la page de l’école, ouvrez le formulaire de visite et choisissez Puget-sur-Argens ou Paris. Indiquez vos disponibilités et attendez la confirmation du rendez-vous avant de venir.',
    links: [{ href: '/ecole#visite', label: 'Demander une visite du centre' }],
  },
  {
    q: 'Puis-je dormir sur place pendant ma formation ?',
    a: 'Pour l’A3P à Puget-sur-Argens, vous pouvez réserver une place dans le dortoir collectif du centre de formation, selon les disponibilités. Le tarif 2027 est de ' + a3pConfig.accommodationPriceLabel + ' pour toute la formation.\n\n' +
      'Pour un BTS, le campus ne propose pas d’internat. Vous pouvez demander un logement à la Maison des Étudiants de Fréjus, y compris pour un court séjour. Pour un autre parcours, indiquez vos dates et votre centre à l’équipe afin de préparer votre séjour.',
    links: [{ href: a3pConfig.pageUrl + '#hebergement', label: 'Voir les conditions d’hébergement en A3P' }, frejusStudentResidence], featured: true,
  },
  {
    q: 'Puis-je apporter mon repas au campus de Puget ?',
    a: 'Le campus dispose d’un espace détente avec des équipements de cuisine et un distributeur de boissons et de snacks. Pour un besoin précis, comme conserver un repas au frais ou réchauffer un plat, demandez à l’accueil quels équipements seront accessibles à votre groupe.',
    links: [centres],
  },
  {
    q: 'Que dois-je apporter le premier jour et quelle tenue prévoir ?',
    a: 'Relisez votre convocation pour connaître l’heure, l’adresse, la tenue et le matériel propres à votre session. Prévoyez votre pièce d’identité en cours de validité et de quoi prendre des notes. Avant d’acheter une tenue, un ordinateur ou des chaussures pour les exercices, vérifiez la liste de votre formation.',
  },
  {
    q: 'Je vais être en retard ou absent. Qui prévenir ?',
    a: 'Prévenez l’école dès que possible au ' + contactInfo.phone + ' en indiquant votre nom, la formation et la journée concernée. En alternance, avertissez aussi votre employeur. L’équipe vous précisera le justificatif attendu et les conséquences éventuelles sur les heures obligatoires ou l’évaluation.',
    links: [contact],
  },
  {
    q: 'Comment se passent les cours à distance ? Puis-je les suivre le soir ?',
    a: 'Un cours en visioconférence se suit en direct avec le groupe, à l’heure prévue. Un module en e-learning se travaille en autonomie dans la période indiquée. En BTS à distance, vous devez être disponible aux horaires des cours. Pour l’APS ou le DESP initial, regardez aussi les dates de présence obligatoire au centre de formation.',
  },
  {
    q: 'Quel matériel me faut-il pour suivre les cours en ligne ?',
    a: 'Pour une classe en direct, prévoyez un ordinateur, une connexion stable, un micro et un endroit où vous pouvez participer. Testez le lien avant le premier cours. Si vous disposez uniquement d’un téléphone ou si vous avez besoin d’un équipement particulier, signalez-le avant le démarrage.',
  },
  {
    q: 'Je n’ai pas reçu mon lien de connexion ou j’ai perdu mon mot de passe.',
    a: 'Retrouvez le dernier message de l’école et vérifiez les courriers indésirables. Utilisez « Mot de passe oublié » si la plateforme le propose. Si l’accès reste bloqué, communiquez votre nom, la formation, l’adresse e-mail utilisée et le message d’erreur. Gardez votre mot de passe pour vous.',
    links: [contact],
  },
];

export const accessibilityQuestions = [
  {
    q: 'Comment demander un aménagement lié à un handicap ?',
    a: 'Contactez le référent handicap avant le début des cours. Décrivez le besoin concret, par exemple lire un support agrandi, accéder à la salle en fauteuil ou disposer de pauses. Le référent examinera avec vous les adaptations possibles pour le lieu, les cours et les évaluations.',
    links: [{ href: 'mailto:handicap@integraleacademy.com', label: 'Écrire au référent handicap' }, contact],
  },
  {
    q: 'Comment vérifier l’accès à la salle si je me déplace en fauteuil ?',
    a: 'À Paris, la salle du 34 rue Poissonnière se trouve au premier étage, accessible par un escalier, sans ascenseur. Si cet accès ne vous convient pas, signalez-le avant de réserver pour étudier une autre solution. Pour Puget-sur-Argens, précisez votre session et vos besoins pour vérifier le trajet depuis le parking, la salle et les sanitaires.',
    links: [centres, contact],
  },
  {
    q: 'J’ai un trouble dys ou des difficultés de lecture. À qui en parler ?',
    a: 'Expliquez au référent handicap quels supports vous aident à apprendre, par exemple des textes plus lisibles ou des consignes écrites. Pour un examen, signalez votre besoin dès la candidature. Les justificatifs, les délais et la décision d’aménagement dépendent de l’organisateur de l’épreuve.',
    links: [{ href: 'mailto:handicap@integraleacademy.com', label: 'Contacter le référent handicap' }],
  },
  {
    q: 'Un aménagement des cours vaut-il aussi pour l’examen ?',
    a: 'La demande d’aménagement d’examen suit une démarche propre au diplôme. Prenez contact dès votre entrée en formation pour connaître l’organisateur, les pièces et la date limite. Conservez sa décision écrite pour savoir précisément ce qui est prévu le jour de l’épreuve.',
    links: [contact],
  },
  {
    q: 'Dois-je donner mes informations médicales dans le formulaire de contact ?',
    a: 'Indiquez simplement que vous souhaitez échanger avec le référent handicap et comment vous joindre. Vous pourrez préciser vos besoins directement avec lui. Si un certificat est obligatoire pour la formation, l’équipe vous expliquera quel document fournir et à qui l’adresser.',
  },
];

export const examQuestions = [
  {
    q: 'Où trouver ma convocation, l’heure et le lieu exact de l’examen ?',
    a: 'La convocation de votre session fait foi pour l’adresse, l’heure de présentation et les pièces à apporter. Vérifiez votre messagerie, y compris les indésirables, et l’espace candidat indiqué par l’organisateur. Si l’épreuve approche et que vous n’avez rien reçu, donnez à l’école votre nom, la formation et la date prévue.',
    links: [contact], featured: true,
  },
  {
    q: 'Les dates du planning correspondent-elles aux cours ou à l’examen ?',
    a: 'Ouvrez le détail de la session. Les journées de cours, les périodes à distance et la date d’examen y sont distinguées lorsqu’elles sont connues. Pour le VTC, repérez aussi la clôture des candidatures à l’examen théorique. Votre convocation précise le rendez-vous individuel.',
    links: [dates],
  },
  {
    q: 'Quelles pièces dois-je présenter le jour de l’examen ?',
    a: 'Suivez la liste de votre convocation, en particulier les consignes sur la pièce d’identité originale, sa validité et le matériel autorisé. Si votre pièce expire ou si le nom indiqué comporte une erreur, contactez l’organisateur avant l’épreuve.',
  },
  {
    q: 'Où sont publiés les résultats et quand vais-je les recevoir ?',
    a: 'Le mode de publication dépend de l’examen. Pour un BTS, suivez les indications du service des examens de votre académie. Pour le VTC, consultez les messages et l’espace candidat de la chambre de métiers et de l’artisanat. Pour une session organisée au centre de formation, l’équipe vous indique le mode de communication du jury.',
  },
  {
    q: 'J’ai raté ou manqué une épreuve. Puis-je la repasser ?',
    a: 'Conservez votre relevé de résultats ou votre justificatif d’absence et contactez l’organisateur. Il vous précisera les épreuves à repasser, les éventuels acquis conservés, les dates de nouvelle présentation et les frais applicables. En cas d’absence, faites-le dès que possible.',
    links: [contact],
  },
  {
    q: 'Comment demander une attestation de présence ou de fin de formation ?',
    a: 'Indiquez à l’école votre nom utilisé pendant la formation, l’intitulé du parcours, le centre et les dates. Précisez le document demandé par votre employeur ou votre financeur. Une attestation de présence justifie votre participation. Le justificatif de réussite relève des résultats de l’évaluation.',
    links: [contact],
  },
  {
    q: 'J’ai perdu mon diplôme. Comment obtenir un duplicata ou une attestation ?',
    a: 'Pour un BTS, contactez le service des examens de l’académie qui a délivré le diplôme. Pour un titre professionnel, un SSIAP ou un SST, commencez par indiquer à l’école l’année, le centre et le nom porté sur le document. Elle pourra identifier le bon interlocuteur et la pièce que vous pouvez obtenir.',
    links: [contact],
  },
  {
    q: 'Comment vérifier si un titre est reconnu et à quel niveau ?',
    a: 'Recherchez le numéro RNCP sur France compétences. Vérifiez l’intitulé exact, le niveau, le certificateur et les dates d’enregistrement de la fiche. Une formation annoncée avec un « niveau visé » et une demande en cours d’instruction attend encore la décision de France compétences.',
    links: [{ href: 'https://www.francecompetences.fr/recherche-resultats/?types=certification', label: 'Consulter le répertoire de France compétences' }],
  },
  {
    q: 'Les cours à distance permettent-ils aussi de passer l’examen depuis chez moi ?',
    a: 'Le format des cours et celui des épreuves sont définis séparément. Par exemple, la théorie VTC se prépare en ligne et les deux épreuves se passent sur convocation. Pour un BTS suivi en visioconférence, vérifiez votre centre d’examen auprès de l’académie avant de réserver un déplacement.',
  },
];

export const cnapsQuestions = [
  {
    q: 'Quelles démarches CNAPS dois-je faire avant la formation APS ou A3P ?',
    a: 'Si vous débutez en sécurité privée, il vous faut une autorisation préalable du Conseil national des activités privées de sécurité pour l’activité préparée. L’école vous aide à constituer le dossier et vous fournit le justificatif de préinscription. Si vous avez déjà une carte professionnelle en cours de validité, présentez-la à l’équipe pour vérifier votre situation avant le début des cours.',
    links: [officialAccess, cnaps], featured: true,
  },
  {
    q: 'Où suivre ma demande ou répondre à une demande de pièce du CNAPS ?',
    a: 'Connectez-vous au portail usager du CNAPS, Dracar Ultimate, avec le compte utilisé pour le dépôt. Ouvrez votre dossier et retrouvez sa référence, son état et les éventuelles demandes de complément. Communiquez ensuite la décision à l’école pour vérifier votre entrée en session.',
    links: [cnaps],
  },
  {
    q: 'Le récépissé de dépôt me permet-il de commencer les cours ?',
    a: 'Pour une première entrée soumise à autorisation, il faut attendre la décision favorable du CNAPS. Un accusé de réception prouve que le dossier a été déposé. Si la date de début approche, y compris pour les premiers modules à distance, prévenez l’école pour examiner le calendrier.',
    links: [officialAccess],
  },
  {
    q: 'Quelle différence entre l’autorisation préalable et la carte professionnelle ?',
    a: 'L’autorisation préalable vous permet d’entrer en formation. Pour exercer ensuite une activité de sécurité privée réglementée, vous devez avoir la carte professionnelle correspondant à cette activité. Après la réussite à l’examen, joignez votre justificatif d’aptitude à votre demande auprès du CNAPS.',
    links: [cnaps],
  },
  {
    q: 'J’ai déjà une carte professionnelle. Puis-je exercer une autre activité avec ?',
    a: 'Regardez les activités inscrites sur votre carte. Si vous souhaitez par exemple passer de la surveillance à la protection physique des personnes, faites vérifier la qualification et les démarches nécessaires pour ajouter cette activité. Attendez l’autorisation correspondante avant de prendre un poste qui l’exige.',
    links: [cnaps],
  },
  {
    q: 'Je suis ressortissant étranger. Quelles pièces préparer pour la sécurité privée ?',
    a: 'La liste dépend notamment de votre nationalité, de votre situation de séjour et de la demande envisagée. Le CNAPS précise les justificatifs acceptés, notamment pour la maîtrise du français lorsqu’elle est exigée. Consultez sa liste officielle avant de faire traduire des documents ou de payer un test.',
    links: [officialAccess],
  },
  {
    q: 'Je n’ai pas encore reçu ma carte professionnelle après le diplôme. Puis-je prendre mon poste ?',
    a: 'Pour occuper un poste soumis à carte professionnelle, votre employeur doit pouvoir vérifier votre droit à exercer l’activité concernée. Présentez-lui votre situation avant la prise de poste. La réussite à l’examen et le dépôt d’une demande sont deux étapes distinctes de la délivrance de la carte.',
    links: [cnaps],
  },
];
