import sessions from './parcours-securite-2027.json';
import { ADMISSIONS_URL } from './admissions';
import { applicationUrl } from './parcours-alternance';

export const alternanceSessions = sessions.map(session => ({
  ...session,
  id: 'parcours-securite-' + session.key,
  registrationUrl: applicationUrl + '?session=' + session.key,
  planningUrl: ADMISSIONS_URL + 'parcoursalternance/planning/' + session.key + '.pdf',
}));

export const poeiSessions = [
  { id: 'poei-janvier-2027', startDate: '2027-01-11', endDate: '2027-04-12', label: '11 janvier au 12 avril 2027' },
  { id: 'poei-septembre-2027', startDate: '2027-09-21', endDate: '2027-12-22', label: '21 septembre au 22 décembre 2027' },
];
