import { notFound } from 'next/navigation';
import { BtsReferencePage } from '@/components/BtsReferencePage';
import { btsHighlights } from '@/data/bts-highlights';
import { createPageMetadata } from '@/lib/seo';

type PageProps = { params: Promise<{ slug: string }> };

function findTraining(slug: string) {
  const training = btsHighlights.find(item => item.slug === `/bts/${slug}`);
  if (!training) notFound();
  return training;
}

export function generateStaticParams() {
  return btsHighlights.map(({ slug }) => ({ slug: slug.slice('/bts/'.length) }));
}

export async function generateMetadata({ params }: PageProps) {
  return createPageMetadata(findTraining((await params).slug).slug);
}

export default async function Page({ params }: PageProps) {
  return <BtsReferencePage training={findTraining((await params).slug)} />;
}
