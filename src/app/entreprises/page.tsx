import { TrainingActionLink } from '@/components/TrainingActionLink';
import { employerContact, employerEmail } from '@/data/employer-contact';
import { alternanceSessions, poeiSessions } from '@/data/employer-intakes';
import { TrainingProgramExplorer } from '@/components/TrainingProgramExplorer';
import Image from 'next/image';
import navigation from '@/components/PageSectionNavigation.module.css';
import { PageSectionNavigation } from '@/components/PageSectionNavigation';
import { FaqDirectoryLink } from '@/components/FaqDirectoryLink';
import { TeamPortrait } from '@/components/TeamPortrait';
import { INFORMATION_REQUEST_URL } from '@/lib/contact-request';
import { createPageMetadata } from '@/lib/seo';
import type { Metadata } from 'next';
import Link from 'next/link';
import styles from './entreprises.module.css';

export const metadata: Metadata = createPageMetadata('/entreprises');

const btsHours = 856 + 706;
const btsAidAssumption = 4500;
const euro = (value: number, digits = 2) => value.toLocaleString('fr-FR', { minimumFractionDigits: digits, maximumFractionDigits: digits });
const btsBudgets = [
  { name: 'Hypothèse basse', yearOne: 783.90, yearTwo: 929.75 },
  { name: 'Hypothèse haute', yearOne: 966.21, yearTwo: 1112.05 },
].map((budget) => {
  const total = (budget.yearOne + budget.yearTwo) * 12 - btsAidAssumption;
  return { ...budget, total, hourly: total / btsHours };
});

type IconName = 'arrow' | 'check' | 'people' | 'shield' | 'briefcase' | 'school' | 'fire' | 'calendar' | 'document' | 'camera' | 'phone' | 'mobile' | 'email';

function Icon({ name, className = '' }: { name: IconName; className?: string }) {
  const common = { className, viewBox: '0 0 24 24', fill: 'none', 'aria-hidden': true } as const;

  if (name === 'check') return <svg {...common}><path d="m5 12.5 4.2 4L19 6.8" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2"/></svg>;
  if (name === 'people') return <svg {...common}><circle cx="9" cy="8" r="3" stroke="currentColor" strokeWidth="1.8"/><path d="M3.5 19v-2.2A4.8 4.8 0 0 1 8.3 12h1.4a4.8 4.8 0 0 1 4.8 4.8V19" stroke="currentColor" strokeLinecap="round" strokeWidth="1.8"/><circle cx="17" cy="9" r="2.3" stroke="currentColor" strokeWidth="1.7"/><path d="M15.3 14.2h1.9a3.3 3.3 0 0 1 3.3 3.3V19" stroke="currentColor" strokeLinecap="round" strokeWidth="1.7"/></svg>;
  if (name === 'shield') return <svg {...common}><path d="M12 3.3 19 6v5.2c0 4.3-2.7 7.6-7 9.5-4.3-1.9-7-5.2-7-9.5V6l7-2.7Z" stroke="currentColor" strokeLinejoin="round" strokeWidth="1.8"/><path d="m8.7 12.1 2.1 2 4.5-4.6" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8"/></svg>;
  if (name === 'briefcase') return <svg {...common}><rect x="3.5" y="7" width="17" height="12" rx="2" stroke="currentColor" strokeWidth="1.8"/><path d="M9 7V5h6v2M3.5 11.5c4.6 2.2 12.4 2.2 17 0M10 13.5h4" stroke="currentColor" strokeLinecap="round" strokeWidth="1.8"/></svg>;
  if (name === 'school') return <svg {...common}><path d="m3 9 9-5 9 5-9 5-9-5Z" stroke="currentColor" strokeLinejoin="round" strokeWidth="1.8"/><path d="M7 11.3V16c2.8 2.1 7.2 2.1 10 0v-4.7M20.5 10v5" stroke="currentColor" strokeLinecap="round" strokeWidth="1.8"/></svg>;
  if (name === 'fire') return <svg {...common}><path d="M13.2 3.5c.8 3-1.8 4.3-.5 6.5.6 1 1.7 1.4 2.3 2.5.7 1.2.4 3.1-.6 4.1.1-2-1.1-3.4-2.2-4.4.1 2.2-2.2 2.7-2.2 5 0 1.2.5 2.4 1.4 3.1-3.5-.3-6.1-2.7-6.1-6.1 0-4.7 4.7-6.4 7.9-10.7Z" stroke="currentColor" strokeLinejoin="round" strokeWidth="1.8"/></svg>;
  if (name === 'calendar') return <svg {...common}><rect x="4" y="5.5" width="16" height="14" rx="2" stroke="currentColor" strokeWidth="1.8"/><path d="M8 3.5v4M16 3.5v4M4 9.5h16M8 13h2M14 13h2M8 16h2" stroke="currentColor" strokeLinecap="round" strokeWidth="1.8"/></svg>;
  if (name === 'document') return <svg {...common}><path d="M7 3.5h7l3 3V20H7V3.5Z" stroke="currentColor" strokeLinejoin="round" strokeWidth="1.8"/><path d="M14 3.5V7h3M9.5 11h5M9.5 14.5h5" stroke="currentColor" strokeLinecap="round" strokeWidth="1.8"/></svg>;
  if (name === 'camera') return <svg {...common}><path d="M4 7.5h3l1.4-2h7.2l1.4 2h3v11H4v-11Z" stroke="currentColor" strokeLinejoin="round" strokeWidth="1.8"/><circle cx="12" cy="13" r="3.4" stroke="currentColor" strokeWidth="1.8"/></svg>;
  if (name === 'phone') return <svg {...common}><path d="M7.2 4.5 10 8.2 8.4 10c1.2 2.6 3 4.4 5.6 5.6l1.8-1.6 3.7 2.8-1.1 3c-.3.7-1 1.1-1.7 1-7-.8-12.7-6.5-13.5-13.5-.1-.7.3-1.4 1-1.7l3-1.1Z" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7"/></svg>;
  if (name === 'mobile') return <svg {...common}><rect x="6" y="2.5" width="12" height="19" rx="2.5" stroke="currentColor" strokeWidth="1.8"/><path d="M11 18.5h2" stroke="currentColor" strokeLinecap="round" strokeWidth="1.8"/></svg>;
  if (name === 'email') return <svg {...common}><rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.8"/><path d="m4 7 8 6 8-6" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8"/></svg>;
  return <svg {...common}><path d="M5 12h13M13 7l5 5-5 5" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.9"/></svg>;
}

