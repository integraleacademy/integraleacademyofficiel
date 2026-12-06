import { randomUUID } from 'node:crypto';
import Image from 'next/image';
import { PageSectionNavigation, type PageChapter } from '@/components/PageSectionNavigation';
import navigation from '@/components/PageSectionNavigation.module.css';
import { PlanningIcon, type PlanningIconName } from '@/components/PlanningIcon';
import { TeamPortrait } from '@/components/TeamPortrait';
import { getPrisma } from '@/lib/db';
import { createPageMetadata } from '@/lib/seo';
import { MembershipForm } from './MembershipForm';
import { membershipErrorMessage, requestIdPattern } from './membership';
import styles from './club.module.css';

export const metadata = createPageMetadata('/club-partenaires');
// A unique submission ID also lets companies apply with JavaScript disabled.
export const dynamic = 'force-dynamic';

const chapters: PageChapter[] = [
  ['membres', 'Les membres'], ['participer', 'Participer'], ['rencontres', 'Les rencontres'],
  ['rejoindre', 'L’adhésion'], ['contact-aurelie', 'Votre contact'],
];

const members = [
  { name: 'Private Security Guards', url: 'https://www.privatesecurity.fr/', logo: 'private-security-guards', width: 332, height: 200 },
  { name: 'Argos Sécurité Privée', url: 'https://www.argos-securite-privee.com/', logo: 'argos-securite-privee', width: 141, height: 65 },
  { name: 'Azzera Protect', url: 'https://azzeraprotect.fr/', logo: 'azzera-protect', width: 226, height: 200 },
  { name: 'PSI · Protection Sécurité Intervention', url: 'https://www.protection-securite-incendie-var.fr/', logo: 'psi', width: 550, height: 82 },
  { name: 'Groupe Protector', url: 'https://www.groupe-protector.fr/', logo: 'groupe-protector', width: 520, height: 124 },
];

