'use client';

import { isBtsCoursePath } from '@/lib/bts-paths';

import { isUpcomingCoursePath } from '@/data/upcoming-trainings';
import { isCertificationProjectPath } from '@/lib/certification-project-paths';

import Link from 'next/link';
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
  const isContact = pathname.replace(/\/+$/, '') === '/contact';
  const InformationLink = isContact ? 'a' : Link;

  if (pathname === '/club-partenaires' || isUpcomingCoursePath(pathname) || isCertificationProjectPath(pathname) || hasDedicatedMobileCta(pathname)) {
    return null;
  }

  if (pathname.replace(/\/+$/, '') === '/financements') {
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
        <Link href="tel:0422470768" className="inline-flex min-h-12 items-center justify-center rounded-full bg-white px-4 py-3 text-center text-sm font-bold leading-tight text-academy-ink ring-1 ring-academy-line transition hover:-translate-y-0.5 hover:bg-stone-50">Appeler</Link>
        <InformationLink href={isContact ? '#demande' : '/contact'} className="inline-flex min-h-12 items-center justify-center rounded-full bg-academy-ink px-4 py-3 text-center text-sm font-bold leading-tight text-white transition hover:-translate-y-0.5 hover:bg-black">{isContact ? 'Ma demande' : 'Informations'}</InformationLink>
      </div>
    </div>
  </>;
}
