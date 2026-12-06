import { NextResponse } from 'next/server';
import { clubActivities, membershipErrors, requestIdPattern } from '@/app/club-partenaires/membership';
import { getPrisma } from '@/lib/db';

export async function POST(request: Request) {
  const wantsJson = request.headers.get('accept')?.includes('application/json');

  function redirectToForm(param: 'erreur' | 'demande', value: string) {
    const query = new URLSearchParams({ [param]: value });
    return new Response(null, { status: 303, headers: { Location: `/club-partenaires?${query}#rejoindre` } });
  }
  function fail(code: keyof typeof membershipErrors, status = 400) {
    return wantsJson ? NextResponse.json({ error: code }, { status }) : redirectToForm('erreur', code);
  }

  if (request.headers.get('sec-fetch-site') === 'cross-site') return fail('invalid', 403);
  if (Number(request.headers.get('content-length')) > 16_384) return fail('invalid', 413);
  let form: FormData;
  try { form = await request.formData(); } catch { return fail('invalid'); }
  function read(name: string) {
    const value = form.get(name);
    return typeof value === 'string' ? value.trim() : '';
  }

  const requestId = read('requestId');
  if (!requestIdPattern.test(requestId) || read('website')) return fail('invalid');
  const company = read('company'), firstName = read('firstName'), lastName = read('lastName');
  const email = read('email'), phone = read('phone'), activity = read('activity');
  if (!company || company.length > 150 || !firstName || firstName.length > 80 || !lastName || lastName.length > 80) {
    return fail('identity');
  }
  if (email.length > 150 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return fail('email');
  if (phone && (phone.length > 35 || !/^[+\d\s().-]+$/.test(phone) || !/^\d{7,15}$/.test(phone.replace(/\D/g, '')))) {
    return fail('phone');
  }
  if (!clubActivities.includes(activity)) return fail('activity');

  try {
    const db = await getPrisma();
    if (!db) return fail('unavailable', 503);
    await db.chatLead.createMany({
      data: [{
        id: `club-${requestId}`, firstName, lastName, email, phone: phone || null,
        trainingInterest: 'Club Partenaires', source: 'club-partenaires',
        message: `Entreprise : ${company}\nPremière action souhaitée : ${activity}`,
      }],
      skipDuplicates: true,
    });
    return wantsJson ? NextResponse.json({ ok: true }) : redirectToForm('demande', requestId);
  } catch {
    return fail('unavailable', 503);
  }
}
