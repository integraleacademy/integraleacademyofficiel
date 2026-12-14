import { createPageMetadata } from '@/lib/seo';
import type { Metadata } from 'next';
import { PresentationDossiersPage } from '@/components/PresentationDossiersPage';
import { professionalPresentationDossiers } from '@/data/presentation-dossiers';
import { calendarRows, calendarYears, isCode } from '@/lib/brochures-fc/calendar';
import { loadPlanningSessions } from '@/lib/planning-sessions';

export const metadata: Metadata = createPageMetadata('/dossiersfc');
export const dynamic = 'force-dynamic';

export default async function Page() {
  // Four preview images have a session count baked into the artwork.
  // Keep the catalogue accessible during an outage, without a stale count.
  const sessions = await loadPlanningSessions({ includeBts: false }).catch(() => []);
  const now = new Date();
  const dossiers = professionalPresentationDossiers.map(dossier => {
    if (!isCode(dossier.id) || dossier.id === 'vtc' || dossier.id === 'desp') return dossier;
    const rows = calendarRows(dossier.id, sessions, now);
    return { ...dossier, coverCalendar: { count: rows.length, years: calendarYears(rows) } };
  });
  return <PresentationDossiersPage variant="professional" dossiers={dossiers} />;
}
