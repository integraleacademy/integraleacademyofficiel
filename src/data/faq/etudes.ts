import { professionalTitleApplicationUrl } from '../admissions';
import { announcedCourseContent } from '../announced-course-content';
import { RNCP_REVIEW_STATUS } from '../certification-status';
import { upcomingCourseName, upcomingCoursePages } from '../upcoming-trainings';

const dms = { href: '/bachelors/dms#admission', label: 'Consulter les admissions du Bachelor DMS' };
const eirc = { href: '/bachelors/eirc', label: 'Voir le Bachelor EIRC' };
const cpiaa = { href: '/masteres/chef-de-produit-ia', label: 'Voir le mastère Chef de produit IA' };
const eiag = { href: '/masteres/ingenierie-ia-generative', label: 'Voir le mastère Ingénierie de l’IA générative' };
const titres = { href: '/#titres-professionnels', label: 'Comparer les titres professionnels' };

export const dmsQuestions = [
  {
    q: 'Quels diplômes vais-je préparer en Bachelor DMS ?',
    a: 'Vous préparez en un an d’alternance le titre de Directeur d’entreprise de sécurité privée et le SSIAP 3, diplôme de chef de service de sécurité incendie. Chaque qualification a ses propres épreuves et sa propre décision de jury.',
    links: [{ href: '/bachelors/dms', label: 'Voir le programme du Bachelor DMS' }, { href: 'https://www.francecompetences.fr/recherche/rncp/40552/', label: 'Consulter la fiche du titre de directeur' }],
  },
  {
    q: 'Puis-je candidater au Bachelor DMS après mon BTS MOS ?',
    a: 'Oui. Le BTS MOS ou un autre diplôme de niveau 5 (bac +2) permet de candidater. Une autre voie existe avec un bac ou équivalent et trois ans d’expérience en sécurité privée en équivalent temps plein. L’école vérifie également les conditions propres au DESP et au SSIAP 3, dont les justificatifs CNAPS et de secourisme.',
    links: [dms],
  },
  {
    q: 'Où ont lieu les cours et quand ouvre la candidature au Bachelor DMS ?',
    a: 'Les candidatures pour la rentrée de septembre 2027 sont annoncées à partir du 10 janvier 2027. Les cours ont lieu à Puget-sur-Argens. Le calendrier du bachelor distingue les semaines de DESP, de SSIAP 3 et les périodes en entreprise, pour que votre employeur puisse organiser votre présence.',
    links: [dms],
  },
  {
    q: 'Vais-je payer les deux formations si je fais le Bachelor DMS en apprentissage ?',
    a: 'Les deux préparations font partie du parcours DMS en apprentissage. Vous avez 0 € de frais de scolarité pour le parcours couvert par le contrat. L’entreprise et le CFA s’occupent de sa prise en charge.',
    links: [dms],
  },
];

export const eircQuestions = [
  {
    q: 'À quel métier prépare le Bachelor EIRC ?',
    a: 'Vous vous orientez vers l’analyse des cybermenaces pour aider une organisation à se protéger. Le travail consiste à recouper des informations, reconstituer la chronologie d’un incident et rédiger une synthèse compréhensible pour les équipes de sécurité.',
    links: [eirc],
  },
  {
    q: 'Le Bachelor EIRC a-t-il déjà un numéro RNCP ?',
    a: 'Le projet vise le niveau 6 (bac +3). ' + RNCP_REVIEW_STATUS + ' La fiche du parcours indique son statut. Si une reconnaissance est indispensable pour votre projet, vérifiez l’enregistrement au moment de votre candidature.',
    links: [eirc],
  },
  {
    q: 'Comment préparer ma candidature au Bachelor EIRC ?',
    a: 'La rentrée est annoncée pour septembre 2027. Présentez à l’équipe vos études, vos expériences en informatique, en veille ou en analyse, ainsi qu’un exemple de travail dont vous pouvez expliquer les conclusions. La fiche du bachelor permet de demander les conditions d’entrée et le calendrier de candidature.',
    links: [{ href: '/bachelors/eirc#admission', label: 'Demander les modalités de candidature EIRC' }],
  },
];

export const mastersQuestions = [
  {
    q: 'Quel mastère choisir entre chef de produit IA et ingénierie de l’IA générative ?',
    a: 'Le mastère Chef de produit IA et automatisation convient si vous aimez comprendre les besoins des utilisateurs, choisir les fonctionnalités et piloter le travail d’une équipe. Le mastère Ingénierie de l’IA générative vise la conception, le développement et l’évaluation technique d’applications qui utilisent des modèles génératifs.',
    links: [cpiaa, eiag],
  },
  {
    q: 'Où et quand les deux mastères en intelligence artificielle sont-ils prévus ?',
    a: 'La rentrée des deux parcours en alternance est annoncée pour septembre 2027, à Paris et à Puget-sur-Argens. Indiquez le mastère et le campus qui vous intéressent pour obtenir le calendrier détaillé. Les deux projets de certification visent le niveau 7 et leur enregistrement au RNCP est en cours d’instruction.',
    links: [cpiaa, eiag],
  },
];

