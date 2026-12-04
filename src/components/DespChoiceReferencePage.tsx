import Image from 'next/image';
import Link from 'next/link';
import { despInitialAdminData } from '@/data/despInitial';
import { despVaeAdmin } from '@/data/despVae';
import { originalArtwork } from '@/data/originalArtwork';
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
  },
  {
    id: 'desp-vae',
    href: '/vaedirigeant',
    title: 'VAE',
    profile: 'J’ai déjà exercé des missions de direction.',
    description: 'Vous avez déjà géré un budget, négocié des contrats ou recruté des agents. Avec un accompagnateur, vous préparez un dossier pour faire reconnaître cette expérience devant un jury.',
    action: 'Voir le parcours VAE',
    illustration: originalArtwork['desp-vae-parcours'],
  },
] as const;

const comparison = [
  {
    id: 'format',
    label: 'Durée et format',
    initial: `7 semaines (${despInitialAdminData.duration.total}). 5 semaines à distance, puis 2 à Paris ou à Puget-sur-Argens, sur la Côte d’Azur.`,
    vae: 'Un calendrier individuel, défini après l’étude de votre expérience. L’accompagnement peut se faire à distance.',
  },
  {
    id: 'travail',
    label: 'Travail à préparer',
    initial: 'En cours et en études de cas, vous construisez votre projet de création ou de reprise d’entreprise.',
    vae: 'Vous décrivez des situations vécues dans un dossier de validation et y joignez vos preuves, comme un devis établi ou un budget suivi.',
  },
  {
    id: 'evaluation',
    label: 'Évaluation',
    initial: 'Vous passez des épreuves écrites et des mises en situation. Vous présentez votre projet d’entreprise devant un jury.',
    vae: 'Le jury étudie votre dossier et vous interroge sur vos réalisations, vos responsabilités et les décisions que vous avez prises.',
  },
  {
    id: 'tarif',
    label: 'Tarif 2027',
    initial: despInitialAdminData.priceLabel,
    vae: despVaeAdmin.price,
  },
] as const;

export function DespChoiceReferencePage() {
  return (
    <section id="choisir-desp" className={styles.page} data-page-hero aria-labelledby="choix-desp-title">
      <div className={styles.inner}>
        <header className={styles.heading}>
          <p className={styles.eyebrow}>Dirigeant d’entreprise de sécurité privée (DESP)</p>
          <h1 id="choix-desp-title">Formation initiale <em>ou VAE&nbsp;?</em></h1>
          <p className={styles.intro}>La formation initiale et la validation des acquis de l’expérience (VAE) visent le même titre. Quel parcours correspond à votre situation&nbsp;?</p>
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

        <section className={styles.comparison} aria-labelledby="desp-comparatif">
          <div className={styles.comparisonHeader}>
            <h2 id="desp-comparatif">Les deux parcours en pratique</h2>
            <div id="test-eligibilite-vae" className={styles.simulator}>
              <span>12 questions sur votre expérience</span>
              <VaeEligibilityModal label="Lancer le simulateur VAE" className={styles.simulatorButton} />
            </div>
          </div>
          <table className={styles.table} aria-labelledby="desp-comparatif">
            <thead>
              <tr>
                <th scope="col">Repères</th>
                <th id="col-initial" scope="col">Formation initiale</th>
                <th id="col-vae" scope="col">VAE</th>
              </tr>
            </thead>
            <tbody>
              {comparison.map(({ id, label, initial, vae }) => (
                <tr key={id}>
                  <th id={`desp-repere-${id}`} scope="row">{label}</th>
                  <td headers={`desp-repere-${id} col-initial`}><span className={styles.mobileTrack} aria-hidden="true">Formation initiale</span>{initial}</td>
                  <td headers={`desp-repere-${id} col-vae`}><span className={styles.mobileTrack} aria-hidden="true">VAE</span>{vae}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </div>
    </section>
  );
}
