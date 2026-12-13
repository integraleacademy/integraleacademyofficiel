'use client';

import { useEffect, useRef } from 'react';
import { isCourse, type Field } from '@/lib/qualification/model';
import { statsUrl, type VisitEvent } from '@/lib/qualification/progress';

// This hook receives only the current field name and the training code. It never reads inputs.
export function useProgress(field: Field, formation: string | undefined, complete: boolean) {
  const visit = useRef({ id: '', seq: 0, previous: '' });
  useEffect(() => {
    const tracking = visit.current;
    if (!tracking.id) tracking.id = crypto.randomUUID();
    const course = isCourse(formation) ? formation : null;
    function send(state: VisitEvent['state']) {
      const key = [state, field, course].join('/');
      if (key === tracking.previous) return;
      tracking.previous = key;
      const event: VisitEvent = { id: tracking.id, seq: ++tracking.seq, field, course, state };
      const body = JSON.stringify(event);
      if (state === 'leave' && navigator.sendBeacon?.(statsUrl, new Blob([body], { type: 'application/json' }))) return;
      void fetch(statsUrl, {
        method: 'POST', credentials: 'omit', headers: { 'Content-Type': 'application/json' },
        body, keepalive: true, referrerPolicy: 'no-referrer',
      }).catch(() => { /* An unavailable counter must never block the form. */ });
    }
    if (complete) { send('finish'); return; }
    const show = () => send('view');
    const leave = () => send('leave');
    show();
    window.addEventListener('pagehide', leave);
    window.addEventListener('pageshow', show);
    return () => {
      window.removeEventListener('pagehide', leave);
      window.removeEventListener('pageshow', show);
    };
  }, [field, formation, complete]);
}
