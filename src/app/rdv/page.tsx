import { BookingEntry, type Query } from './BookingEntry';

export const dynamic='force-dynamic';
export const metadata={ title:'Être rappelé gratuitement', robots:{index:false,follow:false},referrer:'no-referrer' };

export default async function Page({searchParams}:{searchParams:Promise<Query>}) {
  return <BookingEntry query={await searchParams} booking/>;
}
