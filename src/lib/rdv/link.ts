import { formationCode } from '../contact-request';

// The test build opts in separately. The production header and forms keep their existing destinations.
export const bookingTrial = process.env.NEXT_PUBLIC_IA_TEST_BOOKING === 'yes';
export const rdvPath = '/rdv';

export function bookingHref(path = '', session?: string | number | null) {
  const clean = path.split(/[?#]/)[0].replace(/\/+$/, '');
  const slug = clean.split('/').pop() || '';
  const params = new URLSearchParams();
  if (clean === '/financements') params.set('motif','money');
  const code = clean === '/despvaeouinitial' ? 'DESP' :
    clean === '/formations-securite/ssiap' ? 'INCENDIE' :
    clean === '/parcoursalternance' ? 'ALTERNANCE' :
    slug === 'sst' ? 'SST' :
    slug.includes('recyclage') ? 'RECYCLAGE' :
    formationCode(slug) ||
    (/^\/(bts|bachelors|masteres|titres-professionnels)(\/|$)/.test(clean) ? clean.slice(1) : '');
  if (code) params.set('formation',code);
  if (session) params.set('session',String(session));
  return rdvPath + (params.size ? '?' + params.toString() : '');
}
