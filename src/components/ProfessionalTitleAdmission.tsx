import { professionalTitleApplicationUrl, titleAdmissionsContact, titleAdmissionsEmail } from '@/data/admissions';
import type { CourseContent } from '@/data/announced-course-content';
import type { ProfessionalCurriculum } from '@/data/professional-title-curricula';
import { INFORMATION_REQUEST_URL } from '@/lib/contact-request';
import { AcademicAdmissionsSection } from './AcademicAdmissionsSection';
import { AcademicPreparationPanel } from './BtsPreparationPanel';
import { AdviserContactPanel, BtsQuestionsPanel } from './AdviserContactPanel';
import { Arrow } from './AcademicCourseLayout';
import styles from './BtsMosExperience.module.css';

const cnaps = 'https://www.cnaps.interieur.gouv.fr/Demarches-en-ligne/Vous-etes-un-particulier/Se-former-aux-metiers-de-la-securite-privee/Se-former-aux-metiers-de-la-securite-privee';
const steps = [
  ['Je dépose ma candidature', 'Je remplis mon dossier en ligne et je joins les pièces demandées. Je peux candidater avant d’avoir trouvé une entreprise.'],
  ['L’école étudie ma candidature', 'L’équipe examine mon parcours et mon projet. Si une pièce manque, le service admissions me précise laquelle.'],
  ['Je suis mon dossier', 'Je consulte mon espace candidat pour suivre ma demande et les messages de l’école.'],
  ['Je prépare mon alternance', 'Je présente le titre aux employeurs et je transmets à l’école les missions que l’entreprise souhaite me confier.'],
  ['Je prépare mon contrat', 'L’école et l’employeur vérifient les missions et préparent le contrat d’apprentissage.'],
  ['Je rejoins ma promotion', 'L’école me confirme ma place et m’envoie les dates avant mon arrivée au centre de formation à Puget-sur-Argens.'],
] as const;

const employerSteps = [
  ['Repérez des employeurs', 'Choisissez des structures qui exercent le métier près de chez vous et identifiez la personne qui suit les candidatures.'],
  ['Présentez votre candidature', 'Envoyez votre CV avec le nom du titre et une activité que vous souhaitez apprendre.'],
  ['Transmettez l’offre à l’école', 'Communiquez les missions et les coordonnées de l’employeur à Aurélie pour préparer le contrat.'],
] as const;
const securitySteps = [
  ['Faites le point sur vos documents', 'Indiquez à l’école si vous avez déjà une autorisation du CNAPS ou une carte professionnelle en cours de validité.'],
  ['Préparez votre entrée en formation', 'Si vous devez demander une autorisation, réunissez les justificatifs indiqués par le CNAPS.'],
  ['Vérifiez les missions en entreprise', 'Présentez les activités proposées par l’employeur pour que l’école vérifie avec vous les conditions applicables.'],
] as const;

