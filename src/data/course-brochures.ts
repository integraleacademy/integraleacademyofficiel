import type { BtsCode } from './btsRhythms';
import { professionalPresentationDossiers } from './presentation-dossiers';

export const btsBrochureCover = (code: Lowercase<BtsCode>) => `/images/brochures-bts/${code}.webp`;

type BrochureCardContent = { title: string; category: string; cover: string; file?: string; referenceUrl?: string };

// Share only the catalogue artwork. Course buttons keep their own request forms.
function professionalCover(id: (typeof professionalPresentationDossiers)[number]['id']) {
  const dossier = professionalPresentationDossiers.find(entry => entry.id === id);
  if (!dossier) throw new Error(`Dossier de formation introuvable : ${id}`);
  return dossier.image;
}

const despCover = professionalCover('desp-initial');

export const courseBrochures: Record<string, BrochureCardContent | undefined> = {
  'bachelor-dms': { title: 'Direction et management de la sécurité', category: 'Bachelor DMS · Promotion 2027–2028', cover: '/images/formations-annoncees/dms-brochure.webp', file: '/documents/brochure-bachelor-dms-2027.pdf' },
  'aps': { title: 'Agent de prévention et de sécurité', category: 'TFP APS', cover: professionalCover('aps') },
  'a3p-apr': { title: 'Agent de protection physique des personnes', category: 'A3P', cover: professionalCover('a3p') },
  'sst': { title: 'Sauveteur secouriste du travail', category: 'SST', cover: '/images/sst/manuel/couverture-sst.webp' },
  'ssiap': { title: 'Les formations en sécurité incendie', category: 'Filière SSIAP', cover: '/images/ssiap-2/coordination-pc.webp' },
  'ssiap-1': { title: 'Agent de sécurité incendie', category: 'SSIAP 1', cover: professionalCover('ssiap-1') },
  'ssiap-2': { title: 'Chef d’équipe de sécurité incendie', category: 'SSIAP 2', cover: '/images/ssiap-2/chef-equipe.webp' },
  'ssiap-3': { title: 'Chef de service de sécurité incendie', category: 'SSIAP 3', cover: professionalCover('ssiap-3') },
  'recyclage-remise-a-niveau-ssiap': { title: 'Recyclage et remise à niveau', category: 'SSIAP 1, 2 et 3', cover: '/images/ssiap-2/formation-equipe.webp' },
  'despvaeouinitial': { title: 'Dirigeant d’entreprise de sécurité privée', category: 'DESP · Initial ou VAE', cover: despCover },
  'dirigeant': { title: 'Dirigeant d’entreprise de sécurité privée', category: 'DESP · Formation initiale', cover: despCover },
  'vaedirigeant': { title: 'Dirigeant d’entreprise de sécurité privée', category: 'DESP · VAE', cover: despCover },
  'vtc': { title: 'Chauffeur VTC', category: 'Formation VTC', cover: professionalCover('vtc') },
  'mos': { title: 'Management opérationnel de la sécurité', category: 'BTS en alternance', cover: btsBrochureCover('mos') },
  'mco': { title: 'Management commercial opérationnel', category: 'BTS en alternance', cover: btsBrochureCover('mco') },
  'ndrc': { title: 'Négociation et digitalisation de la relation client', category: 'BTS en alternance', cover: btsBrochureCover('ndrc') },
  'commerce-international': { title: 'Commerce international', category: 'BTS en alternance', cover: btsBrochureCover('ci') },
  'professions-immobilieres': { title: 'Professions immobilières', category: 'BTS en alternance', cover: btsBrochureCover('pi') },
  gpme: {
    title: 'Gestion de la PME', category: 'BTS GPME · Session 2029',
    cover: btsBrochureCover('gpme'),
    referenceUrl: 'https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000055058068',
  },
  'comptabilite-gestion': { title: 'Comptabilité et gestion', category: 'BTS en alternance', cover: btsBrochureCover('cg') },
};
