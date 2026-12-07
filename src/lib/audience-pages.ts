import { seoPages } from '@/data/seo-pages';

const pageLabels = new Map(Object.entries(seoPages).map(([path, page]) => [path, page.label]));
pageLabels.set('/bts/brochure/merci', 'Brochure BTS · confirmation');

export const audiencePages = [...pageLabels.keys()];
export function audiencePage(path: unknown) {
  return typeof path === 'string' ? pageLabels.get(path) : undefined;
}
