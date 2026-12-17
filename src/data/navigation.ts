import { espAd } from './esp-ad';
import { btsHighlights } from './bts-highlights';
import { upcomingCourseName, upcomingCoursePath, upcomingFamilies, type TrainingStatus } from './upcoming-trainings';

export type TrainingMenuCourse = { label: string; href: string; shortLabel?: string; status?: TrainingStatus };
export type TrainingMenuFamily = {
  label: string; href: string; description: string; icon: 'security' | 'vtc' | 'bts' | UpcomingFamilyId;
  courses: TrainingMenuCourse[];
};
type UpcomingFamilyId = (typeof upcomingFamilies)[number]['id'];

const familyDescriptions: Record<UpcomingFamilyId, string> = {
  bachelors: 'Cybermenaces et management de la sécurité',
  masteres: 'Intelligence artificielle et automatisation',
  'titres-professionnels': 'Paie, RH, accueil, secrétariat, surveillance et formation d’adultes',
};

export const coreTrainingNavigation: TrainingMenuFamily[] = [
  {
    label: 'Métiers de la sécurité', href: '/#formations-securite', icon: 'security', description: 'Surveillance, protection, incendie et secours',
    courses: [
      { label: 'APS – Agent de prévention et de sécurité', shortLabel: 'Agent de sécurité (APS)', href: '/formations-securite/aps' },
      { label: 'A3P – Agent de protection physique des personnes', shortLabel: 'Protection rapprochée (A3P)', href: '/formations-securite/a3p-apr' },
      { label: 'DESP – Dirigeant d’entreprise de sécurité privée', shortLabel: 'Direction (DESP)', href: '/despvaeouinitial' },
      { label: 'SSIAP – Sécurité incendie', shortLabel: 'Sécurité incendie (SSIAP)', href: '/formations-securite/ssiap' },
      { label: 'SST – Sauveteur secouriste du travail', shortLabel: 'Secourisme (SST)', href: '/formations-securite/sst' },
      { label: 'Parcours sécurité en alternance', href: '/parcoursalternance' },
      { label: `${espAd.acronym} – ${espAd.title} (projet)`, shortLabel: 'ESP-AD (projet)', href: espAd.path },
    ],
  },
  {
    label: 'BTS en alternance', href: '/#bts', icon: 'bts', description: 'Sept spécialités pour préparer un Bac +2',
    courses: btsHighlights.map(course => ({
      label: `${course.shortTitle} – ${course.title}`,
      shortLabel: `${course.category} (${course.shortTitle.replace('BTS ', '')})`,
      href: course.slug,
    })),
  },
  {
    label: 'Chauffeur VTC', href: '/#formation-vtc', icon: 'vtc', description: 'De la théorie à la conduite professionnelle',
    courses: [{ label: 'Formation chauffeur VTC', shortLabel: 'Formation théorique et pratique VTC', href: '/vtc' }],
  },
];

export const announcedTrainingNavigation: TrainingMenuFamily[] = upcomingFamilies.map(family => ({
  label: family.level ? `${family.label} (${family.level})` : family.label,
  href: `/#${family.id}`, icon: family.id, description: familyDescriptions[family.id],
  courses: family.items.map(course => ({
    label: upcomingCourseName(family, course), href: upcomingCoursePath(family, course), status: course.status,
  })),
}));

export const trainingNavigation = [...coreTrainingNavigation, ...announcedTrainingNavigation];

export const navigation = [
  {label:'Nos formations', children:trainingNavigation},
  {label:'Notre école', href:'/ecole'},
  {label:'Financements', href:'/financements'},
  {label:'Entreprises', href:'/entreprises'},
  {label:'Planning', href:'/planning'},
  {label:'Contact', href:'/contact'},
] as const;
