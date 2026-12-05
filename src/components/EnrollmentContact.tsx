import { contactInfo } from '@/data/locations';
import { INFORMATION_REQUEST_URL } from '@/lib/contact-request';
import { TrainingActionLink } from './TrainingActionLink';

export function EnrollmentContact({ phoneOnly = false }: { phoneOnly?: boolean }) {
  return <span className="block font-semibold [&_a]:underline [&_a]:underline-offset-2"><a href={contactInfo.phoneHref}>Appeler le {contactInfo.phone}</a>{!phoneOnly && <> ou <TrainingActionLink href={INFORMATION_REQUEST_URL}>réservez un RDV en cliquant ici</TrainingActionLink></>}</span>;
}
