'use client';

import { HeaderContactAction } from './HeaderContactAction';
import { contactInfo } from '@/data/locations';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { navigation } from '@/data/navigation';
import { TrainingFamilyMenu } from './TrainingFamilyMenu';

export function MobileHeaderMenu() {
  const isContactPage = usePathname()?.replace(/\/+$/, '') === '/contact';
  const [isOpen, setIsOpen] = useState(false);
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
    return () => document.removeEventListener('keydown', closeOnEscape);
  }, [isOpen]);
  const closeMenu = () => setIsOpen(false);

  return <div className="relative">
    <button
      type="button"
      aria-expanded={isOpen}
      aria-label={isOpen ? 'Fermer le menu de navigation' : 'Ouvrir le menu de navigation'}
      ref={toggle}
      aria-controls={isOpen ? "mobile-navigation" : undefined}
      onClick={() => setIsOpen(current => !current)}
      className="min-h-11 rounded-full border border-academy-line bg-academy-surface px-3.5 py-2 text-sm font-bold text-academy-ink shadow-soft sm:px-4"
    >
      Menu
    </button>
    {isOpen ? <div id="mobile-navigation" className="fixed inset-x-3 top-[calc(var(--site-header-height)+.5rem)] max-h-[calc(100dvh-var(--site-header-height)-1.5rem)] w-auto overflow-y-auto overscroll-contain rounded-3xl bg-academy-surface p-4 text-academy-ink shadow-soft ring-1 ring-academy-line sm:absolute sm:inset-x-auto sm:right-0 sm:top-full sm:mt-3 sm:max-h-[80vh] sm:w-[min(22rem,calc(100vw-2rem))]">
      <nav className="grid gap-2" aria-label="Navigation mobile">
        {navigation.map(item => 'children' in item ? (
          <div key={item.label} className="rounded-2xl bg-academy-bg/60 p-2">
            <p className="px-2 py-2 text-xs font-black uppercase tracking-[.18em] text-academy-gold-strong">{item.label}</p>
            <TrainingFamilyMenu mobile onNavigate={closeMenu} />
          </div>
        ) : (
          <Link key={item.href} href={item.href} onClick={closeMenu} className="rounded-2xl px-4 py-3 font-semibold hover:text-academy-gold-strong">{item.label}</Link>
        ))}
      </nav>
      <div className="mt-3 grid gap-2">
        <Link className="inline-flex items-center justify-center rounded-full bg-white px-5 py-3 text-sm font-bold text-academy-ink ring-1 ring-academy-line transition hover:-translate-y-0.5 hover:bg-stone-50" href={contactInfo.phoneHref} onClick={closeMenu}>Appeler le {contactInfo.phone}</Link>
        {!isContactPage && <Link className="inline-flex items-center justify-center rounded-full bg-academy-ink px-5 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-black" href="/contact" onClick={closeMenu}>Demander des informations</Link>}
        <HeaderContactAction hasPhoneLink onClick={closeMenu} />
      </div>
    </div> : null}
  </div>;
}
