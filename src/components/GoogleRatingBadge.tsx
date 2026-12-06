'use client';

import { isBtsCoursePath } from '@/lib/bts-paths';
import { isCertificationProjectPath } from '@/lib/certification-project-paths';

import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import styles from './GoogleRatingBadge.module.css';

function GoogleIcon(){
  return <svg viewBox="0 0 48 48" className="h-6 w-6" aria-hidden="true">
    <path fill="#FFC107" d="M43.6 20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34.1 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.7-.4-4Z"/>
    <path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34.1 6.1 29.3 4 24 4c-7.7 0-14.4 4.3-17.7 10.7Z"/>
    <path fill="#4CAF50" d="M24 44c5.1 0 9.8-2 13.3-5.2l-6.1-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.7-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44Z"/>
    <path fill="#1976D2" d="M43.6 20H24v8h11.3c-.8 2.3-2.3 4.3-4.3 5.6l6.1 5.2C40.7 39.1 44 33.7 44 24c0-1.3-.1-2.7-.4-4Z"/>
  </svg>;
}

export function CompactGoogleRating({ href }: { href: string }) {
  return <a href={href} aria-label="Voir les avis Google Intégrale Academy, note 4,8 sur 5"
    className="inline-flex min-h-11 w-fit items-center gap-2 rounded-full text-sm font-bold text-[#303743] underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 lg:hidden">
    <GoogleIcon /><span>4,8/5 sur Google</span><span className="text-[#805d0b]" aria-hidden="true">★</span>
  </a>;
}

export function GoogleRatingBadge(){
  const pathname = usePathname();
  const [footerIsVisible, setFooterIsVisible] = useState(false);

  const [reviewsHref, setReviewsHref] = useState('/#avis-google');
  useEffect(() => {
    setReviewsHref(document.getElementById('avis-google') ? '#avis-google' : '/#avis-google');
    const footer = document.querySelector('[data-site-footer]');
    setFooterIsVisible(false);
    if (!footer) return;

    // Keep the badge visible throughout each page, leaving footer links clear.
    const observer = new IntersectionObserver((entries) => {
      setFooterIsVisible(entries.some((entry) => entry.isIntersecting));
    });
    observer.observe(footer);
    return () => observer.disconnect();
  }, [pathname]);

  const path = pathname?.replace(/\/+$/, '');
  if (path === '/despvaeouinitial' || isCertificationProjectPath(pathname)) {
    return null;
  }

  const showCompact = pathname !== '/' && pathname !== '/financements' && !isBtsCoursePath(pathname);
  return <>
    {showCompact && <div className="page-container flex justify-end lg:hidden"><CompactGoogleRating href={reviewsHref} /></div>}
    <a
    href={reviewsHref}
    aria-label="Voir les avis Google Intégrale Academy, note 4,8 sur 5"
    data-footer-visible={footerIsVisible}
    className={`group hidden w-fit lg:fixed lg:flex lg:z-[60] lg:my-0 lg:data-[footer-visible=true]:hidden items-center gap-2 rounded-2xl border border-[#E8EAED] bg-white/95 px-2.5 py-2.5 text-[#202124] shadow-[0_18px_55px_rgba(15,23,42,.18)] ring-1 ring-black/[.04] backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-[#F2BB31]/60 hover:shadow-[0_22px_65px_rgba(15,23,42,.24)] lg:bottom-[calc(var(--site-section-nav-height,0px)+1.5rem)] lg:left-auto lg:right-6 lg:px-3 ${path === '/formations-securite/aps' ? styles.inCourseMargin : ''}`}
  >
    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white shadow-[0_8px_24px_rgba(15,23,42,.10)] ring-1 ring-[#E8EAED]" aria-hidden="true"><GoogleIcon/></span>
    <span className="min-w-0 text-left">
      <span className={`${styles.detail} block text-[8px] font-black uppercase tracking-[.15em] text-[#5F6368]`}>Avis Google</span>
      <span className="mt-0.5 flex items-baseline gap-1"><strong className="text-[1.2rem] font-black leading-none tracking-[-.04em]">4,8</strong><span className="text-[9px] font-bold text-[#5F6368]">/ 5</span></span>
      <span className={`${styles.detail} mt-1 block whitespace-nowrap text-[10px] leading-none tracking-[.06em] text-[#F4B400]`} aria-hidden="true">★★★★★</span>
    </span>
  </a>
  </>;
}
