export const ADMISSIONS_URL = 'https://admissions.integraleconnect.com/';
export const ADMISSIONS_LINK_LABEL = "Complétez votre dossier d'inscription en cliquant ici";
export function btsApplicationUrl(code?: string) {
  const url = new URL('candidature', ADMISSIONS_URL);
  if (code) url.searchParams.set('bts', code.toUpperCase());
  return url.href;
}

export const SEPTEMBER_INTAKE = 'Septembre 2027';
export const septemberId = (slug: string) => `rentree-2027-${slug}`;

export function professionalTitleApplicationUrl(name: string) {
  const url = new URL('titres-professionnels', ADMISSIONS_URL);
  url.searchParams.set('formation', 'TP ' + name.toLocaleUpperCase('fr-FR'));
  return url.href;
}

export const titleAdmissionsContact = {
  person: 'aurelie' as const, name: 'Aurélie BAYARD-CHAUSSEZ', role: 'Service admissions',
  phone: '04 87 83 06 15', phoneHref: 'tel:+33487830615', email: 'aurelie@integraleacademy.com',
};

export function titleAdmissionsEmail(subject: string) {
  return `mailto:${titleAdmissionsContact.email}?subject=${encodeURIComponent(subject)}`;
}
