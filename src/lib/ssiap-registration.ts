import type { TrainingDatesPricingSession } from '@/components/TrainingDatesPricingSection';
import { informationRequestHref } from './contact-request';
import { formatSessionPeriod } from '@/lib/public-sessions';

export type SsiapInitialCourse = 'ssiap-1' | 'ssiap-2' | 'ssiap-3';
export type SsiapFormula = 'ssiap-1' | 'ssiap-1-sst';

export function ssiapSessionFormula(title?: string | null): SsiapFormula | undefined {
  if (/(?:\bavec\s+|\+\s*)SST\b/i.test(title || '')) return 'ssiap-1-sst';
  if (/\bsans SST\b/i.test(title || '')) return 'ssiap-1';
  return undefined;
}

export function importedSessionPrice(
  slug: string, title: string, startDate: Date, priceCents: number | null, priceLabel: string,
) {
  const label = priceLabel.replace(/[€\s]/g, '').replace(/TTC$/i, '');
  const commonPrice = !label || /^(?:980|1230)(?:[,.]00)?$/.test(label);
  if (slug === 'ssiap-1' && startDate.getUTCFullYear() === 2027 &&
      ssiapSessionFormula(title) === 'ssiap-1-sst' && commonPrice &&
      (priceCents === null || priceCents === 98000 || priceCents === 123000)) {
    return { priceCents: 123000, priceLabel: '1 230 € TTC' };
  }
  return { priceCents, priceLabel };
}

export function ssiapRegistrationHref(session?: TrainingDatesPricingSession | null, formula?: SsiapFormula, course: SsiapInitialCourse = 'ssiap-1') {
  return informationRequestHref({
    formation: course, session: session?.id ? String(session.id) : undefined,
    periode: session?.startDate && session?.endDate ? formatSessionPeriod(session.startDate, session.endDate) : undefined,
    formule: ssiapSessionFormula(session?.title) ?? formula,
  });
}
