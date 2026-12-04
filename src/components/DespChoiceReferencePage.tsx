import Image from 'next/image';
import Link from 'next/link';
import { originalArtwork } from '@/data/originalArtwork';
import { VaeEligibilityModal } from './VaeEligibilityModal';
import styles from './DespChoiceReferencePage.module.css';

const paths = [
  {
    id: 'desp-initial',
    href: '/dirigeant',
    title: 'Formation initiale',
    description: 'Apprenez à créer, reprendre ou diriger une entreprise de sécurité privée.',
    action: 'Découvrir la formation',
    illustration: originalArtwork['desp-initial-parcours'],
  },
  {
    id: 'desp-vae',
    href: '/vaedirigeant',
    title: 'VAE',
    description: 'Vous avez déjà exercé des missions de direction ? Faites-les reconnaître par la validation des acquis de l’expérience.',
    action: 'Découvrir la VAE',
    illustration: originalArtwork['desp-vae-parcours'],
  },
] as const;

export function DespChoiceReferencePage() {
  return (
    <section id="choisir-desp" className={styles.page} data-page-hero aria-labelledby="choix-desp-title">
      <div className={styles.inner}>
        <header className={styles.heading}>
          <p>Dirigeant d’entreprise de sécurité privée (DESP)</p>
          <h1 id="choix-desp-title">Formation initiale <em>ou VAE&nbsp;?</em></h1>
        </header>
        <div className={styles.choices}>
          {paths.map(({ id, href, title, description, action, illustration }) => (
            <Link key={id} id={id} href={href} className={styles.card}
              aria-labelledby={`${id}-title`} aria-describedby={`${id}-description`}>
              <div className={styles.art}>
                <Image {...illustration} width={1536} height={1024} priority
                  sizes="(max-width: 640px) 25vw, (max-width: 1200px) 45vw, 550px" />
              </div>
              <div className={styles.copy}>
                <h2 id={`${id}-title`}>{title}</h2>
                <p id={`${id}-description`}>{description}</p>
                <span className={styles.action}>{action}</span>
              </div>
            </Link>
          ))}
        </div>
        <aside id="test-eligibilite-vae" className={styles.simulator} aria-labelledby="simulation-title">
          <div>
            <h2 id="simulation-title">Votre expérience correspond-elle à la VAE&nbsp;?</h2>
            <p>Faites le point en 12 questions sur les missions que vous avez exercées.</p>
          </div>
          <VaeEligibilityModal label="Lancer le simulateur VAE" className={styles.simulatorButton} />
        </aside>
      </div>
    </section>
  );
}
