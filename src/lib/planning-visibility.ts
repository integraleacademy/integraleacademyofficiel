// Les fiches restent accessibles en dehors du planning.
export function isVisibleOnPlanning(training?: { slug?: string; pageUrl?: string } | null) {
  return training?.slug !== 'poei' && training?.slug !== 'parcoursalternance'
    && training?.pageUrl !== '/entreprises#poei' && training?.pageUrl !== '/parcoursalternance';
}

export function isTrainingLinkVisible(pathname: string | null, href: string) {
  return pathname?.replace(/\/+$/, '') !== '/planning' || isVisibleOnPlanning({ pageUrl: href });
}
