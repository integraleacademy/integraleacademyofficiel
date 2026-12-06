import { globalFaq } from '../faq';
import { alternanceFaq } from '../parcours-alternance';
import { commonBtsFaq } from '../bts';
import { a3pFaq } from '../a3p';
import { despInitialFaq } from '../despInitial';
import { despVaeFaq } from '../despVae';
import { ssiap2Config, ssiap3Config, ssiapMaintenanceConfig } from '../ssiap-catalogue';
import { cpiaaFaq, eiagFaq } from './certifications';
import { apsCourseFaq, cpspFaq, despChoiceFaq, ssiapOverviewFaq, ssiap1Faq, sstFaq } from './security';
import { btsMosFaq, btsMcoFaq, btsNdrcFaq, btsCiFaq, btsPiFaq, btsCgFaq, btsGpmeFaq } from './bts';
import { businessFaq, fundingFaq, vtcFaq } from './practical';
import { upcomingCoursePages } from '../upcoming-trainings';
import { professionalTitleQuestions } from '../professional-title-faq';
import type { FaqTopic } from './topics';

export type CatalogueQuestion = { q: string; a: string; links?: readonly { href: string; label: string }[] };

function questionsForTitle(id: Extract<FaqTopic, `tp-${string}`>) {
  const entry = upcomingCoursePages.find(({ course }) => course.anchorId === id)!;
  return professionalTitleQuestions(entry.family, entry.course);
}

export const questionsByTopic: Record<FaqTopic, readonly CatalogueQuestion[]> = {
  general: globalFaq,
  financements: fundingFaq,
  entreprises: businessFaq,
  'parcours-alternance': alternanceFaq,
  aps: apsCourseFaq,
  a3p: a3pFaq,
  cpsp: cpspFaq,
  desp: despChoiceFaq,
  'desp-initial': despInitialFaq,
  'desp-vae': despVaeFaq,
  ssiap: ssiapOverviewFaq,
  'ssiap-1': ssiap1Faq,
  'ssiap-2': ssiap2Config.faq,
  'ssiap-3': ssiap3Config.faq,
  'recyclage-remise-a-niveau-ssiap': ssiapMaintenanceConfig.faq,
  sst: sstFaq,
  vtc: vtcFaq,
  bts: commonBtsFaq,
  'bts-mos': btsMosFaq,
  'bts-mco': btsMcoFaq,
  'bts-ndrc': btsNdrcFaq,
  'bts-ci': btsCiFaq,
  'bts-pi': btsPiFaq,
  'bts-cg': btsCgFaq,
  'bts-gpme': btsGpmeFaq,
  'tp-gestionnaire-de-paie': questionsForTitle('tp-gestionnaire-de-paie'),
  'tp-assistant-ressources-humaines': questionsForTitle('tp-assistant-ressources-humaines'),
  'tp-secretaire-assistant-medico-administratif': questionsForTitle('tp-secretaire-assistant-medico-administratif'),
  'tp-charge-accueil-gestion-administrative': questionsForTitle('tp-charge-accueil-gestion-administrative'),
  'tp-operateur-videoprotection-telesurveillance': questionsForTitle('tp-operateur-videoprotection-telesurveillance'),
  cpiaa: cpiaaFaq,
  eiag: eiagFaq,
};
