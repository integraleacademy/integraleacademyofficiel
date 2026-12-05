import { contactInfo } from '@/data/locations';
import { INFORMATION_REQUEST_URL } from '@/lib/contact-request';
import { TrainingActionLink } from './TrainingActionLink';

export function EnrollmentContact({ phoneOnly = false }: { phoneOnly?: boolean }) {
  return <span className="mt-2 block max-w-full font-semibold leading-relaxed [&_a]:underline [&_a]:underline-offset-2"><a href={contactInfo.phoneHref}>Appeler le <bdi className="whitespace-nowrap">{contactInfo.phone}</bdi></a>{!phoneOnly && <> ou <TrainingActionLink href={INFORMATION_REQUEST_URL}>réservez un RDV en cliquant ici</TrainingActionLink></>}</span>;
}
