'use client';

import type { ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import { btsHighlights } from '@/data/bts-highlights';
import { ADMISSIONS_LINK_LABEL, ADMISSIONS_URL, btsApplicationUrl } from '@/data/admissions';
import { isBtsCoursePath } from '@/lib/bts-paths';
import { isCertificationProjectPath } from '@/lib/certification-project-paths';
import { isUpcomingCoursePath } from '@/data/upcoming-trainings';
import { contactInfo } from '@/data/locations';
import { INFORMATION_REQUEST_URL } from '@/lib/contact-request';
import { TrainingActionLink } from './TrainingActionLink';

export function HeaderContactAction({ onClick, hasPhoneLink = false, children }: { onClick?: () => void; hasPhoneLink?: boolean; children?: ReactNode }) {
  const pathname = usePathname();
  const path = pathname?.replace(/\/+$/, '');
  const bts = path === '/bts' || isBtsCoursePath(path);
  const admissions = bts || path === '/parcoursalternance' || isUpcomingCoursePath(path);
  const phoneOnly = isCertificationProjectPath(path);
  const href = bts ? btsApplicationUrl(btsHighlights.find(item => item.slug === path)?.visual) : admissions ? ADMISSIONS_URL : phoneOnly ? contactInfo.phoneHref : INFORMATION_REQUEST_URL;
  const label = bts ? 'Candidater' : admissions ? ADMISSIONS_LINK_LABEL : phoneOnly ? `Appeler le ${contactInfo.phone}` : 'Prendre un rendez-vous téléphonique';
  if (phoneOnly && hasPhoneLink) return null;
  return <>{!phoneOnly && !admissions && children}<TrainingActionLink className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-academy-gold via-academy-gold to-academy-gold px-5 py-3 text-sm font-black text-academy-gold-text shadow-gold ring-1 ring-academy-gold/70 transition hover:-translate-y-0.5 hover:brightness-105 focus:outline-none focus:ring-2 focus:ring-academy-gold focus:ring-offset-2" onClick={onClick} href={href}><span>{label}</span><span className="transition group-hover:translate-x-0.5" aria-hidden="true">→</span></TrainingActionLink></>;
}
