export const ADMISSIONS_URL = 'https://admissions.integraleconnect.com/';
export const ADMISSIONS_LINK_LABEL = "Complétez votre dossier d'inscription en cliquant ici";
export function btsApplicationUrl(code?: string) {
  const url = new URL('candidature', ADMISSIONS_URL);
  if (code) url.searchParams.set('bts', code.toUpperCase());
  return url.href;
}

export const SEPTEMBER_INTAKE = 'Septembre 2027';
export const septemberId = (slug: string) => `rentree-2027-${slug}`;
