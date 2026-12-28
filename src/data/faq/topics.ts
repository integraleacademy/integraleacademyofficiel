import { espAd } from '../esp-ad';

export const faqTopics = [
  { id: 'general', label: 'Choisir ma formation', family: 'Informations pratiques', path: '/' },
  { id: 'candidature', label: 'Candidature et inscription', family: 'Informations pratiques', path: '/faq?formation=candidature' },
  { id: 'apprentissage', label: 'Contrat et recherche d’entreprise', family: 'Informations pratiques', path: '/faq?formation=apprentissage' },
  { id: 'campus', label: 'Venir au centre de formation et suivre les cours', family: 'Informations pratiques', path: '/faq?formation=campus' },
  { id: 'accessibilite', label: 'Handicap et aménagements', family: 'Informations pratiques', path: '/faq?formation=accessibilite' },
  { id: 'examens', label: 'Examens, résultats et attestations', family: 'Informations pratiques', path: '/faq?formation=examens' },
  { id: 'financements', label: 'Financements', family: 'Informations pratiques', path: '/financements' },
  { id: 'entreprises', label: 'Entreprises et recrutement', family: 'Informations pratiques', path: '/entreprises' },
  { id: 'cnaps', label: 'Autorisations et carte professionnelle CNAPS', family: 'Sécurité', path: '/faq?formation=cnaps' },
  { id: 'parcours-alternance', label: 'Parcours sécurité en alternance', family: 'Sécurité', path: '/parcoursalternance' },
  { id: 'aps', label: 'APS · Agent de sécurité privée', family: 'Sécurité', path: '/formations-securite/aps' },
  { id: espAd.slug, label: 'ESP-AD · Sécurité privée armée de catégorie D (projet)', family: 'Sécurité', path: espAd.path },
  { id: 'a3p', label: 'A3P · Protection rapprochée', family: 'Sécurité', path: '/formations-securite/a3p-apr' },
  { id: 'desp', label: 'DESP · Choisir son parcours', family: 'Sécurité', path: '/despvaeouinitial' },
  { id: 'desp-initial', label: 'DESP · Formation initiale', family: 'Sécurité', path: '/dirigeant' },
  { id: 'desp-vae', label: 'DESP · VAE', family: 'Sécurité', path: '/vaedirigeant' },
  { id: 'ssiap', label: 'SSIAP · Choisir son niveau', family: 'Incendie et secourisme', path: '/formations-securite/ssiap' },
  { id: 'ssiap-1', label: 'SSIAP 1 · Agent', family: 'Incendie et secourisme', path: '/formations-securite/ssiap-1' },
  { id: 'ssiap-2', label: 'SSIAP 2 · Chef d’équipe', family: 'Incendie et secourisme', path: '/formations-securite/ssiap-2' },
  { id: 'ssiap-3', label: 'SSIAP 3 · Chef de service', family: 'Incendie et secourisme', path: '/formations-securite/ssiap-3' },
  { id: 'recyclage-remise-a-niveau-ssiap', label: 'SSIAP · Recyclage et remise à niveau', family: 'Incendie et secourisme', path: '/formations-securite/recyclage-remise-a-niveau-ssiap' },
  { id: 'sst', label: 'SST · Sauveteur secouriste du travail', family: 'Incendie et secourisme', path: '/formations-securite/sst' },
  { id: 'vtc', label: 'Chauffeur VTC', family: 'Transport', path: '/vtc' },
  { id: 'bts', label: 'BTS · Questions communes', family: 'BTS en alternance', path: '/bts' },
  { id: 'bts-mos', label: 'BTS MOS · Management opérationnel de la sécurité', family: 'BTS en alternance', path: '/bts/mos' },
  { id: 'bts-mco', label: 'BTS MCO · Management commercial opérationnel', family: 'BTS en alternance', path: '/bts/mco' },
  { id: 'bts-ndrc', label: 'BTS NDRC · Négociation et digitalisation de la relation client', family: 'BTS en alternance', path: '/bts/ndrc' },
  { id: 'bts-ci', label: 'BTS CI · Commerce international', family: 'BTS en alternance', path: '/bts/commerce-international' },
  { id: 'bts-pi', label: 'BTS PI · Professions immobilières', family: 'BTS en alternance', path: '/bts/professions-immobilieres' },
  { id: 'bts-gpme', label: 'BTS GPME · Gestion de la PME', family: 'BTS en alternance', path: '/bts/gpme' },
  { id: 'bts-cg', label: 'BTS CG · Comptabilité et gestion', family: 'BTS en alternance', path: '/bts/comptabilite-gestion' },
  { id: 'bachelor-dms', label: 'Bachelor DMS · Management de la sécurité', family: 'Bachelors et mastères', path: '/bachelors/dms' },
  { id: 'bachelor-eirc', label: 'Projet EIRC · Renseignement sur les cybermenaces', family: 'Projets de certification', path: '/bachelors/eirc' },
  { id: 'titres-professionnels', label: 'Choisir un titre professionnel', family: 'Titres professionnels', path: '/faq?formation=titres-professionnels' },
  { id: 'tp-paie', label: 'Gestionnaire de paie', family: 'Titres professionnels', path: '/titres-professionnels/gestionnaire-de-paie' },
  { id: 'tp-rh', label: 'Assistant ressources humaines', family: 'Titres professionnels', path: '/titres-professionnels/assistant-ressources-humaines' },
  { id: 'tp-sama', label: 'Secrétaire assistant médico-administratif', family: 'Titres professionnels', path: '/titres-professionnels/secretaire-assistant-medico-administratif' },
  { id: 'tp-caga', label: 'Chargé d’accueil et de gestion administrative', family: 'Titres professionnels', path: '/titres-professionnels/charge-accueil-gestion-administrative' },
  { id: 'tp-ovt', label: 'Opérateur en vidéoprotection et en télésurveillance', family: 'Titres professionnels', path: '/titres-professionnels/operateur-videoprotection-telesurveillance' },
  { id: 'tp-fpa', label: 'Formateur professionnel d’adultes (FPA)', family: 'Titres professionnels', path: '/titres-professionnels/formateur-professionnel-adultes' },
  { id: 'cpiaa', label: 'Mastère CPIAA · Chef de produit IA et automatisation', family: 'Bachelors et mastères', path: '/certifications/cpiaa' },
  { id: 'eiag', label: 'Mastère EIAG · Ingénierie de l’IA générative', family: 'Bachelors et mastères', path: '/certifications/eiag' },
] as const;

export type FaqTopic = (typeof faqTopics)[number]['id'];

export function findFaqTopic(value?: string | null) {
  return faqTopics.find(topic => topic.id === value)?.id;
}

export function faqHref(topic?: FaqTopic, query = '') {
  const params = new URLSearchParams();
  if (topic) params.set('formation', topic);
  if (query.trim()) params.set('q', query.trim());
  const search = params.toString();
  return search ? `/faq?${search}` : '/faq';
}
