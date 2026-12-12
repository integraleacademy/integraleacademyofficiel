import { AD_CHOICE_COOKIE, AD_SESSION_COOKIE, grantedAdSession, readAdClick, readAdSession } from './google-ad-click';
import { SITE_ORIGIN } from './site-urls';

// Existing Google Ads actions in GTM-PKTXJCXF. No new goals or bidding changes.
const labels = {
  lead: '47P6CP7Mwc4bEOmo0awC', phone: 'meUFCLDAzM4bEOmo0awC',
  whatsapp: 'IDoICL7Ovs4bEOmo0awC', email: 'X_xqCLyLxs4bEOmo0awC',
  dirigeant: '0i0bCJzj_6cbEOmo0awC',
  aps: 'IxCVCLXrndEbEOmo0awC', a3p: 'DrfqCLHdmNEbEOmo0awC',
  ssiap: 'ynSVCK7dmNEbEOmo0awC', desp: 'q0BDCKvdmNEbEOmo0awC', vtc: 'pn33COm7xs4bEOmo0awC',
  mos: 'lpt1CMTJuNAbEOmo0awC', mco: 'uhwjCMfJuNAbEOmo0awC', ci: '4n3SCMrJuNAbEOmo0awC',
  pi: 'fwrKCM3JuNAbEOmo0awC', ndrc: 'x8-bCNDJuNAbEOmo0awC',
} as const;

type Action = keyof typeof labels;
export type Choice = 'granted' | 'denied' | 'unset';
const destination = 'AW-630477929';
const container = 'GTM-PKTXJCXF';
const changed = 'ia-ads-choice';
const deny = {ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'denied'};

type AdsWindow = Window & { dataLayer?: unknown[] };
function layer() {
  const w = window as AdsWindow;
  return w.dataLayer ??= [];
}

function tag(..._args: unknown[]) {
  // Google uses the Arguments object to distinguish commands from data layer events.
  layer().push(arguments);
}

function cookie(name: string) {
  try {
    const pair = document.cookie.split('; ').find(item => item.startsWith(name + '='));
    return pair && decodeURIComponent(pair.slice(name.length + 1));
  } catch { return undefined; }
}

function save(name: string, value: string, maxAge?: number) {
  document.cookie = name + '=' + encodeURIComponent(value) + '; Path=/; Secure; SameSite=Lax'
    + (maxAge === undefined ? '' : '; Max-Age=' + maxAge);
}

export function privateBrowser() {
  return navigator.doNotTrack === '1' || (navigator as Navigator & {globalPrivacyControl?: boolean}).globalPrivacyControl === true;
}

export function adChoice(): Choice {
  const choice = cookie(AD_CHOICE_COOKIE);
  if (privateBrowser() || choice === 'denied' || cookie(AD_SESSION_COOKIE) === 'denied') return 'denied';
  return choice === 'granted' ? 'granted' : 'unset';
}

function publicPage() {
  return location.origin === SITE_ORIGIN && window.self === window.top
    && !/^\/(admin|gestion|api|_next)(\/|$)/.test(location.pathname);
}

function mayMeasure() {
  return publicPage() && adChoice() === 'granted';
}

function clearAdCookies() {
  for (const pair of document.cookie.split('; ')) {
    const name = pair.split('=')[0];
    if (!/^_gcl_[a-zA-Z0-9_]+$/.test(name)) continue;
    save(name, '', 0);
    document.cookie = name + '=; Path=/; Domain=integraleacademy.com; Max-Age=0; Secure; SameSite=Lax';
  }
  try { sessionStorage.removeItem('ia_ads_rdv'); } catch { /* Optional duplicate protection. */ }
}

export function setAdChoice(grant: boolean) {
  if (privateBrowser() && grant) return;
  const session = readAdSession(cookie(AD_SESSION_COOKIE));
  const click = readAdClick(new URLSearchParams(location.search)) || (session.choice === 'granted' ? session.click : undefined);
  save(AD_CHOICE_COOKIE, grant ? 'granted' : 'denied', 60 * 60 * 24 * 180);
  save(AD_SESSION_COOKIE, grant ? grantedAdSession(click) : 'denied');
  if (!grant) clearAdCookies();
  window.dispatchEvent(new Event(changed));
}

export function watchAdChoice(update: () => void) {
  window.addEventListener(changed, update);
  window.addEventListener('focus', update);
  window.addEventListener('pageshow', update);
  return () => {
    window.removeEventListener(changed, update);
    window.removeEventListener('focus', update);
    window.removeEventListener('pageshow', update);
  };
}

