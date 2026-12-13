import { aurelie } from './team-contacts';

/** Single contact for employers, including the fixed mobile call action. */
export const employerContact = {
  ...aurelie,
  role: 'Relations entreprises',
  mobile: '07 69 39 04 57',
  mobileHref: 'tel:+33769390457',
} as const;

export function employerEmail(subject: string) {
  return `mailto:${employerContact.email}?subject=${encodeURIComponent(subject)}`;
}
