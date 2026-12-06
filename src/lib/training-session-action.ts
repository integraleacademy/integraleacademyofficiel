export const trainingDatesHref = '#dates-tarifs';

export function trainingSessionAction(full: boolean, sessionCount: number, defaultAction: { href: string; label: string }, item: 'exam' | 'session' = 'session') {
  if (!full) return defaultAction;
  if (sessionCount > 1) return { href: trainingDatesHref, label: item === 'exam' ? 'Voir les prochains examens' : 'Voir les prochaines sessions' };
  return { href: defaultAction.href, label: item === 'exam' ? 'Être alerté du prochain examen' : 'Être alerté de la prochaine session' };
}