const heroBenefits = [
  'Candidats sourcés et présélectionnés selon vos besoins',
  'Parcours construits autour des réalités du terrain',
  'Contrats, OPCO et démarches administratives gérés',
  'Suivi formation, entreprise et autorisations CNAPS',
  'Solutions adaptées au recrutement ponctuel ou massif',
];

const challenges = [
  { title: 'Recruter plus vite', text: 'Nous sourçons et préparons des candidats déjà engagés dans un parcours métier.' },
  { title: 'Maîtriser vos coûts', text: 'Aides, OPCO et dispositifs publics réduisent le coût d’intégration et de formation.' },
  { title: 'Faire évoluer vos équipes', text: 'De l’agent polyvalent au futur chef d’équipe, chaque parcours vise l’opérationnel.' },
];

const btsHourlyRange = `${euro(btsBudgets[0].hourly)} à ${euro(btsBudgets[1].hourly)} €/h`;
const solutions = [
  {
    id: 'alternance', label: 'Sécurité en alternance', need: 'Former un agent polyvalent',
    image: '/images/formation-scenes-manuel/aps-atelier-radio.webp',
    duration: '573 h de formation', rhythm: 'APS, A3P et SSIAP 1',
    cost: '≈ 4 €/h', funding: 'Estimation après aides, charges incluses',
  },
  {
    id: 'poei', label: 'POEI sécurité privée', need: 'Former avant l’embauche',
    image: '/images/aps/manuel/equipe.webp',
    duration: '450 h', rhythm: 'Avant la prise de poste',
    cost: 'Financement à 100 %', funding: 'Sous réserve de l’accord de France Travail',
  },
  {
    id: 'bts-mos', label: 'BTS MOS', need: 'Préparer un chef d’équipe',
    image: '/images/bts/mos-unifie-2026/manager.webp',
    duration: '2 ans', rhythm: `${euro(btsHours, 0)} h en entreprise`,
    cost: btsHourlyRange, funding: 'Estimation selon la rémunération et les aides',
  },
] as const;

const expertise = [
  { count: '360', label: 'agents APS formés' },
  { count: '300', label: 'agents A3P formés' },
  { count: '250', label: 'agents SSIAP formés' },
  { count: '60', label: 'dirigeants DESP depuis 2025' },
  { count: '250', label: 'chauffeurs VTC formés' },
];

const siteSkills = [
  { title: 'Entreprises & bureaux', text: 'Accueillir et orienter les visiteurs, contrôler les accès, effectuer des rondes et signaler les anomalies.', image: '/images/aps/manuel/acces.webp', alt: 'Un agent de sécurité accueille un visiteur et contrôle son accès.' },
  { title: 'Industrie & logistique', text: 'Contrôler les entrées et les sorties, surveiller les zones sensibles et appliquer les procédures propres au site.', image: '/images/aps/manuel/ronde.webp', alt: 'Un agent effectue une ronde de surveillance sur un site.' },
  { title: 'Commerces & centres commerciaux', text: 'Assurer une présence préventive, repérer les comportements à risque et gérer les tensions avec discernement.', image: '/images/aps/manuel/conflit.webp', alt: 'Un agent de sécurité gère calmement une situation de tension.' },
  { title: 'Événements & accueil du public', text: 'Participer au contrôle des accès, orienter les participants et faciliter la circulation du public.', image: '/images/aps/manuel/bagages.webp', alt: 'Un agent procède au contrôle des bagages à l’entrée d’un événement.' },
];

