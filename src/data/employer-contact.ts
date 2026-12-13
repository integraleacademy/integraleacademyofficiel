/** Single contact for employers, including the fixed mobile call action. */
export const employerContact = {
  person: 'aurelie',
  firstName: 'Aurélie',
  lastName: 'Bayard-Chaussez',
  role: 'Relations entreprises',
  phone: '04 87 83 06 15',
  phoneHref: 'tel:+33487830615',
  mobile: '07 69 39 04 57',
  mobileHref: 'tel:+33769390457',
  email: 'aurelie@integraleacademy.com',
} as const;

export function employerEmail(subject: string) {
  return `mailto:${employerContact.email}?subject=${encodeURIComponent(subject)}`;
}
