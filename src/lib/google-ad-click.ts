import { campaignKeys, CRM_INFORMATION_REQUEST_URL } from './contact-request';

export const AD_SESSION_COOKIE = 'ia_ads_session';
export const AD_CHOICE_COOKIE = 'ia_ads_choice_v2';
const clickKeys = ['gclid', 'wbraid', 'gbraid'] as const;
type ClickKey = typeof clickKeys[number];
export type AdClick = { key: ClickKey; value: string };

export function readAdClick(params: Pick<URLSearchParams, 'get'>): AdClick | undefined {
  for (const key of clickKeys) {
    const value = params.get(key);
    if (value && /^[a-zA-Z0-9._~+=\/-]{1,512}$/.test(value)) return { key, value };
  }
}

export function googleAdLanding(params: Pick<URLSearchParams, 'get'>) {
  if (readAdClick(params) || /^\d+$/.test(params.get('gad_campaignid') || '') ||
      /^[1-9]\d*$/.test(params.get('gad_source') || '')) return true;
  const source = params.get('utm_source')?.trim() || '';
  const medium = params.get('utm_medium')?.trim() || '';
  return /^(google[ _-]?ads|adwords)$/i.test(source)
    || (/^google$/i.test(source) && /^(cpc|ppc|paid|paid[ _-]?search|display|cpm)$/i.test(medium));
}

export function adSessionForRequest(headers: Headers, cookie?: string, choice?: string) {
  if (headers.get('dnt') === '1' || headers.get('sec-gpc') === '1' || choice === 'denied') return 'denied';
  return cookie || (choice === 'granted' ? 'granted' : undefined);
}

export function readAdSession(value?: string) {
  if (value === 'denied') return { choice: 'denied' } as const;
  if (value === 'granted') return { choice: 'granted' } as const;
  const click = readAdClick(new URLSearchParams(value));
  if (click) return { choice: 'granted', click } as const;
  return { choice: 'unset' } as const;
}

export function grantedAdSession(click?: AdClick) {
  return click ? new URLSearchParams([[click.key, click.value]]).toString() : 'granted';
}

export function crmFormDestination(params: URLSearchParams, sessionValue?: string) {
  const target = new URL(CRM_INFORMATION_REQUEST_URL);
  const session = readAdSession(sessionValue);
  for (const key of ['formation', 'session', 'periode', 'formule', ...campaignKeys]) {
    const value = params.get(key);
    if (session.choice !== 'granted' && (key.startsWith('gad_') || (key.startsWith('utm_') && googleAdLanding(params)))) continue;
    if (value && !clickKeys.some(clickKey => clickKey === key)) target.searchParams.set(key, value);
  }
  if (session.choice === 'granted') {
    const click = readAdClick(params) || session.click;
    if (click) target.searchParams.set(click.key, click.value);
  } else {
    target.searchParams.set('ia_ads', 'off');
  }
  return target;
}
