import { faqTopics, type FaqTopic } from '@/data/faq/topics';
import type { CatalogueQuestion } from '@/data/faq/catalogue';

type Catalogue = Record<FaqTopic, readonly CatalogueQuestion[]>;

function normalize(value: string) {
  return value.toLocaleLowerCase('fr').normalize('NFD').replace(/\p{M}/gu, '').replace(/œ/g, 'oe')
    .replace(/pas (?:encore )?(?:trouve )?d['’ ]entreprise/g, 'sans entreprise')
    .replace(/\bpole\s*emploi\b/g, 'france travail').replace(/francetravail/g, 'france travail')
    .replace(/\bespad\b/g, 'esp ad')
    .replace(/ssiap\s*([123])/g, 'ssiap $1').replace(/[^a-z0-9]+/g, ' ').trim();
}

const stopWords = new Set(('a ai aimerais au aux avec avez besoin c ca ce cette ces cherche chercher combien comment d dans de des dois du elle en ' +
  'encore est et etre faire faut il ils j je la le les leur l ma me mes mon n ne on ou par pas peut peux pour ' +
  'pendant proposez puis qu quand que quel quelle quelles quels qui s sa se si son suis sur t trouver un une vais voudrais voulez vous y').split(' '));

const synonyms = [
  ['prix', 'tarif', 'tarifs', 'cout', 'coute', 'couter', 'couteux', 'montant', 'cher', 'chere'],
  ['financement', 'financements', 'financer', 'finance', 'financable', 'financee'],
  ['hebergement', 'hebergements', 'heberger', 'heberge', 'hebergee', 'logement', 'logements', 'loger', 'loge', 'logee', 'habiter', 'dormir', 'dortoir', 'dortoirs', 'internat', 'internats', 'appart', 'apparts', 'appartement', 'appartements', 'studio', 'studios'],
  ['chambre', 'chambres'],
  ['residence', 'residences'],
  ['aide', 'aides'],
  ['loyer', 'loyers'],
  ['proximite', 'proche', 'proches', 'pres'],
  ['repas', 'manger', 'dejeuner', 'cantine'],
  ['parking', 'stationner', 'stationnement', 'garer'],
  ['salaire', 'remuneration', 'paye', 'payee', 'toucher'],
  ['candidature', 'candidatures', 'candidater', 'postuler', 'candidate'],
  ['formateur', 'formateurs', 'formatrice', 'formatrices'],
  ['employeur', 'entreprise', 'entreprises', 'employeurs'],
  ['brochure', 'brochures', 'plaquette', 'plaquettes'],
  ['repasser', 'rattrapage', 'echoue', 'rate'],
  ['handicap', 'handicape', 'handicapee', 'pmr', 'accessibilite'],
  ['dates', 'date', 'calendrier', 'planning'],
  ['distance', 'distanciel', 'teleformation', 'visio', 'visioconference', 'zoom'],
  ['gratuit', 'gratuite', 'gratuits', 'gratuites'],
];
const aliases = new Map(synonyms.flatMap(group => group.map(word => [word, group[0]] as const)));

function words(value: string) {
  return normalize(value).split(' ').filter(Boolean);
}

function indexText(value: string) {
  return Array.from(new Set(words(value).flatMap(word => [word, aliases.get(word) ?? word])));
}

export function createFaqIndex(catalogue: Catalogue) {
  const btsSpecialties = faqTopics.filter(topic => topic.id.startsWith('bts-')).map(topic => topic.id.slice(4)).join(' ');
  return faqTopics.map(topic => ({
    topic,
    context: indexText([topic.id, topic.label, topic.family, topic.id === 'bts' ? btsSpecialties : ''].join(' ')),
    entries: catalogue[topic.id].map(item => ({
      item,
      title: indexText(item.q),
      answer: indexText([item.a, ...(item.links ?? []).map(link => link.label)].join(' ')),
    })),
  }));
}

function includesTerm(tokens: string[], term: string) {
  return tokens.some(token => token === term || (term.length >= 3 && token.startsWith(term)));
}

export function searchFaqIndex(index: ReturnType<typeof createFaqIndex>, selected: FaqTopic | undefined, query: string) {
  if (!query.trim()) {
    return index.filter(group => !selected || group.topic.id === selected)
      .map(({ topic, entries }) => ({ topic, items: entries.map(entry => entry.item) }));
  }
  const tokens = words(query);
  const meaningful = tokens.filter(word => !stopWords.has(word));
  const terms = [...new Set((meaningful.length ? meaningful : tokens).map(token => aliases.get(token) ?? token))];
  if (!terms.length) return [];
  const selectedFamily = index.find(group => group.topic.id === selected)?.topic.family;

  const groups = index.map(({ topic, context, entries }) => {
    const matches = entries.map(({ item, title, answer }) => {
      let score = 0;
      for (const term of terms) {
        if (includesTerm(title, term)) score += 12;
        else if (includesTerm(context, term)) score += 5;
        else if (includesTerm(answer, term)) score += 2;
        else return { item, score: 0 };
      }
      return { item, score };
    }).filter(match => match.score > 0).sort((a, b) => b.score - a.score);
    // Une rubrique privilégiée départage les résultats proches. Un mot dans la question vaut 12 points.
    const relevance = (matches[0]?.score ?? 0) + (topic.id === selected ? 6 : 0);
    return { topic, matches, relevance };
  }).filter(group => group.matches.length).sort((a, b) =>
    b.relevance - a.relevance ||
    Number(b.topic.id === selected) - Number(a.topic.id === selected) ||
    Number(b.topic.family === selectedFamily) - Number(a.topic.family === selectedFamily)
  );

  const seen = new Set<string>();
  return groups.map(({ topic, matches }) => ({
    topic,
    items: matches.map(match => match.item).filter(item => {
      const key = JSON.stringify([item.q, item.a]);
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    }),
  })).filter(group => group.items.length);
}

export function findFaqGroups(questions: Catalogue, selected: FaqTopic | undefined, query: string) {
  return searchFaqIndex(createFaqIndex(questions), selected, query);
}
