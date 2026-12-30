import Link from 'next/link';
import type { ReactNode } from 'react';
import { ADMISSIONS_URL } from '@/data/admissions';
import type { BtsExpandedCourse } from '@/data/btsExpanded';
import { PlanningIcon } from './PlanningIcon';
import { BtsMosApsSessions } from './BtsMosApsSessions';
import styles from './BtsMosExperience.module.css';

const applicationSteps = [
  ['Choisir ses interlocuteurs', 'Repérez les employeurs proches de chez vous et les missions qui correspondent à votre projet.'],
  ['Présenter son projet', 'Envoyez votre CV en précisant le diplôme visé, votre disponibilité et le rythme des cours.'],
  ['Préparer le contrat', 'Lorsqu’une entreprise souhaite vous accueillir, transmettez ses coordonnées à l’équipe admissions.'],
] as const;

export function BtsPreparationPanel({ course, id, isMos, schoolDays, contactHref }: {
  course: BtsExpandedCourse; id: string; isMos: boolean; schoolDays: number; contactHref: string;
}) {
  const titleId = isMos ? 'cnaps-title' : `${id}-titre`;
  const steps = isMos ? (course.specificPanel?.items ?? []).map(item => {
    const [title, ...body] = item.split(' : ');
    const description = body.join(' : ');
    return [title, description.charAt(0).toUpperCase() + description.slice(1)];
  }) : applicationSteps;
  const copy = isMos ? {
    heading: <>La carte professionnelle.<br /><span>Une étape à préparer ensemble</span></>,
    cardLabel: "Sécurité privée",
    cardTitle: <>Carte<br />professionnelle</>,
    cardDescription: <>Surveillance humaine<br />&amp; gardiennage</>,
    caption: "Votre accès aux missions de sécurité privée",
    firstLabel: "Bac pro « Métiers de la sécurité »",
    firstTitle: <>Votre bac pro ouvre l’accès<br />à la carte professionnelle</>,
    firstBody: <>Une fois votre bac pro « Métiers de la sécurité » obtenu, vous pourrez demander la carte professionnelle « surveillance humaine et gardiennage » au CNAPS, <strong>sans suivre de formation APS supplémentaire.</strong> Notre équipe vous accompagne pour déposer votre demande. La carte vous sera délivrée après validation de votre dossier par le CNAPS.</>,
    secondLabel: "Vous avez déjà votre carte",
    secondTitle: <>Vous êtes dispensé<br />de la formation APS</>,
    secondBody: "Vous êtes dispensé de la formation APS si votre carte professionnelle « surveillance humaine et gardiennage » est en cours de validité. Notre équipe vérifiera avec vous les activités autorisées et sa date d’expiration.",
    thirdLabel: "Vous avez besoin de la formation APS",
    thirdTitle: <>Nous préparons<br />votre parcours APS</>,
    thirdBody: "Si vous n’avez ni carte valide ni diplôme reconnu pour la demander, notre équipe vérifie votre situation et vous oriente vers la formation Agent de prévention et de sécurité (TFP APS). Contactez-nous dès votre candidature pour préparer les démarches et choisir une session.",
    stepsLabel: "Si une formation APS est nécessaire",
    footerLabel: "Tarif spécial futurs étudiants BTS MOS",
    footerTitle: <>950 € <span>pour la formation APS</span></>,
    footerBody: "Ce tarif s’applique aux futurs étudiants du BTS MOS qui ont besoin de la formation APS. Cette formation reste à la charge de l’apprenti, en complément du BTS en alternance.",
  } : {
    heading: <>Votre alternance.<br /><span>Une entreprise à trouver</span></>,
    cardLabel: "Contrat d’apprentissage",
    cardTitle: <>Projet<br />d’alternance</>,
    cardDescription: <>École<br />et entreprise</>,
    caption: "Votre parcours en entreprise",
    firstLabel: "Votre recherche",
    firstTitle: <>Quelles entreprises<br />contacter ?</>,
    firstBody: <>Voici trois exemples d’employeurs pour votre recherche en {course.shortName}. <strong>{course.employers.slice(0, 3).join(' · ')}</strong>.</>,
    secondLabel: "Vous avez un contact",
    secondTitle: <>Définissez ensemble<br />vos missions</>,
    secondBody: "Demandez à votre interlocuteur quelles activités il envisage de vous confier. Vous pourrez en discuter avec l’école pour vérifier leur lien avec votre BTS.",
    thirdLabel: "Vous cherchez un employeur",
    thirdTitle: <>Préparez vos<br />premiers échanges</>,
    thirdBody: "Choisissez quelques entreprises de votre secteur. Préparez un CV et une courte présentation du BTS, de son rythme et des missions qui vous intéressent.",
    stepsLabel: "Pour préparer vos candidatures",
    footerLabel: "Votre calendrier",
    footerTitle: <>{schoolDays} jours <span>à l’école par semaine</span></>,
    footerBody: "Présentez votre rythme à l’employeur dès le premier échange. L’équipe de l’école vous communiquera les dates de votre promotion.",
  };
  return <AcademicPreparationPanel id={id} titleId={titleId} copy={copy} steps={steps} security={isMos}
    sessions={isMos ? <BtsMosApsSessions contactHref={contactHref} /> : undefined}
    intro={isMos ? course.specificPanel?.body : `En ${course.shortName}, l’entreprise vous confie des missions liées au diplôme. Voici comment identifier un employeur et lui présenter votre projet.`}
    stamp={isMos ? 'CNAPS' : course.shortName} contactHref={contactHref} contactLabel="Préparer mes démarches avec Aurélie BAYARD-CHAUSSEZ, Responsable des BTS"
    actionHref={isMos ? '/formations-securite/aps' : '#alternance'} actionLabel={isMos ? 'Découvrir la formation APS' : 'Voir mon rythme d’alternance'}
    note={isMos ? <>L’autorisation préalable permet d’entrer en formation APS ; elle ne permet pas d’exercer une activité de sécurité privée en entreprise. La délivrance de la carte professionnelle reste soumise à l’examen de votre dossier par le CNAPS. <a href="https://www.cnaps.interieur.gouv.fr/Demarches-en-ligne/Vous-etes-un-particulier/Se-former-aux-metiers-de-la-securite-privee/Se-former-aux-metiers-de-la-securite-privee" target="_blank" rel="noopener noreferrer">Consulter les démarches officielles.</a></> : <>Vous pouvez déposer votre dossier pendant votre recherche d’entreprise. <a href={ADMISSIONS_URL}>Accéder au portail des admissions.</a></>} />;
}

