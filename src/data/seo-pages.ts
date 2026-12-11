import { upcomingCourseName, upcomingCoursePages } from './upcoming-trainings';

export type SeoPage = {
  title: string;
  description: string;
  label: string;
  parent?: string;
  type?: 'WebPage' | 'CollectionPage' | 'AboutPage' | 'ContactPage';
  noindex?: boolean;
  courseName?: string;
  serviceName?: string;
};

const projectSummaries: Record<string, string> = {
  'bachelor-eirc': 'Bachelor EIRC, investigation numérique et cybermenaces.',
  'mastere-chef-de-produit-ia': 'Mastère en pilotage de produits IA et automatisation à Paris et à Puget-sur-Argens.',
  'mastere-ingenierie-ia-generative': 'Mastère en conception d’applications d’IA générative à Paris et à Puget-sur-Argens.',
};

/** Editorial metadata for canonical pages. Historic addresses stay in url-redirects.json. */
export const seoPages: Record<string, SeoPage> = {
  ...Object.fromEntries(upcomingCoursePages.map(({ family, course, path }) => {
    const name = upcomingCourseName(family, course);
    const title = `${family.singular} ${name}`;
    let description = course.description;
    if (course.status === 'PROCHAINEMENT') {
      description = `${name} à Puget-sur-Argens. Découvrez le programme, les épreuves et les débouchés de ce titre professionnel en préparation.`;
    } else if (course.anchorId === 'tp-formateur-professionnel-adultes') {
      description = `${name} à Puget-sur-Argens dès septembre 2027, en apprentissage ou en formation continue. Programme, examen et candidature en ligne.`;
    } else if (family.id === 'titres-professionnels') {
      description = `${name} en alternance à Puget-sur-Argens à partir de septembre 2027. Programme, épreuves et candidature en ligne.`;
    } else if (course.anchorId === 'bachelor-dms') {
      description = 'Bachelor DMS à Puget-sur-Argens. Préparez le DESP et le SSIAP 3 en alternance dès septembre 2027. Retrouvez les prérequis, le calendrier et la brochure.';
    } else if (course.certificationStatus) {
      description = `${projectSummaries[course.anchorId] ?? title} ${course.certificationStatus}`;
    }
    return [path, { title, description, label: title, courseName: title }];
  })),
  '/': {
    title: 'Formations en sécurité, VTC et BTS en alternance',
    description: 'Préparez votre métier avec Intégrale Academy : sécurité, VTC, BTS, bachelors, mastères et titres professionnels à Puget-sur-Argens, à Paris ou à distance selon le parcours.',
    label: 'Accueil',
  },
  '/ecole': {
    title: 'École de formation à Puget-sur-Argens',
    description: 'Découvrez Intégrale Academy à Puget-sur-Argens : notre école, l’équipe pédagogique et les espaces consacrés aux formations professionnelles et aux BTS.',
    label: 'Notre école', type: 'AboutPage',
  },
  '/centres': {
    title: 'Centres de formation à Puget-sur-Argens et à Paris',
    description: 'Retrouvez les adresses de nos centres de Puget-sur-Argens et de Paris. Le DESP et les deux mastères en intelligence artificielle sont proposés dans les deux centres.',
    label: 'Lieux de formation', type: 'CollectionPage',
  },
  '/formations-securite': {
    title: 'Formations sécurité privée et incendie',
    description: 'Découvrez les formations APS, A3P, DESP, SSIAP et SST : programmes, prérequis, dates et financements pour préparer votre métier dans la sécurité.',
    label: 'Formations sécurité', type: 'CollectionPage',
  },
  '/parcoursalternance': {
    title: 'Sécurité en alternance dans le Var – APS, A3P et SSIAP 1',
    description: 'Prépare l’APS, l’A3P et le SSIAP 1 en un an à Puget-sur-Argens. Découvre le calendrier 2027, la rémunération et les conditions pour candidater en apprentissage.',
    label: 'Parcours sécurité en alternance', parent: '/formations-securite', courseName: 'Parcours sécurité en alternance',
  },
  '/formations-securite/aps': {
    title: 'Formation APS dans le Var – Agent de prévention et de sécurité',
    description: 'Préparez le métier d’agent de prévention et de sécurité avec la formation APS à Puget-sur-Argens : programme, distanciel, pratique, examen et financement.',
    label: 'Formation APS', parent: '/formations-securite',
  },
  '/formations-securite/a3p-apr': {
    title: 'Formation A3P / APR – Agent de protection rapprochée',
    description: 'Formez-vous à la protection rapprochée avec le parcours A3P à Puget-sur-Argens : 328 heures hors examen, mises en situation, prérequis et financements.',
    label: 'Formation A3P', parent: '/formations-securite',
  },
  '/formations-securite/cpsp': {
    title: 'Formation CPSP – Chef de poste sécurité privée',
    description: 'Découvrez la formation chef de poste en sécurité privée à Puget-sur-Argens : coordination d’équipe, consignes, suivi des prestations et encadrement de proximité.',
    label: 'Formation CPSP', parent: '/formations-securite',
    courseName: 'Formation CPSP – Chef de poste en sécurité privée',
  },
  '/formations-securite/ssiap': {
    title: 'Formations SSIAP – Sécurité incendie',
    description: 'Choisissez votre parcours SSIAP à Puget-sur-Argens : SSIAP 1, 2 ou 3, recyclage et remise à niveau. Découvrez les métiers, prérequis et modalités.',
    label: 'Formations SSIAP', parent: '/formations-securite', type: 'CollectionPage',
  },
  '/formations-securite/ssiap-1': {
    title: 'Formation SSIAP 1 – Agent de sécurité incendie dans le Var',
    description: 'Préparez le diplôme SSIAP 1 d’agent de sécurité incendie à Puget-sur-Argens. Consultez le programme, les prérequis, l’examen et les prochaines sessions.',
    label: 'Formation SSIAP 1', parent: '/formations-securite/ssiap',
  },
  '/formations-securite/ssiap-2': {
    title: 'Formation SSIAP 2 – Chef d’équipe incendie',
    description: 'Évoluez vers le métier de chef d’équipe de sécurité incendie avec le SSIAP 2 à Puget-sur-Argens : programme, conditions d’accès, examen et inscription.',
    label: 'Formation SSIAP 2', parent: '/formations-securite/ssiap',
  },
  '/formations-securite/ssiap-3': {
    title: 'Formation SSIAP 3 – Chef de service incendie',
    description: 'Découvrez le SSIAP 3 pour préparer les responsabilités de chef de service de sécurité incendie : réglementation, gestion des risques, management et examen.',
    label: 'Formation SSIAP 3', parent: '/formations-securite/ssiap',
  },
  '/formations-securite/recyclage-remise-a-niveau-ssiap': {
    title: 'Recyclage et remise à niveau SSIAP 1, 2 et 3',
    description: 'Actualisez vos compétences en sécurité incendie : recyclage ou remise à niveau SSIAP 1, 2 et 3 à Puget-sur-Argens, selon votre diplôme et votre situation.',
    label: 'Recyclage et remise à niveau SSIAP', parent: '/formations-securite/ssiap',
  },
  '/formations-securite/sst': {
    title: 'Formation SST – Secourisme au travail',
    description: 'Apprenez à prévenir les risques et porter secours au travail : formation SST de 14 heures en présentiel à Puget-sur-Argens, avec exercices et mises en situation.',
    label: 'Formation SST', parent: '/formations-securite',
  },
  '/despvaeouinitial': {
    title: 'Dirigeant d’entreprise de sécurité privée – Formation initiale ou VAE',
    description: 'Formation initiale ou validation des acquis de l’expérience pour devenir dirigeant d’entreprise de sécurité privée ? Choisissez votre parcours ou testez votre profil VAE.',
    label: 'Dirigeant d’entreprise de sécurité privée', parent: '/formations-securite', type: 'CollectionPage',
  },
  '/dirigeant': {
    title: 'Formation DESP initial – Dirigeant d’entreprise de sécurité privée',
    description: 'Préparez le titre de dirigeant d’entreprise de sécurité privée en cinq semaines à distance et deux semaines au centre de formation à Paris ou à Puget-sur-Argens, sur la Côte d’Azur.',
    label: 'DESP en formation initiale', parent: '/despvaeouinitial',
    courseName: 'Formation DESP initial – Dirigeant d’entreprise de sécurité privée',
  },
  '/vaedirigeant': {
    title: 'VAE DESP – Dirigeant d’entreprise de sécurité privée',
    description: 'Faites reconnaître votre expérience avec la VAE DESP : étude de recevabilité, dossier de preuves, accompagnement et préparation au jury de certification.',
    label: 'DESP par la VAE', parent: '/despvaeouinitial',
    serviceName: 'Accompagnement à la VAE DESP',
  },
  '/vtc': {
    title: 'Formation chauffeur VTC à Puget-sur-Argens (Var)',
    description: 'Préparez l’examen chauffeur VTC avec Intégrale Academy : théorie en ligne, conduite professionnelle, véhicule double commande et frais d’examen inclus.',
    label: 'Formation chauffeur VTC', courseName: 'Formation chauffeur VTC',
  },
  '/bts': {
    title: 'BTS en alternance dans le Var et à distance',
    description: 'Préparez un BTS en alternance à Puget-sur-Argens ou à distance : MOS, MCO, NDRC, commerce international, immobilier, comptabilité ou gestion de PME. Découvrez les parcours.',
    label: 'BTS en alternance', type: 'CollectionPage',
  },
  '/bts/mos': {
    title: 'BTS MOS en alternance – Management opérationnel de la sécurité',
    description: 'Préparez le BTS Management opérationnel de la sécurité en alternance à Puget-sur-Argens ou à distance : prestations de sécurité, management et relation client.',
    label: 'BTS MOS', parent: '/bts',
  },
  '/bts/mco': {
    title: 'BTS MCO en alternance – Management commercial opérationnel',
    description: 'Préparez le BTS Management commercial opérationnel en alternance à Puget-sur-Argens ou à distance : vente, relation client, gestion et management d’équipe.',
    label: 'BTS MCO', parent: '/bts',
  },
  '/bts/ndrc': {
    title: 'BTS NDRC en alternance – Négociation et digitalisation de la relation client',
    description: 'Préparez le BTS Négociation et digitalisation de la relation client à Puget-sur-Argens ou à distance : prospection, négociation, vente et outils numériques.',
    label: 'BTS NDRC', parent: '/bts',
  },
  '/bts/commerce-international': {
    title: 'BTS Commerce international en alternance',
    description: 'Préparez le BTS Commerce international en alternance, à Puget-sur-Argens ou à distance : langues, import-export et développement commercial international.',
    label: 'BTS Commerce international', parent: '/bts',
  },
  '/bts/professions-immobilieres': {
    title: 'BTS Professions immobilières en alternance',
    description: 'Préparez le BTS Professions immobilières en alternance, à Puget-sur-Argens ou à distance : transaction, gestion locative, copropriété et conseil immobilier.',
    label: 'BTS Professions immobilières', parent: '/bts',
  },
  '/bts/gpme': {
    title: 'BTS GPME en alternance – Gestion de la PME',
    description: 'Préparez le BTS Gestion de la PME à Puget-sur-Argens ou à distance en visioconférence. Découvrez les missions, le programme et la candidature pour septembre 2027.',
    label: 'BTS Gestion de la PME', parent: '/bts',
  },
  '/bts/comptabilite-gestion': {
    title: 'BTS Comptabilité et gestion en alternance',
    description: 'Préparez le BTS Comptabilité et gestion en alternance, à Puget-sur-Argens ou à distance : comptabilité, fiscalité, gestion sociale et analyse financière.',
    label: 'BTS Comptabilité et gestion', parent: '/bts',
  },
  '/planning': {
    title: 'Dates des formations en sécurité et VTC',
    description: 'Consultez les prochaines dates de formation Intégrale Academy. Filtrez par parcours et lieu pour préparer votre inscription et anticiper votre financement.',
    label: 'Planning des formations', type: 'CollectionPage',
  },
  '/financements': {
    title: 'Financer sa formation – CPF, alternance et aides',
    description: 'Étudiez les solutions pour financer votre formation : CPF, France Travail, alternance, employeur ou financement personnel. Intégrale Academy vous accompagne.',
    label: 'Financer sa formation', type: 'CollectionPage',
  },
  '/entreprises': {
    title: 'Recrutement et formation en sécurité privée',
    description: 'Recrutez et formez vos équipes avec Intégrale Academy : alternance, BTS MOS et parcours adaptés aux besoins des entreprises de sécurité privée.',
    label: 'Solutions entreprises',
  },
  '/club-partenaires': {
    title: 'Le Club Partenaires',
    description: 'À Puget-sur-Argens, rejoignez le Club Partenaires d’Intégrale Academy pour rencontrer des alternants, accueillir une visite, animer un atelier ou échanger entre employeurs.',
    label: 'Club Partenaires', parent: '/entreprises',
  },
  '/contact': {
    title: 'Contact et admission en formation',
    description: 'Contactez Intégrale Academy pour choisir votre formation, connaître les dates, préparer votre admission ou étudier votre financement avec notre équipe.',
    label: 'Contact et admissions', type: 'ContactPage',
  },
  '/faq': {
    title: 'Questions fréquentes sur nos formations',
    description: 'Trouvez une réponse sur les candidatures en BTS, l’alternance, le CPF, le CNAPS, les examens ou la vie au centre de formation. Recherchez par question ou par formation.',
    label: 'Questions fréquentes', parent: '/',
  },
  '/dossiersfc': {
    noindex: true,
    title: 'Brochures des formations sécurité et VTC',
    description: 'Consultez les brochures APS, A3P, SSIAP 1, DESP initial, VAE DESP et VTC pour découvrir les programmes, modalités et informations utiles à votre projet.',
    label: 'Brochures des formations', type: 'CollectionPage',
  },
  '/dossiersbts': {
    noindex: true,
    title: 'Brochures des BTS en alternance',
    description: 'Consultez les dossiers de présentation de nos BTS en alternance : métiers visés, programmes, modalités et accompagnement pour préparer votre candidature.',
    label: 'Brochures des BTS', parent: '/bts', type: 'CollectionPage',
  },
  '/mentions-legales': {
    title: 'Mentions légales',
    description: 'Retrouvez les mentions légales du site Intégrale Academy : identité de l’éditeur, coordonnées, hébergement, publication et propriété intellectuelle.',
    label: 'Mentions légales',
  },
  '/politique-confidentialite': {
    title: 'Politique de confidentialité et données personnelles',
    description: 'Découvrez comment Intégrale Academy traite les données transmises pour vos demandes d’informations et candidatures, ainsi que vos droits et les contacts utiles.',
    label: 'Politique de confidentialité',
  },
  '/gestion': {
    title: 'Tests et ressources de formation',
    description: 'Accès aux tests et ressources utiles aux candidats Intégrale Academy.',
    label: 'Tests et ressources', noindex: true,
  },
  '/rdvvtc': {
    title: 'Demande de rappel VTC confirmée',
    description: 'Confirmation de votre demande de rappel concernant la formation chauffeur VTC Intégrale Academy.',
    label: 'Confirmation de rappel VTC', noindex: true,
  },
  '/rdvconfirmedirigeant': {
    title: 'Demande de rappel dirigeant confirmée',
    description: 'Confirmation de votre demande de rappel concernant le parcours dirigeant d’entreprise de sécurité privée Intégrale Academy.',
    label: 'Confirmation de rappel dirigeant', noindex: true,
  },
};