const opportunities: { title: string; text: string; example: string; icon: PlanningIconName }[] = [
  {
    title: 'Recruter un alternant',
    text: 'Décrivez à Aurélie le poste, le lieu de travail, les horaires et les missions du futur apprenti. L’équipe identifie les formations concernées, relaie votre offre et facilite la rencontre avec les candidats intéressés.',
    example: 'Une agence de sécurité peut présenter ses missions d’encadrement à une promotion de BTS MOS et rencontrer les étudiants qui se projettent dans ce poste.',
    icon: 'briefcase',
  },
  {
    title: 'Ouvrir les portes de votre entreprise',
    text: 'Un tuteur, une salle de réunion et un exemple de votre quotidien suffisent pour imaginer une visite. Vous convenez avec l’école du nombre d’étudiants, de la durée et des espaces accessibles.',
    example: 'Montrez comment votre équipe prépare une prise de poste, accueille un nouveau client ou organise une journée de travail.',
    icon: 'location',
  },
  {
    title: 'Transmettre votre métier',
    text: 'Venez en classe avec une situation que vous avez réellement rencontrée. Les étudiants peuvent vous poser leurs questions, travailler sur le cas ou s’entraîner à un entretien de recrutement.',
    example: 'Apportez une offre d’emploi et jouez le rôle du recruteur. Chaque étudiant repart avec un conseil précis pour son prochain entretien.',
    icon: 'book',
  },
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
            <p className={styles.heroLead}>Votre prochain alternant pourrait être dans l’une de nos classes.</p>
            <p className={styles.heroText}>À Puget-sur-Argens, rencontrez les étudiants, faites découvrir votre entreprise et échangez avec d’autres employeurs autour d’un petit déjeuner.</p>
            <div className={styles.heroActions}>
              <a className={styles.joinButton} href="#rejoindre">Rejoindre le club <PlanningIcon name="arrow" /></a>
              <a className={styles.heroLink} href="#membres">Découvrir les membres</a>
            </div>
          </div>
          <div className={styles.heroArt}>
            <Image src="/images/formation-scenes-manuel/bts-ndrc-negociation.webp" alt="Illustration de trois professionnels échangeant autour d’un dossier." width={1200} height={800} sizes="(max-width: 760px) 94vw, 52vw" priority />
          </div>
        </div>
      </section>
      <PageSectionNavigation chapters={chapters} label="Club Partenaires" ariaLabel="Les rubriques du Club Partenaires" actionId="rejoindre" actionLabel="Rejoindre le club" />

      <section id="membres" className={styles.members} aria-labelledby="membres-title">
        <div className="page-container">
          <h2 id="membres-title" className={styles.heading}>Ils font déjà partie <em>du club.</em></h2>
          <p className={styles.intro}>Ces cinq entreprises de sécurité privée ont rejoint Intégrale Academy. Découvrez leurs équipes et leurs métiers.</p>
          <ul className={styles.logoGrid}>
            {members.map(({ name, url, logo, width, height }) => (
              <li key={logo}>
                <a className={styles.logoLink} href={url} target="_blank" rel="noopener noreferrer">
                  <span className={styles.logoBox}><Image src={`/images/club-partenaires/${logo}.webp`} alt="" width={width} height={height} unoptimized /></span>
                  <span className={styles.memberName}>{name} <span aria-hidden="true">↗︎</span></span><span className="sr-only"> (nouvel onglet)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="participer" className={styles.opportunities} aria-labelledby="participer-title">
        <div className="page-container">
          <h2 id="participer-title" className={styles.heading}>Que faire <em>avec le club&nbsp;?</em></h2>
          <p className={styles.intro}>Vous avez un poste à pourvoir, un savoir-faire à partager ou simplement envie de rencontrer la prochaine promotion&nbsp;? Choisissez une première action selon votre disponibilité.</p>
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
        </div>
      </section>

      <section id="rencontres" className={styles.meetings} aria-labelledby="rencontres-title">
        <div className={`page-container ${styles.meetingGrid}`}>
          <figure className={styles.photo}>
            <Image src="/images/campus/salle-reunion.webp" alt="La table et le grand écran de la salle de réunion à Puget-sur-Argens." width={1600} height={1131} sizes="(max-width: 760px) 94vw, 45vw" />
            <figcaption>Intégrale Academy · Puget-sur-Argens</figcaption>
          </figure>
          <div className={styles.meetingCopy}>
            <h2 id="rencontres-title" className={styles.heading}>Les petits déjeuners <em>du club.</em></h2>
            <p>Un matin par trimestre, retrouvez d’autres dirigeants, recruteurs et tuteurs à l’école ou chez une entreprise membre. Vous pouvez venir avec une offre d’alternance, une question sur le tutorat ou une idée de visite.</p>
            <ul className={styles.agenda}>
              <li><strong>Autour du café</strong><span>Chacun présente son entreprise, ses métiers et ce qui l’amène.</span></li>
              <li><strong>Chez l’hôte</strong><span>L’équipe qui reçoit ouvre ses portes ou partage un cas concret de terrain.</span></li>
              <li><strong>Avant de repartir</strong><span>Échangez vos coordonnées ou fixez une rencontre avec une promotion.</span></li>
            </ul>
            <div className={styles.meetingNote}>
              <h3>Première rencontre envisagée à Puget-sur-Argens</h3>
              <p>Quels profils recherchez-vous pour la rentrée 2027&nbsp;? Pour recevoir la date et le lieu une fois confirmés, choisissez «&nbsp;Participer à un petit déjeuner&nbsp;» dans votre demande.</p>
            </div>
            <a className={styles.meetingLink} href="#rejoindre">Demander une invitation <PlanningIcon name="arrow" /></a>
          </div>
        </div>
      </section>

      <section id="rejoindre" className={styles.join} aria-labelledby="rejoindre-title">
        <div className={`page-container ${styles.joinGrid}`}>
          <div className={styles.joinCopy}>
            <h2 id="rejoindre-title" className={styles.heading}>Comment <em>rejoindre le club&nbsp;?</em></h2>
            <p>L’adhésion est gratuite, sur invitation de l’école. Une petite entreprise peut participer, y compris si elle n’a aucun recrutement en cours.</p>
            <ol className={styles.steps}>
              <li><strong>Présentez votre entreprise.</strong><span>Indiquez qui vous êtes et l’action qui vous tente. Vous pouvez aussi demander conseil à Aurélie.</span></li>
              <li><strong>Échangez avec Aurélie.</strong><span>Parlez de vos métiers, de vos disponibilités et de la promotion qui pourrait bénéficier de votre intervention.</span></li>
              <li><strong>Choisissez une action dans l’année.</strong><span>Après l’invitation, vous convenez ensemble du format, de la date et de la personne à contacter pour l’organiser.</span></li>
            </ol>
          </div>
          <div className={styles.formCard}>
            <h3 className={styles.formTitle}>Votre demande d’adhésion</h3>
            {formAvailable ? <MembershipForm requestId={randomUUID()} received={received} initialError={membershipErrorMessage(erreur)} /> : (
              <>
                <p>Indiquez à Aurélie le nom de votre entreprise, vos coordonnées et la première action qui vous intéresse. Elle vous recontactera pour en discuter.</p>
                <a className={styles.sendButton} href={emailHref}>Envoyer ma demande par e-mail <PlanningIcon name="arrow" /></a>
              </>
            )}
          </div>
        </div>
      </section>

      <section id="contact-aurelie" className={styles.advisor} aria-labelledby="contact-title">
        <div className={`page-container ${styles.advisorGrid}`}>
          <div>
            <h2 id="contact-title" className={styles.heading}>Parlez de votre projet <em>avec Aurélie.</em></h2>
            <p className={styles.intro}>Une offre à transmettre, une visite à organiser ou une question avant d’adhérer&nbsp;? Aurélie est votre interlocutrice pour le club et les relations avec l’école.</p>
          </div>
          <div className={styles.contactCard}>
            <div className={styles.identity}>
              <TeamPortrait person="aurelie" size={80} />
              <div><h3>Aurélie BAYARD-CHAUSSEZ</h3><p>Chargée des relations clients</p></div>
            </div>
            <address className={styles.contact}>
              <a href="tel:+33487830615"><span>Ligne directe</span><strong>04 87 83 06 15</strong></a>
              <a href="tel:+33769390457"><span>Portable</span><strong>07 69 39 04 57</strong></a>
              <a href={emailHref}><span>E-mail</span><strong>{email}</strong></a>
            </address>
          </div>
        </div>
      </section>
    </div>
  );
}
