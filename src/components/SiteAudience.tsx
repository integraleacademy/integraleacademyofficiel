'use client';

import { useEffect, useRef, useState } from 'react';
import { recordConversion } from '@/lib/google-ads-browser';
import { usePathname } from 'next/navigation';
import { arrivalSource, buttonAction, isCoursePage, isVtcFormLink, linkAction, matchesCourseForm, publicOrigins, type CourseConfirmation, type Confirmation, type Placement } from '@/lib/audience';

let publicPaths = new Set<string>();
const preference = 'ia_audience_off';
let excludedWithoutStorage = false;
function disabledByBrowser() {
  return navigator.doNotTrack === '1' || (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl === true;
}
function optedOut() {
  try { return excludedWithoutStorage || localStorage.getItem(preference) === '1'; } catch { return excludedWithoutStorage; }
}
function send(event: Record<string, string>) {
  if (!publicOrigins.includes(location.origin) || disabledByBrowser() || optedOut()) return;
  const page = location.pathname.replace(/\/+$/, '') || '/';
  if (!publicPaths.has(page)) return;
  void fetch('/api/audience', {
    method: 'POST', credentials: 'omit', referrerPolicy: 'origin', keepalive: true,
    headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...event, page }),
  }).catch(() => {});
}

function withPresenceLock(task: () => Promise<void>) {
  // Two new tabs share the same first cookie, including during the initial round trip.
  return navigator.locks ? navigator.locks.request('ia-audience-presence', task) : task();
}

const started = new WeakSet<HTMLFormElement>();

// Only the public course path is needed for a brochure or session on a shared page.
function formEvent(kind: 'start' | 'lead', action: Confirmation, course?: string) {
  const target = course && publicPaths.has(course) && isCoursePage(course) ? course : '';
  send({ kind, action, target });
}

export function startSiteRequest(form: HTMLFormElement, action: CourseConfirmation, course?: string) {
  if (started.has(form)) return;
  started.add(form);
  formEvent('start', action, course);
}

export function firstContactInput(action: CourseConfirmation, course?: string) {
  return (event: React.FormEvent<HTMLFormElement>) => {
    const input = event.target;
    if (event.isTrusted && input instanceof HTMLInputElement && input.type !== 'hidden' && input.value.trim()) {
      startSiteRequest(event.currentTarget, action, course);
    }
  };
}

export function confirmSiteRequest(action: Confirmation, course?: string) {
  formEvent('lead', action, course);
  // These callbacks run only when the corresponding lead API has acknowledged the request.
  if (['planning', 'visit', 'chat', 'bts_brochure'].includes(action)) recordConversion('lead');
}

function placement(element: Element): Placement {
  if (element.closest('dialog,[role="dialog"]')) return 'dialog';
  if (element.closest('[data-fixed-actions],.fixed.bottom-0')) return 'floating';
  if (element.closest('footer')) return 'footer';
  if (element.closest('nav,[role="navigation"]')) return 'menu';
  if (element.closest('header')) return 'header';
  if (element.closest('form')) return 'form';
  return 'content';
}

function trackClick(event: MouseEvent) {
  if (!event.isTrusted || !(event.target instanceof Element)) return;
  const control = event.target.closest('a[href],button,[role="button"],summary,input[type="submit"]');
  if (!control || control.closest('[data-audience-ignore]')) return;
  const zone = placement(control);
  const marker = control.getAttribute('data-academy-action');
  if (control instanceof HTMLAnchorElement) {
    const url = new URL(control.href, location.href);
    if (!['http:', 'https:', 'mailto:', 'tel:'].includes(url.protocol)) return;
    const page = location.pathname.replace(/\/+$/, '') || '/';
    const allowed = publicPaths.has(page) && !disabledByBrowser() && !optedOut();
    const vtcForm = allowed && isVtcFormLink(page, url);
    const courseForm = allowed && matchesCourseForm(page, url);
    if (event.type === 'auxclick' && (event.button !== 1 || !(vtcForm || courseForm))) return;
    if (vtcForm || courseForm) {
      // These links open the normal CRM handoff in a new tab. Tag only an actual activation.
      const original = control.getAttribute('href')!;
      if (vtcForm) url.searchParams.set('suivi_vtc', '1');
      else url.searchParams.set('suivi_formation', page);
      const tagged = url.href;
      control.href = tagged;
      window.setTimeout(() => { if (control.href === tagged) control.setAttribute('href', original); }, 0);
    }
    const action = vtcForm ? 'vtc_form' : courseForm ? 'course_form' : linkAction(url, marker, url.origin === location.origin && url.pathname === location.pathname);
    const path = url.pathname.replace(/\/+$/, '') || '/';
    const target = publicOrigins.includes(url.origin) && publicPaths.has(path) ? path : '';
    send({ kind: 'click', action, zone, target });
  } else {
    if (event.type === 'auxclick') return;
    const submit = control.matches('input[type="submit"],button[type="submit"]');
    const description = control.getAttribute('aria-label') || control.textContent?.slice(0, 100) || '';
    const action = submit ? 'submit' : marker === 'brochure' ? 'brochure' : buttonAction(description);
    send({ kind: 'click', action, zone });
  }
}

