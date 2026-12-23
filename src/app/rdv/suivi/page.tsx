import { headers } from 'next/headers';
import { notFound } from 'next/navigation';
import { testOrigin } from '@/lib/qualification/environment';
import { StatsPanel } from './StatsPanel';

export const metadata={title:'Suivi des essais de RDV téléphonique',robots:{index:false,follow:false}};
export default async function Page(){
  if(!testOrigin((await headers()).get('host')))notFound();
  return <StatsPanel/>;
}
