import { NextRequest, NextResponse } from 'next/server';
import { publicLeadsAvailable, savePublicLead } from '@/lib/public-leads';

export async function POST(request: NextRequest) {
  if (!publicLeadsAvailable()) {
    return NextResponse.json({ error: 'Base de données indisponible.' }, { status: 503 });
  }
  const data = await request.json();
  const id = await savePublicLead({
    firstName: String(data.firstName || '').slice(0, 80),
    lastName: String(data.lastName || '').slice(0, 80),
    email: String(data.email || '').slice(0, 120),
    phone: String(data.phone || '').slice(0, 40),
    trainingInterest: String(data.trainingInterest || '').slice(0, 120),
    message: String(data.message || '').slice(0, 1000),
    source: 'chat',
  });
  return NextResponse.json({ ok: true, id });
}
