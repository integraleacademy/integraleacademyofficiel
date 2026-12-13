import { ADMISSIONS_URL } from '@/data/admissions';
import { AdmissionsLink, EnrollmentContact } from './EnrollmentContact';
import { AdmissionTimeline, type AdmissionStep } from './AdmissionTimeline';
import type { ReactNode } from 'react';
import { TrainingReferenceAction } from './TrainingReferenceLayout';
import { TrainingFundingOptions } from './TrainingFundingOptions';
import editorial from './ApsEditorial.module.css';

type EnrollmentAction = { href: string; label: string };

export function TrainingEnrollmentSection({ number, title, intro, steps, simpleHeading = false, registration, requestHref, registrationAnchor = 'inscription', fundingAnchor, fundingTitle, fundingNote, funding, options, optionsHeading = 'Les solutions selon votre projet', showFundingSimulator = true, fundingSimulatorHref = '/financements#simulateur', textOnlyOptions = false, children }: {
  simpleHeading?: boolean; number: string; title: string; intro: ReactNode; steps: readonly AdmissionStep[]; registration: EnrollmentAction;
  requestHref?: string; registrationAnchor?: string | null; fundingAnchor?: string; fundingTitle: string; fundingNote: ReactNode; funding: EnrollmentAction;
  optionsHeading?: string; showFundingSimulator?: boolean; fundingSimulatorHref?: string; textOnlyOptions?: boolean; options: ReadonlyArray<readonly [string, string] | string[]>; children?: ReactNode;
}) {
  return <section id="inscription-financement" className={editorial.enrollment}><div className={editorial.wrap} id={registrationAnchor ?? undefined}>
    <p className={editorial.kicker}>{number} — Inscription &amp; financement</p>
    <header className={editorial.intro}><div><h2>{simpleHeading ? title : <><span>{title}</span><span>Nous vous accompagnons de A à Z</span></>}</h2><p>{intro}</p></div>
      <TrainingReferenceAction href={registration.href}>{registration.label}</TrainingReferenceAction></header>
    <AdmissionTimeline steps={steps} firstAction={registration.href === ADMISSIONS_URL ? <AdmissionsLink /> : <EnrollmentContact requestHref={requestHref} />} />
    <article id={fundingAnchor} className={editorial.funding}><div><p className={editorial.kicker}>Votre financement</p><h3>{fundingTitle}</h3></div>
      <div className={editorial.identity}>{fundingNote}</div>
      <div className={editorial.fundingActions}><TrainingReferenceAction href={funding.href}>{funding.label}</TrainingReferenceAction>
        {showFundingSimulator && <TrainingReferenceAction outline href={fundingSimulatorHref}>Ouvrir le simulateur →</TrainingReferenceAction>}</div></article>
    <TrainingFundingOptions options={options} heading={optionsHeading} textOnly={textOnlyOptions} />
    {children}
  </div></section>;
}
