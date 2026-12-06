import { btsHighlights } from './bts-highlights';
import type { BtsCode } from './btsRhythms';
import { btsBrochureCover } from './course-brochures';

export type PresentationDossier = {
  id?: string;
  title: string;
  category: string;
  description: string;
  image: string;
  href: string;
  btsCode?: Lowercase<BtsCode>;
};

export const professionalPresentationDossiers = [
  {
    title: 'A3P',
    category: 'Protection rapprochée',
    description: 'Agent de protection physique des personnes : programme, prérequis, certification et débouchés.',
    image: '/images/dossiers/a3p-2027.webp',
    href: '/documents/brochure-a3p-2027.pdf',
  },
  {
    title: 'SSIAP 1 incendie',
    category: 'Sécurité incendie',
    description: 'Le parcours pour devenir agent de service de sécurité incendie et d’assistance à personnes.',
    image: '/images/dossiers/ssiap-1-2027.webp',
    href: '/documents/brochure-ssiap-1-2027.pdf',
  },
  {
    title: 'APS',
    category: 'Sécurité privée',
    description: 'Toutes les informations utiles pour préparer le TFP Agent de prévention et de sécurité.',
    image: '/images/dossiers/aps-2027.webp',
    href: '/documents/brochure-aps-2027.pdf',
  },
  {
    title: 'Dirigeant (initial)',
    category: 'Direction d’entreprise',
    description: 'Le parcours initial pour créer, reprendre ou diriger une entreprise de sécurité privée.',
    image: '/images/dossiers/desp-2027.webp',
    href: '/documents/brochure-desp-2027.pdf',
  },
  {
    title: 'Chauffeur VTC',
    id: 'vtc',
    category: 'Transport de personnes',
    description: 'Découvrez la préparation théorique et pratique à l’examen de chauffeur VTC.',
    image: '/images/dossiers/vtc-2027.webp',
    href: '/documents/brochure-vtc-2027.pdf',
  },
  {
    title: 'Dirigeant (VAE)',
    category: 'Validation des acquis',
    description: 'Le dossier de présentation du parcours VAE pour faire reconnaître votre expérience de dirigeant.',
    image: '/images/dossiers/desp-2027.webp',
    href: '/documents/brochure-desp-2027.pdf#page=20',
  },
] satisfies readonly PresentationDossier[];

export const btsPresentationDossiers: PresentationDossier[] = btsHighlights.map(course => ({
  id: course.visual, btsCode: course.visual, title: course.shortTitle,
  category: course.title, description: course.description,
  image: btsBrochureCover(course.visual), href: course.slug,
}));
