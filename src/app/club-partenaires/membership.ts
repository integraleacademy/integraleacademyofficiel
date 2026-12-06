export const clubActivities = [
  'Rencontrer des candidats à l’alternance',
  'Accueillir une visite d’entreprise',
  'Présenter mon métier à une classe',
  'Participer à un petit déjeuner',
  'Accueillir un petit déjeuner',
  'Choisir une action avec l’école',
];

export type MembershipFields = {
  company: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  activity: string;
};

export type MembershipState =
  | { status: 'ready' | 'sent' }
  | { status: 'error'; message: string; fields: MembershipFields };
