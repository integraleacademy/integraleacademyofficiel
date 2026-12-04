import type { Metadata } from 'next';
import Image from 'next/image';
import { TrainingAdmission, TrainingExamExperience } from '@/components/ApsExperienceSections';
import experience from '@/components/ApsExperience.module.css';
import { CourseBrochureCard } from '@/components/CourseBrochureCard';
import { FaqDirectoryLink } from '@/components/FaqDirectoryLink';
import { GoogleReviewsSection } from '@/components/GoogleReviewsSection';
import { LocalCourseFilm } from '@/components/LocalCourseFilm';
import { ManualArtwork } from '@/components/ManualArtwork';
import { OrientationAssistant } from '@/components/OrientationAssistant';
import { courseReviewCopy } from '@/components/TrainingCourseTestimonials';
import { TrainingProgramExplorer } from '@/components/TrainingProgramExplorer';
import {
  TrainingReferenceCampus, TrainingReferenceContact, TrainingReferenceHero,
  TrainingReferencePage, TrainingReferenceSection as Section,
} from '@/components/TrainingReferenceLayout';
import { TrainingSectionNavigation } from '@/components/TrainingSectionNavigation';
import { VtcAutonomousEnrollmentBanner } from '@/components/VtcAutonomousEnrollmentBanner';
import { courseJourneys } from '@/data/courseJourneys';
import { vtcArtwork } from '@/data/manualIllustrations';
import { vtcAppointmentHref, vtcCourse, vtcFormation } from '@/data/vtc';
import { listPublicGoogleReviews } from '@/lib/google-reviews-data';
import { loadPlanningSessions } from '@/lib/planning-sessions';
import { formatSessionDate } from '@/lib/public-sessions';
import { createPageMetadata } from '@/lib/seo';
import { getSessionSeatAvailability } from '@/lib/session-seat-availability';
import { formatTrainingPrice } from '@/lib/training-price';
import { VtcElearningPreview } from './VtcElearningPreview';
import { VtcExamCalendar } from './VtcExamCalendar';
import { VtcFareWorkshop } from './VtcFareWorkshop';
import { VtcLessonSample } from './VtcLessonSample';
import { vtcProgram } from './programme';
import styles from './vtc.module.css';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = createPageMetadata('/vtc');

const contactHref = (subject: string) => '/contact?formation=vtc&objet=' + encodeURIComponent(subject);
const appointmentAction = { href: vtcAppointmentHref, label: 'Réserver un appel avec Cassandre' };
const practiceBooking = 'https://admissions.integraleconnect.com/vtc';
const detailedProgram = 'https://www.canva.com/design/DAFhLhaNPtg/JTpC91OFj5kP1K96Zq7LGQ/view?utm_campaign=designshare&utm_content=DAFhLhaNPtg&utm_medium=link&utm_source=editor';
const cmaCalendar = 'https://www.cmar-paca.fr/galerie/1/0a500ccd55a994cd8ef5b03c77af67b9.pdf';

const navigationItems = [
  { label: 'Dates et CPF', href: '#dates-tarifs' },
  { label: 'En pratique', href: '#metier' },
  { label: 'Programme', href: '#programme' },
  { label: 'Admission', href: '#admission' },
  { label: 'Examen', href: '#examen' },
  { label: 'FAQ', href: '#faq-vtc' },
] as const;

const missions = [
  {
    title: 'Préparer la course',
    description: 'Confirmez la réservation, vérifiez le véhicule et prévoyez un itinéraire adapté au client.',
    illustration: vtcArtwork.communication,
  },
  {
    title: 'Accueillir et conduire',
    description: 'Prenez en charge le passager et ses bagages, puis adaptez votre conduite à la circulation et à son confort.',
    illustration: vtcArtwork.conduite,
  },
  {
    title: 'Établir le devis et la facture',
    description: 'Calculez le prix du trajet, présentez le devis et établissez la facture. Travaillez aussi le suivi de votre clientèle.',
    illustration: vtcArtwork.gestion,
  },
];

const prerequisites = [
  ['Permis B', 'Être titulaire du permis B et avoir dépassé la période probatoire.'],
  ['Aptitude médicale', 'Être reconnu médicalement apte à la conduite professionnelle.'],
  ['Carte professionnelle T3P', 'Ne pas avoir subi de retrait définitif d’une carte professionnelle T3P durant les dix dernières années.'],
  ['Accès à l’examen', 'Ne pas avoir été exclu pour fraude d’un examen T3P durant les cinq dernières années.'],
] as const;

