export const trainingDatesHref = '#dates-tarifs';

export function trainingSessionAction(full: boolean, sessionCount: number, defaultAction: { href: string; label: string }) {
  if (!full) return defaultAction;
  if (sessionCount > 1) return { href: trainingDatesHref, label: 'Voir les prochaines sessions' };
  return { href: defaultAction.href, label: 'Être alerté de la prochaine session' };
}
