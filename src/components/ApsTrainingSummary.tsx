import styles from './ApsTrainingSummary.module.css';

export function ApsTrainingSummary({ location }: { location: string }) {
  return <dl data-session-details className={styles.facts} aria-label="La formation APS en bref">
    <div className={styles.fact}>
      <dt>Certification</dt>
      <dd>
        <strong>TFP APS</strong>
        <span>Titre à finalité professionnelle</span>
        <small>Niveau 3 (CAP / BEP) · RNCP 36648</small>
      </dd>
    </div>
    <div className={styles.fact}>
      <dt>Durée et format</dt>
      <dd>
        <strong>175 heures</strong>
        <span>À distance et en présentiel</span>
      </dd>
    </div>
    <div className={styles.fact}>
      <dt>Secourisme</dt>
      <dd>
        <strong>SST inclus</strong>
        <span>Sauveteur secouriste du travail</span>
      </dd>
    </div>
    <div className={styles.fact}>
      <dt>Lieu de formation</dt>
      <dd><strong>{location}</strong></dd>
    </div>
  </dl>;
}
