import type { PresentationDossier } from '@/data/presentation-dossiers';

// Four 2027 covers include a fixed session count in the artwork. Only the
// catalogue has current totals. Elsewhere, point to the calendar in the PDF.
export function BrochureCalendarLabel({ calendar }: { calendar?: PresentationDossier['coverCalendar'] }) {
  return <svg viewBox="0 0 540 766" aria-hidden="true">
    <rect x="194" y="641" width="149" height="58" fill="#08162f" />
    <text x="202" y="666" fontSize="21" fontWeight="bold" fill="#fff">
      {calendar?.count ? calendar.count + (calendar.count === 1 ? ' session' : ' sessions') : 'Calendrier'}
    </text>
    <text x="202" y="689" fontSize="12" fill="#d6e4ef">{calendar?.count ? 'en ' + calendar.years : 'en page 6'}</text>
  </svg>;
}
