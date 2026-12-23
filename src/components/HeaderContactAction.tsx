'use client';

import { bookingTrial, bookingHref } from '@/lib/rdv/link';
import { usePathname } from 'next/navigation';
import { btsHighlights } from '@/data/bts-highlights';
import { ADMISSIONS_LINK_LABEL, ADMISSIONS_URL, btsApplicationUrl } from '@/data/admissions';
import { isBtsCoursePath } from '@/lib/bts-paths';
import { isCertificationProjectPath } from '@/lib/certification-project-paths';
import { upcomingCoursePages } from '@/data/upcoming-trainings';
import { courseRequestHref, INFORMATION_REQUEST_URL } from '@/lib/contact-request';
import { TrainingActionLink } from './TrainingActionLink';

export function HeaderContactAction({ placement, onClick }: { placement: 'menu' | 'actions'; onClick?: () => void }) {
  const path = usePathname()?.replace(/\/+$/, '') ?? '';
  if (isCertificationProjectPath(path)) return null;

  const bts = path === '/bts' || isBtsCoursePath(path);
  const announced = upcomingCoursePages.find(entry => entry.path === path);
  const admissions = bts || announced || path === '/parcoursalternance';

  if (placement === 'menu') {
    if (bookingTrial) return <TrainingActionLink href={bookingHref(path)} onClick={onClick} className="inline-flex min-h-11 items-center gap-2 rounded-full bg-academy-gold px-4 font-bold text-academy-ink xl:hidden">RDV téléphonique</TrainingActionLink>;
    if (admissions) return null;
    return (
      <TrainingActionLink
        href={courseRequestHref(path) ?? INFORMATION_REQUEST_URL}
        onClick={onClick}
        className="inline-flex min-h-11 items-center gap-2 whitespace-nowrap px-4 py-3 font-semibold text-academy-ink transition-colors hover:text-academy-gold-strong xl:px-3 xl:py-2 xl:font-bold xl:text-white xl:hover:text-academy-gold xl:focus-visible:text-academy-gold"
      >
        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
          strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 text-academy-gold-strong xl:text-academy-gold">
          <rect x="3" y="5" width="18" height="16" rx="3" />
          <path d="M7.5 3v4m9-4v4M3 10h18m-12 5.5 2 2 4-4" />
        </svg>
        RDV téléphonique
      </TrainingActionLink>
    );
  }

  if (!admissions) return null;
  const action = bts ? { href: btsApplicationUrl(btsHighlights.find(item => item.slug === path)?.visual), label: 'Candidater' }
    : announced ? { href: '#admission', label: announced.course.status === 'PROCHAINEMENT' ? 'Contacter les admissions' : 'Candidature en alternance' }
    : { href: ADMISSIONS_URL, label: ADMISSIONS_LINK_LABEL };
  return <TrainingActionLink className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-academy-gold via-academy-gold to-academy-gold px-5 py-3 text-sm font-black text-academy-gold-text shadow-gold ring-1 ring-academy-gold/70 transition hover:-translate-y-0.5 hover:brightness-105 focus:outline-none focus:ring-2 focus:ring-academy-gold focus:ring-offset-2" onClick={onClick} href={action.href}><span>{action.label}</span><span className="transition group-hover:translate-x-0.5" aria-hidden="true">→</span></TrainingActionLink>;
}