type PreparationCopy = {
  heading: ReactNode; cardLabel: string; cardTitle: ReactNode; cardDescription: ReactNode; caption: string;
  firstLabel: string; firstTitle: ReactNode; firstBody: ReactNode;
  secondLabel: string; secondTitle: ReactNode; secondBody: ReactNode;
  thirdLabel: string; thirdTitle: ReactNode; thirdBody: ReactNode;
  stepsLabel: string; footerLabel: string; footerTitle: ReactNode; footerBody: string;
};

type PreparationProps = {
  sessions?: ReactNode;
  id: string; titleId: string; intro: ReactNode; copy: PreparationCopy; steps: readonly (readonly string[])[];
  security: boolean; stamp: string; contactHref: string; contactLabel: string; actionHref: string; actionLabel: string; note: ReactNode;
};

export function AcademicPreparationPanel({ id, titleId, intro, copy, steps, security, stamp, contactHref, contactLabel, actionHref, actionLabel, note, sessions }: PreparationProps) {
  return <section id={id} className={styles.cnapsPanel} aria-labelledby={titleId}>
    <div className={styles.cnapsHeading}>
      <div>
        <p className={styles.eyebrow}>À préparer dès votre candidature</p>
        <h3 id={titleId}>{copy.heading}</h3>
        <p className={styles.cnapsIntro}>{intro}</p>
      </div>
      <div className={styles.cnapsVisual} aria-hidden="true">
        <div className={styles.cnapsCardArt}>
          <div className={styles.cnapsCardTop}><span>{copy.cardLabel}</span>{security ? <svg width="42" height="46" viewBox="0 0 42 46" fill="none"><path d="M21 3 37 9v12c0 10-7 17-16 22C12 38 5 31 5 21V9L21 3Z" stroke="currentColor" strokeWidth="1.8" /><path d="m13 22 5 5 11-12" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg> : <svg width="42" height="46" viewBox="0 0 42 46" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><rect x="3" y="14" width="36" height="25" rx="3"/><path d="M14 14V9h14v5M3 23c9 5 27 5 36 0M21 23v6"/></svg>}</div>
          <strong>{copy.cardTitle}</strong>
          <div className={styles.cnapsCardBottom}><span>{copy.cardDescription}</span><span>{stamp}</span></div>
        </div>
        <span className={styles.cnapsVisualCaption}>{copy.caption}</span>
      </div>
    </div>
    <div className={styles.cnapsContent}>
      <div className={styles.cnapsCases}>
        <article className={styles.cnapsDiploma}>
          <div>
            <div className={styles.cnapsCaseLabel}><span className={styles.cnapsCaseIcon} aria-hidden="true"><svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="m2 8 10-5 10 5-10 5L2 8Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" /><path d="M6 10v6c3 3 9 3 12 0v-6M22 8v8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg></span><p className={styles.eyebrow}>{copy.firstLabel}</p></div>
            <h4>{copy.firstTitle}</h4>
          </div>
          <p>{copy.firstBody}</p>
        </article>
        <article className={styles.cnapsReady}>
          <div className={styles.cnapsCaseLabel}><span className={styles.cnapsCaseIcon} aria-hidden="true">✓</span><p className={styles.eyebrow}>{copy.secondLabel}</p></div>
          <h4>{copy.secondTitle}</h4>
          <p>{copy.secondBody}</p>
        </article>
        <article className={styles.cnapsPrepare}>
          <div className={styles.cnapsCaseLabel}><span className={styles.cnapsCaseIcon}><PlanningIcon name="arrow" /></span><p className={styles.eyebrow}>{copy.thirdLabel}</p></div>
          <h4>{copy.thirdTitle}</h4>
          <p>{copy.thirdBody}</p>
        </article>
      </div>
      <div className={styles.cnapsJourney}>
        <div className={styles.cnapsJourneyHeading}><p className={styles.eyebrow}>{copy.stepsLabel}</p><h4>Trois étapes, avec notre équipe</h4></div>
        <ol className={styles.cnapsSteps}>{steps.map(([title, text], index) => <li key={title}><span className={styles.cnapsStepNumber} aria-hidden="true">0{index + 1}</span><div><h5>{title}</h5><p>{text}</p></div></li>)}</ol>
      </div>
      <div id={sessions ? 'sessions-aps-mos' : undefined} className={styles.cnapsFooter} style={sessions ? { scrollMarginTop: '9rem' } : undefined}>
        <div><p className={styles.eyebrow}>{copy.footerLabel}</p><p className={styles.cnapsPrice}>{copy.footerTitle}</p><p>{copy.footerBody}</p></div>
        <div className={styles.cnapsActions}><Link className={styles.button} href={actionHref}>{actionLabel} <PlanningIcon name="arrow" /></Link><a className={styles.textLink} href={contactHref}>{contactLabel} <PlanningIcon name="arrow" /></a></div>
      </div>
      {sessions}
      <p className={styles.cnapsNote}>{note}</p>
    </div>
  </section>;
}
