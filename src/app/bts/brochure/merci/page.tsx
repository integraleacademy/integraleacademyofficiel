import type { Metadata } from 'next';
import { btsHighlights } from '@/data/bts-highlights';
import { Confirmation } from './Confirmation';

export const metadata: Metadata = { title: 'Demande de brochure reçue', robots: { index: false, follow: false } };

export default async function Page({ searchParams }: { searchParams: Promise<{ bts?: string }> }) {
  const { bts } = await searchParams;
  const programme = btsHighlights.find(course => course.visual === bts)?.shortTitle || 'Votre BTS';
  return <Confirmation programme={programme} />;
}
