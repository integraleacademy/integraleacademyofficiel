import { headers } from 'next/headers';
import { notFound } from 'next/navigation';
import { testOrigin } from '@/lib/qualification/environment';
import { PhoneTrial } from './PhoneTrial';
export const metadata={title:'Essai du standard téléphonique',robots:{index:false,follow:false}};
export default async function Page(){
  if(!testOrigin((await headers()).get('host')))notFound();
  return <PhoneTrial/>;
}
