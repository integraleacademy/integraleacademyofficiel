'use client';

import Image from 'next/image';
import { useEffect, useMemo, useRef, useState, type MouseEvent } from 'react';
import { FAQ } from '@/components/FAQ';
import { PlanningIcon, type PlanningIconName } from '@/components/PlanningIcon';
import { faqHref, faqTopics, findFaqTopic, type FaqTopic } from '@/data/faq/topics';
import type { CatalogueQuestion } from '@/data/faq/catalogue';
import { createFaqIndex, searchFaqIndex } from '@/lib/faq-search';
import { serializeJsonLd } from '@/lib/seo';
import styles from './faq.module.css';

const practicalTopics: { id: FaqTopic; label: string; icon: PlanningIconName }[] = [
  { id: 'general', label: 'Choisir ma formation', icon: 'book' },
  { id: 'candidature', label: 'Candidature et inscription', icon: 'check' },
  { id: 'financements', label: 'Prix et financements', icon: 'briefcase' },
  { id: 'apprentissage', label: 'Mon alternance', icon: 'people' },
  { id: 'cnaps', label: 'Démarches CNAPS', icon: 'check' },
  { id: 'campus', label: 'Vie au centre de formation et à distance', icon: 'location' },
  { id: 'accessibilite', label: 'Handicap et aménagements', icon: 'people' },
  { id: 'examens', label: 'Examens et attestations', icon: 'calendar' },
  { id: 'entreprises', label: 'Je suis une entreprise', icon: 'briefcase' },
];

const courseFamilies: { family: (typeof faqTopics)[number]['family']; name: string; icon: PlanningIconName; color: string }[] = [
  { family: 'Sécurité', name: 'Sécurité privée', icon: 'check', color: 'blue' },
  { family: 'Incendie et secourisme', name: 'Incendie et secourisme', icon: 'people', color: 'clay' },
  { family: 'Transport', name: 'Chauffeur VTC', icon: 'location', color: 'purple' },
  { family: 'BTS en alternance', name: 'BTS en alternance', icon: 'book', color: 'green' },
  { family: 'Bachelors et mastères', name: 'Bachelors et mastères', icon: 'screen', color: 'ochre' },
  { family: 'Titres professionnels', name: 'Titres professionnels', icon: 'briefcase', color: 'teal' },
];
const shortcuts: { label: string; topic?: FaqTopic; query?: string }[] = [
  { label: 'CPF', topic: 'financements', query: 'CPF' },
  { label: 'Candidature BTS', topic: 'candidature', query: 'BTS' },
  { label: 'Carte CNAPS', topic: 'cnaps' },
  { label: 'Hébergement', topic: 'campus', query: 'hébergement' },
];

type Props = {
  initialFormation?: FaqTopic;
  initialQuery: string;
  questions: Record<FaqTopic, readonly CatalogueQuestion[]>;
};
type Browse = (event: MouseEvent<HTMLAnchorElement>, topic?: FaqTopic, search?: string) => void;

function DirectoryCards({ browse }: { browse: Browse }) {
  return <section id="par-formation" className={styles.courses} aria-labelledby="faq-courses-title">
    <div className={styles.container}>
      <h2 id="faq-courses-title">Les questions <em>par formation</em></h2>
      <div className={styles.courseGrid}>{courseFamilies.map(({ family, name, icon, color }) => {
        const topics = faqTopics.filter(topic => topic.family === family);
        const heading = <><span className={styles.courseIcon}><PlanningIcon name={icon} /></span><span>{name}</span></>;
        if (topics.length === 1) return <a className={styles.courseSingle} data-color={color} key={family}
          href={faqHref(topics[0].id) + '#reponses'} onClick={event => browse(event, topics[0].id)}>
          {heading}<PlanningIcon name="arrow" className={styles.courseArrow} />
        </a>;
        return <details key={family} className={styles.courseCard} data-color={color}>
          <summary>{heading}<span className={styles.chevron} aria-hidden="true" /></summary>
          <ul>{topics.map(topic => <li key={topic.id}><a href={faqHref(topic.id) + '#reponses'} onClick={event => browse(event, topic.id)}>
            {topic.label}<span aria-hidden="true">↗︎</span>
          </a></li>)}</ul>
        </details>;
      })}</div>
    </div>
  </section>;
}