function safePage() {
  return { page_location: location.origin + location.pathname, page_referrer: '' };
}

export function syncAds(capture = true) {
  const script = document.getElementById('ia-google-tag-manager');
  if (!mayMeasure()) {
    if (script) {
      tag('consent', 'update', deny);
      clearAdCookies();
      // Unload all listeners installed by third-party scripts after revocation.
      location.reload();
    }
    return;
  }
  const click = readAdClick(new URLSearchParams(location.search));
  if (click && (capture || !script)) save(AD_SESSION_COOKIE, grantedAdSession(click));
  if (script) return;
  tag('consent', 'default', deny);
  tag('consent', 'update', {ad_storage: 'granted', ad_user_data: 'granted'});
  tag('set', {...safePage(), user_data: {}, allow_enhanced_conversions: false, allow_ad_personalization_signals: false,
    cookie_expires: 0});
  // GTM v29 used legacy click-text rules and form_submit before server validation.
  // Leave the Google tag, linker and custom event tags available to the agency.
  // Suppress legacy listeners and automatic collection of contact details.
  layer().push({'gtm.blocklist': ['cl', 'lcl', 'ogt_1p_data_v2', 'ccd_add_1p_data', 'ccd_em_form']});
  layer().push({'gtm.start': Date.now(), event: 'gtm.js'});
  const gtm = document.createElement('script');
  gtm.id = 'ia-google-tag-manager';
  gtm.async = true;
  gtm.src = 'https://www.googletagmanager.com/gtm.js?id=' + container;
  document.head.appendChild(gtm);
}

export function recordConversion(action: Action) {
  if (typeof window === 'undefined' || !mayMeasure() || !document.getElementById('ia-google-tag-manager')) return;
  try {
    tag('event', 'conversion', {send_to: destination + '/' + labels[action],
      transaction_id: crypto.randomUUID?.(), ...safePage(), user_data: {}, allow_enhanced_conversions: false});
  } catch { /* Tracking must never block the form's success screen. */ }
}

export function actionForLink(url: URL): Action | undefined {
  if (url.protocol === 'tel:') return 'phone';
  if (url.protocol === 'mailto:') return 'email';
  if (url.protocol === 'https:' && ['wa.me', 'api.whatsapp.com', 'web.whatsapp.com'].includes(url.hostname)) return 'whatsapp';
  if (url.origin !== SITE_ORIGIN) return;
  const match = /^\/documents\/(?:doubles-pages\/|originaux\/)?(?:brochure-(aps|a3p|vtc|desp|ssiap)(?:-\d)?|bts\/bts-(mos|mco|ci|ndrc|pi))-\d{4}\.pdf$/i.exec(url.pathname);
  if (match) return (match[1] || match[2]).toLowerCase() as Action;
}

function trackLink(event: MouseEvent) {
  if (!event.isTrusted || !(event.target instanceof Element) || !mayMeasure()) return;
  const link = event.target.closest('a[href]');
  if (!(link instanceof HTMLAnchorElement)) return;
  let url: URL;
  try { url = new URL(link.href, location.href); } catch { return; }
  const action = actionForLink(url);
  if (action) recordConversion(action);
}

function confirmedAppointment() {
  if (!mayMeasure()) return;
  try {
    if (sessionStorage.getItem('ia_ads_rdv')) return;
    sessionStorage.setItem('ia_ads_rdv', '1');
  } catch { /* The browser may have disabled storage. */ }
  recordConversion('dirigeant');
}

function calendly(event: MessageEvent) {
  if (event.origin !== 'https://calendly.com' || event.data?.event !== 'calendly.event_scheduled') return;
  const frame = document.querySelector<HTMLIFrameElement>('iframe[src^="https://calendly.com/integraleacademy/dirigeant"]');
  if (frame && event.source === frame.contentWindow) confirmedAppointment();
}

export function watchConversions() {
  document.addEventListener('click', trackLink, true);
  window.addEventListener('message', calendly);
  if (location.pathname === '/rdvconfirmedirigeant' && /^https:\/\/calendly\.com\//.test(document.referrer)
      && (performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming)?.type === 'navigate') {
    confirmedAppointment();
  }
  return () => {
    document.removeEventListener('click', trackLink, true);
    window.removeEventListener('message', calendly);
  };
}
