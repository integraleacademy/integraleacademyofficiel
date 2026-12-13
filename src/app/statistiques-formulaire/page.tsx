import { headers } from 'next/headers';
import { notFound } from 'next/navigation';
import { testOrigin } from '@/lib/qualification/environment';
import { Dashboard } from './Dashboard';

export const metadata = { title: 'Suivi du formulaire · TEST', robots: { index: false, follow: false } };

export default async function StatsPage() {
  if (!testOrigin((await headers()).get('host'))) notFound();
  return <Dashboard />;
}
