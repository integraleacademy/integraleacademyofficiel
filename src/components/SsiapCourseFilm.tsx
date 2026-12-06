import { LocalCourseFilm } from './LocalCourseFilm';

export function SsiapCourseFilm() {
  return (
    <LocalCourseFilm film="ssiap-1" label="SSIAP 1" title="Devenir agent de sécurité incendie" duration="30 s" assetVersion={6} transcriptId="ssiap-film-transcript">
      À Puget-sur-Argens, la formation SSIAP 1 prépare au métier d’agent de sécurité incendie.
      Vous vérifiez les issues de secours en ronde et localisez les alarmes au poste de sécurité. En exercice, vous intervenez sur un départ de feu.
      Vous apprenez à guider l’évacuation et à accueillir les secours. Inscrivez-vous en SSIAP 1. Contactez Intégrale Academy au 04 22 47 07 68.
    </LocalCourseFilm>
  );
}
