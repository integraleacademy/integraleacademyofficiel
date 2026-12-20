'use client';

import { courseRequestHref } from '@/lib/contact-request';
import { TrainingActionLink } from './TrainingActionLink';
import { HeaderContactAction } from './HeaderContactAction';
import { contactInfo } from '@/data/locations';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { navigation } from '@/data/navigation';
import { TrainingFamilyMenu } from './TrainingFamilyMenu';

export function MobileHeaderMenu() {
  const pathname = usePathname();
  const isContactPage = pathname?.replace(/\/+$/, '') === '/contact';
  const [isOpen, setIsOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!isOpen) return;
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setIsOpen(false);
        toggle.current?.focus();
      }
    }
    document.addEventListener('keydown', closeOnEscape);
    const desktop = window.matchMedia('(min-width: 1280px)');
    function closeOutside(event: Event) {
      if (event.target instanceof Node && !root.current?.contains(event.target)) setIsOpen(false);
    }
    const closeOnDesktop = () => { if (desktop.matches) setIsOpen(false); };
    document.addEventListener('pointerdown', closeOutside);
    document.addEventListener('focusin', closeOutside);
    desktop.addEventListener('change', closeOnDesktop);
    return () => {
      document.removeEventListener('keydown', closeOnEscape);
      document.removeEventListener('pointerdown', closeOutside);
      document.removeEventListener('focusin', closeOutside);
      desktop.removeEventListener('change', closeOnDesktop);
    };
  }, [isOpen]);
  const closeMenu = () => setIsOpen(false);

  return <div className="relative" ref={root}>
    <button
      type="button"
      aria-expanded={isOpen}
      aria-label={isOpen ? 'Fermer le menu de navigation' : 'Ouvrir le menu de navigation'}
      ref={toggle}
      aria-controls={isOpen ? "mobile-navigation" : undefined}
      onClick={() => setIsOpen(current => !current)}
      className="inline-flex items-center gap-2 min-h-11 rounded-full border border-academy-line bg-academy-surface px-3.5 max-[360px]:px-2.5 py-2 text-sm font-bold text-academy-ink shadow-soft sm:px-4"
    >
      <svg className="max-[360px]:hidden" width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
        <path d={isOpen ? 'M3 3l10 10M13 3 3 13' : 'M1 4h14M1 8h14M1 12h9'} />
      </svg>
      {isOpen ? 'Fermer' : 'Menu'}
    </button>
    {isOpen ? <div id="mobile-navigation" className="fixed inset-x-3 top-[calc(var(--site-header-height)+.5rem)] max-h-[calc(100dvh-var(--site-header-height)-1.5rem)] w-auto overflow-y-auto overscroll-contain rounded-3xl bg-academy-surface p-4 text-academy-ink shadow-soft ring-1 ring-academy-line sm:absolute sm:inset-x-auto sm:right-0 sm:top-full sm:mt-3 sm:w-[min(22rem,calc(100vw-2rem))]">
      <nav className="grid gap-2" aria-label="Navigation mobile">
        {navigation.map(item => 'children' in item ? (
          <div key={item.label} className="rounded-2xl bg-academy-bg/60 p-2">
            <p className="px-2 py-2 text-xs font-black uppercase tracking-[.18em] text-academy-gold-strong">{item.label}</p>
            <TrainingFamilyMenu mobile onNavigate={closeMenu} />
          </div>
        ) : (
          <Link key={item.href} href={item.href} onClick={closeMenu} className="rounded-2xl px-4 py-3 font-semibold hover:text-academy-gold-strong">{item.label}</Link>
        ))}
        <HeaderContactAction placement="menu" onClick={closeMenu} />
      </nav>
      <div className="mt-3 grid gap-2">
        <Link className="inline-flex items-center justify-center rounded-full bg-white px-5 py-3 text-sm font-bold text-academy-ink ring-1 ring-academy-line transition hover:-translate-y-0.5 hover:bg-stone-50" href={contactInfo.phoneHref} onClick={closeMenu}>Appeler le {contactInfo.phone}</Link>
        <p className="text-balance text-center text-xs leading-relaxed text-academy-muted">{contactInfo.phoneHoursMessage}</p>
        {!isContactPage && <TrainingActionLink className="inline-flex items-center justify-center rounded-full bg-academy-ink px-5 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-black" href={courseRequestHref(pathname) ?? '/contact'} onClick={closeMenu}>Demander des informations</TrainingActionLink>}
        <HeaderContactAction placement="actions" onClick={closeMenu} />
      </div>
    </div> : null}
  </div>;
}
