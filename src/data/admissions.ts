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

const dmsOpening = Date.parse('2026-12-11T00:00:00+01:00');
export const dmsApplicationUrl = new URL('bachelor-dms', ADMISSIONS_URL).href;
export const dmsOpeningCalendar = new URL('ouverture.ics?formation=bachelor-dms', ADMISSIONS_URL).href;

export type ParcoursupSearch = {
  searchUrl: string; searchHint: string;
  calendarUrl: string; calendarHint: string;
};

const dmsParcoursup: ParcoursupSearch = {
  searchUrl: 'https://dossier.parcoursup.fr/Candidat/carte',
  searchHint: 'Recherchez « Intégrale Academy » à Puget-sur-Argens.',
  calendarUrl: 'https://www.parcoursup.gouv.fr/calendrier',
  calendarHint: 'Ouverture des vœux le 18 janvier 2027',
};

export function higherStudyAdmissionAction(code: string, now = Date.now()) {
  if (code === 'bachelor-dms') {
    const label = 'Candidater';
    return { href: dmsApplicationUrl, label, mobileLabel: label, parcoursup: dmsParcoursup,
      status: now >= dmsOpening ? 'open' as const : 'scheduled' as const };
  }
  return { href: `/contact?formation=${encodeURIComponent(code)}#demande`, label: 'Demander les modalités', mobileLabel: 'Me renseigner', status: 'information' as const };
}

export const titleAdmissionsContact = {
  person: 'aurelie' as const, name: 'Aurélie BAYARD-CHAUSSEZ', role: 'Service admissions',
  phone: '04 87 83 06 15', phoneHref: 'tel:+33487830615', email: 'aurelie@integraleacademy.com',
};

export function titleAdmissionsEmail(subject: string) {
  return `mailto:${titleAdmissionsContact.email}?subject=${encodeURIComponent(subject)}`;
}
