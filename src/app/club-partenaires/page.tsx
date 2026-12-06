import { randomUUID } from 'node:crypto';
import Image from 'next/image';
import { CatalogueHero } from '@/components/CatalogueHero';
import { PlanningIcon, type PlanningIconName } from '@/components/PlanningIcon';
import { contactInfo } from '@/data/locations';
import { getPrisma } from '@/lib/db';
import { createPageMetadata } from '@/lib/seo';
import { MembershipForm } from './MembershipForm';
import { membershipErrorMessage, requestIdPattern } from './membership';
import styles from './club.module.css';

export const metadata = createPageMetadata('/club-partenaires');
// Each visit gets its own submission ID, including when JavaScript is disabled.
export const dynamic = 'force-dynamic';

const opportunities: { title: string; text: string; icon: PlanningIconName }[] = [
  {
    title: 'Rencontrer de futurs alternants',
    text: 'Vous cherchez un apprenti en sécurité, en commerce ou en immobilier ? Confiez vos missions à l’école. Nous relayons votre offre auprès des étudiants concernés et organisons une rencontre avec les candidats intéressés.',
    icon: 'briefcase',
  },
  {
    title: 'Faire découvrir votre métier',
    text: 'Accueillez une classe dans vos locaux, présentez un projet ou faites passer des entretiens blancs. Les étudiants découvrent comment travaille votre équipe et à qui adresser leur candidature.',
    icon: 'book',
  },
  {
    title: 'Échanger entre employeurs',
    text: 'Autour d’un café, échangez avec des dirigeants et des tuteurs du territoire. Comment accueillir un premier apprenti ? Comment préparer une saison de recrutement ? Les membres partagent leur expérience.',
    icon: 'people',
  },
];

const schoolEmail = 'ecole@integraleacademy.com';
const emailHref = `mailto:${schoolEmail}?subject=${encodeURIComponent('Demande d’adhésion au Club Partenaires')}&body=${encodeURIComponent('Bonjour,\n\nJe souhaite rejoindre le Club Partenaires Intégrale Academy.\n\nMon entreprise : \nMon nom : \nLa première action qui m’intéresse : \n\nMerci et à bientôt,')}`;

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
    <div className={styles.page}>
      <CatalogueHero
        id="club-title"
        title={<>Le Club Partenaires <em>Intégrale Academy</em></>}
        description="À Puget-sur-Argens, le club réunit les entreprises qui souhaitent rencontrer nos étudiants, partager leur métier et faire connaissance avec les employeurs de la région."
        artwork={{ src: '/images/formation-scenes-manuel/bts-ndrc-negociation.webp', alt: 'Trois professionnels échangent autour d’une table et d’un dossier.' }}
        actions={[
          { label: 'Rejoindre le club', href: '#rejoindre' },
          { label: 'Découvrir les rencontres', href: '#rencontres' },
        ]}
      />

      <section className={styles.opportunities} aria-labelledby="participer-title">
        <div className="page-container">
          <h2 id="participer-title" className={styles.heading}>Votre place dans le club</h2>
          <div className={styles.opportunityGrid}>
            {opportunities.map(({ title, text, icon }) => (
              <article key={title} className={styles.opportunity}>
                <span className={styles.icon}><PlanningIcon name={icon} /></span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="rencontres" className={styles.meetings} aria-labelledby="rencontres-title">
        <div className={`page-container ${styles.meetingGrid}`}>
          <figure className={styles.photo}>
            <Image src="/images/campus/salle-reunion.webp" alt="La grande table de réunion de l’école, à Puget-sur-Argens." width={1600} height={1131} sizes="(max-width: 760px) 94vw, 45vw" />
            <figcaption>À l’école de Puget-sur-Argens</figcaption>
          </figure>
          <div className={styles.meetingCopy}>
            <h2 id="rencontres-title" className={styles.heading}>Les petits déjeuners <em>du Club</em></h2>
            <p>Un matin par trimestre, les membres se retrouvent à l’école ou dans les locaux d’une entreprise volontaire. L’hôte fait découvrir son activité, puis chacun peut présenter un besoin de recrutement ou proposer une visite aux étudiants.</p>
            <div className={styles.meetingNote}>
              <h3>La première rencontre à Puget-sur-Argens</h3>
              <p>Quels profils recherchez-vous pour la rentrée 2027&nbsp;? C’est le sujet proposé pour réunir les premières entreprises. Pour recevoir l’invitation, indiquez dans votre demande que vous souhaitez participer à un petit déjeuner.</p>
            </div>
            <a className={styles.meetingLink} href="#rejoindre">Demander une invitation <PlanningIcon name="arrow" /></a>
          </div>
        </div>
      </section>

      <section id="rejoindre" className={styles.join} aria-labelledby="rejoindre-title">
        <div className={`page-container ${styles.joinGrid}`}>
          <div className={styles.joinCopy}>
            <h2 id="rejoindre-title" className={styles.heading}>Rejoindre <em>le Club Partenaires</em></h2>
            <p>L’adhésion est gratuite, sur invitation de l’école après un premier échange. Chaque entreprise choisit une action à réaliser dans l’année. Vous pouvez participer dès maintenant, même si vous n’avez aucun poste à pourvoir.</p>
            <address className={styles.contact}>
              <span>Échanger avec l’école</span>
              <a href={contactInfo.phoneHref}>{contactInfo.phone}</a>
              <a href={emailHref}>{schoolEmail}</a>
            </address>
          </div>
          <div className={styles.formCard}>
            <h3 className={styles.formTitle}>Votre demande d’adhésion</h3>
            {formAvailable ? <MembershipForm requestId={randomUUID()} received={received} initialError={membershipErrorMessage(erreur)} /> : (
              <>
                <p>Présentez-nous votre entreprise et l’action qui vous intéresse. L’équipe vous répondra pour convenir d’un premier échange.</p>
                <a className={styles.sendButton} href={emailHref}>Envoyer ma demande par e-mail <PlanningIcon name="arrow" /></a>
              </>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
