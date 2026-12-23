'use client';

import { isBtsCoursePath } from '@/lib/bts-paths';
import { isUpcomingCoursePath } from '@/data/upcoming-trainings';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { faqHref, faqTopics, type FaqTopic } from '@/data/faq/topics';
import type { FAQTheme } from './FAQ';
import styles from './FaqDirectoryLink.module.css';

type Props = { embedded?: boolean; compact?: boolean; id?: string; topicId?: FaqTopic; theme?: FAQTheme };

export function FaqDirectoryLink({ embedded = false, compact = false, id, topicId, theme = 'gold' }: Props) {
  const path = usePathname()?.replace(/\/+$/, '') || '/';
  if (path === '/rdv' || path.startsWith('/rdv/')) return null;
  if ((!embedded && (isBtsCoursePath(path) || isUpcomingCoursePath(path) || path === '/centres' || path === '/club-partenaires')) || path === '/faq' || path === '/gestion' || path.startsWith('/admin')) return null;
  const topic = faqTopics.find(item => topicId ? item.id === topicId : item.path === path);
  if (!embedded && topic && topic.id !== 'bts') return null;

  const related = topic?.id ?? (path.startsWith('/financements/') ? 'financements' : path === '/dossiersbts' ? 'bts' : undefined);
  const filter = related === 'general' ? undefined : related;
  const label = faqTopics.find(item => item.id === filter)?.label;

  return <aside id={id ?? (embedded ? undefined : 'questions-frequentes')} className={styles.section} data-entry-theme={theme} data-compact={compact || undefined} aria-label="Accès aux questions fréquentes">
    <div className={styles.inner}>
      <div className={styles.copy}>
        <span className={styles.symbol} aria-hidden="true">?</span>
        <div>
          <h2 className={styles.title}>Questions <em>fréquentes</em></h2>
          <p>{label ? <>Retrouvez les réponses de la rubrique <strong>{label}</strong>.</> : 'Admission, financement, déroulement des cours… Retrouvez les réponses de notre équipe.'}</p>
        </div>
      </div>
      <Link href={faqHref(filter)} className={styles.action} aria-label={label ? `Consulter la FAQ · ${label}` : 'Consulter la FAQ'}>
        Consulter la FAQ <span aria-hidden="true">→</span>
      </Link>
    </div>
  </aside>;
}
