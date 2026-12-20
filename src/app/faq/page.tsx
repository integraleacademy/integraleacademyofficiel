import { TeamPortrait } from '@/components/TeamPortrait';
import { TrainingActionLink } from '@/components/TrainingActionLink';
import { questionsByTopic } from '@/data/faq/catalogue';
import { findFaqTopic } from '@/data/faq/topics';
import { contactInfo } from '@/data/locations';
import { INFORMATION_REQUEST_URL } from '@/lib/contact-request';
import { createPageMetadata } from '@/lib/seo';
import { FaqDirectory } from './FaqDirectory';
import styles from './faq.module.css';

export const metadata = createPageMetadata('/faq');

export default async function FaqPage({ searchParams }: { searchParams: Promise<{ formation?: string | string[]; q?: string | string[] }> }) {
  const params = await searchParams;
  const formation = findFaqTopic(Array.isArray(params.formation) ? params.formation[0] : params.formation);
  const query = (Array.isArray(params.q) ? params.q[0] : params.q) ?? '';
  return <div className={styles.page}>
    <FaqDirectory key={JSON.stringify([formation, query])} initialFormation={formation} initialQuery={query} questions={questionsByTopic} />
    <section className={styles.contactBand} aria-labelledby="faq-contact-title">
      <div className={styles.bandInner}>
        <div>
          <div className={styles.people}><TeamPortrait person="cassandre" size={76} alt="" /><TeamPortrait person="aurelie" size={76} alt="" /></div>
          <h2 id="faq-contact-title">Une question sur<br /><em>votre situation&nbsp;?</em></h2>
          <p>Cassandre vous renseigne sur les formations professionnelles. Aurélie vous accompagne pour les BTS et l’alternance.</p>
        </div>
        <div className={styles.bandActions}>
          <a className={styles.contactButton} href="/contact#demande">Contacter l’équipe <span aria-hidden="true">↗︎</span></a>
          <a className={styles.standard} href={contactInfo.phoneHref}>{contactInfo.phone}</a>
          <span>Secrétariat téléphonique<br />{contactInfo.hours}</span>
          <TrainingActionLink className={styles.callback} href={INFORMATION_REQUEST_URL}>Prendre un RDV téléphonique</TrainingActionLink>
        </div>
      </div>
    </section>
  </div>;
}
