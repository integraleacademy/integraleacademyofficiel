export const courses = {
  A3P: ['A3P', 'Agent de protection physique des personnes'],
  APS: ['APS', 'Agent de prévention et de sécurité'],
  SSIAP: ['SSIAP 1', 'Agent de sécurité incendie'],
  SSIAP2: ['SSIAP 2', 'Chef d’équipe de sécurité incendie'],
  SSIAP3: ['SSIAP 3', 'Chef de service de sécurité incendie'],
  DESP_INIT: ['DESP initial', 'Dirigeant d’entreprise de sécurité privée'],
  DESP_VAE: ['DESP en VAE', 'Dirigeant d’entreprise de sécurité privée à distance'],
  VTC: ['VTC', 'Chauffeur VTC'],
} as const;

export type Course = keyof typeof courses;
export const isCourse = (key: unknown): key is Course => typeof key === 'string' && Object.hasOwn(courses, key);
export const campuses = { paris: 'Paris', cote_azur: 'Puget-sur-Argens · Côte d’Azur' };
export type Campus = keyof typeof campuses;
export type DateChoice = {
  id: string; course: Course; campus: Campus; period: string; detail: string; formula?: string;
};
export type Preset = { formation?: string; session?: string; periode?: string; formule?: string };

export const questions = {
  formation: 'Formation choisie',
  centre: 'Lieu de formation',
  dates: 'Session ou date d’examen',
  nom: 'Nom',
  prenom: 'Prénom',
  mail: 'Adresse e-mail',
  mail_confirm: 'Confirmation de l’adresse e-mail',
  telephone: 'Numéro de téléphone',
  cpf_consulte: 'Consultation du CPF',
  cpf_montant: 'Montant disponible sur le CPF',
  france_travail: 'Demande de financement à France Travail',
  ft_refus_ok: 'Financement personnel en cas de refus',
  financement_perso: 'Financement personnel ou CPF suffisant',
  identite_numerique: 'Identité Numérique La Poste',
  cnaps_ok: 'Carte professionnelle CNAPS',
  garde_vue: 'Garde à vue ou prise d’empreintes',
  titre_sejour: 'Titre de séjour',
  ssiap_secourisme_valide: 'Certificat de secourisme',
  souhaite_devis: 'Demande de devis détaillé',
  accord_transmission: 'Récapitulatif et accord de transmission',
} as const;
export type Field = keyof typeof questions;
export const courseFields: readonly Field[] = ['centre', 'dates', 'ssiap_secourisme_valide', 'cnaps_ok', 'garde_vue', 'titre_sejour'];
export type Answers = Partial<Record<Field, string>>;
export const isField = (key: unknown): key is Field => typeof key === 'string' && Object.hasOwn(questions, key);
export const groups = ['Formation', 'Coordonnées', 'Financement', 'Profil et devis', 'Vérification'];

export const prompts: Partial<Record<Field, string>> = {
  cpf_consulte: 'Avez-vous consulté votre compte personnel de formation (CPF) ?',
  france_travail: 'Souhaitez-vous déposer une demande de financement à France Travail ?',
  ft_refus_ok: 'Si France Travail refuse le financement, êtes-vous prêt à financer personnellement la formation ?',
  financement_perso: 'Souhaitez-vous financer vous-même la formation ou disposez-vous des fonds nécessaires sur votre CPF ?',
  identite_numerique: 'Avez-vous déjà créé votre Identité Numérique La Poste ?',
  cnaps_ok: 'Avez-vous déjà une carte professionnelle CNAPS en cours de validité ?',
  garde_vue: 'Avez-vous déjà fait l’objet d’une garde à vue ou d’une prise d’empreintes ?',
  titre_sejour: 'Êtes-vous titulaire d’un titre de séjour ?',
  souhaite_devis: 'Souhaitez-vous recevoir un devis détaillé ?',
};

export type Step = { key: Field; fields: Field[]; group: number; title: string };
export function stepsFor(a: Answers): Step[] {
  const steps: Step[] = [];
  function add(group: number, key: Field, title = prompts[key] || questions[key], extra: Field[] = []) {
    steps.push({ group, key, title, fields: [key, ...extra] });
  }
  add(0, 'formation', 'Quelle formation vous intéresse ?');
  if (a.formation !== 'DESP_VAE') {
    add(0, 'centre', 'Où souhaitez-vous vous former ?');
    add(0, 'dates', a.formation === 'VTC' ? 'Quel examen théorique visez-vous ?' : 'Quelle session vous convient ?');
  }
  add(1, 'nom', 'Comment vous appelez-vous ?', ['prenom']);
  add(1, 'mail', 'Quelle est votre adresse e-mail ?', ['mail_confirm']);
  add(1, 'telephone', 'À quel numéro pouvons-nous vous joindre ?');
  add(2, 'cpf_consulte');
  if (a.cpf_consulte === 'OUI') add(2, 'cpf_montant', 'Quel montant est disponible sur votre CPF ?');
  add(2, 'france_travail');
  add(2, a.france_travail === 'OUI' ? 'ft_refus_ok' : 'financement_perso');
  add(2, 'identite_numerique');
  if (a.formation === 'A3P' || a.formation === 'APS') {
    add(3, 'cnaps_ok');
    add(3, 'garde_vue');
    add(3, 'titre_sejour');
  }
  if (a.formation === 'SSIAP' || a.formation === 'SSIAP3') {
    add(3, 'ssiap_secourisme_valide', a.formation === 'SSIAP3'
      ? 'Avez-vous un PSC de moins de deux ans, un SST ou un PSE 1 en cours de validité ?'
      : 'Avez-vous un certificat SST ou PSC1 de moins de deux ans ?');
  }
  add(3, 'souhaite_devis');
  add(4, 'accord_transmission', 'Tout est correct ?');
  return steps;
}

export function initialSelection(input: Preset, choices: DateChoice[]): Answers {
  const { formation, session, formule, periode } = input;
  if (!isCourse(formation)) return {};
  const picked = choices.find(row => row.course === formation && (session ? row.id === session : !!periode && row.period === periode)
    && (!formule || !row.formula || formule === row.formula));
  return picked ? { formation, centre: picked.campus, dates: picked.id } : { formation };
}

// Keep unrelated answers on back/edit, but never reuse an answer to a hidden question.
export function withAnswer(a: Answers, key: Field, value: string): Answers {
  if (a[key] === value) return a;
  const next = { ...a, [key]: value };
  delete next.accord_transmission;
  if (key === 'formation') {
    for (const field of courseFields) delete next[field];
  }
  if (key === 'centre') delete next.dates;
  if (key === 'cpf_consulte') delete next.cpf_montant;
  if (key === 'france_travail') {
    delete next.ft_refus_ok;
    delete next.financement_perso;
  }
  return next;
}

export function problem(field: Field, a: Answers): string | undefined {
  const value = a[field]?.trim();
  if (!value) return field === 'accord_transmission' ? 'Cochez la case pour valider cette simulation.' : 'Merci de compléter ce champ.';
  if (field === 'mail' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return 'Vérifiez votre adresse e-mail.';
  if (field === 'mail_confirm' && value.toLowerCase() !== a.mail?.trim().toLowerCase()) return 'Les deux adresses e-mail sont différentes.';
  if (field === 'telephone' && !/^\+?\d{8,15}$/.test(value.replace(/[\s.()\-]/g, ''))) return 'Vérifiez le numéro de téléphone et son indicatif.';
  if (field === 'cpf_montant' && !/^\d{1,5}$/.test(value)) return 'Saisissez un montant en euros entiers, de 0 à 99 999.';
}
