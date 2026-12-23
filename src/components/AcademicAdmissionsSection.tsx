import { bookingTrial } from '@/lib/rdv/link';
import { CallbackLink } from '@/components/CallbackLink';
import { CourseMotto } from '@/components/FirstStep';
import type { ReactNode } from 'react';
import { homeEditorialArtwork } from '@/data/siteIllustrations';
import { AcademicAdmissionSteps, Apply, Disclosure } from './AcademicCourseLayout';
import { BtsAdmissionChoices, candidatureHeadingId, type AdmissionChoicesProps } from './BtsAdmissionChoices';
import { AdmissionsLink } from './EnrollmentContact';
import styles from './BtsMosExperience.module.css';

type Props = AdmissionChoicesProps & {
  steps: readonly (readonly string[])[];
  conditions: ReactNode;
  preparation: ReactNode;
  contact: ReactNode;
};

export function AcademicAdmissionsSection({ steps, conditions, preparation, contact, ...choices }: Props) {
  const academic = choices.audience && choices.audience !== 'bts';
  return <section id="admission" aria-labelledby={candidatureHeadingId(choices.audience)} className={`${styles.section} ${styles.admission}`}>
    <div id={academic ? 'inscription-financement' : undefined} className={styles.container}>
      <BtsAdmissionChoices {...choices} />
      <AcademicAdmissionSteps steps={steps} timelineArtwork={homeEditorialArtwork.campus}
        firstAction={<AdmissionsLink href={choices.applicationUrl}>{choices.schoolCard?.label ?? 'Candidater'}</AdmissionsLink>} />
      <Disclosure title="Les conditions d’admission et d’alternance">{conditions}</Disclosure>
      {preparation}
      {contact}
      <CourseMotto />
    </div>
  </section>;
}

export function AcademicAdmissionMobileActions({ phone, adviserLabel, applicationUrl, actionLabel = 'Je candidate' }: {
  phone: string; adviserLabel: string; applicationUrl: string; actionLabel?: string;
}) {
  return <div data-fixed-actions="course" className={styles.mobileActions}>
    {bookingTrial ? <CallbackLink>RDV avec Aurélie</CallbackLink> : <a href={phone} aria-label={adviserLabel}>Appeler Aurélie</a>}
    <Apply href={applicationUrl}>{actionLabel}</Apply>
  </div>;
}
