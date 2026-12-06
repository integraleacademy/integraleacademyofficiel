import type { ReactNode } from 'react';
import { homeEditorialArtwork } from '@/data/siteIllustrations';
import { AcademicAdmissionSteps, Apply, Disclosure } from './AcademicCourseLayout';
import { BtsAdmissionChoices, type AdmissionChoicesProps } from './BtsAdmissionChoices';
import { AdmissionsLink } from './EnrollmentContact';
import styles from './BtsMosExperience.module.css';

type Props = AdmissionChoicesProps & {
  steps: readonly (readonly string[])[];
  conditions: ReactNode;
  preparation: ReactNode;
  contact: ReactNode;
};

export function AcademicAdmissionsSection({ steps, conditions, preparation, contact, ...choices }: Props) {
  const title = choices.audience === 'title';
  return <section id="admission" aria-labelledby={title ? 'titre-candidature-tp' : 'titre-candidature-bts'} className={`${styles.section} ${styles.admission}`}>
    <div id={title ? 'inscription-financement' : undefined} className={styles.container}>
      <BtsAdmissionChoices {...choices} />
      <AcademicAdmissionSteps steps={steps} timelineArtwork={homeEditorialArtwork.campus}
        firstAction={<AdmissionsLink href={choices.applicationUrl}>Candidater</AdmissionsLink>} />
      <Disclosure title="Les conditions d’admission et d’alternance">{conditions}</Disclosure>
      {preparation}
      {contact}
    </div>
  </section>;
}

export function AcademicAdmissionMobileActions({ phone, adviserLabel, applicationUrl }: {
  phone: string; adviserLabel: string; applicationUrl: string;
}) {
  return <div data-fixed-actions="course" className={styles.mobileActions}>
    <a href={phone} aria-label={adviserLabel}>Appeler Aurélie</a>
    <Apply href={applicationUrl}>Je candidate</Apply>
  </div>;
}
