'use client';

import { bookingTrial, bookingHref } from '@/lib/rdv/link';
import { isBtsCoursePath } from '@/lib/bts-paths';
import { employerContact } from '@/data/employer-contact';
import { ADMISSIONS_URL } from '@/data/admissions';

import { isUpcomingCoursePath } from '@/data/upcoming-trainings';
import { isCertificationProjectPath } from '@/lib/certification-project-paths';

import Link from 'next/link';
import { TrainingActionLink } from './TrainingActionLink';
import { INFORMATION_REQUEST_URL } from '@/lib/contact-request';
import { usePathname } from 'next/navigation';

const dedicatedCoursePages = new Set([
  '/vtc',
  '/parcoursalternance',
  '/formations-securite/aps',
  '/formations-securite/ssiap-1',
  '/formations-securite/ssiap-2',
  '/formations-securite/ssiap-3',
  '/formations-securite/recyclage-remise-a-niveau-ssiap',
  '/formations-securite/sst',
  '/formations-securite/a3p-apr',
  '/formations-securite/desp-initial',
  '/formations-securite/desp-vae',
  '/despvaeouinitial',
  '/dirigeant',
  '/vaedirigeant',
]);

export function hasDedicatedMobileCta(pathname: string) {
  const normalizedPath = pathname.replace(/\/+$/, '') || '/';

  return normalizedPath === '/planning'
    || isBtsCoursePath(normalizedPath)
    || dedicatedCoursePages.has(normalizedPath);
}

export function GlobalMobileCTA() {
  const pathname = usePathname() || '/';
  const path = pathname.replace(/\/+$/, '');
  const isContact = path === '/contact';
  const isBtsCatalogue = path === '/bts';
  const isEmployer = path === '/entreprises';
  const direct = pathname === '/' || path === '/formations-securite' || path === '/planning';
  const InformationLink = isContact || isBtsCatalogue || isEmployer ? 'a' : direct ? TrainingActionLink : Link;
  const informationAction = isBtsCatalogue
    ? { href: ADMISSIONS_URL, label: 'Candidater' }
    : isEmployer ? { href: '#contact-entreprises', label: 'Coordonnées' }
    : { href: isContact ? '#demande' : direct ? INFORMATION_REQUEST_URL : '/contact', label: isContact ? 'Ma demande' : 'Informations' };

  if (path === '/rdv' || path.startsWith('/rdv/') || path.startsWith('/admin') || (bookingTrial && path.startsWith('/demande-informations'))) return null;
  if (pathname === '/club-partenaires' || isUpcomingCoursePath(pathname) || isCertificationProjectPath(pathname) || hasDedicatedMobileCta(pathname)) {
    return null;
  }

  if (bookingTrial && !isEmployer) {
    return <>
      <div aria-hidden="true" className="h-[calc(72px+env(safe-area-inset-bottom))] md:hidden" />
      <div data-fixed-actions="global" className="fixed inset-x-0 bottom-0 z-40 border-t border-academy-line bg-white px-3 pb-[calc(.6rem+env(safe-area-inset-bottom))] pt-2 shadow-soft md:hidden">
        <div className="mx-auto flex max-w-md items-center gap-3">
          <Link href={bookingHref(path)} className="flex min-h-12 flex-1 items-center justify-center rounded-full bg-academy-gold px-3 text-center text-sm font-extrabold text-academy-ink">Être rappelé gratuitement</Link>
          <Link href={isBtsCatalogue ? ADMISSIONS_URL : isContact ? '#demande' : '/contact'} className="inline-flex min-h-12 items-center px-1 text-sm font-bold text-academy-ink underline underline-offset-4">{isBtsCatalogue ? 'Candidater' : isContact ? 'Ma demande' : 'Contact'}</Link>
        </div>
      </div>
    </>;
  }
  if (path === '/financements') {
    return <>
      <div aria-hidden="true" className="h-[calc(68px+env(safe-area-inset-bottom))] md:hidden" />
      <div data-fixed-actions="global" className="fixed inset-x-0 bottom-0 z-40 border-t border-academy-line bg-academy-surface/95 px-4 pb-[calc(.5rem+env(safe-area-inset-bottom))] pt-2 backdrop-blur md:hidden">
        <Link href="#contact-financement" className="mx-auto flex min-h-[44px] max-w-md items-center justify-center rounded-full bg-academy-gold px-5 py-3 text-center text-[14px] font-bold leading-tight text-academy-gold-text transition hover:brightness-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-academy-ink">Parler de mon financement</Link>
      </div>
    </>;
  }

  return <>
    <div aria-hidden="true" className="h-[calc(4.75rem+env(safe-area-inset-bottom))] md:hidden" />
    <div data-fixed-actions="global" className="fixed inset-x-0 bottom-0 z-40 border-t border-academy-line bg-academy-surface/95 px-3 pb-[calc(.75rem+env(safe-area-inset-bottom))] pt-3 shadow-soft backdrop-blur md:hidden">
      <div className="mx-auto grid max-w-md grid-cols-2 gap-2">
        <Link href={isBtsCatalogue ? '#contact-bts' : isEmployer ? employerContact.phoneHref : 'tel:0422470768'} className="inline-flex min-h-12 items-center justify-center rounded-full bg-white px-4 py-3 text-center text-sm font-bold leading-tight text-academy-ink ring-1 ring-academy-line transition hover:-translate-y-0.5 hover:bg-stone-50">
          {isBtsCatalogue ? 'Contacter Aurélie' : isEmployer ? `Appeler ${employerContact.firstName}` : 'Appeler'}
        </Link>
        <InformationLink href={informationAction.href} className="inline-flex min-h-12 items-center justify-center rounded-full bg-academy-ink px-4 py-3 text-center text-sm font-bold leading-tight text-white transition hover:-translate-y-0.5 hover:bg-black">
          {informationAction.label}
        </InformationLink>
      </div>
    </div>
  </>;
}
