'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';
import { bookingHref } from '@/lib/rdv/link';

export function CallbackLink({ children, className }: {children: ReactNode; className?: string}) {
  const path = usePathname() || '/';
  return <Link className={className} href={bookingHref(path)} prefetch={false}>{children}</Link>;
}