export const titleQuestions = [
  {
    q: 'Quels titres professionnels peut-on préparer en alternance ?',
    a: 'Six titres professionnels sont proposés à Puget-sur-Argens pour la rentrée de septembre 2027. Vous pouvez vous former à la paie, aux ressources humaines, au secrétariat médico-administratif, à l’accueil, à la vidéoprotection ou préparer le titre de Formateur professionnel d’adultes (FPA).',
    links: [titres, { href: '/titres-professionnels/formateur-professionnel-adultes', label: 'Découvrir le titre FPA' }],
  },
  {
    q: 'Comment candidater à un titre professionnel sans avoir encore d’employeur ?',
    a: 'Cliquez sur « Candidater » sur la fiche du métier. Le portail présélectionne votre titre professionnel. Vous pouvez déposer votre dossier pour septembre 2027 pendant votre recherche d’entreprise.',
    links: [titres],
  },
  {
    q: 'Comment choisir entre assistant RH, gestionnaire de paie et chargé d’accueil ?',
    a: 'En paie, vous transformez les heures, absences et primes en bulletins de salaire. En ressources humaines, vous suivez les dossiers des salariés, les recrutements et la formation. À l’accueil, vous orientez les visiteurs et traitez des demandes administratives pour plusieurs services. Partez de ce que vous aimeriez faire au quotidien.',
    links: [titres],
  },
  {
    q: 'Un titre professionnel se prépare-t-il sans frais de scolarité ?',
    a: 'Oui, en contrat d’apprentissage. Vous êtes salarié de l’entreprise et les frais pédagogiques du parcours sont pris en charge dans le cadre du contrat. Pour organiser votre budget, pensez aussi aux déplacements entre votre domicile, votre employeur et l’école.',
  },
  {
    q: 'Le niveau indiqué sur un titre professionnel est-il le niveau à avoir pour candidater ?',
    a: 'Le niveau de certification indique le niveau obtenu en cas de réussite. Pour savoir si vous pouvez entrer en formation, consultez la rubrique « Candidature et admission » de la fiche du titre. Elle précise comment présenter votre parcours et les exigences liées au métier.',
    links: [titres],
  },
];

const titleAdvice = {
  'tp-formateur-professionnel-adultes': {
    day: 'Vous préparez des ateliers à partir de situations de travail, faites pratiquer les participants et adaptez vos explications aux difficultés observées. Vous accompagnez aussi les apprenants à distance.',
    placement: 'Contactez les organismes de formation, les CFA ou les services formation des entreprises de votre secteur. Demandez si vous pourrez préparer et animer des séances auprès d’adultes avec un tuteur.',
    exam: 'Vous analysez une situation vécue, passez un entretien technique puis présentez les quatre chapitres de votre dossier technique au jury. Un entretien final complète les épreuves.',
  },
  'tp-gestionnaire-de-paie': {
    day: 'Vous rassemblez les heures travaillées, les absences et les primes, puis vous établissez et contrôlez les bulletins de salaire. Vous pouvez aussi expliquer un écart de paie à un salarié.',
    placement: 'Cherchez un service paie en entreprise, un cabinet d’expertise comptable ou un prestataire de paie. Demandez si vous pourrez participer à la collecte des variables et au contrôle des bulletins.',
    exam: 'Vous traitez un dossier de paie sur ordinateur. Un entretien technique puis un entretien final avec le jury complètent l’étude de cas.',
  },
  'tp-assistant-ressources-humaines': {
    day: 'Vous suivez les dossiers des salariés, préparez des documents liés à leur arrivée et participez aux recrutements ou au suivi des formations.',
    placement: 'Contactez des services RH, des cabinets de recrutement ou des agences d’emploi. Cherchez des missions qui associent le suivi administratif et le contact avec les salariés ou les candidats.',
    exam: 'Vous traitez plusieurs demandes dans un service RH fictif. Vous expliquez ensuite vos choix lors d’un entretien technique, avant l’entretien final.',
  },
  'tp-secretaire-assistant-medico-administratif': {
    day: 'Vous accueillez les patients, organisez les rendez-vous et mettez à jour les dossiers pour l’équipe soignante. Le respect de la confidentialité fait partie du travail quotidien.',
    placement: 'Ciblez les cabinets médicaux, les centres de santé et les services administratifs des établissements de soins. Demandez si les missions comprennent l’accueil des patients et le suivi de leurs dossiers.',
    exam: 'Vous traitez des situations écrites et orales dans un secrétariat médical fictif. Un entretien technique puis un entretien final complètent la mise en situation.',
  },
  'tp-charge-accueil-gestion-administrative': {
    day: 'Vous accueillez les visiteurs, orientez les appels et suivez les demandes. Vous préparez aussi des documents et tenez les dossiers administratifs à jour.',
    placement: 'Une entreprise, une association ou une administration qui reçoit du public peut convenir. Cherchez un poste qui vous permette à la fois d’accueillir les visiteurs et de traiter des dossiers.',
    exam: 'Vous gérez des situations d’accueil oral et traitez des dossiers écrits. Le jury échange avec vous sur les productions et sur votre parcours.',
  },
  'tp-operateur-videoprotection-telesurveillance': {
    day: 'Depuis un poste de surveillance, vous observez les images, vérifiez les alertes et transmettez les informations utiles aux personnes chargées d’intervenir. Vous consignez ensuite les événements.',
    placement: 'Cherchez un poste de sécurité, un centre de supervision ou une station de télésurveillance. Faites préciser les missions et les autorisations requises, qui dépendent du poste et de son cadre d’exercice.',
    exam: 'Vous tenez le poste dans deux mises en situation, l’une en vidéoprotection et l’autre en télésurveillance. Un questionnaire professionnel et des entretiens avec le jury complètent les épreuves.',
  },
} as const;

