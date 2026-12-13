'use client';

import Link from 'next/link';
import React, { type ComponentProps } from 'react';
import { trainingDatesHref } from '@/lib/training-session-action';

export function TrainingSessionListLink({ onClick, ...props }: Omit<ComponentProps<typeof Link>, 'href'>) {
  return <Link {...props} href={trainingDatesHref} onClick={event => {
    onClick?.(event);
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.currentTarget.target === '_blank') return;
    const section = document.getElementById(event.currentTarget.hash.slice(1));
    const disclosure = section?.querySelector('[data-additional-sessions]')?.closest('details');
    if (disclosure) disclosure.open = true;
  }} />;
}
