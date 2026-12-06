'use server';

import { getPrisma } from '@/lib/db';
import { clubActivities, type MembershipFields, type MembershipState } from './membership';

export async function requestMembership(
  requestId: string,
  _previous: MembershipState,
  form: FormData,
): Promise<MembershipState> {
  function read(name: keyof MembershipFields) {
    const value = form.get(name);
    return typeof value === 'string' ? value.trim() : '';
  }

  const fields = {
    company: read('company'), firstName: read('firstName'), lastName: read('lastName'),
    email: read('email'), phone: read('phone'), activity: read('activity'),
  };
  const { company, firstName, lastName, email, phone, activity } = fields;
  const error = (message: string): MembershipState => ({ status: 'error', fields, message });

  if (!company || company.length > 150 || !firstName || firstName.length > 80 || !lastName || lastName.length > 80) {
    return error('Vérifiez le nom de votre entreprise, votre prénom et votre nom.');
  }
  if (email.length > 150 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return error('Indiquez une adresse e-mail valide pour que nous puissions vous répondre.');
  }
  if (phone && (phone.length > 35 || !/^[+\d\s().-]+$/.test(phone) || !/^\d{7,15}$/.test(phone.replace(/\D/g, '')))) {
    return error('Vérifiez votre numéro de téléphone ou laissez ce champ vide.');
  }
  if (!clubActivities.includes(activity)) return error('Sélectionnez une première action.');
  if (form.get('website') || !/^[\da-f]{8}-(?:[\da-f]{4}-){3}[\da-f]{12}$/i.test(requestId)) {
    return error('Actualisez la page et réessayez, ou écrivez directement à l’école.');
  }

  const unavailable = 'L’envoi n’a pas abouti. Vous pouvez réessayer ou contacter l’école par e-mail ou par téléphone.';
  try {
    const db = await getPrisma();
    if (!db) return error(unavailable);
    await db.chatLead.createMany({
      data: [{
        id: `club-${requestId}`, firstName, lastName, email, phone: phone || null,
        trainingInterest: 'Club Partenaires', source: 'club-partenaires',
        message: `Entreprise : ${company}\nPremière action souhaitée : ${activity}`,
      }],
      skipDuplicates: true,
    });
    return { status: 'sent' };
  } catch {
    return error(unavailable);
  }
}
