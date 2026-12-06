import type { Metadata } from 'next';
import { ADMISSIONS_URL } from '@/data/admissions';
import { btsHighlights } from '@/data/bts-highlights';
import { Confirmation } from './Confirmation';

export const metadata: Metadata = { title: 'Demande de brochure reçue', robots: { index: false, follow: false } };

export default async function Page({ searchParams }: { searchParams: Promise<{ bts?: string }> }) {
  const { bts } = await searchParams;
  const course = btsHighlights.find(item => item.visual === bts);
  const application = new URL('candidature', ADMISSIONS_URL);
  if (course) application.searchParams.set('bts', course.visual.toUpperCase());
  return <Confirmation programme={course?.shortTitle || 'Votre BTS'} applicationUrl={application.href} />;
}
