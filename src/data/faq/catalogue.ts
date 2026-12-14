import { globalFaq } from '../faq';
import { alternanceFaq } from '../parcours-alternance';
import { commonBtsFaq } from '../bts';
import { a3pFaq } from '../a3p';
import { despInitialFaq } from '../despInitial';
import { despVaeFaq } from '../despVae';
import { ssiap2Config, ssiap3Config, ssiapMaintenanceConfig } from '../ssiap-catalogue';
import { cpiaaFaq, eiagFaq, espAdFaq } from './certifications';
import { apsCourseFaq, despChoiceFaq, ssiapOverviewFaq, ssiap1Faq, sstFaq } from './security';
import { btsMosFaq, btsMcoFaq, btsNdrcFaq, btsCiFaq, btsPiFaq, btsCgFaq, btsGpmeFaq } from './bts';
import { businessFaq, employerQuestions, fundingFaq, vtcFaq, vtcOptions } from './practical';
import {
  accessibilityQuestions, applicationQuestions, apprenticeshipQuestions, campusQuestions,
  cnapsQuestions, examQuestions, financeQuestions,
} from './demarches';
import { dmsQuestions, eircQuestions, mastersQuestions, professionalTitleQuestions, titleQuestions } from './etudes';
import { apprenticeHousingAidQuestions } from './logement';
import type { FaqTopic } from './topics';

export type CatalogueQuestion = { q: string; a: string; featured?: boolean; links?: readonly { href: string; label: string }[] };

export const questionsByTopic: Record<FaqTopic, readonly CatalogueQuestion[]> = {
  general: globalFaq,
  candidature: applicationQuestions,
  apprentissage: [...apprenticeshipQuestions, ...apprenticeHousingAidQuestions],
  campus: campusQuestions,
  accessibilite: accessibilityQuestions,
  examens: examQuestions,
  cnaps: cnapsQuestions,
  financements: [...financeQuestions, ...fundingFaq],
  entreprises: [...employerQuestions, ...businessFaq],
  'parcours-alternance': alternanceFaq,
  aps: apsCourseFaq,
  'esp-ad': espAdFaq,
  a3p: a3pFaq,
  desp: despChoiceFaq,
  'desp-initial': despInitialFaq,
  'desp-vae': despVaeFaq,
  ssiap: ssiapOverviewFaq,
  'ssiap-1': ssiap1Faq,
  'ssiap-2': ssiap2Config.faq,
  'ssiap-3': ssiap3Config.faq,
  'recyclage-remise-a-niveau-ssiap': ssiapMaintenanceConfig.faq,
  sst: sstFaq,
  vtc: [...vtcFaq, ...vtcOptions],
  bts: [...commonBtsFaq, ...apprenticeHousingAidQuestions],
  'bts-mos': btsMosFaq,
  'bts-mco': btsMcoFaq,
  'bts-ndrc': btsNdrcFaq,
  'bts-ci': btsCiFaq,
  'bts-pi': btsPiFaq,
  'bts-cg': btsCgFaq,
  'bts-gpme': btsGpmeFaq,
  'bachelor-dms': dmsQuestions,
  'bachelor-eirc': eircQuestions,
  'titres-professionnels': titleQuestions,
  'tp-paie': professionalTitleQuestions('tp-gestionnaire-de-paie'),
  'tp-rh': professionalTitleQuestions('tp-assistant-ressources-humaines'),
  'tp-sama': professionalTitleQuestions('tp-secretaire-assistant-medico-administratif'),
  'tp-caga': professionalTitleQuestions('tp-charge-accueil-gestion-administrative'),
  'tp-ovt': professionalTitleQuestions('tp-operateur-videoprotection-telesurveillance'),
  'tp-fpa': professionalTitleQuestions('tp-formateur-professionnel-adultes'),
  cpiaa: [...mastersQuestions, ...cpiaaFaq],
  eiag: [...mastersQuestions, ...eiagFaq],
};
