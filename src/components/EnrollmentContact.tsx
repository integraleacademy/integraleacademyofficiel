import { ADMISSIONS_URL, ADMISSIONS_LINK_LABEL } from '@/data/admissions';
import { contactInfo } from '@/data/locations';
import { INFORMATION_REQUEST_URL } from '@/lib/contact-request';
import { TrainingActionLink } from './TrainingActionLink';

export function AdmissionsLink() {
  return <a href={ADMISSIONS_URL} className="mt-2 block w-fit max-w-full font-semibold leading-relaxed underline underline-offset-2">{ADMISSIONS_LINK_LABEL}</a>;
}

export function EnrollmentContact() {
  return <span className="mt-2 block max-w-full font-semibold leading-relaxed [&_a]:underline [&_a]:underline-offset-2"><a href={contactInfo.phoneHref}>Appeler le <bdi className="whitespace-nowrap">{contactInfo.phone}</bdi></a> ou <TrainingActionLink href={INFORMATION_REQUEST_URL}>réservez un RDV en cliquant ici</TrainingActionLink></span>;
}
