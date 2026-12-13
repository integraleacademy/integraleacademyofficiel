'use client';

import type { ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import { btsHighlights } from '@/data/bts-highlights';
import { ADMISSIONS_LINK_LABEL, ADMISSIONS_URL, btsApplicationUrl } from '@/data/admissions';
import { isBtsCoursePath } from '@/lib/bts-paths';
import { isCertificationProjectPath } from '@/lib/certification-project-paths';
import { upcomingCoursePages } from '@/data/upcoming-trainings';
import { contactInfo } from '@/data/locations';
import { courseRequestHref, INFORMATION_REQUEST_URL } from '@/lib/contact-request';
import { TrainingActionLink } from './TrainingActionLink';

export function HeaderContactAction({ onClick, hasPhoneLink = false, children }: { onClick?: () => void; hasPhoneLink?: boolean; children?: ReactNode }) {
  const pathname = usePathname();
  const path = pathname?.replace(/\/+$/, '');
  const bts = path === '/bts' || isBtsCoursePath(path);
  const announced = upcomingCoursePages.find(entry => entry.path === path);
  const admissions = bts || announced || path === '/parcoursalternance';
  const phoneOnly = isCertificationProjectPath(path);
  const action = bts ? { href: btsApplicationUrl(btsHighlights.find(item => item.slug === path)?.visual), label: 'Candidater' }
    : announced ? { href: '#admission', label: announced.course.status === 'PROCHAINEMENT' ? 'Contacter les admissions' : 'Candidature en alternance' }
    : admissions ? { href: ADMISSIONS_URL, label: ADMISSIONS_LINK_LABEL }
    : phoneOnly ? { href: contactInfo.phoneHref, label: `Appeler le ${contactInfo.phone}` }
    : { href: courseRequestHref(path) ?? INFORMATION_REQUEST_URL, label: 'Prendre un RDV téléphonique' };
  if (phoneOnly && hasPhoneLink) return null;
  return <>{!phoneOnly && !admissions && children}<TrainingActionLink className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-academy-gold via-academy-gold to-academy-gold px-5 py-3 text-sm font-black text-academy-gold-text shadow-gold ring-1 ring-academy-gold/70 transition hover:-translate-y-0.5 hover:brightness-105 focus:outline-none focus:ring-2 focus:ring-academy-gold focus:ring-offset-2" onClick={onClick} href={action.href}><span>{action.label}</span><span className="transition group-hover:translate-x-0.5" aria-hidden="true">→</span></TrainingActionLink></>;
}
