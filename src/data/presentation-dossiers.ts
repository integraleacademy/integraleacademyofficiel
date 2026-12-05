export type PresentationDossier = {
  id?: string;
  title: string;
  category: string;
  description: string;
  image: string;
  href: string;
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

export const btsPresentationDossiers = [
  {
    title: 'MOS (sécurité)',
    category: 'Management de la sécurité',
    description: 'BTS Management opérationnel de la sécurité : programme, alternance et perspectives professionnelles.',
    image: '/images/dossiers/cover-07.png',
    href: 'https://www.canva.com/design/DAFUjJ2ck_Y/Ji5vFzieMTAIrqi7tMaq3A/view?utm_content=DAFUjJ2ck_Y&utm_campaign=designshare&utm_medium=link&utm_source=editor',
  },
  {
    title: 'Immobilier (PI)',
    category: 'Professions immobilières',
    description: 'BTS Professions immobilières : transaction, gestion locative, copropriété et conseil.',
    image: '/images/dossiers/cover-08.png',
    href: 'https://www.canva.com/design/DAFybcvNoTQ/jKbiMsxw999hPOqqrwA0Gg/view?utm_content=DAFybcvNoTQ&utm_campaign=designshare&utm_medium=link&utm_source=editor',
  },
  {
    title: 'MCO (commerce)',
    category: 'Management commercial',
    description: 'BTS Management commercial opérationnel : vente, relation client et pilotage d’une unité commerciale.',
    image: '/images/dossiers/cover-09.png',
    href: 'https://www.canva.com/design/DAFUiO79cvQ/eeZw3en3IPUIII2uLuId4Q/view?utm_content=DAFUiO79cvQ&utm_campaign=designshare&utm_medium=link&utm_source=editor',
  },
  {
    title: 'NDRC (commerce)',
    category: 'Relation client',
    description: 'BTS Négociation et digitalisation de la relation client : prospection, négociation et fidélisation.',
    image: '/images/dossiers/cover-10.png',
    href: 'https://www.canva.com/design/DAFybfJcfhc/IFxFNlVqR1TcqEt6xfAEhA/view?utm_content=DAFybfJcfhc&utm_campaign=designshare&utm_medium=link&utm_source=editor',
  },
  {
    title: 'Commerce international (CI)',
    category: 'International',
    description: 'BTS Commerce international : développement de marchés et coordination des opérations import-export.',
    image: '/images/dossiers/cover-11.png',
    href: 'https://www.canva.com/design/DAGVNpUITsI/2wf_HST7zlm7a8AzYczlxQ/view?utm_content=DAGVNpUITsI&utm_campaign=designshare&utm_medium=link&utm_source=editor',
  },
  {
    title: 'Comptabilité et gestion (CG)',
    category: 'Gestion et comptabilité',
    description: 'Programme du BTS Comptabilité et gestion, rythme de l’alternance et candidature.',
    image: '/images/bts/tenues-2026/cg-carte.webp',
    href: '/bts/comptabilite-gestion',
  },
] satisfies readonly PresentationDossier[];
