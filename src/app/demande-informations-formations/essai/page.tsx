import { headers } from 'next/headers';
import { notFound } from 'next/navigation';
import { testOrigin } from '@/lib/qualification/environment';
import { availableDates } from '@/lib/qualification/catalogue';
import { initialSelection, type Preset } from '@/lib/qualification/model';
import { listSessions } from '@/lib/training-data';
import { QualificationForm } from './QualificationForm';

export const metadata = { title: 'Parlez-nous de votre projet de formation', robots: { index: false, follow: false }, referrer: 'no-referrer' };

export default async function TrialPage({ searchParams }: { searchParams: Promise<Preset> }) {
  if (!testOrigin((await headers()).get('host'))) notFound();
  const input = await searchParams;
  const dates = availableDates(await listSessions());
  const initial = initialSelection(input, dates);
  const formula = initial.formation === 'SSIAP' && (input.formule === 'ssiap-1' || input.formule === 'ssiap-1-sst')
    ? input.formule : undefined;
  return <QualificationForm dates={dates} initial={initial} formula={formula} unavailable={!!input.session && !initial.dates} />;
}
