import Image from 'next/image';
import type { ProfessionalCurriculum } from '@/data/professional-title-curricula';
import type { ManualIllustration } from '@/data/manualIllustrations';
import { titleAdmissionsEmail } from '@/data/admissions';
import { TrainingEditorialSection as Section } from './TrainingEditorialSection';
import styles from './ProfessionalTitleSections.module.css';

type Props = { curriculum: ProfessionalCurriculum; rncp: string };
const registry = (rncp: string) => `https://www.francecompetences.fr/recherche/rncp/${rncp}/`;

export function ProfessionalTitleProgram({ curriculum, rncp, slug, illustrations }: Props & { slug: string; illustrations: readonly ManualIllustration[] }) {
  const contents = <nav aria-label="Accéder aux deux blocs du programme">
    <p className={styles.jumpHeading}>Les deux certificats de compétences professionnelles</p>
    <div className={styles.jumpLinks}>{curriculum.units.map((unit, index) => <a href={`#programme-ccp-${index + 1}`} key={unit.number} aria-label={`${unit.number} · ${unit.title}`}><b>{unit.number}</b> {unit.shortTitle}</a>)}</div>
  </nav>;
  return <Section id="programme" eyebrow="Programme de formation" title={curriculum.heading} intro={contents} className={styles.programSection} tone="paper">
    <div className={styles.units}>{curriculum.units.map((unit, index) => <article id={`programme-ccp-${index + 1}`} className={styles.unit} key={unit.number}>
      <header><span className={styles.marker}>{unit.number}</span><h3>{unit.title}</h3></header>
      <ul className={styles.skills}>{unit.items.map(item => <li key={item}>{item}</li>)}</ul>
      <div className={styles.workshop}><div><h4>En pratique</h4><p>{unit.exercise}</p></div>
        <Image src={illustrations[index].src} alt={illustrations[index].alt} width={460} height={260} sizes="(max-width: 430px) 80vw, 155px" />
      </div>
      <div className={styles.expectation}><h4>Ce que le jury évalue</h4><p>{unit.assessment}</p></div>
    </article>)}</div>
    <div className={styles.resources}>
      <a href="#examen">Voir le détail des épreuves ↓</a>
      <a href={`/api/programmes/titres-professionnels/${slug}`}>Télécharger la fiche programme (PDF)</a>
      <a href={registry(rncp)} target="_blank" rel="noopener noreferrer">Fiche officielle RNCP {rncp} ↗</a>
    </div>
  </Section>;
}

export function ProfessionalTitleExam({ curriculum, rncp, image }: Props & { image: ManualIllustration }) {
  return <Section id="examen" eyebrow="Examen du titre professionnel" title={<>Comment se déroule <em>l’examen ?</em></>}
    intro="Voici les épreuves que vous passez pour obtenir le titre complet, avec le temps prévu et le travail à réaliser." tone="dark">
    <div className={styles.examLayout}>
      <div className={styles.examIntro}>
        <Image src={image.src} alt={image.alt} width={700} height={467} sizes="(max-width: 720px) 90vw, 360px" />
        <p>Durée totale des épreuves<strong>{curriculum.duration}</strong></p>
      </div>
      <ol className={styles.examList}>{curriculum.exam.map(([label, duration, task]) => <li key={label}>
        <div><h3>{label}</h3><span>{duration}</span></div><p>{task}</p>
      </li>)}</ol>
    </div>
    <p className={styles.validation}>Le jury tient compte des épreuves et de votre dossier professionnel. Il peut valider le titre complet ou un certificat de compétences professionnelles. <a href={registry(rncp)} target="_blank" rel="noopener noreferrer">Consulter le référentiel ↗</a></p>
  </Section>;
}

export function ProfessionalTitleAlternance({ curriculum, name, security }: { curriculum: ProfessionalCurriculum; name: string; security: boolean }) {
  return <div className={styles.alternance}>
    <h3>Votre alternance au quotidien</h3>
    <dl><div><dt>Au centre de formation</dt><dd>{curriculum.tools}{security && <figure className={styles.campusPhoto}><Image src="/images/aps/experience/pc-centre.webp" alt="Écrans et équipements du poste central de sécurité à Puget-sur-Argens" width={720} height={480} sizes="(max-width: 720px) 85vw, 450px" /><figcaption>Le poste central de sécurité du centre de formation de Puget-sur-Argens</figcaption></figure>}</dd></div>
    <div><dt>En entreprise</dt><dd>{curriculum.company}</dd></div></dl>
    <h4>Calendrier de la promotion</h4>
    <p>La rentrée est prévue à partir de septembre 2027. La durée du parcours, le nombre d’heures au centre de formation et le rythme des semaines en entreprise seront communiqués avant votre engagement.</p>
    <a href={titleAdmissionsEmail(`Calendrier de l’alternance – ${name}`)}>Demander le calendrier aux admissions →</a>
  </div>;
}
