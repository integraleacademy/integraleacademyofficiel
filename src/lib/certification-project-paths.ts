import { espAd } from '../data/esp-ad';

/** Keep enrolment prompts off informational certification pages. */
export function isCertificationProjectPath(pathname: string | null): boolean {
  const path = pathname?.replace(/\/+$/, '');
  return path === '/certifications/cpiaa' || path === '/certifications/eiag' || path === espAd.path;
}
