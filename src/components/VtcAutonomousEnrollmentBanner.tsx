import Image from 'next/image';
import { vtcCpfEnrollmentHref, vtcFundingHref } from '@/data/vtc';
import styles from './VtcAutonomousEnrollmentBanner.module.css';

export function VtcAutonomousEnrollmentBanner({ price }: { price: string }) {
  return <aside id="inscription-financement" className={styles.card} aria-labelledby="vtc-autonomous-title">
    <div id="inscription">
      <Image src="/images/mon-compte-formation.svg" alt="Mon Compte Formation" width={126} height={59} className={styles.logo} />
      <h3 id="vtc-autonomous-title">Utiliser mon CPF</h3>
      <p>Vous disposez de {price} sur votre CPF et d’une Identité Numérique La Poste active ? Suivez le parcours d’inscription en ligne.</p>
      <a className={styles.cta} href={vtcCpfEnrollmentHref}>M’inscrire avec le CPF <span aria-hidden="true">→</span></a>
      <a className={styles.link} href={vtcFundingHref}>Simuler mon financement</a>
    </div>
    <details>
      <summary>Autres financements et démarches</summary>
      <p>Pour une demande France Travail ou un paiement personnel en 3, 4 ou 10 fois, Cassandre étudie les possibilités avec vous.</p>
      <a className={styles.link} href="/contact?formation=vtc&objet=%C3%89tude%20de%20financement%20formation%20VTC">Étudier mon financement avec l’équipe</a>
      <a className={styles.link} href="/financements?formation=vtc">Comprendre les financements</a>
      <a className={styles.link} href="https://lidentitenumerique.laposte.fr/" target="_blank" rel="noopener noreferrer">Préparer mon Identité Numérique</a>
    </details>
  </aside>;
}
