'use client';

import { useEffect, useState } from 'react';
import { courses, questions, type Course } from '@/lib/qualification/model';
import { statsUrl, type Summary } from '@/lib/qualification/progress';
import layout from '../demande-informations-formations/essai/trial.module.css';
import styles from './dashboard.module.css';

const percent = (n: number, total: number) => total ? Math.round(100 * n / total) + ' %' : '—';

export function Dashboard() {
  const [course, setCourse] = useState('');
  const [refresh, setRefresh] = useState(0);
  const [data, setData] = useState<Summary>();
  const [error, setError] = useState(false);
  const [time, setTime] = useState('');
  useEffect(() => {
    const controller = new AbortController();
    async function read() {
      try {
        const res = await fetch(statsUrl + (course ? '?formation=' + course : ''), { cache: 'no-store', signal: controller.signal });
        if (!res.ok) throw new Error();
        const value = await res.json();
        if (controller.signal.aborted) return;
        setData(value);
        setError(false);
        setTime(new Date().toLocaleTimeString('fr-FR', { timeZone: 'Europe/Paris' }));
      } catch {
        if (!controller.signal.aborted) setError(true);
      }
    }
    void read();
    const timer = setInterval(read, 15000);
    return () => { controller.abort(); clearInterval(timer); };
  }, [course, refresh]);

  const worst = data?.rows.filter(row => row.exits > 0).sort((a, b) => b.exits - a.exits)[0];
  return <div className={layout.shell} data-qualification>
    <header className={layout.header}><div>
      <a className={layout.brand} href="/"><span aria-hidden="true" />Intégrale Academy</a><span className={layout.test}>Site test</span>
    </div></header>
    <section className={styles.board}>
      <div className={styles.intro}>
        <h1>Suivi du formulaire</h1>
        <a href={'/demande-informations-formations' + (course ? '?formation=' + course : '')} target="_blank" rel="noopener noreferrer">Ouvrir un essai →</a>
      </div>
      <div className={styles.tools}>
        <select aria-label="Formation" value={course} onChange={event => { setData(undefined); setCourse(event.target.value); }}>
          <option value="">Toutes les formations</option>
          {(Object.keys(courses) as Course[]).map(id => <option key={id} value={id}>{courses[id][0]}</option>)}
        </select>
        <button type="button" onClick={() => setRefresh(n => n + 1)}>Actualiser</button>
        <span role="status">{error ? 'Actualisation impossible. Réessayez.' : data ? 'Mise à jour à ' + time + ' (Paris)' : 'Chargement…'}</span>
      </div>
      {data && <>
        <dl className={styles.cards}>{[
          ['Ouvertures', data.opened], ['En cours', data.active], ['Abandons', data.exits],
          ['Terminés', data.finished], ['Taux de finalisation', percent(data.finished, data.opened)],
        ].map(([label, count]) => <div key={label}><dt>{label}</dt><dd>{count}</dd></div>)}</dl>
        <div className={styles.panel}>
          <h2>À quelle question le parcours s’arrête-t-il ?</h2>
          {worst ? <p>L’étape « {questions[worst.field]} » concentre le plus d’abandons ({worst.exits} sur {worst.views} {worst.views > 1 ? 'passages' : 'passage'}).</p>
            : <p>{data.opened ? 'Aucun abandon enregistré sur cette sélection.' : 'Aucun essai pour le moment. Ouvrez le formulaire dans un nouvel onglet pour suivre votre premier parcours.'}</p>}
          <table>
            <thead><tr><th>Question ou champ</th><th>Vus</th><th>En cours</th><th>Abandons</th><th>Taux</th></tr></thead>
            <tbody>{data.rows.map(row => <tr key={row.field} data-hit={row.exits > 0}>
              <th scope="row">{questions[row.field]}</th><td data-label="Vus">{row.views}</td><td data-label="En cours">{row.active}</td>
              <td data-label="Abandons"><span>{row.exits}</span></td><td data-label="Taux">{percent(row.exits, row.views)}</td>
            </tr>)}</tbody>
          </table>
        </div>
      </>}
      <div className={styles.notes}>
        <p>Un parcours compte une fois par question affichée ou champ activé, même après un retour. Les questions déjà préremplies ou sans objet peuvent être sautées. Le filtre retient la dernière formation sélectionnée.</p>
        <p>Un abandon correspond à une sortie avant validation ou à 30 minutes sans changement de champ ou de question. Si le parcours reprend dans la même page, le compteur est corrigé. Le taux par ligne rapporte les abandons aux parcours passés par ce champ.</p>
        <p>Ces chiffres concernent uniquement les essais sur TEST. Seuls les 2 000 derniers parcours de moins de 7 jours sont conservés en mémoire. Le compteur repart à zéro au redémarrage du service. Aucune coordonnée ni réponse de qualification n’est enregistrée.</p>
      </div>
    </section>
  </div>;
}