export function SiteAudience({ pages }: { pages: string[] }) {
  const path = usePathname();
  const last = useRef<string | null>(null);
  useEffect(() => {
    if (!publicOrigins.includes(location.origin)) return;
    publicPaths = new Set(pages);
    const page = path?.replace(/\/+$/, '') || '/';
    let disposed = false;
    let pending = false;
    let cookieBlocked = false;
    function canReportPresence() {
      return !disposed && !cookieBlocked && document.visibilityState === 'visible'
        && publicPaths.has(page) && !disabledByBrowser() && !optedOut();
    }
    async function ping() {
      if (pending || !canReportPresence()) return;
      pending = true;
      try {
        await withPresenceLock(async () => {
          if (!canReportPresence()) return;
          const sendPresence = () => fetch('/api/audience', {
            method: 'POST', credentials: 'same-origin', cache: 'no-store', referrerPolicy: 'origin',
            headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ kind: 'presence', page }),
            signal: AbortSignal.timeout(8000),
          });
          const response = await sendPresence();
          if (response.status === 201 && canReportPresence()) cookieBlocked = (await sendPresence()).status === 201;
        });
      } catch { /* Retry at the next visible heartbeat. */ }
      finally { pending = false; }
    }
    function view() {
      if (!path || last.current === path || document.visibilityState !== 'visible') return;
      const nav = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined;
      const source = last.current || nav?.type === 'reload' || nav?.type === 'back_forward' ? 'internal' : arrivalSource(document.referrer);
      last.current = path;
      send({ kind: 'view', source });
    }
    function restored(event: PageTransitionEvent) {
      if (event.persisted) { send({ kind: 'view', source: 'internal' }); void ping(); }
    }
    function visible() { view(); void ping(); }
    visible();
    const heartbeat = window.setInterval(ping, 45000);
    document.addEventListener('visibilitychange', visible);
    document.addEventListener('click', trackClick, true);
    document.addEventListener('auxclick', trackClick, true);
    window.addEventListener('pageshow', restored);
    return () => {
      disposed = true;
      window.clearInterval(heartbeat);
      document.removeEventListener('visibilitychange', visible);
      document.removeEventListener('click', trackClick, true);
      document.removeEventListener('auxclick', trackClick, true);
      window.removeEventListener('pageshow', restored);
    };
  }, [path, pages]);
  return null;
}

export function AudiencePreference() {
  const [off, setOff] = useState(false);
  const [browser, setBrowser] = useState(false);
  useEffect(() => { setOff(optedOut()); setBrowser(disabledByBrowser()); }, []);
  return <div data-audience-ignore>
    <p>Intégrale Academy compte les pages vues, les clics et les demandes confirmées. Pour compter une seule fois les visiteurs qui reviennent et mesurer le nombre de visiteurs en ligne, le site utilise un cookie aléatoire réservé à sa propre mesure d’audience (ia_audience_visitor). Il expire 365 jours après sa création.</p>
    <p>Une page visible signale sa présence toutes les 45 secondes. Le compteur en ligne couvre les deux dernières minutes. La plateforme conserve la dernière présence sous des identifiants distincts pour le site et pour chaque page. Les statistiques sont conservées 395 jours. Pour chaque formation, nous comptons la première saisie de coordonnées et les demandes confirmées. Pour le formulaire de renseignements, une référence temporaire propre au clic permet de rapprocher ces deux étapes dans le CRM. Seuls des totaux sont transmis au tableau de bord. Les réponses aux formulaires et les identifiants publicitaires sont exclus de cette mesure.</p>
    {browser ? <p>Votre navigateur a désactivé cette mesure.</p> :
      <label className="mt-2 inline-flex items-center gap-2"><input type="checkbox" checked={off} onChange={event => {
        const next = event.target.checked;
        try {
          if (next) localStorage.setItem(preference, '1'); else localStorage.removeItem(preference);
          excludedWithoutStorage = false;
        } catch { excludedWithoutStorage = next; }
        setOff(next);
        if (next && publicOrigins.includes(location.origin)) {
          void withPresenceLock(async () => {
            await fetch('/api/audience', { method: 'DELETE', credentials: 'same-origin', referrerPolicy: 'origin', signal: AbortSignal.timeout(8000) });
          }).catch(() => {});
        }
      }} />Exclure mes visites des statistiques sur ce navigateur</label>}
  </div>;
}
