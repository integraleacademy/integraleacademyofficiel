'use client';

import type { ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import { isCertificationProjectPath } from '@/lib/certification-project-paths';
import { isUpcomingCoursePath } from '@/data/upcoming-trainings';
import { contactInfo } from '@/data/locations';
import { INFORMATION_REQUEST_URL } from '@/lib/contact-request';
import { TrainingActionLink } from './TrainingActionLink';

export function HeaderContactAction({ onClick, hasPhoneLink = false, children }: { onClick?: () => void; hasPhoneLink?: boolean; children?: ReactNode }) {
  const pathname = usePathname();
  const phoneOnly = isUpcomingCoursePath(pathname) || isCertificationProjectPath(pathname);
  if (phoneOnly && hasPhoneLink) return null;
  return <>{!phoneOnly && children}<TrainingActionLink className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-academy-gold via-academy-gold to-academy-gold px-5 py-3 text-sm font-black text-academy-gold-text shadow-gold ring-1 ring-academy-gold/70 transition hover:-translate-y-0.5 hover:brightness-105 focus:outline-none focus:ring-2 focus:ring-academy-gold focus:ring-offset-2" onClick={onClick} href={phoneOnly ? contactInfo.phoneHref : INFORMATION_REQUEST_URL}><span>{phoneOnly ? `Appeler le ${contactInfo.phone}` : 'Prendre un rendez-vous téléphonique'}</span><span className="transition group-hover:translate-x-0.5" aria-hidden="true">→</span></TrainingActionLink></>;
}
