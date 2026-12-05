import Image from 'next/image';
import Link from 'next/link';
import { CourseBrochureCard } from '@/components/CourseBrochureCard';
import { FaqDirectoryLink } from '@/components/FaqDirectoryLink';
import { TrainingReferenceCampus, TrainingReferenceHero, TrainingReferencePage, TrainingReferenceSection } from '@/components/TrainingReferenceLayout';
import { ssiapArtwork, ssiapLeadershipArtwork } from '@/data/manualIllustrations';
import { ssiapOfficialReference } from '@/data/ssiap-catalogue';
import { createPageMetadata, serializeJsonLd } from '@/lib/seo';
import styles from './catalogue.module.css';

export const metadata = createPageMetadata('/formations-securite/ssiap');

const courses = [
  { label: 'SSIAP 1', role: 'Agent de sécurité incendie', profile: 'Je débute', duration: '67 heures', capacity: '12', image: ssiapArtwork.ronde,
    description: 'Effectuez les rondes de prévention, exploitez le poste de sécurité et accueillez les secours.', href: '/formations-securite/ssiap-1' },
  { label: 'SSIAP 2', role: 'Chef d’équipe de sécurité incendie', profile: 'Je veux encadrer', duration: '70 heures', capacity: '12', image: ssiapLeadershipArtwork['ssiap-2'],
    description: 'Encadrez les agents SSIAP 1, formez votre équipe et dirigez le poste de sécurité en cas d’alerte.', href: '/formations-securite/ssiap-2' },
  { label: 'SSIAP 3', role: 'Chef de service de sécurité incendie', profile: 'Je veux diriger', duration: '216 heures', capacity: '10', image: ssiapLeadershipArtwork['ssiap-3'],
    description: 'Conseillez le chef d’établissement, organisez le service incendie et suivez les travaux et le budget.', href: '/formations-securite/ssiap-3' },
];
const maintenance = { label: 'Recyclages et remises à niveau', href: '/formations-securite/recyclage-remise-a-niveau-ssiap' };
const pathways = [...courses, maintenance];

export default function SsiapCataloguePage() {
  return <main><TrainingReferencePage theme="red">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd({
      '@context': 'https://schema.org', '@type': 'ItemList', name: 'Formations SSIAP Intégrale Academy',
      itemListElement: pathways.map((course, index) => ({ '@type': 'ListItem', position: index + 1, name: course.label, url: course.href })),
    }) }} />
    <nav className={styles.breadcrumb} aria-label="Fil d’Ariane"><div><Link href="/">Accueil</Link><span aria-hidden="true">/</span><Link href="/formations-securite">Formations sécurité</Link><span aria-hidden="true">/</span><strong>SSIAP</strong></div></nav>
    <TrainingReferenceHero id="catalogue-ssiap" badge="École de la Côte d’Azur" heading="Les formations SSIAP" accent="en sécurité incendie"
      tagline="Agent, chef d’équipe ou chef de service"
      description={<p>Choisissez le diplôme qui correspond au poste que vous visez. Déjà titulaire d’un SSIAP ? Retrouvez le recyclage ou la remise à niveau adapté à votre situation.</p>}
      illustration={ssiapArtwork.secours} caption="Accueillir les secours" title="Centre agréé SSIAP n°8323 · Puget-sur-Argens"
      primaryAction={{ href: '#parcours', label: 'Choisir ma formation ↓' }}
      secondaryAction={{ href: '#maintien', label: 'Renouveler mon SSIAP' }}>{null}</TrainingReferenceHero>

    <TrainingReferenceSection id="parcours" eyebrow="Formations initiales" title={<>Quel SSIAP pour <em>votre métier ?</em></>}
      intro="Comparez les trois fonctions, puis consultez les prérequis, le programme et les dates du niveau qui vous intéresse.">
      <div className={styles.levels}>{courses.map(course => <article key={course.href} className={styles.card}>
        <div className={styles.scene}><Image {...course.image} fill sizes="(max-width: 720px) 92vw, (max-width: 1000px) 44vw, 390px" /></div>
        <div className={styles.body}>
          <p className={styles.profile}>{course.profile}</p><h3>{course.label}<span>{course.role}</span></h3>
          <p className={styles.description}>{course.description}</p>
          <p className={styles.facts}><strong>{course.duration}</strong><span>{course.capacity} stagiaires maximum</span></p>
          <Link className={styles.link} href={course.href}>Découvrir le {course.label}<span aria-hidden="true">→</span></Link>
        </div>
      </article>)}</div>
      <article id="maintien" className={styles.maintenance}>
        <div className={styles.maintenancePhoto}><Image src="/images/ssiap-1/manuel/recyclage.webp" alt="Un formateur encadre un exercice d’extinction." fill sizes="(max-width: 640px) 94vw, 230px" /></div>
        <div><p className={styles.profile}>J’ai déjà mon diplôme</p><h3>Recyclage ou remise à niveau</h3><p>Maintenez ou retrouvez votre qualification SSIAP 1, 2 ou 3. Comptez 14 à 35 heures selon votre situation, en groupe de 12 maximum.</p></div>
        <Link className={styles.lightLink} href={maintenance.href}>Choisir mon parcours <span aria-hidden="true">→</span></Link>
      </article>
    </TrainingReferenceSection>
    <TrainingReferenceSection id="programme" eyebrow="Les programmes" title={<>Le référentiel <em>SSIAP</em></>} tone="paper"
      intro={<>Les conditions d’accès, les enseignements et les épreuves sont définis par l’arrêté du 2 mai 2005 modifié. <a className={styles.inlineLink} href={ssiapOfficialReference} target="_blank" rel="noopener noreferrer">Lire le texte sur Légifrance ↗</a></>}>
      <div className={styles.programs}>{pathways.map(course => <Link key={course.href} href={course.href + '#programme'}>Programme · {course.label}<span aria-hidden="true">↗</span></Link>)}</div>
    </TrainingReferenceSection>
    <CourseBrochureCard course="ssiap" />
    <TrainingReferenceCampus compact />
    <FaqDirectoryLink embedded theme="red" />
    <TrainingReferenceSection id="orientation" eyebrow="Votre inscription" title={<>Un doute sur <em>votre parcours ?</em></>} tone="dark"
      intro="Votre diplôme, votre expérience et la date de votre dernière formation permettent à l’équipe de déterminer le parcours adapté.">
      <div className={styles.contact}><a className={styles.lightLink} href="tel:0422470768">Appeler le 04 22 47 07 68</a><Link href="/contact?formation=ssiap&objet=rendez-vous">Réserver un rendez-vous ↗</Link><Link href="/contact?formation=ssiap&objet=orientation">Faire vérifier mes prérequis ↗</Link><Link href="/contact?formation=ssiap">Contacter l’école ↗</Link></div>
    </TrainingReferenceSection>
  </TrainingReferencePage></main>;
}
