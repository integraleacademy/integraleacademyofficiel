'use client';

import { isUpcomingCoursePath } from '@/data/upcoming-trainings';
import { INFORMATION_REQUEST_URL } from '@/lib/contact-request';
import { isBtsCoursePath } from '@/lib/bts-paths';

import { TrainingActionLink } from '@/components/TrainingActionLink';
import { isCertificationProjectPath } from '@/lib/certification-project-paths';

import { TeamPortrait } from '@/components/TeamPortrait';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

const STORAGE_KEY = 'integrale-academy-project-popup-dismissed';

export function ProjectTrainingPopup() {
  const pathname = usePathname();
  const isFinancingPage = pathname?.replace(/\/+$/, '') === '/financements';
  const hidePopup = isUpcomingCoursePath(pathname) || isBtsCoursePath(pathname) || isCertificationProjectPath(pathname) || isFinancingPage
    || ['/', '/ecole', '/entreprises', '/contact', '/planning'].includes(pathname ?? '');
  const isBts = pathname?.startsWith('/bts');
  const contactName = isBts ? 'Aurélie BAYARD-CHAUSSEZ, Responsable des BTS' : 'Cassandre MENARD, Responsable commerciale';
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (hidePopup) {
      return;
    }

    if (window.sessionStorage.getItem(STORAGE_KEY) === 'true') {
      return;
    }

    const timer = window.setTimeout(() => setIsOpen(true), 700);
    return () => window.clearTimeout(timer);
  }, [pathname, hidePopup]);

  function closePopup() {
    window.sessionStorage.setItem(STORAGE_KEY, 'true');
    setIsOpen(false);
  }

  if (hidePopup || !isOpen) {
    return null;
  }

  return (
    <div
      className="fixed inset-x-3 bottom-[calc(5.5rem+env(safe-area-inset-bottom))] z-[70] mx-auto max-h-[calc(100dvh-7rem)] w-auto max-w-md overflow-y-auto overscroll-contain lg:inset-x-auto lg:bottom-6 lg:right-6 lg:mx-0 lg:w-[28rem]"
      role="dialog"
      aria-labelledby="project-popup-title"
    >
      <div className="relative overflow-hidden rounded-[1.75rem] bg-white p-5 shadow-soft ring-1 ring-academy-line md:p-6">
        <div className="absolute inset-x-0 top-0 h-2 bg-academy-gold" aria-hidden="true" />
        <button
          type="button"
          onClick={closePopup}
          className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full text-2xl leading-none text-stone-400 transition hover:bg-academy-bg hover:text-academy-ink"
          aria-label="Fermer la fenêtre"
        >
          ×
        </button>

        <div className="flex items-start gap-4 pr-10">
          <div
            className="relative grid h-16 w-16 shrink-0 place-items-center overflow-hidden rounded-full bg-gradient-to-br from-academy-gold via-yellow-200 to-white text-xl font-black text-academy-gold-text shadow-gold ring-4 ring-white"
            aria-label={isBts ? 'Aurélie BAYARD-CHAUSSEZ, Responsable des BTS' : 'Cassandre MENARD, Responsable commerciale d’Intégrale Academy'}
          >
            <TeamPortrait person={isBts ? 'aurelie' : 'cassandre'} size={64} className="h-full w-full" />
          </div>
          <div>
            <p className="text-xs font-black uppercase tracking-[.18em] text-yellow-700">
              {isBts ? 'Aurélie BAYARD-CHAUSSEZ · Responsable des BTS' : 'Cassandre MENARD · Responsable commerciale'}
            </p>
            <h2 id="project-popup-title" className="mt-2 text-2xl font-black tracking-tight text-academy-ink">
              <TrainingActionLink onClick={closePopup}>{isBts ? 'Parlons de votre projet BTS' : 'Parlez-nous de votre projet de formation'}</TrainingActionLink>
            </h2>
          </div>
        </div>

        <p className="mt-4 text-sm leading-6 text-stone-600">
          {isBts
            ? 'Aurélie BAYARD-CHAUSSEZ, chargée des relations clients et Responsable des BTS, répond à vos questions sur la candidature et l’alternance.'
            : 'Réservez un rendez-vous téléphonique avec Cassandre MENARD, Responsable commerciale d’Intégrale Academy.'}
        </p>

        {isBts && (
          <p className="mt-3 text-xs font-bold leading-5 text-stone-500">
            Ligne directe : <a href="tel:+33487830615">04 87 83 06 15</a> · Portable : <a href="tel:+33769390457">07 69 39 04 57</a><br />
            aurelie@integraleacademy.com
          </p>
        )}

        <div className="mt-5 grid gap-3">
          <TrainingActionLink
            onClick={closePopup}
            className="inline-flex items-center justify-center rounded-full bg-academy-gold px-5 py-3 text-sm font-black text-academy-gold-text shadow-gold transition hover:-translate-y-0.5 hover:brightness-95"
          >
            Demander un rendez-vous téléphonique <span className="ml-3" aria-hidden="true">→</span>
          </TrainingActionLink>
          <TrainingActionLink
            href={isBts ? 'mailto:aurelie@integraleacademy.com?subject=Question%20sur%20un%20BTS' : INFORMATION_REQUEST_URL}
            onClick={closePopup}
            className="inline-flex items-center justify-center rounded-full bg-academy-ink px-5 py-3 text-sm font-black text-white transition hover:-translate-y-0.5 hover:bg-black"
          >
            {isBts ? `Écrire à ${contactName}` : 'Écrire à l’équipe'}
          </TrainingActionLink>
        </div>

        <button
          type="button"
          onClick={closePopup}
          className="mx-auto mt-4 block text-xs font-black uppercase tracking-[.16em] text-stone-400 transition hover:text-academy-ink"
        >
          Fermer
        </button>
      </div>
    </div>
  );
}
