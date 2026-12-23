import { BookingEntry, type Query } from '@/app/rdv/BookingEntry';

export const dynamic='force-dynamic';
export const metadata = { title:'Parlez-nous de votre projet de formation', robots:{index:false,follow:false},referrer:'no-referrer' };

export default async function TrialPage({searchParams}:{searchParams:Promise<Query>}) {
  return <BookingEntry query={await searchParams} booking={false}/>;
}