export default async function VtcPage() {
  const [planning, publishedReviews] = await Promise.all([loadPlanningSessions(), listPublicGoogleReviews()]);
  const reviews = publishedReviews.filter(review => review.categories.includes('VTC') && review.excerpt.trim());
  const sessions = planning
    .filter(session => session.scheduleKind === 'vtc-exam' && session.vtcDates)
    .sort((a, b) => {
      const first = a.vtcDates?.theory;
      const second = b.vtcDates?.theory;
      if (!first || !second) return Number(Boolean(second)) - Number(Boolean(first));
      return +new Date(first) - +new Date(second);
    });
  const dates = sessions.map(session => ({
    ...session.vtcDates!,
    sessionId: session.id,
    full: getSessionSeatAvailability(session).tone === 'full',
  }));
  const next = dates.find(date => !date.full) ?? dates[0];
  const nextSession = sessions.find(session => session.id === next?.sessionId);
  const price = formatTrainingPrice(nextSession, vtcCourse.priceLabel);
  const dateAction = dates.length
    ? { href: '#dates-tarifs', label: 'Choisir ma date' }
    : { href: contactHref('Recevoir les prochaines dates VTC'), label: 'Demander les prochaines dates' };

  return <TrainingReferencePage theme="violet" className={styles.page}>
    <TrainingReferenceHero id="chauffeur-vtc" badge="Formation VTC · Côte d’Azur"
      heading="Devenez chauffeur VTC" accent="sur la Côte d’Azur" title="Chauffeur VTC" caption="Préparer un itinéraire"
      tagline={price + ' tout inclus'} illustration={vtcArtwork.accueil}
      description={<>
        <p id="formule">La formule comprend la théorie en ligne, la conduite avec un formateur, <strong>les frais d’examen et le prêt du véhicule le jour de l’épreuve pratique.</strong></p>
        <p className={styles.nextExam}>
          <strong>{next?.theory ? 'Examen théorique le ' + formatSessionDate(next.theory) : 'Prochain examen à confirmer'}</strong>
          {next?.full ? <span>Session complète · liste d’attente</span> : next?.deadline && <span>Inscription avant le {formatSessionDate(next.deadline)} à 12 h.</span>}
        </p>
      </>}
      primaryAction={dateAction} secondaryAction={appointmentAction}
      highlights={['Centre agréé', 'Qualiopi', 'CPF selon éligibilité']}>{null}</TrainingReferenceHero>
    <TrainingSectionNavigation mark="VTC" title="Chauffeur VTC" items={navigationItems}
      registrationHref={dateAction.href} registrationLabel={dateAction.label} theme="violet" />
    <LocalCourseFilm film="vtc" label="VTC" title="Devenir chauffeur VTC" duration="30 s" assetVersion={1} transcriptId="vtc-film-transcript">
      Devenez chauffeur VTC avec Intégrale Academy, centre de formation agréé à Puget-sur-Argens.
      La formule à 1 500 € tout inclus comprend la formation théorique en ligne, la formation pratique avec un formateur,
      les frais d’examen et le prêt du véhicule le jour de l’examen pratique. Vous pouvez mobiliser votre CPF selon vos droits disponibles.
      Pour vous inscrire, contactez-nous vite au 04 22 47 07 68.
    </LocalCourseFilm>

    <Section id="dates-tarifs" eyebrow="Inscription" title="Dates d’examen et financement"
      intro="La théorie en ligne commence dès la validation de votre inscription. Choisissez la date à laquelle vous souhaitez passer l’examen théorique.">
      <div className={styles.bookingGrid}>
        <div>
          <VtcExamCalendar dates={dates} />
          <p className={styles.calendarNote}>{vtcCourse.examNotice} <a href={cmaCalendar}>Calendrier officiel CMA PACA (PDF)</a></p>
        </div>
        <VtcAutonomousEnrollmentBanner price={price} />
      </div>
      <p className={styles.practiceOnly}><strong>Vous avez déjà réussi la théorie ?</strong> <a href={practiceBooking}>Réserver le véhicule seul (150 €) ou la préparation pratique avec véhicule (600 €).</a></p>
    </Section>

    <div id="parcours-vtc">
      <Section id="metier" eyebrow="Le métier en pratique" title="Une course avec votre formateur"
        intro="Vous vous entraînez pendant 5 h sur un véhicule à double commande, à Nice, Cannes, Toulon ou Fréjus. L’équipe confirme avec vous le lieu et le créneau." tone="paper">
        <div id="pratique" className={styles.practiceCards}>
          {missions.map(mission => <article key={mission.title}>
            <ManualArtwork illustration={mission.illustration} natural sizes="(max-width: 720px) 90vw, 360px" />
            <div><h3>{mission.title}</h3><p>{mission.description}</p></div>
          </article>)}
        </div>
        <div id="debouches" className={styles.outcomes}>
          <p id="parcours"><strong>{vtcFormation.outcomes[0]}</strong> {courseJourneys.vtc.outcome.note}</p>
          <a href="#admission">Vérifier mes prérequis</a>
        </div>
      </Section>
    </div>

    <Section id="programme" title="Votre programme de formation VTC" tone="cream">
      <div id="formation" className={experience.hybrid}>
        <div className={experience.remoteCopy}>
          <h3>100 h de théorie en ligne</h3>
          <p>Étudiez à votre rythme, 24 h/24, dans votre espace stagiaire. Vos identifiants vous sont envoyés par e-mail dès que votre inscription est finalisée.</p>
          <ul className={styles.checklist}>
            <li>{vtcCourse.onlineModules} modules et {vtcCourse.onlineLessons} cours illustrés avec vidéo</li>
            <li>48 dialogues en anglais pour échanger avec les passagers</li>
            <li>Annales corrigées et examen blanc</li>
          </ul>
        </div>
        <VtcElearningPreview />
      </div>
      <details className={styles.disclosure}>
        <summary>Consulter les 7 matières de l’examen et le programme de conduite</summary>
        <div className={styles.disclosureBody}>
          <TrainingProgramExplorer idPrefix="vtc-programme" menuTitle="Les unités du programme" tabListLabel="Programme chauffeur VTC" units={vtcProgram}
            hours={String(vtcCourse.durationHours)} overview="Parcours complet" subtitle="Théorie et pratique" illustration={vtcArtwork.apprentissage}
            facts={[[ 'Théorie en ligne', '100 h' ], [ 'Modules en ligne', String(vtcCourse.onlineModules) ], [ 'Conduite avec un formateur', '5 h' ]]}
            nextLabel="Rubrique suivante" restartLabel="Revenir au début du programme" />
          <a className={styles.textLink} href={detailedProgram} target="_blank" rel="noopener noreferrer">Ouvrir le programme détaillé</a>
          <a className={styles.textLink} href={contactHref('Recevoir le détail du parcours VTC')}>Recevoir le programme</a>
        </div>
      </details>
      <details className={styles.disclosure}>
        <summary>Essayer le quiz de l’examen blanc</summary>
        <VtcLessonSample />
      </details>
      <details className={styles.disclosure}>
        <summary>Simuler le prix d’une course</summary>
        <VtcFareWorkshop />
      </details>

      <figure id="pack-integrale" className={styles.pack}>
        <div className={styles.packVisual} role="img" aria-label="Le manuel VTC, le carnet, le stylo et l’écocup Intégrale Academy">
          <Image src="/images/welcome-pack/pack-vtc-panoramique-sans-ecocup.webp" alt=""
            width={2172} height={724} sizes="(max-width: 700px) 60vw, 345px" />
          <Image src="/images/welcome-pack/ecocup-dore.webp" alt=""
            width={1536} height={1024} sizes="(max-width: 700px) 30vw, 173px" />
        </div>
        <figcaption><h3>Votre pack Intégrale Academy</h3>
          <p>Le manuel VTC est envoyé par courrier. Le pack comprend également le carnet de notes, le stylo et l’écocup de l’école.</p>
        </figcaption>
      </figure>
    </Section>

    <Section id="admission" title="Les conditions d’admission" tone="stone">
      <TrainingAdmission course="vtc" action={contactHref('Vérifier mes prérequis VTC')} actionLabel="Faire vérifier mon dossier"
        lead={<h3>Préparer votre dossier<br /><em>avec Cassandre</em></h3>}
        note="Nous vérifions avec vous les pièces à fournir avant l’inscription à l’examen."
        steps={<>Vérification des prérequis <span>→</span> Constitution du dossier <span>→</span> Inscription</>}
        points={prerequisites.map(([title, text]) => ({ title, content: <p>{text}</p> }))}
        afterPoints={<OrientationAssistant initialFormationKey="vtc" hideInfoAction variant="modalTrigger" triggerAppearance="button" />} />
      <details className={styles.disclosure}>
        <summary>Agrément, certification et déclaration d’activité</summary>
        <div id="reperes-officiels" className={styles.disclosureBody}>
          <h3 id="vtc-references-title" className={styles.referenceTitle}>Les repères officiels de la formation VTC</h3>
          <dl className={styles.accreditations}>
            <div><dt>Certification</dt><dd>Examen d’accès à la profession de conducteur de voiture de transport avec chauffeur (VTC). RS 5637, enregistré jusqu’au 31/12/2026.</dd></div>
            <div><dt>Agrément préfectoral</dt><dd>VTC-26-001, délivré le 02/12/2025.</dd></div>
            <div><dt>Qualité</dt><dd>Qualiopi n°03169. Processus de formation certifié.</dd></div>
            <div><dt>Déclaration d’activité</dt><dd>NDA 93830600283 · Intégrale Sécurité Formations.</dd></div>
          </dl>
          <a className={styles.textLink} href="https://www.francecompetences.fr/recherche/rs/5637/" target="_blank" rel="noopener noreferrer">Consulter la fiche France compétences</a>
        </div>
      </details>
    </Section>

    <Section id="examen" eyebrow="Examen VTC" title="Deux épreuves. Une préparation complète"
        intro="L’examen est organisé par la Chambre de métiers et de l’artisanat. Nous vous préparons aux connaissances attendues comme aux conditions réelles de l’épreuve pratique." tone="dark">
        <TrainingExamExperience metric="2" label="L’examen VTC expliqué simplement" description="Admissibilité puis admission"
          theory={<><p className={experience.kicker}>Admissibilité · L’examen théorique</p><h3>7 épreuves<span>Environ 3 h 50</span></h3>
            <ul><li>5 matières communes Taxi/VTC</li><li>2 matières spécifiques au VTC</li><li>Questions sous forme de QCM et de QRC</li><li>Moyenne pondérée minimale : 10/20</li><li>Certaines notes sont éliminatoires</li></ul></>}
          practice={<><Image src="/images/planning-metiers/vtc.webp" alt="Un chauffeur accueille une passagère à son véhicule" width={960} height={640} sizes="(max-width: 800px) 92vw, 740px" />
            <div><p className={experience.kicker}>Admission</p><h3>La mise en situation pratique</h3><p>Conduite en circulation · 20 min minimum</p>
              <ul className={styles.examSkills}><li>Sécurité et souplesse de conduite</li><li>Accueil et relation client</li><li>Construction et adaptation du parcours</li><li>Devis, facturation et encaissement</li><li>Note minimale pour réussir : 12/20</li></ul></div></>}
          validation={<><div><p className={experience.kicker}>3 tentatives pratiques</p><p>possibles dans l’année suivant l’admissibilité</p></div><strong>12/20<small>Note minimale en pratique</small></strong></>} />
    </Section>

    <TrainingReferenceCampus editorialId="ecole-vtc" title="Apprenez là où vous allez conduire"
      description="Les gares, les hôtels et les aéroports de la Côte d’Azur sont autant de situations que vous retrouverez dans votre activité."
      groupLabel="Pratique sur la Côte d’Azur" groupSize="Nice · Cannes · Fréjus · Toulon" />
    <CourseBrochureCard course="vtc" />

    <div id="avis-vtc"><GoogleReviewsSection reviews={reviews} copy={courseReviewCopy} /></div>
    <FaqDirectoryLink id="faq-vtc" embedded compact theme="violet" />
    <TrainingReferenceContact schoolStyle
      title="Rendez-vous téléphonique avec votre conseillère"
      description="Cassandre MENARD, Responsable commerciale, vérifie votre éligibilité, vous explique le calendrier et vous aide à choisir le financement adapté."
      href={vtcAppointmentHref} appointmentLabel={appointmentAction.label} />
  </TrainingReferencePage>;
}