// Reuse the published title, level, RNCP identifier and exam duration from the course page.
export function professionalTitleQuestions(anchorId: keyof typeof titleAdvice) {
  const page = upcomingCoursePages.find(entry => entry.course.anchorId === anchorId);
  if (!page) throw new Error('Titre professionnel inconnu : ' + anchorId);
  const { family, course, path } = page;
  const name = upcomingCourseName(family, course);
  const detail = announcedCourseContent[anchorId];
  const advice = titleAdvice[anchorId];
  const curriculum = detail.curriculum!;
  const delivery = curriculum.blendedDelivery;
  const fpa = anchorId === 'tp-formateur-professionnel-adultes';
  const questions = [
    {
      q: 'Que fait un ' + name.charAt(0).toLocaleLowerCase('fr') + name.slice(1) + ' au quotidien ?',
      a: advice.day,
      links: [{ href: path, label: 'Découvrir le métier et le programme' }],
    },
    {
      q: 'Quelles compétences vais-je travailler en formation ?',
      a: `Vous préparez ${curriculum.units.length} certificats de compétences professionnelles. ${curriculum.units.map(unit => unit.title).join('. ')}. ${curriculum.tools}`,
      links: [{ href: path + '#programme', label: 'Lire les compétences et les exercices de chaque bloc' }],
    },
    {
      q: 'Dans quelles structures chercher mon alternance pour ce titre ?',
      a: advice.placement,
      links: [{ href: path + '#admission', label: 'Préparer ma candidature' }],
    },
    {
      q: delivery ? 'Quand commence la formation FPA et comment se déroule-t-elle ?' : 'Où auront lieu les cours et quel sera mon rythme d’alternance ?',
      a: delivery ? `${delivery.calendar} Vous pouvez choisir l’apprentissage ou la formation continue. ${delivery.format}` : 'Les cours se déroulent à Puget-sur-Argens à partir de septembre 2027. La durée du parcours, le nombre d’heures au centre de formation et le calendrier école/entreprise de cette promotion restent à confirmer. Vous pouvez demander le calendrier au service admissions.',
      links: [{ href: path + '#dates-tarifs', label: 'Voir les modalités de la rentrée' }],
    },
    {
      q: fpa ? 'Comment candidater au titre FPA pour septembre 2027 ?' : 'Puis-je candidater avant de trouver mon employeur ?',
      a: fpa ? 'Les candidatures en alternance sont ouvertes pour septembre 2027. Cliquez sur « Candidater » pour accéder au formulaire avec le FPA présélectionné. Vous pouvez déposer votre dossier avant d’avoir trouvé un employeur. Pour la formation continue, contactez Aurélie.' : 'Oui. Vous pouvez déposer votre dossier pour septembre 2027 et poursuivre vos recherches. Si les sessions ne sont pas encore datées, votre candidature peut être étudiée avant la confirmation de votre place.',
      links: fpa ? [{ href: professionalTitleApplicationUrl(name), label: 'Candidater' }, { href: path + '#contact-formation', label: 'Contacter Aurélie' }]
        : [{ href: path + '#admission', label: 'Candidater à ce titre' }],
    },
    {
      q: 'Quel niveau vais-je obtenir et où vérifier la certification ?',
      a: 'Le titre « ' + name + ' » correspond au ' + detail.level.toLocaleLowerCase('fr') + '. Sa fiche RNCP' + detail.rncp + ' détaille les compétences évaluées, les blocs et les conditions de délivrance.',
      links: [{ href: 'https://www.francecompetences.fr/recherche/rncp/' + detail.rncp + '/', label: 'Lire la fiche RNCP' + detail.rncp + ' sur France compétences' }],
    },
    {
      q: 'Comment se passe l’examen du titre « ' + name + ' » ?',
      a: `${advice.exam} La durée totale est de ${curriculum.duration}. ${curriculum.exam.map(([label, duration]) => `${label} (${duration})`).join(', ')}.`,
      links: [{ href: path + '#examen', label: 'Voir les épreuves du titre' }],
    },
  ];
  if (anchorId === 'tp-operateur-videoprotection-telesurveillance') {
    const requirement = detail.admission.find(([label]) => label === 'Les démarches CNAPS');
    if (requirement) questions.push({ q: 'Quelle démarche faire auprès du CNAPS avant la formation ?', a: requirement[1], links: [{ href: path + '#admission', label: 'Vérifier mes conditions d’entrée' }] });
  }
  return questions;
}
