'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { arrivalSource, buttonAction, linkAction, publicOrigins, type Confirmation, type Placement } from '@/lib/audience';

let publicPaths = new Set<string>();
const preference = 'ia_audience_off';
function disabledByBrowser() {
  return navigator.doNotTrack === '1' || (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl === true;
}
function optedOut() {
  try { return localStorage.getItem(preference) === '1'; } catch { return false; }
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

export function confirmSiteRequest(action: Confirmation) {
  send({ kind: 'lead', action });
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
    const action = linkAction(url, marker, url.origin === location.origin && url.pathname === location.pathname);
    const path = url.pathname.replace(/\/+$/, '') || '/';
    const target = publicOrigins.includes(url.origin) && publicPaths.has(path) ? path : '';
    send({ kind: 'click', action, zone, target });
  } else {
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
    function view() {
      if (!path || last.current === path || document.visibilityState !== 'visible') return;
      const nav = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined;
      const source = last.current || nav?.type === 'reload' || nav?.type === 'back_forward' ? 'internal' : arrivalSource(document.referrer);
      last.current = path;
      send({ kind: 'view', source });
    }
    function restored(event: PageTransitionEvent) {
      if (event.persisted) send({ kind: 'view', source: 'internal' });
    }
    view();
    document.addEventListener('visibilitychange', view);
    document.addEventListener('click', trackClick, true);
    window.addEventListener('pageshow', restored);
    return () => {
      document.removeEventListener('visibilitychange', view);
      document.removeEventListener('click', trackClick, true);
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
    <p>Pour comprendre quelles pages et quels boutons sont utiles, nous comptons les consultations, les clics et les demandes confirmées. Ces compteurs sont regroupés par heure, par page et par catégorie d’appareil. Aucun identifiant visiteur ni contenu de formulaire n’est enregistré dans ces statistiques. Les compteurs sont conservés pendant 395 jours.</p>
    {browser ? <p>Votre navigateur a désactivé cette mesure.</p> :
      <label className="mt-2 inline-flex items-center gap-2"><input type="checkbox" checked={off} onChange={event => {
        const next = event.target.checked;
        try { if (next) localStorage.setItem(preference, '1'); else localStorage.removeItem(preference); setOff(next); } catch { /* Storage may be disabled. */ }
      }} />Exclure mes visites des statistiques sur ce navigateur</label>}
  </div>;
}
