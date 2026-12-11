import Image from 'next/image';
import type { ReactNode } from 'react';
import { AcademicProgramCards } from './AcademicProgramCards';
import type { ProfessionalCurriculum } from '@/data/professional-title-curricula';
import type { ManualIllustration } from '@/data/manualIllustrations';
import { titleAdmissionsEmail } from '@/data/admissions';
import { AcademicExamDetails } from './AcademicExamDetails';
import { TrainingEditorialSection } from './TrainingEditorialSection';
import styles from './ProfessionalTitleSections.module.css';

type Props = { curriculum: ProfessionalCurriculum; rncp: string };
const registry = (rncp: string) => `https://www.francecompetences.fr/recherche/rncp/${rncp}/`;

export function ProfessionalTitleProgram({ curriculum, rncp, slug, illustrations }: Props & { slug: string; illustrations: readonly ManualIllustration[] }) {
  return <AcademicProgramCards heading={curriculum.heading} navLabel={`Accéder aux ${curriculum.units.length} blocs du programme`} outline={`Les ${curriculum.units.length} certificats de compétences professionnelles`}
    units={curriculum.units.map((unit, index) => ({ ...unit, id: `programme-ccp-${index + 1}`, outcome: unit.assessment, illustration: illustrations[index] }))}
    outcomeLabel="Ce que le jury évalue" resources={<>
      <a href="#examen">Voir le détail des épreuves ↓</a>
      <a href={`/api/programmes/titres-professionnels/${slug}`}>Télécharger la fiche programme (PDF)</a>
      <a href={registry(rncp)} target="_blank" rel="noopener noreferrer">Fiche officielle RNCP {rncp} ↗</a>
    </>} />;
}

export function ProfessionalTitleExam({ curriculum, rncp, image }: Props & { image: ManualIllustration }) {
  return <AcademicExamDetails eyebrow="Examen du titre professionnel" heading={<>Comment se déroule <em>l’examen ?</em></>}
    intro="Voici les épreuves que vous passez pour obtenir le titre complet, avec le temps prévu et le travail à réaliser."
    image={image} label="Durée totale des épreuves" metric={curriculum.duration}
    items={curriculum.exam.map(([title, detail, text]) => ({ title, detail, text }))}
    validation={<>Le jury tient compte des épreuves et de votre dossier professionnel. Il peut valider le titre complet ou un certificat de compétences professionnelles. <a href={registry(rncp)} target="_blank" rel="noopener noreferrer">Consulter le référentiel ↗</a></>} />;
}

export function PlannedTitleDelivery({ curriculum, delivery }: {
  curriculum: ProfessionalCurriculum; delivery: NonNullable<ProfessionalCurriculum['plannedDelivery']>;
}) {
  return <TrainingEditorialSection id="dates-tarifs" eyebrow="Modalités prévisionnelles" title={<>Formation continue <em>ou apprentissage</em></>} intro={delivery.format} tone="paper">
    <div className={styles.alternance}>
      <h3>Comment se préparer au métier ?</h3>
      <dl>
        <div><dt>Au centre de formation et à distance</dt><dd>{curriculum.tools}</dd></div>
        <div><dt>En entreprise</dt><dd>{curriculum.company}</dd></div>
      </dl>
      <h4>Calendrier et financement</h4>
      <p>{delivery.calendar}</p>
      <a href="#admission">Échanger avec les admissions →</a>
    </div>
  </TrainingEditorialSection>;
}

export function ProfessionalTitleAlternance({ curriculum, name, security }: { curriculum: ProfessionalCurriculum; name: string; security: boolean }) {
  return <AcademicAlternanceDetails atSchool={<>{curriculum.tools}{security && <figure className={styles.campusPhoto}><Image src="/images/aps/experience/pc-centre.webp" alt="Écrans et équipements du poste central de sécurité à Puget-sur-Argens" width={720} height={480} sizes="(max-width: 720px) 85vw, 450px" /><figcaption>Le poste central de sécurité du centre de formation de Puget-sur-Argens</figcaption></figure>}</>} inCompany={curriculum.company}
    calendar="La rentrée est prévue à partir de septembre 2027. La durée du parcours, le nombre d’heures au centre de formation et le rythme des semaines en entreprise seront communiqués avant votre engagement."
    contact={titleAdmissionsEmail(`Calendrier de l’alternance – ${name}`)} />;
}

export function AcademicAlternanceDetails({ atSchool, inCompany, calendar, contact }: {
  atSchool: ReactNode; inCompany: string; calendar: string; contact: string;
}) {
  return <div className={styles.alternance}>
    <h3>Votre alternance au quotidien</h3>
    <dl><div><dt>Au centre de formation</dt><dd>{atSchool}</dd></div>
      <div><dt>En entreprise</dt><dd>{inCompany}</dd></div></dl>
    <h4>Calendrier de la promotion</h4><p>{calendar}</p>
    <a href={contact}>Demander le calendrier aux admissions →</a>
  </div>;
}