const otherContacts = [
  { name: 'Cassandre MENARD', role: 'Responsable commerciale', email: 'cassandre@integraleacademy.com', phone: '04 87 83 06 16', phoneHref: '+33487830616', mobile: '07 43 58 22 64', mobileHref: '+33743582264' },
  { name: 'Clément VAILLANT', role: 'Directeur général', email: 'clement@integraleacademy.com' },
];

const poeiProgram = [
  { title: 'Accueil & intégration', hours: '7 h', text: 'Posture professionnelle, règles métier et découverte du secteur.' },
  { title: 'TFP APS', hours: '175 h', text: 'Titre Agent de prévention et de sécurité et préparation à la certification.' },
  { title: 'Examen TFP APS', hours: '7 h', text: 'Épreuve de certification du titre à finalité professionnelle.' },
  { title: 'SSIAP 1', hours: '70 h', text: 'Sécurité incendie en ERP et IGH, évacuation et premiers secours.' },
  { title: 'Examen SSIAP 1', hours: '7 h', text: 'Épreuve de certification Agent de sécurité incendie.' },
  { title: 'Sécurité événementielle', hours: '42 h', text: 'Gestion de foule, filtrage, manifestations sportives et prévention du risque terroriste.' },
  { title: 'Surveillance par drone', hours: '21 h', text: 'Cadre légal, surveillance périmétrique et levée de doute à distance.' },
  { title: 'Techniques professionnelles', hours: '56 h', text: 'Vidéoprotection, télésurveillance, radio et gestion de crise.' },
  { title: 'Préparation à l’emploi', hours: '58 h', text: 'Coaching, simulations, ateliers métier et rencontres employeurs.' },
  { title: 'Bilan de fin de formation', hours: '7 h', text: 'Évaluation globale, synthèse des acquis et préparation à l’insertion.' },
];

const supportSteps = [
  { number: '01', title: 'Analyse de vos besoins', text: 'Profils, volumes, missions, calendrier et contraintes terrain.' },
  { number: '02', title: 'Sourcing et sélection', text: 'Recherche, présélection et évaluation des candidats selon vos critères.' },
  { number: '03', title: 'Réunions d’information', text: 'Présentation du dispositif et engagement des candidats retenus.' },
  { number: '04', title: 'Gestion administrative', text: 'Contrats, financeurs, OPCO, France Travail et suivi CNAPS.' },
  { number: '05', title: 'Formation et suivi', text: 'Coordination pédagogique et relation régulière avec votre entreprise.' },
  { number: '06', title: 'Intégration en entreprise', text: 'Accompagnement de la prise de poste et suivi de l’opérationnalité.' },
];

const catalog = [
  { icon: 'shield' as const, title: 'Sûreté et sécurité privée', text: 'TFP APS, TFP A3P, DESP, VAE DESP, MAC APS, MAC A3P et SST.' },
  { icon: 'fire' as const, title: 'Sécurité incendie', text: 'SSIAP 1, remises à niveau et recyclages selon les besoins de vos sites.' },
  { icon: 'camera' as const, title: 'Modules complémentaires', text: 'Événementiel, foule, vidéoprotection, drone, radio et gestion de crise.' },
  { icon: 'briefcase' as const, title: 'Solutions employeurs', text: 'POEI, alternance sécurité, BTS MOS, sourcing et financement OPCO AKTO.' },
];

