import { bookingTrial } from '@/lib/rdv/link';
import { CallbackLink } from '@/components/CallbackLink';
import { ViewportVideo } from './ViewportVideo';
import Image from 'next/image';
import Link from 'next/link';
import { despInitialAdminData } from '@/data/despInitial';
import { despVaeAdmin } from '@/data/despVae';
import { originalArtwork } from '@/data/originalArtwork';
import { CourseFilmSection } from './CourseFilmSection';
import filmStyles from './CourseFilm.module.css';
import { PlanningIcon } from './PlanningIcon';
import { VaeEligibilityModal } from './VaeEligibilityModal';
import styles from './DespChoiceReferencePage.module.css';

const paths = [
  {
    id: 'desp-initial',
    href: '/dirigeant',
    title: 'Formation initiale',
    profile: 'Je veux apprendre à diriger.',
    description: 'Vous voulez créer, reprendre ou diriger une société de sécurité privée. Pendant sept semaines de formation, vous apprenez à chiffrer une prestation, à établir un budget et à encadrer une équipe.',
    action: 'Voir la formation initiale',
    illustration: originalArtwork['desp-initial-parcours'],
    icon: 'book',
    price: despInitialAdminData.priceLabel,
    focus: 'Acquérir les compétences de direction',
    format: `7 semaines (${despInitialAdminData.duration.total}). 5 semaines à distance, puis 2 au centre de formation à Paris ou à Puget-sur-Argens (Côte d’Azur).`,
    work: 'Des études de cas et un projet de création ou de reprise d’entreprise.',
    assessment: 'Des épreuves écrites, des mises en situation et votre projet à présenter au jury.',
  },
  {
    id: 'desp-vae',
    href: '/vaedirigeant',
    title: 'VAE',
    profile: 'J’ai déjà exercé des missions de direction.',
    description: 'Vous avez déjà géré un budget, négocié des contrats ou recruté des agents. Avec un accompagnateur, vous préparez un dossier pour faire reconnaître cette expérience devant un jury.',
    action: 'Voir le parcours VAE',
    illustration: originalArtwork['desp-vae-parcours'],
    icon: 'briefcase',
    price: despVaeAdmin.price,
    focus: 'Faire reconnaître son expérience',
    format: 'Un calendrier individuel, défini après l’étude de votre expérience. Les rendez-vous d’accompagnement peuvent se faire à distance.',
    work: 'Un dossier de validation étayé par vos réalisations et vos justificatifs (devis, budgets, plannings).',
    assessment: 'Un entretien avec le jury sur votre dossier et les décisions que vous avez prises en poste.',
  },
] as const;

const criteria = [
  { key: 'format', label: 'Durée et format' },
  { key: 'work', label: 'Travail à préparer' },
  { key: 'assessment', label: 'Évaluation' },
] as const;

