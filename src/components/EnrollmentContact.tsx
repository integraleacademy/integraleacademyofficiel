import { ADMISSIONS_URL, ADMISSIONS_LINK_LABEL } from '@/data/admissions';
import { contactInfo } from '@/data/locations';
import { INFORMATION_REQUEST_URL } from '@/lib/contact-request';
import { TrainingActionLink } from './TrainingActionLink';

export function AdmissionsLink({ children = ADMISSIONS_LINK_LABEL, href = ADMISSIONS_URL }: { children?: string; href?: string }) {
  return <a href={href} className="mt-2 block w-fit max-w-full font-semibold leading-relaxed underline underline-offset-2">{children}</a>;
}

export function EnrollmentContact({ requestHref = INFORMATION_REQUEST_URL }: { requestHref?: string }) {
  return <span className="mt-2 block max-w-full font-semibold leading-relaxed [&_a]:underline [&_a]:underline-offset-2"><a href={contactInfo.phoneHref}>Appeler le <bdi className="whitespace-nowrap">{contactInfo.phone}</bdi></a> ou <TrainingActionLink href={requestHref}>réservez un RDV en cliquant ici</TrainingActionLink></span>;
}
