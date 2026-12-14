import { btsHighlights } from './bts-highlights';
import type { BtsCode } from './btsRhythms';

export type PresentationDossier = {
  id: string;
  alternateId?: string;
  label: string;
  title: string;
  description: string;
  image: string;
  coverCalendar?: { count: number; years: string };
  href: `/documents/${string}.pdf` | `/documents/${string}.pdf#page=${number}`;
  btsCode?: Lowercase<BtsCode>;
};

// The catalogue keeps source page numbers, including links into a specific chapter.
export function brochureSpreadHref(source: PresentationDossier['href']): string {
  const [file, fragment] = source.split('#page=');
  // Keep the existing reading URLs when the catalogue has its own original PDF.
  const readingFile = file.replace(/^\/documents\/(?:originaux\/)?/, '/documents/doubles-pages/');
  const page = fragment ? `page=${Math.floor(Number(fragment) / 2) + 1}&` : '';
  return `${readingFile}#${page}view=Fit`;
}

export const professionalPresentationDossiers = [
  {
    id: 'a3p', label: 'A3P / APR · Protection rapprochée',
    title: 'Agent de protection physique des personnes',
    description: 'Découvrez le programme, les conditions d’entrée et les débouchés du métier d’agent de protection rapprochée.',
    image: '/images/dossiers/a3p-2027.webp',
    href: '/documents/brochure-a3p-2027.pdf',
  },
  {
    id: 'aps', label: 'TFP APS · Sécurité privée',
    title: 'Agent de prévention et de sécurité',
    description: 'Retrouvez le programme, les prérequis et les débouchés du TFP Agent de prévention et de sécurité.',
    image: '/images/dossiers/aps-2027.webp',
    href: '/documents/brochure-aps-2027.pdf',
  },
  {
    id: 'ssiap-1', label: 'SSIAP 1 · Sécurité incendie',
    title: 'Agent de sécurité incendie',
    description: 'Préparez-vous à intégrer un service de sécurité incendie et d’assistance à personnes.',
    image: '/images/dossiers/ssiap-1-2027.webp',
    href: '/documents/brochure-ssiap-1-2027.pdf',
  },
  {
    id: 'ssiap-3', label: 'SSIAP 3 · Sécurité incendie',
    title: 'Chef de service de sécurité incendie',
    description: 'Retrouvez les conditions d’entrée, le programme et les dates de la formation pour diriger un service de sécurité incendie.',
    image: '/images/dossiers/ssiap-3-2027.webp',
    href: '/documents/brochure-ssiap-3-2027.pdf',
  },
  {
    id: 'desp-initial', alternateId: 'desp-vae', label: 'DESP · Formation initiale et VAE',
    title: 'Dirigeant d’entreprise de sécurité privée',
    description: 'Comparez les deux parcours pour obtenir le titre de dirigeant en formation initiale ou par la validation des acquis de l’expérience (VAE).',
    image: '/images/dossiers/desp-2027.webp',
    href: '/documents/brochure-desp-2027.pdf',
  },
  {
    id: 'vtc', label: 'VTC · Transport de personnes',
    title: 'Chauffeur VTC',
    description: 'Découvrez la préparation aux épreuves théoriques et pratiques de l’examen de chauffeur VTC.',
    image: '/images/dossiers/vtc-2027.webp',
    href: '/documents/brochure-vtc-2027.pdf',
  },
] satisfies readonly PresentationDossier[];

export const btsPresentationDossiers: PresentationDossier[] = btsHighlights.map(course => ({
  id: course.visual, btsCode: course.visual, label: course.shortTitle,
  title: course.title, description: course.description,
  image: `/images/dossiers/bts-${course.visual}-2027.webp`,
  href: `/documents/originaux/bts/bts-${course.visual}-2027.pdf`,
}));