export function DespChoiceReferencePage() {
  return (
    <section id="choisir-desp" className={styles.page} data-page-hero aria-labelledby="choix-desp-title">
      <div className={styles.hero}>
        <div className={styles.inner}>
          <header className={styles.heading}>
            <p className={styles.eyebrow}>Dirigeant d’entreprise de sécurité privée (DESP)</p>
            <h1 id="choix-desp-title">Formation initiale <em>ou VAE&nbsp;?</em></h1>
            <p className={styles.intro}>La formation initiale et la validation des acquis de l’expérience (VAE) visent le même titre. Quel parcours correspond à votre situation&nbsp;?</p>
            {bookingTrial && <CallbackLink className={styles.videoLink}>Choisir mon parcours avec une conseillère →</CallbackLink>}
            <a className={styles.videoLink} href="#presentation-video"><span aria-hidden="true">▶</span> Comprendre la différence en vidéo <small>1 min 03</small></a>
          </header>
          <div className={styles.choices}>
            {paths.map(({ id, href, title, profile, description, action, illustration }) => (
              <Link key={id} id={id} href={href} className={styles.card}
                aria-labelledby={`${id}-title`} aria-describedby={`${id}-profile ${id}-description`}>
                <div className={styles.art}>
                  <Image {...illustration} width={1536} height={1024} priority className={id === 'desp-vae' ? styles.vaeArt : undefined}
                    sizes="(max-width: 700px) 25vw, (max-width: 1200px) 45vw, 550px" />
                </div>
                <div className={styles.copy}>
                  <h2 id={`${id}-title`}>{title}</h2>
                  <p id={`${id}-profile`} className={styles.profile}>{profile}</p>
                  <p id={`${id}-description`} className={styles.description}>{description}</p>
                  <span className={styles.action}>{action}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      <CourseFilmSection film="desp" credit="Intégrale Academy · DESP" duration="1 min 03" title="Formation initiale ou VAE, quel parcours choisir ?"
        description="Découvrez le déroulement de la formation initiale, puis les étapes de la VAE pour faire reconnaître votre expérience de dirigeant."
        actions={<a href="#desp-comparatif">Comparer les deux parcours ↓</a>}>
        <div className={filmStyles.stage}>
          <ViewportVideo className={filmStyles.localVideo} controls preload="none" aria-labelledby="presentation-video-titre"
            poster="/videos/desp/initiale-ou-vae.webp" src="/videos/desp/initiale-ou-vae.mp4?v=2">
            <a href="/videos/desp/initiale-ou-vae.mp4?v=2">Ouvrir la vidéo de présentation du DESP</a>
          </ViewportVideo>
        </div>
      </CourseFilmSection>

      <section id="desp-comparatif" className={styles.comparison} aria-labelledby="desp-comparatif-titre">
        <div className={styles.inner}>
          <header className={styles.comparisonHeader}>
            <p className={styles.year}>Tarifs 2027</p>
            <h2 id="desp-comparatif-titre">Les deux parcours <em>en pratique</em></h2>
          </header>

          <div id="test-eligibilite-vae" className={styles.simulator}>
            <span>12 questions sur votre expérience</span>
            <VaeEligibilityModal label="Lancer le simulateur VAE" className={styles.simulatorButton} />
          </div>

          <div className={styles.offers}>
            <fieldset className={styles.switcher}>
              <legend className="sr-only">Afficher les détails d’un parcours</legend>
              {paths.map(({ id, title, price }, index) => (
                <label key={id} className={styles.option}>
                  <input className="sr-only" type="radio" name="parcours-desp" value={id}
                    defaultChecked={index === 0} aria-controls={`offre-${id}`} />
                  <span className={styles.optionText}><b>{title}</b><small>{price}</small></span>
                </label>
              ))}
            </fieldset>

            <div className={styles.plans}>
              {paths.map((path) => {
                const [amount, tax] = path.price.split(/\s+(?=TTC$)/);
                return (
                  <article key={path.id} id={`offre-${path.id}`} aria-labelledby={`offre-${path.id}-titre`}
                    className={styles.plan} data-path={path.id}>
                    <header>
                      <div className={styles.planTitle}>
                        <span className={styles.planIcon}><PlanningIcon name={path.icon} /></span>
                        <div>
                          <h3 id={`offre-${path.id}-titre`}>{path.title}</h3>
                          <p>{path.focus}</p>
                        </div>
                      </div>
                      <p className={styles.price}><strong>{amount}</strong>{tax && <> <span>{tax}</span></>}</p>
                    </header>
                    <dl className={styles.facts}>
                      {criteria.map(({ key, label }) => (
                        <div key={key} className={styles.fact}>
                          <dt><PlanningIcon name="check" />{label}</dt>
                          <dd>{path[key]}</dd>
                        </div>
                      ))}
                    </dl>
                    <Link href={path.href} className={styles.planLink}>
                      {path.action}<PlanningIcon name="arrow" />
                    </Link>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </section>
  );
}