export default function EntreprisesPage() {
  return <div className={`${styles.page} ${navigation.scope}`}>
    <section className={styles.hero} data-page-hero aria-labelledby="entreprises-title">
      <div className={`${styles.container} ${styles.heroInner}`}>
        <div className={styles.heroCopy}>
          <span className={styles.kicker}>Espace entreprises</span>
          <h1 id="entreprises-title">Recrutez et formez <em>vos équipes de sécurité</em></h1>
          <p>Vous cherchez un agent de sécurité ou un futur chef d’équipe ? Nous présélectionnons les candidats et vous accompagnons du financement à la prise de poste.</p>
          <div className={styles.heroActions}>
            <a className={styles.primaryButton} href="#solutions">Comparer les parcours <Icon name="arrow" /></a>
            <a className={styles.secondaryButton} href="#contact-entreprises">Parler à {employerContact.firstName}</a>
          </div>
        </div>
        <div className={styles.artwork}>
          <Image src="/images/desp/manuel/management.webp" alt="Un responsable échange avec un agent de sécurité et une collaboratrice à l’entrée d’un site."
            width={960} height={640} sizes="(max-width: 860px) 96vw, (min-width: 1500px) 700px, 45vw" priority />
          <a className={styles.direct} href={employerContact.phoneHref}>
            <TeamPortrait person={employerContact.person} size={54} />
            <span><strong>{employerContact.firstName}</strong><small>{employerContact.role}</small></span>
            <span className={styles.directNumber}>{employerContact.phone}</span>
            <span className={styles.callIcon}><Icon name="phone" /></span>
          </a>
        </div>
      </div>
    </section>

    <PageSectionNavigation actionLabel={`Contacter ${employerContact.firstName}`} actionId="contact-entreprises" label="Entreprises" ariaLabel="Les solutions entreprises" chapters={[
      ['solutions', 'Les solutions'], ['alternance', 'Alternance'], ['poei', 'POEI'], ['bts-mos', 'BTS MOS'],
      ['accompagnement', 'Accompagnement'], ['brochure-entreprises', 'Brochure'], ['contact-entreprises', 'Votre contact'],
    ]} />

    <section id="solutions" className={styles.solutionsSection} aria-labelledby="solutions-title">
      <div className={styles.container}>
        <div className={styles.headingRow}>
          <h2 id="solutions-title">Quel est <em>votre besoin ?</em></h2>
          <a href="#brochure-entreprises" className={styles.textLink}><Icon name="document" />La brochure entreprises</a>
        </div>
        <ul className={styles.comparison} role="list">
          {solutions.map(solution => (
            <li key={solution.id} data-path={solution.id}>
              <a href={`#${solution.id}`}>
                <Image src={solution.image} alt="" width={144} height={96} sizes="(max-width: 640px) 76px, 144px" />
                <span className={styles.need}><small>{solution.label}</small><strong>{solution.need}</strong></span>
                <span className={styles.duration}><strong>{solution.duration}</strong><small>{solution.rhythm}</small></span>
                <span className={styles.funding}><strong>{solution.cost}</strong><small>{solution.funding}</small></span>
                <span className={styles.jump}><Icon name="arrow" /></span>
              </a>
            </li>
          ))}
        </ul>
        <p className={styles.disclaimer}>Coûts et prises en charge indicatifs, à confirmer selon la situation du candidat, les aides en vigueur et l’accord du financeur.</p>
      </div>
    </section>

    <section id="alternance" className={styles.path} data-path="alternance" aria-labelledby="alternance-title">
      <div className={styles.container}>
        <div className={styles.pathGrid}>
          <div className={styles.pathIntro}>
            <span className={styles.kicker}>01 &nbsp; / &nbsp; Apprentissage · 573 h de formation</span>
            <h2 id="alternance-title">Parcours sécurité <em>en alternance</em></h2>
            <p>Votre apprenti se forme à la surveillance, à la protection rapprochée et à la sécurité incendie. Il passe près de 1 100 h dans votre entreprise.</p>
            <div className={styles.cost}>
              <strong>≈ 4 €/h</strong>
              <p>Soit <b>4 499 € pour une année complète</b>, charges incluses et après aides, selon les hypothèses de la simulation.</p>
              <p className={styles.disclaimer}>Le financement par l’OPCO AKTO et les aides dépendent du profil de l’apprenti, de la taille de l’entreprise et des dispositifs en vigueur. Estimation personnalisée avant engagement.</p>
            </div>
          </div>
          <div>
            <h3>Trois qualifications</h3>
            <dl className={styles.facts}>
              <div><dt>Agent de prévention et de sécurité</dt><dd>TFP APS · 175 h</dd></div>
              <div><dt>Protection physique des personnes</dt><dd>TFP A3P · 328 h</dd></div>
              <div><dt>Agent de sécurité incendie</dt><dd>SSIAP 1 · 70 h et examen</dd></div>
            </dl>
            <h3>Calendriers des trois rentrées</h3>
            <p>Aucun cours le samedi ni le dimanche. Vous fixez les jours de présence en entreprise selon votre planning.</p>
            {alternanceSessions.map(session => (
              <details key={session.id} className={styles.programBlock}>
                <summary>
                  <Icon name="calendar" />
                  <span><strong>{session.period}</strong><small>{session.name} · {euro(session.worked, 0)} h prévisionnelles en entreprise</small></span>
                  <b aria-hidden="true">+</b>
                </summary>
                <div className={styles.sessionFigures}>
                  <span><strong>4 499 €</strong> coût annuel employeur estimé</span>
                  <span><strong>{euro(4499 / session.worked)} €/h</strong> coût horaire estimé</span>
                </div>
                <a className={styles.textLink} href={session.planningUrl} target="_blank" rel="noopener">Planning détaillé · {session.name} (PDF) <Icon name="arrow" /></a>
                <h4 className={styles.calendarTitle}>Le parcours, côté apprenti</h4>
                <ol className={styles.timeline} aria-label="Calendrier de l’apprenti">
                  {session.steps.map(step => (
                    <li key={step.start}><small>{step.period}</small><strong>{step.title}</strong><p>{step.description}</p></li>
                  ))}
                </ol>
              </details>
            ))}
            <Link href="/parcoursalternance" className={styles.textLink}>Découvrir le parcours et la candidature des apprentis <Icon name="arrow" /></Link>
          </div>
        </div>
        <div className={styles.sectionBottom}>
          <p>Événementiel, hôtels de luxe, sites sensibles, surveillance humaine, événements sportifs, festivals et protection rapprochée. Les missions sont confiées selon les qualifications obtenues et les autorisations CNAPS délivrées.</p>
          <a href="#contact-entreprises" className={styles.deviceButton}>Étudier mon recrutement <Icon name="arrow" /></a>
        </div>
      </div>
    </section>

    <section id="poei" className={styles.path} data-path="poei" aria-labelledby="poei-title">
      <div className={styles.container}>
        <div className={styles.pathGrid}>
          <div className={styles.pathIntro}>
            <span className={styles.kicker}>02 &nbsp; / &nbsp; Avant l’embauche</span>
            <h2 id="poei-title">POEI <em>sécurité privée</em></h2>
            <p>Vous préparez une ou plusieurs embauches ? La Préparation opérationnelle à l’emploi individuelle permet de former des demandeurs d’emploi aux missions que vous leur confierez.</p>
            <div className={styles.cost}>
              <strong>450 h de formation</strong>
              <p>TFP APS, SSIAP 1 et modules métier. <b>12 places maximum</b> par session.</p>
              <p className={styles.disclaimer}>Financement à 100 % sous réserve de validation du dossier et du devis par France Travail. Pour ce parcours, l’entreprise s’engage sur un CDI ou un CDD de 6 mois minimum à l’issue de la formation.</p>
            </div>
          </div>
          <div>
            <h3>Les sessions</h3>
            <ul className={styles.dates}>
              {poeiSessions.map(session => <li key={session.id}><Icon name="calendar" />{session.label}</li>)}
            </ul>
            <h3>Votre recrutement, accompagné</h3>
            <ul className={styles.checklist}>
              <li><Icon name="check" />Besoin et profils définis ensemble</li>
              <li><Icon name="check" />Candidats sourcés et présélectionnés</li>
              <li><Icon name="check" />Formation adaptée à vos missions</li>
              <li><Icon name="check" />Intégration en entreprise accompagnée</li>
            </ul>
          </div>
        </div>
        <details className={styles.programBlock}>
          <summary><Icon name="document" /><span><strong>Le programme complet</strong><small>10 modules · 450 heures de formation</small></span><b aria-hidden="true">+</b></summary>
          <div className={styles.programContent}>
            <TrainingProgramExplorer idPrefix="poei-programme" hours="450" overview="10 modules de formation"
              subtitle="Préparation opérationnelle à l’emploi"
              facts={[[ 'Certification', 'TFP APS' ], [ 'Diplôme', 'SSIAP 1' ]]}
              menuTitle="Explorer les modules" tabListLabel="Les dix modules de la POEI"
              nextLabel="Module suivant" restartLabel="Revenir au premier module"
              units={poeiProgram.map((module, index) => ({ number: String(index + 1).padStart(2, '0'), title: module.title,
                duration: module.hours, description: module.text, delivery: 'POEI sécurité privée' }))} />
          </div>
        </details>
        <details className={styles.programBlock}>
          <summary><Icon name="shield" /><span><strong>Les compétences selon votre site</strong><small>Bureaux, industrie, commerces, événements et sécurité incendie</small></span><b aria-hidden="true">+</b></summary>
          <div className={styles.siteSkillsGrid}>
            {siteSkills.map(site => (
              <article key={site.title}>
                <Image src={site.image} alt={site.alt} width={256} height={320} sizes="(max-width: 560px) 22vw, 128px" />
                <div><h3>{site.title}</h3><p>{site.text}</p></div>
              </article>
            ))}
            <article>
              <Image src="/images/ssiap-1/manuel/prevention.webp" alt="Un agent explique les consignes et le plan de sécurité incendie." width={256} height={171} sizes="(max-width: 560px) 22vw, 128px" />
              <div><h3>La sécurité incendie</h3><p>Le SSIAP 1 prépare à la prévention incendie, à la surveillance des installations de sécurité et à l’assistance aux personnes en ERP et IGH. Les missions confiées respectent les qualifications et les autorisations de chaque agent.</p></div>
            </article>
          </div>
        </details>
        <div className={styles.sectionBottom}>
          <p>Précisez le nombre de postes, les missions et la date d’embauche souhaitée pour préparer votre échange avec l’équipe.</p>
          <a href="#contact-entreprises" className={styles.deviceButton}>Étudier une POEI <Icon name="arrow" /></a>
        </div>
      </div>
    </section>

    <section id="bts-mos" className={styles.path} data-path="bts-mos" aria-labelledby="bts-title">
      <div className={styles.container}>
        <div className={styles.pathGrid}>
          <div className={styles.pathIntro}>
            <span className={styles.kicker}>03 &nbsp; / &nbsp; Diplôme d’État · 2 ans</span>
            <h2 id="bts-title">BTS MOS <em>en alternance</em></h2>
            <p>Le BTS Management opérationnel de la sécurité prépare vos futurs chefs d’équipe, superviseurs et responsables d’exploitation en deux ans.</p>
            <div className={styles.cost}>
              <strong>{btsHourlyRange}</strong>
              <p>Coût horaire moyen estimé selon la rémunération du candidat et les aides mobilisées.</p>
              <p className={styles.disclaimer}>0 € de frais de scolarité sous réserve de l’accord de l’OPCO AKTO. Un budget personnalisé est établi avec vous avant la mise en place du contrat.</p>
            </div>
          </div>
          <div>
            <h3>{euro(btsHours, 0)} h en entreprise sur deux ans</h3>
            <dl className={styles.facts}>
              <div><dt>Rythme mensuel</dt><dd>15 jours en entreprise, 15 jours à l’école</dd></div>
              <div><dt>En été</dt><dd>100 % en entreprise, hors examens</dd></div>
            </dl>
            <details className={styles.programBlock}>
              <summary><Icon name="calendar" /><span><strong>Le calendrier sur deux ans</strong><small>856 h en première année, puis 706 h</small></span><b aria-hidden="true">+</b></summary>
              <div className={styles.years}>
                <div><h3>1<sup>re</sup> année · 856 h en entreprise</h3><p>De septembre 2026 à mai 2027, 15 jours en entreprise et 15 jours à l’école chaque mois. De juin à août 2027, 100 % en entreprise.</p></div>
                <div><h3>2<sup>e</sup> année · 706 h en entreprise</h3><p>De septembre 2027 à mai 2028, 15 jours en entreprise et 15 jours à l’école chaque mois. Examens du BTS en juin 2028. En juillet et août 2028, 100 % en entreprise.</p></div>
              </div>
            </details>
            <details className={styles.programBlock}>
              <summary><Icon name="briefcase" /><span><strong>Comprendre le budget employeur</strong><small>Deux hypothèses de rémunération et de financement</small></span><b aria-hidden="true">+</b></summary>
              <div className={styles.costHypotheses}>
                {btsBudgets.map(budget => (
                  <div key={budget.name}>
                    <h3>{budget.name}</h3>
                    <p>1<sup>re</sup> année · {euro(budget.yearOne)} €/mois</p>
                    <p>2<sup>e</sup> année · {euro(budget.yearTwo)} €/mois</p>
                    <p>Sur deux ans, après aide<br /><b>{euro(budget.total)} €</b></p>
                    <strong>{euro(budget.hourly)} €/h</strong>
                  </div>
                ))}
              </div>
              <p className={styles.disclaimer}>Simulation sur 24 mois et {euro(btsHours, 0)} h en entreprise (856 h + 706 h), avec une hypothèse d’aide de {euro(btsAidAssumption, 0)} € en première année. Les montants dépendent du profil de l’apprenti, de la rémunération et des aides applicables à la date du contrat.</p>
            </details>
          </div>
        </div>
        <details className={styles.programBlock}>
          <summary><Icon name="people" /><span><strong>Alternant BTS MOS ou salarié classique ?</strong><small>Comparer le budget, la formation, l’évolution et l’accompagnement</small></span><b aria-hidden="true">+</b></summary>
          <div className={styles.comparisonTable}>
            <table>
              <caption className="sr-only">Comparaison BTS MOS et recrutement classique</caption>
              <thead><tr><th scope="col">Votre besoin</th><th scope="col">Alternant BTS MOS</th><th scope="col">Salarié classique</th></tr></thead>
              <tbody>
                <tr><th scope="row">Budget horaire</th><td><b aria-hidden="true">Alternant BTS MOS</b>Environ 10 à 13 €/h selon simulation</td><td><b aria-hidden="true">Salarié classique</b>15 à 20 €/h ou plus, repère indicatif de la brochure</td></tr>
                <tr><th scope="row">Formation</th><td><b aria-hidden="true">Alternant BTS MOS</b>BTS sur 2 ans, financement OPCO sous réserve d’accord</td><td><b aria-hidden="true">Salarié classique</b>Formation et financements à étudier séparément</td></tr>
                <tr><th scope="row">Évolution</th><td><b aria-hidden="true">Alternant BTS MOS</b>Parcours vers les fonctions de chef d’équipe, superviseur et exploitation</td><td><b aria-hidden="true">Salarié classique</b>Selon l’expérience, les compétences et le parcours du salarié</td></tr>
                <tr><th scope="row">Accompagnement</th><td><b aria-hidden="true">Alternant BTS MOS</b>Sourcing, démarches et suivi avec Intégrale Academy</td><td><b aria-hidden="true">Salarié classique</b>Organisation du recrutement par l’employeur</td></tr>
              </tbody>
            </table>
          </div>
        </details>
        <details className={styles.programBlock}>
          <summary><Icon name="shield" /><span><strong>Encadrement et démarches CNAPS</strong><small>Missions, carte professionnelle et suivi de l’alternant</small></span><b aria-hidden="true">+</b></summary>
          <div className={styles.btsAdvantages}>
            <div><Icon name="people" /><h3>Préparer vos futurs encadrants</h3><p>Encadrement des agents, transmission des consignes, plannings, qualité des prestations et relation client : votre alternant progresse au rythme de votre entreprise.</p></div>
            <div><Icon name="shield" /><h3>Accompagner les démarches CNAPS</h3><p>Nous suivons les démarches nécessaires à l’obtention de la carte professionnelle.</p></div>
            <div><Icon name="document" /><h3>Simplifier le recrutement</h3><p>Contrat d’apprentissage, dossier OPCO et suivi de l’alternant : notre équipe coordonne les étapes avec vous.</p></div>
          </div>
        </details>
        <div className={styles.sectionBottom}>
          <p>Les missions de sécurité sont confiées après délivrance des autorisations requises.</p>
          <a href="#contact-entreprises" className={styles.deviceButton}>Recruter un alternant BTS MOS <Icon name="arrow" /></a>
        </div>
      </div>
    </section>

    <section id="accompagnement" className={styles.supportSection} aria-labelledby="support-title">
      <div className={styles.container}>
        <div className={styles.pathGrid}>
          <div className={styles.pathIntro}>
            <span className={styles.kicker}>L’accompagnement Intégrale Academy</span>
            <h2 id="support-title">De la sélection <em>à la prise de poste</em></h2>
            <p>Depuis 2020, Intégrale Academy accompagne les entreprises de sécurité privée dans le recrutement, la formation et la montée en compétences de leurs équipes.</p>
            <a className={styles.primaryButton} href="#contact-entreprises">Parler de mon recrutement <Icon name="arrow" /></a>
          </div>
          <ol className={styles.steps} role="list">
            {supportSteps.map(step => (
              <li key={step.number}>
                <span aria-hidden="true">{step.number}</span>
                <div><h3>{step.title}</h3><p>{step.text}</p></div>
              </li>
            ))}
          </ol>
        </div>
        <dl className={styles.expertiseStrip} aria-label="Nos professionnels formés">
          {expertise.map(item => <div key={item.label}><dt>{item.label}</dt><dd>{item.count}</dd></div>)}
        </dl>
      </div>
    </section>
    <section className={styles.partners} aria-labelledby="club-entreprises-title">
      <div className={styles.container}>
        <div className={styles.clubInvite}>
          <div>
            <h2 id="club-entreprises-title">Le Club <em>Partenaires</em></h2>
            <p>Rencontrez nos étudiants et d’autres employeurs, accueillez une visite d’entreprise ou proposez un atelier métier.</p>
          </div>
          <Link className={styles.secondaryButton} href="/club-partenaires">Découvrir le Club Partenaires <Icon name="arrow" /></Link>
        </div>
        <details className={styles.programBlock}>
          <summary><Icon name="people" /><strong>Nos engagements pour votre recrutement</strong><b aria-hidden="true">+</b></summary>
          <div className={styles.commitments}>
            <div>{challenges.map(challenge => <div key={challenge.title}><h3>{challenge.title}</h3><p>{challenge.text}</p></div>)}</div>
            <ul className={styles.checklist}>{heroBenefits.map(benefit => <li key={benefit}><Icon name="check" />{benefit}</li>)}</ul>
          </div>
        </details>
        <details className={styles.programBlock}>
          <summary><Icon name="school" /><strong>Maintenir et développer les compétences de vos équipes</strong><b aria-hidden="true">+</b></summary>
          <div className={styles.catalog}>
            {catalog.map(item => <article key={item.title}><Icon name={item.icon} /><div><h3>{item.title}</h3><p>{item.text}</p></div></article>)}
          </div>
        </details>
        <div className={styles.proofBar}><span>Qualiopi</span><span>Autorisation CNAPS</span><span>France Travail</span><span>OPCO AKTO</span><span>Côte d’Azur · Paris</span></div>
      </div>
    </section>


    <FaqDirectoryLink embedded id="diagnostic" theme="gold" />
    <aside id="brochure-entreprises" className={styles.brochureWrap} aria-labelledby="brochure-title">
      <div className={styles.brochurePanel}>
        <a href={INFORMATION_REQUEST_URL} target="_blank" rel="noopener noreferrer" className={styles.coverLink} aria-label="Demander la brochure entreprises (nouvel onglet)">
          <Image sizes="(max-width: 640px) 65vw, 340px" src="/images/entreprises/brochure-entreprises-2026-10.webp" alt="Couverture de la brochure entreprises Intégrale Academy." width={640} height={487} loading="lazy" />
        </a>
        <div className={styles.brochureText}>
          <h2 id="brochure-title">La brochure <em>entreprises</em></h2>
          <p>Retrouvez les programmes, les calendriers et les simulations de coût des trois dispositifs dans un PDF de 20 pages.</p>
          <div className={styles.brochureActions}>
            <a href={INFORMATION_REQUEST_URL} target="_blank" rel="noopener noreferrer" className={styles.primaryButton} data-academy-action="brochure">Recevoir la brochure <Icon name="document" /><span className="sr-only"> (formulaire, nouvel onglet)</span></a>
            <a className={styles.textLink} href={employerEmail('Brochure entreprises Intégrale Academy')}>
              <Icon name="email" />Écrire à {employerContact.firstName}<span className="sr-only"> au sujet de la brochure entreprises</span>
            </a>
          </div>
        </div>
      </div>
    </aside>

    <section id="contact-entreprises" className={styles.contactsSection} aria-labelledby="contacts-title">
      <div className={styles.container}>
        <div className={styles.contactFeature}>
          <div className={styles.contactIntro}>
            <span className={styles.kicker}>Votre contact entreprises</span>
            <h2 id="contacts-title">Parlons de <em>votre recrutement</em></h2>
          </div>

          <article className={styles.adviser} aria-labelledby="adviser-name">
            <div className={styles.identity}>
              <TeamPortrait person={employerContact.person} size={112} sizes="(max-width: 560px) 72px, 112px" />
              <div>
                <h3 id="adviser-name">{employerContact.firstName} <span>{employerContact.lastName}</span></h3>
                <p>{employerContact.role} · Responsable des BTS</p>
              </div>
            </div>
            <address className={styles.adviserLinks}>
              <a href={employerContact.phoneHref}>
                <span><Icon name="phone" />Ligne directe</span>
                <strong>{employerContact.phone}</strong>
              </a>
              <a href={employerContact.mobileHref}>
                <span><Icon name="mobile" />Portable</span>
                <strong>{employerContact.mobile}</strong>
              </a>
              <a href={`mailto:${employerContact.email}`}>
                <Icon name="email" />{employerContact.email}<Icon name="arrow" />
              </a>
            </address>
          </article>

          <div className={styles.contactWrite}>
            <p>Quel poste souhaitez-vous pourvoir et à quelle date ? {employerContact.firstName} vous aide à choisir la formation et à étudier les financements possibles.</p>
            <a className={styles.primaryButton} href={employerEmail('Projet de recrutement en entreprise')}>
              <Icon name="email" />Écrire à {employerContact.firstName}
            </a>
            <small>Premier échange gratuit et sans engagement.</small>
          </div>
        </div>

        <div className={styles.contactActions}>
          <details className={styles.otherContacts}>
            <summary><span>Autres contacts de l’école</span><b aria-hidden="true">+</b></summary>
            <div className={styles.directory}>
              <div>
                <h3>Accueil</h3>
                <a href="tel:+33422470768">04 22 47 07 68</a>
                <a href="mailto:ecole@integraleacademy.com">ecole@integraleacademy.com</a>
                <Link href="/contact">Contacter l’école <Icon name="arrow" /></Link>
              </div>
              {otherContacts.map(contact => (
                <div key={contact.email}>
                  <h3>{contact.name}</h3>
                  <p>{contact.role}</p>
                  <a href={`mailto:${contact.email}`}>{contact.email}</a>
                  {contact.phoneHref && <a href={`tel:${contact.phoneHref}`}>Ligne directe · {contact.phone}</a>}
                  {contact.mobileHref && <a href={`tel:${contact.mobileHref}`}>Portable · {contact.mobile}</a>}
                </div>
              ))}
            </div>
            <p>Notre siège au <strong>54, chemin du Carreou, 83480 Puget-sur-Argens</strong>, entre Cannes et Saint-Tropez, avec un accès direct par l’autoroute A8.</p>
          </details>
          <TrainingActionLink href={INFORMATION_REQUEST_URL} className={styles.textLink}>Demande de formation <Icon name="arrow" /></TrainingActionLink>
        </div>
      </div>
    </section>
  </div>;
}
