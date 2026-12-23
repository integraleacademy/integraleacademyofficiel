/** The same decision tree runs in the UI and on the trial server. */
export type Agent = 'cassandre' | 'aurelie';
export type Course = {
  code: string; label: string; group: string; path: string; places: string[]; agent: Agent;
  note?: string; price?: string;
};
export type Session = {
  id: string; code: string; place: string; start: string; label: string; price: string;
  detail: string; full: boolean; formula?: string;
};
export type RequestData = {
  course: string; reason: string; place: string; when: string; funding: string; france: string;
};
export const emptyProject: RequestData = {course: '', reason: '', place: '', when: '', funding: '', france: ''};
export const agents = { cassandre: 'Cassandre', aurelie: 'Aurélie' };
export const reasons: Record<string, string> = {
  apply: 'Je souhaite m’inscrire', compare: 'J’hésite entre formation initiale et VAE',
  advice: 'J’ai besoin de conseils pour choisir', money: 'J’ai une question sur le financement',
  info: 'Je cherche les dates et les tarifs', support: 'Je suis déjà inscrit',
};
export const horizons: Record<string, string> = {
  next: 'Dès la prochaine session', soon: 'Dans les trois mois', later: 'Dans plus de trois mois', unsure: 'Je ne sais pas encore',
};
export const funding: Record<string, string> = {
  cpf: 'CPF', perso: 'Financement personnel', ft: 'France Travail', company: 'Employeur ou OPCO',
  mixed: 'Plusieurs financements', alternance: 'Alternance', unknown: 'À étudier ensemble',
};
export const france: Record<string, string> = {
  first: 'Je prépare ma demande', quote: 'Mon conseiller France Travail me demande un devis',
  pending: 'J’attends une réponse', refused: 'Je cherche une autre solution',
};
export const other = 'Une autre ville';
export const flexible = 'À définir ensemble';
export const areas = { paris: 'Paris 2ᵉ', puget: 'Puget-sur-Argens', remote: 'À distance', video: 'Visioconférence', coast: 'Côte d’Azur' };
// The programme code selects the course. Its public URL may instead point to a comparison page.
export function courseForPlanning(courses: Course[], code: string, pageUrl: string, slug: string) {
  const match=courses.find(c=>c.code===code);
  if(match)return match;
  const byPage=courses.find(c=>c.path===pageUrl);
  if(byPage?.code==='DESP')return courses.find(c=>c.code==='DESP_INIT');
  return byPage || courses.find(c=>c.code==='bts/'+slug.replace(/^bts-/,''));
}
export function optionsFor(item: Course, place: string, sessions: Session[]) {
  return sessions.filter(s => s.code === item.code && (place === flexible || place === other || !place ||
    s.place === flexible || s.place === place || (place === areas.video && item.group === 'BTS en alternance')));
}
export function resolveSession(item: Course, p: RequestData, sessions: Session[]) {
  const available = optionsFor(item, p.place, sessions).filter(s => !s.full);
  return p.when === 'next' ? available[0] : available.find(s => s.id === p.when);
}
export function questionsComplete(item: Course | undefined, p: RequestData, dates: Session[]) {
  if (!item || item.code !== p.course || !Object.hasOwn(reasons, p.reason)) return false;
  if (p.reason === 'support' || p.reason === 'info') return false;
  if (p.reason === 'compare' && !item.code.startsWith('DESP')) return false;
  if (p.place === other || ![...item.places, flexible].includes(p.place)) return false;
  if (!Object.hasOwn(horizons, p.when) && !resolveSession(item,p,dates)) return false;
  if (!Object.hasOwn(funding, p.funding)) return false;
  return p.funding === 'ft' ? Object.hasOwn(france, p.france) : !p.france;
}
export function routeFor(p: RequestData, session: Session | undefined, firstSlot?: string) {
  if (p.reason === 'support') return 'support';
  if (p.reason === 'info') return 'info';
  if (p.place === other) return 'locations';
  if (session && (!firstSlot || session.start <= firstSlot.slice(0,10))) return 'priority';
  if (p.when === 'later' && !['cpf','perso','mixed'].includes(p.funding) && p.reason === 'apply') return 'later';
  return firstSlot ? 'calendar' : 'callback';
}
export function describeDate(day: string, short = false) {
  return new Date(day.slice(0,10)+'T12:00:00Z').toLocaleDateString('fr-FR', {
    timeZone:'Europe/Paris', weekday:short?'short':'long', day:'numeric', month:short?'short':'long',
    year:short?undefined:'numeric',
  });
}
export function describeSlot(key: string) {
  return describeDate(key)+' à '+key.slice(11,16).replace(':',' h ');
}
export function dateInParis(now: Date) {
  return new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Paris',year:'numeric',month:'2-digit',day:'2-digit'}).format(now);
}
export function cleanPhone(phone: string) {
  return phone.trim().replace(/[\s.()\-]/g, '').replace(/^00/, '+').replace(/^0(?=[1-9]\d{8}$)/, '+33').replace(/^\+330/, '+33');
}
export function correctContact(name: string, email: string, phone: string) {
  return name.trim().length >= 2 && name.length <= 100 && email.length <= 160 &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) &&
    /^\+(?:33[1-9]\d{8}|(?!33)[1-9]\d{7,14})$/.test(cleanPhone(phone));
}
export function summary(item: Course, p: RequestData, session?: Session) {
  return {
    formation:item.label, objet:reasons[p.reason],
    parcours:p.reason==='compare'?'Initial ou VAE à préciser':item.code==='DESP_VAE'?'VAE':item.code==='DESP_INIT'?'Initial':undefined,
    lieu:p.place === flexible && session ? session.place : p.place,
    dates:session?.label || horizons[p.when], session:session?.id, financement:funding[p.funding],
    franceTravail:p.funding==='ft'?france[p.france]:undefined, conseillere:agents[item.agent],
  };
}
