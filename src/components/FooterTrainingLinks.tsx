'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { isTrainingLinkVisible } from '@/lib/planning-visibility';

export function FooterTrainingLinks({ links }: { links: string[][] }) {
  const pathname = usePathname();
  return <ul>{links
    .filter(([, href]) => isTrainingLinkVisible(pathname, href))
    .map(([label, href]) => <li key={href}><Link href={href}>{label}</Link></li>)}</ul>;
}
