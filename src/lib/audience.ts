import { formationCode, INFORMATION_REQUEST_URL } from './contact-request';

export const publicOrigins = ['https://integraleacademy.com', 'https://www.integraleacademy.com'];
export const sources = ['direct', 'google', 'search', 'social', 'partner', 'other', 'internal'] as const;
export const placements = ['header', 'footer', 'menu', 'floating', 'dialog', 'form', 'content'] as const;
export const actions = [
  'navigation', 'information', 'phone', 'email', 'appointment', 'application', 'brochure',
  'vtc_form', 'course_form', 'session', 'calendar', 'funding', 'download', 'maps', 'video', 'social', 'external',
  'program', 'prices', 'faq', 'whatsapp', 'section', 'menu', 'filter', 'carousel', 'submit', 'button',
] as const;
export const courseConfirmations = ['bts_brochure', 'planning', 'chat'] as const;
export type CourseConfirmation = typeof courseConfirmations[number];
export const confirmations = ['bts_brochure', 'planning', 'visit', 'partnership', 'chat'] as const;
export type Action = typeof actions[number];
export type Confirmation = typeof confirmations[number];
export type Placement = typeof placements[number];
export type Source = typeof sources[number];

export function isVtcFormLink(page: string, url: URL) {
  return page.replace(/\/+$/, '') === '/vtc' && publicOrigins.includes(url.origin)
    && url.pathname === '/demande-informations-formations' && url.searchParams.get('formation') === 'VTC';
}

export function isCoursePage(page: string) {
  return ['/vtc', '/dirigeant', '/vaedirigeant', '/parcoursalternance'].includes(page)
    || (page !== '/formations-securite/ssiap' && /^\/(?:formations-securite|bts|bachelors|masteres|titres-professionnels)\/[a-z0-9-]+$/.test(page));
}

// Only sign a public detail page. Keep the existing dedicated VTC series separate.
export function matchesCourseForm(page: string, url: URL) {
  if (!isCoursePage(page) || page === '/vtc' || !publicOrigins.includes(url.origin) || url.pathname !== INFORMATION_REQUEST_URL) return false;
  const code = url.searchParams.get('formation');
  return !code || code === formationCode(page.split('/').pop());
}

export function audienceExcluded(headers: Headers) {
  return headers.get('sec-gpc') === '1' || headers.get('dnt') === '1'
    || /bot\b|crawler|spider|preview|lighthouse|headless|facebookexternalhit|meta-external/i.test(headers.get('user-agent') || '');
}

export function arrivalSource(referrer: string): Source {
  if (!referrer) return 'direct';
  try {
    const url = new URL(referrer);
    const host = url.hostname;
    if (publicOrigins.includes(url.origin)) return 'internal';
    if (/^(?:[\w-]+\.)*google\.(?:[a-z]{2,3}|com?\.[a-z]{2})$/.test(host)) return 'google';
    if (/(^|\.)(bing\.com|duckduckgo\.com|ecosia\.org|search\.yahoo\.com|qwant\.com)$/.test(host)) return 'search';
    if (/(^|\.)(facebook\.com|fb\.com|instagram\.com|linkedin\.com|lnkd\.in|youtube\.com|tiktok\.com|t\.co|x\.com)$/.test(host)) return 'social';
    if (/(^|\.)(integraleconnect\.com|parcoursup\.gouv\.fr|parcoursup\.fr|francetravail\.fr|moncompteformation\.gouv\.fr)$/.test(host)) return 'partner';
    return 'other';
  } catch { return 'direct'; }
}

export function linkAction(url: URL, marker: string | null, samePage: boolean): Action {
  if (url.protocol === 'tel:') return 'phone';
  if (url.protocol === 'mailto:') return 'email';
  if (['wa.me', 'api.whatsapp.com', 'web.whatsapp.com'].includes(url.hostname)) return 'whatsapp';
  if (marker === 'brochure' || /brochure|dossiers(?:fc|bts)/i.test(url.pathname)) return 'brochure';
  if (url.pathname === '/demande-informations-formations') return 'information';
  if (url.hostname === 'calendly.com' || /(^|\/)rdv[-/]/i.test(url.pathname)) return 'appointment';
  if (/^(admissions\.integraleconnect\.com|inscriptionsbts\.onrender\.com|dossier\.parcoursup\.fr)$/.test(url.hostname)) return 'application';
  if (url.hostname === 'assistance-alw9.onrender.com' && url.pathname === '/inscriptions') return 'application';
  if (url.hostname.endsWith('.moncompteformation.gouv.fr')) return 'funding';
  if (url.pathname.startsWith('/maps') || url.hostname === 'maps.app.goo.gl') return 'maps';
  if (/calendrier|\.ics$/i.test(url.pathname)) return 'calendar';
  if (/programme/i.test(url.pathname)) return 'program';
  if (/\.pdf$/i.test(url.pathname)) return 'download';
  if (marker === 'session') return 'session';
  if (!publicOrigins.includes(url.origin)) {
    if (/(^|\.)(youtube\.com|youtu\.be)$/.test(url.hostname)) return 'video';
    return arrivalSource(url.origin) === 'social' ? 'social' : 'external';
  }
  if (samePage && url.hash) return buttonAction(url.hash.slice(1), 'section');
  return 'navigation';
}

// Map editorial controls to a fixed vocabulary. No button text or form value is transmitted.
export function buttonAction(text: string, fallback: Action = 'button'): Action {
  const name = text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  if (/brochure/.test(name)) return 'brochure';
  if (/rendez-vous|\brdv\b/.test(name)) return 'appointment';
  if (/candidat|inscri|admission/.test(name)) return 'application';
  if (/informations?|renseigne|demande|devis|contact/.test(name)) return 'information';
  if (/tarif|prix/.test(name)) return 'prices';
  if (/financ/.test(name)) return 'funding';
  if (/calendar|calendrier/.test(name)) return 'calendar';
  if (/session|choisir une date/.test(name)) return 'session';
  if (/programme|contenu/.test(name)) return 'program';
  if (/video|lecture|pause|muet|activer le son/.test(name)) return 'video';
  if (/faq|question/.test(name)) return 'faq';
  if (/filtr|recherch/.test(name)) return 'filter';
  if (/menu/.test(name)) return 'menu';
  if (/suivant|precedent|diapositive/.test(name)) return 'carousel';
  return fallback;
}
