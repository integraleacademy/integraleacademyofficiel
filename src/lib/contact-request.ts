export const INFORMATION_REQUEST_URL = '/demande-informations-formations';
export const CRM_INFORMATION_REQUEST_URL = 'https://assistance-alw9.onrender.com/demande-informations-formations';

type SearchParams = Record<string, string | string[] | undefined>;

const formationCodes: Record<string, string> = {
  aps: 'APS',
  a3p: 'A3P',
  'a3p-apr': 'A3P',
  'aps-a3p': 'A3P',
  vtc: 'VTC',
  desp: 'DESP_INIT',
  'desp-dssp': 'DESP_INIT',
  dirigeant: 'DESP_INIT',
  vaedirigeant: 'DESP_VAE',
  'desp-initial': 'DESP_INIT',
  desp_init: 'DESP_INIT',
  desp_initial: 'DESP_INIT',
  'desp-vae': 'DESP_VAE',
  desp_vae: 'DESP_VAE',
  ssiap: 'SSIAP',
  'ssiap-1': 'SSIAP',
  ssiap2: 'SSIAP2',
  ssiap3: 'SSIAP3',
  'ssiap-2': 'SSIAP2',
  'ssiap-3': 'SSIAP3',
};

export function formationCode(formation?: string) {
  const key = (formation || '').toLowerCase();
  return Object.hasOwn(formationCodes, key) ? formationCodes[key] : undefined;
}

export function courseRequestHref(path?: string | null) {
  const page = path?.replace(/\/+$/, '');
  if (!page || page === '/formations-securite/ssiap') return undefined;
  const slug = page.split('/').pop();
  return formationCode(slug) ? informationRequestHref({ formation: slug }) : undefined;
}

export function hasSessionRegistration(formation?: string) {
  const code = formationCode(formation);
  return Boolean(code && code !== 'DESP_VAE');
}

export const campaignKeys = [
  'gclid', 'wbraid', 'gbraid', 'gad_source', 'gad_campaignid',
  'utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term',
];

/** Keep the selected training and campaign when continuing to the existing CRM form. */
export function informationRequestHref(params: SearchParams = {}): string {
  const first = (value: SearchParams[string]) => Array.isArray(value) ? value[0] : value;
  const target = new URL(CRM_INFORMATION_REQUEST_URL);
  const formation = formationCode(first(params.formation));
  if (formation) target.searchParams.set('formation', formation);
  const session = first(params.session) || '';
  if (hasSessionRegistration(first(params.formation)) && /^[\w-]{1,128}$/.test(session)) target.searchParams.set('session', session);
  if (formation?.startsWith('SSIAP')) {
    const period = first(params.periode) || '';
    const formula = first(params.formule);
    if (/^Du \d{2}\/\d{2}\/\d{4} au \d{2}\/\d{2}\/\d{4}$/.test(period)) target.searchParams.set('periode', period);
    if (formation === 'SSIAP' && (formula === 'ssiap-1' || formula === 'ssiap-1-sst')) target.searchParams.set('formule', formula);
  }
  for (const key of campaignKeys) {
    const value = first(params[key]);
    if (value) target.searchParams.set(key, value);
  }
  return target.pathname + target.search;
}

// Une demande VAE concerne le parcours individuel, sans réservation de session.
export const DESP_VAE_REQUEST_URL = informationRequestHref({ formation: 'desp-vae' });
