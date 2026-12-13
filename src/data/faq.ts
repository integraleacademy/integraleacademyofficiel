import { INFORMATION_REQUEST_URL } from '@/lib/contact-request';
import { PARIS_ADDRESS, PUGET_ADDRESS } from './locations';

export const globalFaq = [
  {
    q: 'Quelles formations propose Intégrale Academy ?',
    a: 'Vous pouvez apprendre un métier de la sécurité privée, de la sécurité incendie ou du transport VTC, ou préparer un diplôme en alternance. Le catalogue présente sept BTS, des bachelors, deux mastères en intelligence artificielle et des titres professionnels en paie, ressources humaines, accueil, secrétariat médical, surveillance et formation d’adultes.',
    links: [{ href: '/#formations', label: 'Explorer le catalogue' }, { href: '/planning', label: 'Voir les sessions programmées' }],
  },
  {
    q: 'Quelle formation choisir pour devenir agent de sécurité privée ?',
    a: 'Pour travailler en surveillance ou en gardiennage, le titre d’agent de prévention et de sécurité (TFP APS) prépare aux missions d’agent. À Puget-sur-Argens, la formation dure 175 heures, avec une partie à distance et une partie au centre de formation. Après la réussite, vous demandez au CNAPS la carte professionnelle correspondant à cette activité.',
    links: [{ href: '/formations-securite/aps', label: 'Voir la formation APS' }],
  },
  {
    q: 'Comment se former aux métiers de la sécurité incendie ?',
    a: 'Le SSIAP 1 prépare au métier d’agent de sécurité incendie, le SSIAP 2 à celui de chef d’équipe et le SSIAP 3 à celui de chef de service. Si vous exercez déjà, prenez votre diplôme, votre dernière attestation et vos justificatifs d’activité pour déterminer si vous avez besoin d’un recyclage ou d’une remise à niveau.',
    links: [{ href: '/formations-securite/ssiap', label: 'Comparer les niveaux SSIAP' }, { href: '/formations-securite/recyclage-remise-a-niveau-ssiap', label: 'Choisir entre recyclage et remise à niveau' }],
  },
  {
    q: 'Quelle formation suivre pour travailler dans la protection rapprochée ?',
    a: 'Le TFP A3P prépare au métier d’agent de protection physique des personnes, aussi appelé agent de protection rapprochée (APR). Il comprend 328 heures de formation en présentiel à Puget-sur-Argens, hors examen. Vérifiez les conditions d’accès avant de réserver une session ou une place en dortoir.',
    links: [{ href: '/formations-securite/a3p-apr', label: 'Découvrir le parcours A3P / APR' }],
  },
  {
    q: 'Comment préparer un projet de direction d’entreprise de sécurité ?',
    a: 'La formation DESP initiale permet d’acquérir les compétences de gestion et de direction. Si vous exercez déjà ces responsabilités, la validation des acquis de l’expérience (VAE) permet de les présenter à un jury. Pour choisir, partez de ce que vous faites déjà, par exemple recruter, établir un budget ou négocier un contrat.',
    links: [{ href: '/despvaeouinitial', label: 'Comparer formation initiale et VAE' }],
  },
  {
    q: 'Que comprend la formation chauffeur VTC tout inclus ?',
    a: 'Pour 1 500 €, la formule complète prévoit la théorie en ligne, le livre envoyé par courrier, la préparation pratique avec un formateur, les frais d’examen et le véhicule à double commande pour l’épreuve pratique. Vérifiez la date limite d’inscription à l’examen théorique avant de choisir votre session.',
    links: [{ href: '/vtc', label: 'Voir le prochain examen et la formule VTC' }],
  },
  {
    q: 'Quels BTS peut-on préparer en alternance ?',
    a: 'Sept BTS sont proposés. Pour le commerce, comparez le MCO (point de vente), le NDRC (relation client et vente) et le CI (commerce international). Pour la gestion, regardez le GPME (gestion d’une petite ou moyenne entreprise) et le CG (comptabilité et gestion). Le PI prépare aux professions immobilières et le MOS au management opérationnel de la sécurité.',
    links: [{ href: '/bts#formations-bts', label: 'Comparer les sept BTS' }],
  },
  {
    q: 'Peut-on suivre les cours de BTS à distance ?',
    a: 'Oui, lorsque votre promotion propose la visioconférence. Vous suivez les cours en direct avec les formateurs aux heures de l’emploi du temps. Les périodes en entreprise restent prévues au contrat. Pour organiser vos déplacements, vérifiez aussi où auront lieu les examens.',
    links: [{ href: '/bts', label: 'Voir les formats des BTS' }],
  },
  {
    q: 'Où se déroulent les formations ?',
    a: 'Le campus principal est situé au ' + PUGET_ADDRESS + '. Le centre parisien se trouve au ' + PARIS_ADDRESS + '. Le présentiel du DESP est proposé dans les deux villes selon les sessions. L’APS et l’A3P se déroulent à Puget-sur-Argens. Vérifiez le lieu inscrit sur la fiche de votre session.',
    links: [{ href: '/contact#venir', label: 'Voir les centres et les itinéraires' }, { href: '/planning', label: 'Voir le lieu de ma session' }],
  },
  {
    q: 'Comment financer ma formation ?',
    a: 'Si vous êtes salarié, vérifiez vos droits CPF et les possibilités de prise en charge par votre employeur. Si vous êtes inscrit à France Travail, parlez de votre projet à votre conseiller France Travail avant le début des cours. En apprentissage, vous avez 0 € de frais de scolarité pour le parcours couvert par le contrat. Pour un financement personnel, demandez un devis pour la session souhaitée.',
    links: [{ href: '/financements', label: 'Voir les solutions selon ma situation' }],
  },
  {
    q: 'Où trouver les prochaines dates et les places disponibles ?',
    a: 'Ouvrez le planning, choisissez votre formation et filtrez par lieu. Le détail de chaque session distingue les dates à distance, les journées au centre de formation et l’examen lorsque sa date est connue. Si une session vous intéresse, ouvrez-la pour entamer votre démarche et faire confirmer votre place.',
    links: [{ href: '/planning', label: 'Ouvrir le planning des formations' }], featured: true,
  },
  {
    q: 'Quels sont les prérequis avant de commencer ?',
    a: 'Consultez les conditions d’accès du parcours qui vous intéresse. Pour un BTS, regardez le diplôme demandé. Pour l’APS ou l’A3P, vérifiez les démarches CNAPS. En SSIAP, les conditions dépendent du niveau. Pour le VTC, la date d’obtention de votre permis B compte. Préparez les diplômes et les cartes que vous détenez pour faire vérifier votre situation.',
    links: [{ href: '/contact#demande', label: 'Vérifier mes conditions d’entrée' }],
  },
  {
    q: 'Comment s’inscrire ou demander des informations ?',
    a: 'Pour une formation professionnelle, ouvrez la fiche du parcours et choisissez la session qui vous convient. Pour un BTS, cliquez sur « Candidater » sur la fiche du diplôme. Une demande de brochure permet de découvrir un programme avant de déposer une candidature.',
    links: [{ href: INFORMATION_REQUEST_URL, label: 'Demander des renseignements' }, { href: '/bts#formations-bts', label: 'Choisir un BTS' }],
  },
  {
    q: 'Je suis en reconversion. Comment choisir entre deux formations ?',
    a: 'Notez les deux postes qui vous intéressent et comparez des offres d’emploi près de chez vous. Relevez les missions et les qualifications demandées. Avec ces exemples, l’équipe pourra vous conseiller selon votre expérience, le temps dont vous disposez et votre mobilité.',
    links: [{ href: INFORMATION_REQUEST_URL, label: 'Parler de mon projet avec l’équipe' }],
  },
];
