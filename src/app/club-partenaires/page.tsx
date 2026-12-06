import { randomUUID } from 'node:crypto';
import Image from 'next/image';
import Link from 'next/link';
import { Apply } from '@/components/AcademicCourseLayout';
import { AurelieContactPanel } from '@/components/AurelieContactPanel';
import adviser from '@/components/BtsMosExperience.module.css';
import { PageSectionNavigation, type PageChapter } from '@/components/PageSectionNavigation';
import navigation from '@/components/PageSectionNavigation.module.css';
import { PlanningIcon, type PlanningIconName } from '@/components/PlanningIcon';
import { getPrisma } from '@/lib/db';
import { createPageMetadata } from '@/lib/seo';
import { MembershipForm } from './MembershipForm';
import { membershipErrorMessage, requestIdPattern } from './membership';
import styles from './club.module.css';

export const metadata = createPageMetadata('/club-partenaires');
// A unique submission ID also lets companies apply with JavaScript disabled.
export const dynamic = 'force-dynamic';

const chapters: PageChapter[] = [
  ['participer', 'Le club'], ['rencontres', 'Les événements'], ['rejoindre', 'L’adhésion'],
  ['membres', 'Les partenaires'], ['contact-aurelie', 'Votre contact'],
];

const featuredPartners = [
  { name: 'Private Security Guards', url: 'https://www.privatesecurity.fr/', logo: 'private-security-guards', width: 332, height: 200 },
  { name: 'Argos Sécurité Privée', url: 'https://www.argos-securite-privee.com/', logo: 'argos-securite-privee', width: 347, height: 160 },
  { name: 'Azzera Protect', url: 'https://azzeraprotect.fr/', logo: 'azzera-protect', width: 226, height: 200 },
  { name: 'PSI · Protection Sécurité Intervention', url: 'https://www.protection-securite-incendie-var.fr/', logo: 'psi', width: 550, height: 82 },
  { name: 'Groupe Protector', url: 'https://www.groupe-protector.fr/', logo: 'groupe-protector', width: 520, height: 124 },
];

const opportunities: { title: string; text: string; example: string; icon: PlanningIconName }[] = [
  {
    title: 'Rencontrer de futurs collaborateurs',
    text: 'Vous indiquez les missions, le lieu de travail, les horaires et le profil recherché. L’école repère les promotions concernées, relaie votre offre et peut organiser un échange avec les étudiants intéressés. Vous menez ensuite vos entretiens et choisissez à qui donner suite.',
    example: 'Une agence qui cherche un alternant en BTS MOS peut présenter un planning d’équipe aux candidats et leur demander comment ils expliqueraient une nouvelle consigne aux agents.',
    icon: 'briefcase',
  },
  {
    title: 'Faire découvrir votre entreprise de l’intérieur',
    text: 'Vous ouvrez les portes d’un service, d’un site ou d’un point de vente. Avec l’équipe pédagogique, vous choisissez ce que la classe pourra observer et qui répondra à ses questions. La taille du groupe, les horaires, les règles d’accès et de confidentialité sont convenus en amont.',
    example: 'Une agence immobilière peut faire suivre le parcours d’un bien, du premier rendez-vous avec le propriétaire jusqu’à la préparation d’une visite.',
    icon: 'location',
  },
  {
    title: 'Transmettre un savoir-faire en classe',
    text: 'Un collaborateur ou un tuteur apporte une situation vécue et choisit avec le formateur une question à faire résoudre aux étudiants. Le professionnel explique ses choix, écoute leurs propositions et leur donne un retour sur leur façon de faire.',
    example: 'Un responsable de magasin peut apporter une réclamation anonymisée. Les étudiants préparent une réponse au client, puis la comparent avec celle qu’il donnerait sur le terrain.',
    icon: 'book',
  },
  {
    title: 'Échanger entre employeurs et tuteurs',
    text: 'Les membres peuvent proposer une question à d’autres professionnels du territoire. Accueillir un premier apprenti, lui confier des missions progressives ou préparer un point avec son tuteur sont autant de sujets à traiter ensemble.',
    example: 'Un tuteur qui prépare sa première semaine d’accueil peut venir avec son planning et repartir avec des idées de collègues qui ont déjà accompagné un apprenti.',
    icon: 'people',
  },
];

const gatherings = [
  { title: 'Petits déjeuners du club', detail: 'Le rendez-vous trimestriel permet de faire connaissance à l’école ou chez un membre, de présenter un besoin de recrutement et de prendre un premier contact autour d’un café.' },
  { title: 'Afterworks et tables rondes', detail: 'En fin de journée, des dirigeants, des recruteurs et des tuteurs peuvent confronter leurs pratiques autour d’un sujet choisi ensemble, comme la fidélisation d’un alternant ou l’évolution d’un métier.' },
  { title: 'Rencontres de recrutement', detail: 'Lors d’un job dating, les employeurs présentent leurs missions et échangent avec plusieurs candidats sur des entretiens courts. Chaque entreprise reprend ensuite contact avec les profils qu’elle souhaite revoir.' },
  { title: 'Ateliers métier et visites sur le terrain', detail: 'Une équipe peut accueillir un petit groupe dans ses locaux ou intervenir à l’école. Démonstration, entretien blanc ou étude de cas, le format se choisit en fonction du métier et de la promotion.' },
];

