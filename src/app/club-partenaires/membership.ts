export const clubActivities = [
  'Rencontrer des candidats à l’alternance',
  'Accueillir une visite d’entreprise',
  'Présenter mon métier à une classe',
  'Participer à un petit déjeuner',
  'Accueillir un petit déjeuner',
  'Participer à un afterwork ou à une table ronde',
  'Participer à une rencontre de recrutement',
  'Animer un atelier métier ou des entretiens blancs',
  'Proposer un autre événement',
  'Choisir une action avec l’école',
];

export const requestIdPattern = /^[\da-f]{8}-(?:[\da-f]{4}-){3}[\da-f]{12}$/i;

export const membershipErrors = {
  identity: 'Vérifiez le nom de votre entreprise, votre prénom et votre nom.',
  email: 'Indiquez une adresse e-mail valide pour que nous puissions vous répondre.',
  phone: 'Vérifiez votre numéro de téléphone ou laissez ce champ vide.',
  activity: 'Sélectionnez une première action.',
  invalid: 'Actualisez la page et réessayez, ou écrivez directement à l’école.',
  unavailable: 'L’envoi n’a pas abouti. Vous pouvez réessayer ou contacter l’école par e-mail ou par téléphone.',
};

export function membershipErrorMessage(code: unknown) {
  return typeof code === 'string' && Object.hasOwn(membershipErrors, code)
    ? membershipErrors[code as keyof typeof membershipErrors]
    : '';
}