export function ProfessionalTitleAdmission({ code, name, detail, curriculum }: {
  code: string; name: string; detail: CourseContent; curriculum: ProfessionalCurriculum;
}) {
  if (curriculum.plannedDelivery) return <div className={styles.page} data-academic-course>
    <section id="admission" aria-labelledby="titre-admissions-tp" className={`${styles.section} ${styles.admission}`}>
      <div className={styles.container}>
        <AdviserContactPanel id="contact-formation" audience="title" emailHref={titleAdmissionsEmail(`Renseignements – ${name}`)}>
          <p className={styles.eyebrow}>Service admissions · {detail.mark}</p>
          <h2 id="titre-admissions-tp">Préparez votre projet <span>avec Aurélie</span></h2>
          <p>{curriculum.profile}</p>
          <p>Contactez Aurélie pour connaître les prochaines dates et discuter des possibilités de financement ou d’aménagement du parcours.</p>
        </AdviserContactPanel>
      </div>
    </section>
  </div>;
  const applicationUrl = professionalTitleApplicationUrl(name);
  const email = titleAdmissionsEmail(`Candidature – ${name}`);
  const security = detail.mark === 'OVT';
  const preparationId = security ? 'demarches-cnaps' : 'preparer-mon-alternance';
  const copy = security ? {
    heading: <>Sécurité privée.<br /><span>Préparez vos démarches CNAPS</span></>,
    cardLabel: 'Sécurité privée', cardTitle: <>Entrée en<br />formation</>, cardDescription: 'Vidéoprotection et télésurveillance', caption: 'Les justificatifs à vérifier avant la rentrée',
    firstLabel: 'Vous débutez', firstTitle: 'Quelle autorisation demander ?', firstBody: 'Pour entrer en formation sans carte professionnelle valide, vous devez obtenir une autorisation préalable ou provisoire du CNAPS. Aurélie vous aide à identifier la démarche adaptée.',
    secondLabel: 'Vous avez déjà une carte', secondTitle: 'Faites vérifier sa validité', secondBody: 'Indiquez à l’école les activités figurant sur votre carte et sa date d’expiration pour préparer votre entrée en formation.',
    thirdLabel: 'Votre alternance', thirdTitle: 'Quelles missions en entreprise ?', thirdBody: curriculum.company,
    stepsLabel: 'Avant votre rentrée', footerLabel: 'Votre projet', footerTitle: <>Une démarche <span>à anticiper</span></>, footerBody: 'Contactez Aurélie dès votre candidature pour faire le point sur vos documents et les missions proposées par votre employeur.',
  } : {
    heading: <>Votre alternance.<br /><span>Une entreprise à trouver</span></>,
    cardLabel: 'Contrat d’apprentissage', cardTitle: <>Projet<br />d’alternance</>, cardDescription: 'École et entreprise', caption: 'Votre parcours en entreprise',
    firstLabel: 'Votre recherche', firstTitle: 'Quelles structures contacter ?', firstBody: detail.settings,
    secondLabel: 'Votre poste', secondTitle: 'Quelles missions envisager ?', secondBody: curriculum.company,
    thirdLabel: 'Votre entretien', thirdTitle: 'Comment présenter votre projet ?', thirdBody: curriculum.profile,
    stepsLabel: 'Pour préparer vos candidatures', footerLabel: 'Votre calendrier', footerTitle: <>Septembre 2027 <span>à Puget-sur-Argens</span></>, footerBody: 'La durée, les heures au centre de formation et le rythme des semaines en entreprise restent à confirmer. Le service admissions vous communiquera le calendrier de la promotion.',
  };
  return <div className={styles.page} data-academic-course>
    <AcademicAdmissionsSection audience="title" code={code} shortName={name} applicationUrl={applicationUrl} phone={titleAdmissionsContact.phoneHref} email={email}
      steps={steps}
      conditions={<>
        <p>{curriculum.profile}</p>
        <p>Vous pouvez déposer votre dossier pendant votre recherche d’entreprise. Si les dates de la session restent à fixer, le service admissions peut étudier votre dossier avant de confirmer votre place.</p>
        {security && <p>{detail.admission.find(([label]) => label === 'Les démarches CNAPS')?.[1]}</p>}
        <p>Besoin d’un aménagement lié au handicap ? <a className={styles.textLink} href={INFORMATION_REQUEST_URL} target="_blank" rel="noopener noreferrer">En parler avec l’équipe</a></p>
        <a className={styles.textLink} href={`#${preparationId}`}>{security ? 'Préparer mes démarches CNAPS' : 'Préparer mes démarches en entreprise'} <Arrow /></a>
      </>}
      preparation={<AcademicPreparationPanel id={preparationId} titleId={`${preparationId}-titre`} copy={copy} steps={security ? securitySteps : employerSteps}
        security={security} stamp={security ? 'CNAPS' : detail.mark} contactHref="#contact-formation" contactLabel="Préparer mes démarches avec Aurélie"
        intro={security ? 'Une autorisation pour se former et une carte pour exercer répondent à deux démarches différentes. Voici ce qu’il faut vérifier pour votre projet.' : `Vous préparez le titre « ${name} ». Voici comment choisir un employeur et lui présenter les missions que vous souhaitez apprendre.`}
        actionHref={security ? cnaps : '#dates-tarifs'} actionLabel={security ? 'Consulter les démarches du CNAPS' : 'Voir les modalités de la rentrée'}
        note={security ? <>Pour exercer ensuite en sécurité privée, votre carte professionnelle doit couvrir l’activité exercée.</> : <>Vous pouvez déposer votre dossier pendant votre recherche. <a href={applicationUrl}>Accéder au portail des admissions.</a></>} />}
      contact={<BtsQuestionsPanel id="contact-formation" audience="title" emailHref={email} applicationUrl={applicationUrl}>
        Aurélie Bayard-Chaussez, du service admissions, répond à vos questions sur le titre, votre dossier et la recherche d’un employeur.
      </BtsQuestionsPanel>} />
  </div>;
}