export function FaqDirectory({ initialFormation, initialQuery, questions }: Props) {
  const [formation, setFormation] = useState(initialFormation);
  const [query, setQuery] = useState(initialQuery);
  const results = useRef<HTMLElement>(null);
  const index = useMemo(() => createFaqIndex(questions), [questions]);
  const searching = Boolean(query.trim());
  const filtered = Boolean(formation || searching);
  const groups = useMemo(() => filtered ? searchFaqIndex(index, formation, query) : [], [index, filtered, formation, query]);
  const featured = useMemo(() => Object.values(questions).flat().filter(item => item.featured), [questions]);
  const catalogueSize = useMemo(() => new Set(Object.values(questions).flat().map(item => JSON.stringify([item.q, item.a]))).size, [questions]);
  const total = groups.reduce((count, group) => count + group.items.length, 0);
  const selected = faqTopics.find(topic => topic.id === formation);
  const countLabel = total === 1 ? '1 réponse' : total + ' réponses';
  const heading = searching ? (total ? 'Résultats de recherche' : 'Aucune réponse trouvée') : selected?.label ?? 'Par où commencer ?';

  useEffect(() => {
    function restore() {
      const params = new URLSearchParams(window.location.search);
      setFormation(findFaqTopic(params.get('formation')));
      setQuery(params.get('q') ?? '');
    }
    window.addEventListener('popstate', restore);
    return () => window.removeEventListener('popstate', restore);
  }, []);

  function update(topic: FaqTopic | undefined, text: string, push: boolean, jump: boolean) {
    setFormation(topic);
    setQuery(text);
    const href = faqHref(topic, text) + (jump ? '#reponses' : '');
    if (href !== window.location.pathname + window.location.search + window.location.hash) {
      if (push) window.history.pushState(null, '', href);
      else window.history.replaceState(null, '', href);
    }
    if (jump) requestAnimationFrame(() => {
      results.current?.focus({ preventScroll: true });
      results.current?.scrollIntoView({ block: 'start' });
    });
  }

  const browse: Browse = (event, topic, text = '') => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    update(topic, text, true, true);
  };

  const schemaItems = searching ? [] : selected ? questions[selected.id] : featured;
  return <>
    {!!schemaItems.length && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd({
      '@context': 'https://schema.org', '@type': 'FAQPage',
      mainEntity: schemaItems.map(item => ({ '@type': 'Question', name: item.q, acceptedAnswer: { '@type': 'Answer', text: item.a } })),
    }) }} />}
    <header className={styles.hero}>
      <div className={styles.heroInner}>
        <div className={styles.heroCopy}>
          <nav className={styles.crumb} aria-label="Fil d’Ariane"><a href="/">Accueil</a><span aria-hidden="true">/</span><span>Questions fréquentes</span></nav>
          <h1>Vos questions,<br /><em>nos réponses.</em></h1>
          <p>Retrouvez les démarches, les conditions d’entrée et les informations pratiques pour votre formation.</p>
          <form action="/faq#reponses" method="get" role="search" aria-label="Rechercher dans la FAQ" className={styles.searchBox}
            onSubmit={event => { event.preventDefault(); update(formation, query, false, true); }}>
            {formation && <input type="hidden" name="formation" value={formation} />}
            <label htmlFor="faq-search" className="sr-only">Rechercher dans toute la FAQ</label>
            <PlanningIcon name="search" className={styles.searchIcon} />
            <input id="faq-search" type="search" name="q" value={query} autoComplete="off" placeholder={selected ? 'Rechercher dans toute la FAQ…' : 'Écrivez votre question…'} onChange={event => update(formation, event.target.value, !query, false)} />
            <button type="submit" className={styles.searchButton}><span>Rechercher</span><PlanningIcon name="arrow" /></button>
          </form>
          {searching && <a className={styles.jumpSearch} href="#reponses"
            onClick={event => browse(event, formation, query)}>{total ? 'Voir ' + (total === 1 ? 'la réponse' : 'les ' + total + ' réponses') : 'Aucun résultat · Voir les options'} <span aria-hidden="true">↓</span></a>}
          <div className={styles.shortcuts} aria-label="Accès rapides">{shortcuts.map(({ label, topic, query: text }) =>
            <a key={label} href={faqHref(topic, text) + '#reponses'} onClick={event => browse(event, topic, text)}>{label}</a>)}</div>
        </div>
        <div className={styles.art}>
          <div className={styles.artFrame}>
            <Image src="/images/illustrations-2026/campus-accompagnement.webp" width={1536} height={1024}
              alt="Une conseillère formation Intégrale Academy échange avec deux candidats autour de leur projet de formation." sizes="(max-width: 760px) 92vw, (max-width: 1440px) 40vw, 555px" priority />
          </div>
          <a className={styles.artLink} href="/contact#coordonnees"><span className={styles.onlineIcon}><PlanningIcon name="people" /></span>Parler à l’équipe<span aria-hidden="true">↗︎</span></a>
        </div>
      </div>
    </header>

    <div className={styles.directory}>
      <aside className={styles.sidebar} aria-label="Parcourir la FAQ">
        <h2>Par démarche</h2>
        <nav className={styles.sideNav} aria-label="Questions par démarche">
          {practicalTopics.map(({ id, label, icon }) => <a key={id} href={faqHref(id) + '#reponses'} onClick={event => browse(event, id)}
            aria-current={formation === id ? 'page' : undefined}><PlanningIcon name={icon} /><span>{label}</span></a>)}
        </nav>
        <form action="/faq#reponses" method="get" className={styles.topicFilter} onSubmit={event => {
          event.preventDefault();
          const choice = new FormData(event.currentTarget).get('formation');
          update(findFaqTopic(String(choice ?? '')), query, true, true);
        }}>
          {query && <input type="hidden" name="q" value={query} />}
          <label htmlFor="faq-formation">{searching ? 'Privilégier une rubrique' : 'Filtrer par rubrique'}</label>
          <div><select id="faq-formation" name="formation" key={formation ?? 'all'} defaultValue={formation ?? ''}>
            <option value="">Toutes les rubriques</option>
            {[...new Set(faqTopics.map(topic => topic.family))].map(family => <optgroup key={family} label={family}>
              {faqTopics.filter(topic => topic.family === family).map(topic => <option key={topic.id} value={topic.id}>{topic.label}</option>)}
            </optgroup>)}
          </select><button type="submit" aria-label="Afficher les réponses de la rubrique"><PlanningIcon name="arrow" /></button></div>
        </form>
        <a className={styles.byCourse} href="#par-formation"><PlanningIcon name="book" /> Questions par formation <span aria-hidden="true">↓</span></a>
      </aside>

      <section ref={results} id="reponses" tabIndex={-1} aria-labelledby="faq-results-title" className={styles.results}>
        <div className={styles.resultsHead}>
          <div><h2 id="faq-results-title">{heading}</h2>
            <p className={styles.summaryText} aria-live="polite" aria-atomic="true">{filtered ?
              countLabel + (searching ? ' pour « ' + query.trim() + ' » dans toute la FAQ.' : '') :
              'Une première sélection parmi nos ' + catalogueSize + ' réponses.'}
              {searching && selected && total > 0 && !groups.some(group => group.topic.id === formation) &&
                <span>Les réponses ci-dessous proviennent d’autres rubriques que « {selected.label} ».</span>}
            </p>
          </div>
          {filtered && <a className={styles.reset} href="/faq#reponses" onClick={event => browse(event)}>Tout effacer <span aria-hidden="true">×</span></a>}
        </div>

        {!filtered && <FAQ theme="gold" items={featured} />}
        {filtered && !total && <div className={styles.empty}>
          <span className={styles.emptyIcon}><PlanningIcon name="search" /></span>
          <p>Essayez le nom de votre formation ou un autre mot-clé.</p>
          <a href="/contact#demande">Poser ma question à l’équipe <span aria-hidden="true">↗︎</span></a>
        </div>}
        {groups.map(({ topic, items }, groupIndex) => <div key={topic.id} className={styles.matchGroup}>
          {searching && <h3>{topic.label}</h3>}
          <FAQ theme="gold" items={items} openFirst={searching && groupIndex === 0} />
        </div>)}
        {!filtered && <a className={styles.textLink} href="#par-formation">Chercher dans ma formation <span aria-hidden="true">↓</span></a>}
      </section>
    </div>
    <DirectoryCards browse={browse} />
  </>;
}