const email = 'aurelie@integraleacademy.com';
const emailHref = `mailto:${email}?subject=${encodeURIComponent('Club Partenaires Intégrale Academy')}`;

export default async function PartnersClubPage({ searchParams }: {
  searchParams: Promise<{ demande?: string; erreur?: string }>;
}) {
  const { demande, erreur } = await searchParams;
  const formAvailable = Boolean(process.env.DATABASE_URL);
  let received = false;
  if (typeof demande === 'string' && requestIdPattern.test(demande) && formAvailable) {
    const db = await getPrisma();
    received = Boolean(await db?.chatLead.findUnique({ where: { id: `club-${demande}` }, select: { id: true } }).catch(() => null));
  }

  return (
    <div className={`${styles.page} ${navigation.scope}`}>
      <section data-page-hero className={styles.hero} aria-labelledby="club-title">
        <div className={`page-container ${styles.heroGrid}`}>
          <div className={styles.heroCopy}>
            <p className={styles.kicker}>Intégrale Academy · Relations entreprises</p>
            <h1 id="club-title">Le Club <em>Partenaires</em></h1>
            <p className={styles.heroLead}>Ouvrez les portes de votre entreprise à la prochaine génération.</p>
            <p className={styles.heroText}>À Puget-sur-Argens, le club réunit les entreprises et les étudiants d’Intégrale Academy pour recruter, partager les réalités d’un métier et rencontrer d’autres professionnels du territoire.</p>
            <div className={styles.heroActions}>
              <a className={styles.joinButton} href="#rejoindre">Rejoindre le club <PlanningIcon name="arrow" /></a>
              <a className={styles.heroLink} href="#participer">Découvrir le club</a>
            </div>
          </div>
          <div className={styles.heroArt}>
            <Image src="/images/formation-scenes-manuel/bts-ndrc-negociation.webp" alt="Illustration de trois professionnels échangeant autour d’un dossier." width={1200} height={800} sizes="(max-width: 760px) 94vw, 52vw" priority />
          </div>
        </div>
      </section>
      <PageSectionNavigation chapters={chapters} label="Club Partenaires" ariaLabel="Les rubriques du Club Partenaires" actionId="rejoindre" actionLabel="Rejoindre le club" />

      <section id="participer" className={styles.opportunities} aria-labelledby="participer-title">
        <div className="page-container">
          <h2 id="participer-title" className={styles.heading}>En quoi consiste <em>le club&nbsp;?</em></h2>
          <p className={styles.intro}>Le Club Partenaires est le réseau d’entreprises d’Intégrale Academy. Dirigeants, responsables RH, tuteurs et professionnels de terrain peuvent y prendre part. Un artisan qui souhaite faire découvrir son métier y a autant sa place qu’une équipe qui recrute plusieurs alternants.</p>
          <div className={styles.opportunityGrid}>
            {opportunities.map(({ title, text, example, icon }) => (
              <article key={title} className={styles.opportunity}>
                <span className={styles.icon}><PlanningIcon name={icon} /></span>
                <h3>{title}</h3>
                <p>{text}</p>
                <p className={styles.example}>{example}</p>
              </article>
            ))}
          </div>
          <div className={styles.prepareAction}>
            <div>
              <h3>Comment se prépare une action avec l’école&nbsp;?</h3>
              <p>Vous nous expliquez ce que vous souhaitez partager, avec quel public et à quelle période. Aurélie BAYARD-CHAUSSEZ, chargée des relations clients d’Intégrale Academy, vous met en relation avec l’équipe pédagogique ou les entreprises concernées.</p>
              <p>Ensemble, vous fixez le format, la date et la personne qui accueille les participants. Après la rencontre, un échange permet de décider de la suite, qu’il s’agisse d’un second entretien, d’une autre visite ou d’un atelier avec une nouvelle classe.</p>
            </div>
            <aside className={styles.hiring}>
              <h3>Vous avez déjà un poste à pourvoir&nbsp;?</h3>
              <p>Comparez les parcours de recrutement proposés par l’école et identifiez celui qui correspond à vos missions.</p>
              <Link href="/entreprises">Voir les solutions pour les entreprises <PlanningIcon name="arrow" /></Link>
            </aside>
          </div>
        </div>
      </section>

      <section id="rencontres" className={styles.meetings} aria-labelledby="rencontres-title">
        <div className={`page-container ${styles.meetingGrid}`}>
          <figure className={styles.photo}>
            <Image src="/images/campus/salle-reunion.webp" alt="La table et le grand écran de la salle de réunion à Puget-sur-Argens." width={1600} height={1131} sizes="(max-width: 760px) 94vw, 45vw" />
            <figcaption>Intégrale Academy · Puget-sur-Argens</figcaption>
          </figure>
          <div className={styles.meetingCopy}>
            <h2 id="rencontres-title" className={styles.heading}>Les événements <em>du club</em></h2>
            <p>Une rencontre peut se tenir à l’école ou dans vos locaux, en petit comité ou avec toute une promotion. Voici les formats que les entreprises peuvent rejoindre ou proposer.</p>
            <ul className={styles.agenda}>
              {gatherings.map(({ title, detail }) => <li key={title}><strong>{title}</strong><span>{detail}</span></li>)}
            </ul>
            <div className={styles.meetingNote}>
              <h3>Proposez le sujet d’une prochaine rencontre</h3>
              <p>Pour la rentrée 2027, par exemple, quelles missions aimeriez-vous confier à un alternant&nbsp;? Précisez le format qui vous intéresse dans votre demande. L’école vous communiquera les dates, les lieux et les modalités de participation au fur et à mesure des confirmations.</p>
            </div>
            <a className={styles.meetingLink} href="#rejoindre">Participer ou proposer un événement <PlanningIcon name="arrow" /></a>
          </div>
        </div>
      </section>

      <section id="rejoindre" className={styles.join} aria-labelledby="rejoindre-title">
        <div className={`page-container ${styles.joinGrid}`}>
          <div className={styles.joinCopy}>
            <h2 id="rejoindre-title" className={styles.heading}>Comment <em>rejoindre le club&nbsp;?</em></h2>
            <p>L’adhésion est gratuite, sur invitation de l’école. Une petite entreprise peut participer, y compris si elle n’a aucun recrutement en cours.</p>
            <ol className={styles.steps}>
              <li><strong>Présentez votre entreprise.</strong><span>Indiquez qui vous êtes et l’action qui vous tente. L’équipe du club peut aussi vous aider à choisir.</span></li>
              <li><strong>Précisez votre projet avec l’école.</strong><span>Parlez de vos métiers, de vos disponibilités et de la promotion qui pourrait bénéficier de votre intervention.</span></li>
              <li><strong>Choisissez une action dans l’année.</strong><span>Après l’invitation, vous convenez ensemble du format, de la date et de la personne à contacter pour l’organiser.</span></li>
            </ol>
          </div>
          <div className={styles.formCard}>
            <h3 className={styles.formTitle}>Votre demande d’adhésion</h3>
            {formAvailable ? <MembershipForm requestId={randomUUID()} received={received} initialError={membershipErrorMessage(erreur)} /> : (
              <>
                <p>Envoyez le nom de votre entreprise, vos coordonnées et la première action qui vous intéresse. La chargée des relations clients vous recontactera pour en discuter.</p>
                <a className={styles.sendButton} href={emailHref}>Envoyer ma demande par e-mail <PlanningIcon name="arrow" /></a>
              </>
            )}
          </div>
        </div>
      </section>

      <section id="membres" className={styles.members} aria-labelledby="membres-title">
        <div className="page-container">
          <h2 id="membres-title" className={styles.heading}>Parmi <em>nos partenaires</em></h2>
          <p className={styles.intro}>Découvrez quelques entreprises membres du Club Partenaires. Cliquez sur leur logo pour découvrir leurs métiers et leurs équipes.</p>
          <ul className={styles.logoGrid}>
            {featuredPartners.map(({ name, url, logo, width, height }) => (
              <li key={logo}>
                <a className={styles.logoLink} href={url} target="_blank" rel="noopener noreferrer">
                  <span className={styles.logoBox}><Image src={`/images/club-partenaires/${logo}.webp?v=2`} alt="" width={width} height={height} unoptimized /></span>
                  <span className={styles.memberName}>{name} <span aria-hidden="true">↗︎</span></span><span className="sr-only"> (nouvel onglet)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className={adviser.page}>
        <section id="contact-aurelie" className={`${adviser.section} ${adviser.admission}`} aria-labelledby="contact-title">
          <div className={`${adviser.container} ${styles.advisorInner}`}>
            <AurelieContactPanel audience="club" emailHref={emailHref}>
              <p className={adviser.eyebrow}>Relations entreprises · Intégrale Academy</p>
              <h2 id="contact-title">Votre contact<br /><span>au Club Partenaires</span></h2>
              <p>Aurélie BAYARD-CHAUSSEZ, chargée des relations clients d’Intégrale Academy, accompagne les entreprises du club. Contactez-la pour présenter une offre d’alternance, organiser une visite ou proposer le thème d’une prochaine rencontre.</p>
              <Apply href="#rejoindre">Demander à rejoindre le club</Apply>
            </AurelieContactPanel>
          </div>
        </section>
      </div>
    </div>
  );
}
