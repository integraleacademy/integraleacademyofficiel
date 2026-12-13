import { formationCode } from '../contact-request';
import { readAdClick } from '../google-ad-click';

/** Legacy ad links may still point to Contact. Keep support and other admissions there. */
export function isCampaignRequest(params: Record<string, string | string[] | undefined>) {
  const first = (key: string) => {
    const value = params[key];
    return (Array.isArray(value) ? value[0] : value) || '';
  };
  if (first('formation') && !formationCode(first('formation'))) return false;
  const purpose = first('objet') || first('type');
  if (purpose && !/^(?:rdv|inscription|dossier|devis|informations?|brochure|financement)$/i.test(purpose)) return false;
  return !!readAdClick({ get: first }) ||
    (/^google(?:ads)?$/i.test(first('utm_source')) && /^(cpc|ppc|paid[_ -]?search)$/i.test(first('utm_medium')));
}
